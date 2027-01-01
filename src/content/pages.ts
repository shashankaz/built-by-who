import {
  costText,
  priceText,
  processText,
  questions,
  servicesText,
  teamText,
} from "@/content";
import { toolsText } from "@/content/tools";
import { workText } from "@/content/work";

export const copyFields = [
  { key: "home.cost.title", label: "Home: cost heading", group: "Home" },
  { key: "home.cost.body", label: "Home: cost line", group: "Home" },
  { key: "home.cost.link", label: "Home: cost link", group: "Home" },
  { key: "home.process.title", label: "Home: process heading", group: "Home" },
  { key: "home.process.link", label: "Home: process link", group: "Home" },
  { key: "home.team.short", label: "Home: team line", group: "Home" },
  { key: "home.team.link", label: "Home: team link", group: "Home" },
  { key: "home.work.title", label: "Home: street heading", group: "Home" },
  { key: "home.work.body", label: "Home: street line", group: "Home" },
  { key: "home.work.link", label: "Home: street link", group: "Home" },
  { key: "work.title", label: "Work: heading", group: "Work" },
  { key: "work.body", label: "Work: intro", group: "Work" },
  { key: "work.samples", label: "Work: samples heading", group: "Work" },
  { key: "work.clients", label: "Work: client heading", group: "Work" },
  { key: "services.title", label: "Services: heading", group: "Services" },
  { key: "services.body", label: "Services: intro", group: "Services" },
  { key: "services.also", label: "Services: extra heading", group: "Services" },
  {
    key: "services.end.title",
    label: "Services: closing heading",
    group: "Services",
  },
  {
    key: "services.end.body",
    label: "Services: closing line",
    group: "Services",
  },
  {
    key: "services.end.action",
    label: "Services: closing button",
    group: "Services",
  },
  { key: "pricing.title", label: "Pricing: heading", group: "Pricing" },
  { key: "pricing.body", label: "Pricing: intro", group: "Pricing" },
  {
    key: "pricing.factors.title",
    label: "Pricing: factors heading",
    group: "Pricing",
  },
  {
    key: "pricing.factors.body",
    label: "Pricing: factors line",
    group: "Pricing",
  },
  {
    key: "pricing.smaller.title",
    label: "Pricing: smaller heading",
    group: "Pricing",
  },
  {
    key: "pricing.smaller.body",
    label: "Pricing: smaller line",
    group: "Pricing",
  },
  {
    key: "pricing.end.title",
    label: "Pricing: closing heading",
    group: "Pricing",
  },
  { key: "pricing.end.body", label: "Pricing: closing line", group: "Pricing" },
  {
    key: "pricing.end.action",
    label: "Pricing: closing button",
    group: "Pricing",
  },
  { key: "tools.title", label: "Tools: heading", group: "Tools" },
  { key: "tools.body", label: "Tools: intro", group: "Tools" },
  { key: "about.title", label: "About: heading", group: "About" },
  { key: "about.sign", label: "About: signature line", group: "About" },
  { key: "about.long", label: "About: team line", group: "About" },
  { key: "about.promises", label: "About: promises heading", group: "About" },
  { key: "about.people", label: "About: people heading", group: "About" },
  { key: "process.title", label: "Process: heading", group: "Process" },
  { key: "process.body", label: "Process: intro", group: "Process" },
  { key: "process.yours", label: "Process: your part label", group: "Process" },
  { key: "questions.title", label: "Questions: heading", group: "Questions" },
  { key: "questions.body", label: "Questions: intro", group: "Questions" },
] as const;

export type CopyKey = (typeof copyFields)[number]["key"];

export const copyDefaults: Record<CopyKey, string> = {
  "home.cost.title": costText.title,
  "home.cost.body": costText.home,
  "home.cost.link": costText.link,
  "home.process.title": processText.title,
  "home.process.link": processText.link,
  "home.team.short": teamText.short,
  "home.team.link": teamText.link,
  "home.work.title": workText.home.title,
  "home.work.body": workText.home.body,
  "home.work.link": workText.home.link,
  "work.title": workText.page.title,
  "work.body": workText.page.body,
  "work.samples": "Samples by us",
  "work.clients": workText.page.clients,
  "services.title": servicesText.title,
  "services.body": servicesText.body,
  "services.also": servicesText.also,
  "services.end.title": servicesText.end.title,
  "services.end.body": servicesText.end.body,
  "services.end.action": servicesText.end.action,
  "pricing.title": costText.title,
  "pricing.body": costText.page,
  "pricing.factors.title": priceText.factors.title,
  "pricing.factors.body": priceText.factors.body,
  "pricing.smaller.title": priceText.smaller.title,
  "pricing.smaller.body": priceText.smaller.body,
  "pricing.end.title": priceText.end.title,
  "pricing.end.body": priceText.end.body,
  "pricing.end.action": priceText.end.action,
  "tools.title": toolsText.title,
  "tools.body": toolsText.body,
  "about.title": teamText.title,
  "about.sign": teamText.sign,
  "about.long": teamText.long,
  "about.promises": teamText.promisesTitle,
  "about.people": teamText.peopleTitle,
  "process.title": processText.title,
  "process.body": processText.body,
  "process.yours": processText.yours,
  "questions.title": "Questions you might have",
  "questions.body":
    "If yours isn’t here, start a project and ask it when we reply.",
};

export const defaultFaqs = questions.map(({ q, a }, index) => ({
  question: q,
  answer: a,
  sortOrder: index,
}));

export const copyKeys = copyFields.map(({ key }) => key);

export const sampleLabel = "Sample by us, not a client";
