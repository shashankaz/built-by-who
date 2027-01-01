import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { heading } from "@/components/ui/styles";

import { AddTool } from "@/components/admin/add-tool";
import { BuiltInTools } from "@/components/admin/built-in-tools";
import { ToolList } from "@/components/admin/tool-list";

export const metadata: Metadata = {
  title: "Manage tools",
};

const subheading = "font-display text-xl";

const ManageToolsPage = () => {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className={heading}>Tools</h1>
        <Link
          href="/tools"
          className="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
        >
          See the tools page
        </Link>
      </div>
      <div className="mt-10 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a tool</h2>
          <div className="mt-5">
            <AddTool />
          </div>
        </section>
        <section>
          <h2 className={subheading}>On the site</h2>
          <div className="mt-2">
            <BuiltInTools />
          </div>
          <h2 className={`${subheading} mt-10`}>Added here</h2>
          <Suspense
            fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
          >
            <ToolList />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default ManageToolsPage;
