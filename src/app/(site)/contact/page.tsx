import { cn } from "cn";

import { container, lead, pageHeading } from "@/components/ui/styles";

import { EnquiryForm } from "@/components/contact/enquiry-form";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Start a project",
  description:
    "Tap the answers that fit and tell us where to reply. There’s no message to write.",
});

const ContactPage = () => {
  return (
    <section className="grow">
      <div
        className={cn(
          container,
          "grid gap-12 pt-12 pb-20 sm:pt-20 sm:pb-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:pt-28 lg:pb-36",
        )}
      >
        <div>
          <h1 className={cn(pageHeading, "max-w-[9ch]")}>
            Tell us what you’re opening
          </h1>
          <p className={cn(lead, "mt-6 max-w-[36ch] text-ink-soft")}>
            Tap the answers that fit and tell us where to reply. There’s no
            message to write.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
};

export default ContactPage;
