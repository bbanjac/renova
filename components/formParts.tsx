"use client";

import { useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { flushSync } from "react-dom";
import { markLead, readConsent } from "@/lib/analytics";

export const MSG_FEHLER =
  "Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an: +43 667 331 49 19.";
export const MSG_PFLICHT =
  "Bitte füllen Sie alle Pflichtfelder (*) korrekt aus und bestätigen Sie die Datenschutzerklärung.";

export function ErrorBox({ message }: { message: string }) {
  return (
    <p className={message ? "ferr show" : "ferr"} role="alert" aria-live="assertive">
      {message}
    </p>
  );
}

export function ErrorFromUrl({ invalid }: { invalid: boolean }) {
  const params = useSearchParams();
  const msg = invalid ? MSG_PFLICHT : params.get("fehler") === "1" ? MSG_FEHLER : "";
  return <ErrorBox message={msg} />;
}

export function pruefeVorDemSenden(e: FormEvent<HTMLFormElement>, setInvalid: (v: boolean) => void, formId: string) {
  const form = e.currentTarget;
  if (!form.checkValidity()) {
    e.preventDefault();
    flushSync(() => setInvalid(true));
    form.querySelector<HTMLElement>(":invalid")?.focus();
    form.reportValidity();
    return;
  }
  if (readConsent()?.stats) markLead(formId);
}
