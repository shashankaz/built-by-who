export type EnquiryKind =
  "website" | "store" | "product" | "automation" | "calls" | "unsure";

export type EnquiryQuestion = {
  id: "type" | "stage" | "timing";
  title: string;
  options: string[];
};

export type Service = {
  kind: Exclude<EnquiryKind, "unsure">;
  title: string;
  line: string;
  includes: string[];
  needs: string[];
  action: string;
};

export type Detail = { title: string; body: string };

export const services: Service[] = [
  {
    kind: "website",
    title: "Website",
    line: "For a business that people should be able to find, trust and call.",
    includes: [
      "A design made around what you sell",
      "Pages that open fast on a phone",
      "Your own domain and business email",
      "A clear way to call, book or message you",
      "Google Search and Maps set up",
    ],
    needs: [
      "What you sell and who usually buys it",
      "Your logo and photos, if you have them",
      "One person who can say yes",
    ],
    action: "Start with a website",
  },
  {
    kind: "store",
    title: "Online store",
    line: "For selling without a counter.",
    includes: [
      "Product pages that answer a buyer’s questions",
      "Cart, payment and order emails",
      "Stock and prices you can change yourself",
      "Delivery and returns set up",
    ],
    needs: [
      "Your products, prices and photos",
      "A payment account in your name",
      "How you deliver today",
    ],
    action: "Open my store",
  },
  {
    kind: "product",
    title: "App or first product",
    line: "For an idea that people should be able to try.",
    includes: [
      "Help choosing what goes in version one and what can wait",
      "The design and a working app",
      "Sign-ups, payments and numbers where you need them",
      "A launch, so real people start using it",
    ],
    needs: [
      "The problem you want to solve, and who has it",
      "Any sketches, notes or examples you like",
      "Time to try early versions and tell us what feels wrong",
    ],
    action: "Build my idea",
  },
  {
    kind: "automation",
    title: "Automation",
    line: "For jobs you do the same way every week.",
    includes: [
      "Help choosing which jobs are worth it",
      "Workflows built around how you work",
      "The apps you already use, connected",
      "A test before it goes live, and a walkthrough after",
    ],
    needs: [
      "The steps, the way you do them today",
      "Access to the apps, from your own accounts",
      "One person who knows the job well",
    ],
    action: "Automate a job",
  },
  {
    kind: "calls",
    title: "Calling agent",
    line: "For the calls you miss, and the questions you answer twenty times a day.",
    includes: [
      "An assistant that answers in your business’s name",
      "Your own answers to the usual questions",
      "Bookings and messages, written down for you",
      "A person to pass the call to when it’s stuck",
    ],
    needs: [
      "The questions people ask you most",
      "Your hours, services and rules",
      "A phone number to use",
    ],
    action: "Answer my calls",
  },
];

export const servicesText = {
  title: "What we build",
  body: "Five kinds of work. Most projects need one or two of them. Try the small examples: they run on made-up data.",
  includes: "What you get",
  needs: "What we need from you",
  also: "We also do",
  end: {
    title: "Not sure which one?",
    body: "Answer a few quick questions and we’ll suggest one.",
    action: "Help me choose",
  },
};

export const costText = {
  title: "You’ll know what every rupee is for",
  home: "There’s no price list, because a page for a tutor and a store with 400 products aren’t the same job. We talk, then you get a written quote, line by line. Every line is open to discussion.",
  page: "We don’t publish a price, because no two jobs are the same size. Here’s how you get yours, and who each part is paid to.",
  link: "How a quote is made",
};

export type Cost = {
  title: string;
  paidTo: string;
  short: string;
  long: string;
};

