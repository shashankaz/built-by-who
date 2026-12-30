import { cn } from "cn";

import { container, pageHeading } from "@/components/ui/styles";

import { EnquiryForm } from "@/components/contact/enquiry-form";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Start your website or MVP",
  description:
    "Tap through a few quick questions about your business or idea and tell us where to reply. There's no message to write.",
});

const ContactPage = () => {
  return (
    <section className="-mt-20 grow bg-band pt-20">
      <div
        className={cn(
          container,
          "grid gap-9 py-8 sm:gap-12 sm:py-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-20",
        )}
      >
        <div>
          <h1 className={pageHeading}>Tell us what you have in mind</h1>
          <p className="mt-4 max-w-[40ch] text-[1.0625rem] leading-relaxed sm:mt-6 sm:text-xl">
            Tap the answers that fit, then tell us where to reply. There&apos;s
            no message to write.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
};

export default ContactPage;
