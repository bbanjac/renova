import Link from "next/link";
import { preload } from "react-dom";
import { breadcrumbLd, faqLd, localBusinessLd, pageMetadata, serviceLd } from "@/lib/seo";
import { getService, kontaktHref } from "@/lib/services";
import { PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { Arrow, CtaBand, Faq, JsonLd, OswHeading, ServicePanel } from "./ui";
import { PageReady } from "./SiteEffects";

export function serviceMetadata(slug: string) {
  const s = getService(slug);
  return pageMetadata({ title: s.title, description: s.description, path: `/${s.slug}/` });
}

const VORTEILE = [
  { h: "Eigenes Personal", p: "Keine Subunternehmer: Bei uns arbeitet ein eingeschultes, eingespieltes Team." },
  {
    h: "Feste Ansprechpartnerin",
    p: "Eine Person koordiniert Ihren Einsatz und ist bei Fragen direkt für Sie erreichbar.",
  },
  { h: "Meisterbetrieb", p: "Fachlich geführt und haftpflichtversichert – seit 2016 in Wien und Niederösterreich." },
];

const FARBEN = [
  { cls: "c-rot", h: "Rot", p: "WC und Urinale" },
  { cls: "c-gelb", h: "Gelb", p: "Waschbecken, Fliesen und Armaturen" },
  { cls: "c-blau", h: "Blau", p: "Zimmer, Mobiliar und Oberflächen" },
  { cls: "c-gruen", h: "Grün", p: "Küche und Gastronomie" },
];

export default function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const anfrage = kontaktHref(s);
  preload(s.img, { as: "image" });

  return (
    <>
      <JsonLd data={localBusinessLd} />
      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(s.faq)} />
      <JsonLd data={breadcrumbLd(s.name, `/${s.slug}/`)} />
      <main id="inhalt">
        <section className="phero">
          <div className="grid-lines"></div>
          <div className="in wrap">
            <div>
              <nav className="crumbs osw" aria-label="Brotkrumen">
                <Link href="/">Startseite</Link>
                <span aria-hidden="true">/</span>
                <span>Leistungen</span>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{s.name}</span>
              </nav>
              <span className="kicker osw">Leistung {s.num} · Wien &amp; Niederösterreich</span>
              <h1>{s.h1}</h1>
              <p className="lead">{s.lead}</p>
              <div className="btns">
                <Link className="pill blk" href={anfrage}>
                  Kostenlose Besichtigung
                  <i>
                    <Arrow />
                  </i>
                </Link>
                <a className="pill gry" href={PHONE_HREF}>
                  {PHONE_LABEL}
                </a>
              </div>
            </div>
            <div className="pframe">
              <img
                src={s.img}
                alt={s.alt}
                style={{ objectPosition: s.objectPosition }}
                width={800}
                height={529}
              />
              <div className="shade"></div>
              <div className="ctr">
                <b>{s.num}</b>
                <small>/ 08</small>
              </div>
              <span className="tag osw">{s.tag}</span>
            </div>
          </div>
        </section>

        <section className="dsec wrap" data-dark="" aria-labelledby="list-h">
          <div className="grid-lines"></div>
          <div className="sec-hd">
            <OswHeading id="list-h" text={s.listHeading} />
          </div>
          <ul className="list2 rv">
            {s.list.map((item, i) => (
              <li key={item}>
                <span>{"0" + (i + 1)}</span>
                {item}
              </li>
            ))}
          </ul>
          {s.colors && (
            <>
              <div className="sec-hd" style={{ marginTop: "14vh", marginBottom: 0 }}>
                <OswHeading text={["Das ", "4-Farben-System"]} />
              </div>
              <p className="lead2">{s.colors.lead}</p>
              <div className="colors">
                {FARBEN.map((f) => (
                  <div className={`${f.cls} rv`} key={f.cls}>
                    <h3>{f.h}</h3>
                    <p>{f.p}</p>
                  </div>
                ))}
              </div>
            </>
          )}
          {s.steps && (
            <>
              <div className="sec-hd" style={{ marginTop: "14vh" }}>
                <OswHeading text={s.steps.heading} />
              </div>
              <div className="steps4">
                {s.steps.items.map((st, i) => (
                  <div className="rv" key={st.h}>
                    <b>{"0" + (i + 1)}</b>
                    <h3>{st.h}</h3>
                    <p>{st.p}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <section className="adv wrap" aria-labelledby="adv-h">
          <div className="hd-row">
            <h2 className="big-h" id="adv-h">
              Ihre Vorteile mit RENOVA
            </h2>
            <span className="osw lbl">Darauf können Sie sich verlassen</span>
          </div>
          <div className="adv-grid">
            {VORTEILE.map((v, i) => (
              <div className="rv" key={v.h}>
                <b>{"0" + (i + 1)}</b>
                <h3>{v.h}</h3>
                <p>{v.p}</p>
              </div>
            ))}
          </div>
          {s.maklerHinweis && (
            <div className="kinfo mk rv">
              <Link href="/makler/">
                <span className="osw">Für Immobilienmakler</span>
                <strong>Leer, sauber, frisch gestrichen – in 7&nbsp;Tagen besichtigungsfertig.&nbsp;→</strong>
              </Link>
            </div>
          )}
        </section>

        <Faq title={s.faqTitle} items={s.faq} />

        <section className="rel wrap" aria-labelledby="rel-h">
          <div className="sec-hd light-h">
            <OswHeading id="rel-h" text={["Weitere ", "Leistungen"]} />
          </div>
          <div className="rel-row">
            {s.related.map((r) => (
              <ServicePanel key={r} s={getService(r)} />
            ))}
          </div>
        </section>

        <CtaBand href={anfrage} />
      </main>
      <PageReady />
    </>
  );
}
