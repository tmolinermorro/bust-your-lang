// Bust Your Lang: the app only renders. All learning material lives in /data.
// To add a lesson: drop a JSON file in data/<pair>/ and list it in data/index.json.
// To add an exercise type: add one function to `types` below.
// Interface language per pair comes from "from" in data/index.json (en, es or da).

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
Object.assign(STR.en, {
  modeRpg: 'Adventure mode (RPG)', modeRpgD: 'Battle monsters with your words: HP, trance, hints and coins',
  rpgHero: 'Hero', exp: 'EXP', coins: 'Coins', hp: 'HP', mp: 'MP', limit: 'Trance', hint: 'Hint', flee: 'Flee', dmg: 'damage',
  rpgHit: 'Hit!', rpgMiss: 'Missed! You take a hit.', rpgTrance: 'TRANCE! Your next hit deals triple damage and heals you.',
  rpgAppears: '{n} appears!', rpgVictory: 'Victory!', rpgDefeat: 'Defeated', rpgDefeatSub: 'You keep your EXP. Rest up and try again.', rank: 'Rank'
});
Object.assign(STR.es, {
  modeRpg: 'Modo aventura (RPG)', modeRpgD: 'Combate monstruos con tus palabras: HP, trance, pistas y monedas',
  rpgHero: 'Héroe', exp: 'EXP', coins: 'Monedas', hp: 'HP', mp: 'MP', limit: 'Trance', hint: 'Pista', flee: 'Huir', dmg: 'de daño',
  rpgHit: '¡Golpe!', rpgMiss: 'Fallaste. Recibes un golpe.', rpgTrance: '¡TRANCE! Tu próximo golpe hace daño triple y te cura.',
  rpgAppears: '¡Aparece {n}!', rpgVictory: '¡Victoria!', rpgDefeat: 'Derrota', rpgDefeatSub: 'Conservas la EXP. Descansa y vuelve a intentarlo.', rank: 'Rango'
});
STR.da = {
  check: 'Tjek', cont: 'Fortsæt', fin: 'Afslut', ok: 'Rigtigt', no: 'Ikke helt', ans: 'Svar: ', back: 'Tilbage',
  again: 'Prøv igen', toLessons: 'Tilbage til lektioner', pick: 'Vælg en lektion.', best: 'bedste', of: ' af ', correct: ' rigtige',
  match: 'Match parrene', translate: 'Oversæt', fill: 'Udfyld hullet', choice: 'Vælg',
  Vocabulary: 'Ordforråd', Proverbs: 'Ordsprog',
  level: 'Niveau', streak: 'Række', combo: 'Kombo', xp: 'XP', hearts: 'Liv',
  outTitle: 'Ude af liv', outSub: 'Du beholder den XP, du har tjent. Prøv lektionen igen.',
  bonusBtn: 'Musikbonus', bonusTitle: 'Musikbonus', bonusSub: 'Optjenes med 2 stjerner eller mere. Lyt, mens du lærer.',
  another: 'En anden', openSp: 'Åbn i Spotify', newAch: 'Låst op', lvlUp: 'Niveau op! Du nåede niveau ',
  ach_first: 'Første lektion', ach_perfect: 'Perfekt lektion', ach_combo5: 'Kombo på 5', ach_streak3: '3 dage i træk', ach_xp100: '100 XP',
  modeTitle: 'Hvordan vil du lære?', modeGame: 'Spiltilstand', modeGameD: 'XP, niveauer, liv, daglig række og musikbonus',
  modeNormal: 'Normal tilstand', modeNormalD: 'Almindelig øvelse: ingen liv, ingen point', mode: 'Tilstand', change: 'skift',
  modeRpg: 'Eventyrtilstand (RPG)', modeRpgD: 'Bekæmp monstre med dine ord: HP, trance, hints og mønter',
  rpgHero: 'Helt', exp: 'EXP', coins: 'Mønter', hp: 'HP', mp: 'MP', limit: 'Trance', hint: 'Hint', flee: 'Flygt', dmg: 'skade',
  rpgHit: 'Træf!', rpgMiss: 'Forbi! Du tager et slag.', rpgTrance: 'TRANCE! Dit næste slag giver tredobbelt skade og heler dig.',
  rpgAppears: '{n} dukker op!', rpgVictory: 'Sejr!', rpgDefeat: 'Besejret', rpgDefeatSub: 'Du beholder din EXP. Hvil dig og prøv igen.', rank: 'Rang'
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
const show = (...nodes) => { const on = store.get().mode === 'rpg'; document.body.classList.toggle('rpg', on); document.documentElement.classList.toggle('rpg', on); root.replaceChildren(...nodes); window.scrollTo(0, 0); };
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const norm = s => s.normalize('NFC').toLowerCase().replace(/[.,!?;:¿¡"“”«»’']/g, '').replace(/\s+/g, ' ').trim();

/* ---------- progress, XP and game rules ---------- */

const KEY = 'bust-your-lang-v2';
const blank = () => ({ mode: '', stars: {}, best: {}, xp: 0, coins: 0, streak: 0, last: '', ach: [] });
const isGame = m => m === 'game' || m === 'rpg';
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
  const m = store.get().mode;
  if (!isGame(m)) return '';
  const rpg = m === 'rpg';
  const d = store.get(), l = lvl(d.xp), a = lvlStart(l), b = lvlStart(l + 1), st = streakNow(d);
  return el('div', { class: 'hud' + (rpg ? ' win' : '') },
    el('strong', {}, (rpg ? t('rpgHero') + ' ' : '') + t('level') + ' ' + l),
    el('div', { class: 'bar' }, el('i', { style: 'width:' + Math.round(((d.xp - a) / (b - a)) * 100) + '%' })),
    el('span', {}, d.xp + ' ' + (rpg ? t('exp') : t('xp'))),
    rpg ? el('span', {}, t('coins') + ' ' + d.coins) : '',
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
      el('button', { onclick: () => choose('rpg') }, t('modeRpg'), el('small', {}, t('modeRpgD'))),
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
      el('p', {}, el('button', { class: 'back', onclick: modeScreen }, t('mode') + ': ' + ({ game: t('modeGame'), rpg: t('modeRpg'), normal: t('modeNormal') }[d.mode]) + ' · ' + t('change')))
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
      el('small', {}, (t(l.kind) || l.kind) + (isGame(d.mode) ? (done[l.file] ? '  ' + starStr(done[l.file]) : '') : (d.best[l.file] != null ? '  ' + Math.round(d.best[l.file] * 100) + '%' : ''))))))
  );
}

