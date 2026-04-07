import { NavLink } from "react-router-dom"
import { Heart } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-ivory-dark border-t border-gold/15 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
        <p className="font-serif text-2xl text-gold-dark mb-4">
          Ana &amp; Jo&#227;o
        </p>
        <nav className="flex items-center justify-center gap-6 mb-6 text-sm text-warm-gray">
          <NavLink to="/" className="hover:text-gold transition-colors">
            {t("nav.home")}
          </NavLink>
          <NavLink to="/rsvp" className="hover:text-gold transition-colors">
            {t("nav.rsvp")}
          </NavLink>
          <NavLink to="/accommodation" className="hover:text-gold transition-colors">
            {t("nav.accommodation")}
          </NavLink>
        </nav>
        <div className="flex items-center justify-center gap-1 text-sm text-warm-gray/60">
          <span>{t("footer.made")}</span>
          <Heart size={14} className="text-gold fill-gold" />
          <span>{t("footer.for")}</span>
        </div>
      </div>
    </footer>
  )
}
