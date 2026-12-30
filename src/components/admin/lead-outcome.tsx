"use client";

import { useId, useState, useTransition } from "react";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { fieldClass } from "@/components/ui/styles";

import { closeLead, moveLead } from "@/app/admin/leads/actions";
import { isClosed, type SavedLead } from "@/schemas/lead";

type LeadOutcomeProps = { lead: SavedLead };

export const LeadOutcome: React.FC<LeadOutcomeProps> = ({ lead }) => {
  const id = useId();

  const [isClosing, setIsClosing] = useState(false);
  const [reason, setReason] = useState(lead.closeReason);
  const [hasFailed, setHasFailed] = useState(false);
  const [isSaving, startSaving] = useTransition();

  const save = (action: () => Promise<{ saved: boolean }>) =>
    startSaving(async () => {
      const { saved } = await action().catch(() => ({ saved: false }));
      startSaving(() => {
        setHasFailed(!saved);
        if (saved) setIsClosing(false);
      });
    });

  const failure = (
    <p role="alert" className="mt-3 text-alert empty:hidden">
      {hasFailed &&
        !isSaving &&
        "That didn't save. Check the database is running, then try again."}
    </p>
  );

  if (isClosed(lead)) {
    return (
      <div>
        <p className="font-medium">
          {lead.status === "WON" ? "Won" : "Lost"} on {lead.closedLabel}
        </p>
        {lead.closeReason && (
          <p className="mt-1.5 wrap-anywhere text-ink-soft">
            {lead.closeReason}
          </p>
        )}
        <div className="mt-3">
          <Button
            size="small"
            variant="secondary"
            onClick={() => save(() => moveLead(lead.id, "CONTACTED"))}
            disabled={isSaving}
          >
            {isSaving ? "Reopening..." : "Reopen"}
          </Button>
        </div>
        {failure}
      </div>
    );
  }

  if (!isClosing) {
    return (
      <div>
        <Button
          size="small"
          variant="secondary"
          onClick={() => setIsClosing(true)}
        >
          Close lead
        </Button>
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={`${id}-reason`} className="font-medium">
        Why did it end? (optional)
      </label>
      <input
        id={`${id}-reason`}
        type="text"
        maxLength={300}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        autoFocus
        className={cn(fieldClass, "h-11")}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          size="small"
          onClick={() => save(() => closeLead(lead.id, "WON", reason))}
          disabled={isSaving}
        >
          Won
        </Button>
        <Button
          size="small"
          onClick={() => save(() => closeLead(lead.id, "LOST", reason))}
          disabled={isSaving}
        >
          Lost
        </Button>
        <Button
          size="small"
          variant="secondary"
          onClick={() => setIsClosing(false)}
          disabled={isSaving}
        >
          Keep it open
        </Button>
      </div>
      {failure}
    </div>
  );
};
