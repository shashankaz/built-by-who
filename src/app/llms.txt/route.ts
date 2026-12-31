import { getWork } from "@/lib/projects";
import { siteDescription, siteName, siteUrl } from "@/lib/seo";
import { getTools } from "@/lib/tools";

const baseUrl = siteUrl ?? "";

const workLink = `
- [Work](${baseUrl}/work): Websites and first products built for small businesses and founders.`;

const toolsLink = `
- [Tools](${baseUrl}/tools): Sites to open in the browser and tools to download, shared with the ${siteName} community.`;

const getContent = (showWork: boolean, showTools: boolean) => `# ${siteName}

> ${siteDescription}

${siteName} works with two kinds of client: small businesses that need a website, and founders who need a first version of a product that people can use.

- A website includes a design built around what the business sells, its own domain and business email, an easy way for customers to call, book or message, and Google Search and Maps setup.
- A first product (MVP) includes help choosing what goes in version one, design and development of a working app, sign-ups, payments and analytics where needed, and a launch.
- Clients get a written plan with the scope, the price and the delivery date before any work starts.
- Clients try the work through a private link while it is being built, so they can ask for changes early.
- Clients own the domain, the code and the accounts.

## Pages

- [Home](${baseUrl}/): What ${siteName} does and who it is for.
- [Services](${baseUrl}/services): What a website or an MVP includes, and what is needed from the client.${showWork ? workLink : ""}${showTools ? toolsLink : ""}
- [Pricing](${baseUrl}/pricing): What each package includes, what can be added and what the price depends on. Prices are agreed after a discussion.
- [How it goes](${baseUrl}/process): The four steps from first message to launch.
- [Questions](${baseUrl}/questions): Answers on rough ideas, what an MVP is, changing your mind partway, who owns the code and what happens after launch.
- [Contact](${baseUrl}/contact): Start a project by answering a few quick questions.
`;

export const GET = async () => {
  const [{ showWork }, { showTools }] = await Promise.all([
    getWork(),
    getTools(),
  ]);

  return new Response(getContent(showWork, showTools), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
