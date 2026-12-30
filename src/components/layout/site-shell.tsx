import { EnquiryProvider } from "@/components/shared/enquiry-context";
import { ClickSpark } from "@/components/ui/click-spark";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

import { getWork } from "@/lib/projects";
import { getNavLinks } from "@/site";

type SiteShellProps = { children: React.ReactNode };

export const SiteShell: React.FC<SiteShellProps> = async ({ children }) => {
  const { showWork } = await getWork();

  const navLinks = getNavLinks(showWork);

  return (
    <EnquiryProvider>
      <ClickSpark
        sparkColor={["#30364f", "#56708c", "#acbac4"]}
        className="flex min-h-dvh flex-col pt-20"
        style={{ height: "auto" }}
      >
        <SiteHeader navLinks={navLinks} />
        <main className="flex grow flex-col">{children}</main>
        <SiteFooter navLinks={navLinks} />
      </ClickSpark>
    </EnquiryProvider>
  );
};
