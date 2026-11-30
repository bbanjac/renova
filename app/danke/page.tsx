import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { PageReady } from "@/components/SiteEffects";
import { TrackLead } from "@/components/CookieBanner";

export const metadata = pageMetadata({
  title: "Vielen Dank | RENOVA Objektservice",
  description:
    "Vielen Dank für Ihre Anfrage bei RENOVA Objektservice. Wir melden uns innerhalb von 24 Stunden bei Ihnen.",
  path: "/danke/",
  noindex: true,
});

export default function DankePage() {
  return (
    <>
      <main id="inhalt">
        <PageHero
          crumb="Vielen Dank"
          kicker="Anfrage erhalten"
          title="Vielen Dank für Ihre Anfrage"
          lead={
            <>
              Wir melden uns innerhalb von 24 Stunden bei Ihnen. Bei dringenden Anliegen erreichen Sie uns telefonisch
              unter{" "}
              <a href={PHONE_HREF} style={{ textDecoration: "underline" }}>
                {PHONE_LABEL}
              </a>
              .
            </>
          }
        >
          <div className="btns">
            <Link className="pill blk" href="/">
              Zur Startseite
              <i>
                <Arrow />
              </i>
            </Link>
          </div>
        </PageHero>
        <div style={{ height: "20vh" }}></div>
      </main>
      <TrackLead />
      <PageReady />
    </>
  );
}
