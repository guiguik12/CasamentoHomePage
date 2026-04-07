import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { rsvpSchema, type RsvpFormData } from "@/lib/types"
import { saveRsvpSubmission } from "@/lib/storage"
import { SectionTitle } from "@/components/SectionTitle"
import { Button } from "@/components/Button"
import { Label } from "@/components/Label"
import { Input } from "@/components/Input"
import { Textarea } from "@/components/Textarea"
import { Toast } from "@/components/Toast"
import { CheckCircle, Users, Mail, User, MessageSquare } from "lucide-react"
import { useI18n, type Translations } from "@/lib/i18n"

export function RsvpPage() {
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)
  const { t } = useI18n()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RsvpFormData>({
    resolver: zodResolver(rsvpSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      attendance: undefined,
      guests: 1,
      notes: "",
    },
  })

  const attendance = watch("attendance")

  async function onSubmit(data: RsvpFormData) {
    try {
      const submission = {
        ...data,
        notes: data.notes ?? "",
        submittedAt: new Date().toISOString(),
      }
      saveRsvpSubmission(submission)
      setSubmitted(true)
    } catch {
      setToast({ message: t("rsvp.errorToast"), type: "error" })
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen pt-24 px-4 pb-20 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center bg-white rounded-3xl border border-gold/15 p-10 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h2 className="font-serif text-3xl text-charcoal font-semibold mb-3">
            {t("rsvp.successTitle")}
          </h2>
          <p className="text-warm-gray mb-6">
            {t("rsvp.successBody")}
          </p>
          <p className="font-serif text-lg text-gold italic">
            {t("rsvp.successFooter")}
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-24 px-4 pb-20">
      <SectionTitle
        title={t("rsvp.title")}
        subtitle={t("rsvp.subtitle")}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl mx-auto bg-white rounded-3xl border border-gold/15 p-6 sm:p-10 shadow-sm space-y-6"
        noValidate
      >
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="fullName">
            <span className="flex items-center gap-2">
              <User size={16} className="text-gold" />
              {t("rsvp.nameLabel")}
            </span>
          </Label>
          <Input
            id="fullName"
            type="text"
            placeholder={t("rsvp.namePlaceholder")}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" className="text-red-500 text-sm mt-1" role="alert">
              {t(String(errors.fullName.message) as keyof Translations)}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">
            <span className="flex items-center gap-2">
              <Mail size={16} className="text-gold" />
              {t("rsvp.emailLabel")}
            </span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={t("rsvp.emailPlaceholder")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-sm mt-1" role="alert">
              {getErrorMessage(String(errors.email.message))}
            </p>
          )}
        </div>

        {/* Attendance */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-warm-gray">
            <span className="flex items-center gap-2">
              <Users size={16} className="text-gold" />
              {t("rsvp.attendanceLabel")}
            </span>
          </legend>
          <div className="flex gap-4">
            <label
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 cursor-pointer transition-all text-sm font-medium
                ${
                  attendance === "yes"
                    ? "border-gold bg-gold/10 text-gold-dark"
                    : "border-gold/20 text-warm-gray hover:border-gold/40"
                }`}
            >
              <input
                type="radio"
                value="yes"
                {...register("attendance")}
                className="sr-only"
                aria-label={t("rsvp.attendanceYes")}
              />
              {t("rsvp.attendanceYes")}
            </label>
            <label
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 cursor-pointer transition-all text-sm font-medium
                ${
                  attendance === "no"
                    ? "border-gold bg-gold/10 text-gold-dark"
                    : "border-gold/20 text-warm-gray hover:border-gold/40"
                }`}
            >
              <input
                type="radio"
                value="no"
                {...register("attendance")}
                className="sr-only"
                aria-label={t("rsvp.attendanceNo")}
              />
              {t("rsvp.attendanceNo")}
            </label>
          </div>
          {errors.attendance && (
            <p className="text-red-500 text-sm" role="alert">
              {getErrorMessage(String(errors.attendance.message))}
            </p>
          )}
        </fieldset>

        {/* Guests (conditional) */}
        {attendance === "yes" && (
          <div className="space-y-2">
            <Label htmlFor="guests">{t("rsvp.guestsLabel")}</Label>
            <Input
              id="guests"
              type="number"
              min={1}
              max={10}
              aria-invalid={!!errors.guests}
              aria-describedby={errors.guests ? "guests-error" : undefined}
              {...register("guests")}
            />
            {errors.guests && (
              <p id="guests-error" className="text-red-500 text-sm mt-1" role="alert">
                {getErrorMessage(String(errors.guests.message))}
              </p>
            )}
          </div>
        )}

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes">
            <span className="flex items-center gap-2">
              <MessageSquare size={16} className="text-gold" />
              {t("rsvp.notesLabel")}{" "}
              <span className="text-xs text-warm-gray font-normal">{t("rsvp.notesHint")}</span>
            </span>
          </Label>
          <Textarea
            id="notes"
            placeholder={t("rsvp.notesPlaceholder")}
            rows={3}
            aria-invalid={!!errors.notes}
            aria-describedby={errors.notes ? "notes-error" : undefined}
            {...register("notes")}
          />
          {errors.notes && (
            <p id="notes-error" className="text-red-500 text-sm mt-1" role="alert">
              {getErrorMessage(String(errors.notes.message))}
            </p>
          )}
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full mt-4">
          {isSubmitting ? t("rsvp.submitting") : t("rsvp.submit")}
        </Button>
      </form>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </main>
  )
}
