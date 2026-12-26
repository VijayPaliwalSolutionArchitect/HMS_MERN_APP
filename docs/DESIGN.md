---
name: "SHIVAM ITCS HMS"
description: "A calm, high-precision clinical healthcare SaaS design system anchored in forest, emerald, and sage green accents on crisp neutral surfaces with full dark mode support."
---

## Overview

**SHIVAM ITCS HMS** (Hospital Management System) is a multi-role clinical SaaS platform built for hospital administrators, attending physicians, charge nurses, pharmacists, and patients. The interface prioritizes clinical clarity, scan speed, and calm authority under high-stakes operational workloads.

Rather than relying on sterile hospital blues or heavy drop-shadowed cards, the system pairs crisp neutral-tinted light surfaces and deep forest-slate dark surfaces with a disciplined three-step green tonal hierarchy: **Forest Green** for primary navigation and high-trust structural anchors, **Emerald** for active clinical CTAs and live status indicators, and **Sage** for secondary metadata, subtle surface tints, and calm containment. Editorial serif display headings establish institutional credibility, while humanist sans-serif body text and tabular monospace figures keep dense patient queues, lab results, and pharmacy inventories effortless to scan.

## Colors

The color system is built on a single-hue green tonal ladder with high-contrast neutral ink and dedicated functional status roles. Light mode uses crisp white elevated cards (`surface-container-lowest`) resting on a whisper-soft sage-neutral canvas (`surface`). Dark mode uses deep forest-charcoal neutrals (`#081610` to `#2A3831`) to prevent light-text halation during night shifts.

- **Primary (Forest Green):** Structural anchors, primary actions, active sidebar states, and high-trust clinical headers.
- **Secondary (Emerald):** Interactive highlights, positive clinical trends, appointment confirmations, and live operational badges.
- **Tertiary (Sage Green):** Muted clinical tags, secondary navigation states, and calm supporting containers.
- **Teal & Mint Glow (Gradient Layer):** `teal` (`#0F766E`) pairs with `emerald` (`#047857`) in linear gradients (`bg-gradient-to-r from-emerald to-teal`) for primary CTAs and featured KPI banners, while `mint-glow` (`#6EE7B7`) provides subtle low-opacity radial ambient glows behind hero headers in both light and dark modes.
- **Functional Status:** Kept strictly separate from brand accents—crimson for critical lab alerts and errors, amber for low-stock warnings and pending orders, and emerald for normal/dispensed states.

