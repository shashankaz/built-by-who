export type NavLink = { href: string; label: string };

export const showReminders = process.env.NODE_ENV === "development";

type ShownPages = { showWork: boolean; showTools: boolean };

export const getNavLinks = ({ showWork, showTools }: ShownPages): NavLink[] => [
  { href: "/services", label: "Services" },
  ...(showWork ? [{ href: "/work", label: "Work" }] : []),
  ...(showTools ? [{ href: "/tools", label: "Tools" }] : []),
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "How it goes" },
  { href: "/questions", label: "Questions" },
];
