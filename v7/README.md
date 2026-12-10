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

## Real map
The schematic map is replaced by a Leaflet map with free Esri satellite imagery and OpenStreetMap, real coordinates for Al Dhafra places (OpenStreetMap/Nominatim), demo partner pins (approximate), and Google Maps directions links.

## Al Dhafra Ambassador (demo)
Visitors film a 15–60 s video at a featured spot (Moreeb Dune, Mezaira'a Fort, Al Mirfa coast, Dalma Island), post it with #DHAFRA365, and submit the link to unlock a next-season reward (Explorer: 10% partner discount; Storyteller: 3 videos or 5,000+ views → 15% + Ambassador Evening invitation). Rewards are illustrative, partner-funded marketing, issued after partner verification in the pilot. Partner and ambassador photos are AI-generated illustrations.

## Cost
Zero. Cloudflare Workers + Workers AI free daily allocation, Munsit free signup credits, browser speech APIs. No secrets in this repo.

## Honest limits
- The natural Emirati voice depends on the browser (best in Microsoft Edge on Windows, macOS, Android, iOS). Other browsers fall back to their installed Arabic voice.
- Speech recognition and Edge online voices are processed by the browser vendor's service.
- No live web search; event dates must be checked on official sites.
