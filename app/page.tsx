import Link from "next/link";
import { Fragment } from "react";
import { preload } from "react-dom";
import HeroFrame from "@/components/HeroFrame";
import { Arrow, Faq, JsonLd, ServicePanel } from "@/components/ui";
import { faqLd, localBusinessLd, pageMetadata } from "@/lib/seo";
import { SERVICES, type FaqItem } from "@/lib/services";
import { PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { PageReady } from "@/components/SiteEffects";

export const metadata = pageMetadata({
  title: "Gebäudereinigung Wien | RENOVA Objektservice",
  description:
    "Büro-, Unterhalts-, Hotel- und Gastroreinigung, Grundreinigung und Entrümpelung in Wien und NÖ. Eigenes Personal, Meisterbetrieb.",
  path: "/",
});

const FAQ: FaqItem[] = [
  {
    q: "In welchen Gebieten ist RENOVA tätig?",
    a: "Wir sind in ganz Wien und in Niederösterreich für Sie im Einsatz. Für Objekte in anderen Regionen kontaktieren Sie uns gerne.",
  },
  {
    q: "Was kostet eine Büroreinigung in Wien?",
    a: "Das hängt von Fläche, Intervall und Leistungsumfang ab. Nach einer kostenlosen Besichtigung erhalten Sie ein schriftliches Angebot.",
  },
  {
    q: "Arbeiten Sie mit Subunternehmern?",
    a: "Nein. Alle Arbeiten erledigt unser eigenes, eingeschultes Personal.",
  },
  {
    q: "Übernehmen Sie auch Entrümpelung und Entsorgung?",
    a: "Ja. Wir räumen Wohnungen, Keller und Verlassenschaften, entsorgen fachgerecht und übergeben besenrein.",
  },
];

const UEBER_UNS =
  "Wir reinigen Büros, Wohnhausanlagen, Hotels und Lokale in Wien und Niederösterreich – nach festem Plan, mit eigenem Personal und einer Ansprechpartnerin, die Ihr Objekt kennt.";

const ABLAUF = [
  {
    h: "Anfrage senden",
    p: "Telefonisch, per E-Mail oder über unser Anfrageformular – wir melden uns innerhalb von 24 Stunden.",
  },
  { h: "Besichtigung vor Ort", p: "Kostenlos: Wir besichtigen Ihr Objekt und besprechen Ihre Anforderungen." },
  { h: "Schriftliches Angebot", p: "Mit klarem Leistungsumfang und Reinigungsplan." },
  { h: "Start nach Plan", p: "Ihr festes Team beginnt – eine Ansprechpartnerin bleibt für Sie erreichbar." },
];

export default function Home() {
  preload("/assets/img/gebaeude.jpg", { as: "image" });

  return (
    <>
      <JsonLd data={localBusinessLd} />
      <JsonLd data={faqLd(FAQ)} />
      <main id="inhalt">
        <section id="hero" data-scene="">
          <div className="stick">
            <div className="grid-lines"></div>
            <div className="word" aria-hidden="true">
              RENOVA
            </div>
            <div className="txt">
              <span className="kicker osw">Reinigungsfirma · Wien &amp; Niederösterreich</span>
              <h1>
                Gebäudereinigung in Wien, <span>auf die Ihr Betrieb baut.</span>
              </h1>
              <div className="btns">
                <Link className="pill blk" href="/kontakt/">
                  Kostenlose Besichtigung
                  <i>
                    <Arrow />
                  </i>
                </Link>
                <a className="pill gry" href="#leistungen">
                  Leistungen
                </a>
              </div>
            </div>
            <HeroFrame />
            <div className="strip osw" aria-hidden="true">
              <span>• Meisterbetrieb</span>
              <span>• Eigenes Personal</span>
              <span>• Haftpflichtversichert</span>
              <span>• Nach unten scrollen ↓</span>
            </div>
          </div>
        </section>

        <section id="ueber-uns" className="wrap" aria-labelledby="ueber-h">
          <div className="grid-lines"></div>
          <div className="two">
            <h2 className="lbl osw" id="ueber-h" style={{ margin: 0, fontWeight: 400 }}>
              (01) Über RENOVA
            </h2>
            <p className="fill">
              {UEBER_UNS.split(" ").map((w, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="w">{w}</span>
                </Fragment>
              ))}
            </p>
          </div>
        </section>

        <section id="pills" data-scene="" aria-hidden="true">
          <div className="stick wrap">
            <div className="row">
              <div className="p">Wir</div>
              <div className="p">reinigen</div>
              <div className="p">
                <svg viewBox="0 0 70 30" width="70" height="30">
                  <path d="M0 15h66M52 2l14 13-14 13" stroke="#fff" strokeWidth="3" fill="none" />
                </svg>
              </div>
              <div className="p">Wien</div>
            </div>
          </div>
        </section>

        <section id="leistungen" data-scene="" data-dark="" aria-labelledby="leist-h">
          <div className="stick">
            <div className="grid-lines"></div>
            <div className="sec-hd wrap">
              <h2 className="osw-h" id="leist-h">
                Unsere <span>Leistungen</span>
              </h2>
              <div className="prog osw" aria-hidden="true">
                <span id="pn">01</span>
                <div className="bar">
                  <i></i>
                </div>
                <span>08</span>
              </div>
            </div>
            <div className="track" id="track">
              {SERVICES.map((s) => (
                <ServicePanel key={s.slug} s={s} />
              ))}
              <Link className="pan end" href="/kontakt/">
                <span className="osw" style={{ fontSize: 11 }}>
                  Ihr Objekt
                </span>
                <b>Kostenlose Besichtigung anfragen →</b>
              </Link>
            </div>
          </div>
        </section>

        <section id="zahlen" className="wrap" data-dark="" aria-labelledby="zahlen-h">
          <div className="grid-lines"></div>
          <h2 className="sr" id="zahlen-h">
            RENOVA in Zahlen
          </h2>
          <div className="nums">
            <div className="c rv">
              <div className="big" data-count="2016">
                2016
              </div>
              <div className="lbl osw">Gegründet</div>
            </div>
            <div className="c rv">
              <div className="big">
                <span data-count="50">50</span>
                <em>+</em>
              </div>
              <div className="lbl osw">Betreute Objekte</div>
            </div>
            <div className="c rv">
              <div className="big">
                <span data-count="24">24</span> h
              </div>
              <div className="lbl osw">Bis zur Rückmeldung</div>
            </div>
            <div className="c rv">
              <div className="big">0</div>
              <div className="lbl osw">Subunternehmer</div>
            </div>
          </div>
        </section>

        <section id="ablauf" className="wrap" aria-labelledby="ablauf-h">
          <div className="hd-row">
            <h2 className="big-h" id="ablauf-h">
              So einfach geht’s
            </h2>
            <span className="osw lbl">(02) Ablauf</span>
          </div>
          <div className="cards">
            {ABLAUF.map((c, i) => (
              <div className="card" key={c.h}>
                <div className="num" aria-hidden="true">
                  {"0" + (i + 1)}
                </div>
                <div>
                  <h3>{c.h}</h3>
                  <p>{c.p}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Faq title="Häufige Fragen" items={FAQ} />

        <section id="kontakt-cta" data-scene="" aria-labelledby="cta-h">
          <div className="stick">
            <div className="pre" aria-hidden="true">
              <span>Bereit für ein sauberes Objekt?</span>
            </div>
            <div className="circle">
              <span className="osw" style={{ fontSize: 12, opacity: 0.85 }}>
                Kontakt
              </span>
              <h2 className="cta-h" id="cta-h">
                Kostenlose Besichtigung
                <br />
                anfragen
              </h2>
              <div className="cta-row">
                <Link className="pill wht" href="/kontakt/">
                  Angebot anfordern
                  <i>
                    <Arrow />
                  </i>
                </Link>
                <a className="tel" href={PHONE_HREF}>
                  {PHONE_LABEL}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PageReady />
    </>
  );
}
