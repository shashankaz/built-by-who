# The street and the work pages: requirements

**Feature:** five neighbours, each a site we made, and a page about each.
**Routes:** `/` section 6, `/work`, `/work/[slug]`.

## Goal

The visitor sees five sites that look nothing like each other, and believes the sixth could be theirs.

## What happens

On the home page the street moves sideways past five lit shops. Each shop window plays a short, silent clip of the real site. Pressing a shop opens its page. Its lights come on when you reach it, and stay on. On phones the visitor swipes. With reduced motion, or without JavaScript, the street is a row you scroll sideways, with still pictures.

## Rules

- Each site carries the label "Concept by us, not a client".
- "Open the site" shows only when the site's address is filled in, in `src/content/work.ts`.
- Clips are recorded from our own sites. They play only when visible, never with sound, and not under reduced motion.
- Projects added in the admin show below the five, under "Client work". With none, that part is hidden.
- `/work` is always shown now, because the five are always there.

## Text

| Place          | Item        | Text                                                                                                                            |
| -------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Home           | Heading     | Now meet the neighbours                                                                                                         |
| Home           | Line        | Five sites we designed and built from an empty page. The brands are made up. The sites are real.                                |
| Home           | Link        | See all our work                                                                                                                |
| `/work`        | Heading     | Five shops, one builder                                                                                                         |
| `/work`        | Line        | We made up five brands and gave each one a proper website. They're concepts, not client jobs, so you can judge the work itself. |
| `/work`        | Second part | Client work                                                                                                                     |
| `/work/[slug]` | Label       | Concept by us, not a client                                                                                                     |
| `/work/[slug]` | Parts       | The idea · What was hard · On a phone · Made with                                                                               |
| `/work/[slug]` | End         | Next door: {next site}                                                                                                          |

| Site         | What it is         | One line                                  | The idea                                                                        |
| ------------ | ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------- |
| GLUGG        | Soda               | A soft drink told as a comic              | A can bursts out of the first panel and drags you through the story             |
| MANZIL       | Burger place       | A burger built like a tower               | Each floor of the building is a layer of the burger                             |
| Nishabd      | Mountain hotel     | A hotel that sells silence                | A truck horn sets off and dies out, layer by layer, before it reaches your room |
| Nurai        | Filter-coffee café | A café seen in a steel tumbler            | The tumbler is a mirror, and the café bends around it                           |
| Peeth Peeche | T-shirts           | Front for the parents, back for the truth | Every tee is plain in front. You scroll to turn it round                        |

"What was hard" is written from each site's own specs, so that it's true.

## Decisions

| #   | Decision                                  | Why                                                                |
| --- | ----------------------------------------- | ------------------------------------------------------------------ |
| 1   | The work comes from a file, not the admin | These five are fixed, need clips, and must show without a database |
| 2   | Clips, not embedded sites                 | Five heavy 3D sites in one page would stop a phone                 |
