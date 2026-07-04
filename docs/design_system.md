# Arctic Travels - Design System & UI Token (Singita-Inspired Luxury Style)

This document defines the strict UI and design system tokens for Arctic Travels. Follow these rules precisely for every component generated to ensure a cohesive, ultra-luxury, and editorial feel for affluent winter travelers.

---

## 1. Core Principles (The Vibe)

- **High-End Editorial:** The site must feel like an elite luxury magazine or a premium travel catalog.
- **Generous Spacing:** Use excessive whitespace (large paddings/margins) to create breathing room. Never cram elements.
- **Asymmetric Balance:** Combine left-aligned typography with grid-based high-resolution image galleries.
- **Clean Forms & Subtlety:** Avoid flashy neon effects, thick borders, or aggressive animations. Everything should feel calm and premium.

---

## 2. Color Palette (Tailwind CSS Config Tokens)

Translate these color tokens into Tailwind custom classes or CSS variables.

| Design Token Name   | Hex Code  | Tailwind Class Equivalents      | Purpose / Usage                                                                                 |
| :------------------ | :-------- | :------------------------------ | :---------------------------------------------------------------------------------------------- |
| `bg-snow-cream`     | `#F5F3EF` | `bg-[#F5F3EF]` / Custom Color   | Main canvas. A warm, ultra-soft off-white/cream texture used as the page background.            |
| `text-deep-arctic`  | `#111625` | `text-[#111625]` / Custom Color | Primary typography. Almost black but with a cold slate undertone for extreme high contrast.     |
| `text-muted-mist`   | `#5A6275` | `text-[#5A6275]` / Custom Color | Secondary/body text. Soft, readable slate-gray.                                                 |
| `brand-azure-cta`   | `#1A4F95` | `bg-[#1A4F95]` / Custom Color   | Accent/CTA Button color. A deep, authoritative luxury blue that stands out on the cream canvas. |
| `brand-azure-hover` | `#12396E` | `hover:bg-[#12396E]`            | Hover state for primary buttons.                                                                |
| `border-subtle`     | `#E5E2DC` | `border-[#E5E2DC]`              | Paper-thin borders to separate grid items or input fields.                                      |

---

## 3. Typography & Hierarchy

Use standard premium web fonts (e.g., `Playfair Display` or `Cormorant Garamond` for Serif, and `Inter` or `Geist` for Sans-serif).

- **H1 (Hero Headings):**
  - Style: Elegant Serif, extra light weight, slightly tight tracking, large font size.
  - Tailwind: `font-serif font-light text-5xl md:text-7xl text-[#111625] tracking-tight leading-tight`
- **H2 / H3 (Section Titles):**
  - Style: Clean uppercase Sans-serif or tracking-wide layout.
  - Tailwind: `font-sans uppercase text-xs md:text-sm font-semibold tracking-[0.2em] text-[#111625]`
- **Body Text:**
  - Style: Highly readable Sans-serif with wide row gap.
  - Tailwind: `font-sans font-light text-base text-[#5A6275] leading-relaxed max-w-xl`

---

## 4. UI Components Guidelines

### A. Primary Buttons (The Bolder CTA)

- Must be prominent but elegant. No sharp square corners, no heavy fully-rounded pills. Use subtle rounded corners.
- Tailwind: `bg-[#1A4F95] text-white font-sans uppercase font-medium text-xs tracking-widest px-8 py-4 rounded-sm transition-all duration-300 hover:bg-[#12396E] shadow-sm`

### B. Image Cards (Regions, Lodging, Resorts, Passes)

- Mimic the Singita grid. Images must be vertical or square, sharp, and have zero border radius (sharp clean cuts look more editorial).
- Labels are placed _underneath_ the image, left-aligned, using small tracking-wide text rather than overlaying on top of the image.
- Tailwind Card Wrapper: `group flex flex-col space-y-3 cursor-pointer`
- Tailwind Image Tag: `w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.02]`

### C. Layout Spacing

- Section spacing must use a minimum of `py-24` or `py-32` (96px to 128px of vertical padding) to replicate Singita’s massive whitespace layout.
- Use `max-w-7xl mx-auto px-6 md:px-12` for site containment.

---

## 5. Developer Prompt Instructions (For AI Execution)

When writing frontend pages, pull variables directly from this specification sheet. Priority is placed on responsive typography, image performance optimization (Next.js `<Image>`), and pristine layout spacing over unnecessary interactive JavaScript bloat.
