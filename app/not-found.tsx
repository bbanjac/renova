import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { PageReady } from "@/components/SiteEffects";

export const metadata = pageMetadata({
  title: "Seite nicht gefunden | RENOVA Objektservice",
  description: "Die angeforderte Seite wurde nicht gefunden.",
  path: "/404.html",
  noindex: true,
});

export default function NotFound() {
  return (
    <>
      <main id="inhalt">
        <PageHero
          crumb="Seite nicht gefunden"
          kicker="Fehler 404"
          title="Diese Seite gibt es leider nicht"
          lead="Vielleicht hat sich die Adresse geändert. Über die Startseite oder unsere Leistungen finden Sie schnell weiter."
        >
          <div className="btns">
            <Link className="pill blk" href="/">
              Zur Startseite
              <i>
                <Arrow />
              </i>
            </Link>
            <Link className="pill gry" href="/kontakt/">
              Kontakt
            </Link>
          </div>
        </PageHero>
        <div style={{ height: "20vh" }}></div>
      </main>
      <PageReady />
    </>
  );
}
