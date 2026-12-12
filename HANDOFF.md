# Fayetteville Replacement Windows

December 10, 2026. Homepage implemented in Astro and available for local review at [127.0.0.1:4341](http://127.0.0.1:4341/). Chris confirmed the domain purchase in the December 9 queue and provided two logo options. The preview uses blue logo #2 and a navy, sky-blue and cool-white palette for review. The production form and phone are disabled, and the domain has no launch sign-off.

**December 11 standalone move.** The canonical working folder is C:/Users/chris/projects/fayettevillereplacementwindows. Open that folder in each editor and load AGENTS.md. A separate copy draft that appeared at the previous path during the move is preserved in [the draft archive](docs/drafts/site-copy-found-at-old-path-2026-12-11.txt).

## Source

- [Homepage](src/pages/index.astro), [copy](src/data/site.ts), [styles](src/styles/home.css), [estimate endpoint](functions/api/lead.ts).
- [Outline workbook](docs/homepage-outline.xlsx), [section tracker](docs/homepage-outline.csv), [keyword evidence](docs/keyword-evidence.csv), [SEO playbook](docs/seo/README.md) and [photo records](docs/photo-sources.md).
- Chris’s December 10 copy rule applies to About and Projects & Pricing. Use plain names for the work, photos and local price ranges. Keep provenance in project records and claim completed work only with supporting records.
- Measured residential and apartment terms appear in their homepage headings, and double-hung and picture replacement terms appear in their cards. A FAQ explains the difference between residential rental work and commercial glazing. The service schema covers residential replacement.
- **December 11 Antigravity copy pass (ready for Codex visual/photo touch-up):** Full owner-voice copy rewrite completed in `src/data/site.ts` and `src/pages/index.astro`, with `npm run build` passing cleanly. Key approved changes from Chris:
  - H1 separated with `|`: `Fayetteville Replacement Windows | Residential, Commercial & Apartment Window Replacement` (Title: `Fayetteville Replacement Windows | Residential & Commercial`).
  - Four unique hero attributes updated in owner voice.
  - **About** (`#about`) moved directly under the hero; old `#company-intro` ("Window Replacement for Existing Buildings") removed.
  - **Projects & Pricing** (`#projects`) updated with three non-repeating customer job stories (Marcus, Carla, David & Elena — illustrative placeholders to swap for verified jobs at handoff).
  - **Costs & Timing** (`#cost`) moved right below Projects & Pricing; old `#service-area` ("Window Replacement in Fayetteville") removed.
  - **Check the Frame Before You Order** (`#planning`) and **Residential Window Replacement** (`#residential`) expanded with installed prices and deeper owner-voiced craft details.
  - Added **Commercial Window Replacement & Installation** (`#commercial`) with 4 searched commercial job types + prices, expanded **Apartment Window Replacement** (`#rental-properties`) with 4 apartment window types + prices, and added **How Much Can New Windows Save on Heating & Electric Bills?** (`#energy-savings`) with DOE/ENERGY STAR benchmarks and the low-E/NFRC callout moved out of `#materials`.
  - **December 11 photo and footer update:** Added four distinct WebP images each to Commercial and Apartment, with descriptive alt text and ImageObject markup. [Photo sources and originals](docs/photo-sources.md) cover two Pexels photos and six built-in ImageGen visuals. Removed the footer emblem’s white CSS backplate. Build passed. Verified the cards at 1440 and 375 pixels with no horizontal overflow and checked all 19 content placements for duplicate photos.
- Chris supplied Beverly Hills Elite Custom Cabinets as the reference for the hero's copy. Fayetteville now leads with two-window and phased jobs and includes four headed attributes inside the hero. They cover the local installed vinyl price range, prioritizing windows with Now, Next, Later, keeping or replacing trim, and trying the windows at handoff.
- [Logo #1 original](docs/assets/logo-option-1-warm-original.png), [logo #2 original](docs/assets/logo-option-2-blue-original.png), [transparent logo #2 cutout](docs/assets/logo-option-2-cutout.png), [site WebP emblem](public/images/fayetteville-window-logo.webp) and [96 × 96 favicon](public/favicon.png). ImageGen extracted the angled blue window emblem from the graph-paper artwork. The header has a live-text wordmark.
- ImageGen edit prompt: “Background extraction of the supplied Fayetteville logo #2. Return only the original single angled blue window EMBLEM above the words, centered on transparent canvas. Remove graph-paper background and all wordmark text. Carefully preserve the exact dark navy externally angled trapezoid, thin white inset border, the two diagonal white reflections, the blue gradient direction, proportions, tilt, edge geometry and colors. Make the navy, blue and white foreground fully opaque, background fully transparent. No redraw or added styling, shadows, shine, surrounding border, backdrop, symbols or lettering. Leave a little transparent padding.”

## Verified in preview

- `npm run build` generated the homepage, robots and sitemap. The built HTML has one H1, unique title and description, canonical URL, preview noindex and Organization, Service and ImageObject markup.
- Inspected the preview at 1440 × 900 and 375 × 812. The desktop form fits in the first viewport. On mobile the form stacks below the introduction. Checked no horizontal overflow at either size. Verified all four photo placements load and have distinct WebP content and descriptive alt text.
- Mocked the GHL endpoint and passed first and repeat requests, configuration and input errors, and storage before the website-form tag is re-applied. Real calls and SMS delivery are pending. Astro 7.4.14 passed build with separate dependencies. npm reported four moderate entries in the SVG optimizer chain via css-what. The site uses WebP photographs and does not accept SVG uploads.
- The local SEO installer passed its static check. Independent Codex instruction discovery and final Projects sidebar registration remain pending until closeout.

## Launch

- Confirm the logo #2 direction with Chris at design review. Verify the logo and dedicated 96 × 96 favicon on the canonical domain at launch.
- The four window-style cards use licensed photographs with linked credits. The vinyl, fiberglass and wood cards have generated frame detail images. A video slot awaits suitable footage.
- Chris ran the December 10 Fayetteville city Keyword Planner search. The results table loaded even with the ad-blocker notice present. The city-targeted Avg. monthly searches column reported 10 to 100 for `window replacement`, `residential window replacement`, `commercial window replacement`, `commercial window installation`, `apartment window replacement`, `double hung window replacement` and `picture window replacement`. The earlier city-named query is a separate observation. Keep close variants separate and confirm partner scope before advertising commercial or storefront work.
- When Chris authorizes launch, finish standalone project placement and sidebar registration, confirm the local SEO playbook, then connect Pages, production DNS and Search Console. Set `PUBLIC_SITE_INDEXABLE=true` when the canonical homepage is ready.
- Price a Fayetteville-area number before purchase approval. Configure and verify the Voice AI inbound route, business-specific post-call SMS and the real phone in the sticky header. Agent and phone IDs remain unassigned.
- Set `GHL_TOKEN` as an encrypted Pages secret and add the verified `GHL_LOCATION_ID` and `GHL_LEAD_DETAILS_FIELD_ID`. The existing portfolio website-form workflow ID is `f8b76663-66c8-4cc9-82a9-f47d41bb1491`. Check actual first and repeat SMS delivery before switching on `PUBLIC_LEAD_FORM_ENABLED`, and recheck on the custom domain.
