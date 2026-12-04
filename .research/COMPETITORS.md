# Rodas revamp: competitor research (2026-12-04)

Method limits (read first)
- Real Google rankings could NOT be pulled (Bing headless geolocates to wrong cities; no SERP API). The SEO set below is the independent (non-directory) sites that surfaced most across web searches for the four queries. Treat as "who shows up for these terms", not verified positions.
- Garcia's Landscaping (garciaslandscapingllc.com, shows for retaining walls) blocked headless browser (Cloudflare challenge); swapped for Emerald Landscapes.
- Colour hexes only partly extracted (computed text/bg); other palette notes are read off screenshots (approximate, marked ~).
- Screenshots: ~/aa-work/rodas-revamp/shots/ (NAME-d.png 1440 full page, NAME-m.png 390 full page, NAME-d-hero.png / NAME-m-hero.png first viewport). Sites: rodas, hollandia, lakeshore, rose, hoffman, decor, blount, urban, roots, momsdb. Only hollandia, lakeshore, decor, blount, momsdb were studied closely. rose, hoffman, urban, roots shot but only skimmed.

## 1. SEO set
| Site | Title tag | H1 | Nav / page set | Home words | Service pages | Schema | Notes |
|---|---|---|---|---|---|---|---|
| rrrlawn.com (RRR Lawn & Landscape) | Grand Rapids Landscape Design & Hardscaping \| RRR Lawn | Grand Rapids Landscape Experts | Services menu, Galleries, Before & After, About, Service Areas, Testimonials, Blog, Contact | ~1,580 | Landscape design, hardscaping, patios, retaining walls, yard drainage, outdoor kitchen, bed management, seasonal color, commercial | LocalBusiness/HomeAndConstructionBusiness, Organization, WebSite, BreadcrumbList, OfferCatalog/Service, OpeningHours, GeoCoordinates | "design-build", "since 2006", Ada, Cascade; dedicated Before & After page; blog; meta desc names towns |
| bernallandscape.com (Bernal Landscape Mgmt) | Bernal Landscape Management \| Landscaper in Grand Rapids, MI | Landscaping Services in Grand Rapids & West Michigan | Home, About, Reviews, Gallery, Service Areas, Contact (services pages in sitemap) | ~960 | 13+: landscape design & install, retaining-wall-construction, paver-patio-installation, concrete, lawn maintenance, snow, sod, tree service/removal, leaf cleanup, yard drain, french drains, mulching | FAQPage, HomeAndConstructionBusiness, Organization, WebSite | Home has FAQ block + schema; one URL per service; "family owned" |
| grandrapidslawnservice.com (GR Reliable Lawn & Snow) | Professional Lawn Care & Snow Removal in West Michigan \| GR Reliable Lawn & Snow | GR Reliable Lawn Service. | Our Story, Services, Service Areas, Contact, Pay Bill | ~460 | /mowing-{city}-mi and /snow-plowing-{city}-mi for Grand Rapids, East GR, Wyoming, Walker, Kentwood, Allendale, Grandville... | None found | Per-city x per-service pages (programmatic); no schema yet still surfaces for lawn care |
| emeraldlandscapesinc.com (Emerald Landscapes) | Grand Rapids Landscaping Company \| Emerald Landscapes | Custom Outdoor Living, Built to Elevate Your Home | About, Services, Landscaping & Design, Hardscapes, Lighting, Commercial maintenance, Commercial snowplow, Irrigation, Lawn Installation, Blog, Gallery | ~670 | landscaping-design, hardscaping, lighting, irrigation, lawn-installation, commercial x2 | WebPage/WebSite/Breadcrumb only (no LocalBusiness) | Title has the exact query "Grand Rapids Landscaping Company" |
| hisworkmanshiplabor.com (His Workmanship) | Rock Removal - Grand Rapids MI - His Workmanship Landscaping (GR hub: Landscapers and Movers - Grand Rapids MI) | none (H2 only) | No nav; /cities/{city}/landscaping/{service}/ tree | ~930 (rock removal page) | Rock removal, retaining wall installation, etc., repeated for each of dozens of cities | WebPage, Organization, VideoObject, FAQPage, Breadcrumb | Programmatic city x service pages; only site found targeting tear-out/rock removal; prices in copy ($120/hr for 2, ~$580 small rock removal); FAQ + video |

