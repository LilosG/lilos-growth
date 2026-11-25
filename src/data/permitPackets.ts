/**
 * Electrical permit packet automation — single source of truth for
 * /automations/electrical-permit-packets and its components.
 *
 * Copy mirrors the outreach page (electrical-permit-packets.vercel.app) so
 * cold emails and the site say the same thing. Keep claims limited to what
 * Mike has stated: packets are drafts for a licensed electrician's review,
 * and permit approval is up to the city.
 */

export const PERMIT_PACKETS_PATH = "/automations/electrical-permit-packets";
export const PERMIT_PACKETS_URL = `https://lilosgrowth.com${PERMIT_PACKETS_PATH}`;

export const permitPacketsMeta = {
  title: "Electrical Permit Packet Automation | Lilos Growth",
  description:
    "Turn walkthrough notes into draft electrical permit packets for EV chargers, panel upgrades, subpanels and 240 V circuits, set up for your city's checklist.",
  eyebrow: "For electrical contractors",
  h1: "Electrical permit packets, ready for your review.",
  intro:
    "A system built for your company that turns walkthrough notes into a draft permit packet for EV chargers, panel and service upgrades, subpanels and 240 V circuits. Each packet is set up for your city's checklist, so you spend your time reviewing it, not assembling it.",
  founder:
    "I'm Mike Prickett, owner of Lilos Growth in San Diego. We help local service companies with websites, local SEO and automations like this one.",
};

export type PermitJobTypeKey = "ev-charger" | "service-upgrade" | "subpanel" | "appliance-circuit";

export interface PermitSamplePage {
  /** Page number in the sample PDF; matches page-N.jpg / thumb-N.jpg in src/assets. */
  page: number;
  caption: string;
  alt: string;
}

export interface PermitJobType {
  key: PermitJobTypeKey;
  /** Short label for pickers and tabs. */
  shortLabel: string;
  title: string;
  icon: string;
  subtitle?: string;
  description: string;
  /** What a packet can include for this job type. */
  includes: string[];
  sample: {
    about: string;
    pdfPages: number;
    pages: PermitSamplePage[];
  };
}

