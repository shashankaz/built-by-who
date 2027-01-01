export const demoTag = "Try it. The data is made up";

export const speedDemo = {
  title: "The same page, built two ways",
  button: "Open both",
  again: "Open both again",
  slow: "Heavy",
  fast: "Light, like yours",
  waiting: "Still loading",
  after: "By now, some people have gone back.",
};

export const storeDemo = {
  title: "Sell one, and the shelf knows",
  products: [
    { name: "Candle", left: 6 },
    { name: "Mug", left: 3 },
    { name: "Gift box", left: 2 },
  ],
  left: (count: number) => (count > 0 ? `${count} left` : "Sold out"),
  add: "Add",
  remove: "Take one out",
  basket: (count: number) =>
    count === 0
      ? "The basket is empty."
      : `${count} ${count === 1 ? "thing" : "things"} in the basket.`,
  note: (name: string) => `Message to you: ${name} has sold out. Reorder?`,
};

export const appDemo = {
  title: "You have room for three",
  body: "Version one should do a few things well. Pick what yours can’t live without.",
  features: [
    "Sign up and log in",
    "Search",
    "Bookings",
    "Payments",
    "Chat",
    "Reviews",
    "Reports",
    "Dark mode",
  ],
  most: 3,
  now: "Version one",
  later: "Can wait",
  full: "That’s your three. Take one out to swap it.",
  empty: "Nothing yet",
};

export const flowDemo = {
  title: "Press once, and count the jobs",
  button: "Send in an order",
  again: "Send in another",
  start: "Order comes in",
  jobs: [
    "The bill is written and sent",
    "Stock goes down by two",
    "The courier is booked",
    "The customer gets a message",
    "A line is added to your sheet",
  ],
  done: "Five jobs. Nobody typed anything.",
};

export const callDemo = {
  title: "Ask it something",
  hello:
    "Hello, you’ve reached Sharma Dental. I’m the automatic assistant. How can I help?",
  questions: [
    {
      asks: "Are you open on Sunday?",
      answers:
        "We’re closed on Sunday. I can book you for Monday at 10. Shall I?",
    },
    {
      asks: "How long does a cleaning take?",
      answers: "About 40 minutes. Would you like a time this week?",
    },
    {
      asks: "My tooth really hurts. What should I do?",
      answers:
        "I’m sorry to hear that. I’m putting you through to the clinic now, so a person can help you.",
    },
  ],
};
