import { einzeilig, feld, gueltigeEmail, istSpam, sendeMail, zeitstempel, zurueck } from "@/lib/mail";
import { LEISTUNG_OPTIONEN } from "@/lib/services";

const BETREFF = "Neue Anfrage über renova-objektservice.at";
const FEHLER = "/kontakt/?fehler=1";

export function GET() {
  return zurueck("/kontakt/");
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return zurueck(FEHLER);
  }

  if (istSpam(data)) return zurueck("/danke/");

  const name = einzeilig(feld(data, "name", 120));
  const firma = einzeilig(feld(data, "firma", 160));
  const telefon = einzeilig(feld(data, "telefon", 60));
  const email = einzeilig(feld(data, "email", 160));
  let leistung = einzeilig(feld(data, "leistung", 80));
  const ort = einzeilig(feld(data, "ort", 120));
  const nachricht = feld(data, "nachricht", 4000);
  const dsgvo = data.has("datenschutz");

  if (name === "" || telefon === "" || !gueltigeEmail(email) || !dsgvo) {
    return zurueck(FEHLER);
  }
  if (leistung !== "" && !LEISTUNG_OPTIONEN.includes(leistung)) {
    leistung = "Sonstiges";
  }

  let text = "Neue Anfrage über die Website\n";
  text += "=============================\n\n";
  text += `Name:        ${name}\n`;
  text += `Firma:       ${firma !== "" ? firma : "–"}\n`;
  text += `Telefon:     ${telefon}\n`;
  text += `E-Mail:      ${email}\n`;
  text += `Leistung:    ${leistung !== "" ? leistung : "–"}\n`;
  text += `PLZ / Ort:   ${ort !== "" ? ort : "–"}\n\n`;
  text += `Nachricht:\n${nachricht !== "" ? nachricht : "–"}\n\n`;
  text += "Datenschutzerklärung bestätigt: ja\n";
  text += `Gesendet am: ${zeitstempel()} Uhr\n`;

  const ok = await sendeMail({
    subject: BETREFF + (leistung !== "" ? ` – ${leistung}` : ""),
    text,
    replyTo: email,
    log: "kontakt",
  });
  return zurueck(ok ? "/danke/" : FEHLER);
}
