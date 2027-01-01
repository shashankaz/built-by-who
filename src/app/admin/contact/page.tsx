import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { AddPerson } from "@/components/admin/add-person";
import { PersonList } from "@/components/admin/person-list";
import { SettingsForm } from "@/components/admin/settings-form";

import { settingsId } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Contact details",
};

const subheading = "font-display text-xl";

const ContactSettings = async () => {
  await requireSession();
  const settings = await prisma.siteSettings.findUnique({
    where: { id: settingsId },
  });

  return (
    <SettingsForm
      settings={{
        email: settings?.email ?? "",
        whatsapp: settings?.whatsapp ?? "",
      }}
    />
  );
};

const ContactAdminPage = () => {
  return (
    <>
      <h1 className={heading}>Contact details</h1>
      <div className="mt-10 border-t border-line pt-8">
        <h2 className={subheading}>Public email and WhatsApp</h2>
        <p className="mt-1.5 mb-5 text-lg text-ink-soft">
          Leave a field empty and the live site hides it.
        </p>
        <Suspense
          fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
        >
          <ContactSettings />
        </Suspense>
      </div>
      <div className="mt-14 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a person</h2>
          <div className="mt-5">
            <AddPerson />
          </div>
        </section>
        <section>
          <h2 className={subheading}>People on the about page</h2>
          <Suspense
            fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
          >
            <PersonList />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default ContactAdminPage;
