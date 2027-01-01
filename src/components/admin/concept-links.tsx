import { ConceptLinkForm } from "@/components/admin/concept-link-form";

import { sites } from "@/content/work";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const ConceptLinks = async () => {
  await requireSession();

  const links = await prisma.conceptLink.findMany();
  const urls = new Map(links.map(({ slug, url }) => [slug, url ?? ""]));

  return (
    <ul className="grid gap-8">
      {sites.map((site) => (
        <li key={site.slug} className="border-t border-line pt-5">
          <h3 className="font-display text-xl">{site.name}</h3>
          <ConceptLinkForm slug={site.slug} url={urls.get(site.slug) ?? ""} />
        </li>
      ))}
    </ul>
  );
};