async function openLesson(pair, meta) {
  try { run(pair, meta, await (await fetch('data/' + meta.file)).json()); } catch { fail(); }
}

/* ---------- adventure (RPG) mode: original monsters, sprites drawn as inline SVG ---------- */

const FOES = {
  en: ['Jelly Blob', 'Dust Wraith', 'Ink Bat', 'Moss Blob', 'Lantern Wisp', 'Dusk Bat'],
  es: ['Gelatina Errante', 'Espectro del Polvo', 'Murciélago de Tinta', 'Limo de Musgo', 'Fuego Fatuo', 'Murciélago del Ocaso'],
  da: ['Vandrende Gele', 'Støvspøgelse', 'Blæk-flagermus', 'Mosslim', 'Lygtemand', 'Skumrings-flagermus']
};
const FOE_COLORS = ['#7bd88f', '#7bb8ff', '#ffb86b', '#d38cff', '#ff7b9a', '#e6d75a'];
const EYES = '<circle cx="46" cy="52" r="8" fill="#fff"/><circle cx="74" cy="52" r="8" fill="#fff"/><circle cx="48" cy="54" r="4" fill="#1b1b3a"/><circle cx="76" cy="54" r="4" fill="#1b1b3a"/>';
const SPRITES = [
  c => `<svg viewBox="0 0 120 100"><ellipse cx="60" cy="92" rx="40" ry="6" fill="rgba(0,0,0,.35)"/><path d="M14 86C8 40 38 8 60 8s52 32 46 78z" fill="${c}"/><path d="M28 36C34 22 46 16 56 16" stroke="rgba(255,255,255,.55)" stroke-width="6" fill="none" stroke-linecap="round"/>${EYES}<path d="M48 72q12 9 24 0" stroke="#1b1b3a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  c => `<svg viewBox="0 0 120 100"><ellipse cx="60" cy="94" rx="30" ry="5" fill="rgba(0,0,0,.3)"/><path d="M20 88V46C20 20 40 6 60 6s40 14 40 40v42l-12-10-14 10-14-10-14 10-14-10z" fill="${c}" opacity=".92"/>${EYES}<ellipse cx="60" cy="72" rx="7" ry="9" fill="#1b1b3a"/></svg>`,
  c => `<svg viewBox="0 0 120 100"><ellipse cx="60" cy="94" rx="26" ry="5" fill="rgba(0,0,0,.3)"/><path d="M60 40C44 14 18 18 4 34c14-2 20 10 24 20 8-8 20-8 32 6zM60 40c16-26 42-22 56-6-14-2-20 10-24 20-8-8-20-8-32 6z" fill="${c}"/><ellipse cx="60" cy="58" rx="20" ry="26" fill="${c}"/><path d="M46 36l-6-14 14 8zM74 36l6-14-14 8z" fill="${c}"/><circle cx="52" cy="54" r="5" fill="#fff"/><circle cx="68" cy="54" r="5" fill="#fff"/><circle cx="53" cy="55" r="2.5" fill="#c0132b"/><circle cx="69" cy="55" r="2.5" fill="#c0132b"/><path d="M54 70l3 6 3-6 3 6 3-6" stroke="#fff" stroke-width="2.5" fill="none"/></svg>`
];
function enemyFor(seed) {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const n = h % FOE_COLORS.length, sprite = el('div', { class: 'sprite', 'aria-hidden': 'true' });
  sprite.innerHTML = SPRITES[n % SPRITES.length](FOE_COLORS[n]);
  return { name: (FOES[L] || FOES.en)[n], sprite };
}
function giveHint(ex, box, q) {
  if (ex.type === 'choice') {
    const right = ex.options[ex.answer];
    shuffle([...box.querySelectorAll('button')].filter(b => b.textContent !== right)).slice(0, 2)
      .forEach(b => { b.disabled = true; b.classList.add('struck'); });
  } else {
    const a = [].concat(ex.answer)[0];
    q.append(el('p', { class: 'hint' }, [...a].map((c, k) => k === 0 ? c : c === ' ' ? '/' : '_').join(' ')));
  }
}

function run(pair, meta, lesson) {
  const list = lesson.exercises;
  const mode = store.get().mode, rpg = mode === 'rpg', game = isGame(mode);
  let i = 0, score = 0, hearts = 3, combo = 0, maxCombo = 0, gained = 0, mistakes = 0, answered = 0;
  let mp = 3, limit = 0, trance = false;
  const foe = rpg ? enemyFor(meta.file) : null;
  const bar = el('div', { class: rpg ? 'win hero' : 'hud' });
  const foeBox = el('div', { class: 'win foe' });
  const foeLog = el('p', { class: 'log' }, rpg ? t('rpgAppears').replace('{n}', foe.name) : '');
  const hp = () => [0, 32, 66, 100][Math.max(0, hearts)];
  const flash = (node, cls) => { node.classList.add(cls); setTimeout(() => node.classList.remove(cls), 500); };

  const paint = () => {
    if (!game) return;
    if (!rpg) {
      bar.replaceChildren(
        el('span', { class: 'hearts', 'aria-label': t('hearts') + ' ' + hearts }, '♥'.repeat(hearts) + '♡'.repeat(3 - hearts)),
        el('span', {}, combo >= 2 ? t('combo') + ' ×' + multiplier(combo) : ''),
        el('span', {}, '+' + gained + ' ' + t('xp')));
      return;
    }
    const left = 100 - Math.round((answered / list.length) * 100);
    foeBox.replaceChildren(
      el('div', { class: 'head' }, el('strong', {}, foe.name), el('span', {}, t('hp') + ' ' + left + '%')),
      el('div', { class: 'bar foebar' }, el('i', { style: 'width:' + left + '%' })),
      foe.sprite, foeLog);
    bar.replaceChildren(
      el('div', { class: 'head' }, el('strong', {}, t('rpgHero') + ' · ' + t('level') + ' ' + lvl(store.get().xp)),
        el('span', {}, combo >= 2 ? t('combo') + ' ×' + multiplier(combo) : '')),
      el('div', { class: 'stat' }, el('span', {}, t('hp') + ' ' + hp() + '/100'), el('div', { class: 'bar hp' }, el('i', { style: 'width:' + hp() + '%' }))),
      el('div', { class: 'stat' }, el('span', {}, trance ? t('limit') + '!' : t('limit')), el('div', { class: 'bar limit' + (trance ? ' full' : '') }, el('i', { style: 'width:' + limit + '%' }))),
      el('div', { class: 'stat' }, el('span', {}, t('mp') + ' ' + mp + '/3'), el('div', { class: 'bar mp' }, el('i', { style: 'width:' + (mp / 3) * 100 + '%' }))));
  };

  const over = () => {
    const d = store.get(); d.xp += gained; store.set(d);
    show(
      el('h1', {}, rpg ? t('rpgDefeat') : t('outTitle')),
      el('p', { class: 'sub' }, rpg ? t('rpgDefeatSub') : t('outSub')),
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
    const earned = rpg ? score * 5 + (stars === 3 ? 25 : 0) : 0;
    const d = store.get(), before = lvl(d.xp);
    d.xp += total; d.coins += earned;
    if (d.last !== day(0)) { d.streak = d.last === day(1) ? d.streak + 1 : 1; d.last = day(0); }
    d.stars[meta.file] = Math.max(d.stars[meta.file] || 0, stars);
    const fresh = ACH.filter(a => !d.ach.includes(a.id) && a.test({ stars, maxCombo, d }));
    d.ach.push(...fresh.map(a => a.id));
    store.set(d);
    const after = lvl(d.xp), xpName = rpg ? t('exp') : t('xp');
    show(
      el('div', { class: 'stars', 'aria-label': stars + '/3' }, starStr(stars)),
      el('h1', {}, rpg ? t('rpgVictory') : score + t('of') + list.length + t('correct')),
      el('p', { class: 'sub' },
        (rpg ? score + t('of') + list.length + t('correct') + ' · ' + t('rank') + ' ' + ['', 'B', 'A', 'S'][stars] + ' · ' : '') +
        '+' + total + ' ' + xpName + (rpg ? ' · +' + earned + ' ' + t('coins') : '') + (after > before ? ' · ' + t('lvlUp') + after : '')),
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
    const q = el('div', { class: 'q' + (rpg ? ' win' : '') },
      el('small', {}, t(ex.type) || ex.type),
      el('p', {}, ex.type === 'fill' ? ex.sentence : (ex.prompt || '')),
      ex.hint ? el('p', { class: 'hint' }, ex.hint) : '');
    let hinted = false;
    const hintBtn = el('button', { onclick: () => {
      if (hinted || mp <= 0 || fb.firstChild || ex.type === 'match') return;
      hinted = true; mp--; giveHint(ex, box, q); hintBtn.disabled = true; paint();
    } }, t('hint') + ' · 1 ' + t('mp'));
    if (ex.type === 'match' || mp <= 0) hintBtn.disabled = true;

    const finish = (ok, answer, note) => {
      if (fb.firstChild) return;
      box.querySelectorAll('button,input').forEach(x => { x.disabled = true; });
      hintBtn.disabled = true;
      answered++;
      let gain = 0;
      if (ok) {
        score++;
        if (game) {
          combo++; maxCombo = Math.max(maxCombo, combo);
          gain = Math.round(10 * multiplier(combo));
          if (rpg) {
            if (trance) { gain *= 3; hearts = Math.min(3, hearts + 1); trance = false; limit = 0; }
            else { limit = Math.min(100, limit + 20); trance = limit >= 100; }
          }
          gained += gain;
        }
      } else {
        mistakes++;
        if (game) { hearts--; combo = 0; if (rpg && !trance) { limit = Math.min(100, limit + 25); trance = limit >= 100; } }
      }
      if (rpg) {
        foeLog.textContent = ok ? t('rpgHit') + ' ' + gain + ' ' + t('dmg') : t('rpgMiss');
        flash(ok ? foeBox : bar, ok ? 'hit' : 'hurt');
      }
      paint();
      fb.append(
        el('div', { class: 'fb ' + (ok ? 'ok' : 'no') },
          el('strong', {}, ok ? t('ok') + (game ? '  +' + gain + ' ' + (rpg ? t('exp') : t('xp')) : '') : t('no')),
          rpg ? el('small', {}, ok ? t('rpgHit') + ' ' + gain + ' ' + t('dmg') : t('rpgMiss')) : '',
          rpg && trance ? el('small', {}, t('rpgTrance')) : '',
          !ok && answer ? el('small', {}, t('ans') + answer) : '',
          note ? el('small', {}, note) : ''),
        el('p', {}, el('button', { class: 'primary', onclick: () => { if (game && hearts <= 0) return over(); i++; next(); } },
          hearts > 0 && i + 1 >= list.length ? t('fin') : t('cont')))
      );
    };

    show(
      el('button', { class: 'back', onclick: () => lessons(pair) }, t('back')),
      rpg ? foeBox : '',
      game ? bar : '',
      rpg ? '' : el('div', { class: 'bar' }, el('i', { style: 'width:' + (i / list.length) * 100 + '%' })),
      q, box, fb,
      rpg ? el('div', { class: 'cmd' }, hintBtn, el('button', { onclick: () => lessons(pair) }, t('flee'))) : ''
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
