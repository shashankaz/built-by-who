# Roadmap

The order of work. Each feature has a folder in `specs/features/` with `requirements.md` (what and why, with the text), `plan.md` (tasks) and `validation.md` (how we know it's right).

## Rules

- The owner approved the whole plan on 2026-12-31. Features are built in order, without stopping for approval.
- We stop and ask only if the street test doesn't look premium, or if the idea, the big moment or the list of sections has to change.
- Each feature is looked at on desktop and phone, and fixed, before the next one starts.
- Work happens on the branch `upgrade/your-name-on-the-board`. Commits and pushes happen when the owner asks.
- Once a text is built, the code is its source. The specs keep the reasons.

## Features

| Order | Feature                                                | Spec                         | Status |
| ----- | ------------------------------------------------------ | ---------------------------- | ------ |
| 1     | Street test: one render, live name on the board, fonts | `2026-12-31-your-shop`       | done   |
| 2     | Base: colours, type, header, footer, buttons           | `2026-12-31-base`            | done   |
| 3     | Home, sections 1 to 5: your shop                       | `2026-12-31-your-shop`       | done   |
| 4     | The street and the work pages                          | `2026-12-31-street-and-work` | done   |
| 5     | Services, pricing, tools, about, privacy, other pages  | `2026-12-31-pages`           | done   |
| 6     | Enquiries: options, alerts, spam protection            | `2026-12-31-enquiries`       | done   |
| 7     | Final checks, share image, README                      | `2026-12-31-launch`          | done   |

Still open: real email delivery, a real phone, Safari, and Word Portrait inside our window. Each is marked ⬜ in its `validation.md`.

Later, not now: blog, more tools (added through the admin), real client projects (added through the admin).

Admin now also edits contact details, people, FAQs, main page titles and intros, and published work, including pictures, video and live addresses. Street art, shop animation and enquiry questions stay in code. Samples always carry the label "Concept by us, not a client".

## Needed from the owner before going live

1. Public email, WhatsApp number, names and a line about each person, in the admin under Contact.
2. Published work, including pictures, video and live addresses, in the admin under Work.
3. An account with an email service, and its key entered in the settings.
4. The live site's database and Redis settings.
5. A yes to the promises listed in `2026-12-31-pages/requirements.md` under "Promises to confirm".
