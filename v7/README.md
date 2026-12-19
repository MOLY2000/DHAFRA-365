# DHAFRA 365 V7 — DHAFRAN Natural Emirati Voice

Live: https://moly2000.github.io/DHAFRA-365/v7/

## What changed from V6
- **Saif — a real Emirati-dialect voice.** DHAFRAN speaks with Saif, an Emirati male voice from Munsit (CNTXT AI, Abu Dhabi), called through the DHAFRAN Cloudflare Worker (`POST /tts`, dialect `emirati`). The API key lives only as a Worker secret. If the service is unavailable, the page falls back to the browser's Emirati voice so DHAFRAN never goes silent.
- **Natural Emirati voice, free.** DHAFRAN now ranks the browser's voices and picks Microsoft's neural UAE voices (Hamdan / Fatima, `ar-AE`) that are built into Microsoft Edge at no cost. Fallback order: other natural `ar-AE` voice → Gulf Arabic → any Arabic voice. Visitors can switch voice; the choice is remembered on their device.
- **Edge hint.** If no natural Emirati voice is available (e.g. Chrome on Windows), the panel explains how to get it and offers a one-click "open in Edge" link on Windows.
- **Conversational speech.** Replies are cleaned for speech (no emojis, lists, links; "AED" → "درهم") and spoken as short phrases with natural pauses. This also avoids browsers cutting long utterances.
- **Voice conversation mode.** When sound is on, a finished spoken question is sent automatically; otherwise the transcript stays editable before sending.
- **Emirati-dialect brain (worker V7).** New system prompt in Emirati dialect, dialect glossary (e.g. "ياي" = coming), spoken-length answers, and a curated Al Dhafra knowledge base so the agent does not invent places, prices or phone numbers. Code: `/worker/dhafran-worker.js`.

## Local Partners Marketplace (demo)
Responding to tester feedback ("let me book a camp from the platform, with everything in one trusted place"), V7 adds a **Partners** section: demo quad-bike rentals, a family dates shop and a desert camp company. Visitors add items to one trip basket and send booking requests (no payments). The section shows the business model — a 5% commission per confirmed booking or an 1,800 AED annual partner plan — how much of each booking stays with local businesses, and a partner calculator with break-even. All partners, prices and plans are illustrative and to be validated with Al Dhafra businesses.

## First real local partner: Al Kristala Farm (مزرعة الكريستالة)
A local Al Dhafra farm producing premium dates, date syrup (dibs) and Sidr honey agreed to join DHAFRA 365 as its first real partner and shared its products and prices, now listed in the platform's partners section. Proof: [proof/partner-crystal-farm](../proof/partner-crystal-farm/README.md).

## Real map
The schematic map is replaced by a Leaflet map with free Esri satellite imagery and OpenStreetMap, real coordinates for Al Dhafra places (OpenStreetMap/Nominatim), demo partner pins (approximate), and Google Maps directions links.

