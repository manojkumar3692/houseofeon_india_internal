import type { Metadata } from "next";
import ScentRitual from "@/components/ScentRitual";

export const metadata: Metadata = {
  title: "The Scent Ritual | House of Eon",
  description: "Explore every House of Eon 50ML perfume with a virtual spray. Discover its opening, heart and lasting character, then shop your signature scent.",
  alternates: { canonical: "/scent-ritual" },
};
export default function ScentRitualPage() { return <main><ScentRitual /></main>; }
