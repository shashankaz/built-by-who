import { Button } from "@/components/ui/button";

import { LeadItem } from "@/components/admin/lead-item";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import { isClosed, temperatures, type SavedLead } from "@/schemas/lead";

type LeadListProps = {
  searchParams: Promise<{ view?: string | string[] }>;
};

const timeZone = "Asia/Kolkata";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone,
});

const dateTimeFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone,
});

const views = [
  { value: "OPEN", label: "Open" },
  ...temperatures,
  { value: "UNRATED", label: "Not rated" },
  { value: "CLOSED", label: "Closed" },
];

const isInView = (
  lead: Pick<SavedLead, "status" | "temperature">,
  view: string,
) => {
  if (isClosed(lead)) return view === "CLOSED";

  return view === "OPEN" || view === (lead.temperature ?? "UNRATED");
};

export const LeadList: React.FC<LeadListProps> = async ({ searchParams }) => {
  const { view } = await searchParams;
  const currentView = views.find(({ value }) => value === view) ?? views[0];

  await requireSession();
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

  if (leads.length === 0) {
    return (
      <p className="py-8 text-lg text-ink-soft">
        Nothing here yet. Answers from the contact form will show up here.
      </p>
    );
  }

  const shownLeads = leads.filter((lead) => isInView(lead, currentView.value));

  return (
    <>
      <nav
        aria-label="Choose which leads to show"
        className="flex flex-wrap gap-2"
      >
        {views.map(({ value, label }) => (
          <Button
            key={value}
            href={`/admin/leads?view=${value}`}
            scroll={false}
            size="small"
            variant={value === currentView.value ? "primary" : "secondary"}
            aria-current={value === currentView.value ? "page" : undefined}
          >
            {label} ({leads.filter((lead) => isInView(lead, value)).length})
          </Button>
        ))}
      </nav>

      {shownLeads.length === 0 ? (
        <p className="py-8 text-lg text-ink-soft">No leads in this group.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {shownLeads.map((lead) => (
            <LeadItem
              key={lead.id}
              lead={{
                id: lead.id,
                name: lead.name ?? "",
                company: lead.company ?? "",
                email: lead.email ?? "",
                phone: lead.phone ?? "",
                kind: lead.kind,
                type: lead.type,
                stage: lead.stage,
                timing: lead.timing,
                status: lead.status,
                temperature: lead.temperature,
                value: lead.value?.toString() ?? "",
                source: lead.source ?? "",
                notes: lead.notes ?? "",
                followUpOn: lead.followUpOn?.toISOString().slice(0, 10) ?? "",
                closeReason: lead.closeReason ?? "",
                receivedLabel: dateTimeFormat.format(lead.createdAt),
                followUpLabel: lead.followUpOn
                  ? dateFormat.format(lead.followUpOn)
                  : "",
                closedLabel: lead.closedAt
                  ? dateFormat.format(lead.closedAt)
                  : "",
              }}
            />
          ))}
        </ul>
      )}
    </>
  );
};
