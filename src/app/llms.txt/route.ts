import { services } from "@/content";
import { conceptLabel, sites } from "@/content/work";
import { getFaqs } from "@/lib/content";
import { siteDescription, siteName, siteUrl } from "@/lib/seo";

const baseUrl = siteUrl ?? "";

const content = (
  questions: { question: string; answer: string }[],
) => `# ${siteName}

> ${siteDescription}

${siteName} is a small freelance team. The people a client talks to are the people who build the project. Prices are not published: each client gets a written quote, line by line, before any work starts.

## What we build

${services
  .map(
    ({ kind, title, line, includes }) =>
      `- [${title}](${baseUrl}/services#${kind}): ${line} Includes: ${includes.join("; ")}.`,
  )
  .join("\n")}

## Work

${sites
  .map(
    ({ slug, name, what, line }) =>
      `- [${name}](${baseUrl}/work/${slug}): ${what}. ${line}. ${conceptLabel}.`,
  )
  .join("\n")}

## Pages

- [Pricing](${baseUrl}/pricing): Who gets paid for what, what moves the price and how to make it smaller.
- [Tools](${baseUrl}/tools): Free tools, starting with Word Portrait.
- [How it goes](${baseUrl}/process): The four steps from first message to launch.
- [About](${baseUrl}/about): Who we are and what clients can hold us to.
- [Privacy](${baseUrl}/privacy): What the site stores and why.
- [Contact](${baseUrl}/contact): Start a project by answering a few quick questions.

## Questions

${questions.map(({ question, answer }) => `- ${question} ${answer}`).join("\n")}
`;

export const GET = async () =>
  new Response(content(await getFaqs()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
