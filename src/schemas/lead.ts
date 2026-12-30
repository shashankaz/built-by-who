import { z } from "zod";

export const leadIdSchema = z.uuid();

export const openStatusSchema = z.enum(["NEW", "CONTACTED", "QUOTED"]);

export const outcomeSchema = z.enum(["WON", "LOST"]);

export const temperatureSchema = z.enum(["HOT", "WARM", "COLD"]);

export const closeReasonSchema = z.string().trim().max(300);

export const openStatuses = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "QUOTED", label: "Quoted" },
];

export const temperatures = [
  { value: "HOT", label: "Hot" },
  { value: "WARM", label: "Warm" },
  { value: "COLD", label: "Cold" },
];

const shortText = z
  .string()
  .trim()
  .max(100, "Keep this to 100 characters or fewer.");

export const leadDetailsSchema = z.object({
  name: shortText,
  company: shortText,
  email: z.email("Check the email address.").or(z.literal("")),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s().-]{0,30}$/, "Check the phone number."),
  value: z
    .string()
    .trim()
    .regex(/^\d{0,9}$/, "Use a whole number, like 50000."),
  source: shortText,
  followUpOn: z.iso.date("Pick a full date.").or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(2000, "Keep the notes to 2000 characters or fewer."),
});

export type LeadDetails = z.infer<typeof leadDetailsSchema>;

export type SavedLead = LeadDetails & {
  id: string;
  kind: string;
  type: string;
  stage: string;
  timing: string;
  status: z.infer<typeof openStatusSchema> | z.infer<typeof outcomeSchema>;
  temperature: z.infer<typeof temperatureSchema> | null;
  closeReason: string;
  receivedLabel: string;
  followUpLabel: string;
  closedLabel: string;
};

export const isClosed = ({ status }: Pick<SavedLead, "status">) =>
  status === "WON" || status === "LOST";
