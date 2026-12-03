"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';
import { useInventory } from './InventoryContext';
import { formatINR } from '@/lib/money';
import { getProductById } from '@/lib/products';
import { getCouponOffer } from '@/lib/catalogOffer';
import s from './ShoppingTools.module.css';

export default function QuickCoupon({ productId }: { productId?: string }) {
  const cart=useCart();
  const { getAvailability, loaded: stockLoaded }=useInventory();
  const [pending,setPending]=useState(false),[message,setMessage]=useState('');
  const started=useRef(false);
  const product=productId?getProductById(productId):undefined;
  const relevant=!productId || cart.count===0 || (cart.count===1 && cart.lines[0]?.productId===productId);
  const eligible=cart.loaded && relevant && !cart.hasBundleLine && (!cart.couponCode || cart.couponCode==='EON20');
  const applied=cart.couponCode==='EON20' && cart.couponDiscount>0 && relevant && !cart.hasBundleLine;
  useEffect(()=>{
    if(!pending || started.current || cart.count===0) return;
    started.current=true;
    if(!eligible){setMessage('Your cart changed. Review its current offer before applying EON20.');setPending(false);return;}
    void cart.applyCoupon('EON20').then(result=>{setMessage(result.message);setPending(false);}).catch(()=>{setMessage('Unable to apply EON20. Please try again.');setPending(false);});
  },[pending,cart,eligible]);
  function apply() {
    if(!eligible || pending || applied) return;
    if(cart.count===0){
      if(!product || !stockLoaded || !getAvailability(product.id,'50ml').available || getAvailability(product.id,'50ml').maxQuantity<1)return;
      cart.addItem(product.id,1);
    }
    started.current=false;setMessage('');setPending(true);
  }
  if(!relevant || cart.hasBundleLine || (cart.couponCode && cart.couponCode!=='EON20')) return null;
  if(!product && !cart.count) return null;
  const base=product?.price ?? cart.total;
  return <div className={s.offer}>
    <strong>{applied?`EON20 applied · ${formatINR(cart.finalTotal)}`:`${formatINR(base)} regular · ${formatINR(getCouponOffer(base).price)} with EON20`}</strong>
    <button type="button" className="btn secondary" onClick={apply} disabled={!eligible || pending || applied || (!!product && (!stockLoaded || !getAvailability(product.id,'50ml').available || getAvailability(product.id,'50ml').maxQuantity < 1))}>{pending?'Applying EON20…':applied?'EON20 applied':'Apply EON20'}</button>
    <p className={s.fine}>{applied && product ? 'Shipping included. Offer ready at checkout.' : product && !cart.count?'Adds one bottle to your cart and applies the offer. No code to type.':'Single bottle only. Cannot be combined with a trial offer or bundle.'}</p>
    <div role="status">{!product && message}{product && !applied && message}{applied && !product && <p>Cart total: <strong>{formatINR(cart.finalTotal)}</strong>, shipping included. <Link href="/cart">View cart</Link></p>}</div>
  </div>;
}
