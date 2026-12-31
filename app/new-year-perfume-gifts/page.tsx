import SeasonalLanding, { seasonalMetadata } from "@/components/SeasonalLanding";
import NewYearCampaign from "@/components/NewYearCampaign";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { seasonalPages } from "@/lib/seasonalPages";
import { isNewYearActive } from "@/lib/newYear";

export const dynamic = "force-dynamic";
const page = seasonalPages[3];

export function generateMetadata() {
  return seasonalMetadata(isNewYearActive() ? {
    ...page,
    description: "Every 50ml perfume is ₹699 with free shipping from 31 Dec through 3 Jan 2027. Code 2027 applies automatically.",
  } : page);
}

export default function Page() {
  if (!isNewYearActive()) return <SeasonalLanding page={page} />;
  return <main>
    <NewYearCampaign fallback={<h1>{page.title}</h1>} />
    <section className="section container">
      <h2 className="section-title">Choose your 50ml fragrance</h2>
      <div className="grid products-grid">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  </main>;
}
