import type { APIRoute } from "astro";

export const prerender = false;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
    },
  });
}

export const GET: APIRoute = async ({ url }) => {
  const q = (url.searchParams.get("q") || "").trim();
  const sessionToken = (url.searchParams.get("sessionToken") || "").trim();

  if (q.length < 2) {
    return json({ suggestions: [] }, 200);
  }
  if (q.length > 140) {
    return json({ error: "Search query too long" }, 400);
  }

  const apiKey = (
    import.meta.env.GOOGLE_PLACES_API_KEY ||
    process.env.GOOGLE_PLACES_API_KEY ||
    ""
  ).trim();
  if (!apiKey) {
    return json({ error: "Places lookup not configured" }, 503);
  }

  try {
    const body: Record<string, unknown> = {
      input: q,
      includedPrimaryTypes: ["establishment"],
      includedRegionCodes: ["us"],
    };
    if (sessionToken) {
      body.sessionToken = sessionToken;
    }

    const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const data = (await res.json()) as {
        suggestions?: Array<{
          placePrediction?: {
            placeId?: string;
            structuredFormat?: {
              mainText?: { text?: string };
              secondaryText?: { text?: string };
            };
            text?: { text?: string };
          };
        }>;
      };
      const suggestions = (data.suggestions || [])
        .map((item) => item.placePrediction)
        .filter((p): p is NonNullable<typeof p> => Boolean(p?.placeId))
        .slice(0, 5)
        .map((p) => ({
          place_id: String(p.placeId),
          name: String(p.structuredFormat?.mainText?.text || p.text?.text || ""),
          secondary: String(p.structuredFormat?.secondaryText?.text || ""),
        }));
      return json({ suggestions }, 200);
    }

    // Fallback to classic TextSearch if Places API (New) isn't enabled on this key
    const fallbackUrl = new URL("https://maps.googleapis.com/maps/api/place/textsearch/json");
    fallbackUrl.searchParams.set("query", q);
    fallbackUrl.searchParams.set("key", apiKey);
    const fbRes = await fetch(fallbackUrl, { signal: AbortSignal.timeout(6000) });
    const fbData = (await fbRes.json()) as {
      results?: Array<{ place_id?: string; name?: string; formatted_address?: string }>;
    };
    const suggestions = (fbData.results || []).slice(0, 5).map((r) => ({
      place_id: String(r.place_id || ""),
      name: String(r.name || ""),
      secondary: String(r.formatted_address || ""),
    }));
    return json({ suggestions }, 200);
  } catch {
    return json({ error: "Search timed out. Try again." }, 504);
  }
};
