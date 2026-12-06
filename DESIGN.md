---
version: 'alpha'
name: 'Ink and Paper'
description: "Dual-polarity editorial workbench design system extracted pixel-by-pixel from SANROK Studio's Ink and Paper showcase (Porch)."
colors:
  primary: '#2A393C'
  on-primary: '#EDE9E3'
  secondary: '#1E2729'
  on-secondary: '#E7EEEE'
  surface: '#EDE9E3'
  on-surface: '#2A2C27'
  outline: '#CAC6C0'
  light-surface: '#EDE9E3'
  light-surface-container: '#E2DED8'
  light-on-surface: '#2A2C27'
  light-on-surface-variant: '#7B7975'
  light-outline: '#CAC6C0'
  light-outline-variant: '#DAD6D0'
  light-outline-track: '#BFBDB9'
  light-watermark: '#CECAC4'
  light-primary: '#2A393C'
  light-on-primary: '#EDE9E3'
  light-artwork-ink: '#242520'
  dark-surface: '#1E2729'
  dark-surface-container: '#263132'
  dark-on-surface: '#E7EEEE'
  dark-on-surface-variant: '#90999B'
  dark-outline: '#3A4345'
  dark-outline-variant: '#3C4547'
  dark-outline-track: '#3E4749'
  dark-watermark: '#565F61'
  dark-primary: '#E6E2DC'
  dark-on-primary: '#1E2729'
  dark-artwork-paper: '#EDE9E3'
typography:
  headline-lg:
    fontFamily: 'Helvetica Neue'
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: '-0.02em'
  title-sm:
    fontFamily: 'Helvetica Neue'
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: '-0.01em'
  body-md:
    fontFamily: 'Helvetica Neue'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.57
  body-sm:
    fontFamily: 'Helvetica Neue'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  label-lg:
    fontFamily: 'Helvetica Neue'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.35
  label-md:
    fontFamily: 'Helvetica Neue'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  label-sm:
    fontFamily: 'Helvetica Neue'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: '0.01em'
  label-mono:
    fontFamily: 'Helvetica Neue'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  gutter: 28px
  sidebar-width: 266px
  topbar-height: 37px
components:
  panel-surface-light:
    backgroundColor: '{colors.light-surface}'
    textColor: '{colors.light-on-surface}'
    typography: '{typography.body-md}'
    padding: '{spacing.2xl}'
  panel-surface-dark:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-on-surface}'
    typography: '{typography.body-md}'
    padding: '{spacing.2xl}'
  button-primary-light:
    backgroundColor: '{colors.light-primary}'
    textColor: '{colors.light-on-primary}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    padding: '{spacing.md}'
    height: 34px
  button-primary-dark:
    backgroundColor: '{colors.dark-primary}'
    textColor: '{colors.dark-on-primary}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    padding: '{spacing.md}'
    height: 34px
  button-secondary-light:
    backgroundColor: '{colors.light-surface}'
    textColor: '{colors.light-on-surface}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    padding: '{spacing.md}'
    height: 34px
  button-secondary-dark:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-on-surface}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    padding: '{spacing.md}'
    height: 34px
  nav-item-light:
    backgroundColor: '{colors.light-surface}'
    textColor: '{colors.light-on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.xs}'
    padding: '{spacing.sm}'
    height: 28px
  nav-item-dark:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.xs}'
    padding: '{spacing.sm}'
    height: 28px
  nav-item-active-light:
    backgroundColor: '{colors.light-surface-container}'
    textColor: '{colors.light-on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.xs}'
    padding: '{spacing.sm}'
    height: 28px
  nav-item-active-dark:
    backgroundColor: '{colors.dark-surface-container}'
    textColor: '{colors.dark-on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.xs}'
    padding: '{spacing.sm}'
    height: 28px
  divider-light:
    backgroundColor: '{colors.light-outline}'
    height: 1px
  divider-dark:
    backgroundColor: '{colors.dark-outline}'
    height: 1px
  chrome-divider-light:
    backgroundColor: '{colors.light-outline-variant}'
    height: 1px
  chrome-divider-dark:
    backgroundColor: '{colors.dark-outline-variant}'
    height: 1px
  tree-track-light:
    backgroundColor: '{colors.light-outline-track}'
    width: 1px
  tree-track-dark:
    backgroundColor: '{colors.dark-outline-track}'
    width: 1px
  meta-label-light:
    textColor: '{colors.light-on-surface-variant}'
    typography: '{typography.label-sm}'
  meta-label-dark:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-on-surface-variant}'
    typography: '{typography.label-sm}'
  suggestion-card-light:
    backgroundColor: '{colors.light-surface-container}'
    rounded: '{rounded.xs}'
    padding: '{spacing.md}'
  suggestion-card-dark:
    backgroundColor: '{colors.dark-surface-container}'
    textColor: '{colors.dark-on-surface-variant}'
    typography: '{typography.body-sm}'
    rounded: '{rounded.xs}'
    padding: '{spacing.md}'
  composer-input-light:
    backgroundColor: '{colors.light-surface}'
    textColor: '{colors.light-on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.xs}'
    padding: '{spacing.sm}'
    height: 34px
  composer-input-dark:
    backgroundColor: '{colors.dark-surface}'
    textColor: '{colors.dark-on-surface}'
    typography: '{typography.label-md}'
    rounded: '{rounded.xs}'
    padding: '{spacing.sm}'
    height: 34px
  watermark-mark-light:
    textColor: '{colors.light-watermark}'
    size: 48px
  watermark-mark-dark:
    textColor: '{colors.dark-watermark}'
    size: 48px
  timeline-dot-active-light:
    backgroundColor: '{colors.light-on-surface}'
    rounded: '{rounded.full}'
    size: 6px
  timeline-dot-active-dark:
    backgroundColor: '{colors.dark-on-surface}'
    rounded: '{rounded.full}'
    size: 6px
  hero-artwork-light:
    backgroundColor: '{colors.light-surface}'
    textColor: '{colors.light-artwork-ink}'
    rounded: '{rounded.none}'
  hero-artwork-dark:
    backgroundColor: '{colors.dark-artwork-paper}'
    textColor: '{colors.light-artwork-ink}'
    rounded: '{rounded.none}'
