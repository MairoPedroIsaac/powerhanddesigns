import { z } from "zod";

const optional = (max: number) => z.string().trim().max(max).optional();
const person = {
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().max(200).regex(/^\S+@\S+\.\S+$/),
};

/** Everything the site's three forms can send. */
export const enquirySchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("CONTACT"),
    ...person,
    company: optional(200),
    topic: optional(120),
    message: optional(500),
  }),
  z.object({ kind: z.literal("APPLICATION"), ...person, makes: optional(500), workLink: optional(500) }),
  z.object({ kind: z.literal("BRIEF"), ...person, company: optional(200), message: optional(5000) }),
]);

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;

export const KIND_LABELS = {
  CONTACT: "Website enquiry",
  APPLICATION: "Collective application",
  BRIEF: "Collective brief",
} as const;

export const STATUS_LABELS = { NEW: "New", CONTACTED: "Contacted", DONE: "Done" } as const;
