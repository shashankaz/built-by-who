"use server";

import { refresh } from "next/cache";

import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import {
  closeReasonSchema,
  leadDetailsSchema,
  leadIdSchema,
  openStatusSchema,
  outcomeSchema,
  temperatureSchema,
  type LeadDetails,
} from "@/schemas/lead";

const updateLead = async (id: string, data: Prisma.LeadUpdateInput) => {
  await requireSession();

  const leadId = leadIdSchema.safeParse(id);
  if (!leadId.success) return { saved: false };

  try {
    await prisma.lead.update({ where: { id: leadId.data }, data });
  } catch (error) {
    console.error("Lead not saved:", error);
    return { saved: false };
  }

  refresh();

  return { saved: true };
};

export const rateLead = async (id: string, value: string) => {
  const temperature = temperatureSchema.safeParse(value);
  if (!temperature.success) return { saved: false };

  return updateLead(id, { temperature: temperature.data });
};

export const moveLead = async (id: string, value: string) => {
  const status = openStatusSchema.safeParse(value);
  if (!status.success) return { saved: false };

  return updateLead(id, { status: status.data, closedAt: null });
};

export const closeLead = async (id: string, value: string, reason: string) => {
  const outcome = outcomeSchema.safeParse(value);
  const closeReason = closeReasonSchema.safeParse(reason);

  if (!outcome.success || !closeReason.success) return { saved: false };

  return updateLead(id, {
    status: outcome.data,
    closedAt: new Date(),
    closeReason: closeReason.data || null,
  });
};

export const saveLeadDetails = async (id: string, values: LeadDetails) => {
  const details = leadDetailsSchema.safeParse(values);
  if (!details.success) return { saved: false };

  const { name, company, email, phone, value, source, followUpOn, notes } =
    details.data;

  return updateLead(id, {
    name: name || null,
    company: company || null,
    email: email || null,
    phone: phone || null,
    value: value ? Number(value) : null,
    source: source || null,
    followUpOn: followUpOn ? new Date(followUpOn) : null,
    notes: notes || null,
  });
};
