# DHAFRA 365 — One Visit. Lasting Impact.

**Judges: start with [JUDGES.md](JUDGES.md)** — the 3-minute path, what is real and what is demo, evidence and the partnership. The submitted MVP is [`v7/`](https://moly2000.github.io/DHAFRA-365/v7/).
Tatweer Hackathon / Community Track / MOLY2000

Bilingual static prototype: DARE rule-based discovery, schematic region map, local product and event discovery, voluntary Leave Your Mark drafts, and local Impact Passport. Open index.html or deploy all files at the root of GitHub Pages. No installation required.

## Honest scope
No live LLM, web search, routing, booking, payment, video publishing, verified volunteer activities or real economic impact. Sample offers and prices are illustrative; official links require manual checking. Data stays in browser local storage. Reset clears it. No API secrets belong in this public repository.

## Next architecture
Server-side AI agent with approved search/retrieval tools, source freshness and provenance, opt-in visitor preferences, geospatial routing, provider onboarding, consent and verified contributions. Test with local stakeholders before launch. Tree planting requires approved sites and maintenance; publication requires consent.

## V7 Natural Emirati Voice
Folder `v7/` (V6 unchanged). Free natural UAE voice (Microsoft Hamdan/Fatima neural voices in Edge) with smart fallback, speech-friendly replies, voice conversation mode, and a new Emirati-dialect worker grounded in a curated Al Dhafra knowledge base (`worker/dhafran-worker.js`). Live: https://moly2000.github.io/DHAFRA-365/v7/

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

## First real local partner: Al Kristala Farm (مزرعة الكريستالة)
A local Al Dhafra farm producing premium dates, date syrup (dibs) and Sidr honey agreed to join DHAFRA 365 as its first real partner and shared its products and prices, now listed in the platform's partners section. Proof: [proof/partner-crystal-farm](proof/partner-crystal-farm/README.md).

