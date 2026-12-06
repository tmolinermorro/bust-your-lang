# Bust Your Lang

Static language-learning app for Danish, Spanish and English. Host it on GitHub Pages (Settings > Pages > deploy from the main branch, root folder).
Try it locally: `python3 -m http.server`, then open http://localhost:8000

## Course (start screen)

Babbel-style course in `course.js` and `course.css`:

- **Onboarding:** language pair, why you learn, level, daily goal, and which topics to start with.
- **Placement test:** 12 questions, 2 per essential topic. Essentials answered right are marked done and their words go into the review.
- **CEFR levels A1–C2:** a lesson is one topic at one level (`topic@A1`). The home groups lessons by level; finishing every lesson of your level moves you up. The placement test asks three questions per level from A1 upwards and stops after two mistakes in a level.
- **Topics** (`data/course/index.json`): `core` (essentials, in order), `pick` (topics to choose) and `special` (special topics). `requires` lists the topics that must be done first. `presets` says which topics are pre-ticked for each reason to learn.
- **Lessons** are generated from `data/course/topics/<id>.json`: new words, meaning, how do you say it, spelling, matching, listen and write, sentence order, choose the translation, grammar tips and an optional dialogue.
- **Spaced review:** levels 1–6, back after 1, 3, 7, 14, 30 and 90 days; a mistake drops one level and brings the word back now.
- Progress lives in `localStorage` (`byl-course-v1`), one course per language pair. "Pretend a day has passed" moves the clock to try the review.

### AI conversation

The course home links to a separate page on claude.ai ("BYL Conversación", URL in `CONV_URL` in `course.js`): five minutes of chat with Claude on a course topic, with corrections and a summary. It runs inside Claude, on each person's own Claude account, so no API key or server is needed. Share that page from claude.ai with the people who should use it.

### Add a course topic

1. Add the topic to `data/course/index.json`: `{ "id", "group": "core|pick|special", "requires": [], "title": {"es","da","en"}, "levels": ["A1","A2"] }`.
2. Create `data/course/topics/<id>.json` with one block per CEFR level:

```json
{ "levels": { "A1": { "words": [ { "id": "coffee", "es": "un café", "da": "en kaffe", "en": "a coffee" } ],
  "sentences": [ { "es": "Quisiera un café.", "da": "Jeg vil gerne have en kaffe.", "en": "I'd like a coffee." } ],
  "tips": [ { "to": "da", "text": { "es": "…", "en": "…" } } ],
  "dialog": [ { "b": {"es","da","en"} }, { "y": [ {"es","da","en"}, … ], "a": 0 } ] } } }
```

Each word and sentence is written once in the three languages and works for every pair. Lessons expect 10 words and 3 sentences; `tips` (per target language) and `dialog` are optional. Keep `id`s stable: the review uses them. Write nouns with their article (en/et, el/la/un/una, a/the) and verbs with at/to.

### Native review

Each target language has a review sheet on claude.ai (BYL gennemgang dansk, BYL revisión español, BYL review English) with every word, sentence, dialogue line and grammar note, its CEFR level, topic, a verdict (OK / fix / unsure), a correction and a comment. The `ID` column (`topic@level|wordId`, `|s1` for sentences, `|d1.1` for dialogue lines, `|t1` for notes) says where each correction goes in `data/course/topics/<topic>.json`.

A1–A2 vocabulary follows the Plan Curricular del Instituto Cervantes (Niveles de referencia, nociones específicas A1–A2); Danish and English follow the same concepts and still need native review.

## Free practice

Language pair > type of exercise > topic.

- **Vocabulary: match pairs** (`match` exercises)
- **Vocabulary: fill the gap** (`fill` exercises with `options`)
- **Grammar** (short theory, then fill-in sentences; theory is available again in a popup)
- **Translate sentences** (`translate` and `choice` exercises)
- **Music bonus** (Spotify playlists per pair, `data/music.json`)

Look: warm pastel neutrals with a dark fuchsia accent. The button at the top switches Auto (system) / Light / Dark.

## Add vocabulary, phrases, proverbs

1. Create `data/<pair>/<topic>.json` and list it in `data/index.json` under its pair. A topic file can mix exercise types; each type shows up in its own section.
2. Exercises:
   - `match`: `{ "type": "match", "pairs": [["dog","hund"], ...] }`
   - `fill`: `{ "type": "fill", "sentence": "Jeg ___ en hund", "hint": "...", "answer": ["har"], "options": ["har","er","kan","hedder"] }` (without `options` the learner types the word)
   - `translate`: `{ "type": "translate", "prompt": "...", "answer": ["accepted answer", "another"] }`
   - `choice`: `{ "type": "choice", "prompt": "...", "options": [...], "answer": 0 }` (index of the right option)
   - Any exercise can carry a `note`, shown after answering.
   - Check that distractors in `options` do not also fit the sentence.

## Add grammar

Grammar is per target language: `data/grammar/<da|es>/<topic>.json`, listed under `grammar` in `data/index.json`.

```json
{ "title": {"es": "...", "en": "...", "da": "..."},
  "theory": { "es": ["sentence 1", "sentence 2"], "en": ["..."] },
  "exercises": [ { "type": "fill", "sentence": "Jeg har ___ hund.", "answer": ["en"], "options": ["en","et"],
                   "tr": {"es": "Tengo un perro.", "en": "I have a dog."} } ] }
```

`theory` and `tr` need one entry per interface language that learns that language (for Danish: es, en; for Spanish: da, en).

## Interface language and pairs

Each pair in `data/index.json` has `from` (interface language: en, es or da) and `to` (target language, used to pick the grammar). Current pairs: es-da, da-es, en-da, en-es. Add a language by adding an entry to `STR` in `app.js`.

## Music bonus

Edit `data/music.json`. Items: `{ "title", "note", "search": "dansk pop" }` opens a Spotify search; `{ "title", "note", "spotify": "playlist/<id>" }` embeds the player.

## Add an exercise type

Add one function to `types` in `app.js`. It receives the exercise, a container and `finish(ok, answerText, note)`.

## Note

Danish and Spanish content has not been reviewed by a native speaker.

## Security

The page carries a Content Security Policy (`<meta http-equiv="Content-Security-Policy">` in `index.html`). The browser only runs scripts and styles from this site, may fetch data only from this site, and may embed frames only from `open.spotify.com` (music bonus). Inline scripts and inline `style` attributes are blocked, which is why the styles live in `style.css`, the early theme script in `theme-init.js`, and `el()` in `app.js` applies `style` through the CSSOM. If you add another external service, allow its domain in the CSP.
