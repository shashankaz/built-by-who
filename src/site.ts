export type NavLink = { href: string; label: string };

export const showReminders = process.env.NODE_ENV === "development";

export const getNavLinks = (showWork: boolean): NavLink[] => [
  { href: "/services", label: "Services" },
  ...(showWork ? [{ href: "/work", label: "Work" }] : []),
  { href: "/process", label: "How it goes" },
  { href: "/questions", label: "Questions" },
];
