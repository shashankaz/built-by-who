import Link from "next/link";

import { cn } from "cn";

import { Signature } from "@/components/ui/signature";
import { container } from "@/components/ui/styles";

import { FooterCall } from "@/components/layout/footer-call";

import { getEmailHref } from "@/lib/contact";
import { getContact, getWhatsAppHref } from "@/lib/content";
import { footerLinks } from "@/site";

const linkClass =
  "underline decoration-canvas/40 decoration-2 underline-offset-4 transition-colors hover:decoration-canvas";

/** Closing time: a shop shutter with our details painted on it. */
export const SiteFooter = async () => {
  const contact = await getContact();

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(#5b3a14,#d99a3f_35%,#f3c36a_70%,#a86a24)] text-canvas">
      <div className="shutter relative isolate bg-[#1b5058]">
        <div
          className={cn(
            container,
            "flex flex-col gap-14 pt-20 pb-10 sm:gap-20 sm:pt-28 lg:pt-36",
          )}
        >
          <FooterCall hasDetails={Boolean(contact.email || contact.whatsapp)}>
            {(contact.email || contact.whatsapp) && (
              <ul className="mt-7 grid gap-2 text-lg font-medium">
                {contact.email && (
                  <li>
                    <a href={getEmailHref(contact.email)} className={linkClass}>
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.whatsapp && (
                  <li>
                    WhatsApp{" "}
                    <a
                      href={getWhatsAppHref(contact.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {contact.whatsapp}
                    </a>
                  </li>
                )}
              </ul>
            )}
            {contact.isMadeUp && (
              <p className="mt-4 border border-dashed border-canvas/60 px-3 py-2 text-[0.9375rem]">
                Add the real details in the admin, under Contact.
              </p>
            )}
          </FooterCall>

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <nav aria-label="All pages">
              <ul className="flex flex-wrap gap-x-7 gap-y-2.5 text-[1.0625rem] font-medium">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-canvas"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Signature className="text-2xl sm:text-[1.75rem]" />
          </div>
        </div>

        {/* The slats lie over the large letters, so those look painted on. Small text stays above them, to be readable. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 slats"
        />
        {/* The bar at the bottom of the shutter, with its handle. */}
        <div
          aria-hidden="true"
          className="relative flex h-9 items-center justify-center bg-linear-to-b from-[#28434a] via-[#13282d] to-[#0a1a1e]"
        >
          <span className="h-2.5 w-24 rounded-full bg-linear-to-b from-[#8a9a98] to-[#35484b]" />
        </div>
      </div>
    </footer>
  );
};
