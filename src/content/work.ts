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
    url: null,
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
    url: null,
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
    url: null,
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
    url: null,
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
    url: null,
  },
];

export const workText = {
  home: {
    title: "Now meet the neighbours",
    body: "Five sites we designed and built from an empty page. The brands are made up. The sites are real.",
    link: "See all our work",
  },
  page: {
    title: "Five shops, one builder",
    body: "We made up five brands and gave each one a proper website. They’re concepts, not client jobs, so you can judge the work itself.",
    clients: "Client work",
  },
};
