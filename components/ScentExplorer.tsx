"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Product } from "@/lib/products";
import s from "./ScentExplorer.module.css";

const palettes: Record<string, [string, string]> = {
  "arctic-wave": ["#79d5e9", "#247cba"], zyrox: ["#a5eadc", "#458aa6"],
  rank: ["#dfb782", "#9b6242"], "desert-tonka": ["#ecc385", "#be6b36"],
  riva: ["#f3c6db", "#ba719e"], syra: ["#e1b4ee", "#9566be"],
  "silent-gold": ["#f2d794", "#ae852c"],
};

export default function ScentExplorer({ product }: { product: Pick<Product, "id" | "name" | "notes" | "description" | "scentProfile"> }) {
  const [stage, setStage] = useState(0);
  const [sprays, setSprays] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const [light, deep] = palettes[product.id] || palettes["silent-gold"];
  const moments = [
    { label: "First spray", title: "The first impression.", text: product.scentProfile?.opening },
    { label: "The heart", title: "Let it unfold.", text: product.scentProfile?.heart },
    { label: "Dry down", title: "What stays with you.", text: product.scentProfile?.dryDown },
  ];
  const current = moments[stage];
  function resetTilt() {
    scene.current?.style.setProperty("--rx", "0deg");
    scene.current?.style.setProperty("--ry", "0deg");
  }
  return (
    <section className={s.explorer} aria-label={`${product.name} scent explorer`} style={{ "--light": light, "--deep": deep } as CSSProperties}>
      <div className={s.topline}><span>A SCENT IN MOTION</span><span>0{stage + 1} / 03</span></div>
      <div className={s.scene} ref={scene} data-stage={stage}
        onPointerMove={event => {
          if (event.pointerType === "touch" && event.buttons === 0) return;
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--rx", `${-((event.clientY - rect.top) / rect.height - .5) * 24}deg`);
          event.currentTarget.style.setProperty("--ry", `${((event.clientX - rect.left) / rect.width - .5) * 30}deg`);
        }} onPointerLeave={resetTilt} onPointerUp={resetTilt} onPointerCancel={resetTilt}>
        <div className={s.halo} aria-hidden="true" />
        <div className={s.sculpture} aria-hidden="true">
          <div className={s.orbit} /><div className={s.orbit} /><div className={s.orbit} />
          <div className={s.sphere}><div className={s.reflection} /></div>
          {product.notes.slice(0, 3).map((note, i) => <span key={note} className={s.note} style={{ "--i": i } as CSSProperties}>{note}</span>)}
        </div>
        {sprays > 0 && <div key={sprays} className={s.mist} aria-hidden="true">{Array.from({length: 16}, (_, i) => <i key={i} style={{ "--angle": `${i * 22.5}deg`, "--distance": `${75 + (i % 4) * 22}px` } as CSSProperties} />)}</div>}
        <div className={s.signature}><span>HOUSE OF EON</span><strong>{product.name}</strong></div>
        <button className={s.spray} type="button" onClick={() => setSprays(value => value + 1)} aria-label="Play scent mist animation"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M8 10h8v11H8zM10 10V6h4v4M12 6V3h4M19 3h2M19 6l2 1M19 0l2-1" /></svg>Tap to mist</button>
      </div>
      <div className={s.stages} role="group" aria-label="Explore fragrance stages">
        {moments.map((moment, i) => <button type="button" key={moment.label} aria-pressed={stage === i} onClick={() => setStage(i)}><span>0{i + 1}</span>{moment.label}</button>)}
      </div>
      <div className={s.story} aria-live="polite" aria-atomic="true"><h3>{current.title}</h3><p>{current.text || product.description}</p></div>
      <p className={s.caption}>An impression of the fragrance. Explore how its character unfolds.</p>
    </section>
  );
}