Client for comparison: rodaspremierlandscaping.com. Title "Rodas Premier Landscaping - Lawn Care, Landscaping & Snow Removal | Grand Rapids, MI"; H1 "A premier lawn, year-round."; ~610 words; zero JSON-LD; 7 pages total.

## 2. Design set
Local (West Michigan): Lakeshore Customs, Hollandia. Nationwide: DECOR, Blount Designs, Mom's Design Build.

| Site | Hero | Type (computed) | Palette | Projects | Nav / mobile | CTA | Reviews / areas | Worth borrowing |
|---|---|---|---|---|---|---|---|---|
| lakeshorecustoms.com (Holland/Traverse City MI) | Full-bleed autoplay drone video, dark overlay, left-aligned H1 over it | Serif display "collier" 70px/500, cream rgb(222,211,202); body sans "degular" 19px/500 | Near-black ~#0f1010 sections, cream text, brown rgb(47,31,18) on light grey rgb(241,243,242) | Dark section, 3 tall image cards with staggered vertical offset, category label + serif title + outline button; separate "Our Work" page; VR walkthrough band | Minimal 4 items + outlined Contact; mobile = logo + hamburger, hero CTA full-width | Outlined rectangle "Begin Your Project ->" bottom right | Not seen on home | Staggered cards; one confident H1; video hero; 2-line process pitch (2D/3D/VR) |
| hollandiaoutdoors.com (Holland MI) | Framed (inset) photo with thin-weight caps headline over dark textured page | Jost 300 57px, tracking 5px, caps; body serif | Charcoal ~#333 textured bg, white type, purple/green only in logo | Alternating 50/50 rows: big photo one side, "COMMERCIAL / DESIGN & BUILD" label + Discover outline button | Wide-tracked caps nav (Residential, Commercial, Inspiration, About, Service Areas), outlined Contact; ~20 city pages in menu | Outline "Contact", "Discover" | Service-area city list in nav | Night-lit project photography; per-city links; split rows |
| decorbuilt.com (Utah) | Full-bleed rotating slideshow (6 slides, arrows + progress pills), caption bottom-right naming the project | Outfit 200-300 weight (36px H1), body Geist; very light weights | Soft grey ~#dcdedf bg, slate rgb(66,73,76) type, white cards, grey-green footer | 3 recent project thumbs + "View portfolio"; stats strip (years, Best of Houzz, rating) | Only Call Us + Contact pills + round hamburger; full overlay menu | Outline pill "Call Us"/"Contact"; closing card "Let's design your outdoor sanctuary" | Houzz rating counter, service-city list in footer | Hamburger-only nav, project-name caption on hero, stat counters, restraint (very little text) |
| blountdesigns.com (Dallas) | Full-bleed photo, dark gradient, H1 bottom-left, glass review card bottom-right with name + 5 stars | Plus Jakarta Sans 500, H1 42px, H2 56px; body sans | Cream rgb(245,241,229) + white, steel blue rgb(86,121,148) buttons, charcoal #121212 | 3x3 service tiles (aerial photos + label), then project cards 1 large + 2 tall with titles/tags; "Areas We Serve" text list | Top nav 7 items, white "Schedule a Design Consultation" + blue Call button | Two buttons: white solid + blue with arrow | Review card in hero, video testimonial block, builder/architect logo strip, areas list | Glass review card in hero, logo strip, large video testimonial, "trusted by" row |
| momsdesignbuild.com (Minnesota) | Full-bleed drone video, centered ultra-light caps H1 "BUILD YOUR LEGACY", est. 1993 line | Futura PT 300 96px caps tracking 7.7px; body Proxima Nova | White nav, aqua rgb(0,174,199) accent, dark video overlay | Portfolio first in nav; homeowner portal; per-city service area dropdown | Wide caps nav, solid aqua CTA, side tab; mobile = logo, search, hamburger, stacked buttons | Outline + solid aqua pair | "Minnesota's most awarded" claim, city dropdown (Minneapolis, Edina, ...) | Award/est. line under hero, portfolio-first nav, city pages |

