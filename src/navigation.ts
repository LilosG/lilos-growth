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
          text: "AI Search (AEO)",
          href: "/services/ai-search-optimization",
          description: "Get recommended by ChatGPT, Perplexity & Google AI",
          badge: "Popular",
        },
        {
          text: "ChatGPT Business Profile",
          href: "/services/chatgpt-business-profile",
          description: "Claim, verify & manage your OpenAI Business Hub listing ($300/mo)",
          badge: "New",
        },
        {
          text: "Local SEO & Business Profiles",
          href: "/services/local-seo",
          description: "Google Maps, GBP, Bing, Yelp & high-intent local rankings",
        },
        {
          text: "Websites & Hosting",
          href: "/services/web-design",
          description: "Fast, schema-first Astro sites built to rank & convert",
        },
        {
          text: "AI Automations",
          href: "/automations",
          description: "Speed-to-lead, invoice chasing & custom AI workflows",
        },
        {
          text: "Electrical Permit Packets",
          href: "/automations/electrical-permit-packets",
          description: "Automated EV charger, subpanel & service upgrade permit packets",
          badge: "New",
        },
      ],
    },
    { text: "Results", href: "/results" },
    { text: "Pricing", href: "/packages" },
    { text: "Free Tools", href: "/local-seo-tools" },
    { text: "Blog", href: "/blog" },
  ],
  actions: [{ text: "Get a Free Audit", href: "/contact#book" }],
};