export const costs: Cost[] = [
  {
    title: "Design and build",
    paidTo: "Paid to us",
    short: "Agreed on a call and written down before we start.",
    long: "Planning, design, code, testing and launch. You get the amount and the date in writing. If the job grows, we agree the new amount before we do the extra work.",
  },
  {
    title: "AI and automation tools",
    paidTo: "Paid to the tool’s maker",
    short: "Only if your project uses them, and from your own account.",
    long: "A calling agent or a workflow runs on services that charge for use. The account is yours, so you see the bill yourself and nobody stands in between.",
  },
  {
    title: "Domain and hosting",
    paidTo: "Paid to the company you pick",
    short: "You choose where your site lives.",
    long: "We suggest two or three that suit the job, explain the difference, and set up the one you choose. The account is in your name.",
  },
  {
    title: "Monthly care",
    paidTo: "Paid to us, if you want it",
    short: "Optional. For updates and small changes after launch.",
    long: "Updates, checks and small changes, for an amount agreed on the call. Skip it if you’d rather look after things yourself.",
  },
];

export const quote = {
  title: "What your quote looks like",
  body: "One page, in plain words. Cross out a line and we’ll talk about what happens without it.",
  tag: "Sample",
  for: "For: your business",
  lines: [
    "Design, two rounds of changes",
    "Five pages, with the text",
    "Bookings, with reminders",
    "Tested on real phones",
    "Launch, and an hour to show you around",
  ],
  amount: "agreed with you",
  total: "Total",
  note: "Nothing starts until you say yes.",
};

export const priceText = {
  factors: {
    title: "What moves the price",
    body: "These are the things we’ll ask about on the call.",
  },
  smaller: {
    title: "How to make it smaller",
    body: "We’d rather build the right small thing than half of a big one.",
  },
  end: {
    title: "Want your quote?",
    body: "A few quick taps, then we talk it through.",
    action: "Ask for a quote",
  },
};

export const smaller: Detail[] = [
  {
    title: "Start with the part that earns first",
    body: "A clinic may need bookings before a blog. We build that, and the rest can follow.",
  },
  {
    title: "Bring your own text and photos",
    body: "If they’re good, we use them and leave that line out of the quote.",
  },
  {
    title: "Leave out what you won’t use this year",
    body: "We’ll tell you what can wait. Adding it later isn’t a problem.",
  },
];

