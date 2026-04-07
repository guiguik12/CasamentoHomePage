import { useCountdown } from "@/hooks/useCountdown"
import { useI18n } from "@/lib/i18n"

const WEDDING_DATE = new Date("2026-08-15T16:00:00")

export function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown(WEDDING_DATE)
  const { t } = useI18n()

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-8">
      {[
        { value: days, label: t("countdown.days") },
        { value: hours, label: t("countdown.hours") },
        { value: minutes, label: t("countdown.min") },
        { value: seconds, label: t("countdown.sec") },
      ].map((item) => (
        <div key={item.label} className="text-center min-w-[60px] sm:min-w-[80px]">
          <div className="font-serif text-3xl sm:text-4xl md:text-5xl text-gold-dark font-semibold leading-tight">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="text-xs sm:text-sm text-warm-gray mt-1 tracking-widest uppercase">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}
