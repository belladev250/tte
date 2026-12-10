"use client";

import { useEffect, useRef } from "react";

// Team portraits, in the order they appear on the contact sheet.
const portraits = [
  "/img/NTO01358.jpg",
  "/img/NTO01375.jpg",
  "/img/mucyo.jpg",
  "/img/NTO01438.jpg",
  "/img/NTO01485.jpg",
];

function Frames({ className }: { className: string }) {
  return (
    <div className={`frames ${className}`} aria-hidden="true">
      {portraits.map((src) => (
        // Plain <img> keeps the duotone blend layers simple; swap to next/image if you prefer.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" />
      ))}
    </div>
  );
}

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sheet = stageRef.current;
    const hint = hintRef.current;
    if (!sheet || !hint) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setRadius = () => {
      const w = sheet.clientWidth;
      // Bigger lens on phones so it still reads as a lens.
      const r = Math.round(Math.max(64, Math.min(190, w * (w < 640 ? 0.19 : 0.12))));
      sheet.style.setProperty("--r", `${r}px`);
    };
    const ro = new ResizeObserver(setRadius);
    ro.observe(sheet);

    if (reduce) {
      hint.style.display = "none";
      return () => ro.disconnect();
    }

    let tx = 0.5, ty = 0.42, x = 0.5, y = 0.42;
    let user = false, last = 0, raf = 0;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = sheet.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      user = true;
      last = performance.now();
      hint.style.opacity = "0";
    };
    const onLeave = () => { user = false; };

    // The lens follows the pointer; when idle it drifts on its own.
    const tick = (now: number) => {
      if (!user || now - last > 4000) {
        const t = (now - t0) / 1000;
        tx = 0.5 + 0.36 * Math.sin(t * 0.35);
        ty = 0.42 + 0.16 * Math.sin(t * 0.53);
      }
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      sheet.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      sheet.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
      raf = requestAnimationFrame(tick);
    };

    sheet.addEventListener("pointermove", onMove);
    sheet.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      sheet.removeEventListener("pointermove", onMove);
      sheet.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <header className="hero" id="top">
      <div
        className="sheet"
        aria-label="Portraits of the Through Their Eyes team, revealed in colour through a moving lens"
      >
        {/* The stage holds the photos and lens. On phones it becomes a mosaic with the text below it. */}
        <div className="stage" ref={stageRef}>
          <Frames className="duo" />
          <Frames className="true" />
          <div className="lens" aria-hidden="true"><b /></div>
          <div className="shade" />
          <span className="hint" ref={hintRef}>Move to look closer</span>
        </div>
        <div className="copy">
          <h1>Through <em>Their</em> Eyes</h1>
          <p>
            <strong>Stories told from personal perspectives.</strong>
            A participatory photography and storytelling project giving children, elderly people, and
            people with disabilities space to share how they see the world.
          </p>
        </div>
      </div>
      <div className="palette" aria-hidden="true">
        <span style={{ background: "var(--g1)" }} />
        <span style={{ background: "var(--g2)" }} />
        <span style={{ background: "var(--g3)" }} />
        <span style={{ background: "var(--teal)" }} />
        <span style={{ background: "var(--g4)" }} />
      </div>
    </header>
  );
}