---

# Ink and Paper Design System

Extracted pixel-by-pixel from SANROK Studio's **Ink and Paper** showcase (`https://x.com/SANROKstudio/status/2129238868545146917`, 1440×1080 60 fps MP4 source).

## Overview

**Ink and Paper** is a quiet, tactile editorial workbench built around two physical material poles rather than conventional digital grays or brand accent hues:

- **Paper (`light` mode):** Warm, uncoated cotton paper (`#EDE9E3`) paired with deep charcoal-slate ink (`#2A2C27` / `#2A393C`).
- **Ink (`dark` mode):** Deep matte blue-black fountain-pen ink (`#1E2729`) paired with crisp mineral off-white ink (`#E7EEEE`) and warm paper call-to-action fills (`#E6E2DC`).

Instead of competing chrome, drop shadows, or colorful badges, the entire three-pane workspace establishes calm hierarchy through 1 px hairline dividers, a single subtle tonal surface step (~4.5–4.7% opacity shift), regular-weight Swiss neo-grotesque typography, and 1-bit dithered bitmap artwork. Even in Dark mode, the top half of the hero illustration preserves its warm paper field before dissolving downward into the dark ink canvas — embodying the literal meeting of _ink and paper_.

## Colors

Across the entire application viewport (`1312×1026` window interior), **zero chromatic accents exist**: every pixel has RGB channel spread under 24, and every surface, border, and muted text tone is mathematically derived by stepping the opposite polarity over the base surface via low-opacity overlays.

### Light ("Paper") vs Dark ("Ink") Token Map