Also screenshotted, not studied in depth: Rose Landscape (GR; centered logo, busy header, uppercase Jost, tabs Landscaping/Hardscapes/Snow, $130 leaf pickup promo button), Hoffman Landscapes (CT; Figtree 700, green rgb(8,52,32)), Urban Landscape (CA; Jura caps 100px), Roots Landscape (PA; Cormorant Garamond).

Pattern across all five: photo-led first screen, no gradient blobs, no badge pill above H1, one display font with one sans, restrained palette, nav that shrinks to a few items or a hamburger, project photography does the selling.

## 3. Client site page set (read-only)
app/: home, /services (single page), /gallery (grid + VideoShowcase), /reviews, /service-area (single page), /about, /contact, /privacy, /api/contact. No per-service pages, no per-city pages, no project/before-after pages, no blog, no FAQ, no JSON-LD anywhere (grep for ld+json: none). Metadata is set per page. Hardscape/tear-out/rock/retaining walls are not top-level on the home: H1 is "A premier lawn, year-round." and hero photo is two guys digging near a boulder. Reviews = 3 text cards.

## 4. What top sites do that this site does not
SEO (most valuable first)
1. One URL per service, esp. retaining walls, landscape tear-out/removal, river rock & boulder beds (Bernal, RRR, His Workmanship). Client has none; tear-out is the money service and has zero indexable page.
2. LocalBusiness/HomeAndConstructionBusiness JSON-LD with address/geo/hours/areaServed, plus Service and FAQPage (Bernal, RRR). Client has none.
3. Per-city pages (GR Reliable: mowing-walker-mi etc.; His Workmanship; Mom's/Hollandia city menus). Client has one /service-area page.
4. Title and H1 carry the money keywords ("Grand Rapids Landscaping Company", "Landscape Design & Hardscaping"). Client title leads with brand + lawn care; H1 has no keyword or city.
5. FAQ blocks with real prices/ranges and process (Bernal, His Workmanship). Client has none.
6. Before & After page and project galleries with captions (RRR). Client gallery is a plain grid.
7. Thicker home copy (RRR ~1,580 words, Bernal ~960 vs client ~610).
8. Blog (RRR, Emerald).

Design (most valuable first)
1. Project photography as the hero (full-bleed photo or video of finished beds/walls); client hero is a small boxed photo of people digging.
2. Project cards with names/locations/scope, large + tall mix (Blount, Lakeshore, DECOR).
3. Hardscape/tear-out given top billing in services and nav, mowing demoted.
4. Fewer words, one type system, much more whitespace (DECOR, Lakeshore).
5. Review shown as a glass card in the hero or video testimonial with name (Blount); client floats one anonymous quote.
6. Trust strip: years, awards, rating counter, partner logos (DECOR, Blount).
7. Process section (design -> build) and a single clear consult CTA.
8. Vertical video used as video, not a row of players with raw controls (Lakeshore, Mom's use hero video).

## 5. Looks AI-generated, avoid (current client site)
- Pill badge above H1 ("Serving Grand Rapids & West Michigan") with location icon.
- Radial gradient blobs / glow in the navy-teal hero, plus gold gradient text on one word of the H1 ("year-round").
- Hero stat row "5.0 / 9+ / Year-Round" in gold serif; "Year-Round" wraps to two lines.
- Eyebrow label on every section ("Why Rodas Premier", "See us in action", "Reviews").
- Boxed rounded hero photo with floating review card; rounded-corner everything with soft shadows.
- Icon-in-pale-circle 2x2 feature grid (Locally owned, Licensed & insured, 5.0-star, Customized) with generic copy.
- Generic copy: "We're not a faceless franchise", "Premium lawn care... treats your yard like its own", "Complete property care, all year long", "Trusted by neighbors across West Michigan".
- Three-column review cards with anonymous quotes; claim "5.0-star" with no source or count.
- Every section a centered H2 + subtitle + row of cards.
- Raw native video controls (play, mute, three-dot menu) visible on the vertical clips.
- Cookie banner overlapping hero on first paint.
- EB Garamond + Inter pairing over teal/gold, a very common template combination.
