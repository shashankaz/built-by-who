import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Admin",
};

const AdminPage = () => {
  return (
    <>
      <h1 className={heading}>What do you want to manage?</h1>
      <div className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Leads
        </h2>
        <p className="mt-1.5 mb-4 text-lg text-ink-soft">
          See who got in touch, rate them and close them.
        </p>
        <TextLink href="/admin/leads">See leads</TextLink>
      </div>
      <div className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Work
        </h2>
        <p className="mt-1.5 mb-4 text-lg text-ink-soft">
          Add, edit and delete the projects you&apos;ve built.
        </p>
        <TextLink href="/admin/work">Manage work</TextLink>
      </div>
      <div className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Tools
        </h2>
        <p className="mt-1.5 mb-4 text-lg text-ink-soft">
          Add, edit and delete the sites and downloads on the tools page.
        </p>
        <TextLink href="/admin/tools">Manage tools</TextLink>
      </div>
    </>
  );
};

export default AdminPage;
