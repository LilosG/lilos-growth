import type { APIRoute } from "astro";
import { business } from "~/data/business";
import { escapeHtml, sendResendEmail } from "~/lib/resend";

export const prerender = false;

interface PreviewItem {
  style: string;
  label: string;
  badge: string;
  public_url: string;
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

async function resolveGbpPhotoUrls(
  photoRefs: Array<{ name?: string }>,
  apiKey: string,
  maxPhotos = 3
): Promise<string[]> {
  const urls: string[] = [];
  for (const ref of photoRefs) {
    if (urls.length >= maxPhotos) break;
    const name = typeof ref?.name === "string" ? ref.name.trim() : "";
    if (!name.startsWith("places/")) continue;

    const mediaUrl = new URL(`https://places.googleapis.com/v1/${name}/media`);
    mediaUrl.searchParams.set("maxWidthPx", "1400");
    mediaUrl.searchParams.set("key", apiKey);

    try {
      const res = await fetch(mediaUrl, {
        headers: { "X-Goog-Api-Key": apiKey },
        redirect: "manual",
        signal: AbortSignal.timeout(4000),
      });
      const loc = res.headers.get("location");
      if (loc && loc.startsWith("https://") && !loc.includes("key=")) {
        urls.push(loc);
      }
    } catch {
      // Ignore individual photo resolution failures; never block preview generation
    }
  }
  return urls;
}

async function prefetchSiteHtml(websiteUrl: string | null): Promise<string | null> {
  if (!websiteUrl) return null;
  let parsed: URL;
  try {
    parsed = new URL(websiteUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  try {
    const res = await fetch(parsed.toString(), {
      method: "GET",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return null;
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml+xml")) {
      return null;
    }

    const reader = res.body?.getReader();
    if (!reader) return null;

    const maxBytes = 500_000;
    const chunks: Uint8Array[] = [];
    let total = 0;

    while (total < maxBytes) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      const slice = value.byteLength > maxBytes - total ? value.subarray(0, maxBytes - total) : value;
      chunks.push(slice);
      total += slice.byteLength;
    }
    try {
      await reader.cancel();
    } catch {
      // Ignore stream close errors after reading budget
    }

    if (total < 120) return null;
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(merged);
  } catch {
    return null;
  }
}

async function fetchPlaceDetails(placeId: string, apiKey: string, sessionToken?: string) {
  const fields = [
    "id",
    "displayName",
    "formattedAddress",
    "addressComponents",
    "nationalPhoneNumber",
    "websiteUri",
    "googleMapsUri",
    "primaryType",
    "primaryTypeDisplayName",
    "editorialSummary",
    "rating",
    "userRatingCount",
    "location",
    "regularOpeningHours",
    "reviews",
    "photos",
  ].join(",");

  const detailUrl = new URL(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`
  );
  if (sessionToken) {
    detailUrl.searchParams.set("sessionToken", sessionToken);
  }

  const res = await fetch(detailUrl, {
    headers: {
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": fields,
    },
    signal: AbortSignal.timeout(8000),
  });

  if (res.ok) {
    const d = (await res.json()) as Record<string, unknown>;
    const comps =
      (d.addressComponents as Array<{ types?: string[]; longText?: string; shortText?: string }>) ||
      [];
    const findComp = (t: string, short = false) => {
      const c = comps.find((item) => item.types?.includes(t));
      return c ? (short ? c.shortText : c.longText) || null : null;
    };
    const streetNum = findComp("street_number");
    const route = findComp("route");
    const street = [streetNum, route].filter(Boolean).join(" ") || null;
    const city =
      findComp("locality") || findComp("sublocality") || findComp("administrative_area_level_2");
    const state = findComp("administrative_area_level_1", true);
    const hoursObj = d.regularOpeningHours as { weekdayDescriptions?: string[] } | undefined;
    const locObj = d.location as { latitude?: number; longitude?: number } | undefined;
    const dispObj = d.displayName as { text?: string } | undefined;
    const ptDispObj = d.primaryTypeDisplayName as { text?: string } | undefined;
    const summaryObj = d.editorialSummary as { text?: string } | undefined;
    const photoRefs = Array.isArray(d.photos)
      ? (d.photos as Array<{ name?: string }>).slice(0, 3)
      : [];
    const websiteUrl = (d.websiteUri as string) || null;

    const [photoUrls, prefetchedHtml] = await Promise.all([
      resolveGbpPhotoUrls(photoRefs, apiKey, 3),
      prefetchSiteHtml(websiteUrl),
    ]);

    return {
      place_id: placeId,
      name: String(dispObj?.text || "Local Business"),
      formatted_address: (d.formattedAddress as string) || null,
      street,
      city,
      state,
      phone: (d.nationalPhoneNumber as string) || null,
      website_url: websiteUrl,
      google_maps_uri: (d.googleMapsUri as string) || null,
      primary_type: (d.primaryType as string) || null,
      primary_type_display: ptDispObj?.text || null,
      editorial_summary: summaryObj?.text || null,
      rating: typeof d.rating === "number" ? d.rating : null,
      review_count: typeof d.userRatingCount === "number" ? d.userRatingCount : null,
      lat: typeof locObj?.latitude === "number" ? locObj.latitude : null,
      lng: typeof locObj?.longitude === "number" ? locObj.longitude : null,
      weekday_descriptions: hoursObj?.weekdayDescriptions || [],
      reviews: Array.isArray(d.reviews) ? d.reviews.slice(0, 5) : [],
      photo_urls: photoUrls,
      prefetched_html: prefetchedHtml,
    };
  }

  // Fallback to legacy Place Details API
  const legacyUrl = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  legacyUrl.searchParams.set("place_id", placeId);
  legacyUrl.searchParams.set(
    "fields",
    "place_id,name,formatted_address,address_components,formatted_phone_number,website,url,types,rating,user_ratings_total,geometry,opening_hours,reviews"
  );
  legacyUrl.searchParams.set("key", apiKey);
  const legRes = await fetch(legacyUrl, { signal: AbortSignal.timeout(8000) });
  const legJson = (await legRes.json()) as { result?: Record<string, unknown> };
  const r = legJson.result;
  if (!r) {
    throw new Error("Could not load Google Business Profile details");
  }
  const comps =
    (r.address_components as Array<{
      types?: string[];
      long_name?: string;
      short_name?: string;
    }>) || [];
  const findComp = (t: string, short = false) => {
    const c = comps.find((item) => item.types?.includes(t));
    return c ? (short ? c.short_name : c.long_name) || null : null;
  };
  const street = [findComp("street_number"), findComp("route")].filter(Boolean).join(" ") || null;
  const types = (r.types as string[]) || [];
  const primaryType =
    types.find((t) => !["point_of_interest", "establishment"].includes(t)) || "local_business";
  const oh = r.opening_hours as { weekday_text?: string[] } | undefined;
  const geom = r.geometry as { location?: { lat?: number; lng?: number } } | undefined;
  const legacyReviews = ((r.reviews as Array<Record<string, unknown>>) || [])
    .slice(0, 5)
    .map((rv) => ({
      rating: rv.rating,
      text: { text: String(rv.text || "") },
      authorAttribution: {
        displayName: String(rv.author_name || ""),
        uri: String(rv.author_url || ""),
        photoUri: String(rv.profile_photo_url || ""),
      },
    }));
  const websiteUrl = (r.website as string) || null;
  const prefetchedHtml = await prefetchSiteHtml(websiteUrl);

  return {
    place_id: placeId,
    name: String(r.name || "Local Business"),
    formatted_address: (r.formatted_address as string) || null,
    street,
    city: findComp("locality") || findComp("sublocality"),
    state: findComp("administrative_area_level_1", true),
    phone: (r.formatted_phone_number as string) || null,
    website_url: websiteUrl,
    google_maps_uri: (r.url as string) || null,
    primary_type: primaryType,
    primary_type_display: primaryType.replace(/_/g, " "),
    editorial_summary: null,
    rating: typeof r.rating === "number" ? r.rating : null,
    review_count: typeof r.user_ratings_total === "number" ? r.user_ratings_total : null,
    lat: geom?.location?.lat ?? null,
    lng: geom?.location?.lng ?? null,
    weekday_descriptions: oh?.weekday_text || [],
    reviews: legacyReviews,
    photo_urls: [],
    prefetched_html: prefetchedHtml,
  };
}

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request payload" }, 400);
  }

  const placeId = String(body.place_id || "").trim();
  const email = String(body.email || "").trim();
  const contactName = String(body.contact_name || "").trim();
  const phone = String(body.phone || "").trim();
  const sessionToken = String(body.session_token || "").trim();

  if (!placeId) {
    return json({ error: "Please select your business from the dropdown first." }, 400);
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(
      { error: "Please enter a valid email address so we can send your preview links." },
      400
    );
  }

  const placesKey = (
    import.meta.env.GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    import.meta.env.GOOGLE_PLACES_API_KEY ||
    process.env.GOOGLE_PLACES_API_KEY ||
    ""
  ).trim();
  const leadDeskUrl = (
    import.meta.env.LEAD_DESK_API_URL ||
    process.env.LEAD_DESK_API_URL ||
    "https://138-199-222-64.nip.io"
  )
    .trim()
    .replace(/\/$/, "");
  const previewToken = (
    import.meta.env.PREVIEW_TOKEN ||
    process.env.PREVIEW_TOKEN ||
    ""
  ).trim();

  if (!placesKey || !previewToken) {
    console.error("Missing GOOGLE_PLACES_API_KEY or PREVIEW_TOKEN");
    return json({ error: "Preview builder is being configured. Please try again shortly." }, 503);
  }

  try {
    const placeDetails = await fetchPlaceDetails(placeId, placesKey, sessionToken || undefined);

    const upstream = await fetch(`${leadDeskUrl}/api/public/preview-pack`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Public-Preview-Token": previewToken,
      },
      body: JSON.stringify({
        place: placeDetails,
        lead: {
          contact_name: contactName || null,
          email,
          phone: phone || null,
        },
      }),
      signal: AbortSignal.timeout(45000),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      console.error("Lead Desk preview-pack error:", upstream.status, errText.slice(0, 300));
      return json(
        { error: "Could not build preview right now. Please try again in a moment." },
        502
      );
    }

    const pack = (await upstream.json()) as {
      business_name: string;
      city?: string;
      state?: string;
      previews: PreviewItem[];
    };

    const previews = pack.previews || [];
    const notifyTo =
      (import.meta.env.LEAD_NOTIFY_EMAIL || process.env.LEAD_NOTIFY_EMAIL || "").trim() ||
      business.email;

    const previewLinksHtml = previews
      .map(
        (p, i) => `
        <div style="padding:14px 16px;border:1px solid #e5e7eb;border-radius:10px;margin-bottom:10px;background:#f8fafc;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#f56b2a;">
            Option ${i + 1} · ${escapeHtml(p.label)}
          </div>
          <a href="${escapeHtml(p.public_url)}" style="display:inline-block;margin-top:6px;color:#111923;font-weight:700;font-size:15px;text-decoration:underline;">
            Open Live Preview →
          </a>
        </div>`
      )
      .join("");

    const previewLinksText = previews
      .map((p, i) => `Option ${i + 1} (${p.label}): ${p.public_url}`)
      .join("\n");

    const greetingName = contactName ? contactName.split(/\s+/)[0] : "there";

    await Promise.allSettled([
      sendResendEmail({
        to: email,
        replyTo: notifyTo,
        subject: `Your 3 live website previews for ${pack.business_name}`,
        text: `Hi ${greetingName},\n\nHere are the 3 live concept website designs we generated for ${pack.business_name}:\n\n${previewLinksText}\n\nWant one of these live on your domain? Click "Claim & Launch" in the top bar of your favorite design ($99/mo — hosting, SSL, domain connection & updates included, no upfront build fee), or reply right here if you want any photos or text tweaked first.\n\n— Mike\nLilos Growth\n${business.phoneDisplay}`,
        html: `
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:580px;margin:0 auto;color:#111923;line-height:1.6;">
            <h2 style="margin:0 0 8px;font-size:22px;">Your 3 live website previews for ${escapeHtml(pack.business_name)}</h2>
            <p style="margin:0 0 20px;color:#4b5563;">Built using your real Google reputation, business details, and branding. Click any design below to view it full-screen:</p>
            ${previewLinksHtml}
            <p style="margin:20px 0 12px;"><strong>Like one of them?</strong> You can launch it on your custom domain in 48 hours for <strong>$99/mo</strong> (zero upfront dev fee — SSL, hosting, lead routing &amp; updates included) using the <em>Claim &amp; Launch</em> button at the top of any preview, or reply directly to this email if you want us to swap any photos or services first.</p>
            <p style="color:#6b7280;font-size:13px;margin-top:24px;">— Mike at Lilos Growth · ${escapeHtml(business.phoneDisplay)}</p>
          </div>
        `,
      }),
      sendResendEmail({
        to: notifyTo,
        replyTo: email,
        subject: `🔥 Self-Serve Website Preview: ${pack.business_name}`,
        text: `Business: ${pack.business_name}\nLocation: ${[pack.city, pack.state].filter(Boolean).join(", ")}\nContact: ${contactName || "—"}\nEmail: ${email}\nPhone: ${phone || placeDetails.phone || "—"}\nCurrent Website: ${placeDetails.website_url || "None"}\n\nGenerated Previews:\n${previewLinksText}`,
        html: `
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;color:#111923;">
            <h2 style="margin:0 0 12px;">🔥 New Self-Serve Preview Generated</h2>
            <p><strong>Business:</strong> ${escapeHtml(pack.business_name)} (${escapeHtml([pack.city, pack.state].filter(Boolean).join(", "))})<br/>
            <strong>Contact:</strong> ${escapeHtml(contactName || "—")}<br/>
            <strong>Email:</strong> ${escapeHtml(email)}<br/>
            <strong>Phone:</strong> ${escapeHtml(phone || placeDetails.phone || "—")}<br/>
            <strong>Current Site:</strong> ${escapeHtml(placeDetails.website_url || "None")}</p>
            ${previewLinksHtml}
          </div>
        `,
      }),
    ]);

    return json(pack, 200);
  } catch (err) {
    const isTimeout =
      err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
    console.error("Preview generation failed:", err instanceof Error ? err.message : err);
    return json(
      {
        error: isTimeout
          ? "Preview generation timed out. Please try again."
          : "Could not complete preview generation. Please try again.",
      },
      isTimeout ? 504 : 502
    );
  }
};
