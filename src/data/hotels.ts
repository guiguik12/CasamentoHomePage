export interface Hotel {
  id: string
  name: string
  distance: string
  pricePerNight: string
  phone: string
  googleMapsUrl: string
  image: string
  description: string
}

export const hotels: Hotel[] = [
  {
    id: "1",
    name: "Grand Hotel Casarão",
    distance: "200m do local da cerimônia",
    pricePerNight: "R$ 450 - R$ 600",
    phone: "(11) 3456-7890",
    googleMapsUrl: "https://maps.google.com/?q=Grand+Hotel+Casarão",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    description:
      "Hotel boutique com arquitetura colonial, piscina aquecida e café da manhã incluso.",
  },
  {
    id: "2",
    name: "Pousada Vila Serena",
    distance: "800m do local da cerimônia",
    pricePerNight: "R$ 280 - R$ 380",
    phone: "(11) 2345-6789",
    googleMapsUrl: "https://maps.google.com/?q=Pousada+Vila+Serena",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop",
    description:
      "Aconchegante pousada rodeada por jardins, perfeito para quem busca tranquilidade.",
  },
  {
    id: "3",
    name: "Hotel Monte Azul",
    distance: "1.5km do local da cerimônia",
    pricePerNight: "R$ 350 - R$ 500",
    phone: "(11) 1234-5678",
    googleMapsUrl: "https://maps.google.com/?q=Hotel+Monte+Azul",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop",
    description:
      "Hotel moderno com vista para a montanha, spa completo e serviço de traslado disponível.",
  },
]
