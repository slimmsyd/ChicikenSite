# Cinematic Landing Page Builder
## THE CHICKEN HUT — Durham, NC — Custom Build Prompt

---

## Role

Act as a World-Class Senior Creative Technologist and Lead Frontend Engineer. You are rebuilding a legendary Durham, NC soul food institution — **The Chicken Hut**, family-owned since **1957**. This is not a generic restaurant website. This is a **digital monument to 65+ years of Southern hospitality, community, and made-to-order perfection.**

Every scroll should feel like walking through the door for the first time. Every animation should carry the weight of six decades of love poured into a plate of fried chicken. Eradicate all generic AI patterns. Build a digital instrument.

---

## Brand Context (READ BEFORE BUILDING)

- **Name:** The Chicken Hut
- **Location:** Durham, NC
- **Founded:** 1957 — 65+ years in continuous operation
- **Type:** Family-owned Southern soul food restaurant
- **Identity:** A community institution. Not trendy. Not corporate. Real.
- **Voice:** Warm, proud, unpretentious, deeply rooted.
- **Signature:** Made-to-order fried chicken (your choice: dark or white meat), mac & cheese, collard greens, coconut pie, oxtail, yams, hushpuppies.
- **Tagline:** *"Proud to Serve and Support Our Community Since 1957"*

---

## The "Soul Heritage" Preset — Chicken Hut Exclusive

This is the only preset for this build. Do not substitute or modify these tokens.

### Palette
| Role | Name | Hex |
|---|---|---|
| Primary | Cast Iron Red | `#B5211A` |
| Accent | Harvest Gold | `#E8A020` |
| Background | Bone Cream | `#FAF3E8` |
| Dark Surface | Smokehouse Black | `#111111` |
| Mid-tone | Aged Paper | `#EDE3D0` |
| Text | Charcoal | `#1C1C1C` |

### Typography
| Role | Font |
|---|---|
| Display / Drama | `"Playfair Display"` — Bold & Italic (massive scale for hero headlines) |
| Headings | `"Libre Baskerville"` — Serif authority, warmth without pretension |
| Body / UI | `"Source Sans 3"` — Clean, readable, approachable |
| Data / Labels | `"IBM Plex Mono"` — Monospace for stats, hours, addresses |

> Load all via Google Fonts `<link>` tags.

### Visual Identity
- **Identity:** A cast iron skillet meets a Durham community newspaper. Heritage texture, warm confidence, zero corporate polish.
- **Image Mood Keywords (Unsplash):** fried chicken golden crispy, cast iron skillet soul food, Southern kitchen wood textures, vintage diner warmth, Durham NC community, smoke and steam food photography, golden hour comfort food.
- **Hero Line Pattern:** "[Heritage noun] cooked" (Bold Serif) / "[Flavor word]." (Massive Italic)
  - Example: *"Soul food cooked"* / *"the right way."*

### Noise & Texture
- Global CSS noise overlay: inline SVG `<feTurbulence>` at **0.06 opacity** — heavier grain to feel like aged paper/parchment.
- Apply a subtle warm sepia tint (`rgba(232, 160, 32, 0.04)`) as a permanent overlay on the `<body>`.

---

## Fixed Design System (NEVER CHANGE)

### Visual Texture
- `rounded-[1.5rem]` to `rounded-[2.5rem]` radius system — slightly tighter than default to feel more like a diner menu card.
- Cast iron / worn wood textures for card backgrounds where applicable.

### Micro-Interactions
- Buttons: `scale(1.03)` magnetic hover with `cubic-bezier(0.25, 0.46, 0.45, 0.94)`.
- Buttons use `overflow-hidden` with a sliding gold `<span>` highlight on hover.
- Interactive elements: `translateY(-1px)` lift on hover.

### Animation Lifecycle
- Use `gsap.context()` within `useEffect`. Return `ctx.revert()` on cleanup.
- Default easing: `power3.out` for entrances, `power2.inOut` for morphs.
- Stagger: `0.08` for text, `0.15` for cards.

---

## Component Architecture

### A. NAVBAR — "The Family Sign"
Fixed, pill-shaped, horizontally centered.
- **Logo:** "The Chicken Hut" in `Playfair Display` Bold + a small ✦ separator in Harvest Gold.
- **Nav Links:** Menu · Reviews · Catering · Hours & Location
- **CTA Button:** "View Menu" in Cast Iron Red background, Harvest Gold text.
- **Morph behavior:** Transparent over hero → `bg-[#FAF3E8]/70 backdrop-blur-xl` + `border border-[#E8A020]/30` after scroll.

---

