import { cn } from "@/lib/utils"
import { Heart } from "lucide-react"

interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn("text-center mb-10 sm:mb-14", className)}>
      <div className="flex items-center justify-center gap-3 mb-3">
        <div className="h-px w-10 sm:w-16 bg-gold/40" />
        <Heart size={14} className="text-gold fill-gold/40" />
        <div className="h-px w-10 sm:w-16 bg-gold/40" />
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-semibold">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-warm-gray text-sm sm:text-base max-w-md mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
