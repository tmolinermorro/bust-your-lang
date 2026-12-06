// Bust Your Lang: the app only renders. All learning material lives in /data.
// Structure: the course (course.js) is the start screen; this file is the free practice:
// language pair > type of exercise > topic.
//  - Vocabulary (pairs / fill the gap) and translation use data/<pair>/<topic>.json, any mix of exercise types per file.
//  - Grammar uses data/grammar/<target language>/<topic>.json (theory + fill-in sentences).
// Interface language per pair comes from "from" in data/index.json (en, es or da).

const root = document.getElementById('app');

const STR = {
  en: {
    pickPair: 'Pick a language pair.', pickAct: 'What do you want to practise?', pickTopic: 'Choose a topic.',
    a_pairs: 'Vocabulary: match pairs', a_pairs_d: 'Join each word with its translation.',
    a_gaps: 'Vocabulary: fill the gap', a_gaps_d: 'Choose the right word to complete the sentence.',
    a_grammar: 'Grammar', a_grammar_d: 'A short explanation, then sentences to complete.',
    a_translate: 'Translate sentences', a_translate_d: 'Whole phrases and proverbs.',
    bonus: 'Music bonus', bonus_d: 'Playlists in the language you are learning.', bonusSub: 'Listen while you learn.',
    another: 'Another one', openSp: 'Open in Spotify',
    Vocabulary: 'Vocabulary', Proverbs: 'Proverbs', Topic: 'Topic', Grammar: 'Grammar',
    match: 'Match the pairs', translate: 'Translate', fill: 'Fill the gap', choice: 'Choose',
    theory: 'Theory', practise: 'Practise', close: 'Close',
    check: 'Check', cont: 'Continue', fin: 'Finish', ok: 'Correct', no: 'Not quite', ans: 'Answer: ',
    back: 'Back', again: 'Try again', otherTopic: 'Another topic', toActs: 'Back to exercises',
    of: ' of ', correct: ' correct', best: 'best', exercises: 'exercises', nothing: 'Nothing here yet.',
    themeAuto: 'Auto', themeLight: 'Light', themeDark: 'Dark', theme: 'Theme', course: 'Course'
  },
  es: {
    pickPair: 'Elige un par de idiomas.', pickAct: '¿Qué quieres practicar?', pickTopic: 'Elige una temática.',
    a_pairs: 'Vocabulario: parejas', a_pairs_d: 'Une cada palabra con su traducción.',
    a_gaps: 'Vocabulario: rellenar huecos', a_gaps_d: 'Elige la palabra que completa la frase.',
    a_grammar: 'Gramática', a_grammar_d: 'Una explicación breve y frases para completar.',
    a_translate: 'Traducir frases', a_translate_d: 'Frases completas y refranes.',
    bonus: 'Bonus de música', bonus_d: 'Listas en el idioma que estás aprendiendo.', bonusSub: 'Escucha mientras aprendes.',
    another: 'Otra', openSp: 'Abrir en Spotify',
    Vocabulary: 'Vocabulario', Proverbs: 'Refranes', Topic: 'Temática', Grammar: 'Gramática',
    match: 'Une las parejas', translate: 'Traduce', fill: 'Rellena el hueco', choice: 'Elige',
    theory: 'Teoría', practise: 'Practicar', close: 'Cerrar',
    check: 'Comprobar', cont: 'Continuar', fin: 'Terminar', ok: 'Correcto', no: 'No del todo', ans: 'Respuesta: ',
    back: 'Volver', again: 'Intentar de nuevo', otherTopic: 'Otra temática', toActs: 'Volver a los ejercicios',
    of: ' de ', correct: ' correctas', best: 'mejor', exercises: 'ejercicios', nothing: 'Aún no hay nada aquí.',
    themeAuto: 'Auto', themeLight: 'Claro', themeDark: 'Oscuro', theme: 'Tema', course: 'Curso'
  },
  da: {
    pickPair: 'Vælg et sprogpar.', pickAct: 'Hvad vil du øve?', pickTopic: 'Vælg et emne.',
    a_pairs: 'Ordforråd: match parrene', a_pairs_d: 'Forbind hvert ord med dets oversættelse.',
    a_gaps: 'Ordforråd: udfyld hullet', a_gaps_d: 'Vælg det ord, der fuldender sætningen.',
    a_grammar: 'Grammatik', a_grammar_d: 'En kort forklaring og sætninger, du skal udfylde.',
    a_translate: 'Oversæt sætninger', a_translate_d: 'Hele sætninger og ordsprog.',
    bonus: 'Musikbonus', bonus_d: 'Playlister på det sprog, du lærer.', bonusSub: 'Lyt, mens du lærer.',
    another: 'En anden', openSp: 'Åbn i Spotify',
    Vocabulary: 'Ordforråd', Proverbs: 'Ordsprog', Topic: 'Emne', Grammar: 'Grammatik',
    match: 'Match parrene', translate: 'Oversæt', fill: 'Udfyld hullet', choice: 'Vælg',
    theory: 'Teori', practise: 'Øv dig', close: 'Luk',
    check: 'Tjek', cont: 'Fortsæt', fin: 'Afslut', ok: 'Rigtigt', no: 'Ikke helt', ans: 'Svar: ',
    back: 'Tilbage', again: 'Prøv igen', otherTopic: 'Et andet emne', toActs: 'Tilbage til øvelserne',
    of: ' af ', correct: ' rigtige', best: 'bedste', exercises: 'øvelser', nothing: 'Der er ikke noget her endnu.',
    themeAuto: 'Auto', themeLight: 'Lyst', themeDark: 'Mørkt', theme: 'Tema', course: 'Kursus'
  }
};
let L = 'en';
const t = k => (STR[L] || STR.en)[k] ?? STR.en[k] ?? k;
const tx = v => (v && typeof v === 'object') ? (v[L] ?? v.en ?? '') : (v ?? '');   // text that may be per-language

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k === 'style') n.style.cssText = v; // via CSSOM, so the Content Security Policy can forbid inline style attributes
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  n.append(...kids.flat().map(k => (k instanceof Node ? k : document.createTextNode(k))));
  return n;
};
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const norm = s => s.normalize('NFC').toLowerCase().replace(/[.,!?;:¿¡"“”«»’']/g, '').replace(/\s+/g, ' ').trim();

/* ---------- theme: auto (follows the system), light, dark ---------- */

const THEMES = ['auto', 'light', 'dark'];
const safe = (f, d) => { try { return f(); } catch { return d; } };
let theme = safe(() => localStorage.getItem('byl-theme'), 'auto');
if (!THEMES.includes(theme)) theme = 'auto';
const themeBtn = document.getElementById('theme');
function applyTheme() {
  const r = document.documentElement;
  if (theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', theme);
  themeBtn.textContent = t('theme') + ': ' + t('theme' + theme[0].toUpperCase() + theme.slice(1));
  themeBtn.setAttribute('aria-label', t('theme') + ': ' + t('theme' + theme[0].toUpperCase() + theme.slice(1)));
}
themeBtn.addEventListener('click', () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
  safe(() => localStorage.setItem('byl-theme', theme));
  applyTheme();
});

/* ---------- saved results (best score per pair / exercise type / topic) ---------- */

const KEY = 'bust-your-lang-v3';
const store = {
  get() { return safe(() => JSON.parse(localStorage.getItem(KEY) || '{}'), {}); },
  best(k) { return this.get()[k]; },
  save(k, pct) { const d = this.get(); d[k] = Math.max(d[k] || 0, pct); safe(() => localStorage.setItem(KEY, JSON.stringify(d))); }
};

/* ---------- exercise types: (exercise, container, finish(ok, answerText, note)) ---------- */

const accepted = ex => [].concat(ex.answer);

function typed(ex, box, finish) {
  const answers = accepted(ex);
  const input = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': t('ans') });
  const check = () => finish(answers.some(a => norm(a) === norm(input.value)), answers[0], ex.note);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  box.append(input, el('p', {}, el('button', { class: 'primary', onclick: check }, t('check'))));
  setTimeout(() => input.focus(), 0);
}

function options(ex, box, finish, isRight, right) {
  const list = el('div', { class: 'list' });
  shuffle(ex.options).forEach(o =>
    list.append(el('button', { onclick: () => finish(isRight(o), right, ex.note) }, o)));
  box.append(list);
}

const types = {
  translate: typed,

  // fill: multiple choice when "options" is given, otherwise the learner types the word
  fill(ex, box, finish) {
    if (!ex.options) return typed(ex, box, finish);
    const answers = accepted(ex);
    options(ex, box, finish, o => answers.some(a => norm(a) === norm(o)), answers[0]);
  },

  // choice: "answer" is the index of the right option
  choice(ex, box, finish) {
    options(ex, box, finish, o => o === ex.options[ex.answer], ex.options[ex.answer]);
  },

  match(ex, box, finish) {
    let sel = null, mistakes = 0, matched = 0;
    const pick = (b, side, i) => {
      if (sel && sel.side === side) sel.b.classList.remove('sel');
      else if (sel) {
        if (sel.i === i) {
          [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
          if (++matched === ex.pairs.length) finish(mistakes === 0, '', ex.note);
        } else {
          mistakes++;
          sel.b.classList.remove('sel');
          b.classList.add('shake');
          setTimeout(() => b.classList.remove('shake'), 400);
        }
        sel = null;
        return;
      }
      sel = { b, side, i };
      b.classList.add('sel');
    };
    const column = (side, idx) => el('div', {}, shuffle(ex.pairs.map((p, i) => [p[idx], i])).map(([text, i]) => {
      const b = el('button', { onclick: () => pick(b, side, i) }, text);
      return b;
    }));
    box.append(el('div', { class: 'cols' }, column('l', 0), column('r', 1)));
  }
};

/* ---------- data helpers ---------- */

const cache = {};
const getJSON = async path => (cache[path] ||= await (await fetch(path)).json());
const ACTS = {
  pairs: ['match'],
  gaps: ['fill'],
  translate: ['translate', 'choice']
};
const kindLabel = k => t(k) === k ? k : t(k);
const fail = () => show(el('p', {}, 'Could not load the lesson data. If you opened index.html straight from disk, run a local server (python3 -m http.server) or use GitHub Pages.'));

/* ---------- screens ---------- */

const show = (...nodes) => { applyTheme(); root.replaceChildren(...nodes); window.scrollTo(0, 0); };
const card = (title, desc, onclick, cls = '') =>
  el('button', { class: 'card ' + cls, onclick }, el('strong', {}, title), desc ? el('small', {}, desc) : '');

let INDEX;
const toCourse = () => typeof courseHome === 'function' ? el('button', { class: 'back', onclick: () => courseStart() }, '← ' + t('course')) : '';

async function home() {
  L = 'en';
  try {
    INDEX ||= await getJSON('data/index.json');
    show(
      toCourse(),
      el('h1', {}, 'Bust Your Lang'),
      el('p', { class: 'sub' }, t('pickPair')),
      el('div', { class: 'list' }, INDEX.pairs.map(p => card(p.label, '', () => pairScreen(p))))
    );
  } catch { fail(); }
}

function pairScreen(pair) {
  L = pair.from || 'en';
  show(
    toCourse() || el('button', { class: 'back', onclick: home }, '← ' + t('back')),
    el('h1', {}, pair.label),
    el('p', { class: 'sub' }, t('pickAct')),
    el('div', { class: 'list' },
      ['pairs', 'gaps', 'grammar', 'translate'].map(a => card(t('a_' + a), t('a_' + a + '_d'), () => topics(pair, a))),
      card('♪ ' + t('bonus'), t('bonus_d'), () => bonus(pair), 'special'))
  );
}

async function topics(pair, act) {
  L = pair.from || 'en';
  try {
    const rows = [];
    if (act === 'grammar') {
      for (const g of INDEX.grammar[pair.to] || []) {
        const d = await getJSON('data/' + g.file);
        rows.push({ meta: g, title: tx(g.title), kind: 'Grammar', list: d.exercises, data: d });
      }
    } else {
      for (const l of pair.lessons) {
        const d = await getJSON('data/' + l.file);
        const list = d.exercises.filter(e => ACTS[act].includes(e.type));
        if (list.length) rows.push({ meta: l, title: l.title, kind: l.kind, list, data: d });
      }
    }
    show(
      el('button', { class: 'back', onclick: () => pairScreen(pair) }, '← ' + t('back')),
      el('h1', {}, t('a_' + act)),
      el('p', { class: 'sub' }, t('pickTopic')),
      rows.length ? el('div', { class: 'list' }, rows.map(r => {
        const b = store.best(`${pair.id}|${act}|${r.meta.file}`);
        return el('button', { class: 'card', onclick: () => start(pair, act, r) },
          el('strong', {}, r.title),
          el('small', {}, kindLabel(r.kind) + ' · ' + r.list.length + ' ' + t('exercises') +
            (b != null ? ' · ✓ ' + Math.round(b * 100) + '%' : '')));
      })) : el('p', { class: 'sub' }, t('nothing'))
    );
  } catch { fail(); }
}

function start(pair, act, row) {
  if (act === 'grammar') return theory(pair, act, row);
  run(pair, act, row);
}

/* ---------- grammar: short theory first, available again as a popup while practising ---------- */

const theoryBody = row => (row.data.theory[L] || row.data.theory.en).map(p => el('p', {}, p));

function theory(pair, act, row) {
  show(
    el('button', { class: 'back', onclick: () => topics(pair, act) }, '← ' + t('back')),
    el('h1', {}, row.title),
    el('div', { class: 'theory' }, el('small', {}, t('theory')), theoryBody(row)),
    el('p', {}, el('button', { class: 'primary', onclick: () => run(pair, act, row) }, t('practise')))
  );
}

function theoryPopup(row) {
  const dlg = el('dialog', { class: 'popup' },
    el('div', { class: 'theory' }, el('strong', {}, row.title), theoryBody(row)),
    el('p', {}, el('button', { class: 'primary', onclick: () => dlg.close ? dlg.close() : dlg.removeAttribute('open') }, t('close'))));
  dlg.addEventListener('click', e => { if (e.target === dlg && dlg.close) dlg.close(); });
  return dlg;
}

/* ---------- the exercise runner ---------- */

function run(pair, act, row) {
  const list = act === 'pairs' || act === 'gaps' || act === 'translate' ? row.list : row.data.exercises;
  const key = `${pair.id}|${act}|${row.meta.file}`;
  let i = 0, score = 0;

  const end = () => {
    const pct = score / list.length;
    store.save(key, pct);
    show(
      el('h1', {}, Math.round(pct * 100) + '%'),
      el('p', { class: 'sub' }, score + t('of') + list.length + t('correct')),
      el('div', { class: 'list' },
        el('button', { class: 'primary', onclick: () => run(pair, act, row) }, t('again')),
        el('button', { onclick: () => topics(pair, act) }, t('otherTopic')),
        el('button', { onclick: () => pairScreen(pair) }, t('toActs')))
    );
  };

  const next = () => {
    if (i >= list.length) return end();
    const ex = list[i], box = el('div'), fb = el('div', { role: 'status', 'aria-live': 'polite' });
    const trans = ex.tr ? tx(ex.tr) : '';
    const q = el('div', { class: 'q' },
      el('small', {}, act === 'grammar' ? t('Grammar') : (t(ex.type) || ex.type)),
      el('p', {}, ex.type === 'fill' ? ex.sentence : (ex.prompt || ex.label || '')),
      ex.type === 'choice' && ex.label && ex.prompt ? el('span', { class: 'lab' }, ex.label) : '',
      trans ? el('span', { class: 'hint' }, trans) : '',
      ex.hint ? el('span', { class: 'hint' }, ex.hint) : '');
    const popup = act === 'grammar' ? theoryPopup(row) : null;

    const finish = (ok, answer, note) => {
      if (fb.firstChild) return;
      box.querySelectorAll('button,input').forEach(x => { x.disabled = true; });
      if (ok) score++;
      const n = tx(note);
      fb.append(
        el('div', { class: 'fb ' + (ok ? 'ok' : 'no') },
          el('strong', {}, ok ? t('ok') : t('no')),
          !ok && answer ? el('small', {}, t('ans') + answer) : '',
          n ? el('small', {}, n) : ''),
        el('p', {}, el('button', { class: 'primary', id: 'next', onclick: () => { i++; next(); } }, i + 1 >= list.length ? t('fin') : t('cont')))
      );
      const nb = fb.querySelector('#next'); if (nb) nb.focus();
    };

    show(
      el('div', { class: 'toolbar' },
        el('button', { class: 'back', onclick: () => topics(pair, act) }, '← ' + t('back')),
        popup ? el('button', { class: 'chip', onclick: () => popup.showModal ? popup.showModal() : popup.setAttribute('open', '') }, t('theory')) : ''),
      el('div', { class: 'bar' }, el('i', { style: 'width:' + (i / list.length) * 100 + '%' })),
      q, box, fb, popup || ''
    );
    (types[ex.type] || (() => finish(true, '', 'Unknown exercise type: ' + ex.type)))(ex, box, finish);
  };

  next();
}

/* ---------- music bonus: data/music.json, embeds Spotify when an id is given, else a search link ---------- */

let MUSIC, pick = {};
async function bonus(pair) {
  L = pair.from || 'en';
  try { MUSIC ||= await getJSON('data/music.json'); } catch { MUSIC = {}; }
  const items = MUSIC[pair.id] || [];
  const n = pick[pair.id] = ((pick[pair.id] ?? -1) + 1) % Math.max(items.length, 1);
  const it = items[n];
  const ok = /^(playlist|track|album|artist)\/[A-Za-z0-9]+$/;
  show(
    el('button', { class: 'back', onclick: () => pairScreen(pair) }, '← ' + t('back')),
    el('h1', {}, '♪ ' + t('bonus')),
    el('p', { class: 'sub' }, t('bonusSub')),
    it ? el('div', { class: 'music' },
      el('strong', {}, it.title),
      it.note ? el('small', {}, it.note) : '',
      it.spotify && ok.test(it.spotify)
        ? el('iframe', { src: 'https://open.spotify.com/embed/' + it.spotify, loading: 'lazy', allow: 'encrypted-media', title: it.title })
        : el('a', { class: 'primary', href: 'https://open.spotify.com/search/' + encodeURIComponent(it.search || it.title), target: '_blank', rel: 'noopener' }, t('openSp'))
    ) : el('p', { class: 'sub' }, t('nothing')),
    el('div', { class: 'list' },
      items.length > 1 ? el('button', { onclick: () => bonus(pair) }, t('another')) : '',
      el('button', { onclick: () => pairScreen(pair) }, t('back')))
  );
}

// The course (course.js) takes over the start screen when it is loaded.
window.addEventListener('DOMContentLoaded', () => (typeof courseStart === 'function' ? courseStart() : home()));
