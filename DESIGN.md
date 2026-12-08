---
name: "TokoDekat — Kemanggisan UMKM Design System"
description: "Clean, high-trust neighborhood commerce design system for TokoDekat mobile web (390x844), built on an 8px grid with Plus Jakarta Sans, light gray-blue canvas, crisp white cards, and sky-blue discovery surfaces."
---

## Overview

TokoDekat connects neighborhood customers in Kemanggisan with nearby Indonesian UMKM—food sellers, neighborhood grocery warungs, and local clothing stores—to browse products, pay online per shop, and pick up orders in person. The visual personality is **Modern Neighborhood Utility**: approachable, fast to scan, and grounded in physical retail clarity.

Cards are crisp white rectangles with visibly straight sides and softly rounded corners (`20px`), resting on a cool light gray-blue canvas (`#F7FAFE`) with `1px` borders (`#E2E8F0`). Discovery prompts and active navigation states use a calm sky-blue surface (`#DDF4FF`), while map actions, focus rings, and pin selections use a clear cobalt blue (`#1D64D8`). Primary purchase actions use deep charcoal (`#18181B`) for high contrast and decisive hierarchy.

## Colors

The color system separates structural surfaces, high-contrast ink, sky-blue discovery highlights, cobalt map/selection accents, and semantic status pairs. Status colors are always paired with explicit text labels and never used decoratively.

```yaml
colors:
  canvas: "#F7FAFE"
  surface: "#FFFFFF"
  on-surface: "#18181B"
  on-surface-muted: "#52525B"
  outline: "#E2E8F0"
  discovery: "#DDF4FF"
  on-discovery: "#18181B"
  primary: "#18181B"
  on-primary: "#FFFFFF"
  map-action: "#1D64D8"
  on-map-action: "#FFFFFF"
  success: "#DCFCE7"
  on-success: "#166534"
  warning: "#FEF3C7"
  on-warning: "#92400E"
  error: "#FEE2E2"
  on-error: "#B91C1C"
```

## Typography

**Plus Jakarta Sans** is used across all display, heading, body, and label roles for its crisp geometric clarity, generous x-height, and legible Indonesian copy and Rupiah pricing (`tabular-nums`).

Icons use **Material Symbols Outlined** (`20px` and `24px`) for clean, uniform outline strokes.

```yaml
typography:
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.1px
```

## Layout & Spacing

Mobile web screens target a `390 × 844 px` viewport using a strict **8 px layout grid** (`8, 16, 24, 32, 40, 48 px`) with a **4 px sub-grid** for tight icon gaps, compact labels, and `12 px` card gaps.

- **Page gutters:** `16 px` horizontal padding.
- **Section rhythm:** `24 px` vertical spacing between sections.
- **Two-column product grid:** `12 px` column and row gap, with `8 px` inset around `4:3` product photography.
- **Touch targets:** `48 px` height for primary buttons and search/input fields; at least `44 px` touch area for compact icon buttons and filters.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  4xl: 48px
```

## Elevation & Depth

Hierarchy is established primarily through surface contrast (`#F7FAFE` canvas vs. `#FFFFFF` cards vs. `#DDF4FF` discovery panels) and crisp `1px` `#E2E8F0` borders rather than drop shadows. Subtle elevation shadows (`0 8px 24px rgba(24, 24, 27, 0.10)`) are reserved exclusively for floating overlays such as the map bottom sheet (`M03 Peta Toko`) and floating map controls.

## Shapes

Corner radii follow a clear containment hierarchy from outer panels down to inline chips:

- `24px` (`rounded-panel`): discovery panels and top corners of bottom sheets.
- `20px` (`rounded-card`): customer store and product cards.
- `16px` (`rounded-admin`): admin panels in later desktop batches.
- `12px` (`rounded-control`): photos, primary buttons, and search/input fields.
- `8px` (`rounded-chip`): category filters, variant selectors, and status labels.

```yaml
rounded:
  chip: 8px
  control: 12px
  admin: 16px
  card: 20px
  panel: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and tactile without decorative loops. State transitions (filter selection, tab switching, pin selection) resolve quickly while sheet transitions decelerate smoothly into place.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Language & tone:** Natural, warm, direct Indonesian UI copy (*"Temukan toko di sekitarmu"*, *"Cari produk atau toko"*, *"Buka peta"*, *"Lihat toko"*). Avoid corporate jargon or English filler.
- **Capitalisation:** Sentence case for headings, buttons, and labels; Title Case for store names, product names, and street addresses.
- **Pricing & time:** Use `Rp` without space and dot thousand separators (`Rp25.000`, `Rp79.000`, `Rp5.000`) with `tabular-nums`. Operating hours use 24-hour dot notation (`08.00–20.00`, `10.00–19.00`).
- **Action labels:** Concrete verb phrases (*"Buka peta"*, *"Lihat toko"*, *"Tambah"*, *"Ubah pencarian"*, *"Hapus filter"*).
- **Empty & error states:** Always pair status color with a clear text label and a direct recovery action.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
