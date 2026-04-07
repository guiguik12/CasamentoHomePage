import { z } from "zod"

export const rsvpSchema = z.object({
  fullName: z.string().min(2, "rsvp.nameError"),
  email: z.string().email("rsvp.emailError"),
  attendance: z.enum(["yes", "no"], { message: "rsvp.attendanceError" }),
  guests: z.coerce
    .number()
    .int("rsvp.guestsErrorInt")
    .min(1, "rsvp.guestsErrorMin")
    .max(10, "rsvp.guestsErrorMax"),
  notes: z.string().max(500, "rsvp.notesError").optional(),
})

export type RsvpFormData = z.infer<typeof rsvpSchema>

export interface RsvpSubmission extends RsvpFormData {
  submittedAt: string
}
