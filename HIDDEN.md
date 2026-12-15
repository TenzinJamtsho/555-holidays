# Hidden for launch: what to add back later

Everything below was hidden or reworded in December 2026, so the live site shows no `[PLACEHOLDER]` text.
Nothing was deleted: each item is either behind a switch or kept as a comment next to where it goes.

## Switches (src/config.js → `SHOW`)

Set a switch to `true` to bring the whole thing back.

| Switch | What it hides | Needs before turning on |
|---|---|---|
| `SHOW.reviews` | Homepage chapter "In their words" (guest letters, "Read more reviews") and the Google rating badge in the homepage hero | Real reviews, rating, review count and the Google reviews link (`reviews`, `rating`, `reviewCount`, `googleReviewsUrl` in src/data/site.js) |
| `SHOW.guides` | Homepage chapter "Your companions", About › "Our guides", every `/guides/...` page, the footer link "Our guides" | Name, photo, languages, years, home valley, short bio and favourite place for each guide (`guides` in src/data/site.js) |
| `SHOW.legal` | Footer links "Terms & Conditions" and "Privacy Policy" | The two pages themselves |

The homepage chapter numbers renumber themselves: with both hidden, "Good to know" is 05 and "Your chapter" is 06.
The trust strip (licence and Guide Association of Bhutan) moved from the reviews chapter to below the homepage FAQ, so it still shows.

## Commented out (still in the code, marked with `/* ... */` or `{/* ... */}`)

| Where | What was hidden |
|---|---|
| Homepage › "Who we are" | Impact numbers: [XX] local families, [XX] trees, [XX]% team from villages, 3 offices (`impact` in src/data/site.js) |
| Homepage › reviews | "[X] average from [X] reviews on Google & TripAdvisor" line |
| Trust strip (src/data/site.js `trust`) | ABTO member; TripAdvisor rating. "[VERIFY]" removed from Guide Association of Bhutan |
| Moments › "Thimphu after dark" | [CONFIRM VENUES YOU RECOMMEND] |
| The Heartland & Highlands, and the planner | [CONFIRM FLIGHT SCHEDULE] for the Bumthang → Paro flight |
| FAQ › What if I need to cancel? | [LINK TO FULL TERMS & CONDITIONS] (now says "We'll explain the full terms with your quote") |
| FAQ › How do I pay? and Travel info › Costs | [CONFIRM YOUR DEPOSIT & PAYMENT TERMS] |
| FAQ › Solo and women travellers | [CONFIRM FEMALE GUIDE AVAILABILITY] |
| Travel info › Getting there | [CONFIRM CURRENT ROUTES] (Drukair / Bhutan Airlines) |
| Travel info › Health | [ADD ALTITUDE ADVICE FROM YOUR TREKKING TEAM] |
| Festivals › Trongsa Tshechu | [DEC 2026 / JAN 2027 DATES] → shows "Dates to be announced" |
| Festivals › Royal Highland Festival | "23 – 24 Oct [CONFIRM 2027]" → shows "Late October · 2027 dates to be announced" |
| Festivals › Thimphu Tshechu | "[SMALL GROUP · MAX X] or Private" → shows "Private" |

## Reworded (not hidden)

| Where | Change |
|---|---|
| Enquiry forms, planner, FAQ page | "usually within [XX] hours" → "usually within a day". Change it if you promise a different reply time |
| Tour pages without an itinerary | "[DAY-BY-DAY ITINERARY]" removed; the sentence "We'll send a full day-by-day plan with your quote…" stays |
| Travel info › drive times | Trashigang – Samdrup Jongkhar changed from "3 hrs* [CHECK: seems short]" to "6–7 hrs" (180 km of mountain road) |

## Drafted by Claude: please check with the team

Placeholder tour descriptions, highlights and trek grades were replaced with drafts (marked `DRAFT` in src/data/site.js):

- Wonderful West Bhutan: description and highlights
- Central Bhutan Impression: description and highlights
- Jumolhari Base Camp Trek: grade *Moderate–Challenging*, description, highlights
- Druk Path Trek: grade *Moderate*, description, highlights
- Bumthang Cultural Trek: grade *Easy–Moderate*, description, highlights
- Bumdra Trek: grade *Moderate*, fuller description, one extra highlight
