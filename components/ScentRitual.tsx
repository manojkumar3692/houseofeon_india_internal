"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import ScentNoteIcon from "./ScentNoteIcon";
import { ritualNotes, notePresence, chapterAt, formatScentTime, RITUAL_END } from "@/lib/scentRitual";
const RitualBottle = dynamic(() => import("./RitualBottle"), { ssr: false, loading: () => <div style={{height:480,display:"grid",placeItems:"center"}}>Preparing the 3D bottle…</div> });
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products } from "@/lib/products";
import { getUnitPrice } from "@/lib/pricing";
import { formatINR } from "@/lib/money";
import { trackAddToCart } from "@/lib/analytics";
import { trackAddToCartClarity } from "@/lib/clarity";
import { useCart } from "./CartContext";
import { useInventory } from "./InventoryContext";
import styles from "./ScentRitual.module.css";

const collection = products.filter(p => p.size.toLowerCase() === "50ml");
const worlds: Record<string, { color: string; light: string; scene: string; titles: string[] }> = {
  riva: { color: "#ac5269", light: "#f4c5cf", scene: "A little sunlight, bottled.", titles: ["The first light", "A bouquet in bloom", "A softer kind of radiance"] },
  "desert-tonka": { color: "#ab5429", light: "#f2bd7e", scene: "Stay for the golden hour.", titles: ["An invitation to warmth", "Wrapped in amber", "The warmth that remains"] },
  "arctic-wave": { color: "#356e78", light: "#bad9da", scene: "Somewhere between sea and sky.", titles: ["A breath of cool air", "Into the blue", "Quiet on the shore"] },
  zyrox: { color: "#456659", light: "#bed4c3", scene: "A colder kind of confidence.", titles: ["Break the ice", "A cool rush", "Leave your signature"] },
  rank: { color: "#775878", light: "#d5bddd", scene: "Presence, without permission.", titles: ["Make an entrance", "The refined edge", "An impression that stays"] },
  syra: { color: "#9b586b", light: "#e8cbd0", scene: "Softness has its own power.", titles: ["A delicate spark", "Grace in full bloom", "Softly unforgettable"] },
  "silent-gold": { color: "#7f6936", light: "#dfcea3", scene: "The art of saying less.", titles: ["A glimmer of gold", "Depth, unfolding", "A quiet signature"] },
};
const chapters = ["First impression", "At the heart", "The lasting impression"];

