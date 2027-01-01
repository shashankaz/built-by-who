# Your shop: requirements

**Feature:** the top half of the home page, where a visitor's own shop opens for the evening.
**Route:** `/`, sections 1 to 5.

## Goal

The visitor has put their own name on a sign and seen what each of our services does for a business like theirs. They never had to read the word "solution".

## What happens

One picture of a shop front stays in place while five short texts pass. The picture changes as each arrives.

| #   | Text on screen                      | The shop                                                                                                                    |
| --- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | What's your business called?        | Dusk. Shop closed, lamps off. What they type appears on the board, letter by letter. Pressing the button turns the lamps on |
| 2   | First, people can find you          | The board's lamps are on. A phone shows a small site in the visitor's name                                                  |
| 3   | Late at night, still booking        | The shop lights up inside. The door sign says closed, and a booking arrives on the phone                                    |
| 4   | The phone rings, and it's answered  | A short written call, line by line, marked "Example call"                                                                   |
| 5   | Upstairs, the paperwork does itself | The upstairs window lights. One order runs along a line into three finished jobs                                            |

Scrolling back plays it in reverse. Without animation, the five texts stand one below the other, each with its own picture or demo.

**The name.** Up to 40 characters. Long names shrink, then break into two lines. Empty means "Your name here". It's kept for this visit and offered on the contact form.

**The kind of place.** Six choices. The choice changes the shop window and the examples in 2 to 5.

**Phones.** The shop fills the top part of the screen and stays there. The texts pass below it.

## Out of scope

- Uploading a logo. Choosing colours. Downloading the picture.

## Text

### 1

| Item             | Text                                                                                                       |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| Heading          | What's your business called?                                                                               |
| Line             | Type it, and watch your shop open. We build websites, online stores, apps, automations and calling agents. |
| Name box label   | Business name                                                                                              |
| Button           | Light it up                                                                                                |
| Choices, heading | What kind of place is it?                                                                                  |
| Choices          | Clinic · Shop · Café · Classes · Online store · Something else                                             |
| Board when empty | Your name here                                                                                             |
| Small line       | It stays on your screen. We don't see it unless you send it to us.                                         |

### 2 to 5

| #   | Heading                                        | Line                                                                                                                                                                   | Link                       |
| --- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 2   | First, people can find you                     | A website in your own name: what you offer, where you are, and one clear way to reach you. It opens fast on an ordinary phone.                                         | Websites and online stores |
| 3   | It's 11:40 at night, and {someone just booked} | Customers book, order or pay when it suits them, on your site or in your own app. You read about it in the morning.                                                    | Apps and bookings          |
| 4   | The phone rings, and it's answered             | A calling agent picks up in your business's name, answers the questions you get every day and takes the booking. Anything it can't handle goes to a person you choose. | Calling agents             |
| 5   | Upstairs, the paperwork does itself            | One {order} becomes a bill, a reminder and a stock note, and nobody types it twice. We connect the apps you already use.                                               | Automations                |
| End |                                                | Your shop's open. Shall we build it for real?                                                                                                                          | Button: Start a project    |

### Examples for each kind

|               | Clinic                                                            | Shop                                                | Café                                                | Classes                                                         | Online store                                                                | Something else                                   |
| ------------- | ----------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------ |
| Site headline | Your dentist, round the corner                                    | New stock, every Friday                             | Coffee till late                                    | Maths that makes sense                                          | Made by hand, sent to your door                                             | Good work, done on time                          |
| Three items   | Check-up, Cleaning, Braces                                        | Kurtas, Bags, Gifts                                 | Filter coffee, Bun maska, Cold brew                 | Class 8, Class 9, Class 10                                      | Candles, Mugs, Gift boxes                                                   | What we do, Our work, Visit us                   |
| Button        | Book a visit                                                      | See what's new                                      | Book a table                                        | Try a free class                                                | Shop now                                                                    | Get a quote                                      |
| Someone just… | booked a check-up                                                 | ordered a kurta                                     | booked a table                                      | joined a class                                                  | placed an order                                                             | asked for a visit                                |
| Notice        | New booking: check-up, tomorrow 10:30                             | New order: 1 kurta, size M, paid                    | Table for 4, Saturday 8:00                          | New student: Class 9, trial on Monday                           | New order: 2 candles, paid                                                  | New visit: Thursday 11:00                        |
| Caller asks   | Are you open on Sunday?                                           | Do you have this in size M?                         | Can we get a table for six tonight?                 | Is there a batch after school?                                  | Where's my order?                                                           | Can someone come and look this week?             |
| Agent answers | We're closed on Sunday. I can book you for Monday at 10. Shall I? | Yes, two are left. Shall I keep one for you till 7? | Yes, at 8:30. What name should I put it under?      | Yes, 5 to 6 on weekdays. Would you like a trial class?          | It left yesterday and arrives tomorrow. Shall I send you the tracking link? | Yes, Thursday at 11 is free. Shall I book it?    |
| Result        | Booked: Monday, 10:00                                             | Kept aside till 7:00                                | Booked: 6 people, 8:30                              | Trial class booked                                              | Tracking link sent                                                          | Visit booked: Thursday, 11:00                    |
| One … becomes | booking → Bill ready, Reminder sent, Diary updated                | sale → Bill sent, Stock updated, Reorder note made  | booking → Table marked, Reminder sent, Kitchen told | sign-up → Fee receipt sent, Batch list updated, Parent messaged | order → Bill sent, Stock updated, Courier booked                            | enquiry → Quote drafted, Reminder set, Team told |

The first line of every call is: "Hello, you've reached {name}. I'm the automatic assistant. How can I help?" The caller should know it isn't a person.

## Decisions

| #   | Decision                                                       | Why                                                               |
| --- | -------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | The name is live text, on a board seen straight from the front | Any name works at once, and it can be read out by a screen reader |
| 2   | The board is painted and lit by lamps, not a glowing logo      | A painter's sign is where a small signature belongs               |
| 3   | The agent says it's automatic                                  | It's fair to the caller, and we'd build it that way               |
| 4   | Five sections share one place                                  | It's one shop opening, not five features                          |
| 5   | The automation text names what this kind of business gets      | "Stock note" means nothing to a dentist                           |
