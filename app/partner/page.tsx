import Link from "next/link";
import { CtaBand, JsonLd, PageHero } from "@/components/ui";
import { PageReady } from "@/components/SiteEffects";
import { PARTNER_AREAS } from "@/lib/partner";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Für Partner & Unternehmen | RENOVA Objektservice",
  description:
    "Reinigung und Objektservice für Hausverwaltungen, Makler, Unternehmen, Hotellerie und Gastronomie in Wien & NÖ – fester Ansprechpartner, eigenes Personal.",
  path: "/partner/",
});

export default function PartnerPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Für Partner", "/partner/")} />
      <main id="inhalt">
        <PageHero
          crumb="Für Partner"
          kicker="Für Partner · Wien & Niederösterreich"
          title="Für Partner und Unternehmen"
          lead="Ein fester Ansprechpartner und eigenes Personal – für Hausverwaltungen, Makler, Unternehmen und Betriebe in Wien und Niederösterreich."
        />
        <section className="rel wrap" aria-label="Bereiche für Partner">
          <div className="ptn-row">
            {PARTNER_AREAS.map((a, i) => (
              <article className="ptn" id={a.id} key={a.id}>
                <img
                  src={a.img}
                  alt={a.alt}
                  style={{ objectPosition: a.objectPosition }}
                  loading="lazy"
                  width={800}
                  height={529}
                />
                <div className="ptn-top">
                  <h2>{a.name}</h2>
                  <span className="n">{"0" + (i + 1)}</span>
                </div>
                <div className="ptn-bot">
                  <p>{a.text}</p>
                  <ul>
                    {a.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href}>{l.label} →</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <CtaBand />
      </main>
      <PageReady />
    </>
  );
}
