import { EnquiryProvider } from "@/components/shared/enquiry-context";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type SiteShellProps = { children: React.ReactNode };

export const SiteShell: React.FC<SiteShellProps> = ({ children }) => {
  return (
    <EnquiryProvider>
      <a
        href="#content"
        className="fixed top-3 left-3 z-40 -translate-y-20 rounded-[3px] bg-canvas px-4 py-2 font-semibold focus:translate-y-0"
      >
        Skip to the page
      </a>
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="content" className="flex grow flex-col">
          {children}
        </main>
        <SiteFooter />
      </div>
    </EnquiryProvider>
  );
};
