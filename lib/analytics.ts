import { GA4_ID, META_PIXEL_ID, SITE_URL } from "./site";

export type Consent = { stats: boolean; marketing: boolean };

export const USES_STATS = !!GA4_ID;
export const USES_MARKETING = !!META_PIXEL_ID;
export const USES_TRACKING = USES_STATS || USES_MARKETING;

const KEY = "renova-consent";
const LEAD_KEY = "renova-lead";
const MAX_AGE = 365 * 24 * 3600 * 1000;

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let gaLoaded = false;
let metaLoaded = false;

export function readConsent(): Consent | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!v || !(Date.now() - v.at < MAX_AGE)) return null;
    const stats = "stats" in v ? v.stats : v.choice === "granted" ? true : v.choice === "denied" ? false : null;
    const marketing = "marketing" in v ? v.marketing : null;
    if (USES_STATS && typeof stats !== "boolean") return null;
    if (USES_MARKETING && typeof marketing !== "boolean") return null;
    return { stats: stats === true, marketing: marketing === true };
  } catch {
    return null;
  }
}

function saveConsent(c: Consent) {
  const v: Partial<Consent> & { at: number } = { at: Date.now() };
  if (USES_STATS) v.stats = c.stats;
  if (USES_MARKETING) v.marketing = c.marketing;
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
  }
}

function clearCookies(prefixes: string[]) {
  const host = location.hostname.replace(/^www\./, "");
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!prefixes.some((p) => name.startsWith(p))) return;
    ["", `; domain=${host}`, `; domain=.${host}`].forEach((d) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    });
  });
}

const LIVE_HOST = new URL(SITE_URL).hostname.replace(/^www\./, "");

function isLiveSite() {
  return process.env.NODE_ENV === "production" && location.hostname.replace(/^www\./, "") === LIVE_HOST;
}

function addScript(src: string, name: string) {
  if (!isLiveSite()) {
    console.info(`[analytics] ${name} lädt nur auf ${LIVE_HOST}, hier (${location.hostname}) nicht.`);
    return;
  }
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadGa() {
  if (gaLoaded || !USES_STATS) return;
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  addScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID), "gtag.js");
}

function loadMeta() {
  if (metaLoaded || !USES_MARKETING) return;
  metaLoaded = true;
  const fbq = function () {
    const args = arguments;
    if (fbq.callMethod) fbq.callMethod(...Array.from(args));
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
  addScript("https://connect.facebook.net/en_US/fbevents.js", "Meta-Pixel");
}

export function applyConsent(c: Consent) {
  if (c.stats) loadGa();
  if (c.marketing) loadMeta();
}

export function setConsent(c: Consent): boolean {
  saveConsent(c);
  if (!c.stats) clearCookies(["_ga"]);
  if (!c.marketing) clearCookies(["_fbp", "_fbc"]);
  if ((!c.stats && gaLoaded) || (!c.marketing && metaLoaded)) return true;
  applyConsent(c);
  return false;
}

const META_EVENTS: Record<string, string> = { generate_lead: "Lead", phone_click: "Contact", click_email: "Contact" };

export function track(name: string, params: Record<string, unknown> = {}) {
  const c = readConsent();
  if (!c) return;
  if (c.stats && USES_STATS) {
    loadGa();
    window.gtag?.("event", name, params);
  }
  const meta = META_EVENTS[name];
  if (c.marketing && USES_MARKETING && meta) {
    loadMeta();
    window.fbq?.("track", meta);
  }
}

export function markLead(form = "kontakt") {
  try {
    sessionStorage.setItem(LEAD_KEY, form);
  } catch {
  }
}

export function takeLead(): string | null {
  try {
    const form = sessionStorage.getItem(LEAD_KEY);
    sessionStorage.removeItem(LEAD_KEY);
    return form;
  } catch {
    return null;
  }
}
