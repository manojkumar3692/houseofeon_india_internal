"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./ScentRitual.module.css";

const ScentRitual = dynamic(() => import("./ScentRitual"), {
  loading: () => <p className={styles.loading} role="status">Preparing your scent ritual…</p>,
});

export default function SprayNow({ productId, feature = false, gallery = false, onOpen }: { productId?: string; feature?: boolean; gallery?: boolean; onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  function launch() { onOpen?.(); setOpen(true); }
  const trigger = gallery ? <button type="button" className={styles.galleryLaunch} onClick={launch} aria-haspopup="dialog">
    <span className={styles.launchIcon} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M9 14h12v13H9zM12 10h6v4h-6zM13 7h4v3h-4zM18 8h3m3-3 3-2m-3 5h5m-5 3 3 2"/><path d="M12 19h6m-6 3h4"/></svg></span>
    <span className={styles.launchCopy}><small>EXPERIENCE THIS FRAGRANCE</small><strong>Touch to feel the spray</strong><span>Uncap. Spray. Discover. Make it yours.</span></span>
    <span className={styles.launchArrow} aria-hidden="true">↗</span>
  </button> : <button type="button" className={styles.launch} onClick={launch} aria-haspopup="dialog"><span aria-hidden="true">✧</span> Spray now <span aria-hidden="true">↗</span></button>;
  return <>
    {feature ? <section className={styles.invitation} aria-label="Discover the Scent Ritual"><div><span className={styles.eyebrow}>The House of Eon scent ritual</span><h2>A fragrance is a feeling.<br /><em>Find yours.</em></h2><p>One virtual spray. Three chapters. Discover the character of every 50ML scent, then make it yours.</p></div><div className={styles.invitationAction}>{trigger}<span>Explore the full collection</span></div></section> : trigger}
    {open && <dialog ref={dialog} className={styles.dialog} aria-label="The Scent Ritual" onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
      <div className={styles.dialogToolbar}><span>HOUSE OF EON <small>THE SCENT EXPERIENCE</small></span><button type="button" autoFocus className={styles.close} onClick={() => { dialog.current?.close(); setOpen(false); }} aria-label="Close scent ritual">×</button></div>
      <div className={styles.dialogScroll}><ScentRitual initialProductId={productId} embedded={Boolean(productId)} /></div>
    </dialog>}
  </>;
}