export const priceFactors: Detail[] = [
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

export const processText = {
  title: "How it goes",
  body: "Four steps from your first message to launch, with your part in each one.",
  link: "Your part in each step",
  yours: "Your part",
};

export const teamText = {
  title: "Who built this? We did.",
  sign: "Sign painters sign their work: a small name in the corner, under the big one. That’s where ours goes. The big name is yours.",
  short:
    "We’re a small freelance team. The people you talk to are the people who build it.",
  long: "We’re a small freelance team. The people you talk to are the people who design and build your project, so nothing gets lost on the way.",
  link: "Who we are",
  promisesTitle: "What you can hold us to",
  promises: [
    {
      title: "You see it while it’s being made",
      body: "You get a private link early, and it stays up to date as we work.",
    },
    {
      title: "It belongs to you",
      body: "The domain, the code and the accounts are in your name.",
    },
    {
      title: "The amount comes first",
      body: "You have it in writing before we start, line by line.",
    },
    {
      title: "We’ll say when you don’t need something",
      body: "Even when it makes the job smaller.",
    },
  ],
  peopleTitle: "The people",
};

export const steps = [
  {
    title: "You tell us about it",
    body: "Answer a few quick questions on the contact page. A rough idea is plenty.",
    yourPart:
      "Tap the answers that fit and tell us where to reply. There’s no message to write.",
  },
  {
    title: "We agree what gets built",
    body: "You get a written plan with the scope, the price and the delivery date before any work starts.",
    yourPart:
      "Read the plan, ask questions and tell us what to change. Nothing starts until you’re happy with it.",
  },
  {
    title: "You watch it take shape",
    body: "We send you a private link to try as we build, so you can change your mind while changes are still easy.",
    yourPart: "Open the link on your own phone and tell us what feels wrong.",
  },
  {
    title: "It goes live",
    body: "We set up the domain, the hosting and the launch, then hand over the logins and show you around.",
    yourPart: "Check everything one last time, then tell people about it.",
  },
];

export const questions = [
  {
    q: "I’m not technical. Is that a problem?",
    a: "No. Explain it the way you’d explain it to a friend. We’ll turn that into a plan and leave out the jargon.",
  },
  {
    q: "I only have a rough idea. Is it too early?",
    a: "No. Working out what to build first is part of the job. If the idea needs more thought before you spend money on it, we’ll tell you.",
  },
  {
    q: "What is an MVP?",
    a: "Short for minimum viable product. It’s the smallest version that does the main job properly, so you can find out if people want it before you pay for the rest.",
  },
  {
    q: "I don’t know which service I need. What should I do?",
    a: "Pick “Not sure yet” on the contact page and answer the questions that follow. We’ll suggest one when we reply.",
  },
  {
    q: "Can I change my mind partway through?",
    a: "Yes. That’s what the private link is for. If a change makes the job bigger, we’ll agree the new price and date with you before we start on it.",
  },
  {
    q: "How much will it cost?",
    a: "It depends on the job, so we talk first. Then you get a written quote that shows what each part costs and why. You can question any line of it.",
  },
  {
    q: "Can I pay for hosting myself?",
    a: "Yes, and we prefer it. You choose the company and the account is in your name. We’ll set it up with you.",
  },
  {
    q: "What can be automated?",
    a: "Jobs that follow the same steps every time: bills, reminders, moving orders into a sheet, sorting enquiries. If a job needs judgement, we’ll leave it with a person.",
  },
  {
    q: "Will a calling agent sound like a robot?",
    a: "You’ll hear a test call before it goes live, and you decide if it’s good enough. It tells callers that it’s automatic.",
  },
  {
    q: "What if the calling agent can’t answer?",
    a: "It takes a message, or passes the call to a person you choose.",
  },
  {
    q: "Are the five sites on your work page real clients?",
    a: "No. We made up the brands to show what we can do. The sites themselves are real and working.",
  },
  {
    q: "Who owns the website and the code?",
    a: "You do. The domain, the code and the accounts are all in your name.",
  },
  {
    q: "What happens after launch?",
    a: "You’ll know how to make everyday changes yourself. If you’d like us to keep working on it, we’ll agree that separately.",
  },
];

export const enquiryKinds: { value: EnquiryKind; label: string }[] = [
  { value: "website", label: "A website" },
  { value: "store", label: "An online store" },
  { value: "product", label: "An app or first product" },
  { value: "automation", label: "An automation" },
  { value: "calls", label: "A calling agent" },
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
  store: [
    {
      id: "type",
      title: "What will you sell?",
      options: [
        "Clothes and accessories",
        "Food and drink",
        "Home and gifts",
        "Beauty and health",
        "Something else",
      ],
    },
    {
      id: "stage",
      title: "Where do you sell now?",
      options: [
        "Nowhere yet",
        "Instagram or WhatsApp",
        "A marketplace",
        "My own site",
      ],
    },
    timingQuestion,
  ],
  automation: [
    {
      id: "type",
      title: "What takes up your time?",
      options: [
        "Bills and payments",
        "Orders and stock",
        "Enquiries and follow-ups",
        "Reports and sheets",
        "Something else",
      ],
    },
    {
      id: "stage",
      title: "How is it done now?",
      options: ["By hand", "In sheets", "In apps that aren’t connected"],
    },
    timingQuestion,
  ],
  calls: [
    {
      id: "type",
      title: "What should it handle?",
      options: [
        "Bookings",
        "Common questions",
        "Order updates",
        "Calling people back",
        "Something else",
      ],
    },
    {
      id: "stage",
      title: "How many calls a day?",
      options: ["Up to 10", "10 to 50", "More than 50", "Not sure"],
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
        "I’m about to start one",
        "I’m exploring an idea",
      ],
    },
    timingQuestion,
  ],
};
