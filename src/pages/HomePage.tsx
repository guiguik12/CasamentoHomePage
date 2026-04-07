import { Link } from "react-router-dom"
import { Countdown } from "@/components/Countdown"
import { SectionTitle } from "@/components/SectionTitle"
import { Button } from "@/components/Button"
import { MapPin, Clock, Wine, Heart } from "lucide-react"
import { useI18n } from "@/lib/i18n"

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=750&fit=crop",
    altKey: "gallery.img1" as const,
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=750&fit=crop",
    altKey: "gallery.img2" as const,
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=750&fit=crop",
    altKey: "gallery.img3" as const,
  },
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=750&fit=crop",
    altKey: "gallery.img4" as const,
  },
]

export function HomePage() {
  const { t } = useI18n()

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=1400&h=900&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/70 via-ivory/50 to-ivory" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-20">
          <p className="font-serif text-lg sm:text-xl text-gold-dark italic mb-4">
            {t("hero.pretitle")}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-charcoal font-semibold leading-tight mb-4">
            Ana <span className="text-gold">&amp;</span> Jo&#227;o
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-warm-gray mb-8">
            15 {t("hero.subtitle").includes("Two") ? "August" : "de Agosto"} 2026
          </p>

          <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-white/40 backdrop-blur-sm border border-gold/20 inline-block">
            <Countdown />
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/rsvp">{t("hero.ctaPrimary")}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/accommodation">{t("hero.ctaSecondary")}</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold">
            <path
              d="M12 5v14M5 12l7 7 7-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="py-20 sm:py-28 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <SectionTitle
            title={t("story.title")}
            subtitle={t("story.subtitle")}
          />
          <div className="space-y-6 text-center">
            <p className="text-warm-gray leading-relaxed text-base sm:text-lg">
              {t("story.p1")}
            </p>
            <p className="text-warm-gray leading-relaxed text-base sm:text-lg">
              {t("story.p2")}
            </p>
            <p className="font-serif text-xl sm:text-2xl text-gold-dark italic mt-8 pt-6 border-t border-gold/20">
              {t("story.quote")}
            </p>
          </div>
        </div>
      </section>

      {/* ===== SCHEDULE ===== */}
      <section className="py-20 sm:py-28 px-4 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <SectionTitle
            title={t("schedule.title")}
            subtitle={t("schedule.subtitle")}
          />
          <div className="space-y-6 sm:space-y-8">
            {/* Ceremony */}
            <div className="flex gap-5 sm:gap-6 items-start bg-white/60 rounded-2xl border border-gold/15 p-6 sm:p-8 shadow-sm">
              <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold/10 flex items-center justify-center">
                <Heart size={20} className="text-gold-dark" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={16} className="text-gold" />
                  <p className="text-sm text-warm-gray">{t("schedule.ceremonyChurch")}</p>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-semibold mb-1">
                  {t("schedule.ceremonyTitle")}
                </h3>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-gold" />
                  <p className="text-warm-gray text-sm sm:text-base">{t("schedule.ceremonyTime")}</p>
                </div>
              </div>
            </div>

            {/* Reception */}
            <div className="flex gap-5 sm:gap-6 items-start bg-white/60 rounded-2xl border border-gold/15 p-6 sm:p-8 shadow-sm">
              <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold/10 flex items-center justify-center">
                <Wine size={20} className="text-gold-dark" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={16} className="text-gold" />
                  <p className="text-sm text-warm-gray">{t("schedule.receptionPlace")}</p>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-semibold mb-1">
                  {t("schedule.receptionTitle")}
                </h3>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-gold" />
                  <p className="text-warm-gray text-sm sm:text-base">{t("schedule.receptionTime")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="py-20 sm:py-28 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            title={t("gallery.title")}
            subtitle={t("gallery.subtitle")}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-2xl shadow-sm border border-gold/10 aspect-[3/4] sm:aspect-auto sm:h-80"
              >
                <img
                  src={img.src}
                  alt={t(img.altKey)}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-20 sm:py-28 px-4 bg-gradient-to-b from-ivory to-ivory-dark">
        <div className="max-w-2xl mx-auto text-center">
          <Heart size={36} className="text-gold mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal font-semibold mb-4">
            {t("cta.title")}
          </h2>
          <p className="text-warm-gray text-base sm:text-lg mb-8 leading-relaxed">
            {t("cta.body")}
          </p>
          <Button asChild size="lg">
            <Link to="/rsvp">{t("cta.button")}</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
