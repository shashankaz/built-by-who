export type ShopKind =
  "clinic" | "shop" | "cafe" | "classes" | "store" | "other";

type Example = {
  label: string;
  site: { headline: string; items: [string, string, string]; button: string };
  night: { event: string; notice: string; from: string };
  call: { asks: string; answers: string; result: string };
  back: { one: string; becomes: [string, string, string] };
};

export const emptyBoard = "Your name here";
export const longestName = 40;

export const shopKinds: Record<ShopKind, Example> = {
  clinic: {
    label: "Clinic",
    site: {
      headline: "Your dentist, round the corner",
      items: ["Check-up", "Cleaning", "Braces"],
      button: "Book a visit",
    },
    night: {
      event: "someone just booked a check-up",
      notice: "Check-up, tomorrow 10:30",
      from: "New booking",
    },
    call: {
      asks: "Are you open on Sunday?",
      answers:
        "We’re closed on Sunday. I can book you for Monday at 10. Shall I?",
      result: "Booked: Monday, 10:00",
    },
    back: {
      one: "booking",
      becomes: ["Bill ready", "Reminder sent", "Diary updated"],
    },
  },
  shop: {
    label: "Shop",
    site: {
      headline: "New stock, every Friday",
      items: ["Kurtas", "Bags", "Gifts"],
      button: "See what’s new",
    },
    night: {
      event: "someone just ordered a kurta",
      notice: "1 kurta, size M, paid",
      from: "New order",
    },
    call: {
      asks: "Do you have this in size M?",
      answers: "Yes, two are left. Shall I keep one for you till 7?",
      result: "Kept aside till 7:00",
    },
    back: {
      one: "sale",
      becomes: ["Bill sent", "Stock updated", "Reorder note made"],
    },
  },
  cafe: {
    label: "Café",
    site: {
      headline: "Coffee till late",
      items: ["Filter coffee", "Bun maska", "Cold brew"],
      button: "Book a table",
    },
    night: {
      event: "someone just booked a table",
      notice: "Table for 4, Saturday 8:00",
      from: "New booking",
    },
    call: {
      asks: "Can we get a table for six tonight?",
      answers: "Yes, at 8:30. What name should I put it under?",
      result: "Booked: 6 people, 8:30",
    },
    back: {
      one: "booking",
      becomes: ["Table marked", "Reminder sent", "Kitchen told"],
    },
  },
  classes: {
    label: "Classes",
    site: {
      headline: "Maths that makes sense",
      items: ["Class 8", "Class 9", "Class 10"],
      button: "Try a free class",
    },
    night: {
      event: "someone just joined a class",
      notice: "Class 9, trial on Monday",
      from: "New student",
    },
    call: {
      asks: "Is there a batch after school?",
      answers: "Yes, 5 to 6 on weekdays. Would you like a trial class?",
      result: "Trial class booked",
    },
    back: {
      one: "sign-up",
      becomes: ["Fee receipt sent", "Batch list updated", "Parent messaged"],
    },
  },
  store: {
    label: "Online store",
    site: {
      headline: "Made by hand, sent to your door",
      items: ["Candles", "Mugs", "Gift boxes"],
      button: "Shop now",
    },
    night: {
      event: "someone just placed an order",
      notice: "2 candles, paid",
      from: "New order",
    },
    call: {
      asks: "Where’s my order?",
      answers:
        "It left yesterday and arrives tomorrow. Shall I send you the tracking link?",
      result: "Tracking link sent",
    },
    back: {
      one: "order",
      becomes: ["Bill sent", "Stock updated", "Courier booked"],
    },
  },
  other: {
    label: "Something else",
    site: {
      headline: "Good work, done on time",
      items: ["What we do", "Our work", "Visit us"],
      button: "Get a quote",
    },
    night: {
      event: "someone just asked for a visit",
      notice: "Visit on Thursday, 11:00",
      from: "New enquiry",
    },
    call: {
      asks: "Can someone come and look this week?",
      answers: "Yes, Thursday at 11 is free. Shall I book it?",
      result: "Visit booked: Thursday, 11:00",
    },
    back: {
      one: "enquiry",
      becomes: ["Quote drafted", "Reminder set", "Team told"],
    },
  },
};

export const shopKindList = Object.entries(shopKinds).map(
  ([value, { label }]) => ({ value: value as ShopKind, label }),
);

export const opening = {
  title: "What’s your business called?",
  body: "Type it, and watch your shop open. We build websites, online stores, apps, automations and calling agents.",
  nameLabel: "Business name",
  button: "Light it up",
  kindLabel: "What kind of place is it?",
  privacy: "It stays on your screen. We don’t see it unless you send it to us.",
};

export const beats = {
  website: {
    title: "First, people can find you",
    body: "A website in your own name: what you offer, where you are, and one clear way to reach you. It opens fast on an ordinary phone.",
    link: { href: "/services#website", label: "Websites and online stores" },
  },
  night: {
    title: (event: string) => `It’s 11:40 at night, and ${event}`,
    body: "Customers book, order or pay when it suits them, on your site or in your own app. You read about it in the morning.",
    link: { href: "/services#product", label: "Apps and bookings" },
  },
  call: {
    title: "The phone rings, and it’s answered",
    body: "A calling agent picks up in your business’s name, answers the questions you get every day and takes the booking. Anything it can’t handle goes to a person you choose.",
    link: { href: "/services#calls", label: "Calling agents" },
    tag: "Example call",
    hello: (name: string) =>
      `Hello, you’ve reached ${name}. I’m the automatic assistant. How can I help?`,
    caller: "Caller",
    agent: "Agent",
  },
  back: {
    title: "Upstairs, the paperwork does itself",
    body: (one: string) =>
      `One ${one} sets off everything that comes after it, and nobody types it twice. We connect the apps you already use.`,
    link: { href: "/services#automation", label: "Automations" },
  },
  end: {
    title: "Your shop’s open. Shall we build it for real?",
    button: "Start a project",
  },
};