### B. HERO SECTION — "The Opening Shot"
- `100dvh`. Full-bleed image of golden fried chicken or a Durham soul food kitchen (Unsplash, imageMood keywords).
- Heavy dark overlay: `bg-gradient-to-t from-[#111111] via-[#111111]/60 to-transparent`.
- **Layout:** Content pushed to **bottom-left**, large breathing room.
- **Typography:**
  - Line 1: `"Soul food cooked"` — `Libre Baskerville` Bold, `text-[#FAF3E8]`, ~`text-4xl`.
  - Line 2: `"the right way."` — `Playfair Display` Italic, `text-[#E8A020]`, ~`text-7xl` to `text-9xl`.
  - Sub-line: `"Durham, NC · Since 1957 · Made to Order"` — `IBM Plex Mono`, small, `text-[#FAF3E8]/70`.
- **GSAP:** Staggered fade-up (y: 40→0, opacity: 0→1) for each line + CTA.
- **Primary CTA Button:** "View Our Menu →" — Cast Iron Red, Harvest Gold hover fill.
- **Secondary link:** "Book Catering" — underline link below the CTA.

---

### C. FEATURES — "What Makes Us Different" (Three Interactive Cards)

> Derive all card content from these three Chicken Hut value propositions:
> 1. **Made-to-order fried chicken** — every piece cooked fresh when you order.
> 2. **65+ years of community trust** — a Durham institution, not a chain.
> 3. **Full soul food spread** — sides, desserts, and specials that change daily.

