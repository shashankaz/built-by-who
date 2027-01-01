export type Site = {
  slug: string;
  name: string;
  what: string;
  line: string;
  idea: string;
  hard: { title: string; body: string }[];
  phone: string;
  madeWith: string[];
  /** The site’s own two colours: behind its pictures, and for the text on them. */
  colours: { back: string; text: string };
  /** Its address. The "Open the site" button appears once this is filled in. */
  url: string | null;
};

export const conceptLabel = "Concept by us, not a client";

export const sites: Site[] = [
  {
    slug: "glugg",
    name: "GLUGG",
    what: "Soda",
    line: "A soft drink told as a comic",
    idea: "Most soda sites show a can with drops of water on it. This one throws the can at you. The page is a comic: every section is a panel, the can bursts out of the first one, and changing the flavour changes the colour of the whole page.",
    hard: [
      {
        title: "A can that keeps up",
        body: "One 3D can spins, opens and changes flavour as you scroll, forwards and backwards, at any speed.",
      },
      {
        title: "One press, everything changes",
        body: "Pick another flavour and the label, the page colour and the drawings change together, without a jump.",
      },
    ],
    phone:
      "The text is there first and the can arrives after it, so a slow phone is never left with an empty screen.",
    madeWith: ["Next.js", "three.js", "GSAP", "Our own 3D model and drawings"],
    colours: { back: "#3b1152", text: "#fff4e0" },
    url: "https://glugg-landing.vercel.app/",
  },
  {
    slug: "manzil",
    name: "MANZIL",
    what: "Burger place",
    line: "A burger built like a tower",
    idea: "Manzil means both “storey” and “destination” in Hindi. So the burger is a building. Lettuce is the balcony, cheese is the cement, and a lift takes you from floor to floor. At the top you get the plot and build your own.",
    hard: [
      {
        title: "Food made of code",
        body: "Bun, patty, melted cheese and lettuce are all modelled by us. There isn’t a single photo to hide behind, so each one had to look good enough to eat.",
      },
      {
        title: "A builder anyone can use",
        body: "Visitors stack floors with a mouse, a finger or the keyboard, and the tower reacts to what they choose.",
      },
    ],
    phone:
      "The builder fits a small screen with the burger always in view, so you see each floor land.",
    madeWith: ["Next.js", "three.js", "GSAP", "Our own 3D models"],
    colours: { back: "#430c17", text: "#fdeee5" },
    url: "https://burger-landing-amber.vercel.app/",
  },
  {
    slug: "nishabd",
    name: "Nishabd",
    what: "Mountain hotel",
    line: "A hotel that sells silence",
    idea: "Nishabd means “without a sound”. The page starts loud, as a jagged line of city noise. As you scroll, the line calms down and becomes the mountain ridge the hotel stands on. A truck horn then fades, layer by layer, through forest, snow, wall and wool.",
    hard: [
      {
        title: "Noise that turns into a mountain",
        body: "The line and the landscape are one drawing. It changes from one to the other as you scroll, and back again.",
      },
      {
        title: "Rooms that don’t exist",
        body: "Every wall, blanket and window was built and lit by us, with light that behaves the way real light does.",
      },
    ],
    phone:
      "Sound never starts by itself. You ask to hear a room, and only then does it play.",
    madeWith: ["Next.js", "three.js", "GSAP", "Our own renders and sounds"],
    colours: { back: "#1f323d", text: "#dbe7ed" },
    url: "https://nishabd-landing.vercel.app/",
  },
  {
    slug: "nurai",
    name: "Nurai",
    what: "Filter-coffee café",
    line: "A café seen in a steel tumbler",
    idea: "Before coffee, nothing makes sense. The table is covered in stretched shapes nobody can read. Put a steel tumbler in the right spot and its curved side pulls them straight, into words. You slide the menu under the coffee to read it.",
    hard: [
      {
        title: "A reflection that’s real",
        body: "The shapes on the table are calculated backwards from the curve of the steel. What you read in the tumbler is only their reflection.",
      },
      {
        title: "A trick, never a puzzle",
        body: "Everything printed on the table is also there in plain text, so someone who only wants the menu finds it at once.",
      },
    ],
    phone:
      "The menu slides under your finger, and the tumbler stays large enough to read.",
    madeWith: ["Next.js", "three.js", "Our own mathematics and renders"],
    colours: { back: "#b2ddca", text: "#2a1410" },
    url: "https://nurai-landing.vercel.app/",
  },
  {
    slug: "peethpeeche",
    name: "Peeth Peeche",
    what: "T-shirts",
    line: "Polite in front, honest at the back",
    idea: "Peeth peeche means “behind the back”. The front of each T-shirt says what you tell your parents. The back says what really happened. The website works the same way: you scroll, the tee turns round, and the whole page turns with it.",
    hard: [
      {
        title: "Cloth that hangs like cloth",
        body: "The tee is sewn from flat pattern pieces and draped by calculation. We save the result, so it moves smoothly on a phone.",
      },
      {
        title: "A page with a back",
        body: "It turns as one object, with its own words, colours and drawings on the other side.",
      },
    ],
    phone: "The turn follows your thumb, and stops exactly where you stop.",
    madeWith: ["Next.js", "three.js", "Our own cloth, drawings and jokes"],
    colours: { back: "#b9d3f0", text: "#16245c" },
    url: "https://peethpeche-landing.vercel.app/",
  },
];

