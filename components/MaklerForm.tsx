"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { MAKLER_LEISTUNGEN, OBJEKTARTEN, QUELLE_MUSTER } from "@/lib/partner";
import { ErrorBox, ErrorFromUrl, MSG_PFLICHT, pruefeVorDemSenden } from "./formParts";
import { Arrow } from "./ui";

function QuelleFromUrl() {
  const quelle = useSearchParams().get("quelle") ?? "";
  return <input type="hidden" name="quelle" value={QUELLE_MUSTER.test(quelle) ? quelle : ""} />;
}

export default function MaklerForm() {
  const [invalid, setInvalid] = useState(false);

  return (
    <form
      className="anfrage"
      action="/api/objektmeldung/"
      method="post"
      noValidate
      aria-labelledby="melden-h"
      onSubmit={(e) => pruefeVorDemSenden(e, setInvalid, "makler")}
    >
      <h2 id="melden-h">Objekt melden</h2>
      <Suspense fallback={<ErrorBox message={invalid ? MSG_PFLICHT : ""} />}>
        <ErrorFromUrl invalid={invalid} />
      </Suspense>
      <div className="f">
        <label htmlFor="m-name">Name Makler/in *</label>
        <input id="m-name" name="name" type="text" autoComplete="name" required maxLength={120} />
      </div>
      <div className="f">
        <label htmlFor="m-buero">Maklerbüro *</label>
        <input id="m-buero" name="buero" type="text" autoComplete="organization" required maxLength={160} />
      </div>
      <div className="f">
        <label htmlFor="m-tel">Telefon *</label>
        <input id="m-tel" name="telefon" type="tel" autoComplete="tel" required maxLength={60} />
      </div>
      <div className="f">
        <label htmlFor="m-mail">E-Mail *</label>
        <input id="m-mail" name="email" type="email" autoComplete="email" required maxLength={160} />
      </div>
      <div className="f full">
        <label htmlFor="m-objekt">Adresse / PLZ des Objekts *</label>
        <input id="m-objekt" name="objekt" type="text" autoComplete="off" required maxLength={200} />
      </div>
      <div className="f">
        <label htmlFor="m-art">Art des Objekts</label>
        <select id="m-art" name="art" defaultValue="">
          <option value="">Bitte wählen</option>
          {OBJEKTARTEN.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className="f">
        <label htmlFor="m-flaeche">Fläche (ca. m²)</label>
        <input id="m-flaeche" name="flaeche" type="text" inputMode="decimal" autoComplete="off" maxLength={20} />
      </div>
      <fieldset className="f full">
        <legend>Gewünschte Leistungen</legend>
        <div className="opts leist">
          {MAKLER_LEISTUNGEN.map((l) => (
            <label className="chk" key={l}>
              <input type="checkbox" name="leistungen" value={l} />
              <span>{l}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f">
        <label htmlFor="m-termin">Fototermin / Wunschtermin</label>
        <input id="m-termin" name="termin" type="date" />
      </div>
      <fieldset className="f">
        <legend>Schlüsselübergabe nötig?</legend>
        <div className="opts jn">
          <label className="chk">
            <input type="radio" name="schluessel" value="ja" />
            <span>Ja</span>
          </label>
          <label className="chk">
            <input type="radio" name="schluessel" value="nein" />
            <span>Nein</span>
          </label>
        </div>
      </fieldset>
      <div className="f full">
        <label htmlFor="m-msg">Nachricht</label>
        <textarea id="m-msg" name="nachricht" maxLength={4000}></textarea>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="m-web">Website</label>
        <input id="m-web" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Suspense fallback={null}>
        <QuelleFromUrl />
      </Suspense>
      <label className="chk">
        <input type="checkbox" name="datenschutz" value="ja" required />
        <span>
          Ich habe die{" "}
          <a href="/datenschutz/" target="_blank" rel="noopener">
            Datenschutzerklärung
          </a>{" "}
          gelesen und stimme zu, dass meine Angaben zur Bearbeitung der Objektmeldung verwendet werden. *
        </span>
      </label>
      <button className="pill red" type="submit">
        Objekt melden
        <i>
          <Arrow />
        </i>
      </button>
      <p className="fnote">* Pflichtfelder</p>
    </form>
  );
}
