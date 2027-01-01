export type NavLink = { href: string; label: string };

export const showReminders = process.env.NODE_ENV === "development";

export const navLinks: NavLink[] = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
];

export const footerLinks: NavLink[] = [
  ...navLinks,
  { href: "/process", label: "How it goes" },
  { href: "/questions", label: "Questions" },
  { href: "/privacy", label: "Privacy" },
];
