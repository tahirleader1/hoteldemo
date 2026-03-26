export type HotelRoom = {
  slug: string;
  name: string;
  image: string;
  description: string;
  longDescription: string;
  beds: string;
  size: string;
  occupancy: string;
  priceFromUsd: number;
  amenities: string[];
};

export const hotelRooms: HotelRoom[] = [
  {
    slug: 'chambre-deluxe',
    name: 'Chambre Deluxe',
    image: '/room-deluxe.jpg',
    description: 'Chambre climatisee avec espace confortable et finitions soignees.',
    longDescription:
      "Une chambre ideale pour un sejour detente, avec literie de qualite, espace de travail et acces internet stable.",
    beds: '1 lit king size',
    size: '52 m2 / 560 ft2',
    occupancy: '2 adultes',
    priceFromUsd: 349,
    amenities: ['Chambre climatisee', 'Internet satellite', 'TV', 'Salle de bain privee'],
  },
  {
    slug: 'suite-familiale',
    name: 'Suite Familiale',
    image: '/room-penthouse.jpg',
    description: 'Suite spacieuse adaptee aux familles et longs sejours.',
    longDescription:
      'Cette suite offre plus de volume, un coin salon et des prestations pratiques pour un sejour en toute serenite.',
    beds: '1 lit king size + salon',
    size: '110 m2 / 1184 ft2',
    occupancy: '3 adultes',
    priceFromUsd: 799,
    amenities: ['Chambres climatisees', 'Restaurant & Bar', 'Service 24h/24', 'Parking securise'],
  },
  {
    slug: 'chambre-classique',
    name: 'Chambre Classique',
    image: '/room-classic.jpg',
    description: 'Solution pratique et elegante pour un court ou moyen sejour.',
    longDescription:
      "Une chambre simple et bien equipee pour profiter d'un excellent rapport confort-prix au Mont Himalaya Hotel.",
    beds: '1 lit queen size',
    size: '34 m2 / 366 ft2',
    occupancy: '2 adultes',
    priceFromUsd: 239,
    amenities: ['Securite 24h/24', 'Internet satellite', 'Groupe electrogene', 'Parking securise'],
  },
];

export const hotelRoomBySlug = (slug: string) =>
  hotelRooms.find((room) => room.slug === slug);
