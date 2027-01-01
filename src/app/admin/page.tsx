import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

import { SignedInAs } from "@/components/admin/signed-in-as";

export const metadata: Metadata = {
  title: "Admin",
};

const sections = [
  {
    title: "Leads",
    body: "See who got in touch, rate them and close them.",
    href: "/admin/leads",
    link: "See leads",
  },
  {
    title: "Work",
    body: "Add samples and client projects, and set the live address of each concept site.",
    href: "/admin/work",
    link: "Manage work",
  },
  {
    title: "Tools",
    body: "Add, edit and delete the sites and downloads on the tools page.",
    href: "/admin/tools",
    link: "Manage tools",
  },
  {
    title: "Services",
    body: "Add, edit and delete the extra services on the home and services pages.",
    href: "/admin/services",
    link: "Manage services",
  },
  {
    title: "Pages",
    body: "Change the titles, intros and short lines on the main pages.",
    href: "/admin/pages",
    link: "Edit page text",
  },
  {
    title: "Questions",
    body: "Add, edit and delete the questions and answers on the questions page.",
    href: "/admin/questions",
    link: "Manage questions",
  },
  {
    title: "Contact",
    body: "Set the public email, WhatsApp number and the people on the about page.",
    href: "/admin/contact",
    link: "Edit contact details",
  },
];

const AdminPage = () => {
  return (
    <>
      <h1 className={heading}>What do you want to manage?</h1>
      <p className="mt-4 text-lg wrap-break-word text-ink-soft">
        <Suspense fallback="Loading...">
          <SignedInAs />
        </Suspense>
      </p>
      {sections.map((section) => (
        <div key={section.href} className="mt-10 border-t border-line pt-8">
          <h2 className="font-display text-xl">{section.title}</h2>
          <p className="mt-1.5 mb-4 text-lg text-ink-soft">{section.body}</p>
          <TextLink href={section.href}>{section.link}</TextLink>
        </div>
      ))}
    </>
  );
};

export default AdminPage;