| Semantic Role                                                                                | Light ("Paper") Hex    | Light Derivation & Contrast                                                                 | Dark ("Ink") Hex                 | Dark Derivation & Contrast                                                     |
| -------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| **Base Surface** (`surface` — chrome bar & all 3 panes)                                      | `#EDE9E3`              | Warm cotton paper (`rgb(237, 233, 227)`)                                                    | `#1E2729`                        | Deep blue-black slate ink (`rgb(30, 39, 41)`, H=191°, S=15.5%, L=14%)          |
| **Surface Container** (`surface-container` — active nav pill, suggestion card, preview card) | `#E2DED8`              | Paper + ~4.7% dark ink                                                                      | `#263132`                        | Ink + ~4.5% light wash                                                         |
| **On-Surface** (`on-surface` — headlines, body prose, active dot, secondary btn text)        | `#2A2C27`              | Paper + ~82% ink (`11.67:1` on surface, `10.53:1` on container — AAA)                       | `#E7EEEE`                        | Ink + ~90% cool off-white (`12.97:1` on surface, `11.39:1` on container — AAA) |
| **On-Surface Variant** (`on-surface-variant` — metadata labels, dates, intro, hints)         | `#7B7975`              | Paper + ~48% ink (raw video `3.59:1` on surface, `3.26:1` on container — see AA note below) | `#90999B`                        | Ink + ~52% light (`5.24:1` on surface, `4.61:1` on container — AA)             |
| **Outline** (`outline` — full-height pane dividers, section rules, button borders)           | `#CAC6C0`              | Paper + ~15% ink                                                                            | `#3A4345`                        | Ink + ~13% light                                                               |
| **Outline Variant** (`outline-variant` — top chrome bar bottom hairline)                     | `#DAD6D0`              | Paper + ~8% ink                                                                             | `#3C4547`                        | Ink + ~14% light                                                               |
| **Outline Track** (`outline-track` — sidebar tree stems & changelog timeline track)          | `#BFBDB9`              | Paper + ~19% ink                                                                            | `#3E4749`                        | Ink + ~15% light                                                               |
| **Watermark & Subtle Icons** (`watermark` — butterfly mark, composer `+`)                    | `#CECAC4`              | Paper + ~13% ink                                                                            | `#565F61`                        | Ink + ~24% light                                                               |
| **Primary CTA Fill** (`primary` — `Open Porch ↗` button)                                     | `#2A393C`              | Deep blue-teal ink (`rgb(42, 57, 60)`, H=190°, S=18%, L=20%)                                | `#E6E2DC`                        | Warm archival paper (`96.4%` paper over ink)                                   |
| **On-Primary CTA Text** (`on-primary`)                                                       | `#EDE9E3`              | Warm paper (`9.93:1` on `#2A393C` — AAA)                                                    | `#1E2729`                        | Deep slate ink (`11.82:1` on `#E6E2DC` — AAA)                                  |
| **Hero Artwork Ink / Paper Field** (`artwork-ink` / `artwork-paper`)                         | `#242520` on `#EDE9E3` | 1-bit dithered bitmap (`12.56:1` — AAA)                                                     | `#242520` on `#EDE9E3` top field | Upper 53% stays warm `#EDE9E3` paper, dissolving into `#1E2729`                |

> **External Stage Backdrop (Out of App Scope):** In the showcase video, the macOS window floats over a muted sage-olive presentation backdrop (`#647667`, `rgb(100, 118, 103)`). This value remains static across theme switches and belongs solely to the video framing stage, not the application token palette.

### Paper-to-Ink Hero Dissolve (Dark Mode Signature)

Rather than inverting the hero campfire illustration or trapping it inside a harsh light rectangle, Dark mode holds the dithered illustration on its warm `#EDE9E3` paper sheet across the upper half (`0%–53%` of hero height) and applies a smooth vertical alpha scrim that dissolves into `#1E2729` before the `Porch` breadcrumb begins:

- `0% – 50%` height: solid `#EDE9E3` paper field (`0%` dark ink overlay)
- `53%`: `#EAE6E0` (`~1.4%` ink)
- `61%`: `#D8D6D2` (`~10.1%` ink)
- `69%`: `#AAAAA7` (`~32.4%` ink)
- `73%`: `#8A8C8C` (`~47.8%` ink)
- `80%`: `#4E5757` (`~76.8%` ink)
- `88%`: `#283133` (`~95.2%` ink)
- `96% – 100%`: solid `#1E2729` (`100%` ink canvas)

### Extraction Methodology & Accessibility Notes