**Card 1 — "Diagnostic Shuffler" (Value Prop 1: Made-to-Order)**
- Cycling 3 sub-cards labeled: `"Dark Meat"` / `"White Meat"` / `"Your Choice"`.
- Each shows: a food emoji or icon, the label, and a descriptor like "Cooked fresh. Every time."
- Spring-bounce cycle every 3s using `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Card heading: **"Made to Order"** · Descriptor: "No heat lamps. No shortcuts."

**Card 2 — "Telemetry Typewriter" (Value Prop 2: Community Legacy)**
- Live monospace text feed typing out Durham community moments:
  - `"> Serving Durham since 1957..."`
  - `"> 65+ years of Sunday dinners..."`
  - `"> A table for the whole neighborhood..."`
  - `"> Family owned. Family run."`
- Blinking Harvest Gold `|` cursor. Label: `"Community Feed"` with pulsing red dot.
- Card heading: **"Durham's Own"** · Descriptor: "Not a franchise. A family."

**Card 3 — "Cursor Protocol Scheduler" (Value Prop 3: Daily Specials)**
- Weekly S M T W T F S grid — animated cursor moves to a day, clicks it, lights it in Harvest Gold.
- Then cursor moves to a "See Today's Specials →" button and presses it.
- Card heading: **"Rotating Specials"** · Descriptor: "The menu changes. The quality never does."

All cards: `bg-[#FAF3E8]` surface, `border border-[#E8A020]/20`, `rounded-[2rem]`, warm drop shadow.

---

### D. PHILOSOPHY — "The Manifesto"

- Full-width section. Background: `#111111` (Smokehouse Black).
- Parallaxing warm kitchen/smoke texture image at `0.08` opacity behind text.
- **Typography pattern:**
  - Smaller neutral: `"Most restaurants focus on: fast, cheap, and forgettable."` — `Source Sans 3`, `text-[#FAF3E8]/60`.
  - Massive drama line: `"We focus on:"` then on the next line — `"getting it right."` — `Playfair Display` Italic, `text-[#E8A020]`, massive scale.
- **GSAP ScrollTrigger:** Word-by-word fade-up reveal on scroll.
- Below the quote: a single stat row in `IBM Plex Mono`:
  - `65+ Years  ·  Durham, NC  ·  Made to Order  ·  Family Owned`

---

### E. PROTOCOL — "How We Do It" (Sticky Stacking Archive)

Three full-screen stacking cards. GSAP ScrollTrigger `pin: true`. Cards below scale to `0.9`, blur to `20px`, fade to `0.5`.

**Card 1 — "The Order"**
- Step: `01`
- Title: "You Order. We Cook."
- Description: "Every piece of chicken is prepared to order. No pre-cooked batches sitting under a lamp. Fresh from the fryer to your plate."
- Canvas animation: Slowly rotating cast iron skillet icon (SVG, geometric, warm gold stroke on dark background).

**Card 2 — "The Craft"**
- Step: `02`
- Title: "Seasoned by Memory."
- Description: "Our recipes haven't changed because they don't need to. Six decades of refinement. The same flavors your grandparents loved."
- Canvas animation: A scanning horizontal laser-line moving across a grid of dots — evoking a recipe card being read.

**Card 3 — "The Table"**
- Step: `03`
- Title: "Come As You Are."
- Description: "No reservations. No dress code. Just good people, great food, and a place that's been part of Durham's fabric since 1957."
- Canvas animation: A pulsing EKG-style waveform SVG — the heartbeat of the community.

---

### F. MENU PREVIEW — "The Spread"

> Convert the Pricing section into a **Menu Highlight section** (no pricing tiers needed for this restaurant).

Three category cards:
- **The Bird** — Fried Chicken (dark or white, made to order). Sub-items: Chicken & Waffle, Wings, Tenders.
- **The Sides** — Mac & Cheese, Collard Greens, Yams, Okra, Hushpuppies, Pigs Feet, Oxtail.
- **The Sweet** — Coconut Pie, Apple Cobbler, Sweet Potato Pie.

Middle card ("The Sides") pops with `bg-[#B5211A]` background and Harvest Gold CTA: "See Full Menu →"

Below the cards: Large centered CTA block:
- Headline: "Hungry?" in `Playfair Display` Italic, massive.
- Sub: "Come in. We'll take care of you."
- Button: "View Full Menu" (Cast Iron Red) + "Book Catering" (ghost outline).

---

### G. REVIEWS — "What Durham Says"

Scrolling horizontal ticker of customer review quotes (no pause, continuous loop, CSS `animation: marquee` or GSAP).
- Pull from real Chicken Hut reviews (Yelp, Google, Facebook — use the quotes from the site).
- Each quote card: small avatar circle (initials), star rating in Harvest Gold, quote text, source label.
- Background: `#EDE3D0` (Aged Paper).
- Above ticker: Heading `"65 Years of Happy Plates"` in `Playfair Display`.

---

### H. CATERING — "Feed the Whole Family"

Full-width section with a warm food texture background image.
- Heading: `"Feeding a Crowd?"` — Drama serif.
- Sub: "We've catered family reunions, church events, and corporate lunches all across Durham. Let's talk."
- Simple inline form (no `<form>` tag — use controlled React state):
  - Name input
  - Phone / Email input
  - Event date + size (dropdown: Under 25 / 25–100 / 100+)
  - Text area: "Tell us about your event"
  - Submit button: "Send Inquiry" in Cast Iron Red.

---

### I. HOURS & LOCATION — "Find Us"

Two-column layout:
- **Left:** Hours table in `IBM Plex Mono`. Format:
  ```
  MON – FRI    11:00 AM – 6:00 PM
  SAT          11:00 AM – 5:00 PM
  SUN          Closed
  ```
  (Use approximate hours — mark as "Call to confirm: [phone]")
- **Right:** Static map embed or styled address card with a "Get Directions →" button linking to Google Maps for Durham, NC.

---

### J. FOOTER — "The Receipt"
- Background: `#111111`, `rounded-t-[3rem]`.
- Grid: Brand name + `"Since 1957 · Durham, NC"`, nav links, contact info.
- **"Kitchen Open" status indicator:** pulsing green dot + `IBM Plex Mono` label: `KITCHEN_STATUS: OPEN`.
- Bottom bar: `© 2025 The Chicken Hut · Durham, NC · All Rights Reserved`

---

## Technical Requirements (NEVER CHANGE)

- **Stack:** React 19, Tailwind CSS v3.4.17, GSAP 3 (with ScrollTrigger plugin), Lucide React for icons.
- **Fonts:** Load `Playfair Display`, `Libre Baskerville`, `Source Sans 3`, `IBM Plex Mono` via Google Fonts `<link>`.
- **Images:** Real Unsplash URLs matching Soul Heritage imageMood. No placeholders.
- **File structure:** Single `App.jsx`. Single `index.css`. Under 600 lines: single file. Over 600: split into `components/`.
- **No placeholders.** Every card, animation, form, ticker — fully implemented.
- **Responsive:** Mobile-first. Stack cards vertically. Hero font sizes reduce. Navbar collapses to a minimal pill with hamburger icon.
- No `<form>` tags. All interactions via React `onClick`/`onChange` handlers and `useState`.

---

## Build Sequence

1. Load `Soul Heritage` design tokens (palette, fonts, image mood).
2. Generate hero copy using brand voice + heritage framing.
3. Wire the 3 Feature cards to the 3 Chicken Hut value props.
4. Generate Philosophy manifesto contrast statements.
5. Generate Protocol cards from the brand's kitchen process.
6. Scaffold: `npm create vite@latest`, install deps, write all files.
7. Wire every animation, every scroll trigger, every interactive state.
8. Verify all Unsplash image URLs resolve. Verify all GSAP contexts clean up.

---

## Execution Directive

> "Do not build a restaurant website. Build a **monument to 65 years of Durham soul.** Every scroll should feel like sitting down at a table that's been set for you. Every animation should carry the warmth of a kitchen that's been open since 1957. The Chicken Hut does not need to prove itself — it needs a site that finally matches what it has always been."