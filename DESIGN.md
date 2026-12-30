---
name: Songframe
description: A music video studio with a widescreen projection, attached waveform deck and illustrated contact sheet.
colors:
  accent: "#bba5ff"
  accent-hover: "#cbbaff"
  ink: "#19132e"
  focus: "#dfd4ff"
  matte: "#101115"
  surface: "#1a1b22"
  line: "#30313b"
  text: "#f4f3f8"
  muted: "#aaaab9"
typography:
  headline:
    fontFamily: '"Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif'
    fontSize: "1.3rem"
    fontWeight: 650
    letterSpacing: "-0.025em"
  title:
    fontFamily: '"Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif'
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  body:
    fontFamily: '"Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif'
    fontSize: "0.94rem"
    lineHeight: 1.6
  label:
    fontFamily: '"Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif'
    fontSize: "0.9rem"
    fontWeight: 600
rounded:
  small: "7px"
  control: "9px"
  viewer: "14px"
  dialog: "16px"
  circle: "50%"
spacing:
  icon-gap: "9px"
  action-gap: "11px"
  still-column: "15px"
  still-row: "18px"
  gutter: "clamp(24px, 3.7vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "42px"
    padding: "0 17px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "#21222b"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "42px"
    padding: "0 17px"
  button-tool:
    backgroundColor: "#191a21"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: "39px"
    padding: "0 14px"
  button-icon:
    textColor: "#c7c6d1"
    rounded: "{rounded.small}"
    size: "36px"
  button-text:
    textColor: "#c3c2d0"
  play:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "52px"
  category:
    textColor: "#b8b8c7"
    rounded: "{rounded.small}"
    padding: "0 9px"
  category-selected:
    backgroundColor: "#332c4c"
    textColor: "#d7c9ff"
  theme-still:
    backgroundColor: "#242630"
    rounded: "{rounded.control}"
  transport:
    backgroundColor: "{colors.surface}"
    padding: "14px 23px 18px"
  lyrics-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "15px"
---

# Design System: Songframe

## Overview

**Creative North Star: "A projectionist's viewer"**

The ink matte frames a luminous scene. The contact sheet shows stills from the same drawing code, so choosing a theme feels like comparing frames.

The waveform deck meets the picture edge to edge. Compact controls leave the projection clear, even in full screen.

**Key Characteristics:**
- Widescreen picture and attached deck
- Procedural stills with captions below
- Lilac controls against a dark matte

## Colors

### Primary
- **Lilac** fills Play and Export, with dark ink for their glyphs and labels. The fill lightens on hover. A paler lilac marks keyboard focus.

**The Lilac Cue Rule.** The same accent marks the current still, played waveform and reactivity slider.

### Neutral
- **Matte** surrounds the viewer. **Surface** sets the deck and lyrics field one tone above it. Fine graphite lines define tool edges.
- **Near-white** carries titles and actions. **Muted grey** carries tempo, hints and the privacy note.

## Typography

Segoe UI Variable Text falls back to Segoe UI and system sans. Section headings and track titles tighten their spacing. Action labels stay semibold, while explanatory paragraphs use a looser line height.

**The Steady Clock Rule.** Time, tempo and reactivity use tabular figures so changing digits keep their width.

## Layout

The top rail and workspace share a centered shell (1520px maximum). The projection takes the remaining width beside a two-column contact sheet (325–404px rail). Its independent scroll fades at the bottom.

- **At 1120px and below:** the rail narrows to 302px.
- **At 920px and below:** three columns of stills flow below the viewer without the scroll mask.
- **At 640px and below:** two columns return, tools wrap and the header labels shorten. Gutters shrink to 16px, then 12px at 375px.

## Elevation & Depth

**The Flat Matte Rule.** Only dialogs and the check over a still cast shadows. A dark backdrop separates the dialog from the studio.

## Shapes

One rounded frame clips the 16:9 picture and deck. Stills, fields and action buttons share tighter corners. Play, slider thumbs and the selection check are circular.

## Components

- **Actions:** Import has a dark fill and border. Export and Play share a lighter hover fill. Expanded Lyrics uses a lilac edge and label.
- **Contact sheet:** pressed filters get a plum fill. Hover outlines a still in grey; selection adds a lilac outline, check and lighter caption.
- **Deck:** a range input spans the waveform. A clipped lilac copy follows the playhead between elapsed and total time.
- **Lyrics:** a resizable field replaces the sheet beside the viewer. Keyboard focus uses a pale outline (2px, offset 4px) across controls.

## Do's and Don'ts

### Do:
- **Do** keep the waveform attached to the picture in full screen.
- **Do** pair the selected still's outline with a check.

### Don't:
- **Don't** cover the scene with persistent playback controls.
- **Don't** animate control transitions when reduced motion is requested.
