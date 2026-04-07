import {
  createContext,
  useContext,
  useMemo,
  useCallback,
  useState,
  type ReactNode,
} from "react"

export type Locale = "en" | "pt-BR"

export type Translations = typeof translations.en

// ---------------------------------------------------------------------------
// Translation dictionary
// ---------------------------------------------------------------------------
const translations = {
  en: {
    // Common
    "nav.home": "Home",
    "nav.rsvp": "RSVP",
    "nav.accommodation": "Accommodation",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",
    "footer.made": "Made with",
    "footer.for": "for an unforgettable day",

    // Home – Hero
    "hero.pretitle": "We're getting married!",
    "hero.subtitle": "Two souls, one beautiful journey together",
    "hero.ctaPrimary": "Confirm Your Attendance",
    "hero.ctaSecondary": "View Accommodation",

    // Home – Story
    "story.title": "Our Story",
    "story.subtitle": "A love written by destiny",
    "story.p1":
      "We met on an ordinary autumn day, never knowing that encounter would change our lives forever. Between smiles and stolen glances, we discovered that love had been waiting for that exact moment.",
    "story.p2":
      "Over the years, we've built unforgettable memories together — travels, dreams, challenges overcome, and so many laughs. Every day by each other's side has shown us that true love only grows stronger with time.",
    "story.quote":
      '"Now we want to celebrate this love with the people who matter most."',

    // Home – Schedule
    "schedule.title": "Ceremony & Reception",
    "schedule.subtitle": "Saturday, August 15, 2026",
    "schedule.ceremonyTitle": "Ceremony",
    "schedule.ceremonyChurch": "Our Lady of Grace Church",
    "schedule.ceremonyTime": "4:00 PM",
    "schedule.receptionTitle": "Reception",
    "schedule.receptionPlace": "Imperial Garden Venue",
    "schedule.receptionTime": "6:00 PM",
    "countdown.days": "Days",
    "countdown.hours": "Hours",
    "countdown.min": "Min",
    "countdown.sec": "Sec",

    // Home – Gallery
    "gallery.title": "Special Moments",
    "gallery.subtitle": "Fragments of our love",
    "gallery.img1": "Couple walking at sunset",
    "gallery.img2": "Wedding flower decoration",
    "gallery.img3": "Bridal bouquet",
    "gallery.img4": "Wedding rings",

    // Home – Final CTA
    "cta.title": "Celebrate With Us",
    "cta.body":
      "Your presence is the most important gift to us. Confirm your attendance and help us make this day even more special.",
    "cta.button": "Confirm Your Attendance",

    // RSVP
    "rsvp.title": "Confirm Your Attendance",
    "rsvp.subtitle": "Please reply by July 15, 2026",
    "rsvp.nameLabel": "Full Name",
    "rsvp.namePlaceholder": "Your full name",
    "rsvp.nameError": "Name must be at least 2 characters",
    "rsvp.emailLabel": "Email",
    "rsvp.emailPlaceholder": "you@email.com",
    "rsvp.emailError": "Invalid email",
    "rsvp.attendanceLabel": "Will you attend?",
    "rsvp.attendanceYes": "Yes, I'll be there!",
    "rsvp.attendanceNo": "Can't make it",
    "rsvp.attendanceError": "Please select your attendance",
    "rsvp.guestsLabel": "Number of Guests",
    "rsvp.guestsErrorMin": "Select at least 1 guest",
    "rsvp.guestsErrorMax": "Maximum of 10 guests",
    "rsvp.guestsErrorInt": "Please enter a whole number",
    "rsvp.notesLabel": "Notes",
    "rsvp.notesHint": "allergies, dietary restrictions, etc.",
    "rsvp.notesPlaceholder": "Any important information...",
    "rsvp.notesError": "Maximum of 500 characters",
    "rsvp.submit": "Confirm Attendance",
    "rsvp.submitting": "Sending...",
    "rsvp.errorToast": "Failed to save. Please try again.",
    "rsvp.successTitle": "Attendance Confirmed!",
    "rsvp.successBody":
      "Thank you for confirming your presence. We're so happy you'll be celebrating with us on this special day.",
    "rsvp.successFooter": "See you on 08/15/2026!",

    // Accommodation
    "acc.title": "Accommodation",
    "acc.subtitle": "Comfortable options near the ceremony venue",
    "acc.viewMap": "View on Google Maps",
    "acc.perNight": "/night",
    "acc.mapTitle": "Location",
    "acc.transportTitle": "Transportation Tips",
    "acc.carTitle": "By Car",
    "acc.carBody":
      "The venue offers free parking. We recommend using GPS with the destination set to Our Lady of Grace Church address.",
    "acc.busTitle": "By Bus",
    "acc.busBody":
      "Bus lines 452 and 785 stop 200 m from the venue. The nearest subway station is Paulista (Blue Line).",
    "acc.airportTitle": "From the Airport",
    "acc.airportBody":
      "From Guarulhos airport it takes approximately 45 minutes by car. A group shuttle is being organized for out-of-town guests.",
    "acc.shuttleTitle": "Shuttle",
    "acc.shuttleBody":
      "For guests staying at the recommended hotels, shuttle service is available between the hotel and the ceremony venue. Check the reception for schedules.",
    "acc.questions": "Questions about accommodation?",
    "acc.questionsBody":
      "Contact us for help with reservations and special arrangements.",

    // Language toggle
    "lang.en": "EN",
    "lang.pt": "PT",
  },

  "pt-BR": {
    // Common
    "nav.home": "Início",
    "nav.rsvp": "Confirmar Presença",
    "nav.accommodation": "Hospedagem",
    "nav.menu": "Abrir menu",
    "nav.close": "Fechar menu",
    "footer.made": "Feito com",
    "footer.for": "para um dia inesquecível",

    // Home – Hero
    "hero.pretitle": "Estamos nos casando!",
    "hero.subtitle": "Duas almas, uma linda jornada juntos",
    "hero.ctaPrimary": "Confirmar Presença",
    "hero.ctaSecondary": "Ver Hospedagem",

    // Home – Story
    "story.title": "Nossa História",
    "story.subtitle": "Um amor escrito pelo destino",
    "story.p1":
      "Nos conhecemos em um dia qualquer de outono, sem saber que aquele encontro mudaria nossas vidas para sempre. Entre sorrisos e olhares, descobrimos que o amor estava esperando exatamente aquele momento.",
    "story.p2":
      "Ao longo dos anos, construímos juntos momentos inesquecíveis — viagens, sonhos, desafios superados e muitas risadas. Cada dia ao lado do outro nos mostrou que o verdadeiro amor se fortalece com o tempo.",
    "story.quote":
      '"Agora queremos celebrar esse amor com as pessoas que mais importam."',

    // Home – Schedule
    "schedule.title": "Cerimônia & Recepção",
    "schedule.subtitle": "Sábado, 15 de Agosto de 2026",
    "schedule.ceremonyTitle": "Cerimônia",
    "schedule.ceremonyChurch": "Igreja Nossa Senhora das Graças",
    "schedule.ceremonyTime": "16:00",
    "schedule.receptionTitle": "Recepção",
    "schedule.receptionPlace": "Espaço Jardim Imperial",
    "schedule.receptionTime": "18:00",
    "countdown.days": "Dias",
    "countdown.hours": "Horas",
    "countdown.min": "Min",
    "countdown.sec": "Seg",

    // Home – Gallery
    "gallery.title": "Momentos Especiais",
    "gallery.subtitle": "Fragmentos do nosso amor",
    "gallery.img1": "Casal caminhando ao pôr do sol",
    "gallery.img2": "Decoração de casamento com flores",
    "gallery.img3": "Buquê de noiva",
    "gallery.img4": "Alianças de casamento",

    // Home – Final CTA
    "cta.title": "Celebre Conosco",
    "cta.body":
      "Sua presença é o presente mais importante para nós. Confirme seu comparecimento e nos ajude a tornar este dia ainda mais especial.",
    "cta.button": "Confirmar Presença",

    // RSVP
    "rsvp.title": "Confirme sua Presença",
    "rsvp.subtitle": "Por favor, responda até 15 de Julho de 2026",
    "rsvp.nameLabel": "Nome Completo",
    "rsvp.namePlaceholder": "Seu nome completo",
    "rsvp.nameError": "O nome deve ter pelo menos 2 caracteres",
    "rsvp.emailLabel": "E-mail",
    "rsvp.emailPlaceholder": "seu@email.com",
    "rsvp.emailError": "E-mail inválido",
    "rsvp.attendanceLabel": "Você irá comparecer?",
    "rsvp.attendanceYes": "Sim, vou!",
    "rsvp.attendanceNo": "Não poderei",
    "rsvp.attendanceError": "Selecione a presença",
    "rsvp.guestsLabel": "Número de Convidados",
    "rsvp.guestsErrorMin": "Selecione pelo menos 1 convidado",
    "rsvp.guestsErrorMax": "Máximo de 10 convidados",
    "rsvp.guestsErrorInt": "Informe um número inteiro",
    "rsvp.notesLabel": "Observações",
    "rsvp.notesHint": "(alergias, restrições, etc.)",
    "rsvp.notesPlaceholder": "Alguma informação importante...",
    "rsvp.notesError": "Máximo de 500 caracteres",
    "rsvp.submit": "Confirmar Presença",
    "rsvp.submitting": "Enviando...",
    "rsvp.errorToast": "Erro ao salvar. Tente novamente.",
    "rsvp.successTitle": "Presença Confirmada!",
    "rsvp.successBody":
      "Obrigada por confirmar sua presença. Estamos muito felizes por você celebrar conosco este dia tão especial.",
    "rsvp.successFooter": "Nos vemos em 15/08/2026!",

    // Accommodation
    "acc.title": "Hospedagem",
    "acc.subtitle": "Opções confortáveis próximas ao local da cerimônia",
    "acc.viewMap": "Ver no Google Maps",
    "acc.perNight": "/noite",
    "acc.mapTitle": "Localização",
    "acc.transportTitle": "Dicas de Transporte",
    "acc.carTitle": "De Carro",
    "acc.carBody":
      "O local possui estacionamento gratuito. Recomendamos usar GPS com o endereço da Igreja Nossa Senhora das Graças.",
    "acc.busTitle": "Ônibus",
    "acc.busBody":
      "As linhas 452 e 785 param a 200m do local. O Metrô mais próximo é a Estação Paulista (Linha Azul).",
    "acc.airportTitle": "Do Aeroporto",
    "acc.airportBody":
      "De Guarulhos ao local são aproximadamente 45 min de carro. Um traslado coletivo está sendo organizado para convidados de fora.",
    "acc.shuttleTitle": "Traslado",
    "acc.shuttleBody":
      "Para quem ficar nos hotéis indicados, há transporte disponível entre o hotel e o local da cerimônia. Confira os horários na recepção.",
    "acc.questions": "Dúvidas sobre hospedagem?",
    "acc.questionsBody":
      "Entre em contato conosco para ajuda com reservas e arranjos especiais.",

    // Language toggle
    "lang.en": "EN",
    "lang.pt": "PT",
  },
} as const

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------
interface I18nContextValue {
  locale: Locale
  t: (key: keyof Translations) => string
  setLocale: (locale: Locale) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error("useI18n must be used inside <I18nProvider>")
  }
  return ctx
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const stored = localStorage.getItem("wedding-locale")
      if (stored === "en" || stored === "pt-BR") return stored
    } catch {
      // ignore
    }
    // Default to pt-BR
    return "pt-BR"
  })

  const t = useCallback(
    (key: keyof Translations): string => {
      return translations[locale][key] ?? translations.en[key] ?? key
    },
    [locale]
  )

  const setLocale = useCallback(
    (value: Locale) => {
      setLocaleState(value)
      try {
        localStorage.setItem("wedding-locale", value)
      } catch {
        // ignore
      }
    },
    []
  )

  const value = useMemo(
    () => ({ locale, t, setLocale }),
    [locale, t, setLocale]
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
