export type PartnerArea = {
  id: string;
  name: string;
  href: string;
  img: string;
  alt: string;
  objectPosition: string;
  text: string;
  links: { label: string; href: string }[];
};

export const PARTNER_AREAS: PartnerArea[] = [
  {
    id: "hausverwaltungen",
    name: "Hausverwaltungen",
    href: "/hausbetreuung/",
    img: "/assets/img/muelltonnen.jpg",
    alt: "Mülltonnen im Hof einer Wohnhausanlage",
    objectPosition: "50% 60%",
    text: "Stiegenhaus, Außenanlagen und Winterdienst – mit einer festen Ansprechpartnerin für alle Ihre Objekte.",
    links: [{ label: "Hausbetreuung & Stiegenhausreinigung", href: "/hausbetreuung/" }],
  },
  {
    id: "makler",
    name: "Immobilienmakler",
    href: "/makler/",
    img: "/assets/img/entruempelung-raum.jpg",
    alt: "Möblierte Altbauwohnung vor der Räumung",
    objectPosition: "45% 55%",
    text: "Leer, sauber, frisch gestrichen – in 7 Tagen besichtigungsfertig.",
    links: [{ label: "Für Immobilienmakler", href: "/makler/" }],
  },
  {
    id: "unternehmen",
    name: "Unternehmen & Gewerbe",
    href: "/bueroreinigung/",
    img: "/assets/img/buero-gross.jpg",
    alt: "Büro mit Arbeitsplätzen und Bildschirmen",
    objectPosition: "50% 50%",
    text: "Täglich oder wöchentlich – für Büros, Praxen und Gewerbe.",
    links: [
      { label: "Büroreinigung", href: "/bueroreinigung/" },
      { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung/" },
    ],
  },
  {
    id: "hotellerie",
    name: "Hotellerie & Gastronomie",
    href: "/hotelreinigung/",
    img: "/assets/img/hotel-service.jpg",
    alt: "Zimmermädchen hängt ein „Do not disturb“-Schild an die Zimmertür",
    objectPosition: "45% 50%",
    text: "Zimmer, Lobby, Küche und Gastraum – im laufenden Betrieb, abgestimmt auf Ihre Öffnungszeiten.",
    links: [
      { label: "Hotelreinigung", href: "/hotelreinigung/" },
      { label: "Gastroreinigung", href: "/gastroreinigung/" },
    ],
  },
];

export const PARTNER_NAV = [
  { name: "Übersicht", href: "/partner/" },
  ...PARTNER_AREAS.map((a) => ({ name: a.name, href: a.href })),
];

export const PARTNER_PATHS = ["/partner", "/makler"];

export const OBJEKTARTEN = ["Wohnung", "Haus", "Sonstiges"];
export const MAKLER_LEISTUNGEN = ["Entrümpelung", "Reinigung", "Ausmalen", "Kleinreparaturen"];

export const QUELLE_MUSTER = /^[a-z0-9_-]{1,30}$/i;
