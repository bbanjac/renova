export type FaqItem = { q: string; a: string };

export type SplitHeading = [string, string];

export type Service = {
  slug: string;
  num: string;
  name: string;
  short: string;
  tag: string;
  img: string;
  alt: string;
  objectPosition: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  listHeading: SplitHeading;
  list: string[];
  colors?: { lead: string };
  steps?: { heading: SplitHeading; items: { h: string; p: string }[] };
  faqTitle: string;
  faq: FaqItem[];
  related: [string, string, string];
  maklerHinweis?: true;
};

const PREIS_ANTWORT =
  "Der Preis richtet sich nach Fläche, Intervall und Leistungsumfang. Nach der kostenlosen Besichtigung erhalten Sie ein schriftliches Angebot.";

export const SERVICES: Service[] = [
  {
    slug: "bueroreinigung",
    num: "01",
    name: "Büroreinigung",
    short: "Täglich oder wöchentlich – für Büros, Praxen und Gewerbe.",
    tag: "Büro & Gewerbe",
    img: "/assets/img/buero.jpg",
    alt: "Großraumbüro mit Arbeitsplätzen und Pflanzen vor der Fensterfront",
    objectPosition: "50% 70%",
    title: "Büroreinigung Wien | RENOVA Objektservice",
    description:
      "Büroreinigung in Wien und Niederösterreich: täglich oder wöchentlich, mit eigenem Personal und festem Reinigungsplan. Jetzt kostenlos anfragen.",
    h1: "Büroreinigung in Wien",
    lead: "Saubere Arbeitsplätze, jeden Tag gleich zuverlässig. Wir reinigen Büros, Praxen und Gewerbeflächen in Wien und Niederösterreich – nach einem festen Plan, der zu Ihren Abläufen passt.",
    listHeading: ["Was wir ", "übernehmen"],
    list: [
      "Arbeitsplätze und Schreibtische",
      "Böden – saugen und wischen",
      "Küchen und Teeküchen",
      "Sanitärbereiche",
      "Papierkörbe und Mistkübel leeren",
      "Glasflächen und Eingangsbereiche",
    ],
    faqTitle: "Häufige Fragen zur Büroreinigung",
    faq: [
      {
        q: "Wie oft sollte ein Büro gereinigt werden?",
        a: "Das hängt von Größe und Nutzung ab. Üblich sind tägliche oder wöchentliche Intervalle – den passenden Plan legen wir bei der Besichtigung gemeinsam fest.",
      },
      { q: "Was kostet die Büroreinigung?", a: PREIS_ANTWORT },
      {
        q: "Wer ist meine Ansprechperson?",
        a: "Sie haben eine feste Ansprechpartnerin, die den Einsatz koordiniert und bei Fragen direkt für Sie erreichbar ist.",
      },
    ],
    related: ["unterhaltsreinigung", "grundreinigung", "hausbetreuung"],
  },
  {
    slug: "unterhaltsreinigung",
    num: "02",
    name: "Unterhaltsreinigung",
    short: "Laufende Reinigung nach festem Plan, mit festem Team.",
    tag: "Laufend",
    img: "/assets/img/unterhaltsreinigung.jpg",
    alt: "Reinigungskraft in roter Arbeitskleidung beim Wischen der Küche",
    objectPosition: "50% 55%",
    title: "Unterhaltsreinigung Wien | RENOVA Objektservice",
    description:
      "Unterhaltsreinigung in Wien und NÖ: laufende Reinigung nach festem Plan für Büros, Wohnhausanlagen und Gewerbe – mit eigenem Personal.",
    h1: "Unterhaltsreinigung in Wien",
    lead: "Laufende Sauberkeit ohne Aufwand für Sie. Wir übernehmen die regelmäßige Reinigung Ihres Objekts – mit festem Team, festem Plan und einer Ansprechpartnerin, die Ihr Objekt kennt.",
    listHeading: ["Was wir ", "übernehmen"],
    list: [
      "Individueller Reinigungsplan",
      "Tägliche, wöchentliche oder monatliche Intervalle",
      "Büro- und Gewerbeflächen",
      "Stiegenhäuser und Allgemeinflächen",
      "Sanitär- und Küchenbereiche",
      "Böden, Oberflächen und Eingangsbereiche",
    ],
    faqTitle: "Häufige Fragen zur Unterhaltsreinigung",
    faq: [
      {
        q: "Was ist der Unterschied zwischen Unterhalts- und Grundreinigung?",
        a: "Die Unterhaltsreinigung findet regelmäßig nach Plan statt und hält Ihr Objekt laufend sauber. Die Grundreinigung ist eine einmalige, besonders gründliche Reinigung – etwa nach einem Umbau oder vor einer Übergabe.",
      },
      { q: "Kommt immer dasselbe Team?", a: "Ja. Wir setzen ein festes Team ein, das Ihr Objekt kennt." },
      {
        q: "Kann der Reinigungsplan angepasst werden?",
        a: "Ja. Ändern sich Ihre Anforderungen, passen wir Intervall und Leistungsumfang gemeinsam an.",
      },
    ],
    related: ["bueroreinigung", "hausbetreuung", "grundreinigung"],
  },
  {
    slug: "grundreinigung",
    num: "03",
    name: "Grundreinigung",
    short: "Einmalig und gründlich – nach Umbau, Auszug oder Mieterwechsel.",
    tag: "Einmalig",
    img: "/assets/img/grundreinigung.jpg",
    alt: "Hände in Schutzhandschuhen reinigen eine Wand mit Schwamm und Sprühflasche",
    objectPosition: "50% 40%",
    title: "Grundreinigung Wien | RENOVA Objektservice",
    description:
      "Grundreinigung in Wien und NÖ: gründliche Reinigung nach Umbau, Auszug oder Mieterwechsel – für Büros, Wohnungen und Gewerbeflächen.",
    h1: "Grundreinigung in Wien",
    lead: "Einmal von Grund auf sauber. Ob nach einem Umbau, vor einer Übergabe oder nach einem Mieterwechsel – wir reinigen Ihr Objekt gründlich, bis in jede Ecke.",
    listHeading: ["Was wir ", "übernehmen"],
    list: [
      "Maschinelle Bodenreinigung",
      "Fenster und Glasflächen",
      "Küchen und Sanitärbereiche",
      "Türen, Rahmen und Heizkörper",
      "Reinigung nach Umbau oder Renovierung",
      "Besenreine oder bezugsfertige Übergabe",
    ],
    faqTitle: "Häufige Fragen zur Grundreinigung",
    faq: [
      {
        q: "Wann ist eine Grundreinigung sinnvoll?",
        a: "Vor allem nach Umbauarbeiten, bei einem Mieterwechsel, vor einer Übergabe oder wenn ein Objekt längere Zeit nicht gereinigt wurde.",
      },
      {
        q: "Wie lange dauert eine Grundreinigung?",
        a: "Das hängt von Größe und Zustand des Objekts ab. Nach der Besichtigung nennen wir Ihnen einen konkreten Termin und Zeitrahmen.",
      },
      { q: "Was kostet die Grundreinigung?", a: PREIS_ANTWORT },
    ],
    related: ["endreinigung", "unterhaltsreinigung", "entruempelung"],
  },
  {
    slug: "hausbetreuung",
    num: "04",
    name: "Hausbetreuung & Stiegenhausreinigung",
    short: "Für Hausverwaltungen: Stiegenhaus, Außenanlagen, Winterdienst.",
    tag: "Hausverwaltungen",
    img: "/assets/img/wohnhaus.jpg",
    alt: "Fassade einer Wohnhausanlage",
    objectPosition: "50% 40%",
    title: "Hausbetreuung & Stiegenhausreinigung Wien | RENOVA",
    description:
      "Hausbetreuung in Wien und NÖ für Hausverwaltungen: Stiegenhausreinigung, Außenanlagen, Winterdienst und Sanierung nach Mieterwechsel.",
    h1: "Hausbetreuung und Stiegen­haus­reinigung in Wien",
    lead: "Für Hausverwaltungen sowie Eigentümerinnen und Eigentümer: Wir betreuen Wohnhausanlagen laufend und zuverlässig – mit einer festen Ansprechpartnerin für alle Ihre Objekte.",
    listHeading: ["Was wir ", "übernehmen"],
    list: [
      "Stiegenhausreinigung",
      "Allgemeinflächen und Eingangsbereiche",
      "Außenanlagen",
      "Winterdienst",
      "Sanierung nach Mieterwechsel",
      "Räumung und Entrümpelung",
    ],
    faqTitle: "Häufige Fragen zur Hausbetreuung",
    faq: [
      {
        q: "Betreuen Sie mehrere Objekte einer Hausverwaltung?",
        a: "Ja. Sie haben eine feste Ansprechpartnerin, die alle Ihre Objekte koordiniert.",
      },
      {
        q: "Übernehmen Sie auch den Winterdienst?",
        a: "Ja, der Winterdienst kann Teil der laufenden Hausbetreuung sein.",
      },
      {
        q: "Was passiert bei einem Mieterwechsel?",
        a: "Wir räumen, sanieren und reinigen die Wohnung, sodass sie rasch wieder vermietet werden kann.",
      },
    ],
    related: ["unterhaltsreinigung", "endreinigung", "entruempelung"],
    maklerHinweis: true,
  },
  {
    slug: "hotelreinigung",
    num: "05",
    name: "Hotelreinigung",
    short: "Zimmer, Lobby und Sanitärbereiche – im laufenden Betrieb.",
    tag: "4-Farben-System",
    img: "/assets/img/hotel-tuer.jpg",
    alt: "Hotelzimmertür mit „Do not disturb“-Schild",
    objectPosition: "50% 65%",
    title: "Hotelreinigung Wien | RENOVA Objektservice",
    description:
      "Hotelreinigung in Wien: Zimmer, Lobby und Sanitärbereiche im laufenden Betrieb – mit 4-Farben-System und eigenem Personal. Jetzt anfragen.",
    h1: "Hotelreinigung in Wien",
    lead: "Sauberkeit, auf die sich Ihre Gäste verlassen. Wir reinigen Hotels im laufenden Betrieb – abgestimmt auf Ihre Abläufe und mit einem Hygienesystem, das Keimverschleppung vermeidet.",
    listHeading: ["Was wir ", "übernehmen"],
    list: [
      "Zimmer und Bäder",
      "Lobby, Gänge und Stiegen",
      "Frühstücks- und Seminarräume",
      "Sanitärbereiche",
      "Glasflächen und Eingänge",
      "Grundreinigung nach Bedarf",
    ],
    colors: {
      lead: "Tücher und Utensilien sind nach Bereichen farblich getrennt. So wird nichts von einem Bereich in einen anderen getragen.",
    },
    faqTitle: "Häufige Fragen zur Hotelreinigung",
    faq: [
      {
        q: "Was ist das 4-Farben-System?",
        a: "Tücher und Utensilien sind nach Bereichen farblich getrennt: Rot für WC und Urinale, Gelb für Waschbecken, Fliesen und Armaturen, Blau für Zimmer und Oberflächen, Grün für Küche und Gastronomie.",
      },
      {
        q: "Reinigen Sie während des laufenden Betriebs?",
        a: "Ja. Wir stimmen die Reinigung auf Ihre Abläufe ab, damit Ihre Gäste möglichst wenig davon merken.",
      },
      { q: "Was kostet die Hotelreinigung?", a: PREIS_ANTWORT },
    ],
    related: ["gastroreinigung", "unterhaltsreinigung", "grundreinigung"],
  },
  {
    slug: "gastroreinigung",
    num: "06",
    name: "Gastroreinigung",
    short: "Küche, Gastraum und Lager – abgestimmt auf Ihre Öffnungszeiten.",
    tag: "Küche & Lokal",
    img: "/assets/img/gastro.jpg",
    alt: "Tische im Gastraum werden gereinigt",
    objectPosition: "55% 50%",
    title: "Gastroreinigung Wien | RENOVA Objektservice",
    description:
      "Gastroreinigung in Wien und NÖ: Küche, Gastraum, Lager und Sanitärbereiche – abgestimmt auf Ihre Öffnungszeiten, mit 4-Farben-System.",
    h1: "Gastroreinigung in Wien",
    lead: "Saubere Küche, gepflegter Gastraum. Wir reinigen Restaurants, Cafés und Lokale in Wien und Niederösterreich – abgestimmt auf Ihre Öffnungszeiten.",
    listHeading: ["Was wir ", "übernehmen"],
    list: [
      "Küche und Arbeitsflächen",
      "Gastraum und Bar",
      "Lagerräume",
      "Sanitärbereiche",
      "Böden und Fliesen",
      "Grundreinigung nach Bedarf",
    ],
    colors: {
      lead: "Getrennte Tücher und Utensilien je Bereich – damit nichts von den Sanitärräumen in die Küche gelangt.",
    },
    faqTitle: "Häufige Fragen zur Gastroreinigung",
    faq: [
      {
        q: "Wann reinigen Sie?",
        a: "Zu Zeiten, die zu Ihrem Betrieb passen – das legen wir bei der Besichtigung gemeinsam fest.",
      },
      {
        q: "Wie vermeiden Sie Keimverschleppung?",
        a: "Mit dem 4-Farben-System: Tücher und Utensilien werden je Bereich getrennt eingesetzt.",
      },
      { q: "Was kostet die Gastroreinigung?", a: PREIS_ANTWORT },
    ],
    related: ["hotelreinigung", "grundreinigung", "unterhaltsreinigung"],
  },
  {
    slug: "endreinigung",
    num: "07",
    name: "Endreinigung & Sanierung",
    short: "Ausmalen, ausbessern, bezugsfertig übergeben.",
    tag: "Wohnungen",
    img: "/assets/img/sanierung-wohnung.jpg",
    alt: "Leere Wohnung nach der Sanierung, Nass-Trockensauger am Boden",
    objectPosition: "45% 60%",
    title: "Endreinigung & Wohnungssanierung Wien | RENOVA",
    description:
      "Endreinigung und Sanierung von Wohnungen in Wien und NÖ: räumen, ausmalen, ausbessern und bezugsfertig übergeben – alles aus einer Hand.",
    h1: "Endreinigung und Wohnungs­sanierung in Wien",
    lead: "Ob Auszug, Neuvermietung oder Verkauf: Wir räumen, sanieren und reinigen Ihre Wohnung – mit einem Team und einem Zeitplan. Sie haben eine Ansprechpartnerin statt mehrerer Firmen.",
    listHeading: ["Was ", "dazugehört"],
    list: ["Grundreinigung", "Fensterreinigung", "Küche und Bad", "Malerarbeiten", "Ausbesserungen", "Räumung"],
    steps: {
      heading: ["So läuft ", "es ab"],
      items: [
        { h: "Besichtigung", p: "Kostenlos vor Ort – Umfang und Termin klären." },
        { h: "Räumung", p: "Falls nötig, inklusive Entsorgung." },
        { h: "Sanierung", p: "Ausbesserungen und Malerarbeiten." },
        { h: "Endreinigung", p: "Gründlich und bezugsfertig übergeben." },
      ],
    },
    faqTitle: "Häufige Fragen zur Endreinigung",
    faq: [
      {
        q: "Übernehmen Sie auch die Malerarbeiten?",
        a: "Ja. Ausmalen und Ausbesserungen gehören zu unserem Leistungsumfang.",
      },
      {
        q: "Erhalte ich ein Angebot für alle Arbeiten?",
        a: "Ja. Sie erhalten ein schriftliches Angebot für alle Arbeiten – ohne versteckte Kosten.",
      },
      {
        q: "Für wen ist diese Leistung gedacht?",
        a: "Für Hausverwaltungen, Vermieterinnen und Vermieter sowie Eigentümerinnen und Eigentümer.",
      },
    ],
    related: ["grundreinigung", "entruempelung", "hausbetreuung"],
    maklerHinweis: true,
  },
  {
    slug: "entruempelung",
    num: "08",
    name: "Entrümpelung & Entsorgung",
    short: "Räumung, fachgerechte Entsorgung, besenreine Übergabe.",
    tag: "Besenrein",
    img: "/assets/img/entruempelung.jpg",
    alt: "Mulde mit Kartons bei einer Entrümpelung",
    objectPosition: "35% 55%",
    title: "Entrümpelung & Entsorgung Wien | RENOVA Objektservice",
    description:
      "Entrümpelung in Wien und NÖ: Wohnungen, Keller und Verlassenschaften – diskret geräumt, fachgerecht entsorgt und besenrein übergeben.",
    h1: "Entrümpelung und Entsorgung in Wien",
    lead: "Wir räumen – Sie bekommen den Schlüssel zurück. Wohnungen, Keller und Verlassenschaften in Wien und Niederösterreich: respektvoll geräumt, fachgerecht entsorgt und besenrein übergeben.",
    listHeading: ["Was wir ", "räumen"],
    list: [
      "Wohnungen – komplett oder teilweise",
      "Verlassenschaften",
      "Keller und Dachböden",
      "Höfe und Allgemeinflächen",
      "Fachgerechte Entsorgung",
      "Abtransport",
    ],
    steps: {
      heading: ["In vier Schritten ", "zur leeren Wohnung"],
      items: [
        { h: "Kostenlose Besichtigung", p: "Wir sehen uns Umfang und Zugang vor Ort an." },
        { h: "Schriftliches Angebot", p: "Mit klarem Preis, vor Beginn der Arbeiten." },
        { h: "Räumung", p: "Am vereinbarten Termin, mit eigenem Team." },
        { h: "Besenreine Übergabe", p: "Auf Wunsch mit anschließender Endreinigung." },
      ],
    },
    faqTitle: "Häufige Fragen zur Entrümpelung",
    faq: [
      {
        q: "Was passiert mit den entrümpelten Gegenständen?",
        a: "Wir entsorgen alles fachgerecht und übernehmen den Abtransport.",
      },
      {
        q: "Räumen Sie auch Verlassenschaften?",
        a: "Ja – mit Ruhe und Respekt, in Abstimmung mit den Angehörigen.",
      },
      {
        q: "Was kostet die Entrümpelung?",
        a: "Der Preis richtet sich nach Umfang, Zugang und Entsorgungsaufwand. Nach der kostenlosen Besichtigung erhalten Sie ein schriftliches Angebot.",
      },
    ],
    related: ["endreinigung", "grundreinigung", "hausbetreuung"],
    maklerHinweis: true,
  },
];

export function getService(slug: string): Service {
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unbekannte Leistung: ${slug}`);
  return s;
}

export const LEISTUNG_OPTIONEN = [...SERVICES.map((s) => s.name), "Sonstiges"];

export function kontaktHref(s: Service): string {
  return `/kontakt/?leistung=${encodeURIComponent(s.name)}`;
}