export const permitJobTypes: PermitJobType[] = [
  {
    key: "ev-charger",
    shortLabel: "EV charger",
    title: "EV charger",
    icon: "tabler:charging-pile",
    description:
      "Application, site plan, one-line diagram, load calculation and equipment sheets for a Level 2 charger.",
    includes: [
      "Permit application",
      "Site plan",
      "Single-line diagram",
      "Load calculation",
      "Equipment spec sheets",
      "Scope of work",
    ],
    sample: {
      about:
        "A made-up EV job: a 40 amp charger in the attached garage, wired from the main panel on a 200 amp service. It follows the town's submittal checklist.",
      pdfPages: 7,
      pages: [
        {
          page: 1,
          caption: "Checklist, checks and flagged items",
          alt: "Sample cover page matching each item on the town's checklist, with engineering checks and items flagged for review",
        },
        {
          page: 3,
          caption: "Site plan on the aerial photo",
          alt: "Sample site plan drawn to scale on an aerial photo, showing the lot lines with dimensions, the main panel, the charger and the wire route",
        },
        {
          page: 4,
          caption: "One-line diagram and conduit schedule",
          alt: "Sample one-line diagram with the conductor and conduit schedule",
        },
        {
          page: 5,
          caption: "Load calculation",
          alt: "Sample load calculation totaling 132.5 amps on a 200 amp service",
        },
      ],
    },
  },
  {
    key: "service-upgrade",
    shortLabel: "Panel / service",
    title: "Panel / service upgrade",
    icon: "tabler:layout-board-split",
    description:
      "Load calculation, riser diagram, site plan and the utility service request for a new service or panel.",
    includes: [
      "Permit application",
      "Site plan",
      "Riser diagram",
      "Load calculation",
      "Utility service request",
      "Equipment spec sheets",
      "Scope of work",
    ],
    sample: {
      about:
        "A made-up service upgrade: an overhead service going from 100 to 200 amps with a new meter and main panel, and a planned EV charger in the load calculation. It uses a general checklist, and your city's rules are added in setup.",
      pdfPages: 8,
      pages: [
        {
          page: 1,
          caption: "Checklist, checks and flagged items",
          alt: "Sample cover page with the checklist, engineering checks and items flagged for review",
        },
        {
          page: 3,
          caption: "Site plan on the aerial photo",
          alt: "Sample site plan drawn to scale on an aerial photo, showing the lot lines with dimensions, the meter and the main panel",
        },
        {
          page: 4,
          caption: "Riser diagram and conduit schedule",
          alt: "Sample riser diagram from the utility service to the meter-main and panel, with grounding electrodes and the conductor and conduit schedule",
        },
        {
          page: 5,
          caption: "Load calculation",
          alt: "Sample load calculation totaling 158.3 amps, with the new 200 amp service",
        },
      ],
    },
  },
  {
    key: "subpanel",
    shortLabel: "Subpanel / feeder",
    title: "Subpanel / feeder",
    icon: "tabler:layout-board",
    description:
      "Feeder sizing and schedule, voltage drop, one-line diagram, load calculation and site plan.",
    includes: [
      "Permit application",
      "Site plan",
      "Single-line diagram",
      "Feeder schedule",
      "Load calculation",
      "Equipment spec sheets",
      "Scope of work",
    ],
    sample: {
      about:
        "A made-up subpanel job: a 100 amp subpanel in a detached building, fed by a 90 foot feeder from the main panel on a 200 amp service. It uses a general checklist, and your city's rules are added in setup.",
      pdfPages: 8,
      pages: [
        {
          page: 1,
          caption: "Checklist, checks and flagged items",
          alt: "Sample cover page with the checklist, engineering checks and items flagged for review",
        },
        {
          page: 3,
          caption: "Site plan on the aerial photo",
          alt: "Sample site plan drawn to scale on an aerial photo, showing the lot lines with dimensions, the main panel, the subpanel and the feeder route",
        },
        {
          page: 4,
          caption: "One-line diagram and feeder conductors",
          alt: "Sample one-line diagram with the feeder conductors, equipment grounding conductor and grounding",
        },
        {
          page: 6,
          caption: "Load calculation",
          alt: "Sample load calculation totaling 137.8 amps on a 200 amp service",
        },
      ],
    },
  },
  {
    key: "appliance-circuit",
    shortLabel: "240 V circuit",
    title: "240 V circuits",
    icon: "tabler:plug-connected",
    subtitle: "Hot tubs, saunas, heat pumps, mini-splits",
    description:
      "Circuit sizing, a one-line diagram with the circuit schedule, load calculation and site plan.",
    includes: [
      "Permit application",
      "Site plan",
      "One-line diagram with circuit schedule",
      "Load calculation",
      "Equipment spec sheets",
      "Scope of work",
    ],
    sample: {
      about:
        "A made-up hot tub job: a 40 amp outdoor circuit run 40 feet from the main panel on a 200 amp service, with the spa's GFCI protection and disconnect distance checked. It uses a general checklist, and your city's rules are added in setup.",
      pdfPages: 7,
      pages: [
        {
          page: 1,
          caption: "Checklist, checks and flagged items",
          alt: "Sample cover page with the checklist, engineering checks and items flagged for review",
        },
        {
          page: 3,
          caption: "Site plan on the aerial photo",
          alt: "Sample site plan drawn to scale on an aerial photo, showing the lot lines with dimensions, the main panel, the hot tub and the circuit route",
        },
        {
          page: 4,
          caption: "One-line diagram, breaker and disconnect",
          alt: "Sample one-line diagram with the conductors, breaker and disconnect",
        },
        {
          page: 5,
          caption: "Load calculation",
          alt: "Sample load calculation totaling 150.3 amps on a 200 amp service",
        },
      ],
    },
  },
];

