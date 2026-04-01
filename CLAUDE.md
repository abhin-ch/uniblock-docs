# Uniblock Docs v2

## Project

Mintlify-powered documentation site for Uniblock's blockchain API platform.

- **Framework**: [Mintlify](https://mintlify.com) (docs.json config, MDX pages)
- **Dev server**: `mint dev` from repo root → http://localhost:3000

## Structure

```
docs.json          # Site config: nav, colors, fonts, theme
custom.css         # Brand CSS overrides (all typography, sidebar, components)
fonts/             # Self-hosted Geist font files (woff2)
index.mdx          # Landing page (mode: "custom", full-width)
get-started.mdx    # Get Started overview page
introduction.mdx   # API Overview (migrated from v1)
quickstart.mdx     # Getting started guide
resources/         # Pricing, compute units, providers, chains, domains
snippets/          # JSX components (ApiPlayground)
api-reference/     # API docs
chains/            # Chain pages
```

## Brand Guidelines

### Typography (Geist family — https://vercel.com/font)

**CRITICAL: Always use these fonts exactly as specified.**

| Role          | Font               | Weight | CSS                                          | Usage                                      |
|---------------|-------------------|--------|----------------------------------------------|---------------------------------------------|
| **Headings**  | Geist Pixel Square | 400    | `font-family: "Geist Pixel Square", sans-serif` | ALL h1, h2, h3 headings. Uppercase for h3. |
| Body          | Geist              | 400    | `font-family: "Geist", -apple-system, sans-serif` | Body copy, descriptions, paragraphs        |
| Labels        | Geist              | 500    | Same as body, weight 500                     | Sidebar group headers, metadata             |
| Buttons/Tabs  | Geist Pixel Square | 400    | Same as headings, uppercase, `letter-spacing: -0.42px` | Buttons, widget tabs, CTAs    |
| Code          | Geist Mono         | 400    | `font-family: "Geist Mono", ui-monospace, ...` | Code blocks, API endpoints               |

#### Key Typography Rules

- **Headings are ALWAYS Geist Pixel Square** — never regular Geist for h1/h2/h3
- h1: 36px, h2: 26px, h3: 18px uppercase
- Body text uses `font-feature-settings: "blwf", "cv03", "cv04", "cv09", "cv11"`
- Body text: 15px, line-height 26px, color #3B3B3B, letter-spacing -0.2px
- Geist Pixel is for designed moments (headings, buttons, card titles) — NOT body text
- All Geist Pixel text uses `font-weight: 400` (never bold)

### Colors

| Name           | Hex       | Usage                                    |
|----------------|-----------|------------------------------------------|
| Uniblock Blue  | `#1FB6FF` | Accent only: CTAs, links, highlights, sidebar group headers |
| Primary Text   | `#222222` | Headings on light backgrounds            |
| Body Text      | `#3B3B3B` | Paragraphs, body copy                    |
| Secondary Text | `#6A6A6A` | Captions, placeholders, metadata         |
| Border Light   | `#d1d1d1` | Dashed borders on light surfaces         |
| Border Dark    | `#292929` | Dashed borders on dark surfaces          |

### Color Rules

- **No gradients**, multi-color schemes, or warm accent tones
- Uniblock Blue is for **emphasis only** — never for body text
- **One accent per layout section** to keep visual weight intentional
- If a color isn't listed above, it's not part of the brand

### Component Patterns

- **Buttons**: Dashed outline border, Geist Pixel Square uppercase, hover fills dark left-to-right with white text (`.uni-btn` class)
- **Cards**: ALWAYS use `<BrandCard>` and `<BrandCardGrid>` from `/snippets/BrandCard.jsx` — NOT Mintlify's built-in `<Card>`. These have the gradient top with cross pattern, geometric icon, Geist Pixel Square uppercase title, and Geist body description. Import: `import { BrandCard, BrandCardGrid } from "/snippets/BrandCard.jsx";`
- **Card icons**: Use geometric symbols: ◆ ▲ ★ ● ■
- **Card gradients**: Rotate through: `#E8F6FF→#F0E8FF`, `#F0E8FF→#FFE8F6`, `#FFF5E8→#FFE8E8`, `#E8FFF5→#E8F6FF`
- **Active tab/selection**: Solid #1FB6FF background, white text
- **Sidebar group headers**: Uniblock Blue (#1FB6FF), Geist 13px weight 600
- **Sidebar active link**: Light blue background, blue text

## Conventions

- All pages are `.mdx` files with YAML frontmatter (`title`, `description`)
- Navigation is defined in `docs.json` → `navigation.tabs[].groups[].pages`
- Custom CSS goes in `custom.css` (referenced via `"css"` in docs.json)
- Self-hosted fonts live in `/fonts/` (woff2 format)
- Custom JSX components go in `/snippets/` as arrow function exports
- Prefer editing existing pages over creating new files
- Keep page titles concise and action-oriented
- Landing page (`index.mdx`) uses `mode: "custom"` for full-width layout
- V1 docs repo is at `B:\GitHub\Uniblock\mintlify-docs` for content migration
