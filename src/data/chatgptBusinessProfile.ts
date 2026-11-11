/**
 * ChatGPT business profile service — single source of truth for the
 * service page, the homepage spotlight, and the services index card.
 *
 * Facts about OpenAI's program ("Businesses in ChatGPT", managed in
 * Business Hub, beta launched Nov 10, 2026) come from OpenAI's
 * announcement and setup documentation. Keep claims here limited to
 * what OpenAI has published; never promise placement or timelines.
 */

export const CHATGPT_PROFILE_PATH = "/services/chatgpt-business-profile";
export const CHATGPT_PROFILE_URL = `https://lilosgrowth.com${CHATGPT_PROFILE_PATH}`;
export const BUSINESS_HUB_URL = "https://chatgpt.com/business-hub";
export const PROGRAM_LAUNCH_DATE = "November 10, 2026";

export const chatgptProfileMeta = {
  title: "ChatGPT Business Profile Setup & Management | Lilos Growth",
  description:
    "We claim, verify, optimize, and manage your ChatGPT business profile in OpenAI's Business Hub, then track mentions and clicks. $300/mo, no setup fee.",
  h1: "ChatGPT Business Profile Setup & Management",
  eyebrow: "For Local Businesses",
  heroAnswer:
    "A ChatGPT business profile is the verified listing for your business inside ChatGPT, managed through OpenAI's Business Hub. We claim it, verify ownership, optimize every field, align it with your other listings, and report on how often ChatGPT shows your business and sends you clicks.",
};

/** Short pitch reused on the homepage spotlight and the services index. */
export const chatgptProfileSummary = {
  eyebrow: `New · Launched ${PROGRAM_LAUNCH_DATE}`,
  heading: "ChatGPT business profiles — claimed, verified, and managed for you.",
  body: "OpenAI now lets businesses claim their profile inside ChatGPT, used by 1.2 billion people a week. It's a separate listing from your Google Business Profile, with its own verification and its own reporting. We set it up right and manage it every month.",
  cardTitle: "Get your business verified inside ChatGPT",
  cardBody:
    "We claim your profile in OpenAI's Business Hub, complete verification, optimize every field, and report on ChatGPT mentions and clicks. $300/mo, no setup fee.",
  points: [
    "Claim and ownership verification in Business Hub",
    "Persona identity verification for the blue check",
    "Optimized description, category, website, logo, and cover",
    "Monthly reporting on ChatGPT mentions and website clicks",
  ],
};

/** What's included — rendered by components/offers/IncludedList. */
export const chatgptProfileIncluded = [
  {
    icon: "tabler:search",
    title: "Listing search and claim",
    detail:
      "We find your existing listing in Business Hub, confirm it's the right one, and start the claim. If someone else already claimed it, we file a Dispute ownership request.",
  },
  {
    icon: "tabler:shield-check",
    title: "Ownership verification",
    detail:
      "We pick the fastest method your listing offers, a code to your business phone or email, or a DNS TXT record on your domain, and handle the DNS work ourselves.",
  },
  {
    icon: "tabler:id-badge-2",
    title: "Persona identity verification",
    detail:
      "Claim approval isn't full verification. We prepare the business records Persona checks so your name, address, and registration match and the blue check goes live.",
  },
  {
    icon: "tabler:writing",
    title: "Profile optimization",
    detail:
      "A specific, plain-language description of what you do, who you serve, and where; the best-fit category; your website; and a correctly sized logo and cover photo.",
  },
  {
    icon: "tabler:map-pins",
    title: "Location-by-location setup",
    detail:
      "Claiming your brand does not claim your locations. We claim and set up each eligible U.S. location profile separately so every one is accurate.",
  },
  {
    icon: "tabler:arrows-exchange",
    title: "Listing alignment",
    detail:
      "ChatGPT draws on other sources too. We match your name, phone, hours, and services across Google, Bing Places, Apple Business, and Yelp so every source agrees.",
  },
  {
    icon: "tabler:users-plus",
    title: "Agency access, your ownership",
    detail:
      "You stay the admin. You add us as your agency in Business Hub and we manage the profile from our own ChatGPT account — no shared passwords.",
  },
  {
    icon: "tabler:chart-bar",
    title: "Monthly insights report",
    detail:
      "Mentions, website clicks, and discovery topics from Business Hub, plus ChatGPT referral visits in Google Analytics, in a plain-English report every month.",
  },
];