export const samplePdfHref = (key: PermitJobTypeKey) =>
  `/downloads/permit-packets/${key}-sample-permit-packet.pdf`;

export const permitSteps = [
  {
    tag: "On site",
    owner: "field",
    title: "Pick the job",
    description: "Choose EV charger, panel or service upgrade, subpanel or 240 V circuit.",
  },
  {
    tag: "On site",
    owner: "field",
    title: "Capture the job",
    description:
      "Fill in a short form on your phone: address, equipment, panel, wire run and photos.",
  },
  {
    tag: "Automatic",
    owner: "system",
    title: "Build the packet",
    description: "The system runs the numbers, drafts the paperwork and flags anything missing.",
  },
  {
    tag: "You",
    owner: "you",
    title: "Review and approve",
    description: "Check everything, fix what's flagged and sign off. Nothing moves without you.",
  },
  {
    tag: "You",
    owner: "you",
    title: "Submit",
    description: "Send it to your city, or have your office do it, and track where it stands.",
  },
] as const;

/** Savings calculator rows; keys match the calculator's input ids. */
export const permitCalculatorJobs = [
  { key: "ev", label: "EV charger", permits: 4, hours: 4 },
  { key: "service", label: "Panel / service upgrade", permits: 1, hours: 6 },
  { key: "subpanel", label: "Subpanel / feeder", permits: 1, hours: 5 },
  { key: "circuit", label: "240 V circuits", permits: 2, hours: 3 },
] as const;

export const permitCalculatorDefaults = {
  reviewHours: 1,
  hourlyRate: 75,
  serviceFee: 250,
};

const packageInclusions = [
  "City checklists for the cities included in setup",
  "Testing on your past jobs",
  "Your review and approval on every packet",
  "Optional monthly management",
];

export const permitPackages = [
  {
    kicker: "One job type",
    name: "Single type",
    scope: "One job type, set up for your cities.",
    inclusions: packageInclusions,
    featured: false,
  },
  {
    kicker: "Two job types",
    name: "Electrification bundle",
    scope: "EV charger and panel / service upgrade.",
    inclusions: packageInclusions,
    featured: false,
  },
  {
    kicker: "Most complete",
    name: "Full package",
    scope:
      "All four job types: EV charger, panel / service upgrade, subpanel / feeder and 240 V circuits.",
    inclusions: packageInclusions,
    featured: true,
  },
];

export const permitPromises = [
  {
    title: "Set up for your city",
    description:
      "It's built around your local forms, checklist and code edition, because every permit office is different.",
  },
  {
    title: "Tested on your past jobs",
    description:
      "We run real past jobs through it and compare the results before you use it on a new one.",
  },
  {
    title: "Your license, your approval",
    description:
      "You review every packet. The system prepares drafts, and the decisions stay with you.",
  },
  {
    title: "Build it, or have us run it too",
    description:
      "We build it and get it working for you. If you'd like, we can also keep it updated as forms change. Using job software? We can look at connecting it during setup.",
  },
];

/** Guides linked from the permit page; each one links back here. */
export const permitReadingList = [
  {
    href: "/blog/ev-charger-permit-checklist-electricians",
    title: "EV Charger Permit Checklist for Electricians",
  },
  {
    href: "/blog/how-to-automate-electrical-permit-paperwork",
    title: "How to Automate Electrical Permit Paperwork",
  },
  {
    href: "/blog/permit-expediter-vs-permit-automation-electricians",
    title: "Permit Expediter vs. Permit Automation for Electricians",
  },
  {
    href: "/blog/top-automations-for-electrical-contractors",
    title: "Top 5 Automations for Electrical Contractors",
  },
  {
    href: "/blog/electrical-permit-packet-generator",
    title: "Electrical Permit Packet Generator Explained",
  },
  {
    href: "/blog/hand-drawn-permit-plans-vs-packet-generator",
    title: "Hand-Drawn Permit Plans vs. Packet Generator",
  },
];

export const permitDisclaimer =
  "Packets are drafts for a licensed electrician's review. Permit approval is up to your city.";
