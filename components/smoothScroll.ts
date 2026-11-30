import Lenis from "lenis";

type Range = { lo: number; hi: number };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

let lenis: Lenis | null = null;

function carouselRange(): Range | null {
  const sec = document.getElementById("leistungen");
  if (!sec) return null;
  const lo = Math.round(sec.getBoundingClientRect().top + window.scrollY);
  const stick = sec.querySelector<HTMLElement>(".stick");
  const hi = Math.round(lo + sec.offsetHeight - (stick ? stick.offsetHeight : window.innerHeight));
  const y = window.scrollY;
  return hi > lo && y >= lo - 2 && y <= hi + 2 ? { lo, hi } : null;
}

function cardStep() {
  const pans = document.getElementById("track")?.children;
  if (!pans || pans.length < 2) return 300;
  return (pans[1] as HTMLElement).offsetLeft - (pans[0] as HTMLElement).offsetLeft;
}

function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: "smooth" });
}

function startCarouselSwipe(sec: HTMLElement) {
  let touch: {
    x: number;
    y: number;
    scroll: number;
    range: Range;
    axis: "x" | "y" | null;
    samples: { t: number; x: number }[];
  } | null = null;
  let glide = 0;
  const stopGlide = () => {
    cancelAnimationFrame(glide);
    glide = 0;
  };

  const onStart = (e: TouchEvent) => {
    stopGlide();
    touch = null;
    const range = e.touches.length === 1 ? carouselRange() : null;
    if (!range) return;
    const p = e.touches[0];
    touch = { x: p.clientX, y: p.clientY, scroll: window.scrollY, range, axis: null, samples: [] };
  };

  const onMove = (e: TouchEvent) => {
    if (!touch) return;
    if (e.touches.length !== 1) {
      touch = null;
      return;
    }
    const p = e.touches[0];
    const dx = touch.x - p.clientX;
    const dy = touch.y - p.clientY;
    if (!touch.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      touch.axis = Math.abs(dx) > Math.abs(dy) && e.cancelable ? "x" : "y";
    }
    if (touch.axis !== "x") return;
    e.preventDefault();
    window.scrollTo({ top: clamp(touch.scroll + dx, touch.range.lo, touch.range.hi), behavior: "instant" });
    touch.samples.push({ t: e.timeStamp, x: p.clientX });
    if (touch.samples.length > 6) touch.samples.shift();
  };

  const onEnd = (e: TouchEvent) => {
    const t = touch;
    if (!t || e.touches.length > 0) return;
    touch = null;
    if (t.axis !== "x") return;
    const last = t.samples[t.samples.length - 1];
    if (!last || e.timeStamp - last.t > 80) return;
    const first = t.samples.find((s) => last.t - s.t <= 100) ?? last;
    if (last.t <= first.t) return;
    let v = (first.x - last.x) / (last.t - first.t);
    let y = window.scrollY;
    let prev = performance.now();
    const { lo, hi } = t.range;
    const step = (now: number) => {
      const dt = Math.min(now - prev, 40);
      prev = now;
      y += v * dt;
      v *= Math.pow(0.997, dt);
      const c = clamp(y, lo, hi);
      window.scrollTo({ top: c, behavior: "instant" });
      glide = c !== y || Math.abs(v) < 0.02 ? 0 : requestAnimationFrame(step);
    };
    if (Math.abs(v) > 0.15) glide = requestAnimationFrame(step);
  };

  sec.addEventListener("touchstart", onStart, { passive: true });
  sec.addEventListener("touchmove", onMove, { passive: false });
  sec.addEventListener("touchend", onEnd);
  sec.addEventListener("touchcancel", onEnd);
  return () => {
    stopGlide();
    sec.removeEventListener("touchstart", onStart);
    sec.removeEventListener("touchmove", onMove);
    sec.removeEventListener("touchend", onEnd);
    sec.removeEventListener("touchcancel", onEnd);
  };
}

export function startSmoothScroll(): () => void {
  if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      prevent: () => document.body.classList.contains("menu-open"),
      virtualScroll: (data) => {
        const { event } = data;
        if (event.type !== "wheel" || Math.abs(data.deltaX) <= Math.abs(data.deltaY)) return true;
        const range = event.target instanceof Element && event.target.closest("#leistungen") ? carouselRange() : null;
        if (!range || !lenis) return true;
        const to = clamp(lenis.targetScroll + data.deltaX, range.lo, range.hi);
        if (Math.round(to) === Math.round(lenis.targetScroll)) {
          if (event.cancelable) event.preventDefault();
          return false;
        }
        data.deltaY = to - lenis.targetScroll;
        data.deltaX = 0;
        return true;
      },
    });
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (document.body.classList.contains("menu-open")) return;
    const el = e.target instanceof HTMLElement ? e.target : null;
    if (el && (el.isContentEditable || el.closest("input, textarea, select, .mnav"))) return;
    const range = carouselRange();
    if (!range) return;
    e.preventDefault();
    const from = lenis ? lenis.targetScroll : window.scrollY;
    scrollToY(clamp(from + (e.key === "ArrowRight" ? 1 : -1) * cardStep(), range.lo, range.hi));
  };
  window.addEventListener("keydown", onKey);

  return () => {
    window.removeEventListener("keydown", onKey);
    lenis?.destroy();
    lenis = null;
  };
}

export function resetSmoothScroll() {
  if (!lenis) return;
  lenis.stop();
  lenis.start();
}

export function startPageSwipe(): () => void {
  const sec = document.getElementById("leistungen");
  return sec ? startCarouselSwipe(sec) : () => {};
}
