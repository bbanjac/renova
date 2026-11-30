"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SLIDES = [
  { src: "/assets/img/gebaeude.jpg", alt: "Moderne Büro- und Wohngebäude", width: 1920, height: 1280 },
  { src: "/assets/img/team-wohnung.jpg", alt: "RENOVA-Team bei der Reinigung einer Wohnung", width: 1463, height: 976 },
  { src: "/assets/img/fensterreinigung.jpg", alt: "Fensterreinigung an einer großen Glasfront", width: 1482, height: 988 },
  { src: "/assets/img/hotelzimmer.jpg", alt: "Frisch gemachtes Bett in einem Hotelzimmer", width: 1599, height: 899 },
  { src: "/assets/img/gastro.jpg", alt: "Tische im Gastraum werden gereinigt", width: 906, height: 1359 },
];

export default function HeroFrame() {
  const [idx, setIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const step = (d: number) => setIdx((i) => (i + d + SLIDES.length) % SLIDES.length);

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer.current = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 4500);
    }
  }, []);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  return (
    <div className="frame" id="frame">
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          className={i === idx ? "on" : undefined}
          src={s.src}
          alt={s.alt}
          width={s.width}
          height={s.height}
          loading={i === 0 ? undefined : "lazy"}
        />
      ))}
      <div className="shade"></div>
      <div className="ctr" aria-hidden="true">
        <b id="ctr">{"0" + (idx + 1)}</b>
        <small>/ 05</small>
      </div>
      <div className="fnav">
        <button
          type="button"
          id="prev"
          aria-label="Vorheriges Bild"
          onClick={() => {
            step(-1);
            restart();
          }}
        >
          ← Zurück
        </button>
        <button
          type="button"
          id="next"
          aria-label="Nächstes Bild"
          onClick={() => {
            step(1);
            restart();
          }}
        >
          Weiter →
        </button>
      </div>
      <div className="over">
        <p className="t">Ein Team, das Ihr Objekt kennt</p>
        <p className="s">Seit 2016 · eigenes Personal · fester Reinigungsplan</p>
      </div>
    </div>
  );
}
