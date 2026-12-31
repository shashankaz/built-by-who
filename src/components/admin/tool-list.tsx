import { ToolItem } from "@/components/admin/tool-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const ToolList = async () => {
  await requireSession();
  const tools = await prisma.tool.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      summary: true,
      kind: true,
      image: true,
      url: true,
    },
  });

  if (tools.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Add your first tool with the form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {tools.map((tool) => (
        <ToolItem key={tool.id} tool={tool} />
      ))}
    </ul>
  );
};
