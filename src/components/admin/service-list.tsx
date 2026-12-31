import { ServiceItem } from "@/components/admin/service-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export const ServiceList = async () => {
  await requireSession();

  const services = await prisma.service.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, summary: true },
  });

  if (services.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Add your first service with the form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {services.map((service) => (
        <ServiceItem key={service.id} service={service} />
      ))}
    </ul>
  );
};
