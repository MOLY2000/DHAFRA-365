# DHAFRA 365 · DHAFRAN — Guide for judges

**DHAFRAN turns every visit to Al Dhafra into income that stays with its people, during the festival and after it.**

Tatweer Hackathon Edition 2 · Track 2: Community · Team ظفرة 365 (Moamel Al-Ani)

| | Link |
|---|---|
| Live MVP | https://moly2000.github.io/DHAFRA-365/v7/ |
| Demo video (3 min) | https://moly2000.github.io/DHAFRA-365/v7/demo.mp4 |
| Impact and proof page | https://moly2000.github.io/DHAFRA-365/v7/proof.html |
| Partnership proof | [proof/partner-crystal-farm](proof/partner-crystal-farm/README.md) |
| DHAFRAN's code and knowledge base | [worker/dhafran-worker.js](worker/dhafran-worker.js) |

> The root page and the "Honest scope" lines at the top of the README describe the first version (V3), kept on purpose to show progress. The submitted MVP is the `v7/` folder.

## Try it in 3 minutes

1. **DHAFRAN, the Emirati AI guide (1 min).** Open the live MVP. Tap the DHAFRAN button in the corner, then 🔊 to switch the voice on. Ask in Arabic:
   `بركب قطار الاتحاد الساعة 8 الصبح من أبوظبي لليوا، وأبي أشوف الغروب في تل مرعب. متى أوصل وكيف أرتب يومي؟`
   DHAFRAN answers in Emirati dialect, spoken by "Saif", a real Emirati male voice. English works too.
2. **The real local partner (30 s).** Open **Partners**. The card marked "✓ Real local partner" is Al Kristala Farm, with its own photos, products and prices. **Order on WhatsApp** goes straight to the farm.
3. **Plan my day by train (1 min).** Open **By train** to see the next Etihad Rail train and the festival timetable. Then open **Plan my day**, choose "Etihad Rail from Abu Dhabi" and the 8:00 train, and press the button. The plan starts when the train reaches Liwa, times Moreeb Dune for sunset, and picks the train home.
4. **Proof (30 s).** Open the [proof page](https://moly2000.github.io/DHAFRA-365/v7/proof.html) and the [partner folder](proof/partner-crystal-farm/README.md).

## Who in Al Dhafra gains

| Group | What they gain | Status |
|---|---|---|
| Farms and family businesses | New customers, orders on their own WhatsApp at their own prices, repeat orders after the season | Live with 1 real partner |
| The whole region | Visitors leave the festival grounds for the forts, farms and Moreeb Dune, planned around the new train | Live |
| Young people of Al Dhafra | Paid roles as hosts, guides and video ambassadors recommended by DHAFRAN | Planned; ambassador rewards are demo |
| Visitors | One free guide in Emirati Arabic or English, a day plan and direct contact with producers | Live |

## How it works

```mermaid
flowchart LR
  V[Visitor's phone] --> S[GitHub Pages site<br/>v7: map, partners, planner, rail]
  S -->|chat| W[Cloudflare Worker<br/>dhafran-ai]
  W -->|reply| AI[Workers AI<br/>Llama model + curated Al Dhafra knowledge]
  W -->|Arabic reply| TTS[Munsit TTS<br/>voice: Saif]
  S -->|consented feedback| KV[(Cloudflare KV)]
  S -->|Order on WhatsApp| P[Al Kristala Farm]
```

- No accounts and no payments: the visitor contacts the producer directly, so the money goes to the producer.
- Running cost today: AED 0 on free tiers (GitHub Pages, Cloudflare Workers and KV, Workers AI).
- The planner computes sunset for the date in Liwa and estimates drive times from distance. Train times come from the official festival timetable.

## What is real and what is demo

| Part | Status |
|---|---|
| DHAFRAN chat and its replies | Real, live AI |
| Saif's Emirati voice | Real, live text-to-speech |
| Al Kristala Farm: name, photos, products, prices, WhatsApp | Real, confirmed in writing by the owner on 19 Dec 2026 |
| Etihad Rail timetable and fares | Real, from the official festival page and published fares, Dec 2026 |
| Map coordinates of towns, forts and Moreeb Dune | Real; Liwa and Madinat Zayed station pins are approximate and labelled so |
| Quad rides, camp and dates shop partners | Demo examples, labelled "demo" |
| Ambassador rewards | Demo |
| Drive times and opening hours | Estimates; opening hours are marked "confirm" |
| Bookings and payments | None yet: orders go to the partner on WhatsApp |

## Evidence from real users

Two real people outside the team tested the working core on their own devices on 10 Dec 2026 (anonymous codes, consented):

| Tester | Device | Ratings | What they said | What we changed |
|---|---|---|---|---|
| 03 · visitor | Laptop, Chrome | Relevance 5, ease 5, DHAFRAN 5, local-business support 4 (lowest score). Voice rated 5, but the voice was not switched on, so that rating does not count | "Link it to local businesses, e.g. book a camp from the platform" | Built the partners marketplace and one-basket booking the same day, and added a clear partner model and calculator |
| 2 · resident | iPhone, Safari | All 5 of 5 | "Everything is easy, especially bookings and choosing" | Tested after the change: found booking easy |

We excluded system checks, one duplicate and records that looked AI-written. Feedback now records whether Saif's voice actually played, chat turns and planner use.

**Limit:** two testers is the Milestone 3 minimum. The pilot target is 30 real visitors, most from Al Dhafra.

## Partnership

**Al Kristala Farm (مزرعة الكريستالة)**, a family farm in Al Dhafra producing premium dates, date syrup and Sidr honey:

- 14 Dec: first contact. 16 Dec: project explained and agreed by phone.
- 19 Dec: the owner saw his live listing and confirmed in writing that he joins the pilot.
- Screenshots, products and prices: [proof/partner-crystal-farm](proof/partner-crystal-farm/README.md).

## Business model and pilot

- Free for visitors. Partners pay AED 1,800 a year or 5% of a confirmed booking. Pilot partners pay nothing.
- 90-day pilot **targets** (not results): 10 Al Dhafra partners during the festival, 20 orders through DHAFRAN after it, 5 repeat orders from visitors who already went home.

## What is new

- A single male voice that speaks natural Emirati dialect (Saif), not a robotic or generic Arabic voice.
- A guide that sends each visitor to a named local producer, not just to places.
- A day plan built around the new Etihad Rail stations in Liwa and Madinat Zayed (opened 30 Nov 2026), timed to sunset.

## Changes after the 19 Dec deadline

These were added on 20 Dec for the demo day and do not change the submitted MVP:

- `?demo=1` view that shows only the three features presented on stage: https://moly2000.github.io/DHAFRA-365/v7/?demo=1
- An offline backup recording of DHAFRAN with the real voice: [demo-day/DHAFRAN_Demo_Backup.mp4](demo-day/DHAFRAN_Demo_Backup.mp4)
- The partner confirmation screenshot was cropped to the confirmation message itself.
- This guide (22 Dec).
