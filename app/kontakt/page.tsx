import ContactForm from "@/components/ContactForm";
import { JsonLd, PageHero } from "@/components/ui";
import { breadcrumbLd, localBusinessLd, pageMetadata } from "@/lib/seo";
import { EMAIL, PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { PageReady } from "@/components/SiteEffects";

export const metadata = pageMetadata({
  title: "Kontakt & Angebot | RENOVA Objektservice Wien",
  description:
    "Kostenlose Besichtigung und schriftliches Angebot für Ihre Gebäudereinigung in Wien und NÖ. Rückmeldung innerhalb von 24 Stunden.",
  path: "/kontakt/",
});

export default function KontaktPage() {
  return (
    <>
      <JsonLd data={localBusinessLd} />
      <JsonLd data={breadcrumbLd("Kontakt", "/kontakt/")} />
      <main id="inhalt">
        <PageHero
          crumb="Kontakt"
          kicker="Kontakt · Wien & Niederösterreich"
          title="Kontakt und kostenlose Besichtigung"
          lead="Rufen Sie uns an oder senden Sie uns Ihre Anfrage – wir melden uns innerhalb von 24 Stunden."
        />
        <section className="wrap" style={{ position: "relative" }}>
          <div className="kgrid">
            <div className="kinfo">
              <a href={PHONE_HREF}>
                <span className="osw">Telefon</span>
                <strong>{PHONE_LABEL}</strong>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <span className="osw">E-Mail</span>
                <strong>{EMAIL}</strong>
              </a>
              <div>
                <span className="osw">Erreichbar</span>
                <strong>Mo–Fr 7:00–19:30 Uhr</strong>
              </div>
              <div>
                <span className="osw">Einsatzgebiet</span>
                <strong>Wien &amp; Niederösterreich</strong>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <PageReady />
    </>
  );
}
