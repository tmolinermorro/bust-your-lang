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
  Topic: 'Topic', modeRpg: 'Adventure mode (RPG)', modeRpgD: 'Battle monsters with your words: HP, trance, hints and coins',
  rpgHero: 'Hero', exp: 'EXP', coins: 'Coins', hp: 'HP', mp: 'MP', limit: 'Trance', hint: 'Hint', flee: 'Flee', dmg: 'damage',
  rpgHit: 'Hit!', rpgMiss: 'Missed! You take a hit.', rpgTrance: 'TRANCE! Your next hit deals triple damage and heals you.',
  rpgAppears: '{n} appears!', rpgVictory: 'Victory!', rpgDefeat: 'Defeated', rpgDefeatSub: 'You keep your EXP. Rest up and try again.', rank: 'Rank'
});
Object.assign(STR.es, {
  Topic: 'Tema', modeRpg: 'Modo aventura (RPG)', modeRpgD: 'Combate monstruos con tus palabras: HP, trance, pistas y monedas',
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
  Topic: 'Emne', modeRpg: 'Eventyrtilstand (RPG)', modeRpgD: 'Bekæmp monstre med dine ord: HP, trance, hints og mønter',
  rpgHero: 'Helt', exp: 'EXP', coins: 'Mønter', hp: 'HP', mp: 'MP', limit: 'Trance', hint: 'Hint', flee: 'Flygt', dmg: 'skade',
  rpgHit: 'Træf!', rpgMiss: 'Forbi! Du tager et slag.', rpgTrance: 'TRANCE! Dit næste slag giver tredobbelt skade og heler dig.',
  rpgAppears: '{n} dukker op!', rpgVictory: 'Sejr!', rpgDefeat: 'Besejret', rpgDefeatSub: 'Du beholder din EXP. Hvil dig og prøv igen.', rank: 'Rang'
};
Object.assign(STR.en, {
  fbBtn: 'Feedback', fbTitle: 'Send feedback', fbSub: 'Your ticket goes straight to the app’s team.',
  fbType: 'Type', fb_idea: 'Idea', fb_bug: 'Bug', fb_comment: 'Comment',
  fbSummary: 'Title', fbSummaryPh: 'One line: what is it about?', fbDesc: 'Details',
  fbDescPh_idea: 'What would you like the app to do?', fbDescPh_bug: 'What happened, and what did you expect?', fbDescPh_comment: 'Tell us anything.',
  fbCtx: 'Include where I am in the app and my browser (helps with bugs)',
  fbSend: 'Send ticket', fbCopy: 'Copy text', fbCopied: 'Copied. Paste it wherever you like.', fbCancel: 'Cancel',
  fbNeedTitle: 'Write a title first.', fbEmail: 'Your email (optional)', fbEmailPh: 'Only if you would like a reply',
  fbSending: 'Sending…', fbThanks: 'Thanks! Your ticket was sent.', fbClose: 'Close',
  fbFail: 'It could not be sent right now. Try again later, or copy the text and send it another way.'
});
Object.assign(STR.es, {
  fbBtn: 'Comentarios', fbTitle: 'Enviar comentarios', fbSub: 'Tu ticket llega directamente al equipo de la app.',
  fbType: 'Tipo', fb_idea: 'Idea', fb_bug: 'Error', fb_comment: 'Comentario',
  fbSummary: 'Título', fbSummaryPh: 'Una línea: ¿de qué se trata?', fbDesc: 'Detalles',
  fbDescPh_idea: '¿Qué te gustaría que hiciera la app?', fbDescPh_bug: '¿Qué ha pasado y qué esperabas?', fbDescPh_comment: 'Cuéntanos lo que quieras.',
  fbCtx: 'Incluir dónde estoy en la app y mi navegador (ayuda con los errores)',
  fbSend: 'Enviar ticket', fbCopy: 'Copiar texto', fbCopied: 'Copiado. Pégalo donde quieras.', fbCancel: 'Cancelar',
  fbNeedTitle: 'Escribe primero un título.', fbEmail: 'Tu correo (opcional)', fbEmailPh: 'Solo si quieres respuesta',
  fbSending: 'Enviando…', fbThanks: '¡Gracias! Tu ticket se ha enviado.', fbClose: 'Cerrar',
  fbFail: 'No se ha podido enviar ahora. Inténtalo más tarde, o copia el texto y mándalo de otra forma.'
});
Object.assign(STR.da, {
  fbBtn: 'Feedback', fbTitle: 'Send feedback', fbSub: 'Din sag går direkte til appens team.',
  fbType: 'Type', fb_idea: 'Idé', fb_bug: 'Fejl', fb_comment: 'Kommentar',
  fbSummary: 'Titel', fbSummaryPh: 'Én linje: hvad handler det om?', fbDesc: 'Detaljer',
  fbDescPh_idea: 'Hvad vil du gerne have, at appen kan?', fbDescPh_bug: 'Hvad skete der, og hvad forventede du?', fbDescPh_comment: 'Fortæl os hvad som helst.',
  fbCtx: 'Medtag hvor jeg er i appen og min browser (hjælper med fejl)',
  fbSend: 'Send sag', fbCopy: 'Kopiér tekst', fbCopied: 'Kopieret. Indsæt det, hvor du vil.', fbCancel: 'Annuller',
  fbNeedTitle: 'Skriv en titel først.', fbEmail: 'Din e-mail (valgfri)', fbEmailPh: 'Kun hvis du ønsker et svar',
  fbSending: 'Sender…', fbThanks: 'Tak! Din sag er sendt.', fbClose: 'Luk',
  fbFail: 'Den kunne ikke sendes lige nu. Prøv igen senere, eller kopiér teksten og send den på en anden måde.'
});
let L = 'en';
const t = k => (STR[L] || STR.en)[k];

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
const show = (...nodes) => { const on = store.get().mode === 'rpg'; document.body.classList.toggle('rpg', on); document.documentElement.classList.toggle('rpg', on); root.replaceChildren(...nodes); syncFeedback(); window.scrollTo(0, 0); };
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
  L = 'en'; CTX = { view: 'mode' };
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
  L = 'en'; CTX = { view: 'home' };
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
  L = pair.from || 'en'; CTX = { view: 'lessons', pair: pair.id };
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
  en: ['Jelly Blob', 'Sleepy Ghost', 'Moss Cap', 'Lantern Wisp', 'Storm Puff', 'Pebble Drake', 'Gem Golem', 'Moon Owl'],
  es: ['Gelatina Errante', 'Fantasmita Dormilón', 'Setita de Musgo', 'Fuego Fatuo', 'Nubecilla de Tormenta', 'Dragoncito Guijarro', 'Gólem de Gema', 'Búho Lunar'],
  da: ['Vandrende Gele', 'Søvnigt Spøgelse', 'Mosshat', 'Lygtemand', 'Stormsky', 'Småsten-drage', 'Ædelstens-golem', 'Måneugle']
};
const BOSSES = { en: 'King Jelly', es: 'Rey Gelatina', da: 'Kong Gele' };
const eye = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + 1}" cy="${y + 1.5}" r="${r * .62}" fill="#241a3a"/><circle cx="${x - 1.5}" cy="${y - 1}" r="${r * .25}" fill="#fff"/>`;
const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.6" fill="#ff8fb0" opacity=".55"/>`;
const ground = (w = 36) => `<ellipse cx="60" cy="94" rx="${w}" ry="5.5" fill="rgba(0,0,0,.35)"/>`;
const smile = (x, y, w = 10) => `<path d="M${x - w / 2} ${y}q${w / 2} ${w * .6} ${w} 0" stroke="#241a3a" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
const slime = (c, dark, crown) => `<svg viewBox="0 0 120 100">${ground(42)}<path d="M12 88C6 44 34 12 60 12s54 32 48 76c-14 5-82 5-96 0z" fill="${c}"/><path d="M20 80c22 6 58 6 80 0" stroke="${dark}" stroke-width="5" fill="none" opacity=".45"/><path d="M26 38C32 26 42 20 52 18" stroke="rgba(255,255,255,.6)" stroke-width="6" fill="none" stroke-linecap="round"/>${crown ? '<path d="M38 24l5-15 9 10 8-15 8 15 9-10 5 15z" fill="#ffd66b" stroke="#b8860b" stroke-width="2"/><circle cx="60" cy="14" r="3" fill="#ff5c8a"/>' : '<path d="M60 14c0-8 4-13 11-14-1 8-5 13-11 14z" fill="#3aa357"/>'}${eye(46, 56)}${eye(74, 56)}${blush(33, 70)}${blush(87, 70)}${smile(60, 72, 14)}</svg>`;
const SPRITES = [
  () => slime('#7bd88f', '#3f9d5a'),
  () => `<svg viewBox="0 0 120 100">${ground(30)}<path d="M22 90V50C22 26 40 12 60 12s38 14 38 38v40l-11-9-13 9-14-9-13 9-13-9z" fill="#d6dcff"/><path d="M36 30C42 8 66 0 88 16l-5 9C68 15 52 17 40 31z" fill="#ff8fb0"/><circle cx="90" cy="15" r="6" fill="#fff"/><path d="M38 54q6-7 12 0M70 54q6-7 12 0" stroke="#241a3a" stroke-width="3.6" fill="none" stroke-linecap="round"/>${blush(36, 66)}${blush(84, 66)}<ellipse cx="60" cy="70" rx="4.5" ry="5.5" fill="#241a3a"/><text x="98" y="38" font-size="15" fill="#fff" font-family="Georgia,serif">z</text><text x="106" y="26" font-size="11" fill="#fff" font-family="Georgia,serif">z</text></svg>`,
  () => `<svg viewBox="0 0 120 100">${ground(34)}<path d="M42 94c-3-20 1-32 18-32s21 12 18 32z" fill="#fff1d6"/><path d="M8 62C10 30 34 10 60 10s50 20 52 52c0 7-6 9-13 9H21c-7 0-13-2-13-9z" fill="#ff7b9a"/><circle cx="32" cy="38" r="7" fill="#fff" opacity=".9"/><circle cx="64" cy="26" r="6" fill="#fff" opacity=".9"/><circle cx="90" cy="46" r="8" fill="#fff" opacity=".9"/><circle cx="52" cy="52" r="4" fill="#fff" opacity=".9"/>${eye(52, 78, 5.5)}${eye(68, 78, 5.5)}${blush(44, 87)}${blush(76, 87)}${smile(60, 87, 7)}</svg>`,
  () => `<svg viewBox="0 0 120 100">${ground(30)}<path d="M60 4C74 24 98 40 98 66c0 19-17 28-38 28S22 85 22 66c0-16 12-26 22-40 4 8 8 10 10 10-4-12 0-24 6-32z" fill="#ffb347"/><path d="M60 40c10 14 24 22 24 38 0 10-10 16-24 16S36 88 36 78c0-14 14-22 24-38z" fill="#ffe08a"/>${eye(48, 70, 7)}${eye(72, 70, 7)}${blush(38, 82)}${blush(82, 82)}${smile(60, 82, 8)}<circle cx="60" cy="5" r="3.5" fill="none" stroke="#a66b00" stroke-width="2"/></svg>`,
  () => `<svg viewBox="0 0 120 100">${ground(40)}<g fill="#d3e8ff"><circle cx="36" cy="60" r="22"/><circle cx="62" cy="46" r="27"/><circle cx="86" cy="60" r="22"/><rect x="28" y="60" width="66" height="26" rx="13"/></g><path d="M30 56c6-14 20-20 32-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>${eye(50, 60, 6.5)}${eye(72, 60, 6.5)}${blush(40, 72)}${blush(82, 72)}${smile(61, 72, 8)}<path d="M92 72l-9 15h8l-5 13 15-19h-9l6-9z" fill="#ffe35c" stroke="#e0a800" stroke-width="1.5"/></svg>`,
  () => `<svg viewBox="0 0 120 100">${ground(36)}<path d="M30 58C12 42 6 60 14 72c7-3 13-5 20-3zM90 58c18-16 24 2 16 14-7-3-13-5-20-3z" fill="#7cc0f0"/><path d="M90 82c16 4 24-8 18-18" stroke="#8fd4a0" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="62" rx="33" ry="29" fill="#8fd4a0"/><ellipse cx="60" cy="74" rx="21" ry="16" fill="#ffeab0"/><path d="M40 40l-7-18 15 11zM80 40l7-18-15 11z" fill="#ffd66b"/><circle cx="40" cy="60" r="3" fill="#6fbf86"/><circle cx="82" cy="66" r="3.5" fill="#6fbf86"/>${eye(48, 56, 7)}${eye(72, 56, 7)}${blush(36, 68)}${blush(84, 68)}<circle cx="57" cy="66" r="1.4" fill="#4d9a64"/><circle cx="63" cy="66" r="1.4" fill="#4d9a64"/>${smile(60, 70, 9)}</svg>`,
  () => `<svg viewBox="0 0 120 100">${ground(36)}<rect x="12" y="56" width="16" height="24" rx="8" fill="#9c88f0"/><rect x="92" y="56" width="16" height="24" rx="8" fill="#9c88f0"/><rect x="28" y="84" width="22" height="10" rx="5" fill="#8a76e0"/><rect x="70" y="84" width="22" height="10" rx="5" fill="#8a76e0"/><rect x="24" y="30" width="72" height="62" rx="18" fill="#b9a7ff"/><path d="M36 32l8-22 8 22zM54 30l8-27 8 27zM72 32l8-18 8 18z" fill="#7ee7ff" stroke="#3fb8d6" stroke-width="1.5"/><rect x="34" y="46" width="52" height="34" rx="12" fill="#ddd3ff"/>${eye(48, 60, 6.5)}${eye(72, 60, 6.5)}${blush(40, 72)}${blush(80, 72)}${smile(60, 71, 8)}</svg>`,
  () => `<svg viewBox="0 0 120 100">${ground(30)}<path d="M26 62c-9 10-7 24 6 28zM94 62c9 10 7 24-6 28z" fill="#4655bd"/><ellipse cx="60" cy="60" rx="34" ry="32" fill="#5b6bd6"/><path d="M28 42l6-22 15 15zM92 42l-6-22-15 15z" fill="#5b6bd6"/><ellipse cx="60" cy="72" rx="21" ry="19" fill="#d3d9ff"/><path d="M52 74q8 5 16 0M54 82q6 4 12 0" stroke="#aab3f0" stroke-width="2.5" fill="none" stroke-linecap="round"/>${eye(45, 52, 11)}${eye(75, 52, 11)}<path d="M54 60l6 9 6-9z" fill="#ffc94d"/><path d="M60 30a9 9 0 1 0 7 13 7 7 0 1 1-7-13z" fill="#ffe9a3"/><rect x="48" y="90" width="9" height="5" rx="2.5" fill="#ffb347"/><rect x="63" y="90" width="9" height="5" rx="2.5" fill="#ffb347"/></svg>`
];
function enemyFor(seed, boss) {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const n = h % SPRITES.length, sprite = el('div', { class: 'sprite' + (boss ? ' boss' : ''), 'aria-hidden': 'true' });
  sprite.innerHTML = boss ? slime('#c58bff', '#7a3fc4', true) : SPRITES[n]();
  return { name: boss ? (BOSSES[L] || BOSSES.en) : (FOES[L] || FOES.en)[n], sprite };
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
  const foe = rpg ? enemyFor(meta.file, meta.kind === 'Proverbs') : null;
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
    CTX = { view: 'exercise', pair: pair.id, lesson: meta.file, exercise: (i + 1) + '/' + list.length, 'exercise type': ex.type,
            prompt: ex.type === 'fill' ? ex.sentence : ex.type === 'match' ? ex.pairs.map(p => p.join('=')).join(', ') : ex.prompt };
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

/* ---------- feedback: users send tickets (idea, bug, comment) straight to the owner's inbox ---------- */
// The app is static, so tickets go through FormSubmit (formsubmit.co), a free form-to-email relay with no signup.
// The very first ticket triggers a one-time "Activate form" email to the inbox; tickets arrive once that link is clicked.
// After activating, FormSubmit gives a random alias: put it in FB_TO instead of the address to keep the address out of the code.
// Subject format: "[BYL] <Type>: <title>".

const FB_TO = ''; // address removed from the repository
const FB_URL = 'https://formsubmit.co/ajax/' + FB_TO;
const FB_TYPES = ['idea', 'bug', 'comment'];
let CTX = {}, fbOpenBtn = null;

function ticketContext() {
  const d = store.get();
  const cap = k => k[0].toUpperCase() + k.slice(1);
  return Object.fromEntries(Object.entries({
    page: location.pathname.includes('/loud') ? 'loud' : 'neutral',
    mode: d.mode || '-', interface: L, ...CTX,
    level: lvl(d.xp) + ' (' + d.xp + ' XP)',
    screen: innerWidth + 'x' + innerHeight, browser: navigator.userAgent, sent: new Date().toISOString()
  }).map(([k, v]) => [cap(k), String(v).replace(/\s+/g, ' ').slice(0, 300)]));
}

function ticket(kind, title, desc, email, withCtx) {
  const type = STR.en['fb_' + kind];
  const fields = { Type: type, Title: title.trim(), Details: desc.trim() || '(no details)' };
  if (email.trim()) fields['Reply to'] = email.trim();
  const ctx = withCtx ? ticketContext() : {};
  const subject = '[BYL] ' + type + ': ' + title.trim();
  const text = [subject, '', ...Object.entries({ ...fields, ...ctx }).map(([k, v]) => k + ': ' + v)].join('\n');
  return { subject, fields, ctx, email: email.trim(), text };
}

function openFeedback() {
  let kind = 'idea';
  const status = el('p', { class: 'fbk-status', role: 'status' });
  const title = el('input', { type: 'text', maxlength: '120', placeholder: t('fbSummaryPh'), id: 'fbk-title' });
  const desc = el('textarea', { rows: '5', id: 'fbk-desc', placeholder: t('fbDescPh_idea') });
  const email = el('input', { type: 'email', id: 'fbk-email', autocomplete: 'email', placeholder: t('fbEmailPh') });
  const honey = el('input', { type: 'text', name: '_honey', tabindex: '-1', autocomplete: 'off', class: 'fbk-honey', 'aria-hidden': 'true' });
  const ctx = el('input', { type: 'checkbox', id: 'fbk-ctx' }); ctx.checked = true;
  const chips = FB_TYPES.map(k => el('button', { type: 'button', 'aria-pressed': String(k === kind), class: k === kind ? 'sel' : '',
    onclick: () => {
      kind = k;
      chips.forEach((c, j) => { const on = FB_TYPES[j] === k; c.classList.toggle('sel', on); c.setAttribute('aria-pressed', String(on)); });
      desc.placeholder = t('fbDescPh_' + k);
    } }, t('fb_' + k)));
  const ready = () => {
    if (!title.value.trim()) { status.textContent = t('fbNeedTitle'); title.focus(); return null; }
    if (email.value.trim() && !email.checkValidity()) { email.reportValidity(); return null; }
    return ticket(kind, title.value, desc.value, email.value, ctx.checked);
  };
  const sendBtn = el('button', { class: 'primary', type: 'submit' }, t('fbSend'));
  const send = async () => {
    const tk = ready(); if (!tk) return;
    if (honey.value) return dlg.close();
    sendBtn.disabled = true; status.textContent = t('fbSending');
    try {
      const payload = { _subject: tk.subject, _template: 'table', _captcha: 'false', ...tk.fields, ...tk.ctx };
      if (tk.email) payload._replyto = tk.email;
      const r = await fetch(FB_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      const res = await r.json().catch(() => ({}));
      if (!r.ok || String(res.success) !== 'true') throw new Error(res.message || 'HTTP ' + r.status);
      form.replaceChildren(
        el('h2', { id: 'fbk-h' }, t('fbThanks')),
        el('p', { class: 'sub' }, tk.subject),
        el('button', { class: 'primary', type: 'button', onclick: () => dlg.close() }, t('fbClose')));
      form.querySelector('button').focus();
    } catch (e) {
      console.warn('Feedback not sent:', e.message);
      status.textContent = t('fbFail'); sendBtn.disabled = false;
    }
  };
  const copy = async () => {
    const tk = ready(); if (!tk) return;
    try { await navigator.clipboard.writeText(tk.text); }
    catch { const a = el('textarea'); a.value = tk.text; dlg.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    status.textContent = t('fbCopied');
  };
  const form = el('form', { method: 'dialog', onsubmit: e => { e.preventDefault(); send(); } },
    el('h2', { id: 'fbk-h' }, t('fbTitle')),
    el('p', { class: 'sub' }, t('fbSub')),
    el('p', { class: 'fbk-label' }, t('fbType')),
    el('div', { class: 'fbk-types', role: 'group', 'aria-label': t('fbType') }, chips),
    el('label', { for: 'fbk-title', class: 'fbk-label' }, t('fbSummary')), title,
    el('label', { for: 'fbk-desc', class: 'fbk-label' }, t('fbDesc')), desc,
    el('label', { for: 'fbk-email', class: 'fbk-label' }, t('fbEmail')), email, honey,
    el('label', { class: 'fbk-check' }, ctx, ' ', t('fbCtx')),
    status,
    el('div', { class: 'list' },
      sendBtn,
      el('button', { type: 'button', onclick: copy }, t('fbCopy')),
      el('button', { type: 'button', onclick: () => dlg.close() }, t('fbCancel'))));
  const dlg = el('dialog', { class: 'fbk', 'aria-labelledby': 'fbk-h' }, form);
  dlg.addEventListener('close', () => { dlg.remove(); fbOpenBtn?.focus(); });
  document.body.append(dlg);
  dlg.showModal();
  title.focus();
}

function syncFeedback() {
  if (!fbOpenBtn) {
    fbOpenBtn = el('button', { type: 'button', class: 'fbk-open', onclick: openFeedback });
    document.body.append(fbOpenBtn);
  }
  fbOpenBtn.textContent = t('fbBtn');
}

/* ---------- music bonus: data/music.json, embeds Spotify when an id is given, else a search link ---------- */

let MUSIC, pick = {};
async function bonus(pair, meta) {
  try { MUSIC ||= await (await fetch('data/music.json')).json(); } catch { MUSIC = {}; }
  const items = MUSIC[pair.id] || [];
  const n = pick[pair.id] = ((pick[pair.id] ?? -1) + 1) % Math.max(items.length, 1);
  const it = items[n];
  CTX = { view: 'music bonus', pair: pair.id, lesson: meta.file };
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
