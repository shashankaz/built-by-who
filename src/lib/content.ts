import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import {
  copyDefaults,
  copyKeys,
  defaultFaqs,
  type CopyKey,
} from "@/content/pages";
import { sites, type Site } from "@/content/work";
import { prisma } from "@/lib/prisma";
import { showReminders } from "@/site";

export const contentTag = "content";
export const settingsId = "site";

const madeUpContact = {
  email: "hello@example.com",
  whatsapp: "+91 00000 00000",
  people: [
    {
      name: "Name one",
      role: "What they do",
      line: "One true line about them.",
    },
    {
      name: "Name two",
      role: "What they do",
      line: "One true line about them.",
    },
  ],
};

export type SiteContact = {
  email: string;
  whatsapp: string;
  people: { name: string; role: string; line: string }[];
  isMadeUp: boolean;
};

export type FaqItem = { id?: string; question: string; answer: string };

const fallbackContact = (): SiteContact => {
  if (!showReminders) {
    return { email: "", whatsapp: "", people: [], isMadeUp: false };
  }

  return { ...madeUpContact, isMadeUp: true };
};

const fallbackCopy = () => ({ ...copyDefaults });

const fallbackFaqs = (): FaqItem[] =>
  defaultFaqs.map(({ question, answer }) => ({ question, answer }));

export const ensureContent = async () => {
  try {
    await prisma.siteSettings.upsert({
      where: { id: settingsId },
      update: {},
      create: { id: settingsId, email: "", whatsapp: "" },
    });

    const [copyCount, faqCount, conceptCount] = await Promise.all([
      prisma.pageCopy.count(),
      prisma.faq.count(),
      prisma.conceptLink.count(),
    ]);

    if (copyCount === 0) {
      await prisma.pageCopy.createMany({
        data: copyKeys.map((key) => ({ key, value: copyDefaults[key] })),
      });
    } else {
      const existing = await prisma.pageCopy.findMany({
        select: { key: true },
      });
      const have = new Set(existing.map(({ key }) => key));
      const missing = copyKeys.filter((key) => !have.has(key));

      if (missing.length > 0) {
        await prisma.pageCopy.createMany({
          data: missing.map((key) => ({ key, value: copyDefaults[key] })),
        });
      }
    }

    if (faqCount === 0) {
      await prisma.faq.createMany({ data: defaultFaqs });
    }

    if (conceptCount === 0) {
      await prisma.conceptLink.createMany({
        data: sites.map(({ slug, url }) => ({ slug, url })),
      });
    } else {
      const existing = await prisma.conceptLink.findMany({
        select: { slug: true },
      });
      const have = new Set(existing.map(({ slug }) => slug));
      const missing = sites.filter(({ slug }) => !have.has(slug));

      if (missing.length > 0) {
        await prisma.conceptLink.createMany({
          data: missing.map(({ slug, url }) => ({ slug, url })),
        });
      }
    }
  } catch (error) {
    console.error("Site content not prepared:", error);
  }
};

const readCopy = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(contentTag);

  const rows = await prisma.pageCopy.findMany();
  const copy = fallbackCopy();

  for (const row of rows) {
    if (row.key in copy) copy[row.key as CopyKey] = row.value;
  }

  return copy;
};

const readFaqs = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(contentTag);

  const faqs = await prisma.faq.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, question: true, answer: true },
  });

  return faqs.length > 0 ? faqs : fallbackFaqs();
};

const readContact = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(contentTag);

  const [settings, people] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: settingsId } }),
    prisma.person.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { name: true, role: true, line: true },
    }),
  ]);

  if (!settings) return fallbackContact();

  const email = settings.email;
  const whatsapp = settings.whatsapp;
  const isEmpty = !email || !whatsapp || people.length === 0;

  if (showReminders && isEmpty) {
    return {
      email: email || madeUpContact.email,
      whatsapp: whatsapp || madeUpContact.whatsapp,
      people: people.length > 0 ? people : madeUpContact.people,
      isMadeUp: true,
    };
  }

  return { email, whatsapp, people, isMadeUp: false };
};

const readConceptLinks = async () => {
  "use cache";
  cacheLife("default");
  cacheTag(contentTag);

  return prisma.conceptLink.findMany({ select: { slug: true, url: true } });
};

export const getCopy = () =>
  readCopy().catch((error) => {
    console.error("Page text not loaded:", error);
    return fallbackCopy();
  });

export const getFaqs = () =>
  readFaqs().catch((error) => {
    console.error("Questions not loaded:", error);
    return fallbackFaqs();
  });

export const getContact = () =>
  readContact().catch((error) => {
    console.error("Contact details not loaded:", error);
    return fallbackContact();
  });

export const getSites = async (): Promise<Site[]> => {
  const links = await readConceptLinks().catch((error) => {
    console.error("Concept links not loaded:", error);
    return [];
  });
  const urls = new Map(links.map(({ slug, url }) => [slug, url]));

  return sites.map((site) => ({
    ...site,
    url: urls.has(site.slug) ? (urls.get(site.slug) ?? null) : site.url,
  }));
};

export const getWhatsAppHref = (number: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}`;
