import Link from "next/link";
import { PARTNER_NAV } from "@/lib/partner";
import { SERVICES } from "@/lib/services";
import { EMAIL, GA4_ID, META_PIXEL_ID, PHONE_HREF, PHONE_LABEL } from "@/lib/site";

export default function Footer() {
  const reinigung = SERVICES.slice(0, 4);
  const branchen = SERVICES.slice(4);
  return (
    <footer className="ft">
      <div className="cols">
        <div>
          <img
            src="/assets/img/logo-light.png"
            alt="RENOVA Objektservice"
            width={213}
            height={34}
            style={{ height: 34, width: "auto" }}
            loading="lazy"
          />
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "#A0A0A0", maxWidth: 290, margin: "20px 0 0" }}>
            Gebäudereinigung und Objektservice in Wien und Niederösterreich – seit 2016.
          </p>
        </div>
        <div>
          <p className="osw ft-h">Reinigung</p>
          <ul>
            {reinigung.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}/`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="osw ft-h">Branchen &amp; mehr</p>
          <ul>
            {branchen.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}/`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="osw ft-h">Für Partner</p>
          <ul>
            {PARTNER_NAV.map((p) => (
              <li key={p.name}>
                <Link href={p.href}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="osw ft-h">Kontakt</p>
          <ul>
            <li>
              <a href={PHONE_HREF}>{PHONE_LABEL}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>Mo–Fr 7:00–19:30 Uhr</li>
            <li>Wien &amp; Niederösterreich</li>
            <li>
              <Link href="/kontakt/">Anfrage senden</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="bot osw">
        <span>© 2026 RENOVA Objektservice</span>
        <nav aria-label="Rechtliches">
          <Link href="/impressum/">Impressum</Link>
          <Link href="/datenschutz/">Datenschutz</Link>
          {(GA4_ID || META_PIXEL_ID) && (
            <button type="button" className="linkbtn" data-consent-open="">
              Cookie-Einstellungen
            </button>
          )}
        </nav>
      </div>
    </footer>
  );
}
