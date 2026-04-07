import { Link } from "react-router-dom"
import { SectionTitle } from "@/components/SectionTitle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card"
import { Button } from "@/components/Button"
import { hotels } from "@/data/hotels"
import { MapPin, Phone, DollarSign, ExternalLink, Car, Bus, Plane, Info } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function AccommodationPage() {
  const { t } = useI18n()

  const transportTips = [
    { icon: Car, title: "acc.carTitle", body: "acc.carBody" },
    { icon: Bus, title: "acc.busTitle", body: "acc.busBody" },
    { icon: Plane, title: "acc.airportTitle", body: "acc.airportBody" },
    { icon: Info, title: "acc.shuttleTitle", body: "acc.shuttleBody" },
  ] as const

  return (
    <main className="min-h-screen pt-24 px-4 pb-20">
      <SectionTitle title={t("acc.title")} subtitle={t("acc.subtitle")} />

      {/* Hotel Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {hotels.map((hotel) => (
          <Card key={hotel.id} className="overflow-hidden group hover:shadow-md transition-shadow">
            <div className="h-44 overflow-hidden">
              <img
                src={hotel.image}
                alt={hotel.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-charcoal">{hotel.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-warm-gray">{hotel.description}</p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-warm-gray">
                  <MapPin size={15} className="text-gold shrink-0" />
                  <span>{hotel.distance}</span>
                </div>
                <div className="flex items-center gap-2 text-warm-gray">
                  <DollarSign size={15} className="text-gold shrink-0" />
                  <span>
                    {hotel.pricePerNight} {t("acc.perNight")}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-warm-gray">
                  <Phone size={15} className="text-gold shrink-0" />
                  <a
                    href={`tel:${hotel.phone.replace(/\D/g, "")}`}
                    className="hover:text-gold transition-colors"
                  >
                    {hotel.phone}
                  </a>
                </div>
              </div>

              <Button asChild variant="outline" className="w-full text-xs">
                <a
                  href={hotel.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("acc.viewMap")}
                  <ExternalLink size={14} className="ml-1" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Map */}
      <div className="max-w-5xl mx-auto mb-20">
        <h3 className="font-serif text-2xl sm:text-3xl text-charcoal text-center mb-6">
          {t("acc.mapTitle")}
        </h3>
        <div className="rounded-2xl overflow-hidden border border-gold/15 shadow-sm">
          <iframe
            title={t("acc.mapTitle")}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197582935818!2d-46.65680092371027!3d-23.56130566171493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x45b12a5e3e85bc4e!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Transportation Tips */}
      <div className="max-w-3xl mx-auto">
        <h3 className="font-serif text-2xl sm:text-3xl text-charcoal text-center mb-6">
          {t("acc.transportTitle")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {transportTips.map((tip) => (
            <Card key={tip.title} className="p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <tip.icon size={18} className="text-gold-dark" />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-sm mb-1">
                    {t(tip.title)}
                  </h4>
                  <p className="text-sm text-warm-gray leading-relaxed">
                    {t(tip.body)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-16 max-w-xl mx-auto px-4">
        <p className="font-serif text-xl text-charcoal mb-4">{t("acc.questions")}</p>
        <p className="text-warm-gray text-sm mb-6">{t("acc.questionsBody")}</p>
        <Button asChild variant="outline">
          <Link to="/rsvp">{t("nav.rsvp")}</Link>
        </Button>
      </div>
    </main>
  )
}
