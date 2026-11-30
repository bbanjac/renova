"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { resetSmoothScroll, startPageSwipe, startSmoothScroll } from "./smoothScroll";

function clamp(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function withoutTransitions(fn: () => void) {
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(style);
  fn();
  void document.body.offsetWidth;
  style.remove();
}

let readyPath: string | null = null;
const readyListeners = new Set<() => void>();

export function PageReady() {
  useLayoutEffect(() => {
    readyPath = location.pathname;
    readyListeners.forEach((l) => l());
  }, []);
  return null;
}

export default function SiteEffects() {
  const pathname = usePathname();
  const firstRun = useRef(true);
  const traversedAt = useRef(-Infinity);

  const shownPath = useRef(pathname);

  useEffect(() => startSmoothScroll(), []);

  const prevPath = useRef(pathname);
  useLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    resetSmoothScroll();
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onPopState = () => {
      if (location.pathname === shownPath.current) return;
      traversedAt.current = performance.now();
      html.style.scrollBehavior = "auto";
      clearTimeout(timer);
      timer = setTimeout(() => {
        html.style.scrollBehavior = "";
      }, 1000);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      clearTimeout(timer);
    };
  }, []);

  useLayoutEffect(() => {
    if (readyPath === location.pathname) return start();
    let stop: (() => void) | undefined;
    const onReady = () => {
      if (readyPath !== location.pathname) return;
      readyListeners.delete(onReady);
      stop = start();
    };
    readyListeners.add(onReady);
    return () => {
      readyListeners.delete(onReady);
      stop?.();
    };

    function start() {
      shownPath.current = location.pathname;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const body = document.body;
      const hdr = document.querySelector<HTMLElement>(".hdr");

      const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
      const track = document.getElementById("track");
      const svc = document.getElementById("leistungen");
      const pn = document.getElementById("pn");
      const darks = Array.from(document.querySelectorAll<HTMLElement>("[data-dark]"));
      const fill = document.querySelector<HTMLElement>(".fill");
      const words = fill ? Array.from(fill.querySelectorAll<HTMLElement>(".w")) : [];

      const sticks = new Map(scenes.map((s) => [s, s.querySelector<HTMLElement>(".stick")]));
      function sizeTrack() {
        if (!track || !svc) return;
        const extra = track.scrollWidth - window.innerWidth + 80;
        svc.style.height = "calc(100vh + " + Math.max(extra, 0) + "px)";
      }
      function prog(el: HTMLElement) {
        const r = el.getBoundingClientRect();
        const d = el.offsetHeight - (sticks.get(el)?.offsetHeight ?? window.innerHeight);
        return d > 0 ? clamp(-r.top / d) : r.top < 0 ? 1 : 0;
      }

      function tick() {
        if (hdr) hdr.classList.toggle("glass", window.scrollY > 30);
        scenes.forEach((s) => {
          const p = prog(s);
          if (s.id === "hero") s.style.setProperty("--e", reduce ? "0" : ease(clamp(p / 0.75)).toFixed(4));
          else if (s.id === "pills" || s.id === "kontakt-cta")
            s.style.setProperty("--e", reduce ? "1" : ease(clamp(p / (s.id === "pills" ? 0.6 : 0.7))).toFixed(4));
          else if (s.id === "leistungen" && track) {
            const max = Math.max(track.scrollWidth - window.innerWidth + 80, 0);
            track.style.transform = "translate3d(" + -p * max + "px,0,0)";
            s.style.setProperty("--p", p.toFixed(4));
            if (pn) pn.textContent = ("0" + Math.min(8, 1 + Math.floor(p * 8))).slice(-2);
          }
        });
        if (fill && words.length) {
          const r = fill.getBoundingClientRect();
          const fp = reduce
            ? 1
            : clamp((window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35));
          const n = Math.round(fp * words.length);
          for (let i = 0; i < words.length; i++) words[i].classList.toggle("lit", i < n);
        }
        let dark = false;
        darks.forEach((el) => {
          const b = el.getBoundingClientRect();
          if (b.top < window.innerHeight * 0.5 && b.bottom > window.innerHeight * 0.5) dark = true;
        });
        if (!body.classList.contains("menu-open")) body.classList.toggle("dark", dark);
      }

      let settleUntil = 0;
      if (!firstRun.current && performance.now() - traversedAt.current < 1000) {
        settleUntil = performance.now() + 500;
      }

      let ticking = false;
      let frame = 0;
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          frame = requestAnimationFrame(() => {
            if (performance.now() < settleUntil) withoutTransitions(tick);
            else tick();
            ticking = false;
          });
        }
      };
      const onResize = () => {
        sizeTrack();
        tick();
      };
      const onTrackFocus = (e: FocusEvent) => {
        if (!track || !svc || !(e.target instanceof HTMLElement)) return;
        const card = e.target.closest<HTMLElement>(".pan");
        if (!card || !track.contains(card)) return;
        try {
          if (!card.matches(":focus-visible")) return;
        } catch {
        }
        const pans = Array.from(track.children) as HTMLElement[];
        const top = svc.getBoundingClientRect().top + window.scrollY;
        const max = Math.max(track.scrollWidth - window.innerWidth + 80, 0);
        const padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const pos = card.offsetLeft - pans[0].offsetLeft;
        const w = card.offsetWidth;
        const fits = (x: number) => padL + pos - x >= 0 && padL + pos - x + w <= window.innerWidth;
        const shown = window.scrollY - top;
        if (shown >= -1 && shown <= max + 1 && fits(Math.min(Math.max(shown, 0), max))) return;
        const pw = pans.length > 1 ? pans[1].offsetLeft - pans[0].offsetLeft : w;
        const step = pw * Math.max(1, Math.floor((window.innerWidth - padL) / pw));
        let x = Math.min(Math.floor(pos / step) * step, max);
        if (!fits(x)) x = Math.min(pos, max);
        window.scrollTo({ top: top + x, behavior: "instant" });
        tick();
      };

      const stick = svc?.querySelector<HTMLElement>(".stick") ?? null;
      const onStickScroll = () => {
        if (!stick || !track || !svc) return;
        const shift = stick.scrollLeft;
        if (!shift) return;
        stick.scrollLeft = 0;
        const m = /translate3d\((-?[\d.]+)px/.exec(track.style.transform);
        const shown = m ? -parseFloat(m[1]) : 0;
        const top = svc.getBoundingClientRect().top + window.scrollY;
        const max = Math.max(track.scrollWidth - window.innerWidth + 80, 0);
        window.scrollTo({ top: top + Math.min(Math.max(shown + shift, 0), max), behavior: "instant" });
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("load", onResize);
      stick?.addEventListener("scroll", onStickScroll, { passive: true });
      track?.addEventListener("focusin", onTrackFocus);
      if (firstRun.current) {
        firstRun.current = false;
        sizeTrack();
        tick();
      } else {
        withoutTransitions(() => {
          sizeTrack();
          tick();
        });
      }

      const els = document.querySelectorAll<HTMLElement>(".rv, .pframe");
      const counterFrames: number[] = [];
      let io: IntersectionObserver | null = null;
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (!en.isIntersecting) return;
              en.target.classList.add("vis");
              const c = en.target.querySelector<HTMLElement>("[data-count]");
              if (c && !c.dataset.done) {
                c.dataset.done = "1";
                const to = Number(c.dataset.count);
                const from = to > 1000 ? to - 12 : 0;
                const t0 = performance.now();
                if (reduce) {
                  c.textContent = String(to);
                } else {
                  const step = (t: number) => {
                    const k = clamp((t - t0) / 1400);
                    c.textContent = String(Math.round(from + (to - from) * ease(k)));
                    if (k < 1) counterFrames.push(requestAnimationFrame(step));
                  };
                  step(t0);
                }
              }
              observer.unobserve(en.target);
            });
          },
          { threshold: 0.25 },
        );
        els.forEach((el) => observer.observe(el));
        io = observer;
      } else {
        els.forEach((el) => el.classList.add("vis"));
      }

      const stopSwipe = startPageSwipe();

      return () => {
        stopSwipe();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", onResize);
        stick?.removeEventListener("scroll", onStickScroll);
        track?.removeEventListener("focusin", onTrackFocus);
        cancelAnimationFrame(frame);
        counterFrames.forEach((f) => cancelAnimationFrame(f));
        io?.disconnect();
      };
    }
  }, [pathname]);

  return null;
}
