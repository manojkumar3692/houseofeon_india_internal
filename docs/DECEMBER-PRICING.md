# December 2026 pricing and New Year launch

- Regular 50ml selling price: ₹999 (existing printed MRP remains ₹1,249).
- EON20: ₹200 rounded discount on one ₹999 bottle, paying ₹799. Manual coupon entry is retained.
- Two or more 50ml bottles: ₹699.50 each automatically; two ₹1,399, three ₹2,098.50, four ₹2,798. No coupon or trial-offer stacking. Same or mixed scents qualify.
- Trial pack: 3 × 8ml for ₹399 including shipping.
- Eligible paid trial buyers: one 50ml bottle for ₹699, within 90 days, order number and phone verified, single use. Earlier ₹249/₹299 trial buyers receive this improved offer too. Historical order amounts are unchanged.
- ONLYADMIN test coupon disabled. Expired DIWALI promotion remains expired.

New page: `/new-year-perfume-gifts`, with canonical, Open Graph/Twitter metadata, FAQ and collection schema, sitemap, homepage/footer and seasonal-page links. Existing SEO pages now correctly describe manual EON20 entry. Full-size product feeds retain the public pre-coupon price; conditional trial/bundle prices must not replace the single-item feed price.

## Validation and release

Run pricing, coupon, trial eligibility, checkout, catalog and Meta tests plus the production build. Check rendered pages for obsolete ₹749/₹1,598 offers. Deploy through the store's existing Vercel workflow. This local change does not deploy or alter external accounts.

After deployment, submit the sitemap in Search Console and request indexing for `/trial-pack`, `/new-year-perfume-gifts`, `/`, changed guides and product pages. Refresh affected URLs in Meta Sharing Debugger. Update any separately maintained ads, creatives and catalog entries in the relevant account. Crawled results and existing social posts can retain old content until refreshed; repository changes do not directly update these.

## Artwork

Built-in image generation, text-localization prompt: Change ONLY “UNLOCK 50ML FOR ₹749” to “UNLOCK 50ML FOR ₹699”. Preserve all other artwork, labels, bottles, typography and layout, including the trial price ₹399 and SHIPPING INCLUDED. Preserve aspect ratio.

Final assets: `public/discovery-set-campaign-399-upgrade-699.png`, `public/diwali-discovery-399-upgrade-699.webp`, `public/diwali-perfume-og-399-upgrade-699.png`. Existing public campaign filenames also serve revised artwork, and active metadata uses new URLs to avoid stale preview-image caches.
