import { services } from "@/content";
import { conceptLabel, fallbackWork } from "@/content/work";
import { getFaqs } from "@/lib/content";
import { getPublishedWork } from "@/lib/projects";
import { siteDescription, siteName, siteUrl } from "@/lib/seo";

const baseUrl = siteUrl ?? "";

const content = (
  questions: { question: string; answer: string }[],
  work: { slug: string; name: string; what: string; line: string }[],
) => `# ${siteName}

> ${siteDescription}

${siteName} is a small freelance team. The people a client talks to are the people who build the project. Prices are not published: each client gets a written quote, line by line, before any work starts.

## What we build

${services
  .map(
    ({ kind, title, line, includes }) =>
      `- [${title}](${baseUrl}/services#${kind}): ${line}. Includes: ${includes.join("; ")}.`,
  )
  .join("\n")}

## Work

${work
  .map(({ slug, name, what, line }) => {
    const about = what ? `${what}. ${line}` : line;
    const sentence = about.endsWith(".") ? about : `${about}.`;
    return `- [${name}](${baseUrl}/work/${slug}): ${sentence} ${conceptLabel}.`;
  })
  .join("\n")}

## Pages

- [Pricing](${baseUrl}/pricing): Who gets paid for what, what moves the price and how to make it smaller.
- [Tools](${baseUrl}/tools): Free tools, including Word Portrait and MD Reader.
- [How it goes](${baseUrl}/process): The four steps from first message to launch.
- [About](${baseUrl}/about): Who we are and what clients can hold us to.
- [Privacy](${baseUrl}/privacy): What the site stores and why.
- [Contact](${baseUrl}/contact): Start a project by answering a few quick questions.

## Questions

${questions.map(({ question, answer }) => `- ${question} ${answer}`).join("\n")}
`;

export const GET = async () => {
  const [questions, work] = await Promise.all([
    getFaqs(),
    getPublishedWork().catch(() => fallbackWork),
  ]);

  return new Response(content(questions, work), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
