"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartContext";
import Fireworks from "./DiwaliFireworks";
import styles from "./DiwaliCampaign.module.css";

export function NewYearNotice() {
  return <p className={styles.priceNote}><b>2027 auto-applied · ₹699 per 50ml</b><span>Free shipping · Ends 3 Jan, 11:59 PM IST</span></p>;
}

export default function NewYearCampaign({ fallback }: { fallback: ReactNode }) {
  const { newYearActive } = useCart();
  if (!newYearActive) return <>{fallback}</>;
  return <section className={styles.campaign} aria-label="New Year offer">
    <Fireworks />
    <div className={styles.inner}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>HOUSE OF EON · NEW YEAR EXCLUSIVE</span>
        <h1>New year.<br /><em>New scent.</em></h1>
        <div className={styles.offer}><strong>₹699</strong><span>any 50ml perfume<br /><b>Free shipping</b></span></div>
        <p className={styles.intro}>Code <b>2027</b> applies automatically to every bottle.</p>
        <div className={styles.actions}><Link href="/products#collection" className={styles.shop}>Shop all 50ml perfumes ↗</Link></div>
        <div className={styles.deadline}><span className={styles.liveDot} /><b>31 Dec – 3 Jan</b>
          <time dateTime="2027-01-03T23:59:59+05:30">Ends 3 Jan 2027 at 11:59 PM IST</time>
        </div>
        <p className={styles.terms}>Trial packs excluded. Cannot be combined with other codes or trial credit.</p>
      </div>
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.halo} /><div className={styles.orbit} /><div className={styles.arch} />
        <div className={styles.pedestal} />
        <Image className={styles.bottle} src="/products/silent-gold.png" alt="" width={640} height={640} priority />
        <span className={styles.sceneCaption}>HOUSE OF EON · 2027</span>
      </div>
    </div>
  </section>;
}
