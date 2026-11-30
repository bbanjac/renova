"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  applyConsent,
  readConsent,
  setConsent,
  takeLead,
  track,
  USES_MARKETING,
  USES_STATS,
  USES_TRACKING,
  type Consent,
} from "@/lib/analytics";

type Open = false | "auto" | "user";
let open: Open | null = null;
const subscribers = new Set<() => void>();
const subscribe = (cb: () => void) => {
  subscribers.add(cb);
  return () => {
    subscribers.delete(cb);
  };
};
const getSnapshot = (): Open => {
  if (open === null) open = USES_TRACKING && readConsent() === null ? "auto" : false;
  return open;
};
const getServerSnapshot = (): Open => false;
function setOpen(value: Open) {
  open = value;
  subscribers.forEach((cb) => cb());
}

const CHOICE = USES_STATS && USES_MARKETING;
const ALL: Consent = { stats: USES_STATS, marketing: USES_MARKETING };
const NONE: Consent = { stats: false, marketing: false };

const TEXT = CHOICE
  ? "Wir möchten mit Google Analytics messen, wie unsere Website genutzt wird, und mit dem Meta-Pixel auswerten, wie gut unsere Werbung auf Facebook und Instagram wirkt."
  : USES_MARKETING
    ? "Wir möchten mit dem Meta-Pixel auswerten, wie gut unsere Werbung auf Facebook und Instagram wirkt."
    : "Wir möchten mit Google Analytics messen, wie unsere Website genutzt wird.";

export default function CookieBanner() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [custom, setCustom] = useState(false);
  const [sel, setSel] = useState<Consent>(NONE);
  const box = useRef<HTMLDivElement>(null);
  const firstOpt = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!USES_TRACKING) return;
    const c = readConsent();
    if (c) applyConsent(c);

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest<HTMLElement>("[data-consent-open]");
      if (btn) {
        e.preventDefault();
        opener.current = btn;
        setSel(readConsent() ?? NONE);
        setCustom(false);
        setOpen("user");
        box.current?.focus();
        return;
      }
      const href = e.target.closest("a[href]")?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click", { link_url: href });
      else if (href.startsWith("mailto:")) track("click_email", { link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (state === "user") box.current?.focus();
  }, [state]);

  useEffect(() => {
    if (custom) firstOpt.current?.focus();
  }, [custom]);

  if (!state) return null;

  const choose = (c: Consent) => {
    setOpen(false);
    setCustom(false);
    if (setConsent(c)) {
      location.reload();
      return;
    }
    const o = opener.current;
    opener.current = null;
    if (o?.isConnected) o.focus();
  };

  return (
    <div
      ref={box}
      className="cookiebar"
      role="dialog"
      aria-label="Cookie-Einstellungen"
      aria-describedby="cookiebar-text"
      tabIndex={-1}
    >
      <p id="cookiebar-text">
        {TEXT} Dafür setzen wir Cookies, aber nur mit Ihrer Zustimmung.{" "}
        <Link href="/datenschutz/#analyse">Mehr in der Datenschutzerklärung</Link>.
      </p>
      {CHOICE && custom && (
        <fieldset className="cb-opts">
          <legend className="sr">Zwecke auswählen</legend>
          <label>
            <input
              ref={firstOpt}
              type="checkbox"
              checked={sel.stats}
              onChange={(e) => setSel({ ...sel, stats: e.target.checked })}
            />
            Statistik <span>(Google Analytics)</span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={sel.marketing}
              onChange={(e) => setSel({ ...sel, marketing: e.target.checked })}
            />
            Marketing <span>(Meta-Pixel)</span>
          </label>
        </fieldset>
      )}
      <div className="cb-btns">
        <button type="button" onClick={() => choose(NONE)}>
          Ablehnen
        </button>
        {custom ? (
          <button type="button" onClick={() => choose(sel)}>
            Auswahl speichern
          </button>
        ) : (
          <button type="button" onClick={() => choose(ALL)}>
            Akzeptieren
          </button>
        )}
      </div>
      {CHOICE && !custom && (
        <button type="button" className="linkbtn cb-more" onClick={() => setCustom(true)}>
          Einstellungen
        </button>
      )}
    </div>
  );
}

export function TrackLead() {
  useEffect(() => {
    const form = takeLead();
    if (form) track("generate_lead", { form_id: form });
  }, []);
  return null;
}
