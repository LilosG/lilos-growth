import type { APIRoute } from "astro";

export const prerender = false;

interface Suggestion {
  place_id: string;
  name: string;
  secondary: string;
}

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
    import.meta.env.GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    import.meta.env.GOOGLE_PLACES_API_KEY ||
    process.env.GOOGLE_PLACES_API_KEY ||
    ""
  ).trim();
  if (!apiKey) {
    return json({ error: "Places lookup not configured" }, 503);
  }

  try {
    // 1. Places API (New) Autocomplete (no invalid "establishment" primary type)
    const acBody: Record<string, unknown> = {
      input: q,
      includedRegionCodes: ["us"],
    };
    if (sessionToken) {
      acBody.sessionToken = sessionToken;
    }

    const acRes = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
      },
      body: JSON.stringify(acBody),
      signal: AbortSignal.timeout(6000),
    });

    if (acRes.ok) {
      const data = (await acRes.json()) as {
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
      const suggestions: Suggestion[] = (data.suggestions || [])
        .map((item) => item.placePrediction)
        .filter((p): p is NonNullable<typeof p> => Boolean(p?.placeId))
        .slice(0, 5)
        .map((p) => ({
          place_id: String(p.placeId),
          name: String(p.structuredFormat?.mainText?.text || p.text?.text || ""),
          secondary: String(p.structuredFormat?.secondaryText?.text || ""),
        }));
      if (suggestions.length > 0) {
        return json({ suggestions }, 200);
      }
    }

    // 2. Fallback: Places API (New) Text Search
    const tsRes = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress",
      },
      body: JSON.stringify({ textQuery: q, regionCode: "US", maxResultCount: 5 }),
      signal: AbortSignal.timeout(6000),
    });

    if (tsRes.ok) {
      const tsData = (await tsRes.json()) as {
        places?: Array<{
          id?: string;
          displayName?: { text?: string };
          formattedAddress?: string;
        }>;
      };
      const suggestions: Suggestion[] = (tsData.places || [])
        .filter((p) => Boolean(p.id))
        .slice(0, 5)
        .map((p) => ({
          place_id: String(p.id),
          name: String(p.displayName?.text || ""),
          secondary: String(p.formattedAddress || ""),
        }));
      if (suggestions.length > 0) {
        return json({ suggestions }, 200);
      }
    }

    // 3. Fallback: Legacy Places Text Search (same endpoint /api/places uses)
    const fallbackUrl = new URL("https://maps.googleapis.com/maps/api/place/textsearch/json");
    fallbackUrl.searchParams.set("query", q);
    fallbackUrl.searchParams.set("key", apiKey);
    const fbRes = await fetch(fallbackUrl, { signal: AbortSignal.timeout(6000) });
    if (fbRes.ok) {
      const fbData = (await fbRes.json()) as {
        status?: string;
        results?: Array<{ place_id?: string; name?: string; formatted_address?: string }>;
      };
      if (fbData.status === "OK" && fbData.results?.length) {
        const suggestions: Suggestion[] = fbData.results.slice(0, 5).map((r) => ({
          place_id: String(r.place_id || ""),
          name: String(r.name || ""),
          secondary: String(r.formatted_address || ""),
        }));
        return json({ suggestions }, 200);
      }
    }

    return json({ suggestions: [] }, 200);
  } catch {
    return json({ error: "Search timed out. Try again." }, 504);
  }
};
