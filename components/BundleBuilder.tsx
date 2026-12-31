"use client";
import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, getProductById } from '@/lib/products';
import { NEW_YEAR_PRICE } from "@/lib/newYear";
import { useCart } from './CartContext';
import { useInventory } from './InventoryContext';
import { BUNDLE_TOTAL_INR, BUNDLE_UNIT_PRICE_INR, BUNDLE_SAVINGS_VS_DISCOUNTED_INR } from '@/lib/pricing';
import { formatINR } from '@/lib/money';
import { scentAdvice } from '@/lib/scentAdvice';
import { bundleLines, bundleStockError } from '@/lib/bundleSelection';
import { trackAddToCart } from '@/lib/analytics';
import s from './ShoppingTools.module.css';

export default function BundleBuilder({ initialProductId = '' }: { initialProductId?: string }) {
  const id = useId();
  const [first,setFirst]=useState(initialProductId), [second,setSecond]=useState('');
  const [busy,setBusy]=useState(false), [added,setAdded]=useState(false), [message,setMessage]=useState('');
  const { lines, addItem, loaded, newYearActive }=useCart();
  const unitPrice = newYearActive ? NEW_YEAR_PRICE : BUNDLE_UNIT_PRICE_INR;
  const pairPrice = newYearActive ? NEW_YEAR_PRICE * 2 : BUNDLE_TOTAL_INR;
  const { getAvailability, refresh, loaded: stockLoaded }=useInventory();
  const selected=bundleLines(first,second);
  const error=selected.length ? bundleStockError(selected,lines,id=>getAvailability(id,'50ml')) : '';
  function choose(slot:number,value:string) { (slot===0?setFirst:setSecond)(value);setAdded(false);setMessage(''); }
  async function addPair() {
    if (busy || added || !selected.length || error) return;
    setBusy(true);setMessage('');
    try {
      const fresh=await refresh();
      const problem=bundleStockError(selected,lines,id=>fresh.find(item=>item.productId===id && item.size==='50ml') ?? getAvailability(id,'50ml'));
      if(problem){setMessage(problem);return;}
      for(const line of selected) addItem(line.productId,line.quantity);
      setAdded(true);setMessage('Both bottles added. Your discount applies automatically.');
      for(const line of selected) trackAddToCart({id:line.productId,name:getProductById(line.productId)!.name,price:unitPrice,quantity:line.quantity});
    } finally {setBusy(false);}
  }
  return <div className={s.builder}>
    <div className={s.heading}><div><span className="eyebrow">Your pair, your choice</span><h2>Choose any two 50ml perfumes</h2></div><div className={s.total}><strong>{formatINR(pairPrice)}</strong><span>Shipping included</span></div></div>
    <p>Mix two scents or choose the same one twice. {newYearActive ? "2027 applies automatically to both bottles." : <>Save {formatINR(BUNDLE_SAVINGS_VS_DISCOUNTED_INR)} versus two EON20-priced singles. No coupon needed.</>}</p>
    <div className={s.slots}>{[first,second].map((value,index)=>{
      const product=getProductById(value);
      return <div className={s.slot} key={index}><label htmlFor={`${id}-${index}`}>{index===0?'First fragrance':'Second fragrance'}</label>
        <select id={`${id}-${index}`} value={value} onChange={event=>choose(index,event.target.value)} disabled={busy}>
          <option value="">Choose a scent</option>{products.map(p=><option value={p.id} key={p.id} disabled={!getAvailability(p.id,'50ml').available}>{p.name}{!getAvailability(p.id,'50ml').available?' — unavailable':''}</option>)}
        </select>
        {product ? <div className={s.selection}><Image src={product.image} alt={`${product.name} 50ml bottle`} width={96} height={116}/><div><strong>{product.name}</strong><p>{scentAdvice[product.id]?.profile}</p><small>50ml · {formatINR(unitPrice)}</small></div></div>:<p className={s.placeholder}>Fresh, floral, spicy or warm? Choose the notes you enjoy.</p>}
      </div>;
    })}</div>
    <div className={s.suggestions}><span>Try a pairing:</span><button type="button" disabled={busy} onClick={()=>{choose(0,'arctic-wave');choose(1,'desert-tonka');}}>Fresh + warm</button><button type="button" disabled={busy} onClick={()=>{choose(0,'riva');choose(1,'syra');}}>Two floral styles</button></div>
    <div className={s.actions}><button type="button" className="btn" onClick={addPair} disabled={!loaded || !stockLoaded || !selected.length || !!error || busy || added}>{busy?'Checking availability…':added?'Pair added':`Add both to cart · ${formatINR(pairPrice)}`}</button><Link href="/cart">{added?'View your cart':'Review existing cart'}</Link></div>
    <p className={s.status} role="status">{message || error || (!selected.length?'Choose both fragrances to build your pair.':'Your selection is ready.')}</p>
    {lines.length>0 && !added && <p className={s.fine}>Adds two bottles to your existing cart. All 50ml bottles in carts of two or more use {formatINR(unitPrice)} each. Existing coupon or trial discounts cannot be combined.</p>}
  </div>;
}