## Al Dhafra Ambassador (demo)
Visitors film a 15–60 s video at a featured spot (Moreeb Dune, Mezaira'a Fort, Al Mirfa coast, Dalma Island), post it with #DHAFRA365, and submit the link to unlock a next-season reward (Explorer: 10% partner discount; Storyteller: 3 videos or 5,000+ views → 15% + Ambassador Evening invitation). Rewards are illustrative, partner-funded marketing, issued after partner verification in the pilot. Partner and ambassador photos are AI-generated illustrations.

## Impact & proof
One page for judges: who in Al Dhafra gains and what, real tester results, changes made from feedback, V3→V7 timeline and the business model: https://moly2000.github.io/DHAFRA-365/v7/proof.html

## Plan my day
Time-aware day planner: sunset calculated for the chosen date in Liwa (NOAA formula), daylight stops in shortest order from the start point, Moreeb Dune timed for sunset, the camp after dark, estimated drive times, route on the map and in Google Maps. DHAFRAN follows the same ordering rule.

## Market landscape: competitors and how DHAFRA 365 differs
Researched 14 Dec 2026 from public sources. We reviewed 15+ apps, platforms and programmes serving visitors to Abu Dhabi and Al Dhafra. Each covers part of the journey; none keeps the value of a visit inside Al Dhafra after the season.

| Group | Examples | What they do | The gap |
|---|---|---|---|
| Official Abu Dhabi platforms | Ask Abu Dhabi (DCT), Experience Abu Dhabi app, Liwa International Festival app | AI itinerary assistant from official content; emirate-wide guide; festival calendar and camping/RV booking | Ask Abu Dhabi states it cannot book or take payments; festival app is seasonal (11 Dec–2 Jan); not built around Al Dhafra's small businesses all year |
| Global booking platforms | GetYourGuide, Headout, Pelago, Expedia, Airbnb Experiences | Liwa safaris, camps, quad rides with payment | Many trips depart from Abu Dhabi or Dubai; family date shops rarely listed; commission leaves the region |
| AI travel assistants | Emirates NBD AI Travel Assistant, Tripy, Obaid, ChatGPT | Chat-based trip planning, some with voice and loyalty passes | Outbound, Dubai-first or UAE-wide; not focused on Al Dhafra, its dialect or producers |
| Date & farm platforms | eZad (Agthia / Al Foah), Landscaper, Smart Palm | B2B date auctions, farm marketplace, palm-farm management | Serve farmers and traders, not visitors in Liwa |
| Referral & ambassador programmes | Dubai Invite, Visit Abu Dhabi influencer ambassadors | Reward residents for inviting visitors; contracted influencers | Not open to every visitor, not tied to Al Dhafra spots, not partner-funded |

| Capability | Ask Abu Dhabi | Liwa festival app | Global booking sites | AI travel apps | **DHAFRA 365** |
|---|---|---|---|---|---|
| Focused on Al Dhafra, all year | ✗ | Seasonal | ✗ | ✗ | ✓ |
| Emirati dialect + Emirati voice | Not stated | ✗ | ✗ | Partly | ✓ |
| Understands visitors' dialects (Iraqi, Gulf) and English | Not stated | ✗ | ✗ | Partly | ✓ |
| Books small local businesses in one basket | ✗ | Camping only | Partly | Partly | ✓ |
| Ranks experiences by local impact (DARE) | ✗ | ✗ | ✗ | ✗ | ✓ |
| Every visitor can be a partner-rewarded ambassador | ✗ | ✗ | ✗ | Partly | ✓ |
| Visitor gives back (Leave Your Mark, Impact Passport) | ✗ | ✗ | ✗ | ✗ | ✓ |

**Position:** a local layer that complements official channels — DHAFRA 365 can feed verified Liwa businesses, spots and stories into Experience Abu Dhabi and the Liwa festival app, and keep visitors connected after the festival.

**Honest risks:** official players are stronger in data and reach (we partner rather than compete); Emirati voice AI such as Munsit and Falcon-Emirati is available to everyone (our edge is the full loop: dialect + local booking + impact + returning ambassadors); one real partner has joined (Al Kristala Farm) and the others are still demo (next step: onboard more Al Dhafra businesses).

Sources: [Ask Abu Dhabi](https://visitabudhabi.ae/en/plan-your-trip/essential-info/ask-abu-dhabi) · [Liwa festival app](https://www.khaleejtimes.com/travel/uae-attractions/abu-dhabi-liwa-international-festival-2026-start-official-app) · [Emirates NBD AI Travel Assistant](https://www.zawya.com/en/press-release/companies-news/emirates-nbd-elevates-customer-travel-experience-with-launch-of-uaes-first-bank-led-ai-travel-assistant-in-collaboration-with-visa-and-tripadvisor-1509819) · [Tripy](https://www.timesofai.com/press-release/tripy-launches-the-worlds-first-ai-native-platform-for-travel-events-and-city-intelligence/) · [eZad](https://www.mediaoffice.abudhabi/en/economy/adafsa-and-agthia-group-announce-the-results-of-date-trading-markets-launched-to-support-uae-date-farmers/) · [Landscaper, Smart Palm](https://en.aletihad.ae/news/culture/4680844/) · [Dubai Invite](https://www.propertyfinder.ae/blog/?p=214717) · [Munsit Emirati](https://mena.entrepreneur.com/technology/cntxt-ai-introduces-munsit-emirati-tts-the-most-accurate/504199) · [Falcon-Emirati](https://www.zawya.com/en/press-release/companies-news/tii-launches-falcon-emirati-alongside-new-arabic-ai-models-for-speech-and-visual-text-understanding-1523900)

## Cost
Zero. Cloudflare Workers + Workers AI free daily allocation, Munsit free signup credits, browser speech APIs. No secrets in this repo.

## Honest limits
- The natural Emirati voice depends on the browser (best in Microsoft Edge on Windows, macOS, Android, iOS). Other browsers fall back to their installed Arabic voice.
- Speech recognition and Edge online voices are processed by the browser vendor's service.
- No live web search; event dates must be checked on official sites.
