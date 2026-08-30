# Design Brief

## Direction

Obsidian & Gilt — a dark-luxury craft distillery site for Eston Roman, Goa's contemporary Indian spirits house, built on obsidian-charcoal depth with champagne-gold light.

## Tone

Refined maximalism: a moody, editorial, luxury-spirits aesthetic that leans into the bottle as artifact and the brand as heritage, never flashy.

## Differentiation

The champagne-gold text gradient on editorial serif headlines over glassmorphism surfaces — a "gilded glass" signature that reads unmistakably premium and craft-made.

## Color Palette

| Token      | OKLCH          | Role                                  |
| ---------- | -------------- | ------------------------------------- |
| background | 0.09 0.008 255 | Obsidian Slate base                   |
| foreground | 0.97 0.005 250 | Cream White text                      |
| card       | 0.15 0.01 255  | Warm Charcoal glass surface           |
| primary    | 0.75 0.14 90   | Champagne Gold accent / CTA           |
| secondary  | 0.62 0.13 75   | Amber Bronze secondary                |
| accent     | 0.75 0.14 90   | Champagne Gold highlights             |
| muted      | 0.18 0.012 255 | Muted surface                         |
| muted-fg   | 0.68 0.02 240  | Muted Grey body secondary             |
| destructive| 0.55 0.2 40    | Coral Orange (flavor/citrus accent)   |
| chart-3    | 0.85 0.17 95   | Zesty Yellow (flavor/citrus accent)   |

## Typography

- Display: Fraunces (editorial serif, stands in for Playfair Display) — headlines, hero, product names
- Body: General Sans (clean neutral sans, stands in for Inter) — paragraphs, UI, labels
- Mono: Geist Mono — ABV, tasting-note data, small technical labels
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-semibold tracking-tight`, label `text-xs font-semibold tracking-[0.2em] uppercase`, body `text-base text-muted-foreground`

## Elevation & Depth

Layered obsidian surfaces with gold-tinted hairline borders and a soft elevated shadow; depth comes from glass blur, ambient gold glow orbs, and parallax rather than heavy drop shadows.

## Structural Zones

| Zone    | Background            | Border              | Notes                                        |
| ------- | --------------------- | ------------------- | -------------------------------------------- |
| Header  | bg-background/80 blur | border-b gold-tint  | glass sticky nav with gold wordmark          |
| Content | bg-background         | —                   | alternate bg-muted/30 + glow orbs per section|
| Footer  | bg-card               | border-t gold-tint  | brand, quick links, social, responsibility   |

## Spacing & Rhythm

Generous section gaps (py-24 md:py-32) with tight card interiors (p-6/p-8); micro-spacing 4px rhythm inside cards, 8px grid across sections.

## Component Patterns

- Buttons: gold primary (bg-primary text-primary-foreground, hover lift + glow), ghost/outline secondary with gold border
- Cards: glass-card (blur + gold hairline border, rounded-2xl, shadow-elevated on hover)
- Badges: rounded-full, gold border, uppercase tracking label
- Age-gate: centered glass modal with gold rule and "Drink Responsibly" line

## Motion

- Entrance: fade-up stagger (0.7s cubic-bezier(0.22,1,0.36,1)) on hero and section reveals
- Hover: smooth 0.3s lift + gold border glow on cards and buttons
- Decorative: float-slow on hero bottle visual, shimmer on gold gradient text accents, parallax on hero layers

## Constraints

- Dark obsidian/charcoal is the default and only theme; no light mode
- Token-only styling — no raw hex/rgb color literals in components
- AA+ contrast for body text (cream on obsidian, gold on obsidian)
- Elegant stylized dark-luxury bottle renders/placeholders for all product visuals
- Age-gate modal (18+/21+) with "Drink Responsibly" on entry

## Signature Detail

The gilded-glass hero: a parallax floating dark-luxury bottle rendered against a champagne-gold gradient headline and ambient glow — the single unforgettable frame of the brand.
