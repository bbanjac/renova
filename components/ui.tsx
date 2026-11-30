import Link from "next/link";
import type { FaqItem, Service, SplitHeading } from "@/lib/services";
import { PHONE_HREF, PHONE_LABEL } from "@/lib/site";

export function OswHeading({ text, id }: { text: SplitHeading; id?: string }) {
  return (
    <h2 className="osw-h" id={id}>
      {text[0]}
      <span>{text[1]}</span>
    </h2>
  );
}

export function CtaBand({ href = "/kontakt/" }: { href?: string }) {
  return (
    <section className="ctab rv" aria-labelledby="cta-h">
      <div>
        <span className="osw" style={{ fontSize: 11, opacity: 0.85 }}>
          Kontakt
        </span>
        <h2 id="cta-h">Kostenlose Besichtigung anfragen</h2>
      </div>
      <div className="cta-row">
        <Link className="pill wht" href={href}>
          Angebot anfordern
          <i>
            <Arrow />
          </i>
        </Link>
        <a className="tel" href={PHONE_HREF}>
          {PHONE_LABEL}
        </a>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg width="15" height="11" viewBox="0 0 16 12" aria-hidden="true" focusable="false">
      <path d="M0 6h14M9 1l5 5-5 5" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function ServicePanel({ s }: { s: Service }) {
  return (
    <Link className="pan" href={`/${s.slug}/`}>
      <img
        src={s.img}
        alt={s.alt}
        style={{ objectPosition: s.objectPosition }}
        loading="lazy"
        width={800}
        height={529}
      />
      <h3>{s.name}</h3>
      <span className="n">{s.num}</span>
      <p>{s.short}</p>
      <span className="v osw">{s.tag}</span>
    </Link>
  );
}

export function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section className="faq wrap" aria-labelledby="faq-h">
      <div className="two">
        <h2 id="faq-h">{title}</h2>
        <div>
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  crumb,
  kicker,
  title,
  lead,
  children,
}: {
  crumb: string;
  kicker: string;
  title: string;
  lead: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="phero" style={{ paddingBottom: 60 }}>
      <div className="grid-lines"></div>
      <div className="wrap" style={{ position: "relative" }}>
        <nav className="crumbs osw" aria-label="Brotkrumen">
          <Link href="/">Startseite</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <span className="kicker osw">{kicker}</span>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}
