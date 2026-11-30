import { PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { EMAIL, META_PIXEL_ID, PHONE_HREF, PHONE_LABEL } from "@/lib/site";
import { PageReady } from "@/components/SiteEffects";

export const metadata = pageMetadata({
  title: "Datenschutzerklärung | RENOVA Objektservice",
  description:
    "Informationen zur Verarbeitung personenbezogener Daten auf der Website von RENOVA Objektservice gemäß DSGVO.",
  path: "/datenschutz/",
});

const VIA_RESEND = (process.env.SMTP_HOST || "").toLowerCase().includes("resend");

export default function DatenschutzPage() {
  return (
    <>
      <main id="inhalt">
        <PageHero
          crumb="Datenschutz"
          kicker="Rechtliches"
          title={"Datenschutz­erklärung"}
          lead="Information über die Verarbeitung personenbezogener Daten gemäß Art. 13 und 14 Datenschutz-Grundverordnung (DSGVO) und dem österreichischen Datenschutzgesetz (DSG)."
        />
        <section className="legal wrap">
          <div className="in">
            <h2>1. Verantwortlicher</h2>
            <p>
              SATOR Draschestraße 76 GmbH (Marke: RENOVA Objektservice)
              <br />
              Firmenbuchnummer: FN 385052 d, Handelsgericht Wien
              <br />
              Kärntner Straße 21-23/2/10, 1010&nbsp;Wien, Österreich
              <br />
              Telefon: <a href={PHONE_HREF}>{PHONE_LABEL}</a>
              <br />
              E-Mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>
              Ein Datenschutzbeauftragter ist nicht bestellt, da die gesetzlichen Voraussetzungen für eine Bestellpflicht
              nicht vorliegen. Datenschutzanfragen richten Sie bitte an die oben genannte E-Mail-Adresse.
            </p>

            <h2>2. Grundsatz</h2>
            <p>
              Wir verarbeiten personenbezogene Daten nur, soweit das für den Betrieb dieser Website und die Bearbeitung
              Ihrer Anfrage erforderlich ist. Cookies und Reichweitenmessung mit Google Analytics
              {META_PIXEL_ID && " sowie das Meta-Pixel"} setzen wir <strong>nur mit Ihrer Einwilligung</strong> ein
              (Abschnitt 4{META_PIXEL_ID && " und 4a"}). Social-Media-Plugins und externe
              Schriftarten-Dienste nutzen wir nicht. Die verwendeten Schriften werden vom eigenen Server geladen, es findet
              also keine Datenübermittlung an Dritte statt.
            </p>

            <h2>3. Server-Logfiles</h2>
            <p>
              Beim Aufruf dieser Website werden durch den Hosting-Anbieter automatisch Daten in Server-Logfiles erfasst,
              die Ihr Browser übermittelt:
            </p>
            <ul>
              <li>IP-Adresse des anfragenden Geräts</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>aufgerufene Seite bzw. Datei</li>
              <li>übertragene Datenmenge und Statusmeldung</li>
              <li>Browsertyp, Browserversion und Betriebssystem</li>
              <li>Referrer-URL</li>
            </ul>
            <p>
              <strong>Zweck:</strong> technischer Betrieb, Stabilität und Sicherheit der Website.
              <br />
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am störungsfreien
              Betrieb).
            </p>
            <p>
              <strong>Hosting:</strong> Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723,
              USA, als Auftragsverarbeiter gehostet. Die Übermittlung in die USA erfolgt auf Grundlage des
              EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln (Art. 45 bzw. Art. 46 Abs. 2 lit. c DSGVO).
            </p>

            <h2 id="analyse">4. Reichweitenmessung mit Google Analytics</h2>
            <p>
              Wenn Sie im Cookie-Banner auf „Akzeptieren“ klicken
              {META_PIXEL_ID && " oder unter „Einstellungen“ die Statistik auswählen"}, nutzen wir Google Analytics 4,
              einen Dienst der Google
              Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Damit sehen wir, welche Seiten aufgerufen
              werden, woher Besucher kommen (z.&nbsp;B. Google-Suche), welches Gerät und welcher Browser verwendet werden
              und ob eine Anfrage abgeschickt oder eine Telefonnummer angeklickt wurde. Google Analytics 4 speichert keine
              vollständigen IP-Adressen. Google-Signale und personalisierte Werbung sind deaktiviert.
            </p>
            <p>
              Dafür werden Cookies (<code>_ga</code>, <code>_ga_*</code>) auf Ihrem Gerät gespeichert. Ohne Ihre
              Einwilligung wird Google Analytics nicht geladen und es werden keine Cookies gesetzt. Ihre Auswahl im
              Cookie-Banner speichern wir für 12 Monate im lokalen Speicher Ihres Browsers (<code>renova-consent</code>);
              das ist technisch erforderlich, damit das Banner nicht bei jedem Aufruf erneut erscheint.
            </p>
            <p>
              <strong>Zweck:</strong> Verbesserung unserer Website und Messung, wie Besucher zu uns finden.
              <br />
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO und § 165 Abs. 3 TKG 2021 (Ihre Einwilligung).
              <br />
              <strong>Speicherdauer:</strong> Die Analysedaten werden nach 14 Monaten gelöscht.
              <br />
              <strong>Drittlandtransfer:</strong> Eine Übermittlung an Google LLC in die USA ist möglich. Google ist unter
              dem EU-US Data Privacy Framework zertifiziert.
            </p>
            <p>
              <strong>Widerruf:</strong> Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen:{" "}
              <button type="button" className="linkbtn" data-consent-open="">
                Cookie-Einstellungen öffnen
              </button>{" "}
              und „Ablehnen“ wählen.
            </p>

            {META_PIXEL_ID && (
              <>
                <h2 id="meta-pixel">4a. Erfolgsmessung von Werbung mit dem Meta-Pixel</h2>
                <p>
                  Wenn Sie im Cookie-Banner auf „Akzeptieren“ klicken oder unter „Einstellungen“ Marketing auswählen,
                  nutzen wir das Meta-Pixel der Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland.
                  Damit sehen wir, ob Besucher über unsere Werbung auf Facebook oder Instagram zu uns kommen und danach eine
                  Anfrage senden oder uns kontaktieren, und wir können Besuchern unserer Website auf Facebook und Instagram
                  Werbung zeigen. Dafür werden die aufgerufenen Seiten, technische Daten zu Browser und Gerät sowie die
                  Ereignisse „Anfrage gesendet“ und „Kontakt aufgenommen“ an Meta übermittelt. Sind Sie bei Facebook oder
                  Instagram angemeldet, kann Meta diese Daten Ihrem Konto zuordnen.
                </p>
                <p>
                  Dafür wird ein Cookie (<code>_fbp</code>) auf Ihrem Gerät gespeichert. Ohne Ihre Einwilligung wird das
                  Meta-Pixel nicht geladen und es werden keine Daten an Meta übermittelt.
                </p>
                <p>
                  <strong>Zweck:</strong> Messung des Erfolgs unserer Werbung und Anzeige von Werbung für Besucher unserer
                  Website.
                  <br />
                  <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO und § 165 Abs. 3 TKG 2021 (Ihre
                  Einwilligung).
                  <br />
                  <strong>Gemeinsame Verantwortlichkeit:</strong> Für die Erhebung der Daten auf unserer Website und ihre
                  Übermittlung an Meta sind wir gemeinsam mit Meta verantwortlich (Art. 26 DSGVO). Die Vereinbarung dazu
                  finden Sie unter{" "}
                  <a href="https://www.facebook.com/legal/controller_addendum" rel="noopener">
                    facebook.com/legal/controller_addendum
                  </a>
                  . Für die weitere Verarbeitung ist Meta allein verantwortlich; Ihre Rechte können Sie auch direkt
                  gegenüber Meta geltend machen.
                  <br />
                  <strong>Speicherdauer:</strong> Das Cookie <code>_fbp</code> wird nach 90 Tagen gelöscht. Wie lange Meta
                  die Daten speichert, regelt die{" "}
                  <a href="https://www.facebook.com/privacy/policy" rel="noopener">
                    Datenschutzrichtlinie von Meta
                  </a>
                  .
                  <br />
                  <strong>Drittlandtransfer:</strong> Eine Übermittlung an Meta Platforms, Inc. in die USA ist möglich.
                  Meta ist unter dem EU-US Data Privacy Framework zertifiziert.
                </p>
                <p>
                  <strong>Widerruf:</strong> jederzeit mit Wirkung für die Zukunft über die{" "}
                  <button type="button" className="linkbtn" data-consent-open="">
                    Cookie-Einstellungen
                  </button>
                  .
                </p>
              </>
            )}

            <h2>5. Kontaktaufnahme</h2>
            <h3>5.1 Anfrageformular</h3>
            <p>
              Wenn Sie uns über das Formular kontaktieren, verarbeiten wir die von Ihnen eingegebenen Daten: Name,
              Telefonnummer, E-Mail-Adresse sowie – sofern angegeben – Firma bzw. Hausverwaltung, gewünschte Leistung,
              PLZ/Ort des Objekts und Nachricht.
            </p>
            <p>
              Über das Formular „Objekt melden“ für Immobilienmakler verarbeiten wir Name, Maklerbüro, Telefonnummer,
              E-Mail-Adresse und Adresse bzw. PLZ des Objekts sowie – sofern angegeben – Art und Fläche des Objekts,
              gewünschte Leistungen, Foto- bzw. Wunschtermin, ob eine Schlüsselübergabe nötig ist, und Ihre Nachricht.
              Haben Sie die Seite über einen Link mit Herkunftsangabe aufgerufen (z.&nbsp;B. über den QR-Code auf unserem
              Flyer), wird diese Angabe mit der Meldung übermittelt.
            </p>
            <p>
              <strong>Zweck:</strong> Bearbeitung Ihrer Anfrage, Vereinbarung eines Besichtigungstermins und Erstellung
              eines Angebots.
              <br />
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertrag bzw. Vertragsanbahnung) und Art. 6
              Abs. 1 lit. a DSGVO (Ihre Einwilligung über die Checkbox).
              <br />
              <strong>Speicherdauer:</strong> bis zur abgeschlossenen Bearbeitung Ihrer Anfrage. Kommt es zu einem
              Auftrag, gelten die gesetzlichen Aufbewahrungsfristen (§ 212 UGB, § 132 BAO: in der Regel 7 Jahre).
            </p>
            {VIA_RESEND ? (
              <p>
                <strong>Versand per E-Mail:</strong> Die Formulardaten werden per E-Mail an uns übermittelt. Für den
                Versand nutzen wir den Dienst Resend (Resend, Inc.) als Auftragsverarbeiter; die Verarbeitung erfolgt in
                der EU-Region des Anbieters. Wir verwenden die Daten ausschließlich zur Bearbeitung Ihrer Anfrage.
              </p>
            ) : (
              <p>
                <strong>Versand per E-Mail:</strong> Die Formulardaten werden per E-Mail an uns übermittelt. Für den
                Versand nutzen wir den E-Mail-Dienst von Google (Google Ireland Limited, Gordon House, Barrow Street,
                Dublin 4, Irland). Eine Übermittlung an Google LLC in die USA ist möglich; Google ist unter dem EU-US Data
                Privacy Framework zertifiziert. Wir verwenden die Daten ausschließlich zur Bearbeitung Ihrer Anfrage.
              </p>
            )}
            <h3>5.2 Telefon und E-Mail</h3>
            <p>
              Bei Kontakt per Telefon oder E-Mail verarbeiten wir Ihre Angaben zur Beantwortung Ihres Anliegens.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO.
            </p>
            <h3 id="ki-vorsortierung">5.3 Automatische Vorsortierung eingehender E-Mails</h3>
            <p>
              E-Mails an {EMAIL} werden durch ein Assistenzsystem automatisch vorsortiert, damit Anfragen schneller
              beantwortet werden können. Das System liest neu eingegangene Nachrichten, ordnet sie einer Kategorie zu (zum
              Beispiel Anfrage, Terminwunsch, Rechnung, Werbung), erstellt eine kurze Zusammenfassung und bereitet für
              Anfragen einen Antwortentwurf vor. Die Antwort selbst wird immer von einer Mitarbeiterin oder einem
              Mitarbeiter geprüft und gesendet; das System sendet keine Nachrichten an Sie und trifft keine Entscheidung mit
              rechtlicher Wirkung.
            </p>
            <p>
              Für die Auswertung wird der Inhalt der E-Mail (Absender, Betreff, Text) an ein KI-Sprachmodell des Anbieters
              Anthropic (Anthropic, PBC, San Francisco, USA) übermittelt. Der Anbieter verwendet die übermittelten Inhalte
              nicht zum Training seiner Modelle. Die Steuerung erfolgt über die Automatisierungsplattform n8n (n8n GmbH,
              Berlin, Rechenzentrum in der EU); die interne Benachrichtigung wird über den Dienst Resend (Resend, Inc.,
              EU-Region) an unser Postfach gesendet. Protokolliert werden Absender, Betreff, Kategorie und Zusammenfassung;
              die Original-E-Mail verbleibt unverändert in unserem Postfach.
            </p>
            <p>
              <strong>Zweck:</strong> rasche und vollständige Bearbeitung von Anfragen, Erkennung von Werbung und
              automatischen Nachrichten.
              <br />
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) und Art. 6 Abs. 1 lit. f
              DSGVO (berechtigtes Interesse an einer effizienten Bearbeitung).
              <br />
              <strong>Speicherdauer:</strong> Die Protokolleinträge werden nach Abschluss der Bearbeitung, spätestens nach
              12 Monaten gelöscht; beim KI-Anbieter werden Eingaben nur vorübergehend zur Missbrauchskontrolle gespeichert (höchstens 30 Tage).
              <br />
              <strong>Drittlandtransfer:</strong> Eine Übermittlung an Anthropic in die USA findet statt. Sie erfolgt auf
              Grundlage des EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln (Art. 45 bzw. Art. 46
              Abs. 2 lit. c DSGVO).
              <br />
              <strong>Widerspruch:</strong> Sie können der automatischen Vorsortierung jederzeit widersprechen (Art. 21
              DSGVO), etwa mit einem Hinweis in Ihrer E-Mail oder telefonisch. Ihre Nachricht wird dann ausschließlich
              manuell bearbeitet.
            </p>

            <h2>6. Fotodokumentation bei Aufträgen</h2>
            <p>
              Im Rahmen von Räumungs-, Sanierungs- und Reinigungsaufträgen erstellen wir Vorher-/Nachher-Aufnahmen zur
              Dokumentation des Leistungsumfangs. Diese Aufnahmen dienen ausschließlich der Nachweisführung gegenüber
              unseren Auftraggebern.
            </p>
            <p>
              <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung) bzw. lit. f DSGVO
              (Beweissicherung).
              <br />
              Eine Veröffentlichung als Referenz erfolgt <strong>nur</strong> mit ausdrücklicher, gesonderter Einwilligung
              (Art. 6 Abs. 1 lit. a DSGVO) und bei Verlassenschaften und Insolvenzen grundsätzlich nur anonymisiert.
            </p>

            <h2>7. Empfänger und Drittlandtransfer</h2>
            <p>
              Eine Weitergabe Ihrer Daten erfolgt nur, soweit sie zur Erfüllung des Vertrags oder gesetzlicher Pflichten
              nötig ist – etwa an Entsorgungsbetriebe zur Erstellung von Entsorgungsnachweisen oder an Steuerberatung und
              Behörden. In die USA können Daten übermittelt werden durch unseren Hosting-Anbieter Vercel Inc. (Abschnitt 3), den
              KI-Anbieter Anthropic (Abschnitt 5.3)
              {!VIA_RESEND && ", Google als E-Mail-Dienst für das Formular (Abschnitt 5.1)"} und – nur mit Ihrer
              Einwilligung – Google Analytics (Abschnitt 4){META_PIXEL_ID && " und Meta (Abschnitt 4a)"}. Die
              Übermittlung erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln
              (Art. 45 bzw. Art. 46 Abs. 2 lit. c DSGVO).{" "}
              {VIA_RESEND
                ? "Die Dienste n8n (EU) und Resend (EU-Region) verarbeiten Daten in unserem Auftrag innerhalb der EU."
                : "Der Dienst n8n (EU) verarbeitet Daten in unserem Auftrag innerhalb der EU."} Darüber hinaus
              findet keine Übermittlung in Drittländer statt.
            </p>

            <h2>8. Ihre Rechte</h2>
            <p>Ihnen stehen nach der DSGVO folgende Rechte zu:</p>
            <ul>
              <li>Auskunft über die verarbeiteten Daten (Art. 15)</li>
              <li>Berichtigung unrichtiger Daten (Art. 16)</li>
              <li>Löschung (Art. 17)</li>
              <li>Einschränkung der Verarbeitung (Art. 18)</li>
              <li>Datenübertragbarkeit (Art. 20)</li>
              <li>Widerspruch gegen Verarbeitungen auf Basis berechtigter Interessen (Art. 21)</li>
              <li>Widerruf einer erteilten Einwilligung, jederzeit und mit Wirkung für die Zukunft (Art. 7 Abs. 3)</li>
            </ul>
            <p>
              Zur Ausübung genügt eine Nachricht an <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>

            <h2>9. Beschwerderecht</h2>
            <p>
              Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten rechtswidrig erfolgt, können Sie sich bei der
              Aufsichtsbehörde beschweren:
            </p>
            <p>
              Österreichische Datenschutzbehörde
              <br />
              Barichgasse 40–42, 1030 Wien
              <br />
              <a href="https://www.dsb.gv.at" rel="noopener">
                www.dsb.gv.at
              </a>
            </p>

            <h2>10. Pflicht zur Bereitstellung</h2>
            <p>
              Die Angabe von Name, Telefonnummer und E-Mail-Adresse im Anfrageformular ist erforderlich, um Ihre Anfrage
              bearbeiten und einen Besichtigungstermin vereinbaren zu können. Ohne diese Angaben ist eine Kontaktaufnahme
              nicht möglich. Firma, gewünschte Leistung, PLZ/Ort des Objekts und Nachricht sind freiwillig. Im Formular
              „Objekt melden“ sind zusätzlich Maklerbüro und Adresse bzw. PLZ des Objekts erforderlich; alle weiteren
              Angaben sind freiwillig.
            </p>

            <h2>11. Automatisierte Entscheidungsfindung</h2>
            <p>
              Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt. Die automatische
              Vorsortierung von E-Mails (Abschnitt 5.3) dient nur der Vorbereitung; jede Antwort und jede Entscheidung
              trifft ein Mensch.
            </p>

            <p style={{ marginTop: 40, color: "#6B7077" }}>Stand: 29. November 2026</p>
          </div>
        </section>
      </main>
      <PageReady />
    </>
  );
}
