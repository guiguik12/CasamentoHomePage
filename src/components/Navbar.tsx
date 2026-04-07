import { useState } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Menu, X, Languages } from "lucide-react"
import { useI18n, type Locale } from "@/lib/i18n"

const navLinks = [
  { to: "/" },
  { to: "/rsvp" },
  { to: "/accommodation" },
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { t, locale, setLocale } = useI18n()

  const toggleLocale = () => {
    setLocale(locale === "en" ? "pt-BR" : "en")
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ivory/90 backdrop-blur-md border-b border-gold/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink
            to="/"
            className="font-serif text-lg sm:text-xl text-gold-dark font-semibold tracking-wide"
          >
            A &amp; J
          </NavLink>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors duration-200 tracking-wide",
                    isActive
                      ? "text-gold-dark"
                      : "text-warm-gray hover:text-gold"
                  )
                }
              >
                {t(`nav.${link.to === "/" ? "home" : link.to === "/rsvp" ? "rsvp" : "accommodation"}`)}
              </NavLink>
            ))}

            {/* Language Toggle */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 text-sm font-medium text-warm-gray hover:text-gold transition-colors border border-gold/30 rounded-lg px-2.5 py-1.5"
              aria-label="Toggle language"
            >
              <Languages size={14} />
              <span>{locale === "en" ? t("lang.pt") : t("lang.en")}</span>
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1 text-sm text-warm-gray hover:text-gold transition-colors border border-gold/30 rounded-lg px-2 py-1.5"
              aria-label="Toggle language"
            >
              <Languages size={13} />
              <span>{locale === "en" ? t("lang.pt") : t("lang.en")}</span>
            </button>
            <button
              className="p-2 text-warm-gray hover:text-gold transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? t("nav.close") : t("nav.menu")}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden bg-ivory border-t border-gold/15 pb-4">
          {navLinks.map((link) => {
            const key = link.to === "/" ? "home" : link.to === "/rsvp" ? "rsvp" : "accommodation"
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "block px-6 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "text-gold-dark bg-gold/5"
                      : "text-warm-gray hover:text-gold hover:bg-gold/5"
                  )
                }
              >
                {t(`nav.${key}`)}
              </NavLink>
            )
          })}
        </div>
      )}
    </nav>
  )
}