/** Process — rendered by components/offers/HowItWorks (three steps). */
export const chatgptProfileSteps = [
  {
    title: "Claim and verify",
    desc: "We locate your listing in Business Hub, complete ownership verification, and guide the Persona identity check that unlocks editing, insights, and the blue check.",
  },
  {
    title: "Optimize and align",
    desc: "We write and submit an accurate, specific profile, then bring your Google, Bing, Apple, and Yelp listings and your website into agreement with it.",
  },
  {
    title: "Manage and report",
    desc: "Every month we review your profile, publish needed updates, watch for ownership disputes, and report on mentions, clicks, and discovery topics.",
  },
];

/** What OpenAI launched — plain facts for the explainer section. */
export const chatgptProfileFacts = [
  {
    title: "A verified profile inside ChatGPT",
    description:
      "Businesses in ChatGPT is OpenAI's beta program for business presence in ChatGPT. Owners claim a profile in Business Hub, verify it, and keep their information current. Verified profiles show a blue check.",
  },
  {
    title: "Two verification steps, not one",
    description:
      "First you prove you control the business by phone, business email, a DNS record, or Shopify. Then Persona verifies your identity and business records. Until both are approved, you can't publish edits or view insights.",
  },
  {
    title: "Insights straight from OpenAI",
    description:
      "Verified businesses see 28 days of aggregate data: mentions, website clicks, and discovery topics. For a local business, a mention counts when ChatGPT shows a result for that location, even if nobody clicks.",
  },
  {
    title: "Local businesses claim existing listings",
    description:
      "For now, local stores and restaurants can claim only an existing U.S. listing in ChatGPT. Each location is managed separately, and claiming the main brand leaves the locations unclaimed.",
  },
];

/** GBP vs. ChatGPT business profile comparison table. */
export const chatgptVsGbp = [
  {
    area: "Where it appears",
    gbp: "Google Search, Google Maps, and the Map Pack",
    chatgpt: "ChatGPT answers and the business profile users open from them",
  },
  {
    area: "Where you manage it",
    gbp: "Google Business Profile",
    chatgpt: "OpenAI Business Hub",
  },
  {
    area: "Status",
    gbp: "Mature platform",
    chatgpt: `Beta, launched ${PROGRAM_LAUNCH_DATE}`,
  },
  {
    area: "Verification",
    gbp: "Google's verification flow (video, phone, email, or mail)",
    chatgpt: "Phone, email, DNS, or Shopify, then Persona identity verification",
  },
  {
    area: "New local listings",
    gbp: "You can create a new listing",
    chatgpt: "Local businesses can claim only an existing U.S. listing for now",
  },
  {
    area: "What you edit",
    gbp: "Categories, services, hours, photos, posts, and more",
    chatgpt: "Website, description, category, logo, cover photo, and policies",
  },
  {
    area: "Reporting",
    gbp: "Views, calls, website clicks, and direction requests",
    chatgpt: "Mentions, website clicks, and discovery topics (28 days)",
  },
];

