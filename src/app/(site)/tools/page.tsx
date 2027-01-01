import { cn } from "cn";

import { PageIntro } from "@/components/ui/page-intro";
import { container } from "@/components/ui/styles";

import { ToolCard } from "@/components/tools/tool-card";

import { ownTools } from "@/content/tools";
import { getCopy } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getTools } from "@/lib/tools";

export const metadata = pageMetadata({
  path: "/tools",
  title: "Free tools",
  description:
    "Small free tools we made, including Word Portrait and MD Reader.",
});

const ToolsPage = async () => {
  const [copy, tools] = await Promise.all([getCopy(), getTools()]);

  return (
    <>
      <PageIntro title={copy["tools.title"]} compact>
        {copy["tools.body"]}
      </PageIntro>
      <ul
        className={cn(
          container,
          "grid gap-x-10 gap-y-12 pb-10 sm:pb-12 md:grid-cols-2 lg:pb-14",
        )}
      >
        {ownTools.map((tool) => (
          <ToolCard key={tool.name} {...tool} isLarge />
        ))}
        {tools.map(({ id, kind, ...tool }) => (
          <ToolCard key={id} {...tool} isDownload={kind === "DOWNLOAD"} />
        ))}
      </ul>
    </>
  );
};

export default ToolsPage;
