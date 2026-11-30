import nodemailer from "nodemailer";

export function zurueck(ziel: string): Response {
  return new Response(null, { status: 303, headers: { Location: ziel } });
}

export function feld(data: FormData, name: string, max = 200): string {
  const wert = String(data.get(name) ?? "")
    .trim()
    .replace(/[\r\0]/g, "");
  return Array.from(wert).slice(0, max).join("");
}

export function einzeilig(wert: string): string {
  return wert.replace(/[\r\n\t]+/g, " ").trim();
}

export function gueltigeEmail(email: string): boolean {
  return /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/.test(email);
}

export function istSpam(data: FormData): boolean {
  const honeypot = data.get("website");
  return typeof honeypot === "string" && honeypot !== "" && honeypot !== "0";
}

export function zeitstempel(): string {
  const teile = Object.fromEntries(
    new Intl.DateTimeFormat("de-AT", {
      timeZone: "Europe/Vienna",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return `${teile.day}.${teile.month}.${teile.year}, ${teile.hour}:${teile.minute}`;
}

export async function sendeMail({
  subject,
  text,
  replyTo,
  log,
}: {
  subject: string;
  text: string;
  replyTo: string;
  log: string;
}): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error(`[${log}] SMTP_USER / SMTP_PASS fehlen – siehe .env.example`);
    return false;
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: { name: "RENOVA Website", address: MAIL_FROM || SMTP_USER },
      to: MAIL_TO || "office@renova-objektservice.at",
      replyTo,
      subject,
      text,
    });
    return true;
  } catch (err) {
    console.error(`[${log}] Versand fehlgeschlagen:`, err);
    return false;
  }
}
