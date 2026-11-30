import { PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { EMAIL, PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { PageReady } from "@/components/SiteEffects";

export const metadata = pageMetadata({
  title: "Impressum | RENOVA Objektservice",
  description: "Impressum und Offenlegung von RENOVA Objektservice gemäß § 5 ECG, § 14 UGB und § 24 Mediengesetz.",
  path: "/impressum/",
});

export default function ImpressumPage() {
  return (
    <>
      <main id="inhalt">
        <PageHero
          crumb="Impressum"
          kicker="Rechtliches"
          title="Impressum"
          lead="Angaben gemäß § 5 E-Commerce-Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB) und § 24 Mediengesetz."
        />
        <section className="legal wrap">
          <div className="in">
            <h2>Medieninhaber, Herausgeber und Diensteanbieter</h2>
            <p>
              SATOR Draschestraße 76 GmbH
              <br />
              Kärntner Straße 21-23/2/10
              <br />
              1010&nbsp;Wien
              <br />
              Österreich
            </p>
            <p>RENOVA ist eine Marke der SATOR Draschestraße 76 GmbH.</p>

            <h2>Kontakt</h2>
            <p>
              Telefon: <a href={PHONE_HREF}>{PHONE_LABEL}</a>
              <br />
              E-Mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              Web: <a href="https://www.renova-objektservice.at">www.renova-objektservice.at</a>
            </p>

            <h2>Unternehmensdaten</h2>
            <ul>
              <li>Rechtsform: Gesellschaft mit beschränkter Haftung (GmbH)</li>
              <li>Sitz: Wien</li>
              <li>Firmenbuchnummer: FN 385052 d</li>
              <li>Firmenbuchgericht: Handelsgericht Wien</li>
              <li>Geschäftsführung: Dragica Markovic</li>
            </ul>

            <h2>Gewerberecht</h2>
            <ul>
              <li>
                Gewerbeberechtigungen (freie Gewerbe):
                <br />
                Hausbetreuung, bestehend in der Durchführung einfacher Reinigungstätigkeiten einschließlich
                objektbezogener einfacher Wartungstätigkeiten
                <br />
                Vermietung von beweglichen Sachen ausgenommen Waffen, Medizinprodukte und Luftfahrzeuge (GISA-Zahl
                34758496)
              </li>
              <li>Gewerbebehörde: Magistrat der Stadt Wien, Magistratisches Bezirksamt für den 1./8. Bezirk</li>
              <li>Kammerzugehörigkeit: Mitglied der Wirtschaftskammer Wien</li>
              <li>
                Anwendbare Rechtsvorschriften: Gewerbeordnung 1994, abrufbar unter{" "}
                <a href="https://www.ris.bka.gv.at" rel="noopener">
                  ris.bka.gv.at
                </a>
              </li>
            </ul>

            <h2>Blattlinie</h2>
            <p>
              Information über das Leistungsangebot von RENOVA Objektservice im Einzugsgebiet Wien und Niederösterreich.
            </p>

            <h2>Streitbeilegung</h2>
            <p>
              Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>

            <h2>Haftung für Inhalte</h2>
            <p>
              Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
              der Inhalte können wir jedoch keine Gewähr übernehmen. Angaben zu Leistungen, Preisen und Verfügbarkeiten sind
              unverbindlich und stellen kein rechtsbindendes Angebot dar.
            </p>

            <h2>Haftung für Links</h2>
            <p>
              Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für
              diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber verantwortlich.
            </p>

            <h2>Urheberrecht</h2>
            <p>
              Die auf dieser Website veröffentlichten Inhalte, Texte und Grafiken sind urheberrechtlich geschützt. Eine
              Verwendung außerhalb der Grenzen des Urheberrechts bedarf der schriftlichen Zustimmung des jeweiligen
              Rechteinhabers.
            </p>

            <h2>Bildnachweis</h2>
            <p>
              Die auf dieser Website verwendeten Fotos stammen aus Bilddatenbanken und dienen der Illustration unserer
              Leistungen.
            </p>
            <p>
              Schriftarten: <strong>Inter Tight</strong> von Rasmus Andersson und <strong>Oswald</strong> von Vernon
              Adams, lizenziert unter der SIL Open Font License 1.1, lokal gehostet.
            </p>

            <p style={{ marginTop: 40, color: "#6B7077" }}>Stand: 29. November 2026</p>
          </div>
        </section>
      </main>
      <PageReady />
    </>
  );
}
