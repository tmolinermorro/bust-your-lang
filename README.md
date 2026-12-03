# Bust Your Lang

Static language-learning app. Host it on GitHub Pages (Settings > Pages > deploy from the main branch, root folder).

To try it locally: `python3 -m http.server`, then open http://localhost:8000

## Add material

1. Create `data/<pair>/<lesson>.json` (for example `data/en-da/food-1.json`).
2. List it in `data/index.json` under its pair. To add a new pair, add a new entry to `pairs`.

## Exercise types

- `match`: `{ "type": "match", "pairs": [["dog","hund"], ...] }`
- `translate`: `{ "type": "translate", "prompt": "...", "answer": ["accepted answer", "another"] }`
- `fill`: `{ "type": "fill", "sentence": "Jeg ___ en hund", "hint": "...", "answer": ["har"] }`
- `choice`: `{ "type": "choice", "prompt": "...", "options": [...], "answer": 0 }` (index of the correct option)

Any exercise can carry a `note`, shown after answering (good for literal translations of proverbs).

## Add an exercise type

Add one function to `types` in `app.js`. It receives the exercise, a container and a `finish(ok, answerText, note)` callback.

## Interface language

Each pair in `data/index.json` has a `"from"` field (`en` or `es`) that sets the interface language for that pair. Add another language by adding an entry to `STR` in `app.js`.

## Game rules

- 10 XP per correct answer, with a combo multiplier (x1.5 from the 4th correct in a row, up to x3). Lesson bonus: +20 XP, +10 more for a perfect lesson.
- 3 lives per lesson. A wrong answer costs a life; at zero the lesson ends and the XP you earned is kept.
- Stars per lesson: 3 = no mistakes, 2 = one mistake, 1 = more. Level, XP, daily streak and achievements are saved in the browser.
- 2 or more stars unlock the music bonus.

## Music bonus

Edit `data/music.json`. Each pair has a list of items:

- `{ "title": "...", "note": "...", "search": "dansk pop" }` opens a Spotify search.
- `{ "title": "...", "note": "...", "spotify": "playlist/37i9dQZF1DXXXXXXXXXXXX" }` shows the Spotify player inside the app. Get the part after `open.spotify.com/` from a playlist's share link (without `?si=...`).

## Visual styles

- `index.html`: neutral style (original).
- `loud/index.html`: loud style (fuchsia, yellow, cyan). It reuses `app.js` and `data/` through `<base href="../">`, so new material shows up in both. Progress and mode are shared, since both pages live on the same site.
- Each page has a link at the bottom to switch to the other.

## Language pairs and interface language

Each pair in `data/index.json` has a `from` field (`en`, `es` or `da`) that sets the interface language. Current pairs: Español → Dansk, Dansk → Español, English → Dansk, English → Español.

## Adventure mode (RPG)

Each lesson is a battle against an original monster (named and drawn per lesson, in the interface language). A correct answer hits the monster; a wrong one costs HP (3 mistakes and you are defeated). Hints cost MP (3 per battle). The Trance gauge fills with correct answers and with damage taken; when full, the next correct answer deals triple damage and heals you. Victory gives EXP, coins and a rank (S, A or B). The look lives in `rpg.css` and applies on both the neutral and the loud page.

## Feedback tickets

Every screen has a **Feedback** button (bottom right). Users pick a type (idea, bug or comment), write a title and details, optionally leave their email for a reply, and press **Send ticket**. The ticket is emailed straight to the owner with the subject `[BYL] <Type>: <title>` (for example `[BYL] Bug: The word is not accepted`). No account is needed. If sending fails, **Copy text** puts the ticket on the clipboard to send any other way.

By default the ticket includes where the user was (mode, pair, lesson, exercise number and prompt), the page style, screen size and browser. Users can untick that.

Delivery uses [FormSubmit](https://formsubmit.co), a free form-to-email relay with no signup:

1. The first ticket ever sent triggers an **Activate form** email to the inbox. Click it once; tickets are delivered from then on (that first one is not).
2. After activating, FormSubmit offers a random alias for the address. Put it in `FB_TO` in `app.js` to keep the address out of the public code.
3. If a user leaves their email, pressing *Reply* in your mail answers them directly.

The look is in `feedback.css`.

## Security

Both pages carry a Content Security Policy (`<meta http-equiv="Content-Security-Policy">`). The browser only runs scripts and styles from this site, may send data only to this site and to `formsubmit.co` (feedback tickets), and may embed frames only from `open.spotify.com` (music bonus). Everything else, including inline scripts and inline style attributes, is blocked. That is why the page styles live in `base.css` and `loud.css`, and why `el()` in `app.js` applies `style` through the CSSOM. If you add another external service, allow its domain in the CSP of both `index.html` and `loud/index.html`.