export default function ScentRitual({ initialProductId, embedded = false }: { initialProductId?: string; embedded?: boolean }) {
  const timeId = useId();
  const [id, setId] = useState(initialProductId || "desert-tonka");
  const [minutes, setMinutes] = useState(0);
  const [speed, setSpeed] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [spray, setSpray] = useState(0);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const buying = useRef(false);
  const story = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const { addItem, lines, loaded, finalTotal, count } = useCart();
  const { getAvailability, loaded: stockLoaded } = useInventory();
  const product = collection.find(p => p.id === id) || collection[0];
  const world = worlds[product.id] || worlds["desert-tonka"];
  const chapter = spray === 0 ? -1 : chapterAt(minutes);
  const notes = ritualNotes[product.id] || [];
  const stock = getAvailability(product.id, "50ml");
  const quantity = lines.find(line => line.productId === product.id)?.quantity || 0;
  const canBuy = loaded && stockLoaded && stock.available && quantity < Math.min(20, stock.maxQuantity);
  const descriptions = [product.scentProfile?.opening, product.scentProfile?.heart, product.scentProfile?.dryDown];

  useEffect(() => {
    if (!playing || spray === 0) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = Math.min((now - previous) / 1000, .5);
      previous = now;
      if (!document.hidden) setMinutes(value => Math.min(RITUAL_END, value + delta * speed));
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, spray, speed]);
  useEffect(() => { if (minutes >= RITUAL_END) setPlaying(false); }, [minutes]);

  function start() {
    setMinutes(0); setSpray(s => s + 1);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function togglePlayback() {
    if (minutes >= RITUAL_END) setMinutes(0);
    setPlaying(value => !value);
  }
  function purchase(checkout: boolean) {
    if (!canBuy || buying.current) return;
    buying.current = true;
    addItem(product.id, 1);
    trackAddToCart({ id: product.id, name: product.name, price: getUnitPrice(product.price, count + 1), quantity: 1 });
    trackAddToCartClarity(product.name);
    setMessage(`${product.name} added to your bag.`);
    if (checkout) router.push("/checkout");
    else buying.current = false;
  }

  return <section className={`${styles.ritual} ${embedded ? styles.embedded : ""}`} style={{ "--scent": world.color, "--haze": world.light } as CSSProperties}>
    {!embedded && <>
    <header className={styles.masthead}><Link href="/">HOUSE OF EON</Link><span>A sensory discovery · 50ML collection</span></header>
    <div className={styles.intro}><span className={styles.eyebrow}>Discover before you decide</span><h1>The scent <em>ritual.</em></h1><p>Lift the cap. Press the atomizer. Watch your scent come alive.</p></div>
    <div className={styles.collection} role="group" aria-label="Choose your 50ML fragrance">
      {collection.map((p, i) => <button type="button" key={p.id} aria-pressed={p.id === product.id} onClick={() => { setId(p.id); setSelectedNote(null); setMinutes(0); setSpray(0); setPlaying(false); setMessage(""); buying.current = false; }}><span>0{i + 1}</span>{p.name}</button>)}
    </div>
    </>}
    {embedded && <div className={styles.experienceHeading}><span className={styles.eyebrow}>Find your feeling</span><h2>{product.name}<span>One spray. See where it takes you.</span></h2></div>}
    <div className={styles.stage}>
      <div className={styles.bottleColumn}>
        <RitualBottle key={product.id} name={product.name} image={product.image} concentration={product.concentration} notes={notes} minutes={minutes} active={spray > 0} playing={playing} onSpray={start} />
        <div className={styles.liveClock}>
          <div><span className={styles.eyebrow}>{spray > 0 ? "Scent time" : "Awaiting your first spray"}</span><strong data-testid="scent-clock">{formatScentTime(minutes)}</strong></div>
          <div className={styles.clockState}><i className={playing ? styles.liveDot : ""}/>{spray === 0 ? "Ready to discover" : minutes >= RITUAL_END ? "Journey complete" : playing ? "Evolving now" : "Paused"}<small>Accelerated illustration · {speed * 60}×</small></div>
        </div>
        <div className={styles.playback}>
          <button type="button" disabled={!spray} onClick={togglePlayback} aria-label={playing ? "Pause scent journey" : "Play scent journey"}>{playing ? "Ⅱ Pause" : minutes >= RITUAL_END ? "↻ Replay" : "▷ Play"}</button>
          <div role="group" aria-label="Playback speed">{[{label:"Slow",value:2},{label:"Normal",value:4},{label:"Fast",value:12}].map(option => <button type="button" key={option.value} aria-pressed={speed === option.value} onClick={() => setSpeed(option.value)}>{option.label}</button>)}</div>
        </div>
        {spray > 0 && <button type="button" className={styles.followNotes} onClick={() => story.current?.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block:"start"})}>Follow the notes <span aria-hidden="true">↓</span></button>}
      </div>
      <div ref={story} className={styles.story}>
        <div className={styles.productMeta}>{product.gender} · 50ML · {product.concentration}</div>
        <h2>{product.name}</h2>
        <p className={styles.tagline}>{product.tagline}</p>
        <div className={styles.chapterArea}>
          {chapter < 0 ? <div className={styles.chapterCopy}><span className={styles.eyebrow}>Your mood, bottled</span><h3>One spray.<br /><em>A whole new world.</em></h3><p>{world.scene} Hit spray and watch it come alive.</p><div className={styles.playSteps}><span>01 <b>Uncap</b></span><span>02 <b>Make it mist</b></span><span>03 <b>Find your note</b></span></div></div> : <>
            <div className={styles.chapterTop}><span className={styles.eyebrow}>Chapter 0{chapter + 1} / 03</span><span className={styles.chapterLabel}>{chapter === 0 ? "Opening notes" : chapter === 1 ? "Heart notes" : "Base notes"}</span></div>
            <div key={`${id}-${chapter}`} className={styles.chapterCopy} aria-live="polite"><span className={styles.chapterLabel}>{chapters[chapter]}</span><h3>{world.titles[chapter]}</h3><p>{descriptions[chapter] || product.description}</p></div>
            <div className={styles.timeline} aria-label="Scent chapters">{chapters.map((label, i) => <button key={label} type="button" aria-pressed={chapter === i} onClick={() => { setMinutes([0,30,180][i]); setPlaying(false); }}><span className={i <= chapter ? styles.reached : ""} /><small>0{i + 1}</small>{label}</button>)}</div>
          </>}
        </div>
        <div className={styles.timeScrubber}>
          <label htmlFor={timeId}>Explore time on skin <span>{spray ? formatScentTime(minutes) : "Spray to begin"}</span></label>
          <input id={timeId} type="range" min="0" max={RITUAL_END} step="1" value={Math.floor(minutes)} disabled={!spray} aria-valuetext={formatScentTime(minutes)} onChange={event => { setMinutes(Number(event.target.value)); setPlaying(false); }} />
          <div><span>First spray</span><span>4 hours</span><span>8 hours</span></div>
        </div>
        <div className={styles.accords} aria-label="Illustrative note presence">
          <div className={styles.accordHeading}><span className={styles.eyebrow}>Pick your fascination</span><span>Tap to explore</span></div>
          <div className={styles.noteGarden}>{notes.map((note, index) => <button type="button" key={note.name} className={styles.noteCard} aria-pressed={selectedNote === note.name} style={{"--note-index": index, "--presence": spray ? notePresence(note.phase,minutes) : .35} as CSSProperties} onClick={() => { setSelectedNote(note.name); if (spray) { setMinutes([0,75,240][note.phase]); setPlaying(false); } }}><span className={styles.noteOrb}><ScentNoteIcon kind={note.kind}/></span><strong>{note.name}</strong><small>{["The first spark", "The heart of it", "What stays with you"][note.phase]}</small><span className={styles.noteMeter}><i style={{width:`${spray ? notePresence(note.phase,minutes)*100 : 35}%`}}/></span></button>)}</div>
          <p className={styles.noteHint} role="status">{selectedNote ? `${selectedNote} · ${["brightest in the opening", "blooms at the heart", "lingers in the dry-down"][notes.find(note => note.name === selectedNote)?.phase ?? 0]}. ${spray ? "Press Play to keep exploring." : "Spray to see it unfold."}` : "Tap a note. Find what draws you in."}</p>
        </div>
        <div className={styles.occasions}><span>Wear it for</span><p>{product.occasion.slice(0, 3).join(" · ")}</p></div>
        <p className={styles.disclaimer}>The clock and note balance are a creative illustration, not measured longevity. Actual development varies with skin, weather and application.</p>
      </div>
    </div>
    <footer className={styles.purchase}>
      <div className={styles.price}><span>Make {product.name} yours</span><strong>{formatINR(product.price)} <small>/ 50ML</small></strong></div>
      <div className={styles.purchaseActions}><button type="button" className={styles.add} disabled={!canBuy} onClick={() => purchase(false)}>Add to bag <span aria-hidden="true">+</span></button><button type="button" className={styles.buy} disabled={!canBuy} onClick={() => purchase(true)}>{!stock.available ? "Temporarily unavailable" : quantity >= Math.min(20, stock.maxQuantity) ? "Bag limit reached" : "Buy this fragrance"} <span aria-hidden="true">↗</span></button></div>
      <div className={styles.bagStatus} role="status">{message ? <>{message} <Link href="/cart">View bag · {formatINR(finalTotal)} →</Link></> : <>{embedded ? <span>50ML · {product.concentration}</span> : <Link href={`/products/${product.slug}`}>View fragrance details</Link>}<span>Secure checkout · Offers applied in your bag</span></>}</div>
    </footer>
  </section>;
}
