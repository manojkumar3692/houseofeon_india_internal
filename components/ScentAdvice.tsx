import Link from 'next/link';
import { getProductById } from '@/lib/products';
import { scentAdvice } from '@/lib/scentAdvice';
import s from './ShoppingTools.module.css';

export default function ScentAdvice({ productId }: { productId: string }) {
  const advice = scentAdvice[productId];
  if (!advice) return null;
  const other = getProductById(advice.alternative);
  return (
    <aside className={s.advice} aria-label="Choose by scent preference">
      <p className={s.scentFit}><span>Choose this if</span>{advice.choose}</p>
      <details>
        <summary>Is this your scent? Compare styles</summary>
        <p className={s.consider}><strong>Consider another scent if</strong><br />{advice.consider} {other && <Link href={`/products/${other.slug}`}>Explore {other.name} →</Link>}</p>
        <div className={s.compare}>
          {Object.entries(scentAdvice).filter(([id]) => id !== productId).map(([id, a]) => {
            const p = getProductById(id)!;
            return <Link key={id} href={`/products/${p.slug}`}><strong>{p.name}</strong><span>{a.profile}</span><i aria-hidden="true">↗</i></Link>;
          })}
        </div>
      </details>
    </aside>
  );
}
