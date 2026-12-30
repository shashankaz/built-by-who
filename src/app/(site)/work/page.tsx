import { cn } from "cn";

import { ContactBand } from "@/components/shared/contact-band";
import { ProjectGrid } from "@/components/shared/project-grid";
import { PageIntro } from "@/components/ui/page-intro";
import { container } from "@/components/ui/styles";

import { getWork } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = async () => {
  const { showWork } = await getWork();

  return pageMetadata({
    path: "/work",
    title: "Websites and products we've built",
    description:
      "Websites and first products we've designed, built and launched for small businesses and founders.",
    isIndexed: showWork,
  });
};

const WorkPage = async () => {
  const { projects, showWork } = await getWork();

  return (
    <>
      <PageIntro title="Things we've built">
        {showWork
          ? "Websites and products we've designed, built and launched."
          : "We're still adding projects to this page. Get in touch and we'll tell you about our past work."}
      </PageIntro>

      {showWork && (
        <div className={cn(container, "pb-14 sm:pb-20 lg:pb-28")}>
          <ProjectGrid projects={projects} />
        </div>
      )}

      <ContactBand title="Want yours on this page?" />
    </>
  );
};

export default WorkPage;
