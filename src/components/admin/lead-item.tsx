"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { LeadChoice } from "@/components/admin/lead-choice";
import { LeadForm } from "@/components/admin/lead-form";
import { LeadOutcome } from "@/components/admin/lead-outcome";

import { moveLead, rateLead } from "@/app/admin/leads/actions";
import { enquiryKinds, enquiryQuestions } from "@/content";
import { getEmailHref, getPhoneHref } from "@/lib/contact";
import {
  isClosed,
  openStatuses,
  temperatures,
  type SavedLead,
} from "@/schemas/lead";

type LeadItemProps = { lead: SavedLead };

const linkClass =
  "wrap-anywhere underline decoration-edge decoration-2 underline-offset-4 transition-colors hover:decoration-ink";

export const LeadItem: React.FC<LeadItemProps> = ({ lead }) => {
  const [isEditing, setIsEditing] = useState(false);

  const showDetails = () => setIsEditing(false);

  if (isEditing) {
    return (
      <li className="py-8">
        <div className="max-w-3xl">
          <LeadForm lead={lead} onSaved={showDetails} onCancel={showDetails} />
        </div>
      </li>
    );
  }

  const kind = enquiryKinds.find(({ value }) => value === lead.kind);

  const facts = [
    { label: "What do you need?", value: kind?.label ?? lead.kind },
    ...enquiryQuestions[kind?.value ?? "unsure"].map(({ id, title }) => ({
      label: title,
      value: lead[id],
    })),
    {
      label: "Worth",
      value: lead.value && Number(lead.value).toLocaleString("en-IN"),
    },
    { label: "Follow up on", value: lead.followUpLabel },
    { label: "How they found us", value: lead.source },
  ].filter(({ value }) => value !== "");

  const title = lead.name || lead.company;

  const contactLinks = (
    <span className="flex flex-wrap gap-x-5 gap-y-1">
      {lead.email && (
        <a href={getEmailHref(lead.email)} className={linkClass}>
          {lead.email}
        </a>
      )}
      {lead.phone && (
        <a href={getPhoneHref(lead.phone)} className={linkClass}>
          {lead.phone}
        </a>
      )}
    </span>
  );

  return (
    <li className="grid gap-7 py-8 lg:grid-cols-[1fr_18rem] lg:gap-14">
      <div className="min-w-0">
        <h2 className="font-display text-xl font-semibold tracking-tight wrap-anywhere">
          {title || contactLinks}
        </h2>
        {lead.name && lead.company && (
          <p className="mt-1 wrap-anywhere">{lead.company}</p>
        )}
        {title && <div className="mt-1.5">{contactLinks}</div>}
        <p className="mt-1.5 text-ink-soft">Received {lead.receivedLabel}</p>

        <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-ink-soft">{label}</dt>
              <dd className="font-medium wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>

        {lead.notes && (
          <p className="mt-5 max-w-[65ch] leading-relaxed wrap-anywhere whitespace-pre-line">
            {lead.notes}
          </p>
        )}

        <div className="mt-5">
          <Button
            size="small"
            variant="secondary"
            onClick={() => setIsEditing(true)}
          >
            Edit details
          </Button>
        </div>
      </div>

      <div className="grid content-start gap-5">
        {!isClosed(lead) && (
          <>
            <LeadChoice
              label="How warm is it?"
              options={temperatures}
              value={lead.temperature}
              onChoose={(value) => rateLead(lead.id, value)}
            />
            <LeadChoice
              label="Where is it up to?"
              options={openStatuses}
              value={lead.status}
              onChoose={(value) => moveLead(lead.id, value)}
            />
          </>
        )}
        <LeadOutcome lead={lead} />
      </div>
    </li>
  );
};
