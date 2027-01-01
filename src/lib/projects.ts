import { cacheLife, cacheTag } from "next/cache";

import { fallbackWork, type WorkSeed } from "@/content/work";
import { prisma } from "@/lib/prisma";

export const projectsTag = "projects";

export type WorkItem = {
  id: string;
  slug: string;
  name: string;
  what: string;
  line: string;
  summary: string;
  url: string | null;
  image: string;
  imageTwo: string | null;
  video: string | null;
  videoSmall: string | null;
  desk: string[];
  phones: string[];
  colours: { back: string; text: string };
  idea: string | null;
  hard: { title: string; body: string }[];
  phone: string | null;
  madeWith: string[];
  kind: "CLIENT" | "SAMPLE";
};

const present = (value: string | null | undefined) => {
  const text = value?.trim();
  return text ? text : null;
};

const fromSeed = (item: WorkSeed): WorkItem => ({
  id: item.slug,
  slug: item.slug,
  name: item.name,
  what: item.what,
  line: item.line,
  summary: item.summary,
  url: item.url,
  image: item.image,
  imageTwo: item.imageTwo,
  video: item.video,
  videoSmall: item.videoSmall,
  desk: [item.deskOne, item.deskTwo].filter((src): src is string =>
    Boolean(src),
  ),
  phones: [item.phoneOne, item.phoneTwo, item.phoneThree].filter(
    (src): src is string => Boolean(src),
  ),
  colours: { back: item.colourBack, text: item.colourText },
  idea: item.idea,
  hard: [
    item.hardOneTitle && item.hardOneBody
      ? { title: item.hardOneTitle, body: item.hardOneBody }
      : null,
    item.hardTwoTitle && item.hardTwoBody
      ? { title: item.hardTwoTitle, body: item.hardTwoBody }
      : null,
  ].filter((part): part is { title: string; body: string } => Boolean(part)),
  phone: item.phoneNote,
  madeWith: item.madeWith
    ? item.madeWith
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    : [],
  kind: item.kind,
});

const fallbackItems = () => fallbackWork.map(fromSeed);

const workSelect = {
  id: true,
  slug: true,
  name: true,
  summary: true,
  line: true,
  what: true,
  image: true,
  imageTwo: true,
  video: true,
  videoSmall: true,
  deskOne: true,
  deskTwo: true,
  phoneOne: true,
  phoneTwo: true,
  phoneThree: true,
  colourBack: true,
  colourText: true,
  idea: true,
  hardOneTitle: true,
  hardOneBody: true,
  hardTwoTitle: true,
  hardTwoBody: true,
  phoneNote: true,
  madeWith: true,
  url: true,
  kind: true,
} as const;

type WorkRow = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  line: string;
  what: string;
  image: string;
  imageTwo: string | null;
  video: string | null;
  videoSmall: string | null;
  deskOne: string | null;
  deskTwo: string | null;
  phoneOne: string | null;
  phoneTwo: string | null;
  phoneThree: string | null;
  colourBack: string;
  colourText: string;
  idea: string | null;
  hardOneTitle: string | null;
  hardOneBody: string | null;
  hardTwoTitle: string | null;
  hardTwoBody: string | null;
  phoneNote: string | null;
  madeWith: string | null;
  url: string | null;
  kind: "CLIENT" | "SAMPLE";
};

const hardPart = (title: string | null, body: string | null) => {
  const heading = present(title);
  const text = present(body);
  return heading && text ? { title: heading, body: text } : null;
};

const fromRow = (row: WorkRow): WorkItem => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  what: row.what,
  line: present(row.line) ?? row.summary,
  summary: row.summary,
  url: present(row.url),
  image: row.image,
  imageTwo: present(row.imageTwo),
  video: present(row.video),
  videoSmall: present(row.videoSmall),
  desk: [row.deskOne, row.deskTwo]
    .map(present)
    .filter((src): src is string => Boolean(src)),
  phones: [row.phoneOne, row.phoneTwo, row.phoneThree]
    .map(present)
    .filter((src): src is string => Boolean(src)),
  colours: { back: row.colourBack, text: row.colourText },
  idea: present(row.idea),
  hard: [
    hardPart(row.hardOneTitle, row.hardOneBody),
    hardPart(row.hardTwoTitle, row.hardTwoBody),
  ].filter((part): part is { title: string; body: string } => Boolean(part)),
  phone: present(row.phoneNote),
  madeWith: row.madeWith
    ? row.madeWith
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    : [],
  kind: row.kind,
});

const findPublishedWork = async () => {
  const rows = await prisma.project.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: workSelect,
  });

  return rows.map(fromRow);
};

const readPublishedWork = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(projectsTag);

  return findPublishedWork().catch(findPublishedWork);
};

export const getPublishedWork = async (): Promise<WorkItem[]> => {
  try {
    const items = await readPublishedWork();
    return items.length > 0 ? items : fallbackItems();
  } catch (error) {
    console.error("Projects not loaded:", error);
    return fallbackItems();
  }
};

export const getWorkBySlug = async (slug: string) =>
  (await getPublishedWork()).find((item) => item.slug === slug);

export const getClientWork = async () =>
  (await getPublishedWork()).filter((project) => project.kind === "CLIENT");

export const getSampleWork = async () =>
  (await getPublishedWork()).filter((project) => project.kind === "SAMPLE");
