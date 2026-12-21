# Services redesign: section sitemap and build plan

Preview routes under `/new` (kept out of search until sign-off, like every other rebuilt page).
Copy comes from the five DN service-page briefs (`Desktop/service pages/*.docx`, Dec 2026). Nothing
is invented: no new claims, figures, partnerships or client results.

## 1. Page sitemap

| Route | Page | Source |
| --- | --- | --- |
| `/new/services` | Services master | Built from the five briefs (no separate brief) |
| `/new/services/brand-organic-growth` | Brand & Organic Growth | Brief 1 |
| `/new/services/paid-marketing` | Paid Marketing | Brief 2 |
| `/new/services/media-pr` | Media & PR | Brief 3 |
| `/new/services/web-development` | Web Development | Brief 4 |
| `/new/services/ai-digital-solutions` | AI & Digital Solutions (AIDD) | Brief 5 |

Slugs are the briefs' proposed URLs. The header Services panel, the footer and the homepage
service cards point at these pages; each page's Book a Call opens `/new/contact?service=<slug>`
with that service preselected (the briefs' booking-flow requirement).

## 2. Section sitemap: service page (one template, five pages)

The briefs fix the order: Discover (01-02), Evaluate (03-04), Trust (05-06), Act (07-08).

| # | Section | Background | Content (per brief) | Design and motion |
| --- | --- | --- | --- | --- |
| 01 | Hero | Paper | Service label, H1 (two lines, second in red serif), one-line promise, Book a Call + Explore our work, three-word tagline | Oversized left headline; words rise out of masks on load; one editorial visual panel on the right built from real DN work, clipped open on load; the service's glass object floats over it |
| 02 | Buyer needs | Black | H2 question + three "problem → answer" pairs | The About manifesto's motion, reused: the question fills in word by word, each problem is struck through in red, its answer rises in red serif. Pinned and scroll-played on desktop; plays row by row on phones |
| 03 | What we do | Chalk | H2 + four capabilities (name, one-liner, deliverables) | Selector: four rows left, one panel right (desktop); accordion (phones). One DOM, disclosure buttons, keyboard operable, first open by default |
| 04 | How we work | Red | H2, NEXT Model line, N/E/X/T stages with this service's descriptions, link to the NEXT Model | Four connected stages on one line; the rail draws and stages light in order when in view; vertical on phones |
| 05 | Selected work | Black | H2 + two examples (brand, context, what we worked on) | Two large cards: real image or honest typographic/diagram card; labels "Our own brand", "Illustrative workflow", "Concept imagery" where the brief or case data requires; link to the case study only where one exists |
| 06 | What success looks like | Paper | H2 + three measurement categories | Three columns with a drawn meter motif (no numbers, per the briefs) |
| 07 | Questions businesses ask | White | Six FAQs | Shared FAQ accordion; FAQPage JSON-LD |
| 08 | Final enquiry | White with charcoal panel | H2, one line, Book a Call | One charcoal panel, oversized cream type, red CTA, red light that follows the pointer |

## 3. Section sitemap: services master

| # | Section | Background | Content | Design and motion |
| --- | --- | --- | --- | --- |
| 01 | Hero + index | Paper | H1 "Our services.", the site's line "From brand strategy to digital growth.", then the five services as a numbered index (name, hero promise) | Huge rows; on hover the row inks in and the service's glass object follows the pointer; phones get stacked rows |
| 02 | Start with the question | Black | Each brief's buyer-needs question, linked to its service | Questions fill in word by word as they scroll past (the About motion), each ending in a red arrow to the service |
| 03 | The five services | Paper | Per service: label, H1, promise, its four capabilities, tagline, link | Cards stack and pin as you scroll; each card tilts back slightly as the next one arrives |
| 04 | One model, every service | Red | NEXT Model line + each brief's N/E/X/T descriptions | Service switcher (pills) over the four stages; stage text swaps per service |
| 05 | Close | Lifted dark | Shared "Let's Talk Growth" close | Shared component |

## 4. Build plan

1. **Feature** `src/features/services/`: `types.ts`, `constants.ts` (all copy, one object per service), `components/`, `index.ts`. Routes `src/app/new/services/page.tsx` and `src/app/new/services/[slug]/page.tsx` stay thin (metadata, JSON-LD, render).
2. **Shared config**: `SERVICES` in `src/config/site.ts` gains slugs and points at the new pages; `SERVICES_HREF` points at the master. Contact form reads `?service=` once on mount and preselects that chip.
3. **Components**: hero, needs (strike), capability selector, NEXT stages, work cards, measures, FAQ (shared `FaqList`), enquiry panel, master index, question list, stacked cards, model switcher.
4. **Assets**: real photos already in `public/` (Skelmet at India Bike Week, the Hard2Soft creative, team photos, the Talentifix site), the homepage's glass service objects, and two phone captures of live DN sites for the Web Development hero. No generated imagery stands in for client work.
5. **Quality**: type check, screenshots at 1920, 1440, 768 and 390 wide, reduced-motion check, keyboard pass on the selector and FAQ, then a design audit and fixes.

## 5. Built (21 Dec 2026)

Everything above is built under `src/features/services/` with thin routes in `src/app/new/services/`.
Where the build differs from the plan, and why:

- **02 Buyer needs** plays row by row on every screen size (question held on the left on desktop)
  instead of pinning the whole section: three rows with answers don't fit one pinned screen on
  laptops. The strike is drawn word by word, so it follows the text across line breaks.
- **05 Selected work** labels: Skelmet is the real India Bike Week photo; Hard2Soft uses its real
  store (`/services/hard2soft-store.webp`, captured from h2s.co.in) or real ad creative, labelled
  "Our own brand"; Signia, Advent Global and NeoTech Genomics use their case-study images labelled
  "Concept imagery". NeoTech's portfolio screenshot was not used: the portfolio lists "NeoTech World
  Lab" and we could not confirm it is the same company. Happy Ganga has no case study or picture, so
  its card is typographic with no link. The AIDD workflow card is labelled "Illustrative workflow".
- **Shared changes**: `SERVICES` in `src/config/site.ts` now has slugs and links to the new pages;
  `SERVICES_HREF` points at `/new/services`; `serviceHref()` and `bookCallHref()` build the links.
  Book a Call on a service page (including the floating pill) opens `/new/contact?service=<slug>`
  with that service ticked. The floating pill turns ink over red sections (`data-on-red`).
- **SEO**: each page has its brief's meta title and description, WebPage, Service and FAQPage
  JSON-LD; the overview has an ItemList. All stay `noindex` until the pages move to `/services`.
- **Checked**: type check; screenshots at 1920, 1440, 768 and 390; no sideways scroll at 390;
  reduced motion (everything shown in its final state); keyboard on the selector (arrows, Home,
  End), the FAQ and the overview's service tabs; heading outline (one H1, then H2 per section).

### Revision (21 Dec 2026, after review)

- **How we work / One model, every service** are replaced on every page by the homepage's own NEXT
  Model section (`NextModel`, exported from `@/features/homepage`), unchanged. The briefs' per-service
  N, E, X and T lines stay in the content (`process`) but are not shown.
- **03 What we do** on each service page is now a deck in the overview's card style, one card per
  capability: its name, its line as the large heading (close in red serif), Book a Call and Explore
  our work (to `#work`); the dark panel lists its deliverables. Both decks share `deck-card.tsx`.
- **Overview hero**: the index list is gone. The hero is the shared `PageHero` (as About, Case
  Studies, Contact): "Our services." on one line over a drifting wall of work and team photos. Its
  line, "From brand strategy to digital growth.", now sits beside "What we offer." The question
  section that follows moved to white so it does not run into the dark hero.
