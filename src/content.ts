export type Kind = "website" | "product";

export type EnquiryKind = Kind | "unsure";

export type EnquiryQuestion = {
  id: "type" | "stage" | "timing";
  title: string;
  options: string[];
};

export type Path = {
  kind: Kind;
  title: string;
  intro: string;
  includes: string[];
  needs: string[];
  price: string | null;
  timeline: string | null;
  action: string;
};

export type Package = {
  name: string;
  audience: string;
  includes: string[];
  action: string;
  kind: EnquiryKind;
};

export type PricingDetail = { title: string; body: string };

export const thingsWeBuild = [
  "website",
  "first product",
  "online store",
  "mobile app",
];

const websiteIncludes = [
  "A website designed around what you sell",
  "Your own domain and business email",
  "An easy way for customers to call, book or message you",
  "Google Search and Maps set up",
];

const productIncludes = [
  "Help choosing what goes in version one and what can wait",
  "Design and development of a working app",
  "Sign-ups, payments and analytics where you need them",
  "A launch, so real people can start using it",
];

export const paths: Path[] = [
  {
    kind: "website",
    title: "I have a business",
    intro:
      "You have customers, but no website, or one you'd rather they didn't see.",
    includes: websiteIncludes,
    needs: [
      "What you sell and who usually buys it",
      "Your logo and photos, if you have them",
      "One person who can answer questions and approve the design",
    ],
    price: null,
    timeline: null,
    action: "Get my business online",
  },
  {
    kind: "product",
    title: "I have an idea",
    intro:
      "You know what should exist. You need a first version that people can use.",
    includes: productIncludes,
    needs: [
      "The problem you want to solve, and who has it",
      "Any sketches, notes or examples you like",
      "Time to try early versions and tell us what feels wrong",
    ],
    price: null,
    timeline: null,
    action: "Build my product",
  },
];

export const packagePrice = "Price after discussion";

export const packages: Package[] = [
  {
    name: "Business website",
    audience: "For a business that customers should be able to find online.",
    includes: websiteIncludes,
    action: "Get my business online",
    kind: "website",
  },
  {
    name: "First product",
    audience: "For a founder who needs a first version (MVP) people can use.",
    includes: productIncludes,
    action: "Build my product",
    kind: "product",
  },
  {
    name: "Automation",
    audience: "For a team that loses hours to the same jobs every week.",
    includes: [
      "Help choosing which jobs are worth automating",
      "Custom n8n workflows built around how you work",
      "Connections between the apps you already use",
      "Testing before it goes live, and a walkthrough after",
    ],
    action: "Automate my work",
    kind: "unsure",
  },
];

export const packageOptions: PricingDetail[] = [
  {
    title: "Online payments",
    body: "Let customers pay on your website or in your app.",
  },
  {
    title: "Bookings",
    body: "Let customers pick a time without calling you first.",
  },
  {
    title: "An automation",
    body: "Add an n8n workflow to a website or product, so new enquiries and orders go where you need them.",
  },
  {
    title: "Work after launch",
    body: "Keep us on for changes and new features once you're live.",
  },
];

export const priceFactors: PricingDetail[] = [
  {
    title: "How much there is to build",
    body: "The number of pages, features or workflows, and how much of it is custom.",
  },
  {
    title: "What it has to connect to",
    body: "Payments, bookings, email and any other software you already use.",
  },
  {
    title: "What you already have",
    body: "A logo, photos, text or designs that are ready to use mean less for us to make.",
  },
  {
    title: "When you need it",
    body: "A fixed launch date can change how we plan the work.",
  },
];

