import { Suspense } from "react";
import type { Metadata } from "next";

import { heading } from "@/components/ui/styles";

import { AddService } from "@/components/admin/add-service";
import { ServiceList } from "@/components/admin/service-list";

export const metadata: Metadata = {
  title: "Manage services",
};

const subheading = "font-display text-xl font-semibold tracking-tight";

const ManageServicesPage = () => {
  return (
    <>
      <h1 className={heading}>Manage services</h1>
      <div className="mt-10 grid gap-14 border-t border-line pt-8 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section>
          <h2 className={subheading}>Add a service</h2>
          <div className="mt-5">
            <AddService />
          </div>
        </section>
        <section>
          <h2 className={subheading}>Your services</h2>
          <Suspense
            fallback={<p className="py-8 text-lg text-ink-soft">Loading...</p>}
          >
            <ServiceList />
          </Suspense>
        </section>
      </div>
    </>
  );
};

export default ManageServicesPage;
