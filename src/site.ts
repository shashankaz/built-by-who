import { projects } from "@/content";

export const showReminders = process.env.NODE_ENV === "development";
export const showWork = projects.length > 0 || showReminders;

export const navLinks = [
  { href: "/services", label: "Services" },
  ...(showWork ? [{ href: "/work", label: "Work" }] : []),
  { href: "/process", label: "How it goes" },
  { href: "/questions", label: "Questions" },
];