/** "Angles" — the levers that influence whether ChatGPT shows a business. */
export const chatgptVisibilityLevers = [
  {
    title: "A claimed, accurate profile",
    description:
      "Your verified profile is the information you control directly. OpenAI says claiming doesn't guarantee placement and that it may supplement your details from other sources, so accuracy matters more than volume.",
  },
  {
    title: "The listings ChatGPT leans on",
    description:
      "BrightLocal's August 2026 research found Yelp in about 80% of ChatGPT local answers, with Apple Business also among its sources. Claimed, consistent Yelp, Apple, and Bing listings give ChatGPT matching facts to work with.",
  },
  {
    title: "Consistent business data everywhere",
    description:
      "SOCi's 2026 Local Visibility Index, as reported by BrightLocal, found only 68% of contact details shown by ChatGPT and Perplexity matched the business's Google profile. One master record, copied everywhere, closes that gap.",
  },
  {
    title: "A website ChatGPT can read and cite",
    description:
      "Answer-first service and location pages, LocalBusiness schema, and robots.txt rules that let OpenAI's search crawler in give ChatGPT a first-party source to cite and link.",
  },
  {
    title: "Reviews and third-party mentions",
    description:
      "Recent reviews and mentions from independent local sources corroborate what your profile says. Agreement across sources is what makes a business safe to recommend.",
  },
  {
    title: "Measured over many runs",
    description:
      "BrightLocal found two runs of the same ChatGPT local search shared only 23% of their businesses. We track a fixed set of buyer questions over time instead of judging by one answer.",
  },
];

export const chatgptProfileFaqs = [
  {
    q: "What is a ChatGPT business profile?",
    a: "It's the listing for your business inside ChatGPT. Through OpenAI's Business Hub, owners can claim the profile, verify it, update their website, description, category, logo, and cover photo, and see insights on how ChatGPT shows the business.",
  },
  {
    q: "How do I claim my business on ChatGPT?",
    a: "Open Business Hub from the ChatGPT sidebar, search for your business, select your listing, and choose a verification method: a code to your business phone or email, a DNS TXT record, or Shopify. After OpenAI approves the claim, you complete Persona identity verification. We handle every step with you.",
  },
  {
    q: "Does claiming a ChatGPT business profile cost anything?",
    a: "OpenAI lists no fee for claiming or verification, and you don't need an ads account or ChatGPT Enterprise. Our management service is $300 per month, month-to-month, with no setup fee.",
  },
  {
    q: "My local business doesn't show up in Business Hub. What now?",
    a: "Right now, local stores and restaurants can claim only an existing U.S. listing. If ChatGPT has no listing for you yet, we work on the sources ChatGPT draws from, such as your website, Yelp, Apple Business, and Bing Places, and claim the profile as soon as it appears.",
  },
  {
    q: "Will claiming my profile make ChatGPT recommend my business?",
    a: "Not by itself. OpenAI says claiming doesn't guarantee higher placement or sales, and advertising doesn't influence its recommendations. A claimed profile gives ChatGPT accurate details and gives you data; the rest of the work is consistent listings, reviews, and a website ChatGPT can cite. No one can guarantee placement.",
  },
  {
    q: "Is this the same as my Google Business Profile?",
    a: "No. They're separate platforms with separate verification and reporting, and one doesn't update the other. You need both. We keep them consistent so Google and ChatGPT show the same facts about your business.",
  },
  {
    q: "Do I have to give you my ChatGPT login?",
    a: "No. Whoever claims the business is the admin and can give an agency access, with each person signing in with their own ChatGPT account. The Persona identity check uses the owner's details, so that one step needs you; we prepare everything for it.",
  },
  {
    q: "What do the Business Hub insights show?",
    a: "Aggregate activity from the past 28 days: mentions, website clicks, and discovery topics, the common themes in conversations where you appear. OpenAI doesn't share individual chats, and a blank number can mean low volume rather than zero.",
  },
  {
    q: "Can my business get a ChatGPT Business Agent?",
    a: "Business Agents are currently limited to eligible U.S. ecommerce and online service businesses, so most local service businesses can't publish one yet. A profile doesn't require an agent, and we'll tell you when your category becomes eligible.",
  },
  {
    q: "Is ChatGPT profile management included in your packages?",
    a: "Yes. It's included in every GBP + SEO package, Local, Growth, and Authority, just like Google Business Profile management. It's also available on its own for $300 per month.",
  },
];
