# MoSA FAST
Standalone conversational Modern Standard Arabic course, separate from MoSA.

## Use
The app includes 60 chapters and lesson-specific Standard and Extended vocabulary. Dialogues show grammatical case endings (iʿrāb) and verb endings in context. Vocabulary entries remain in the saved glossary's citation forms. Lessons open from a title-only thread inbox and include a sublesson picker. Vocabulary uses the original MoSA-style toolbar, with Standard and Extended collections, lesson and confidence filters, list and card modes, audio listening, and display settings. Progress and confidence ratings are device-local. Audio uses saved ElevenLabs recordings, with no device-generated speech fallback. Missing recordings are identified in the app.

## GitHub Pages
Publish the main branch from its root directory. All app and service-worker URLs are relative to the project path. HTTPS is needed for progressive web app installation and offline caching. Open the served page on Safari and choose Share → Add to Home Screen to install on iPhone, or use your browser's install option. The site can be used without a network connection after the initial successful load and cache installation; individual MP3 recordings may require internet access.

The app discourages indexing with a robots meta tag; this is not access control. A public GitHub Pages deployment and its source are publicly accessible. Dialogue names, biographies, finances and rates are fictional or generalized practice examples.

## ElevenLabs audio
The manually triggered **Generate MoSA FAST ElevenLabs audio** workflow validates access to all three distinct voices before any speech requests. Create repository secrets named `ELEVENLABS_API_KEY` and `ELEVENLABS_ME_VOICE_ID`. For Salma, save the exact voice to your ElevenLabs library (name Salma), or add an optional secret `ELEVENLABS_SALMA_VOICE_ID`. Never commit these values. The generation scope defaults to conversations (dialogues and supplemental sentences only); choose all to include Standard/Extended vocabulary in Faseeh, verify to check access without TTS requests, or recover to download previously generated recordings from an explicit UTC history window without generating new speech. Recovery requires ElevenLabs History read permission. The API key needs Text to Speech access and Voices read access. The workflow reuses validated recordings and commits only public MP3s and their mapping, including partial progress when possible. Before publication it uploads a seven-day recovery artifact containing only new or repaired public MP3s and their mapping changes; publication merges these changes onto the latest main branch and retries rejected pushes. If publishing fails, preserve the recovery artifact rather than regenerating the batch. As GitHub Pages is published from the main branch, a normal user/connector commit after a GitHub Actions bot commit may be needed to trigger a Pages rebuild.

Chapters 32–60 alternate the partner voice (Salma, Faseeh, Salma, Faseeh, etc.) by chapter, including supplemental sentence narration. The learner keeps the same voice. Dialogue examples are fictional or generalized for practice. All chapter inbox icons now use a single outline color with a corresponding pale tint, preserving the Customs and Currency exchange designs.


## Vocabulary coverage expansion — Chapters 1–10
The append-only coverage file adds 20 sublessons (157 new lines) and 299 Standard card placements. Original lesson sections, text, roles, vocabulary cards and audio mappings are unchanged. Each new line records its intended original MoSA source IDs; additional contextual cards are from reviewed pre-existing sentences. The existing conversations-only audio exporter includes these new lines and leaves recordings already mapped to their original role/text keys intact.

## Vocabulary coverage expansion — Chapters 11–30
Adds 40 sublessons (226 lines) in the existing chapters, with 356 additional Standard card placements. Original sections, lesson voice settings and existing audio mappings are preserved. Each line records its intended original MoSA vocabulary IDs. The conversations-only audio exporter includes these lines and continues to reuse already mapped recordings.
