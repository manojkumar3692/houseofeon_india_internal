import SprayNow from "@/components/SprayNow";
import NewYearCampaign from "@/components/NewYearCampaign";
import RivaPreview from "@/components/RivaPreview";
import { getCatalogOffer } from "@/lib/catalogOffer";
import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import TrialPackBanner from "@/components/TrialPackBanner";
import CorporateGiftingBanner from "@/components/CorporateGiftingBanner";
import { products } from "@/lib/products";
import ProductCarousel from "@/components/ProductCarousel";
import HeroProductShowcase from "@/components/HeroProductShowcase";
import SocialProofSection from "@/components/SocialProofSection";
import { SITE_URL } from "@/lib/seo";

const siteUrl = SITE_URL;
const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || "House of Eon";


export const metadata: Metadata = {
  title:
    "House of Eon | Best Long Lasting Perfumes for Men & Women in India",
  description:
    "Shop modern, minimal and long lasting perfumes from House of Eon. Premium Indian perfume brand for men and women. Luxury fragrance, youthful style, secure Razorpay checkout and fast shipping.",
  keywords: [
    "best perfume for men in India",
    "long lasting perfume for men",
    "premium perfume India",
    "luxury perfume for men",
    "perfume for women India",
    "Gen Z perfume India",
    "daily wear perfume",
    "office perfume for men",
    "House of Eon perfume",
    "RANK perfume",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "House of Eon | Modern Long Lasting Perfumes",
    description:
      "Discover premium Indian perfumes crafted for confidence, daily wear and modern youth style.",
    url: siteUrl,
    siteName: brandName,
    type: "website",
  },
};

const bestSellers = products;

const productSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "House of Eon Best Selling Perfumes",
  itemListElement: bestSellers.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: product.name,
      description: product.description,
      brand: {
        "@type": "Brand",
        name: "House of Eon",
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: getCatalogOffer(product.price, product.id).price,
        url: `${siteUrl}/products/${product.slug}`,
      },
    },
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which is the best long lasting perfume for men in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "House of Eon perfumes are crafted for modern Indian daily wear, office use, gifting and confident evening style. Choose a perfume based on your preferred notes, usage and personality.",
      },
    },
    {
      "@type": "Question",
      name: "Are House of Eon perfumes suitable for daily use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, House of Eon perfumes are designed for daily wear, office wear, college, parties and special occasions.",
      },
    },
    {
      "@type": "Question",
      name: "How can I buy House of Eon perfume online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can choose your perfume, add it to cart, enter your delivery address and pay securely using Razorpay.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <NewYearCampaign fallback={<>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <div className="eyebrow">Modern Indian Perfume Brand</div>

            <h1>
              Smell expensive.
              <span> Feel unstoppable.</span>
            </h1>

            <p className="lead">
              Long lasting perfumes for India’s new generation — minimal,
              premium and made for everyday confidence.
            </p>

            <div className="home-search-tags" aria-label="Popular perfume searches">
              <span>Long lasting</span>
              <span>Office wear</span>
              <span>Date night</span>
              <span>Gen Z style</span>
            </div>

            <div className="product-actions">
              <Link href="/products" className="btn">
                Shop perfumes
              </Link>
              <Link href="/perfume-for" className="btn secondary">
                Find perfume by situation
              </Link>
            </div>

            <div className="home-trust-row">
              <div>
                <b>Secure</b>
                <span>Razorpay checkout</span>
              </div>
              <div>
                <b>Premium</b>
                <span>EDP style fragrances</span>
              </div>
              <div>
                <b>Support</b>
                <span>WhatsApp help</span>
              </div>
            </div>
          </div>

          <section className="home-hero">
  <div className="container home-hero-grid">
    <div className="home-hero-copy">
      {/* left side content same */}
    </div>

    <HeroProductShowcase products={products} />
  </div>
</section>
        </div>
      </section>
      </>} />

      <SprayNow feature />

      <section className="home-marquee-section">
        <div className="container">
          <div className="home-marquee">
            <span>Premium Indian Perfumes</span>
            <span>Long Lasting Fragrance</span>
            <span>Modern Minimal Bottles</span>
            <span>Secure Online Payment</span>
          </div>
        </div>
      </section>

      <RivaPreview />

      <section className="home-diwali-banner" aria-label="Christmas and Secret Santa perfume gifts">
        <div className="container home-diwali-banner-inner">
          <div>
            <span>Christmas & New Year · Thoughtfully chosen</span>
            <h2>A full-size gift. A personal choice.</h2>
            <p>Find a 50ml fragrance for their favourite notes, your budget and the occasion.</p>
          </div>
          <Link href="/christmas-perfume-gifts" className="home-diwali-cta">
            Explore Christmas gifts
          </Link>
        </div>
      </section>

      <section className="section"><div className="container situation-next-links"><Link href="/new-year-perfume-gifts">New Year gifts · Explore 50ml perfumes</Link><Link href="/secret-santa-perfume-gifts">Secret Santa gifts under ₹1,000</Link><Link href="/winter-perfumes-for-men">Winter fragrances for men</Link><Link href="/perfume-for/indian-wedding-men">Wedding fragrance guide</Link></div></section>

      <section className="quiz-cta-banner">
        <div className="quiz-cta-banner-inner">
          <div className="quiz-cta-copy">
            <span>30-Second Scent Finder</span>
            <b>Not sure which one is you? Take the quiz — unlock 20% off.</b>
          </div>

          <Link href="/scent-fix" className="btn">
            Find my scent →
          </Link>
        </div>
      </section>

      <section className="quiz-cta-banner">
        <div className="quiz-cta-banner-inner">
          <div className="quiz-cta-copy">
            <span>New: Scent Swipe Game</span>
            <b>Swipe right on your vibe, unlock 20% off — share your match on Insta.</b>
          </div>

          <Link href="/scent-swipe" className="btn">
            Play now →
          </Link>
        </div>
      </section>

      <TrialPackBanner ctaSource="homepage" />

      <section className="section home-products-section">
      <div className="container">
    <div className="section-head">
      <div>
        <div className="eyebrow">Signature Collection</div>
        <h2 className="section-title">
          Signature scents. One royal presence.
        </h2>
      </div>
      <Link href="/products" className="text-link">
        View all perfumes →
      </Link>
    </div>

    <p className="muted home-section-subtitle">
      Swipe through Desert Tonka, Arctic Wave, Zyrox, RANK, SYRA and Silent Gold —
      crafted for warmth, freshness, power, elegance and quiet luxury.
    </p>

    <ProductCarousel products={bestSellers} />
  </div>
      </section>

      <CorporateGiftingBanner />

      <section className="section home-why">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Why House of Eon?</div>
              <h2 className="section-title">
                Built for Indian weather, modern outfits and everyday compliments.
              </h2>
            </div>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <span>01</span>
              <h3>Long lasting impression</h3>
              <p>
                Designed for people who want their fragrance to feel clean,
                premium and noticeable without being too loud.
              </p>
            </article>

            <article className="feature-card">
              <span>02</span>
              <h3>Minimal luxury</h3>
              <p>
                A modern fragrance style that works with streetwear, office
                fits, ethnic wear and night-out looks.
              </p>
            </article>

            <article className="feature-card">
              <span>03</span>
              <h3>Easy buying experience</h3>
              <p>
                Add to cart, pay securely through Razorpay and track your order
                after confirmation.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section home-occasion">
        <div className="container">
          <div className="occasion-card">
            <div>
              <div className="eyebrow">Find Your Vibe</div>
              <h2>
                One perfume for the office. One for the night. One for the
                memory.
              </h2>
              <p>
                Whether you are looking for the best perfume for men in India,
                a premium perfume gift, or a daily wear fragrance, House of Eon
                keeps it simple and stylish.
              </p>
            </div>

            <div className="occasion-list">
              <Link href="/perfume-for/humid-weather">For humid weather</Link>
              <Link href="/perfume-for/what-to-wear-to-office">For the office</Link>
              <Link href="/perfume-for/first-date">For a first date</Link>
              <Link href="/perfume-for/indian-wedding-men">For an Indian wedding</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-steps">
        <div className="container">
          <div className="section-head center">
            <div>
              <div className="eyebrow">Simple Checkout</div>
              <h2 className="section-title">From perfume crush to order confirmed.</h2>
            </div>
          </div>

          <div className="steps-grid">
            <div>
              <b>1</b>
              <h3>Choose your perfume</h3>
              <p>Explore modern fragrances for men and women.</p>
            </div>

            <div>
              <b>2</b>
              <h3>Add to cart</h3>
              <p>Select your favourite bottle and confirm your delivery details.</p>
            </div>

            <div>
              <b>3</b>
              <h3>Pay securely</h3>
              <p>Complete payment through Razorpay and receive order updates.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section seo-content">
        <div className="container">
          <h2>
            Best long lasting perfumes for men and women in India
          </h2>
          <p>
            House of Eon is a premium Indian perfume brand created for modern
            youth, professionals and fragrance lovers who want a clean, stylish
            and long lasting scent. Our perfumes are designed for daily wear,
            office use, college, dates, parties, gifting and special occasions.
          </p>
          <p>
            If you are searching for the best perfume for men in India, luxury
            perfume for men, premium perfume under an accessible budget, or a
            modern perfume brand with minimal style, House of Eon gives you a
            simple way to choose, buy and track your fragrance online.
          </p>
          <div className="product-actions">
            <Link href="/products" className="btn">
              Explore perfumes
            </Link>
            <Link href="/long-lasting-perfume-for-men-india" className="btn secondary">
              Best perfume for men guide
            </Link>
            <Link href="/best-perfume-for-women-in-india" className="btn secondary">
              Best perfume for women guide
            </Link>
            <Link href="/perfume-for" className="btn secondary">
              Shop by situation
            </Link>
          </div>
        </div>
      </section>

      <SocialProofSection />

      <section className="section home-faq">
        <div className="container">
          <div className="section-head center">
            <div>
              <div className="eyebrow">Questions</div>
              <h2 className="section-title">Before you buy</h2>
            </div>
          </div>

          <div className="faq-grid">
            <details>
              <summary>Which perfume should I choose first?</summary>
              <p>
                Start with the fragrance that matches your daily lifestyle. If
                you want a confident everyday perfume, choose a versatile scent
                that works for office, college and evening outings.
              </p>
            </details>

            <details>
              <summary>Is House of Eon good for gifting?</summary>
              <p>
                Yes. A premium perfume is one of the easiest gifts for birthdays,
                anniversaries, weddings, festivals and personal celebrations.
              </p>
            </details>

            <details>
              <summary>How does delivery and tracking work?</summary>
              <p>
                After payment, your order is confirmed. Once dispatched, tracking
                details will be updated so you can check your order status.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