```yaml
colors:
  forest: "#0F5132"
  emerald: "#047857"
  teal: "#0F766E"
  sage: "#52796F"
  mint-glow: "#6EE7B7"
  light:
    primary: "#003820"
    on-primary: "#FFFFFF"
    primary-container: "#0F5132"
    on-primary-container: "#84C39B"
    secondary: "#006C4E"
    on-secondary: "#FFFFFF"
    secondary-container: "#97F5CC"
    on-secondary-container: "#007353"
    tertiary: "#0D362E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#264D44"
    on-tertiary-container: "#94BDB1"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD5"
    on-error-container: "#930009"
    warning: "#9B4500"
    on-warning: "#FFFFFF"
    warning-container: "#FFDBCA"
    on-warning-container: "#331200"
    background: "#EDFDF3"
    on-background: "#111E18"
    surface: "#EDFDF3"
    surface-dim: "#CEDED4"
    surface-bright: "#EDFDF3"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#E7F8ED"
    surface-container: "#E1F2E8"
    surface-container-high: "#DCECE2"
    surface-container-highest: "#D6E6DC"
    on-surface: "#111E18"
    surface-variant: "#DCE5DB"
    on-surface-variant: "#404942"
    outline: "#707971"
    outline-variant: "#C0C9C0"
    inverse-surface: "#25332D"
    inverse-on-surface: "#E4F5EA"
    inverse-primary: "#95D4AC"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#95D4AC"
    on-primary: "#003920"
    primary-container: "#0F5132"
    on-primary-container: "#84C39B"
    secondary: "#7BD8B1"
    on-secondary: "#003827"
    secondary-container: "#017756"
    on-secondary-container: "#9DFBD1"
    tertiary: "#A6CFC3"
    on-tertiary: "#0D372F"
    tertiary-container: "#264D44"
    on-tertiary-container: "#94BDB1"
    error: "#FFB4AB"
    on-error: "#690004"
    error-container: "#930009"
    on-error-container: "#FFDAD5"
    warning: "#FFB68E"
    on-warning: "#532200"
    warning-container: "#763300"
    on-warning-container: "#FFDBCA"
    background: "#081610"
    on-background: "#D6E6DC"
    surface: "#081610"
    surface-dim: "#081610"
    surface-bright: "#2E3C35"
    surface-container-lowest: "#04110B"
    surface-container-low: "#111E18"
    surface-container: "#15221C"
    surface-container-high: "#1F2D26"
    surface-container-highest: "#2A3831"
    on-surface: "#D6E6DC"
    surface-variant: "#404942"
    on-surface-variant: "#C0C9C0"
    outline: "#8A938B"
    outline-variant: "#404942"
    inverse-surface: "#D6E6DC"
    inverse-on-surface: "#25332D"
    inverse-primary: "#2D6A48"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role typographic hierarchy balances institutional authority with high-density clinical legibility:

- **Headline (`Brygada 1918`):** A refined transitional serif used for page titles, auth portal headlines, and key KPI figures, lending calm human authority to clinical spaces.
- **Body (`PT Sans`):** A clean humanist sans-serif with open counters and clear x-height for schedules, patient records, form labels, and navigation.
- **Mono (`Spline Sans Mono`):** Used for patient MRNs, lab codes, timestamps, batch numbers, and financial figures with `tabular-nums` alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Brygada 1918"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Brygada 1918"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Brygada 1918"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Brygada 1918"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "PT Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "PT Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "PT Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "PT Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "PT Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "PT Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "PT Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens target **1440×900** with a persistent collapsible left sidebar (`256px` expanded, `72px` collapsed) and a `64px` top utility bar housing global search, theme toggle, and user profile controls. Main workspace content uses a **12-column fluid grid** with `24px` gutters and `24px–32px` outer padding, built on a strict **8px spacing scale** (with a `4px` micro-step for dense table cells and badge padding).

Generous margins separate high-level KPI summary rows from clinical data tables so dense operational queues remain calm and scannable. On viewports below `1024px`, multi-column dashboard grids collapse to single-column stacks and the sidebar moves into a slide-over drawer.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is conveyed through **tonal surface layering** paired with **crisp 1px low-contrast outlines** (`outline-variant`), avoiding heavy drop shadows that muddy data-dense clinical tables. A futuristic clinical green-gradient layer adds depth to top-level headers and primary actions without compromising tabular legibility:

- **Level 0 (Canvas Ground & Ambient Glow):** `surface` (`#EDFDF3` light / `#081610` dark) for the main workspace backdrop, accented with subtle low-opacity radial `mint-glow` / `emerald` ambient glows behind top header banners in both light and dark modes.
- **Level 1 (Sidebar & Glassmorphic Header Banners):** `surface-container-low` (`#E7F8ED` light / `#111E18` dark) for the persistent sidebar, and translucent glassmorphic header banners (`bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-low/80 backdrop-blur-md`) separated by a `1px` `outline-variant` border.
- **Level 2 (Crisp Tabular Data Surfaces & Cards):** `surface-container-lowest` (`#FFFFFF` light / `#04110B` dark) with a `1px` `outline-variant` border and subtle ambient shadow (`0 1px 2px rgba(17, 30, 24, 0.04)`) so dense clinical tables and financial ledgers remain opaque and high-contrast.
- **Level 3 (Primary Gradient CTAs & Interactive Hover):** Primary CTAs and featured KPI summary strips use an `emerald`-to-`teal` linear gradient (`bg-gradient-to-r from-emerald to-teal text-light-on-primary`), while secondary interactive surfaces step to `surface-container` or `surface-container-high`.

## Shapes

The system uses restrained, precision-cut corners—soft enough to feel welcoming to patients, structured enough for clinical tables and medical records.

- **Buttons & Inputs:** `8px` (`DEFAULT`) for tactile clarity.
- **Cards & Data Panels:** `12px` (`md`) for clean containment without wasting grid space.
- **Status Pills & Badges:** `9999px` (`full`) for instant visual distinction from rectangular data cells.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, predictable, and never decorative. Interactive controls respond within `120ms`, while sidebar collapses and panel transitions decelerate smoothly over `220ms`. All transitions animate only `transform`, `opacity`, and `color`, and honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, precise, and clinically reassuring. Copy is direct and free of marketing fluff ("Book Appointment", "Dispense Rx", "Acknowledge Critical Lab")—never vague or celebratory.
- **Capitalisation:** Sentence case for body copy, table headers, and alerts; Title Case for primary navigation items, page titles, and action buttons.
- **Terminology:** Standardize clinical terms across all portals—use *Patient* (not Client/User) in clinical views, *MRN* for medical record numbers, *Rx* for prescriptions, and *Ward* for inpatient units.
- **Numbers, dates, and units:** Always use `tabular-nums` for vitals, currency (`$142,850` or `₹14,28,500`—standardized here to `$` USD SaaS format across all screens), timestamps (`09:30 AM`), and stock counts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
