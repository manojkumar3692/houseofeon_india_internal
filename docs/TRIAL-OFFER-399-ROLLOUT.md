> Superseded for upgrade pricing by [December pricing](DECEMBER-PRICING.md): trial remains ₹399; eligible trial-buyer 50ml is now ₹699.

# Trial pack ₹399 including shipping — 3 December 2026

The 3 × 8ml Discovery Set now costs ₹399, shipping included. The server charges 39900 paise regardless of a submitted client price. The existing ₹749 full-size upgrade, 90-day eligibility and no-stacking terms remain. Existing ₹299 orders retain that upgrade; legacy ₹249 orders retain their ₹249 credit. Do not rewrite historical order amounts or purchase events.

The central price is `TRIAL_PACK_PRICE_INR` in `lib/trialPack.ts`. Trial landing copy, banners, situation pages, guides, Diwali copy, Product structured data, social metadata and purchase analytics use the current amount. New image URLs ending in `399` avoid reusing cached social image URLs. The Google/Meta product feed lists only full-size bottles; their prices are unchanged.

## Release and external account refresh

1. Deploy the checkout to the existing production project. Confirm `/trial-pack` displays ₹399 including shipping and its JSON-LD Offer price is 399 with zero shipping. Use test-mode payments for checkout verification.
2. In Google Search Console, submit `https://www.houseofeon.in/sitemap.xml`, inspect `/trial-pack`, `/`, `/pages/diwali-perfume` and affected guide pages, and request indexing after deployment. Search Console does not directly edit search snippets; Google controls recrawling and displayed results.
3. Refresh affected URLs in Meta Sharing Debugger after deployment. Website Open Graph and Twitter metadata now point to updated artwork. Existing ad creatives, ad copy, scheduled posts or separately maintained trial catalog listings must be updated in their respective accounts. Existing published posts may retain their original artwork.
4. Verify a new trial purchase in Meta Events Manager reports INR399. Historical purchases should retain their actual recorded values.

These account actions are not performed by a repository change. No Search Console or Meta account update or production deployment is claimed by this change.

## Artwork

Built-in image-generation tool; text-localization edit of the existing campaign and Diwali social images. Prompt used for each: “Edit this existing House of Eon campaign artwork. Replace the trial pack price ₹299 with ₹399. Add the clearly readable words SHIPPING INCLUDED beside or immediately below the trial price. Preserve all other layout, bottle photography, brand spelling, colours and text, especially the separate UNLOCK 50ML FOR ₹749 offer. Do not change 749. Preserve the aspect ratio.”

Final assets: `public/discovery-set-campaign-399.png`, `public/diwali-discovery-399.webp`, `public/diwali-perfume-og-399.png`. The WebP is a delivery-size copy of the updated main artwork. Older public image filenames also serve the updated artwork; page metadata uses the new URLs for cache refresh.