export const steps = [
  {
    title: "You tell us about it",
    body: "Answer a few quick questions on the contact page. A rough idea is plenty.",
    yourPart:
      "Tap the answers that fit and tell us where to reply. There's no message to write.",
  },
  {
    title: "We agree what gets built",
    body: "You get a written plan with the scope, the price and the delivery date before any work starts.",
    yourPart:
      "Read the plan, ask questions and tell us what to change. Nothing starts until you're happy with it.",
  },
  {
    title: "You watch it take shape",
    body: "We send you a private link to try as we build, so you can change your mind while changes are still easy.",
    yourPart: "Open the link on your own phone and tell us what feels wrong.",
  },
  {
    title: "It goes live",
    body: "We take care of the domain, the hosting and the launch, then hand over the logins and show you around.",
    yourPart: "Check everything one last time, then tell people about it.",
  },
];

export const questions = [
  {
    q: "I'm not technical. Is that a problem?",
    a: "No. Explain it the way you'd explain it to a friend. We'll turn that into a plan and leave out the jargon.",
  },
  {
    q: "I only have a rough idea. Is it too early?",
    a: "No. Working out what to build first is part of the job. If the idea needs more thought before you spend money on it, we'll tell you.",
  },
  {
    q: "What is an MVP?",
    a: "Short for minimum viable product. It's the smallest version that does the main job properly, so you can find out if people want it before you pay for the rest.",
  },
  {
    q: "I don't know which service I need. What should I do?",
    a: "Pick 'Not sure yet' on the contact page and answer the questions that follow. We'll suggest one when we reply.",
  },
  {
    q: "Can I change my mind partway through?",
    a: "Yes. That's what the private link is for. If a change makes the job bigger, we'll agree the new price and date with you before we start on it.",
  },
  {
    q: "Who owns the website and the code?",
    a: "You do. The domain, the code and the accounts are all in your name.",
  },
  {
    q: "What happens after launch?",
    a: "You'll know how to make everyday changes yourself. If you'd like us to keep working on it, we'll agree that separately.",
  },
];

export const boardMessages = [
  "WHO BUILT THIS? \nWE DID.",
  "YOUR SHOP, \nNOW OPEN ONLINE.",
  "FROM ROUGH IDEA \nTO WORKING APP.",
  "NOT TECHNICAL? \nNO PROBLEM.",
  "WHAT ARE WE \nBUILDING NEXT?",
];

export const enquiryKinds: { value: EnquiryKind; label: string }[] = [
  { value: "website", label: "A website for my business" },
  { value: "product", label: "A first version of my product" },
  { value: "unsure", label: "Not sure yet" },
];

const timingQuestion: EnquiryQuestion = {
  id: "timing",
  title: "When would you like it live?",
  options: [
    "As soon as possible",
    "In the next 3 months",
    "Later than that",
    "No fixed date",
  ],
};

export const enquiryQuestions: Record<EnquiryKind, EnquiryQuestion[]> = {
  website: [
    {
      id: "type",
      title: "What kind of business is it?",
      options: [
        "Shop or online store",
        "Restaurant or café",
        "Health, beauty or fitness",
        "Professional services",
        "Classes or coaching",
        "Something else",
      ],
    },
    {
      id: "stage",
      title: "Do you have a website now?",
      options: [
        "No, this is the first one",
        "Yes, but it needs replacing",
        "Only social media pages",
      ],
    },
    timingQuestion,
  ],
  product: [
    {
      id: "type",
      title: "What are you building?",
      options: [
        "A web app",
        "A mobile app",
        "A marketplace",
        "A tool for my own team",
        "Something else",
      ],
    },
    {
      id: "stage",
      title: "How far along is it?",
      options: [
        "Just an idea",
        "Notes or sketches",
        "Designs are ready",
        "Part of it is built",
      ],
    },
    timingQuestion,
  ],
  unsure: [
    {
      id: "type",
      title: "What are you hoping to do?",
      options: [
        "Get more customers",
        "Sell or take bookings online",
        "Test a new idea",
        "Save time on manual work",
        "Something else",
      ],
    },
    {
      id: "stage",
      title: "Where are you today?",
      options: [
        "I run a business",
        "I'm about to start one",
        "I'm exploring an idea",
      ],
    },
    timingQuestion,
  ],
};
