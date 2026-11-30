// Bust Your Lang: the app only renders. All learning material lives in /data.
// To add a lesson: drop a JSON file in data/<pair>/ and list it in data/index.json.
// To add an exercise type: add one function to `types` below.
// Interface language per pair comes from "from" in data/index.json (en or es).

const root = document.getElementById('app');

const STR = {
  en: { check: 'Check', cont: 'Continue', fin: 'Finish', ok: 'Correct', no: 'Not quite', ans: 'Answer: ', back: 'Back',
        again: 'Try again', toLessons: 'Back to lessons', pick: 'Choose a lesson.', best: 'best', of: ' of ', correct: ' correct',
        match: 'Match the pairs', translate: 'Translate', fill: 'Fill the gap', choice: 'Choose',
        Vocabulary: 'Vocabulary', Proverbs: 'Proverbs',
        level: 'Level', streak: 'Streak', combo: 'Combo', xp: 'XP', hearts: 'Lives',
        outTitle: 'Out of lives', outSub: 'You keep the XP you earned. Try the lesson again.',
        bonusBtn: 'Music bonus', bonusTitle: 'Music bonus', bonusSub: 'Earned with 2+ stars. Listen while you learn.',
        another: 'Another one', openSp: 'Open in Spotify', newAch: 'Unlocked', lvlUp: 'Level up! You reached level ',
        ach_first: 'First lesson done', ach_perfect: 'Perfect lesson', ach_combo5: 'Combo of 5', ach_streak3: '3-day streak', ach_xp100: '100 XP',
        modeTitle: 'How do you want to learn?', modeGame: 'Game mode', modeGameD: 'XP, levels, lives, daily streak and a music bonus',
        modeNormal: 'Normal mode', modeNormalD: 'Plain practice: no lives, no points', mode: 'Mode', change: 'change' },
  es: { check: 'Comprobar', cont: 'Continuar', fin: 'Terminar', ok: 'Correcto', no: 'No del todo', ans: 'Respuesta: ', back: 'Volver',
        again: 'Intentar de nuevo', toLessons: 'Volver a las lecciones', pick: 'Elige una lección.', best: 'mejor', of: ' de ', correct: ' correctas',
        match: 'Une las parejas', translate: 'Traduce', fill: 'Rellena el hueco', choice: 'Elige',
        Vocabulary: 'Vocabulario', Proverbs: 'Refranes',
        level: 'Nivel', streak: 'Racha', combo: 'Combo', xp: 'XP', hearts: 'Vidas',
        outTitle: 'Sin vidas', outSub: 'Te quedas con la XP ganada. Prueba la lección de nuevo.',
        bonusBtn: 'Bonus de música', bonusTitle: 'Bonus de música', bonusSub: 'Se gana con 2 estrellas o más. Escucha mientras aprendes.',
        another: 'Otra', openSp: 'Abrir en Spotify', newAch: 'Desbloqueado', lvlUp: '¡Subes de nivel! Ya eres nivel ',
        ach_first: 'Primera lección', ach_perfect: 'Lección perfecta', ach_combo5: 'Combo de 5', ach_streak3: '3 días seguidos', ach_xp100: '100 XP',
        modeTitle: '¿Cómo quieres aprender?', modeGame: 'Modo juego', modeGameD: 'XP, niveles, vidas, racha diaria y bonus de música',
        modeNormal: 'Modo normal', modeNormalD: 'Práctica sencilla: sin vidas ni puntos', mode: 'Modo', change: 'cambiar' }
};
let L = 'en';
const t = k => (STR[L] || STR.en)[k];

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  n.append(...kids.flat().map(k => (k instanceof Node ? k : document.createTextNode(k))));
  return n;
};
const show = (...nodes) => { root.replaceChildren(...nodes); window.scrollTo(0, 0); };
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const norm = s => s.normalize('NFC').toLowerCase().replace(/[.,!?;:¿¡"“”«»’']/g, '').replace(/\s+/g, ' ').trim();

/* ---------- progress, XP and game rules ---------- */

const KEY = 'bust-your-lang-v2';
const blank = () => ({ mode: '', stars: {}, best: {}, xp: 0, streak: 0, last: '', ach: [] });
const store = {
  get() { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return blank(); } },
  set(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }
};
const day = off => new Date(Date.now() - off * 864e5).toLocaleDateString('sv');
const streakNow = d => (d.last === day(0) || d.last === day(1)) ? d.streak : 0;
const lvl = xp => Math.floor(Math.sqrt(xp / 50)) + 1;
const lvlStart = l => 50 * (l - 1) ** 2;
const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const multiplier = combo => 1 + 0.5 * Math.min(Math.floor((combo - 1) / 3), 4);

const ACH = [
  { id: 'first',   test: () => true },
  { id: 'perfect', test: r => r.stars === 3 },
  { id: 'combo5',  test: r => r.maxCombo >= 5 },
  { id: 'streak3', test: r => r.d.streak >= 3 },
  { id: 'xp100',   test: r => r.d.xp >= 100 }
];

function hud() {
  if (store.get().mode !== 'game') return '';
  const d = store.get(), l = lvl(d.xp), a = lvlStart(l), b = lvlStart(l + 1), st = streakNow(d);
  return el('div', { class: 'hud' },
    el('strong', {}, t('level') + ' ' + l),
    el('div', { class: 'bar' }, el('i', { style: 'width:' + Math.round(((d.xp - a) / (b - a)) * 100) + '%' })),
    el('span', {}, d.xp + ' ' + t('xp')),
    st > 0 ? el('span', {}, t('streak') + ' ' + st) : '');
}

/* ---------- exercise types: (exercise, container, finish(ok, answerText, note)) ---------- */

function typed(ex, box, finish) {
  const answers = [].concat(ex.answer);
  const input = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const check = () => finish(answers.some(a => norm(a) === norm(input.value)), answers[0], ex.note);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  box.append(input, el('p', {}, el('button', { class: 'primary', onclick: check }, t('check'))));
  setTimeout(() => input.focus(), 0);
}

const types = {
  translate: typed,
  fill: typed,

  choice(ex, box, finish) {
    const list = el('div', { class: 'list' });
    shuffle(ex.options.map((o, i) => [o, i])).forEach(([o, i]) =>
      list.append(el('button', { onclick: () => finish(i === ex.answer, ex.options[ex.answer], ex.note) }, o)));
    box.append(list);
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

/* ---------- screens ---------- */

let INDEX;
const fail = () => show(el('p', {}, 'Could not load the lesson data. If you opened index.html straight from disk, run a local server (python3 -m http.server) or use GitHub Pages.'));

function modeScreen() {
  L = 'en';
  const choose = m => { const d = store.get(); d.mode = m; store.set(d); home(); };
  show(
    el('h1', {}, 'Bust Your Lang'),
    el('p', { class: 'sub' }, t('modeTitle')),
    el('div', { class: 'list' },
      el('button', { onclick: () => choose('game') }, t('modeGame'), el('small', {}, t('modeGameD'))),
      el('button', { onclick: () => choose('normal') }, t('modeNormal'), el('small', {}, t('modeNormalD'))))
  );
}

async function home() {
  L = 'en';
  const d = store.get();
  if (!d.mode) return modeScreen();
  try {
    INDEX ||= await (await fetch('data/index.json')).json();
    show(
      el('h1', {}, 'Bust Your Lang'),
      hud(),
      el('p', { class: 'sub' }, 'Pick a language pair.'),
      el('div', { class: 'list' }, INDEX.pairs.map(p => el('button', { onclick: () => lessons(p) }, p.label))),
      el('p', {}, el('button', { class: 'back', onclick: modeScreen }, t('mode') + ': ' + (d.mode === 'game' ? t('modeGame') : t('modeNormal')) + ' · ' + t('change')))
    );
  } catch { fail(); }
}

function lessons(pair) {
  L = pair.from || 'en';
  const d = store.get(), done = d.stars;
  show(
    el('button', { class: 'back', onclick: () => home() }, t('back')),
    el('h1', {}, pair.label),
    hud(),
    el('p', { class: 'sub' }, t('pick')),
    el('div', { class: 'list' }, pair.lessons.map(l => el('button', { onclick: () => openLesson(pair, l) },
      l.title,
      el('small', {}, (t(l.kind) || l.kind) + (d.mode === 'game' ? (done[l.file] ? '  ' + starStr(done[l.file]) : '') : (d.best[l.file] != null ? '  ' + Math.round(d.best[l.file] * 100) + '%' : ''))))))
  );
}

async function openLesson(pair, meta) {
  try { run(pair, meta, await (await fetch('data/' + meta.file)).json()); } catch { fail(); }
}

function run(pair, meta, lesson) {
  const list = lesson.exercises;
  const game = store.get().mode === 'game';
  let i = 0, score = 0, hearts = 3, combo = 0, maxCombo = 0, gained = 0, mistakes = 0;
  const bar = el('div', { class: 'hud' });
  const paint = () => game && bar.replaceChildren(
    el('span', { class: 'hearts', 'aria-label': t('hearts') + ' ' + hearts }, '♥'.repeat(hearts) + '♡'.repeat(3 - hearts)),
    el('span', {}, combo >= 2 ? t('combo') + ' ×' + multiplier(combo) : ''),
    el('span', {}, '+' + gained + ' ' + t('xp')));

  const over = () => {
    const d = store.get(); d.xp += gained; store.set(d);
    show(
      el('h1', {}, t('outTitle')),
      el('p', { class: 'sub' }, t('outSub')),
      hud(),
      el('div', { class: 'list' },
        el('button', { class: 'primary', onclick: () => run(pair, meta, lesson) }, t('again')),
        el('button', { onclick: () => lessons(pair) }, t('toLessons')))
    );
  };

  const end = () => {
    if (!game) {
      const pct = score / list.length, d = store.get();
      d.best[meta.file] = Math.max(d.best[meta.file] || 0, pct); store.set(d);
      return show(
        el('h1', {}, Math.round(pct * 100) + '%'),
        el('p', { class: 'sub' }, score + t('of') + list.length + t('correct')),
        el('div', { class: 'list' },
          el('button', { class: 'primary', onclick: () => run(pair, meta, lesson) }, t('again')),
          el('button', { onclick: () => lessons(pair) }, t('toLessons')))
      );
    }
    const stars = mistakes === 0 ? 3 : mistakes <= 1 ? 2 : 1;
    const total = gained + 20 + (stars === 3 ? 10 : 0);
    const d = store.get(), before = lvl(d.xp);
    d.xp += total;
    if (d.last !== day(0)) { d.streak = d.last === day(1) ? d.streak + 1 : 1; d.last = day(0); }
    d.stars[meta.file] = Math.max(d.stars[meta.file] || 0, stars);
    const fresh = ACH.filter(a => !d.ach.includes(a.id) && a.test({ stars, maxCombo, d }));
    d.ach.push(...fresh.map(a => a.id));
    store.set(d);
    const after = lvl(d.xp);
    show(
      el('div', { class: 'stars', 'aria-label': stars + '/3' }, starStr(stars)),
      el('h1', {}, score + t('of') + list.length + t('correct')),
      el('p', { class: 'sub' }, '+' + total + ' ' + t('xp') + (after > before ? ' · ' + t('lvlUp') + after : '')),
      hud(),
      fresh.length ? el('div', { class: 'fb ok' }, el('strong', {}, t('newAch')), fresh.map(a => el('small', {}, t('ach_' + a.id)))) : '',
      el('div', { class: 'list', style: 'margin-top:14px' },
        stars >= 2 ? el('button', { class: 'primary', onclick: () => bonus(pair, meta) }, t('bonusBtn')) : '',
        el('button', { onclick: () => run(pair, meta, lesson) }, t('again')),
        el('button', { onclick: () => lessons(pair) }, t('toLessons')))
    );
  };

  const next = () => {
    if (i >= list.length) return end();
    const ex = list[i], box = el('div'), fb = el('div');

    const finish = (ok, answer, note) => {
      if (fb.firstChild) return;
      box.querySelectorAll('button,input').forEach(x => { x.disabled = true; });
      let gain = 0;
      if (ok) {
        score++;
        if (game) { combo++; maxCombo = Math.max(maxCombo, combo); gain = Math.round(10 * multiplier(combo)); gained += gain; }
      } else { mistakes++; if (game) { hearts--; combo = 0; } }
      paint();
      fb.append(
        el('div', { class: 'fb ' + (ok ? 'ok' : 'no') },
          el('strong', {}, ok ? t('ok') + (game ? '  +' + gain + ' ' + t('xp') : '') : t('no')),
          !ok && answer ? el('small', {}, t('ans') + answer) : '',
          note ? el('small', {}, note) : ''),
        el('p', {}, el('button', { class: 'primary', onclick: () => { if (game && hearts <= 0) return over(); i++; next(); } },
          hearts > 0 && i + 1 >= list.length ? t('fin') : t('cont')))
      );
    };

    show(
      el('button', { class: 'back', onclick: () => lessons(pair) }, t('back')),
      game ? bar : '',
      el('div', { class: 'bar' }, el('i', { style: 'width:' + (i / list.length) * 100 + '%' })),
      el('div', { class: 'q' },
        el('small', {}, t(ex.type) || ex.type),
        el('p', {}, ex.type === 'fill' ? ex.sentence : (ex.prompt || '')),
        ex.hint ? el('p', { class: 'hint' }, ex.hint) : ''),
      box, fb
    );
    paint();
    (types[ex.type] || (() => finish(true, '', 'Unknown exercise type: ' + ex.type)))(ex, box, finish);
  };

  next();
}

/* ---------- music bonus: data/music.json, embeds Spotify when an id is given, else a search link ---------- */

let MUSIC, pick = {};
async function bonus(pair, meta) {
  try { MUSIC ||= await (await fetch('data/music.json')).json(); } catch { MUSIC = {}; }
  const items = MUSIC[pair.id] || [];
  const n = pick[pair.id] = ((pick[pair.id] ?? -1) + 1) % Math.max(items.length, 1);
  const it = items[n];
  const ok = /^(playlist|track|album|artist)\/[A-Za-z0-9]+$/;
  show(
    el('button', { class: 'back', onclick: () => lessons(pair) }, t('back')),
    el('h1', {}, t('bonusTitle')),
    el('p', { class: 'sub' }, t('bonusSub')),
    it ? el('div', { class: 'music' },
      el('strong', {}, it.title),
      it.note ? el('small', {}, it.note) : '',
      it.spotify && ok.test(it.spotify)
        ? el('iframe', { src: 'https://open.spotify.com/embed/' + it.spotify, loading: 'lazy', allow: 'encrypted-media', title: it.title })
        : el('a', { class: 'primary', href: 'https://open.spotify.com/search/' + encodeURIComponent(it.search || it.title), target: '_blank', rel: 'noopener' }, t('openSp'))
    ) : '',
    el('div', { class: 'list' },
      items.length > 1 ? el('button', { onclick: () => bonus(pair, meta) }, t('another')) : '',
      el('button', { onclick: () => lessons(pair) }, t('toLessons')))
  );
}

home();
