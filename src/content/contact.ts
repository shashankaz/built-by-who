import { showReminders } from "@/site";

export type Person = { name: string; role: string; line: string };

// Fallback copy if the database cannot be reached. The live values are edited in the admin.
// While one is empty, the live site leaves it out and the development site shows a made-up value.
const real = {
  email: "",
  whatsapp: "", // With country code, like +91 98765 43210
  people: [] as Person[],
};

const madeUp = {
  email: "hello@example.com",
  whatsapp: "+91 00000 00000",
  people: [
    {
      name: "Name one",
      role: "What they do",
      line: "One true line about them.",
    },
    {
      name: "Name two",
      role: "What they do",
      line: "One true line about them.",
    },
  ],
};

const pick = <T extends string | Person[]>(value: T, stand: T) =>
  value.length > 0 || !showReminders ? value : stand;

export const contact = {
  email: pick(real.email, madeUp.email),
  whatsapp: pick(real.whatsapp, madeUp.whatsapp),
  people: pick(real.people, madeUp.people),
};

export const isMadeUp =
  showReminders && (!real.email || !real.whatsapp || real.people.length === 0);

export const getWhatsAppHref = (number: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}`;
