export interface NavSubLink {
  text: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavLink {
  text: string;
  href: string;
  links?: ReadonlyArray<NavSubLink>;
}

export const headerData: {
  links: ReadonlyArray<NavLink>;
  actions: ReadonlyArray<{ text: string; href: string }>;
} = {
  links: [
    {
      text: "Services",
      href: "/services",
      links: [
        {
          text: "Websites & Hosting",
          href: "/services/web-design",
          description: "Fast, schema-first Astro sites built to rank & convert",
        },
        {
          text: "GBP Creation & Optimization",
          href: "/services/google-business-profile-optimization",
          description: "Google Business Profile setup, verification & monthly management",
        },
        {
          text: "Local SEO",
          href: "/services/local-seo",
          description: "Google Map Pack rankings, service × city pages & citations",
        },
        {
          text: "AI Search (AEO / GEO)",
          href: "/services/ai-search-optimization",
          description: "Get recommended by ChatGPT, Perplexity, Gemini & Google AI",
        },
        {
          text: "AI Automations",
          href: "/automations",
          description: "Speed-to-lead, electrical permit packets, invoicing & routing",
        },
      ],
    },
    { text: "Automations", href: "/automations" },
    { text: "Results", href: "/results" },
    { text: "Pricing", href: "/packages" },
    { text: "Free Site Preview", href: "/free-website-preview" },
    { text: "Free Tools", href: "/local-seo-tools" },
    { text: "Blog", href: "/blog" },
  ],
  actions: [{ text: "Get a Free Audit", href: "/contact#book" }],
};
