import { einzeilig, feld, gueltigeEmail, istSpam, sendeMail, zeitstempel, zurueck } from "@/lib/mail";
import { MAKLER_LEISTUNGEN, OBJEKTARTEN, QUELLE_MUSTER } from "@/lib/partner";

const BETREFF = "Neue Objektmeldung (Makler)";

function fehler(quelle = ""): string {
  return `/makler/?fehler=1${quelle ? `&quelle=${quelle}` : ""}#objekt-melden`;
}

function datum(wert: string): string {
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(wert);
  return t ? `${t[3]}.${t[2]}.${t[1]}` : wert;
}

function zeile(label: string, wert: string): string {
  return `${`${label}:`.padEnd(27)}${wert !== "" ? wert : "–"}\n`;
}

export function GET() {
  return zurueck("/makler/");
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return zurueck(fehler());
  }

  if (istSpam(data)) return zurueck("/danke/");

  const quelleRoh = feld(data, "quelle", 30);
  const quelle = QUELLE_MUSTER.test(quelleRoh) ? quelleRoh : "";

  const name = einzeilig(feld(data, "name", 120));
  const buero = einzeilig(feld(data, "buero", 160));
  const telefon = einzeilig(feld(data, "telefon", 60));
  const email = einzeilig(feld(data, "email", 160));
  const objekt = einzeilig(feld(data, "objekt", 200));
  const dsgvo = data.has("datenschutz");

  if (name === "" || buero === "" || telefon === "" || !gueltigeEmail(email) || objekt === "" || !dsgvo) {
    return zurueck(fehler(quelle));
  }

  const artRoh = feld(data, "art", 40);
  const art = OBJEKTARTEN.includes(artRoh) ? artRoh : "";
  const flaecheRoh = einzeilig(feld(data, "flaeche", 20));
  const flaeche = /^\d+([.,]\d+)?$/.test(flaecheRoh) ? `${flaecheRoh} m²` : flaecheRoh;
  const gewaehlt = data.getAll("leistungen");
  const leistungen = MAKLER_LEISTUNGEN.filter((l) => gewaehlt.includes(l)).join(", ");
  const termin = datum(einzeilig(feld(data, "termin", 40)));
  const schluesselRoh = feld(data, "schluessel", 10);
  const schluessel = schluesselRoh === "ja" ? "Ja" : schluesselRoh === "nein" ? "Nein" : "";
  const nachricht = feld(data, "nachricht", 4000);

  let text = "Neue Objektmeldung über die Website (Immobilienmakler)\n";
  text += "======================================================\n\n";
  text += zeile("Name", name);
  text += zeile("Maklerbüro", buero);
  text += zeile("Telefon", telefon);
  text += zeile("E-Mail", email);
  text += "\n";
  text += zeile("Objekt (Adresse / PLZ)", objekt);
  text += zeile("Art des Objekts", art);
  text += zeile("Fläche ca.", flaeche);
  text += zeile("Gewünschte Leistungen", leistungen);
  text += zeile("Fototermin / Wunschtermin", termin);
  text += zeile("Schlüsselübergabe nötig", schluessel);
  text += `\nNachricht:\n${nachricht !== "" ? nachricht : "–"}\n\n`;
  if (quelle !== "") text += zeile("Quelle", quelle);
  text += "Datenschutzerklärung bestätigt: ja\n";
  text += `Gesendet am: ${zeitstempel()} Uhr\n`;

  const ok = await sendeMail({ subject: BETREFF, text, replyTo: email, log: "objektmeldung" });
  return zurueck(ok ? "/danke/" : fehler(quelle));
}
