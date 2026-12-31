import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { PageIntro } from "@/components/ui/page-intro";
import { Reminder } from "@/components/ui/reminder";
import { container } from "@/components/ui/styles";

import { ToolSection } from "@/components/tools/tool-section";

import { pageMetadata } from "@/lib/seo";
import { getTools } from "@/lib/tools";
import { showReminders } from "@/site";

export const generateMetadata = async () => {
  const { showTools } = await getTools();

  return pageMetadata({
    path: "/tools",
    title: "Tools for our community",
    description:
      "Sites to open in your browser and tools to download, shared with the Build by Who community.",
    isIndexed: showTools,
  });
};

const ToolsPage = async () => {
  const { tools } = await getTools();

  const sections = [
    {
      title: "Sites to visit",
      tools: tools.filter(({ kind }) => kind === "SITE"),
    },
    {
      title: "Tools to download",
      tools: tools.filter(({ kind }) => kind === "DOWNLOAD"),
    },
  ].filter((section) => section.tools.length > 0);

  return (
    <>
      <PageIntro title="Tools for our community">
        {tools.length > 0
          ? "Sites you can open in your browser, and tools you can download."
          : "We're still adding tools to this page. Check back soon."}
      </PageIntro>

      {sections.map((section) => (
        <ToolSection key={section.title} {...section} />
      ))}

      {tools.length === 0 && showReminders && (
        <div className={cn(container, "pb-14 sm:pb-20 lg:pb-28")}>
          <Reminder className="min-h-40">Add a tool in the admin</Reminder>
        </div>
      )}

      <ContactBand title="Need a tool of your own?" />
    </>
  );
};

export default ToolsPage;
