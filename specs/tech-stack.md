# Tech stack

`package.json` is the source of truth for versions. This file records the choices and limits that aren't visible there.

## Core

| Layer              | Choice                            | Notes                                                                                   |
| ------------------ | --------------------------------- | --------------------------------------------------------------------------------------- |
| Framework          | Next.js 16.5, App Router          | `cacheComponents` is on. Read `node_modules/next/dist/docs/` before using something new |
| UI                 | React 19, server components first | `"use client"` only for things that move or can be pressed                              |
| Styling            | Tailwind CSS 4                    | Colours and fonts are variables in `src/app/globals.css`                                |
| Animation          | CSS and a few lines of our own    | The `motion` package was removed: nothing needed it any more                            |
| Data               | PostgreSQL through Prisma         | No table changes in this upgrade                                                        |
| Sign-in and limits | Upstash Redis                     | Enquiries must still arrive if Redis is down                                            |
| Email alerts       | Resend, called with `fetch`       | Its key is a setting. Without it, enquiries are saved and no alert goes out             |
| Packages           | pnpm 11                           | Not npm: the lock file is pnpm's                                                        |

## Look

| Colour    | Hex       | Used for                                            |
| --------- | --------- | --------------------------------------------------- |
| Whitewash | `#EEF1EC` | Page background                                     |
| Ink       | `#14201F` | Text                                                |
| Petrol    | `#0F3B3F` | The evening, dark sections                          |
| Tungsten  | `#FFC65C` | Light only: lamps, lit windows, what is switched on |
| Vermilion | `#D63A17` | The signature and main buttons. Nothing else        |

**Type.** Rozha One for signs and headings, Hind for reading. Both cover English and Hindi, because a name like "शर्मा डेंटल" has to work on the board. Rozha One was compared on the rendered board with Khand, Yatra One, Laila and Baloo. Its thick and thin strokes look brushed by a sign painter, where the others look printed. It has one weight, so headings never use bold.

**Shape.** Flat, straight-on, like a shop front. Corners are square or barely rounded. No glass, no glow except from lamps.

## The street pictures

- Made by us in code and rendered with physically correct light. The source is in `buildbywho-art/`, a separate folder next to this one. Only finished pictures come into this repository.
- Seen straight from the front, so the visitor's name can be ordinary text lying exactly on the board.
- Each lamp is rendered on its own. The pictures are then added up, so every state (dark, board lit, shop lit, upstairs lit) is true to the same light.
- No 3D runs in the visitor's browser.

## Rules for the code

- Text and facts live in `src/content/`. Components hold no sentences.
- Dummy contact details and gaps show only while developing, through `showReminders` in `src/site.ts`.
- What a visitor types on the board stays in their browser (`sessionStorage`) unless they send the form. It is always rendered as text, never as HTML.
- Animate `transform`, `opacity` and `clip-path` only. No React state on every scroll step.
- Pin with `position: sticky`. Never lock or take over scrolling.
- Secrets live in settings (`.env`, never committed) and are read only on the server.

## Safety

- `next.config.ts` sets the security headers. Pages are made ahead of time, so the script rule has to allow inline scripts.
- Other sites can't show ours in a frame. Ours shows only tools marked `opensHere` in `src/content/tools.ts`.

## Quality limits

- `tsc`, `eslint` and the production build pass.
- On a simulated slow phone: main content within 2.5 s, layout shift under 0.1.
- Pictures are WebP. The first screen loads under 250 KB of them on a phone.
- Text contrast is at least 4.5 to 1.
