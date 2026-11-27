# Cleaner design system

Status: **two directions awaiting a choice** (`direction-a.html`, `direction-b.html`).
After the choice, the other palette and type pairing get removed from this file.

## Product
House cleaning agency. Audience: home owners and renters. Visitor actions: read about
the agency, book an appointment, read reviews, find the location.

## Style
Aurora UI + Motion-Driven (ui-ux-pro-max `style` searches). Light mode. Soft, colourful, polished.

## Directions

| Token | A: Fresh Tide | B: Confetti Spring |
|---|---|---|
| Surface stops | `#A9EBD3 #9FE3EC #B7DCFB #C6D2FD #D9F6CC` | `#FFB4A6 #FFD3A1 #FFEF9E #B5F0CD #ADD9FF #D9C3FF` |
| Ink | `#0D2B33` | `#281A3F` |
| Background | `#F4FBFA` | `#FFFAF5` |
| Gradient text | `#0A655B → #0B607E → #35509F` | `#A61E52 → #7A2CAE → #1B57AD` |
| Button (white text) | `#0A6C60 → #0C6786 → #3D58AD` | `#B4235A → #7A2FB8 → #1F5FBF` |
| Display / body | Fraunces / Manrope | Young Serif / Figtree |
| Shapes | Arches | Blob photo, bento tiles, tilted notes |

Pastel stops are for surfaces only. Text uses the ink or the deep gradients.

## Shared rules
- Radius: cards 28px, panels 36–44px, buttons and nav fully round.
- Spacing: sections `clamp(3.5rem, 8vw, 7.5rem)`; container 1200px.
- Shadow: large, soft, tinted with the palette.
- Targets at least 44px. Focus: 3px ink outline plus white halo.
- Icons: inline SVG, no emoji.

## Background
One fixed layer per section, each with four radial-gradient blobs from that section's
`data-mix`. Layers cross-fade by scroll position (opacity), blobs drift 22–31s (transform).

## Motion
- Entrance: 0.9–1s `power3.out`, 0.12s stagger, once.
- Parallax: images and decorative chips only, 18–30px, `scrub: 0.8`.
- Hover lift 3–8px. Sliding nav underline. Button gradient flows over 9s. Scroll progress bar.
- `prefers-reduced-motion`: no drift, flow, entrances or parallax. Colour still follows scroll.
- No JS or no GSAP: all content visible.

## Departures from the skill's suggestions
| Skill suggested | Used instead | Why |
|---|---|---|
| Flat Design: no gradients or shadows | Aurora UI + Motion-Driven | Brief asks for obvious gradients and soft shadows |
| Navy blue with orange accent | The two palettes above | Brief asks for a topic-matched soft gradient family |
| Inter + Playfair Display | Fraunces + Manrope, Young Serif + Figtree | Suggested mood was "poster, manifesto"; these are warmer |
| "Trust & Authority": badges, certifications, stats, logo carousel | Left out | No real credentials exist; the brief forbids invented ones |
| "Contact Sales" call to action | "Book an appointment" | Consumer service |
| Flip page transitions | Left out | Adds risk and little value on a small static site |
| SplitText character reveals | Block-level stagger | Calmer, and keeps headings intact for screen readers |
| 8–12s aurora loop | 22–31s | Brief asks for slow, unhurried drift |
| Pinned scroll sections | None | Would block content and hurt phones |

No result matched the `landing` search for a local booking service, so section order follows the brief.

## Needed from the owner
Agency name, address, phone, email, hours, services, prices (if shown), real reviews,
and where booking requests should be sent.
