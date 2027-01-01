import { PersonItem } from "@/components/admin/person-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const PersonList = async () => {
  await requireSession();
  const people = await prisma.person.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  if (people.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Add the first person with the form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {people.map((person) => (
        <PersonItem
          key={person.id}
          person={{
            id: person.id,
            name: person.name,
            role: person.role,
            line: person.line,
            sortOrder: person.sortOrder,
          }}
        />
      ))}
    </ul>
  );
};
