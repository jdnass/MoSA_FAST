# MoSA FAST
Standalone conversational Modern Standard Arabic course, separate from MoSA.

## Use
The app includes 64 chapters and lesson-specific Standard and Extended vocabulary. Dialogues show grammatical case endings (iʿrāb) and verb endings in context. Vocabulary entries remain in the saved glossary's citation forms. Lessons open from a title-only thread inbox and include a sublesson picker. Vocabulary uses the original MoSA-style toolbar, with Standard and Extended collections, lesson and confidence filters, list and card modes, audio listening, and display settings. Progress and confidence ratings are device-local. Audio uses saved ElevenLabs recordings, with no device-generated speech fallback. Missing recordings are identified in the app.

## Grammar textbook
A separate Grammar tab contains 56 chapters in eight progressive parts, with worked Arabic examples, transliteration, reference tables, interactive knowledge checks, sentence reconstruction, translation reveal, bookmarks and device-local completion. Each chapter links to a relevant existing FAST conversation; its speaker button uses the exact existing recording when available. No grammar audio is generated. The final-vowel display option is a reading aid rather than a syntactic case-ending filter; knowledge checks preserve the fully vocalized examples. Run `node scripts/test-grammar.cjs` to validate chapter coverage, contextual links, existing recording mappings, study controls and navigation.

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

## Final vocabulary expansion — Chapters 31–64
The append-only final coverage layer enriches chapters 31–60, and adds Standard cards for verified earlier context without altering earlier sentences. Four focused chapters (Sports & Competitions, Literature & Translation, Grammar in Conversation, Everyday Colloquial Arabic) extend the course to 64 chapters, with alternating partner and narrator voices. The fourth is a dialect-recognition module with MSA explanations. The final batch adds 62 sublessons, 244 lines, and 485 Standard card placements; it accounts for every original active MoSA source ID (2,688). Coverage IDs include inflected and contextual forms. The source typo صضاع is corrected to صداع in the new FAST card. Existing role/text audio keys remain unchanged. Conversations-only generation will pick up the new lines and any previously missing audio.

## English-first lesson audio pilot
In Arabic Language (Unit 1), choose **English → Arabic** under Audio language and play either the current sublesson or the entire lesson. Each English translation plays immediately before its existing Arabic recording, using the corresponding conversation voice. The option is enabled only when the selected range has English recordings; Arabic-only play and individual Arabic speaker buttons remain unchanged. The playback preference is saved locally. To generate only the pilot English recordings, choose `english-unit-1` in the existing ElevenLabs workflow. This does not generate Arabic or vocabulary audio. Reruns resume from validated clips. The manifest stores English clips in separate en-* role groups.

### English audio — chapters 2–16
The `english-chapters-2-16` scope generates only the English texts in Customs through Bus Station (15 chapters; all dialogue and supplemental lines). The pilot scope remains available. The configurable per-run character guard applies; rerun the same scope until the generator reports complete. Previously validated clips and any matching role/text recordings are reused; Arabic audio, vocabulary audio, and Unit 1 are not regenerated. English-first playback automatically becomes available for each fully recorded sublesson or lesson.

### Configurable generation limit
New manual runs offer a `batch_limit` of 8,000, 20,000 or 50,000 input characters, defaulting to 50,000. This is a local per-run safety guard, not a guarantee of credit use, and ElevenLabs account restrictions still apply. Legacy reruns without that input and direct script calls retain the old 8,000 guard; history recovery is unchanged. Generation has a 75-minute step timeout and the job has a 90-minute timeout to allow checkpointing and publication. Already validated recordings are reused and the existing per-clip save and recovery checkpoint behavior is unchanged.

### English audio — chapters 17–31
Select `english-chapters-17-31` to generate the English recordings for Traffic / Road Signs through Small Talk. Use the default 50,000-character limit to cover the planned 802 lines (up to 800 new recordings with matching role/text recordings reused) in one run if quota and provider availability permit. Original Arabic, vocabulary and earlier English audio are preserved.

### English audio — chapters 32–47
Select `english-chapters-32-47` to generate only the English dialogue and supplemental recordings for Family & Relationships through Classroom / School. Use the 50,000-character limit to cover 810 lines (809 new role/text recordings expected, 1 reused from earlier chapters) in one run if the provider permits. Existing Arabic, vocabulary, and English audio are preserved.

### English audio — chapters 48–64
Select `english-chapters-48-64` to generate only the final 17 chapters' English dialogue and supplemental recordings (University through Everyday Colloquial Arabic). The 50,000-character limit is sufficient for the planned 703 lines (703 new role/text recordings expected, 0 reused from previous chapters) if the provider permits. All prior English, Arabic and vocabulary recordings are retained. Once this scope is complete, all 64 chapters support English-first playback.
