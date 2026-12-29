import { EnquiryProvider } from "@/components/shared/enquiry-context";
import { ClickSpark } from "@/components/ui/click-spark";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type SiteShellProps = { children: React.ReactNode };

export const SiteShell: React.FC<SiteShellProps> = ({ children }) => {
  return (
    <EnquiryProvider>
      <ClickSpark
        sparkColor={["#30364f", "#56708c", "#acbac4"]}
        className="flex min-h-dvh flex-col pt-20"
        style={{ height: "auto" }}
      >
        <SiteHeader />
        <main className="flex grow flex-col">{children}</main>
        <SiteFooter />
      </ClickSpark>
    </EnquiryProvider>
  );
};
