# Enquiries: requirements

**Feature:** every enquiry reaches us, from the right kind of visitor, and junk doesn't.
**Route:** `/contact`

## In scope

| Area               | Requirement                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| Kinds              | A website · An online store · An app or first product · An automation · A calling agent · Not sure yet |
| Links              | Each service page button opens the form with its kind already chosen                                   |
| Business name      | Optional. Filled in from the board, easy to clear. Saved in `Lead.company`                             |
| Alert              | An email to us for each saved enquiry, with the answers and a link to the admin                        |
| If the alert fails | The enquiry is saved, the visitor sees success, and the failure is written to the server log           |
| Trap field         | Invisible to people. If it's filled, the form says "sent" and nothing is saved                         |
| Limit              | 5 enquiries an hour from one internet address. If Redis can't be reached, the enquiry goes through     |
| Headers            | Content rules, no framing of our site by others, no sniffing, short referrer. `X-Powered-By` off       |

No table changes: `Lead.kind` is free text and `Lead.company` exists. Old enquiries with the kind `product` keep working.

## Settings

| Name               | For                                        | Without it                     |
| ------------------ | ------------------------------------------ | ------------------------------ |
| `RESEND_API_KEY`   | Sending alerts                             | No alerts. Enquiries are saved |
| `ALERT_EMAIL_TO`   | Where alerts go                            | No alerts                      |
| `ALERT_EMAIL_FROM` | Sender address, on a domain we've verified | No alerts                      |

## Text

| Item                     | Text                                                                                                                                                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Heading                  | Tell us what you're opening                                                                                                                                                                                       |
| Line                     | Tap the answers that fit and tell us where to reply. There's no message to write.                                                                                                                                 |
| First question           | What do you need?                                                                                                                                                                                                 |
| Automation: questions    | What takes up your time? (Bills and payments · Orders and stock · Enquiries and follow-ups · Reports and sheets · Something else) · How is it done now? (By hand · In sheets · In apps that aren't connected)     |
| Calling agent: questions | What should it handle? (Bookings · Common questions · Order updates · Calling people back · Something else) · How many calls a day? (Up to 10 · 10 to 50 · More than 50 · Not sure)                               |
| Online store: questions  | What will you sell? (Clothes and accessories · Food and drink · Home and gifts · Beauty and health · Something else) · Where do you sell now? (Nowhere yet · Instagram or WhatsApp · A marketplace · My own site) |
| Business name            | Business name (optional)                                                                                                                                                                                          |
| Reply                    | Email or phone number                                                                                                                                                                                             |
| Too many                 | That's a lot of enquiries from one place. Please try again in an hour, or write to us directly.                                                                                                                   |
| Sent                     | Got it. We'll reply to {contact}.                                                                                                                                                                                 |

## Decisions

| #   | Decision                                | Why                                                |
| --- | --------------------------------------- | -------------------------------------------------- |
| 1   | A missing alert never shows as an error | The visitor did their part and we have the enquiry |
| 2   | The limit gives way if Redis is down    | A lost customer costs more than some spam          |
| 3   | No picture puzzle for visitors          | It punishes people for what bots do                |