- **Color-matrix fidelity:** The 1440×1080 MP4 encodes explicit BT.601 (`colorspace=5`) MPEG limited-range YUV (`yuv420p`), decoded with ITU-R BT.601 coefficients and verified within ±1 LSB against Chromium browser captures. Subpixel-antialiased thin strokes suffer minor `4:2:0` chroma averaging in compressed video, so solid fills, borders, and flat regions are exact while text colors represent top-decile stroke peaks.
- **WCAG AA Accessibility Guardrail (Light Mode Muted Text):** Pixel measurement of muted labels (`#7B7975`) yields `3.59:1` on `#EDE9E3` and `3.26:1` on `#E2DED8` — below the 4.5:1 WCAG AA threshold for small body/label text. For production accessibility compliance where muted copy conveys essential metadata or form hints, step Light `on-surface-variant` down to **`#6B6965`** (`4.53:1` on `#EDE9E3`) or **`#63615D`** (`4.55:1` on `#E2DED8`). Dark mode's `#90999B` already passes WCAG AA on both `#1E2729` (`5.24:1`) and `#263132` (`4.61:1`).

## Typography

The type system uses an understated Swiss neo-grotesque sans-serif characterized by flat-topped `t` stems, square `i` dots, horizontal stroke terminals on `e`/`s`, and double-story `a` glyphs. The canonical font family token is `Helvetica Neue`, with `"Neue Haas Grotesk", "Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, sans-serif` as the recommended CSS fallback stack.

Hierarchy relies on **scale and lightness rather than heavy bolding**:

- **Headline (`headline-lg`):** `32px` at Regular (`400`) weight (`lineHeight: 1.2`, `letterSpacing: -0.02em`), giving the hero statement (_"Where the studio starts its day."_) editorial poise without shouting.
- **Panel Heading (`title-sm`):** `15px` Medium (`500`) for utility panel headers (`Changelog`).
- **Editorial Body (`body-md`):** `14px` Regular (`400`) with generous `1.57` line height (`22px` baseline-to-baseline) across balanced two-column prose.
- **Compact Body (`body-sm`):** `13px` Regular (`400`, `lineHeight: 1.4`, `18px` baseline-to-baseline) for the sidebar studio summary and assistant suggestion prompt.
- **Interactive & Navigation Labels (`label-lg`, `label-md`):** `13px` Medium (`500`) inside primary/secondary action buttons and the `SANROK` wordmark; `13px` Regular (`400`) for sidebar navigation tree items (`30px` vertical row rhythm) and metadata values.
- **Metadata & Utility Microcopy (`label-sm`, `label-mono`):** `12px` Regular (`400`, `+0.01em` tracking) for uppercase-free labels (`Date`, `Type`, `Version`, `Platform`), dates, `Cmd+Enter`, and footer links; `12px` Medium (`500`) with tabular numerals (`"tnum" 1`) for semantic version identifiers (`v0.35.5`, `0.35.5`).

## Layout

The application presents a **symmetric three-column desktop workbench** contained inside a single full-height window (`1312px` content width in the reference capture, `37px` top window chrome bar):

1. **Left Navigation Rail (`266px` fixed width):** Contains the studio butterfly mark, collapse toggle, studio bio, outlined `Work inquiries →` button, compact tree/search utility icons, collapsible hierarchical tree (`Home`, `Apps & Tools`, `Projects`, `Art`, `Games`, `About & Contact`), and pinned bottom footer with social links on the left and the theme toggle on the right.
2. **Center Editorial Pane (`1fr` / `777px` in capture):** Full-bleed edge-to-edge hero illustration (`368px` vertical band) above a `32px`-padded editorial column housing the breadcrumb, `headline-lg` title, primary + secondary CTA pair (`10px` button gap), a `60px`-tall 4-column metadata strip bounded top and bottom by `1px` rules and separated internally by `1px` vertical dividers, a two-column body narrative (`28px` column gutter), and bottom visual preview thumbnails (`24px` gap).
3. **Right Utility Rail (`267px` fixed width):** Split horizontally at `y=406` (`315px` below top bar) by a `1px` hairline into an upper **Changelog** timeline (`24px` horizontal padding) and a lower **Studio Assistant** space featuring a centered watermark (`48px`), docked prompt suggestion card, bordered composer bar (`+ | Ask | Cmd+Enter`), and right-aligned `Help` / `Privacy Policy` micro-links.

