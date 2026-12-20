# MoSA FAST
Standalone conversational Modern Standard Arabic course, separate from MoSA.

## Use
The app includes 51 chapters and lesson-specific Standard and Extended vocabulary. Dialogues show grammatical case endings (iʿrāb) and verb endings in context. Vocabulary entries remain in the saved glossary's citation forms. Lessons open from a title-only thread inbox and include a sublesson picker. Vocabulary uses the original MoSA-style toolbar, with Standard and Extended collections, lesson and confidence filters, list and card modes, audio listening, and display settings. Progress and confidence ratings are device-local. Audio uses saved ElevenLabs recordings, with no device-generated speech fallback. Missing recordings are identified in the app.

## GitHub Pages
Publish the main branch from its root directory. All app and service-worker URLs are relative to the project path. HTTPS is needed for progressive web app installation and offline caching. Open the served page on Safari and choose Share → Add to Home Screen to install on iPhone, or use your browser's install option. The site can be used without a network connection after the initial successful load and cache installation; individual MP3 recordings may require internet access.

The app discourages indexing with a robots meta tag; this is not access control. A public GitHub Pages deployment and its source are publicly accessible. Dialogue finances and rates are practice examples.

## ElevenLabs audio
The manually triggered **Generate MoSA FAST ElevenLabs audio** workflow validates access to all three distinct voices before any speech requests. Create repository secrets named `ELEVENLABS_API_KEY` and `ELEVENLABS_ME_VOICE_ID`. For Salma, save the exact voice to your ElevenLabs library (name Salma), or add an optional secret `ELEVENLABS_SALMA_VOICE_ID`. Never commit these values. The generation scope defaults to all (dialogues and Standard/Extended vocabulary in Faseeh); choose conversations for dialogues and supplemental sentences only, or verify to check access without TTS requests. The API key needs Text to Speech access and Voices read access. The workflow reuses validated recordings and commits only public MP3s and their mapping, including partial progress when possible. As GitHub Pages is published from the main branch, a normal user/connector commit after a GitHub Actions bot commit may be needed to trigger a Pages rebuild.

Chapters 32–51 alternate the partner voice (Salma, Faseeh, Salma, Faseeh, etc.) by chapter, including supplemental sentence narration. James keeps his usual voice. Existing dialogue and audio assignments are not changed. All chapter inbox icons now use a single outline color with a corresponding pale tint, preserving the Customs and Currency exchange designs.

