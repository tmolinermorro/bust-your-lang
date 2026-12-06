# Bust Your Lang

Static language-learning app for Danish, Spanish and English. Host it on GitHub Pages (Settings > Pages > deploy from the main branch, root folder).
Try it locally: `python3 -m http.server`, then open http://localhost:8000

## Structure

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
