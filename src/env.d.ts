/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_GA_ID?: string;
  readonly PUBLIC_GOOGLE_MEASUREMENT_ID?: string;
  readonly PUBLIC_GBP_INTRO_CHECKOUT_URL?: string;
  readonly GOOGLE_MAPS_API_KEY?: string;
  readonly GOOGLE_PLACES_API_KEY?: string;
  readonly RESEND_API_KEY?: string;
  readonly RESEND_FROM_EMAIL?: string;
  readonly LEAD_NOTIFY_EMAIL?: string;
  readonly LEAD_DESK_API_URL?: string;
  readonly PREVIEW_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
