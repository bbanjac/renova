import Link from "next/link";
import type { ReactNode } from "react";
import MaklerForm from "@/components/MaklerForm";
import { Arrow, Faq, JsonLd, OswHeading } from "@/components/ui";
import { PageReady } from "@/components/SiteEffects";
import type { FaqItem } from "@/lib/services";
import { breadcrumbLd, faqLd, localBusinessLd, pageMetadata } from "@/lib/seo";
import { ANSPRECHPARTNERIN, EMAIL, PARTNERPROGRAMM, PHONE_HREF, PHONE_LABEL, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Für Immobilienmakler: Objekt in 7 Tagen bereit | RENOVA",
  description:
    "Entrümpelung, Reinigung, Ausmalen und Kleinreparaturen aus einer Hand – Objekte in Wien & NÖ in 7 Tagen besichtigungsfertig. Für Immobilienmakler.",
  path: "/makler/",
});

const VORHER_NACHHER = null as { vorher: string; nachher: string; alt: string } | null;

const VORTEILE = [
  "Schnellerer Verkauf und bessere Exposé-Fotos",
  "Ein Ansprechpartner statt drei Firmen",
  "Fertig vor Ihrem Fototermin",
  "Schlüsselservice – Sie müssen nicht vor Ort sein",
  "Fixpreis nach Besichtigung innerhalb von 24 Stunden",
  "Abrechnung direkt mit dem Eigentümer",
];

const SCHRITTE = [
  { h: "Sie empfehlen uns", p: "Melden Sie uns das Objekt – über das Formular oder telefonisch." },
  { h: "Wir besichtigen", p: "Innerhalb von 24 Stunden." },
  {
    h: "Objekt besichtigungsfertig",
    p: PARTNERPROGRAMM ? "Sie erhalten Ihre Provision." : "Bereit für Ihren Fototermin.",
  },
];