Spacing operates on a strict **4 px base grid** (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`) with `28px` editorial column gutters.

## Elevation & Depth

**Zero drop shadows are used inside the application.** Visual separation relies strictly on two flat architectural mechanisms:

1. **1 px Structural Hairlines (`outline`, `outline-variant`):** Crisp single-pixel rules delineate the top chrome bar, the three vertical panes, the 4-column metadata table, the Changelog/Assistant split, and outlined buttons.
2. **Single-Step Tonal Layers (`surface-container`):** Active selection (`Porch` nav row), suggestion cards, and preview thumbnails sit only ~4.5–4.7% darker (Paper) or lighter (Ink) than the surrounding `surface` canvas — tactile like layered paper stock without floating elevation.

Any soft ambient drop shadow seen in the showcase belongs exclusively to the outer macOS window container floating over the presentation stage.

## Shapes

Corner radii follow a restrained, tightly stepped scale aligned with element scale:

- **`0px` (`none`):** Full-bleed hero artwork, pane boundaries, and 4-column metadata cells remain razor-sharp.
- **`4px` (`xs`):** Active sidebar tree pill (`28px` tall), sidebar `Work inquiries →` button (`30px` tall), assistant suggestion card, and `Ask` composer box.
- **`6px` (`sm`):** Primary and secondary editorial action buttons (`Open Porch ↗` and `GitHub`, `34px` tall).
- **`8px` (`md`):** Bottom preview media thumbnail cards.
- **`12px` (`lg`):** Outer desktop application window frame.
- **`9999px` (`full`):** Changelog timeline markers (`6px` filled or hollow circles) and circular hover/press feedback ring (`~28px`) around the moon/sun theme toggle.

## Motion & Micro-interaction

Frame-by-frame inspection at 60 fps confirms an ultra-crisp, tactile transition curve:

| Motion Role     | Duration | Delay | Timing Function                 | Usage                                                                           |
| --------------- | -------- | ----- | ------------------------------- | ------------------------------------------------------------------------------- |
| `theme-switch`  | `135ms`  | `0ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Paper-to-Ink and Ink-to-Paper cross-fade across all surfaces, borders, and text |
| `state-change`  | `100ms`  | `0ms` | `ease-out`                      | Button, nav row, and toggle hover/press surface feedback                        |
| `surface-enter` | `200ms`  | `0ms` | `cubic-bezier(0.2, 0, 0, 1)`    | Collapsible tree expansion and assistant drawer appearance                      |
| `surface-exit`  | `150ms`  | `0ms` | `cubic-bezier(0.3, 0, 1, 1)`    | Tree collapse and transient overlay dismissal                                   |

- **Theme Switch (`theme-switch`):** Both Light-to-Dark and Dark-to-Light transitions complete in **8 frames (`133ms` / `135ms`)** using an aggressive exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), landing ~80% of the luminance shift within the first `16.7ms` frame and settling smoothly without bounce.
- **Interactive Hover & Press (`state-change`):** Triggered within `100ms` (`ease-out`), visible in the subtle circular surface fill behind the moon/sun toggle before the click triggers the polarity inversion.
- **Structural Discipline:** Only color, background, opacity, and transform properties animate. Nothing loops ambiently, nothing bounces, and implementations must honor `@media (prefers-reduced-motion: reduce)` by collapsing theme cross-fades to `0ms`.

## Voice & Content Strategy

- **Tone of voice:** Quiet, craft-obsessed, and conversational without marketing hyperbole (_"Where the studio starts its day."_, _"Every card has to pass one test..."_).
- **Capitalization:** Sentence case across headlines, buttons, navigation nodes, and prompts (`Open Porch ↗`, `Work inquiries →`, `Ask questions about SANROK...`). Brand titles (`SANROK`, `Porch`, `GitHub`, `KACHŌ`) preserve proper capitalization.
- **Button & action labels:** Concise verb + noun or directional arrow cues (`Open Porch ↗` for external launch, `Work inquiries →` for internal/contact routing, `Ask` as a single-word composer cue).
- **Dates & versioning:** Full day-month-year format in long-form metadata (`13 October 2026`), compact day-short-month-year in timelines (`26 Nov 2026`), and lowercase `v`-prefixed semantic versions (`v0.35.5`) in changelogs paired with bare versions (`0.35.5`) in metadata tables.
- **Terminology:** Maintain consistent studio taxonomy (`Apps & Tools`, `Projects`, `Art`, `Games`; `Changelog` rather than "Release Notes"; `Studio dashboard` rather than "Admin panel").

## Components

Component tokens in the front matter define core colors, typography, radii, sizing, and padding. Add the `1px` structural borders documented below in implementation CSS.

