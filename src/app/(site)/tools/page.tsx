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
    "Small free tools we made, starting with Word Portrait: a photo turned into a portrait made of a name.",
});

const ToolsPage = async () => {
  const [copy, tools] = await Promise.all([getCopy(), getTools()]);

  return (
    <>
      <PageIntro title={copy["tools.title"]}>{copy["tools.body"]}</PageIntro>
      <ul
        className={cn(
          container,
          "grid gap-x-10 gap-y-16 pb-20 sm:pb-28 md:grid-cols-2 lg:pb-36",
        )}
      >
        {ownTools.map((tool, index) => (
          <ToolCard key={tool.name} {...tool} isLarge={index === 0} />
        ))}
        {tools.map(({ id, kind, ...tool }) => (
          <ToolCard key={id} {...tool} isDownload={kind === "DOWNLOAD"} />
        ))}
      </ul>
    </>
  );
};

export default ToolsPage;
