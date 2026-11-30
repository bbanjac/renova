"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { LEISTUNG_OPTIONEN } from "@/lib/services";
import { ErrorBox, ErrorFromUrl, MSG_PFLICHT, pruefeVorDemSenden } from "./formParts";
import { Arrow } from "./ui";

function LeistungSelect({ value }: { value: string }) {
  return (
    <select id="f-leistung" name="leistung" key={value} defaultValue={value || undefined}>
      <option value="">Bitte wählen</option>
      {LEISTUNG_OPTIONEN.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function LeistungFromUrl() {
  const wanted = useSearchParams().get("leistung") ?? "";
  return <LeistungSelect value={LEISTUNG_OPTIONEN.includes(wanted) ? wanted : ""} />;
}

export default function ContactForm() {
  const [invalid, setInvalid] = useState(false);

  return (
    <form
      className="anfrage"
      action="/api/kontakt/"
      method="post"
      noValidate
      onSubmit={(e) => pruefeVorDemSenden(e, setInvalid, "kontakt")}
    >
      <h2>Ihre Anfrage</h2>
      <Suspense fallback={<ErrorBox message={invalid ? MSG_PFLICHT : ""} />}>
        <ErrorFromUrl invalid={invalid} />
      </Suspense>
      <div className="f">
        <label htmlFor="f-name">Name *</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required maxLength={120} />
      </div>
      <div className="f">
        <label htmlFor="f-firma">Firma / Hausverwaltung</label>
        <input id="f-firma" name="firma" type="text" autoComplete="organization" maxLength={160} />
      </div>
      <div className="f">
        <label htmlFor="f-tel">Telefon *</label>
        <input id="f-tel" name="telefon" type="tel" autoComplete="tel" required maxLength={60} />
      </div>
      <div className="f">
        <label htmlFor="f-mail">E-Mail *</label>
        <input id="f-mail" name="email" type="email" autoComplete="email" required maxLength={160} />
      </div>
      <div className="f">
        <label htmlFor="f-leistung">Gewünschte Leistung</label>
        <Suspense fallback={<LeistungSelect value="" />}>
          <LeistungFromUrl />
        </Suspense>
      </div>
      <div className="f">
        <label htmlFor="f-ort">PLZ / Ort des Objekts</label>
        <input id="f-ort" name="ort" type="text" autoComplete="postal-code" maxLength={120} />
      </div>
      <div className="f full">
        <label htmlFor="f-msg">Ihre Nachricht</label>
        <textarea
          id="f-msg"
          name="nachricht"
          maxLength={4000}
          placeholder="z. B. Art des Objekts, Fläche, gewünschtes Intervall"
        ></textarea>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-web">Website</label>
        <input id="f-web" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="chk">
        <input type="checkbox" name="datenschutz" value="ja" required />
        <span>
          Ich habe die{" "}
          <a href="/datenschutz/" target="_blank" rel="noopener">
            Datenschutzerklärung
          </a>{" "}
          gelesen und stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. *
        </span>
      </label>
      <button className="pill red" type="submit">
        Anfrage senden
        <i>
          <Arrow />
        </i>
      </button>
      <p className="fnote">* Pflichtfelder</p>
    </form>
  );
}
