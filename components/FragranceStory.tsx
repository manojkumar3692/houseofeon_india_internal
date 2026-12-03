"use client";

import Image from 'next/image';
import { useState } from 'react';
import type { Product } from '@/lib/products';
import { formatINR } from '@/lib/money';
import s from './FragranceStory.module.css';

export default function FragranceStory({ product, price, unavailable, onBuy }: {
  product: Product; price: number; unavailable: boolean; onBuy: () => void;
}) {
  const [active, setActive] = useState(0);
  const [shareStatus, setShareStatus] = useState('');
  const [failed, setFailed] = useState<string[]>([]);
  const gallery = (product.gallery?.length ? product.gallery : [product.image]).filter(src => !failed.includes(src));
  const stages = [
    { label: 'First spray', title: 'The first impression.', text: product.scentProfile?.opening || product.description },
    { label: 'The heart', title: 'Your signature unfolds.', text: product.scentProfile?.heart || product.highlights?.[0]?.text || product.description },
    { label: 'Dry down', title: 'The softer side.', text: product.scentProfile?.dryDown || product.longDescription },
  ];
  const image = gallery[(active + 1) % Math.max(gallery.length, 1)];
  async function share() {
    setShareStatus('');
    const url = `${window.location.origin}/products/${product.slug}`;
    try {
      if (navigator.share) await navigator.share({ title: `${product.name} | House of Eon`, text: `${product.name}: ${product.notes.slice(0, 3).join(' · ')}. ${product.tagline}`, url });
      else { await navigator.clipboard.writeText(url); setShareStatus('Link copied. Share your scent.'); }
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setShareStatus('Could not share. Please try again.');
    }
  }
  return <section className={s.section} aria-labelledby="fragrance-story-title">
    <div className="container">
      <div className={s.heading}><span>MEET YOUR NEXT SIGNATURE</span><h2 id="fragrance-story-title">Three moments.<br /><em>One {product.name}.</em></h2><p>Tap a moment. Find your favourite side.</p></div>
      <div className={s.story}>
        <div className={s.visual}>
          {image ? <Image key={image} src={image} alt={`${product.name} fragrance campaign`} fill sizes="(max-width: 700px) 92vw, 560px" className={s.image} onError={() => setFailed(current => [...current, image])} /> : <span className={s.fallback}>{product.name}</span>}
          <span className={s.imageLabel}>THE {product.name.toUpperCase()} EDIT</span>
          <div className={s.imageFooter}><span>0{active + 1} / 03</span><span>{stages[active].label}</span></div>
        </div>
        <div className={s.copy}>
          <div className={s.stages} role="group" aria-label="Choose a fragrance moment">{stages.map((stage, index) => <button key={stage.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><small>0{index + 1}</small>{stage.label}</button>)}</div>
          <div className={s.stageCopy} aria-live="polite" aria-atomic="true"><h3>{stages[active].title}</h3><p>{stages[active].text}</p></div>
          <div className={s.notes} aria-label="Fragrance notes">{product.notes.slice(0, 3).map(note => <span key={note}>{note}</span>)}</div>
          <div className={s.actions}><button type="button" className={s.buy} onClick={onBuy} disabled={unavailable}>{unavailable ? 'Temporarily unavailable' : `Make it yours · ${formatINR(price)}`}</button><button type="button" className={s.share} onClick={share}>Share this scent ↗</button></div>
          <div className={s.shareStatus} role="status">{shareStatus}</div>
          <details className={s.details}><summary>The details, if you’re curious</summary><p>{product.longDescription}</p>{product.highlights?.map(highlight => <p key={highlight.title}><strong>{highlight.title}</strong><br />{highlight.text}</p>)}{product.scentProfile?.performance && <p>{product.scentProfile.performance}</p>}</details>
        </div>
      </div>
    </div>
  </section>;
}