export const workText = {
  home: {
    title: "Now meet the neighbours",
    body: "Five sites we designed and built from an empty page. The brands are made up. The sites are real.",
    link: "See all our work",
  },
  page: {
    title: "Sites we designed and built",
    body: "These are concepts, not client jobs, so you can judge the work itself. Open any one to see how it was made, then open the live site.",
    clients: "Client work",
  },
};

export type WorkSeed = {
  slug: string;
  name: string;
  summary: string;
  line: string;
  what: string;
  image: string;
  imageTwo: string | null;
  video: string | null;
  videoSmall: string | null;
  deskOne: string | null;
  deskTwo: string | null;
  phoneOne: string | null;
  phoneTwo: string | null;
  phoneThree: string | null;
  colourBack: string;
  colourText: string;
  idea: string | null;
  hardOneTitle: string | null;
  hardOneBody: string | null;
  hardTwoTitle: string | null;
  hardTwoBody: string | null;
  phoneNote: string | null;
  madeWith: string | null;
  url: string | null;
  kind: "SAMPLE";
  published: true;
  sortOrder: number;
};

const streetMedia = (slug: string) => ({
  image: `/work/${slug}/poster.webp`,
  imageTwo: `/work/${slug}/desk-1.webp`,
  video: `/work/${slug}/clip.mp4`,
  videoSmall: `/work/${slug}/clip-small.mp4`,
  deskOne: `/work/${slug}/desk-1.webp`,
  deskTwo: `/work/${slug}/desk-2.webp`,
  phoneOne: `/work/${slug}/phone-1.webp`,
  phoneTwo: `/work/${slug}/phone-2.webp`,
  phoneThree: `/work/${slug}/phone-3.webp`,
});

const fromStreet = (site: Site, sortOrder: number): WorkSeed => ({
  slug: site.slug,
  name: site.name,
  summary: site.line,
  line: site.line,
  what: site.what,
  ...streetMedia(site.slug),
  colourBack: site.colours.back,
  colourText: site.colours.text,
  idea: site.idea,
  hardOneTitle: site.hard[0]?.title ?? null,
  hardOneBody: site.hard[0]?.body ?? null,
  hardTwoTitle: site.hard[1]?.title ?? null,
  hardTwoBody: site.hard[1]?.body ?? null,
  phoneNote: site.phone,
  madeWith: site.madeWith.join("\n"),
  url: site.url,
  kind: "SAMPLE",
  published: true,
  sortOrder,
});

const newerSite = (
  item: Pick<
    WorkSeed,
    "slug" | "name" | "line" | "what" | "url" | "colourBack" | "colourText"
  > & { image?: string },
  sortOrder: number,
): WorkSeed => ({
  ...item,
  summary: item.line,
  image: item.image ?? `/work/${item.slug}/poster.webp`,
  imageTwo: null,
  video: null,
  videoSmall: null,
  deskOne: null,
  deskTwo: null,
  phoneOne: null,
  phoneTwo: null,
  phoneThree: null,
  idea: null,
  hardOneTitle: null,
  hardOneBody: null,
  hardTwoTitle: null,
  hardTwoBody: null,
  phoneNote: null,
  madeWith: null,
  kind: "SAMPLE",
  published: true,
  sortOrder,
});

/** The five street shops, used when the database is empty or down. */
export const fallbackWork: WorkSeed[] = sites.map(fromStreet);

/** The nine live concept sites, seeded once and then left for the admin to edit. */
export const defaultWork: WorkSeed[] = [
  ...fallbackWork,
  newerSite(
    {
      slug: "inkora",
      name: "INKORA",
      line: "The art you'll never regret.",
      what: "Tattoo studio",
      url: "https://inkora-one.vercel.app/",
      colourBack: "#0d0d0d",
      colourText: "#f3eadc",
    },
    5,
  ),
  newerSite(
    {
      slug: "celestra",
      name: "Celestra",
      line: "Photography that turns moments into visual language.",
      what: "Photography studio",
      url: "https://celestra-pi.vercel.app/",
      colourBack: "#f4f1eb",
      colourText: "#2c2c2c",
      image: "/work/celestra/screen.webp",
    },
    6,
  ),
  newerSite(
    {
      slug: "saira",
      name: "Saira",
      line: "Poise in motion.",
      what: "Womenswear",
      url: "https://saira-kohl.vercel.app/",
      colourBack: "#f7f3ee",
      colourText: "#1c1c1c",
    },
    7,
  ),
  newerSite(
    {
      slug: "mcu-central",
      name: "MCU Central",
      line: "Every hero. One universe.",
      what: "MCU field guide",
      url: "https://mcu-central-alpha.vercel.app/",
      colourBack: "#f3ead7",
      colourText: "#1a120c",
    },
    8,
  ),
];

export const oldWorkCopy = {
  "work.title": "Five shops, one builder",
  "work.body":
    "We made up five brands and gave each one a proper website. They’re concepts, not client jobs, so you can judge the work itself.",
} as const;
