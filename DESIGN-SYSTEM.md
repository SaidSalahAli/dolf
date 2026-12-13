# Dolf design system

Every page is assembled from the same small set of tokens, components and section patterns.
Each section pattern has a matching motion pattern, so a page looks and moves like the homepage
simply by being built from these parts.

## 1. Tokens — `styles/tokens.css`

| Group | Tokens |
|---|---|
| Colour | `--navy` brand, `--deep` night, `--sand` desert, `--gulf` accent, `--gulf-ink` accent on light, `--mute` / `--mute-d` secondary text |
| Type | `--f-display` IBM Plex Sans Condensed, `--f-text` IBM Plex Sans; scale `--t-hero`, `--t-h1`, `--t-h2`, `--t-h3`, `--t-statement`, `--t-lead`, `--t-body`, `--t-small` |
| Space | `--w-max`, `--gutter`, `--s-section`, `--s-block` |
| Shape | `--r-card`, `--r-pill` |
| Motion | `--e-out`, `--e-inout`, `--d-fast`, `--d-mid`, `--d-slow` |

### Tones
Every section takes one tone: `white`, `sand`, `navy`, `deep` or `gulf`.
A tone sets `--bg`, `--fg`, `--fg-2`, `--line`, `--accent` and the button colours, and every component reads
only those, so any component works on any tone. Alternate tones down the page so neighbouring sections never share one.

## 2. Components — `components/ui`

| Component | Use |
|---|---|
| `Lines` | Titles split into masked lines (hero titles, pinned-step titles). `toLines()` splits a string automatically. |
| `Words` | Sentences split into words for read-along statements. |
| `Chars` | Titles split into letters (horizontal panels, stacked cards). |
| `Prose` | Long text from data files: `## ` heading, `- ` list item, plain line paragraph. |
| `Button` | `solid` (primary) or `line`. Internal links use client navigation. |
| `Logo` | Client or partner logo at its optical size (see section 5). |

## 3. Section patterns — `components/sections`

| Pattern | Motion (`data-m`) | When to use |
|---|---|---|
| `Hero` | `hero`: lines rise on load, part on scroll; shader background | First section of every page |
| `Statement` | `words`: comes into focus word by word | One idea in one sentence |
| `PinnedSteps` | `steps`: section holds, steps light up, counter follows | 3 to 5 ordered steps or principles |
| `HorizontalPanels` | `hpanels`: travels sideways, titles flip in and fill | 4 to 6 parallel items of equal weight |
| `StackCards` | `stack`: cards stack; halftone and letters ride one wave | Links to detail pages (work, products, articles) |
| `LogoMarquee` | CSS, pauses on hover | A glance at the client base |
| `LogoWall` | `data-rise` | The full list, grouped |
| `Counters` | `data-count` | Up to four headline numbers |
| `Split` | `data-rise` | Long reading with a sticky label |
| `CtaBand` + `Footer` | `words`, shader | Last section of every page |

### Page recipe
`Hero` → one `Statement` → one structured pattern (`PinnedSteps`, `HorizontalPanels` or `StackCards`) → `CtaBand`.
Keep pages to three or four sections. Keep copy to one sentence per idea; detail belongs on detail pages.

## 4. Motion — `lib/motion`

- `engine.ts` walks the page in document order and wires each `data-m` pattern, so pinned sections always
  count the space of the ones above them. It also handles `data-rise`, `data-count` and `canvas[data-flow]`.
- `home.ts` holds the homepage's own moments: the opening screen, the dotted year, the AI Expert staircase.
- `fields.ts` holds the canvas and WebGL surfaces (shader, dotted year, halftone cards). They pause off screen.
- `components/layout/MotionRoot.tsx` loads the engine after the page is interactive and tears it down on navigation.
- Before motion starts, the `mo` class puts elements in their starting state. With reduced motion, or if the
  engine has not started within 6 seconds, the class is removed and everything is shown as plain content.

To add a pattern: build the section component with `data-m="name"`, add its CSS to `styles/sections.css`,
and add a function to `patterns` in `engine.ts`.

## 5. Logos — `public/logos`, `lib/data/logos.ts`

Each logo is made transparent, trimmed, cleaned of frame lines and stray marks, and given a width and height so
that every logo covers the same visual area (wide wordmarks get shorter, square emblems get taller).
At rest they show in one ink colour for the tone; on hover they show their brand colours.
The sizes in `lib/data/logos.ts` are generated; regenerate them rather than editing by hand.
Logos are cached by browsers for 30 days, so whenever the files change, raise `LOGO_VERSION` in `components/ui/Logo.tsx`.

## 6. Content — `lib/data`

| File | Holds |
|---|---|
| `site.ts` | Navigation, contact, homepage copy, domains, delivery stages, solutions, products, advisory, about, privacy |
| `posts.ts` | Articles |
| `logos.ts` | Clients, partners and logo sizes |

## Header

The header holds the logo, the name of the chapter being read, "Talk to us" and "Menu". A thin gulf line under it shows how far down the page you are.
On screens wider than 900px it moves to a thin rail on the right edge once you scroll: menu at the top, the chapter written vertically in the middle, "Talk to us" at the bottom, and the reading line along its edge. The rail has no background; it reads the tone under it and takes navy ink on white, sand and gulf, white ink on navy. On phones it stays a bar at the top.
Chapters come from `data-chapter` on sections. Section components set it for you (Hero uses its kicker, StackCards and Split use their title, LogoMarquee says "Clients", CtaBand says "Contact"); pass `chapter` to Statement or HorizontalPanels to name one. A section without a chapter keeps the previous one.
The menu covers the whole screen: one page per line, with one sentence from `nav[].note` in `lib/data/site.ts`. Smooth scrolling pauses while it is open (`dolf:menu` event).