- **Primary & Secondary Action Buttons (`button-primary-*`, `button-secondary-*`):** `34px` height, `6px` radius, `12px` horizontal padding, `13px` weight `500`. Primary fills completely with `primary` (`#2A393C` in Paper / `#E6E2DC` in Ink) and `on-primary` ink; secondary uses `surface` fill with a `1px` outline stroke (`{colors.light-outline}` `#CAC6C0` / `{colors.dark-outline}` `#3A4345`). Small utility buttons (`Work inquiries →`, `30px` tall) step down to `4px` radius with the same `1px` outline stroke.
- **Hierarchical Sidebar Tree (`nav-item-*`, `nav-item-active-*`, `tree-track-*`):** `28px` row height, `30px` vertical pitch, `4px` radius on the active item (`surface-container`: `#E2DED8` / `#263132`), connected by `1px` vertical `outline-track` stems (`#BFBDB9` / `#3E4749`) indented beneath collapsible group toggles.
- **4-Column Metadata Strip (`meta-label-*`, `divider-*`):** Spans full editorial column width inside `1px` top and bottom `outline` borders (`60px` total height). Each cell stacks a `label-sm` key above a `label-md` value, separated by `1px` vertical `outline` dividers.
- **Changelog Timeline (`timeline-dot-active-*`, `tree-track-*`):** `6px` circular markers aligned on a `1px` vertical `outline-track` spine. The latest version (`v0.35.5`) renders a solid `on-surface` dot; prior versions (`v0.35.4`, `v0.35.3`) render hollow `6px` rings (`1.5px` stroke in `on-surface-variant`, filled with `surface` background so the track stops cleanly at the ring edge).
- **Studio Assistant Card & Composer (`suggestion-card-*`, `composer-input-*`, `watermark-mark-*`):** A centered `48px` pixelated butterfly watermark anchors empty chat height. Above the footer sits a `surface-container` suggestion card (`4px` radius, `12px` padding) and a `34px`-tall `1px`-outlined composer split by a `1px` vertical divider between the leading `+` attachment button and the `Ask` / `Cmd+Enter` input area.
- **Hero Dithered Artwork (`hero-artwork-light`, `hero-artwork-dark`):** Renders crisp 1-bit ordered-dithered bitmap artwork (`#242520` ink on `#EDE9E3` paper, `image-rendering: pixelated` at integer scales). In Dark mode, layer `linear-gradient(180deg, rgba(30, 39, 41, 0) 53%, #1E2729 96%)` directly over the bottom half of the artwork container so the paper sheet melts seamlessly into the ink surface.
- **Theme Toggle (`theme-switch`):** Icon-only `moon` (Paper mode) / `sun` (Ink mode) toggle pinned at the bottom-right of the left rail inside a `28px` `full`-radius hover/press hit target, switching polarity over `135ms cubic-bezier(0.16, 1, 0.3, 1)`.

## Do's and Don'ts

- **Do** preserve the exact warm paper (`#EDE9E3`) and deep blue-black ink (`#1E2729`) polarity — **don't** substitute pure `#FFFFFF`, `#F5F5F5`, `#000000`, or neutral `#121212` grays.
- **Do** keep the entire UI strictly monochromatic within its ink-and-paper poles — **don't** introduce saturated blue links, green status badges, or orange CTA accents.
- **Do** render the Dark-mode hero artwork with its warm `#EDE9E3` upper paper field and vertical `53% -> 96%` dissolve gradient into `#1E2729` — **don't** invert the dithered bitmap to white-on-black or leave a hard unfeathered horizontal edge.
- **Do** keep headlines at Regular `400` weight (`32px`) and rely on `1px` hairlines plus single-step `surface-container` shifts for hierarchy — **don't** bold headings unnecessarily or add drop shadows to cards and sidebars.
- **Do** step Light-mode `on-surface-variant` from raw video `#7B7975` (`3.59:1`) to `#6B6965` (`4.53:1` on paper) or `#63615D` (`4.55:1` on `#E2DED8`) whenever muted copy conveys essential information — **don't** ship sub-4.5:1 interactive hints without an accessible contrast override.
- **Do** apply `135ms cubic-bezier(0.16, 1, 0.3, 1)` to theme color transitions and respect `prefers-reduced-motion: reduce` — **don't** leave transition gaps where text switches before backgrounds.
