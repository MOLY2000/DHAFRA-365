# DHAFRA 365 V7 — DHAFRAN Natural Emirati Voice

Live: https://moly2000.github.io/DHAFRA-365/v7/

## What changed from V6
- **Saif — a real Emirati-dialect voice.** DHAFRAN speaks with Saif, an Emirati male voice from Munsit (CNTXT AI, Abu Dhabi), called through the DHAFRAN Cloudflare Worker (`POST /tts`, dialect `emirati`). The API key lives only as a Worker secret. If the service is unavailable, the page falls back to the browser's Emirati voice so DHAFRAN never goes silent.
- **Natural Emirati voice, free.** DHAFRAN now ranks the browser's voices and picks Microsoft's neural UAE voices (Hamdan / Fatima, `ar-AE`) that are built into Microsoft Edge at no cost. Fallback order: other natural `ar-AE` voice → Gulf Arabic → any Arabic voice. Visitors can switch voice; the choice is remembered on their device.
- **Edge hint.** If no natural Emirati voice is available (e.g. Chrome on Windows), the panel explains how to get it and offers a one-click "open in Edge" link on Windows.
- **Conversational speech.** Replies are cleaned for speech (no emojis, lists, links; "AED" → "درهم") and spoken as short phrases with natural pauses. This also avoids browsers cutting long utterances.
- **Voice conversation mode.** When sound is on, a finished spoken question is sent automatically; otherwise the transcript stays editable before sending.
- **Emirati-dialect brain (worker V7).** New system prompt in Emirati dialect, dialect glossary (e.g. "ياي" = coming), spoken-length answers, and a curated Al Dhafra knowledge base so the agent does not invent places, prices or phone numbers. Code: `/worker/dhafran-worker.js`.

## Cost
Zero. Cloudflare Workers + Workers AI free daily allocation, Munsit free signup credits, browser speech APIs. No secrets in this repo.

## Honest limits
- The natural Emirati voice depends on the browser (best in Microsoft Edge on Windows, macOS, Android, iOS). Other browsers fall back to their installed Arabic voice.
- Speech recognition and Edge online voices are processed by the browser vendor's service.
- No live web search; event dates must be checked on official sites.
