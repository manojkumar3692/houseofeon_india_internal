import type { NoteKind } from "@/lib/scentRitual";

export default function ScentNoteIcon({ kind }: { kind: NoteKind }) {
  const paths: Record<NoteKind, React.ReactNode> = {
    flower: <><path d="M24 21C9 4 6 23 18 26C1 34 22 43 24 30C29 47 45 30 30 26C47 18 29 3 24 21Z" fill="currentColor" fillOpacity=".18"/><circle cx="24" cy="25" r="4"/><path d="M24 31v12m0-7 8-4"/></>,
    citrus: <><circle cx="24" cy="27" r="15" fill="currentColor" fillOpacity=".16"/><circle cx="24" cy="27" r="11"/><path d="M24 16v22M13 27h22M16 19l16 16m0-16L16 35M24 12c0-7 7-8 11-6-2 5-5 7-11 6Z"/></>,
    wood: <><path d="m11 33 17-23 10 7-17 23Z" fill="currentColor" fillOpacity=".17"/><ellipse cx="16" cy="36" rx="6" ry="4" transform="rotate(30 16 36)"/><path d="m21 29 12-16m-8 20 9-12m-6 9 5-7"/></>,
    spice: <><path d="m24 7 4 12 13-4-9 10 9 10-13-4-4 12-4-12-13 4 9-10-9-10 13 4Z" fill="currentColor" fillOpacity=".17"/><circle cx="24" cy="25" r="5"/></>,
    amber: <><path d="m24 6 15 13-6 20-18 2L8 22Z" fill="currentColor" fillOpacity=".22"/><path d="m24 6-5 16 20-3M19 22l14 17M8 22h11l-4 19"/></>,
    musk: <><path d="M11 31C-1 20 18 11 21 21c3-19 25-9 17 3 14 7-2 20-10 12-7 13-22 4-17-5Z" fill="currentColor" fillOpacity=".13"/><path d="M16 28c6-8 12-5 16 0m-14 6c5-5 9-4 12-1"/></>,
    leaf: <><path d="M9 38C3 15 22 6 39 7c0 21-11 34-30 31Z" fill="currentColor" fillOpacity=".18"/><path d="m8 41 24-26M16 32l-1-12m7 5 11-1"/></>,
    tonka: <><ellipse cx="23" cy="25" rx="10" ry="18" transform="rotate(30 23 25)" fill="currentColor" fillOpacity=".22"/><path d="M30 10c-18 12-2 16-15 29m10-25c-9 7-5 12-7 17"/></>,
    fruit: <><path d="M24 17C7 6 3 27 14 39c5 5 9 1 10 1s5 4 10-1c11-12 7-33-10-22Z" fill="currentColor" fillOpacity=".2"/><path d="M24 17c-1-6 0-9 3-12m-2 7c9 3 12-3 12-6-7-2-11 0-12 6Z"/></>,
    leather: <><path d="m13 8 10 3 11-3 5 10-5 8 3 13-12 3-14-5 3-12-5-8Z" fill="currentColor" fillOpacity=".18"/><path d="m17 15 12 1 3 7-3 12-12-3 2-10Z" strokeDasharray="2 3"/></>,
    water: <><path d="M24 5C21 15 10 24 10 31a14 14 0 0 0 28 0C38 24 27 15 24 5Z" fill="currentColor" fillOpacity=".18"/><path d="M16 30c4-4 6 4 10 0s6 4 9 0M18 36c3-2 5 2 8 0"/></>,
  };
  return <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}