function Ico({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

const LEISTUNGEN: { name: string; href?: string; icon: ReactNode }[] = [
  { name: "Entrümpelung", href: "/entruempelung/", icon: <Ico d="M3.5 9h17v11h-17z M2 4.5h20V9H2z M9.5 13h5" /> },
  {
    name: "Verlassenschaftsräumung",
    href: "/entruempelung/",
    icon: <Ico d="M3 11.5 12 4l9 7.5 M5.5 9.5V20h13V9.5 M10 20v-5.5h4V20" />,
  },
  {
    name: "Endreinigung",
    href: "/endreinigung/",
    icon: <Ico d="M12 3.5l1.7 4.8 4.8 1.7-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7z M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />,
  },
  {
    name: "Ausmalen",
    href: "/endreinigung/",
    icon: <Ico d="M3.5 4h13v5h-13z M16.5 6.5h3.5v6h-8v2.5 M10.5 15h3v6h-3z" />,
  },
  {
    name: "Kleinreparaturen",
    icon: <Ico d="M14.5 3.5a5 5 0 0 0-4.6 6.9L3.8 16.5a1.9 1.9 0 0 0 2.7 2.7l6.1-6.1a5 5 0 0 0 6.9-4.6l-3 3-2.7-.6-.6-2.7z" />,
  },
  {
    name: "Entsorgung",
    href: "/entruempelung/",
    icon: <Ico d="M4 6.5h16 M9 6.5V4h6v2.5 M6 6.5 7 20.5h10l1-14 M10 10.5v6.5 M14 10.5v6.5" />,
  },
];

const FAQ: FaqItem[] = [
  {
    q: "Wer bezahlt den Auftrag?",
    a: "Der Eigentümer – wir rechnen direkt mit ihm ab, zum Fixpreis nach der Besichtigung.",
  },
  { q: "Muss ich vor Ort sein?", a: "Nein. Mit unserem Schlüsselservice müssen Sie nicht vor Ort sein." },
  PARTNERPROGRAMM
    ? {
        q: "Wann erhalte ich die Provision?",
        a: "Nach Zahlungseingang – 10 % Partnerprovision vom Netto-Auftragswert. Bedingungen auf Anfrage.",
      }
    : { q: "Wie schnell besichtigen Sie das Objekt?", a: "Innerhalb von 24 Stunden nach Ihrer Meldung." },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Objektvorbereitung für Immobilienmakler",
  serviceType: "Entrümpelung, Reinigung, Ausmalen und Kleinreparaturen",
  provider: { "@id": `${SITE_URL}/#firma` },
  areaServed: ["Wien", "Niederösterreich"],
  audience: { "@type": "BusinessAudience", audienceType: "Immobilienmakler" },
  url: `${SITE_URL}/makler/`,
};

function VorherNachher() {
  const vn = VORHER_NACHHER;
  return (
    <div className={vn ? "pframe vn" : "pframe vn ph"}>
      <div className="vn-h">
        {vn && <img src={vn.vorher} alt={`${vn.alt} – vorher`} width={600} height={800} />}
        <span className="osw">Vorher</span>
      </div>
      <div className="vn-h">
        {vn && <img src={vn.nachher} alt={`${vn.alt} – nachher`} width={600} height={800} />}
        <span className="osw">Nachher</span>
      </div>
      <div className="ctr">
        <b>7</b>
        <small>Tage</small>
      </div>
      {!vn && <span className="tag osw">Fotos folgen</span>}
    </div>
  );
}

export default function MaklerPage() {
  return (
    <>
      <JsonLd data={localBusinessLd} />
      <JsonLd data={serviceLd} />
      <JsonLd data={breadcrumbLd("Immobilienmakler", "/makler/", { name: "Für Partner", path: "/partner/" })} />
      <JsonLd data={faqLd(FAQ)} />
      <main id="inhalt">
        <section className="phero">
          <div className="grid-lines"></div>
          <div className="in wrap">
            <div>
              <nav className="crumbs osw" aria-label="Brotkrumen">
                <Link href="/">Startseite</Link>
                <span aria-hidden="true">/</span>
                <Link href="/partner/">Für Partner</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Immobilienmakler</span>
              </nav>
              <span className="kicker osw">Für Immobilienmakler · Wien &amp; Niederösterreich</span>
              <h1 className="h1-long">
                Leer, sauber, frisch gestrichen – in 7&nbsp;Tagen besichtigungs&shy;fertig.
              </h1>
              <p className="lead">Entrümpelung · Reinigung · Ausmalen · Kleinreparaturen – alles aus einer Hand.</p>
              <div className="btns">
                <a className="pill blk" href="#objekt-melden">
                  Objekt melden
                  <i>
                    <Arrow />
                  </i>
                </a>
                <a className="pill gry" href={PHONE_HREF}>
                  {PHONE_LABEL}
                </a>
              </div>
            </div>
            <VorherNachher />
          </div>
        </section>

        <section className="dsec wrap" data-dark="" aria-labelledby="vorteile-h">
          <div className="grid-lines"></div>
          <div className="sec-hd">
            <OswHeading id="vorteile-h" text={["Ihre ", "Vorteile"]} />
          </div>
          <ul className="list2 rv">
            {VORTEILE.map((v, i) => (
              <li key={v}>
                <span>{"0" + (i + 1)}</span>
                {v}
              </li>
            ))}
          </ul>
          <div className="sec-hd" style={{ marginTop: "14vh" }}>
            <OswHeading id="ablauf-h" text={["So ", "funktioniert’s"]} />
          </div>
          <div className="steps4 three">
            {SCHRITTE.map((st, i) => (
              <div className="rv" key={st.h}>
                <b>{"0" + (i + 1)}</b>
                <h3>{st.h}</h3>
                <p>{st.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="adv wrap" aria-labelledby="leist-h">
          <div className="hd-row">
            <h2 className="big-h" id="leist-h">
              Alles aus einer Hand
            </h2>
            <span className="osw lbl">Leistungen</span>
          </div>
          <ul className="ltiles">
            {LEISTUNGEN.map((l) => (
              <li className="rv" key={l.name}>
                {l.href ? (
                  <Link href={l.href}>
                    {l.icon}
                    <strong>{l.name}</strong>
                    <span className="osw">Zur Leistung →</span>
                  </Link>
                ) : (
                  <div>
                    {l.icon}
                    <strong>{l.name}</strong>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="disk wrap" aria-labelledby="disk-h">
          <div className="two">
            <h2 id="disk-h">Diskret bei Verlassenschaften</h2>
            <div>
              <p className="big">Persönliche Dokumente, Fotos und Wertsachen werden gesichert und übergeben.</p>
              <p>Fachgerechte Entsorgung mit Nachweis.</p>
            </div>
          </div>
        </section>

        {PARTNERPROGRAMM && (
          <section className="ctab pp rv" aria-labelledby="pp-h">
            <div>
              <span className="osw" style={{ fontSize: 11, opacity: 0.85 }}>
                Für Immobilienmakler
              </span>
              <h2 id="pp-h">Partnerprogramm</h2>
              <ul>
                <li>10 % Partnerprovision vom Netto-Auftragswert – ausgezahlt nach Zahlungseingang.</li>
                <li>
                  Dankeschön-Gutschein: Ihr Kunde erhält in Ihrem Namen einen 30-€-Gutschein als Dank für sein
                  Vertrauen – überreicht bei der Schlüsselübergabe, zusammen mit den Vorher/Nachher-Fotos.
                </li>
                <li>Vorher/Nachher-Fotos für Ihr Exposé inklusive.</li>
              </ul>
              <p className="small">
                Partnerprovision: 10 % vom Netto-Auftragswert, Auszahlung nach Zahlungseingang. Der Gutschein ist kein
                Rabatt auf unsere Leistungen. Bedingungen auf Anfrage.
              </p>
            </div>
            <div className="cta-row">
              <a className="pill wht" href="#objekt-melden">
                Objekt melden
                <i>
                  <Arrow />
                </i>
              </a>
            </div>
          </section>
        )}

        <section className="wrap" id="objekt-melden" style={{ position: "relative" }}>
          <div className="kgrid">
            <div className="kinfo">
              <div>
                <span className="osw">So geht’s</span>
                <strong>Sie melden das Objekt – wir besichtigen innerhalb von 24 Stunden.</strong>
              </div>
              <a href={PHONE_HREF}>
                <span className="osw">Lieber telefonieren?</span>
                <strong>{PHONE_LABEL}</strong>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <span className="osw">E-Mail</span>
                <strong>{EMAIL}</strong>
              </a>
            </div>
            <MaklerForm />
          </div>
        </section>

        <Faq title="Häufige Fragen von Maklern" items={FAQ} />

        <section className="ctab ap rv" aria-labelledby="ap-h">
          <div>
            <span className="osw" style={{ fontSize: 11, opacity: 0.85 }}>
              Ihre Ansprechpartnerin
            </span>
            <h2 id="ap-h">{ANSPRECHPARTNERIN.name}</h2>
            <p className="rolle">{ANSPRECHPARTNERIN.rolle}</p>
          </div>
          <div className="cta-row">
            <a className="pill wht" href={ANSPRECHPARTNERIN.telHref}>
              {ANSPRECHPARTNERIN.telLabel}
              <i>
                <Arrow />
              </i>
            </a>
            <a className="tel" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </section>
      </main>
      <PageReady />
    </>
  );
}
