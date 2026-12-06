# Home page

The home page (`/`) introduces StratEdge's two sides, software and digital
marketing, shows the services, the clients and ends on a call to action.
It is prerendered at build time: no data is fetched in the browser.

## Sections, top to bottom

| Section | Component | Styles |
| --- | --- | --- |
| Hero: software and marketing halves with a draggable edge | `EdgeHero` (+ `MarketingBrowser`) | `edge-hero.css` |
| Our services: autoplaying showcase with a demo scene per service | `ServiceShowcase` (+ `ServiceScene`) | `services.css` |
| Our clients: 3D logo carousel | `ClientCarousel` | `clients.css` |
| Get a free consultation: the typing keyboard | `ClosingCta` | `closing.css` |
| Scroll reveals for every `[data-reveal]` element | `RevealObserver` | `home.css` |

`app/page.tsx` only loads the data and puts these sections in order.

## Files

```
app/page.tsx                    route: loads data, composes the sections
app/(home)/                     route group, so there is no /home URL
  _components/
    EdgeHero.tsx                hero, slides and the draggable edge
    MarketingBrowser.tsx        the marketing frame (search, ads, Instagram, video) drawn in HTML
    ServiceShowcase.tsx         tabs, service list, captions, autoplay
    ServiceScene.tsx            one animated demo per service (web, app, billing, ERP, SEO, social, ads, video)
    ClientCarousel.tsx          cover-flow carousel of client logos
    ClosingCta.tsx              keyboard that types requests; its Enter key books a demo
    RevealObserver.tsx          runs useRevealOnScroll
  _hooks/
    useAutoCarousel.ts          autoplay state shared by the hero, services and clients
    useEdgeDrag.ts              the hero's draggable edge
    useTilt.ts                  mouse tilt on the services stage
    useRevealOnScroll.ts        fades sections in as they scroll into view
  _services/home.service.ts     every piece of home page content (see below)
  _types/home.types.ts          home page types
  _styles/                      tokens.css (colours, fonts, easing), home.css, one file per section
```

Shared code it uses: `hooks/usePrefersReducedMotion.ts` and the readers in
`services/` (portfolio, client logos, service items, site images, blogs).

## Where the content comes from

All content is read in `app/(home)/_services/home.service.ts`:

- **Hero:** each slide pairs a real portfolio project (from
  `services/portfolio.service.ts`) with a marketing page: a Google search
  listing, a search ad, the Instagram profile or a video. The hero headline
  and leads were written for this design.
- **Instagram posts:** `INSTAGRAM_POSTS`, images in
  `public/images/home/instagram/`. To show newer posts, replace the images
  (3:4, about 465×620, WebP) and update the list.
- **Services:** titles, descriptions, links and icons from
  `services/serviceItems.service.ts`. `laneServices` decides which lane
  (software or marketing) each service is in and which scene it plays.
- **Scenes:** portfolio screenshots, StratEdge's search listing and ad
  extensions, Instagram posts and site images. **The billing scene's bill is
  sample data** (`getSampleInvoice`), not a real invoice.
- **Clients:** logos from `services/clientLogos.service.ts`. When a client is
  also in the portfolio, its name is spelled as there and a "Visit website"
  link is added.
- **Closing call to action:** title, text and links from the live site; the
  four typed requests (`prompts`) were written for this design, one per
  service.

## How it behaves

- **Autoplay without timers.** The hero, services and clients carousels move
  on when a CSS progress animation ends (`onAnimationEnd`). Pausing just sets
  `animation-play-state: paused`. They pause off-screen, on mouse hover and
  on keyboard focus.
- **Hidden controls.** Each carousel has pause / previous / next buttons that
  stay invisible until a keyboard user tabs to them. This keeps the page
  clean and still lets anyone stop moving content (WCAG 2.2.2).
- **Hero edge.** Drag the edge (or use the arrow keys on it) to show more of
  one side. The position is a CSS variable, `--edge`, so dragging never
  changes layout.
- **Service tabs.** `/#software` and `/#marketing` open the matching tab;
  the hero's "All … services" links use them.
- **Keyboard CTA.** The keyboard types one request, presses Enter, shows
  "Sent", then types the next. The Enter key is the real "Book a free demo"
  link.

## Rules to keep

- Animate only `transform` and `opacity`. Put animations inside
  `@media (prefers-reduced-motion: no-preference)` so the base styles are
  the finished, still state.
- One `h1` (the hero title). Sections use `h2`, services `h3`.
- Images use `next/image` with alt text; decorative ones use `alt=""`.
- `pnpm build` must list `/` as static (○).

## Values that must change together

| If you change | Also change |
| --- | --- |
| `MIN` / `MAX` in `useEdgeDrag.ts` | the frame positions in `edge-hero.css` (`.edge-showcase`) |
| `SERVICE_MS` in `ServiceShowcase.tsx` | the scene animation timings in `services.css` |
| the service titles in `serviceItems.service.ts` | `laneServices` in `home.service.ts` (it throws at build time if a title is missing) |

## Checking a change

1. `pnpm lint` and `pnpm build`.
2. `pnpm dev` and look at `/` at desktop and phone widths.
3. Turn on "reduce motion" in the OS: nothing should autoplay, and all
   content should still show.
4. Tab through the page: every carousel can be paused from the keyboard.
