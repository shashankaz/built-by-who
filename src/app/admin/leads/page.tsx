import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { LeadList } from "@/components/admin/lead-list";

export const metadata: Metadata = {
  title: "Leads",
};

type LeadsPageProps = React.ComponentProps<typeof LeadList>;

const LeadsPage: React.FC<LeadsPageProps> = ({ searchParams }) => {
  return (
    <>
      <h1 className={heading}>Leads</h1>
      <div className="mt-10 border-t border-line pt-8">
        <Suspense
          fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
        >
          <LeadList searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
};

export default LeadsPage;
