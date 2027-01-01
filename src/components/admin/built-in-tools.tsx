import Image from "next/image";
import Link from "next/link";

import { ownTools } from "@/content/tools";

export const BuiltInTools = () => {
  return (
    <ul className="divide-y divide-line">
      {ownTools.map((tool) => (
        <li
          key={tool.name}
          className="grid gap-5 py-8 sm:grid-cols-[minmax(0,20rem)_1fr] sm:items-start sm:gap-6"
        >
          <div className="relative aspect-16/10 overflow-hidden rounded-[3px] border border-line bg-canvas-deep">
            <Image
              src={tool.image}
              alt={`Screenshot of ${tool.name}`}
              fill
              unoptimized
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-xl wrap-break-word">{tool.name}</h3>
            <p className="mt-1 font-medium">Built into the site</p>
            <p className="mt-1.5 leading-relaxed wrap-break-word text-ink-soft">
              {tool.summary}
            </p>
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-block max-w-full truncate underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
            >
              {tool.url}
            </a>
            <p className="mt-4">
              <Link
                href="/tools"
                className="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Preview on the tools page
              </Link>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};
