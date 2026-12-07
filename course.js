// Bust Your Lang: course mode (Babbel-style). Loaded after app.js and shares its globals
// (root, el, show, applyTheme, getJSON, INDEX, L, t, safe, home, pairScreen).
// Material: data/course/index.json (topics, groups, requirements, presets) and
// data/course/topics/<id>.json (words and sentences written once in es, da and en).
// Lessons for every pair are generated from that material, so adding a word adds it everywhere.

const CS = {
  es: {
    learn: '¿Qué quieres aprender?', start: 'Empezar', back: 'Volver', cont: 'Continuar', next: 'Siguiente', check: 'Comprobar', gotit: 'Entendido',
    why_q: '¿Para qué quieres aprenderlo?', why_s: 'Así elegimos qué temas te proponemos primero.',
    why: { life: 'Para mi día a día en el país', work: 'Para el trabajo', family: 'Para hablar con familia y amigos', travel: 'Para viajar', culture: 'Por la cultura', fun: 'Porque me apetece' },
    lvl_q: '¿Qué nivel tienes?', lvl_s: 'Son los niveles del Marco Común Europeo de Referencia (MCER). Si dudas, elige el que creas y la prueba de nivel lo ajusta.',
    fresh: 'Nunca lo he estudiado', fresh_d: 'Empiezas en A1.',
    L: [['Acceso', 'Entiendo y uso frases muy básicas: presentarme, pedir algo, preguntar un precio.'], ['Plataforma', 'Me apaño en situaciones rutinarias: compras, familia, trabajo, el barrio.'], ['Umbral', 'Me desenvuelvo en viajes y temas conocidos; cuento experiencias y doy opiniones sencillas.'], ['Avanzado', 'Hablo con fluidez con nativos sobre temas variados y entiendo textos complejos.'], ['Dominio operativo eficaz', 'Entiendo textos largos y exigentes, capto lo implícito y me expreso con soltura.'], ['Maestría', 'Entiendo prácticamente todo y me expreso con precisión y matices en cualquier situación.']],
    your_lvl: x => `Tu nivel: ${x}`, lvl_done: x => `¡Has completado el nivel ${x}!`, earlier: 'Niveles anteriores', soon: 'Más lecciones de este nivel en camino.', soon_c: 'En C1 y C2 lo importante es conversar: usa la conversación con IA. Las lecciones de estos niveles llegarán más adelante.', s_level: 'Tu nivel', tested: 'Niveles probados',
    goal_q: '¿Cuánto tiempo al día quieres dedicarle?', goal_s: 'Lo puedes cambiar cuando quieras.', goal: ['Tranquilo', 'Constante', 'En serio', 'Intensivo'], min: 'minutos',
    top_q: '¿Por qué temas quieres empezar?', top_s: 'Los imprescindibles los hace todo el mundo. Del resto, marca los que te interesen: los demás quedan en «Más temas» para cuando quieras.',
    g_core: 'Imprescindibles', g_pick: 'Temas a elegir', g_special: 'Temas especiales', g_mine: 'Tus temas', g_more: 'Más temas',
    plan_t: 'Tu plan está listo', plan_s: 'Puedes cambiarlo en Ajustes cuando quieras.',
    plan_goal: n => `${n} minutos al día`, plan_goal_d: n => n <= 5 ? 'Media lección al día.' : n <= 10 ? 'Una lección al día.' : n <= 15 ? 'Una lección y un repaso al día.' : 'Dos lecciones, o una lección y varios repasos.',
    plan_top: n => `${n} ${n == 1 ? 'tema elegido' : 'temas elegidos'}`, plan_top_d: 'Después de los imprescindibles, en el orden que los marcaste.',
    plan_srs: 'Repaso espaciado', plan_srs_d: 'Cada palabra vuelve a los 1, 3, 7, 14, 30 y 90 días. Si la fallas, vuelve antes.',
    test_cta: 'Hacer la prueba de nivel', test_cta_d: 'Empieza en el nivel que has indicado, con seis preguntas por nivel. Con cinco aciertos sube; si no, baja, hasta encontrar el tuyo.',
    first: 'Empezar la primera lección', see: 'Ver el curso',
    q_choice: '¿Qué significa?', q_pick: w => `¿Cómo se dice «${w}»?`, q_spell: 'Escribe la palabra', q_order: 'Ordena la frase', q_write: 'Escucha y escribe lo que oyes',
    q_sent: 'Elige la traducción', q_match: 'Empareja cada palabra con su traducción', listen: 'Escuchar otra vez', show_tr: 'Ver la traducción', type_here: 'Escribe aquí',
    new_w: 'Palabra nueva', pick_one: 'Elige una respuesta', match_h: 'Toca una palabra de cada columna', tip: 'Gramática y uso',
    dlg_t: 'Una conversación', dlg_s: 'Elige qué dices en cada turno.', dlg_pick: 'Elige qué dices', dlg_wait: 'Escucha', dlg_no: 'Esa respuesta no encaja aquí. Prueba otra.', dlg_ok: '¡Conversación completada!',
    praise: ['¡Correcto!', '¡Muy bien!', '¡Eso es!', '¡Perfecto!'], almost: w => `Casi perfecto. Se escribe «${w}».`, no_errors: 'Sin un solo fallo.', n_errors: n => `${n} ${n == 1 ? 'fallo' : 'fallos'} por el camino.`,
    bad: 'Casi. La solución es:', bad_l: 'La repetirás al final de la lección.', bad_r: 'Baja un nivel y vuelve a salir en este repaso.', bad_t: 'Seguimos con la siguiente.',
    quit_t: '¿Salir?', quit_l: 'Si sales ahora, la lección no contará como completada. El tiempo practicado sí cuenta.', quit_r: 'Lo que ya has repasado queda guardado.', quit_y: 'Salir', keep: 'Seguir practicando',
    h_first: 'Tu primera lección te espera', h_due: n => `Tienes ${n} ${n == 1 ? 'palabra' : 'palabras'} para repasar`, h_goal: 'Objetivo de hoy cumplido', h_ok: 'Todo repasado por hoy',
    of_min: n => `de ${n} min`, week: 'Días con práctica esta semana', streak: n => `${n} ${n == 1 ? 'día' : 'días'} de racha`,
    review: n => `Repasar ${n} ${n == 1 ? 'palabra' : 'palabras'}`, go: 'Empezar', redo: 'Repetir', settings: 'Ajustes',
    first_req: x => `Primero: ${x}`, done: 'Completado', add: 'Añadir', words10: n => `${n} palabras`,
    srs_t: 'Gestor de repaso', srs_s: 'Cada acierto sube la palabra un nivel y la aleja en el tiempo. Cada fallo la baja uno y la trae de vuelta enseguida.',
    lv: ['', 'Nueva', 'Reconocida', 'Aprendiendo', 'Consolidando', 'Casi dominada', 'Memoria a largo plazo'], back_in: n => `Vuelve a los ${n} ${n == 1 ? 'día' : 'días'}`,
    sim: 'Simular que pasa un día', sim_s: 'Para probar el repaso sin esperar.', ahead: n => `El reloj va ${n} ${n == 1 ? 'día' : 'días'} adelantado.`, real: 'Volver al reloj real',
    conv: 'Conversación con IA', conv_d: 'Cinco minutos de charla sobre un tema del curso, con correcciones y un resumen al final. Se abre en Claude.',
    practice: 'Práctica libre', practice_d: 'Gramática, preposiciones, conjunciones, conjugaciones y vocabulario de tu nivel. Los ejercicios se mezclan solos.',
    sum_l: '¡Lección completada!', sum_r: '¡Repaso terminado!', sum_l_s: 'Estas palabras pasan al repaso y volverán mañana.', sum_r_s: 'Las que acertaste suben de nivel y tardarán más en volver.',
    acc: 'aciertos a la primera', time: 'de práctica', new_n: 'palabras nuevas', rev_n: 'palabras repasadas', to_course: 'Volver al curso',
    test_t: 'Prueba de nivel', test_res: 'Resultado de la prueba', test_res_s: 'Las lecciones de niveles inferiores quedan como repaso opcional.', passed: 'Superado', todo: 'Por hacer',
    sound: 'Sonido', on: 'Activado', off: 'Desactivado', mute: 'Silenciar', unmute: 'Activar el sonido', sound_on: 'Sonido', sound_off: 'Silencio',
    s_goal: 'Objetivo diario', s_pair: 'Idioma', s_topics: 'Temas elegidos', s_test: 'Repetir la prueba de nivel', s_reset: 'Borrar mi progreso del curso', s_reset_q: '¿Seguro? Se borran el plan, la racha y todas las palabras del curso en este navegador.', yes: 'Sí, borrar', cancel: 'Cancelar', close: 'Hecho',
    when_today: 'Para repasar hoy', when_tom: 'Vuelve mañana', when_n: n => `Vuelve en ${n} días`, lvl_n: n => `Nivel ${n}`,
    q_gap: 'Completa la frase', q_read: 'Lee y responde', q_natural: '¿Cuál suena natural?', q_type: 'Escribe la palabra que falta', test_lvl: x => `Bloque ${x}`, res_line: (ok, n) => `${ok} de ${n}`,
    quit_x: 'Si sales ahora, la prueba no cuenta y tu nivel no cambia.', quit_p: 'El tiempo que has practicado cuenta para tu objetivo diario.',
    opt_rev: 'Repaso opcional', avail: x => `${x} ✓`, for_now: x => `Por ahora: ${x}`,
    none_here: x => `No te quedan lecciones nuevas de ${x} con tus temas. Añade temas en «Más temas», repasa niveles anteriores o practica con la conversación con IA.`,
    music: 'Bonus de música', music_d: 'Listas de canciones en el idioma que estás aprendiendo.',
    pr_s: 'Elige un tema. Cada ronda son unos doce ejercicios de tipos distintos.', theory: 'Teoría', pr_done: '¡Ronda terminada!', pr_done_s: 'La práctica libre no cambia tu repaso, pero el tiempo cuenta para tu objetivo.', again: 'Otra ronda', n_ex: 'ejercicios', words_lvl: x => `Hasta ${x}`,
    q_speak: 'Dilo en voz alta', mic: 'Pulsa el micrófono y habla', listening: 'Te escucho…', heard: x => `He entendido: «${x}»`, not_heard: 'No te he oído bien. Prueba otra vez.',
    speak_ok: 'Se te entiende perfectamente', speak_try: 'Casi. Repítelo o sigue adelante.', skip: 'Saltar', skip_speak: 'Ahora no puedo hablar',
    speak_note: 'El reconocimiento de voz lo hace tu navegador; en Chrome, el audio pasa por los servidores de Google.', mic_denied: 'Sin acceso al micrófono. Permítelo en el navegador o salta el ejercicio.',
    rec: 'Pulsa el micrófono, graba y compárate', recording: 'Grabando… pulsa otra vez para parar', rec_note: 'Tu navegador no reconoce voz: grábate, escúchate y compara con el modelo. La grabación no sale de tu dispositivo.',
    play_me: 'Escúchate', self_q: '¿Se parece al modelo?', self_ok: 'Me ha salido bien', self_again: 'Lo repito',
    q_hear: '¿Qué palabra oyes?', how: 'Pronunciación', s_speak: 'Ejercicios de habla', pron: 'Pronunciación', pron_d: 'Sonidos difíciles: cómo se hacen, escuchar parejas de palabras y decirlas en voz alta.',
    no_voice: 'Este dispositivo no tiene voz para este idioma: el audio sonará con otra voz o no sonará.', lesson_n: n => `${n} ejercicios`
  },
  en: {
    learn: 'What do you want to learn?', start: 'Start', back: 'Back', cont: 'Continue', next: 'Next', check: 'Check', gotit: 'Got it',
    why_q: 'Why do you want to learn it?', why_s: 'This decides which topics we suggest first.',
    why: { life: 'For my everyday life in the country', work: 'For work', family: 'To talk with family and friends', travel: 'To travel', culture: 'For the culture', fun: 'Just because' },
    lvl_q: 'What is your level?', lvl_s: 'These are the levels of the Common European Framework of Reference (CEFR). If unsure, pick one and the placement test adjusts it.',
    fresh: 'I have never studied it', fresh_d: 'You start at A1.',
    L: [['Breakthrough', 'I understand and use very basic phrases: introducing myself, asking for something, asking a price.'], ['Waystage', 'I get by in routine situations: shopping, family, work, my neighbourhood.'], ['Threshold', 'I cope when travelling and with familiar topics; I describe experiences and give simple opinions.'], ['Vantage', 'I talk fluently with native speakers on many topics and understand complex texts.'], ['Effective operational proficiency', 'I understand long, demanding texts, catch implicit meaning and express myself with ease.'], ['Mastery', 'I understand virtually everything and express myself precisely, with fine shades of meaning.']],
    your_lvl: x => `Your level: ${x}`, lvl_done: x => `You have completed level ${x}!`, earlier: 'Earlier levels', soon: 'More lessons for this level are on the way.', soon_c: 'At C1 and C2 conversation is what matters: use the AI conversation. Lessons for these levels will come later.', s_level: 'Your level', tested: 'Levels tested',
    goal_q: 'How much time a day do you want to spend?', goal_s: 'You can change it any time.', goal: ['Relaxed', 'Steady', 'Serious', 'Intense'], min: 'minutes',
    top_q: 'Which topics do you want to start with?', top_s: 'Everyone does the essentials. From the rest, tick what interests you: the others stay under "More topics" for later.',
    g_core: 'Essentials', g_pick: 'Topics to choose', g_special: 'Special topics', g_mine: 'Your topics', g_more: 'More topics',
    plan_t: 'Your plan is ready', plan_s: 'You can change it in Settings at any time.',
    plan_goal: n => `${n} minutes a day`, plan_goal_d: n => n <= 5 ? 'Half a lesson a day.' : n <= 10 ? 'One lesson a day.' : n <= 15 ? 'One lesson and one review a day.' : 'Two lessons, or a lesson and several reviews.',
    plan_top: n => `${n} ${n == 1 ? 'topic' : 'topics'} chosen`, plan_top_d: 'After the essentials, in the order you ticked them.',
    plan_srs: 'Spaced review', plan_srs_d: 'Each word comes back after 1, 3, 7, 14, 30 and 90 days. Miss it and it comes back sooner.',
    test_cta: 'Take the placement test', test_cta_d: 'It starts at the level you chose, with six questions per level. Get five right and it moves up; otherwise it moves down, until it finds yours.',
    first: 'Start the first lesson', see: 'See the course',
    q_choice: 'What does it mean?', q_pick: w => `How do you say "${w}"?`, q_spell: 'Spell the word', q_order: 'Put the sentence in order', q_write: 'Listen and write what you hear',
    q_sent: 'Choose the translation', q_match: 'Match each word with its translation', listen: 'Listen again', show_tr: 'Show the translation', type_here: 'Type here',
    new_w: 'New word', pick_one: 'Choose an answer', match_h: 'Tap one word in each column', tip: 'Grammar and usage',
    dlg_t: 'A conversation', dlg_s: 'Choose what you say each turn.', dlg_pick: 'Choose what you say', dlg_wait: 'Listen', dlg_no: 'That does not fit here. Try another one.', dlg_ok: 'Conversation complete!',
    praise: ['Correct!', 'Well done!', 'That\'s it!', 'Perfect!'], almost: w => `Almost. It is spelt "${w}".`, no_errors: 'Not a single mistake.', n_errors: n => `${n} ${n == 1 ? 'mistake' : 'mistakes'} on the way.`,
    bad: 'Almost. The answer is:', bad_l: 'You will see it again at the end of the lesson.', bad_r: 'It drops a level and comes back in this review.', bad_t: 'On to the next one.',
    quit_t: 'Leave?', quit_l: 'If you leave now, the lesson will not count as complete. The time you practised does.', quit_r: 'What you have reviewed is saved.', quit_y: 'Leave', keep: 'Keep practising',
    h_first: 'Your first lesson is waiting', h_due: n => `You have ${n} ${n == 1 ? 'word' : 'words'} to review`, h_goal: 'Today\'s goal reached', h_ok: 'All reviewed for today',
    of_min: n => `of ${n} min`, week: 'Days practised this week', streak: n => `${n}-day streak`,
    review: n => `Review ${n} ${n == 1 ? 'word' : 'words'}`, go: 'Start', redo: 'Repeat', settings: 'Settings',
    first_req: x => `First: ${x}`, done: 'Done', add: 'Add', words10: n => `${n} words`,
    srs_t: 'Review manager', srs_s: 'Each right answer moves a word up a level and further away in time. Each mistake moves it down and brings it back soon.',
    lv: ['', 'New', 'Recognised', 'Learning', 'Settling', 'Nearly mastered', 'Long-term memory'], back_in: n => `Back after ${n} ${n == 1 ? 'day' : 'days'}`,
    sim: 'Pretend a day has passed', sim_s: 'To try the review without waiting.', ahead: n => `The clock is ${n} ${n == 1 ? 'day' : 'days'} ahead.`, real: 'Back to the real clock',
    conv: 'AI conversation', conv_d: 'Five minutes chatting about a course topic, with corrections and a summary at the end. Opens in Claude.',
    practice: 'Free practice', practice_d: 'Grammar, prepositions, conjunctions, verb conjugation and vocabulary at your level. Exercises are mixed for you.',
    sum_l: 'Lesson complete!', sum_r: 'Review finished!', sum_l_s: 'These words go into your review and come back tomorrow.', sum_r_s: 'The ones you got right move up and come back later.',
    acc: 'right first time', time: 'practised', new_n: 'new words', rev_n: 'words reviewed', to_course: 'Back to the course',
    test_t: 'Placement test', test_res: 'Test result', test_res_s: 'Lessons at lower levels stay available as optional review.', passed: 'Passed', todo: 'To do',
    sound: 'Sound', on: 'On', off: 'Off', mute: 'Mute', unmute: 'Turn sound on', sound_on: 'Sound', sound_off: 'Muted',
    s_goal: 'Daily goal', s_pair: 'Language', s_topics: 'Chosen topics', s_test: 'Take the placement test again', s_reset: 'Delete my course progress', s_reset_q: 'Sure? This deletes the plan, the streak and every course word in this browser.', yes: 'Yes, delete', cancel: 'Cancel', close: 'Done',
    when_today: 'Due today', when_tom: 'Back tomorrow', when_n: n => `Back in ${n} days`, lvl_n: n => `Level ${n}`,
    q_gap: 'Complete the sentence', q_read: 'Read and answer', q_natural: 'Which one sounds natural?', q_type: 'Type the missing word', test_lvl: x => `Block ${x}`, res_line: (ok, n) => `${ok} of ${n}`,
    quit_x: "If you leave now, the test doesn't count and your level stays the same.", quit_p: 'The time you practised counts towards your daily goal.',
    opt_rev: 'Optional review', avail: x => `${x} ✓`, for_now: x => `For now: ${x}`,
    none_here: x => `No new ${x} lessons left in your topics. Add topics under "More topics", review earlier levels or practise with the AI conversation.`,
    music: 'Music bonus', music_d: 'Playlists in the language you are learning.',
    pr_s: 'Pick a topic. Each round has about twelve exercises of different kinds.', theory: 'Theory', pr_done: 'Round complete!', pr_done_s: "Free practice doesn't change your review, but the time counts towards your goal.", again: 'Another round', n_ex: 'exercises', words_lvl: x => `Up to ${x}`,
    q_speak: 'Say it out loud', mic: 'Tap the microphone and speak', listening: 'Listening…', heard: x => `I heard: «${x}»`, not_heard: "I didn't catch that. Try again.",
    speak_ok: 'Perfectly clear', speak_try: 'Nearly. Say it again or move on.', skip: 'Skip', skip_speak: "I can't speak right now",
    speak_note: 'Your browser does the speech recognition; in Chrome the audio goes through Google servers.', mic_denied: 'No microphone access. Allow it in your browser or skip the exercise.',
    rec: 'Tap the microphone, record yourself and compare', recording: 'Recording… tap again to stop', rec_note: "Your browser can't recognise speech: record yourself, listen and compare with the model. The recording stays on your device.",
    play_me: 'Play my recording', self_q: 'Does it sound like the model?', self_ok: 'I got it right', self_again: 'Try again',
    q_hear: 'Which word do you hear?', how: 'Pronunciation', s_speak: 'Speaking exercises', pron: 'Pronunciation', pron_d: 'Difficult sounds: how to make them, telling word pairs apart by ear, and saying them out loud.',
    no_voice: 'This device has no voice for this language, so audio may use another voice or stay silent.', lesson_n: n => `${n} exercises`
  },
  da: {
    learn: 'Hvad vil du lære?', start: 'Kom i gang', back: 'Tilbage', cont: 'Fortsæt', next: 'Næste', check: 'Tjek', gotit: 'Forstået',
    why_q: 'Hvorfor vil du lære det?', why_s: 'Så ved vi, hvilke emner vi skal foreslå først.',
    why: { life: 'Til min hverdag i landet', work: 'Til arbejdet', family: 'For at tale med familie og venner', travel: 'For at rejse', culture: 'For kulturens skyld', fun: 'Fordi jeg har lyst' },
    lvl_q: 'Hvilket niveau har du?', lvl_s: 'Det er niveauerne i Den Fælles Europæiske Referenceramme (CEFR). Er du i tvivl, så vælg et, og niveautesten justerer det.',
    fresh: 'Jeg har aldrig lært det', fresh_d: 'Du starter på A1.',
    L: [['Begynder', 'Jeg forstår og bruger helt enkle udtryk: præsentere mig, bede om noget, spørge om en pris.'], ['Let øvet', 'Jeg klarer rutinesituationer: indkøb, familie, arbejde, nabolaget.'], ['Mellemniveau', 'Jeg klarer mig på rejser og i kendte emner; jeg fortæller om oplevelser og giver enkle meninger.'], ['Øvet', 'Jeg taler flydende med indfødte om mange emner og forstår komplekse tekster.'], ['Avanceret', 'Jeg forstår lange, krævende tekster, fanger det underforståede og udtrykker mig let.'], ['Meget avanceret', 'Jeg forstår stort set alt og udtrykker mig præcist og nuanceret i enhver situation.']],
    your_lvl: x => `Dit niveau: ${x}`, lvl_done: x => `Du har klaret niveau ${x}!`, earlier: 'Tidligere niveauer', soon: 'Flere lektioner på dette niveau er på vej.', soon_c: 'På C1 og C2 handler det om at tale: brug samtalen med AI. Lektioner på disse niveauer kommer senere.', s_level: 'Dit niveau', tested: 'Testede niveauer',
    goal_q: 'Hvor lang tid vil du bruge om dagen?', goal_s: 'Du kan altid ændre det.', goal: ['Roligt', 'Stabilt', 'Seriøst', 'Intensivt'], min: 'minutter',
    top_q: 'Hvilke emner vil du starte med?', top_s: 'Alle tager de grundlæggende emner. Sæt kryds ved resten, der interesserer dig: de andre ligger under «Flere emner» til senere.',
    g_core: 'Grundlæggende', g_pick: 'Emner at vælge', g_special: 'Særlige emner', g_mine: 'Dine emner', g_more: 'Flere emner',
    plan_t: 'Din plan er klar', plan_s: 'Du kan altid ændre den under Indstillinger.',
    plan_goal: n => `${n} minutter om dagen`, plan_goal_d: n => n <= 5 ? 'En halv lektion om dagen.' : n <= 10 ? 'En lektion om dagen.' : n <= 15 ? 'En lektion og en repetition om dagen.' : 'To lektioner, eller en lektion og flere repetitioner.',
    plan_top: n => `${n} ${n == 1 ? 'valgt emne' : 'valgte emner'}`, plan_top_d: 'Efter de grundlæggende, i den rækkefølge du valgte dem.',
    plan_srs: 'Spredt repetition', plan_srs_d: 'Hvert ord kommer igen efter 1, 3, 7, 14, 30 og 90 dage. Svarer du forkert, kommer det tidligere.',
    test_cta: 'Tag niveautesten', test_cta_d: 'Den starter på det niveau, du valgte, med seks spørgsmål pr. niveau. Fem rigtige, og den går op; ellers går den ned, indtil dit niveau er fundet.',
    first: 'Start den første lektion', see: 'Se kurset',
    q_choice: 'Hvad betyder det?', q_pick: w => `Hvordan siger man «${w}»?`, q_spell: 'Stav ordet', q_order: 'Sæt sætningen i rækkefølge', q_write: 'Lyt og skriv, hvad du hører',
    q_sent: 'Vælg oversættelsen', q_match: 'Forbind hvert ord med dets oversættelse', listen: 'Lyt igen', show_tr: 'Vis oversættelsen', type_here: 'Skriv her',
    new_w: 'Nyt ord', pick_one: 'Vælg et svar', match_h: 'Tryk på et ord i hver kolonne', tip: 'Grammatik og brug',
    dlg_t: 'En samtale', dlg_s: 'Vælg, hvad du siger i hver tur.', dlg_pick: 'Vælg, hvad du siger', dlg_wait: 'Lyt', dlg_no: 'Det passer ikke her. Prøv et andet.', dlg_ok: 'Samtalen er klaret!',
    praise: ['Rigtigt!', 'Godt klaret!', 'Sådan!', 'Perfekt!'], almost: w => `Næsten. Det staves «${w}».`, no_errors: 'Ikke en eneste fejl.', n_errors: n => `${n} ${n == 1 ? 'fejl' : 'fejl'} undervejs.`,
    bad: 'Næsten. Svaret er:', bad_l: 'Du får den igen sidst i lektionen.', bad_r: 'Den rykker et niveau ned og kommer igen i denne repetition.', bad_t: 'Videre til den næste.',
    quit_t: 'Vil du gå?', quit_l: 'Hvis du går nu, tæller lektionen ikke som klaret. Den tid, du har øvet, tæller.', quit_r: 'Det, du har repeteret, er gemt.', quit_y: 'Gå', keep: 'Øv videre',
    h_first: 'Din første lektion venter', h_due: n => `Du har ${n} ${n == 1 ? 'ord' : 'ord'} at repetere`, h_goal: 'Dagens mål er nået', h_ok: 'Alt er repeteret i dag',
    of_min: n => `af ${n} min`, week: 'Dage med øvelse denne uge', streak: n => `${n} ${n == 1 ? 'dag' : 'dage'} i træk`,
    review: n => `Repeter ${n} ord`, go: 'Start', redo: 'Gentag', settings: 'Indstillinger',
    first_req: x => `Først: ${x}`, done: 'Klaret', add: 'Tilføj', words10: n => `${n} ord`,
    srs_t: 'Repetition', srs_s: 'Hvert rigtigt svar rykker ordet et niveau op og længere ud i tiden. Hver fejl rykker det ned og henter det hurtigt tilbage.',
    lv: ['', 'Nyt', 'Genkendt', 'Under indlæring', 'Ved at sidde fast', 'Næsten lært', 'Langtidshukommelse'], back_in: n => `Kommer igen efter ${n} ${n == 1 ? 'dag' : 'dage'}`,
    sim: 'Lad som om der er gået en dag', sim_s: 'Så du kan prøve repetitionen uden at vente.', ahead: n => `Uret er ${n} ${n == 1 ? 'dag' : 'dage'} foran.`, real: 'Tilbage til det rigtige ur',
    conv: 'Samtale med AI', conv_d: 'Fem minutters snak om et emne fra kurset, med rettelser og et resumé til sidst. Åbner i Claude.',
    practice: 'Fri træning', practice_d: 'Grammatik, præpositioner, konjunktioner, verbalbøjning og ordforråd på dit niveau. Øvelserne blandes automatisk.',
    sum_l: 'Lektionen er klaret!', sum_r: 'Repetitionen er færdig!', sum_l_s: 'Ordene kommer med i repetitionen og dukker op igen i morgen.', sum_r_s: 'Dem, du svarede rigtigt på, rykker op og kommer senere igen.',
    acc: 'rigtige i første forsøg', time: 'øvet', new_n: 'nye ord', rev_n: 'repeterede ord', to_course: 'Tilbage til kurset',
    test_t: 'Niveautest', test_res: 'Resultat af testen', test_res_s: 'Lektionerne på lavere niveauer kan du tage som valgfri repetition.', passed: 'Klaret', todo: 'Mangler',
    sound: 'Lyd', on: 'Til', off: 'Fra', mute: 'Slå lyden fra', unmute: 'Slå lyden til', sound_on: 'Lyd', sound_off: 'Lydløs',
    s_goal: 'Dagligt mål', s_pair: 'Sprog', s_topics: 'Valgte emner', s_test: 'Tag niveautesten igen', s_reset: 'Slet mine fremskridt i kurset', s_reset_q: 'Er du sikker? Planen, din stime og alle kursets ord i denne browser bliver slettet.', yes: 'Ja, slet', cancel: 'Annuller', close: 'Færdig',
    when_today: 'Skal repeteres i dag', when_tom: 'Kommer igen i morgen', when_n: n => `Kommer igen om ${n} dage`, lvl_n: n => `Niveau ${n}`,
    q_gap: 'Udfyld sætningen', q_read: 'Læs og svar', q_natural: 'Hvilken lyder naturlig?', q_type: 'Skriv det manglende ord', test_lvl: x => `Blok ${x}`, res_line: (ok, n) => `${ok} af ${n}`,
    quit_x: 'Hvis du går nu, tæller testen ikke, og dit niveau ændres ikke.', quit_p: 'Den tid, du har øvet, tæller med i dit daglige mål.',
    opt_rev: 'Valgfri repetition', avail: x => `${x} ✓`, for_now: x => `Indtil videre: ${x}`,
    none_here: x => `Der er ikke flere nye ${x}-lektioner i dine emner. Tilføj emner under «Flere emner», repeter tidligere niveauer, eller øv dig med samtalen med AI.`,
    music: 'Musikbonus', music_d: 'Playlister på det sprog, du lærer.',
    pr_s: 'Vælg et emne. Hver runde har omkring tolv øvelser af forskellig slags.', theory: 'Teori', pr_done: 'Runden er klaret!', pr_done_s: 'Fri træning ændrer ikke din repetition, men tiden tæller med i dit mål.', again: 'En runde til', n_ex: 'øvelser', words_lvl: x => `Op til ${x}`,
    q_speak: 'Sig det højt', mic: 'Tryk på mikrofonen og tal', listening: 'Jeg lytter…', heard: x => `Jeg hørte: «${x}»`, not_heard: 'Jeg hørte det ikke. Prøv igen.',
    speak_ok: 'Helt tydeligt', speak_try: 'Næsten. Sig det igen, eller gå videre.', skip: 'Spring over', skip_speak: 'Jeg kan ikke tale lige nu',
    speak_note: 'Din browser står for talegenkendelsen; i Chrome går lyden gennem Googles servere.', mic_denied: 'Ingen adgang til mikrofonen. Giv adgang i browseren, eller spring øvelsen over.',
    rec: 'Tryk på mikrofonen, optag dig selv og sammenlign', recording: 'Optager… tryk igen for at stoppe', rec_note: 'Din browser kan ikke genkende tale: optag dig selv, lyt og sammenlign med forbilledet. Optagelsen bliver på din enhed.',
    play_me: 'Hør dig selv', self_q: 'Lyder det som forbilledet?', self_ok: 'Det gik godt', self_again: 'Prøv igen',
    q_hear: 'Hvilket ord hører du?', how: 'Udtale', s_speak: 'Taleøvelser', pron: 'Udtale', pron_d: 'Svære lyde: hvordan man laver dem, at høre forskel på ordpar og at sige dem højt.',
    no_voice: 'Denne enhed har ingen stemme til sproget, så lyden bruger måske en anden stemme eller er tavs.', lesson_n: n => `${n} øvelser`
  }
};
const c = (k, ...a) => { const v = (CS[L] || CS.en)[k] ?? CS.en[k]; return typeof v === 'function' ? v(...a) : v; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const pickR = a => a[Math.floor(Math.random() * a.length)];
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const some = (a, n) => mix(a).slice(0, n);

/* ---------- state (one course per language pair) ---------- */

const CONV_URL = 'https://claude.ai/artifact/Q4MW75sqtYBr1LtvB4dH6D'; // AI conversation page (claude.ai artifact)
const CKEY = 'byl-course-v2', DAY = 864e5, INT = [0, 1, 3, 7, 14, 30, 90];
const CODES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']; // CEFR levels
const lvName = i => CODES[i] + ' · ' + c('L')[i][0];
const cblank = () => ({ pair: null, ob: null, courses: {}, log: {}, offset: 0 });
let C = cblank();
safe(() => { const r = localStorage.getItem(CKEY); if (r) C = Object.assign(cblank(), JSON.parse(r)); });
const csave = () => safe(() => localStorage.setItem(CKEY, JSON.stringify(C)));
const cnow = () => Date.now() + C.offset * DAY;
const dkey = ts => { const d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const CO = () => (C.courses[C.pair] ||= { chosen: [], done: {}, srs: {}, level: 0 });
const addTime = s => { const k = dkey(cnow()); C.log[k] = (C.log[k] || 0) + Math.max(1, s); };
const streak = () => { let n = 0, ts = cnow(); if (!C.log[dkey(ts)]) ts -= DAY; while ((C.log[dkey(ts)] || 0) > 0) { n++; ts -= DAY; } return n; };

let CI, PAIR, F = 'es', TO = 'da';
const topicMeta = id => CI.topics.find(x => x.id === id);
const ttl = id => { const m = topicMeta(id); return m ? (m.title[L] || m.title.en) : id; };
const loadTopic = id => getJSON('data/course/topics/' + id + '.json');
function setPair(id) {
  PAIR = INDEX.pairs.find(p => p.id === id) || INDEX.pairs[0];
  C.pair = PAIR.id; F = PAIR.from; TO = PAIR.to; L = F;
}

/* ---------- words, audio, answer checking ---------- */

const ART = { da: /^(en|et|at)\s+/i, es: /^(el|la|los|las|un|una|unos|unas)\s+/i, en: /^(a|an|the|to)\s+/i };
const core = (s, lang) => s.replace(/[¡!¿?.,…]/g, '').trim().replace(ART[lang], '').trim();
const spellable = s => { const k = core(s, TO); return !/\s/.test(k) && k.length >= 3 && k.length <= 10; };
const nwords = s => s.replace(/…/g, '').trim().split(/\s+/).length;
const cnorm = s => String(s).normalize('NFC').toLowerCase().replace(/[.,!?;:¿¡"“”«»…]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const fold = s => cnorm(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa');
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; };
const CHARS = { da: ['æ', 'ø', 'å'], es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü'], en: [] };
const VOICE = { da: 'da-DK', es: 'es-ES', en: 'en-GB' };
let voices = [];
const loadVoices = () => safe(() => { voices = speechSynthesis.getVoices(); });
if ('speechSynthesis' in window) { loadVoices(); safe(() => speechSynthesis.addEventListener('voiceschanged', loadVoices)); }
const hasVoice = () => !voices.length || voices.some(v => v.lang.toLowerCase().startsWith(TO));
const soundOn = () => C.sound !== false;
function say(text) {
  if (!soundOn()) return;
  safe(() => {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/…/g, ''));
    u.lang = VOICE[TO]; u.rate = .88;
    const v = voices.find(x => x.lang.toLowerCase().startsWith(TO)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  });
}
/* ---------- speaking: speech recognition, or recording and self-check ---------- */
const SREC = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const speakOn = () => C.speak !== false && !(sess && sess.noSpeak) && (!!SREC || canRec());
let srec = null, mrec = null;
function stopMic() {
  safe(() => { if (srec) srec.abort(); }); srec = null;
  safe(() => { if (mrec && mrec.state !== 'inactive') mrec.stop(); });
}
const pnorm = t => fold(t).replace(/[-–—()]/g, ' ').replace(/\s+/g, ' ').trim();
function heardOk(target, alts) {
  const a = pnorm(target);
  return alts.some(h => { const b = pnorm(h); return b === a || (a.length > 5 && lev(a, b) / a.length <= .2); });
}
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function micGo() {
  if (answered || !cur || cur.t !== 'speak') return;
  const out = document.getElementById('cheard'), btn = document.getElementById('cmic');
  if (!out || !btn) return;
  if (!SREC) return recordGo(out, btn);
  if (srec) return stopMic();
  safe(() => speechSynthesis.cancel());
  const r = new SREC(), my = tok; let got = false;
  srec = r; r.lang = VOICE[TO]; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
  btn.classList.add('on'); out.textContent = c('listening');
  r.onresult = e => { got = true; if (my !== tok) return; spoke([...e.results[0]].map(x => x.transcript)); };
  r.onerror = e => { if (my !== tok) return; out.textContent = /not-allowed|service-not-allowed|audio-capture/.test(e.error) ? c('mic_denied') : c('not_heard'); };
  r.onend = () => { if (srec === r) srec = null; btn.classList.remove('on'); if (!got && my === tok && out.textContent === c('listening')) out.textContent = c('not_heard'); };
  try { r.start(); } catch { srec = null; btn.classList.remove('on'); out.textContent = c('not_heard'); }
}
function spoke(alts) {
  const out = document.getElementById('cheard'); st.tries = (st.tries || 0) + 1;
  if (out) out.textContent = c('heard', alts[0] || '…');
  if (heardOk(cur.text, alts)) return grade(true, cur.text, c('heard', alts[0]));
  const h = document.querySelector('#cfb .c-hint'); if (h) h.textContent = c('speak_try');
  const nb = document.querySelector('#cfb [data-c="next"]'); if (nb) nb.textContent = c('cont');
}
async function recordGo(out, btn) {
  if (mrec && mrec.state === 'recording') return mrec.stop();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { out.textContent = c('mic_denied'); return; }
  const my = tok, chunks = [], m = new MediaRecorder(stream);
  mrec = m; safe(() => speechSynthesis.cancel());
  m.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  m.onstop = () => {
    stream.getTracks().forEach(t => t.stop()); btn.classList.remove('on'); if (mrec === m) mrec = null;
    if (my !== tok || !chunks.length) return;
    if (st.url) URL.revokeObjectURL(st.url);
    st.url = URL.createObjectURL(new Blob(chunks, { type: m.mimeType || 'audio/webm' }));
    out.textContent = c('self_q');
    const box = document.getElementById('crec');
    if (box) box.innerHTML = `<div class="c-row"><button class="chip" data-c="playme">${esc(c('play_me'))}</button>${spk(cur.text)}</div>
      <div class="c-self"><button class="primary" data-c="selfok">${esc(c('self_ok'))}</button><button class="card" data-c="mic"><strong>${esc(c('self_again'))}</strong></button></div>`;
  };
  m.start(); btn.classList.add('on'); out.textContent = c('recording');
  setTimeout(() => { if (m.state === 'recording' && my === tok) m.stop(); }, 8000);
}
// Speaking steps for a lesson: one sentence and one word, both in the target language.
function speakSteps(W, S) {
  const s = S.find(x => nwords(x[TO]) <= 9), w = W.find(x => nwords(x[TO]) <= 3 && x[TO].length > 3);
  return [s && { t: 'speak', text: s[TO], tr: s[F] }, w && { t: 'speak', text: core(w[TO], TO), tr: w[F] }].filter(Boolean);
}

const MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const muteBtn = () => `<button class="chip c-mute" data-c="mute" aria-pressed="${!soundOn()}" aria-label="${esc(c(soundOn() ? 'mute' : 'unmute'))}">${soundOn() ? SPK : MUTE}<span>${esc(c(soundOn() ? 'sound_on' : 'sound_off'))}</span></button>`;
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const spk = (text, cls = '') => `<button type="button" class="c-spk ${cls}" data-c="say" data-txt="${esc(text)}" aria-label="${esc(c('listen'))}">${SPK}</button>`;

/* ---------- painting ---------- */

function paint(html) {
  applyTheme();
  document.body.classList.toggle('c-muted', !soundOn());
  root.innerHTML = html;
  root.querySelectorAll('[data-pct]').forEach(n => { n.style.width = n.dataset.pct + '%'; }); // CSSOM, allowed by the CSP
  window.scrollTo(0, 0);
}
const closeModal = () => { const o = document.querySelector('.c-ov'); if (o) o.remove(); };
function modal(html) {
  const old = document.querySelector('.c-md'), top = old ? old.scrollTop : null; // a re-render keeps its scroll position
  closeModal();
  const o = document.createElement('div'); o.className = 'c-ov'; o.dataset.c = 'ovbg';
  o.innerHTML = `<div class="c-md" role="dialog" aria-modal="true">${html}</div>`;
  document.body.append(o);
  const b = o.querySelector('.primary'); if (b) b.focus({ preventScroll: true });
  if (top !== null) o.querySelector('.c-md').scrollTop = top;
}

/* ---------- onboarding ---------- */

let ob = { step: 0, d: {} };
const WHY = ['life', 'work', 'family', 'travel', 'culture', 'fun'], GOALS = [5, 10, 15, 20];
function onboarding() {
  const s = ob.step, d = ob.d;
  const bar = `<div class="c-top"><button class="back" data-c="obback">← ${esc(c('back'))}</button><div class="bar c-grow"><i data-pct="${s / 5 * 100}"></i></div></div>`;
  if (s === 0) {
    L = 'en';
    return paint(`<h1>Bust Your Lang</h1><p class="sub">¿Qué quieres aprender? · What do you want to learn? · Hvad vil du lære?</p>
      <div class="list">${INDEX.pairs.map(p => `<button class="card" data-c="obpair" data-v="${esc(p.id)}"><strong>${esc(p.label)}</strong></button>`).join('')}</div>`);
  }
  L = F;
  if (s === 1) return paint(`${bar}<h1>${esc(c('why_q'))}</h1><p class="sub">${esc(c('why_s'))}</p>
      <div class="list">${WHY.map(k => `<button class="card${d.why === k ? ' sel' : ''}" data-c="obset" data-k="why" data-v="${k}"><strong>${esc(c('why')[k])}</strong></button>`).join('')}</div>`);
  if (s === 2) return paint(`${bar}<h1>${esc(c('lvl_q'))}</h1><p class="sub">${esc(c('lvl_s'))}</p>
      <div class="list"><button class="card${d.level === -1 ? ' sel' : ''}" data-c="obset" data-k="level" data-v="-1"><strong>${esc(c('fresh'))}</strong><small>${esc(c('fresh_d'))}</small></button>
      ${c('L').map((x, i) => `<button class="card${d.level === i ? ' sel' : ''}" data-c="obset" data-k="level" data-v="${i}"><strong>${CODES[i]} · ${esc(x[0])}</strong><small>${esc(x[1])}</small></button>`).join('')}</div>`);
  if (s === 3) return paint(`${bar}<h1>${esc(c('goal_q'))}</h1><p class="sub">${esc(c('goal_s'))}</p>
      <div class="list">${GOALS.map((g, i) => `<button class="card${d.goal === g ? ' sel' : ''}" data-c="obset" data-k="goal" data-v="${g}"><strong>${g} ${esc(c('min'))}</strong><small>${esc(c('goal')[i])}</small></button>`).join('')}</div>`);
  if (s === 4) {
    d.chosen ||= (CI.presets[d.why] || []).slice();
    const li0 = Math.max(0, d.level ?? 0);
    const row = m => `<button class="card c-tog${d.chosen.includes(m.id) ? ' sel' : ''}${naAt(m, li0) ? ' c-na' : ''}" data-c="obtog" data-v="${m.id}" aria-pressed="${d.chosen.includes(m.id)}"><strong>${esc(m.title[L])}</strong><small>${esc(availAt(m, li0))}</small></button>`;
    return paint(`${bar}<h1>${esc(c('top_q'))}</h1><p class="sub">${esc(c('top_s'))}</p>
      <h2 class="c-h2">${esc(c('g_core'))}</h2><p class="c-core">${CI.topics.filter(m => m.group === 'core').map(m => esc(m.title[L])).join(', ')}</p>
      <h2 class="c-h2">${esc(c('g_pick'))}</h2><div class="c-grid">${CI.topics.filter(m => m.group === 'pick').map(row).join('')}</div>
      <h2 class="c-h2">${esc(c('g_special'))}</h2><div class="c-grid">${CI.topics.filter(m => m.group === 'special').map(row).join('')}</div>
      <p class="c-sticky"><button class="primary" data-c="obnext">${esc(c('cont'))}</button></p>`);
  }
  const testFirst = d.level >= 1;
  paint(`${bar}<h1>${esc(c('plan_t'))}</h1><p class="sub">${esc(c('plan_s'))}</p>
    <div class="c-plan">
      <div><strong>${esc(c('your_lvl', lvName(Math.max(0, d.level))))}</strong>${esc(c('L')[Math.max(0, d.level)][1])}</div>
      <div><strong>${esc(c('plan_goal', d.goal))}</strong>${esc(c('plan_goal_d', d.goal))}</div>
      <div><strong>${esc(c('g_core'))}</strong>${esc(CI.topics.filter(m => m.group === 'core').map(m => m.title[L]).join(', '))}</div>
      <div><strong>${esc(c('plan_top', d.chosen.length))}</strong>${esc(d.chosen.map(ttl).join(', ') || '—')}. ${esc(c('plan_top_d'))}</div>
      <div><strong>${esc(c('plan_srs'))}</strong>${esc(c('plan_srs_d'))}</div>
    </div>
    <div class="list">
      <button class="${testFirst ? 'primary' : 'card'}" data-c="obdone" data-then="test"><strong>${esc(c('test_cta'))}</strong>${testFirst ? '' : `<small>${esc(c('test_cta_d'))}</small>`}</button>
      ${testFirst ? `<p class="c-note">${esc(c('test_cta_d'))}</p>` : ''}
      <button class="${testFirst ? 'card' : 'primary'}" data-c="obdone" data-then="lesson">${testFirst ? `<strong>${esc(c('first'))}</strong>` : esc(c('first'))}</button>
      <button class="card" data-c="obdone" data-then="home"><strong>${esc(c('see'))}</strong></button>
    </div>`);
}

/* ---------- course home ---------- */

const pathIds = () => [...CI.topics.filter(m => m.group === 'core').map(m => m.id), ...CO().chosen];
// A lesson is one topic at one CEFR level: id "topic@A1".
const lessons = () => { const out = []; CODES.forEach((code, li) => pathIds().forEach(tp => { if ((topicMeta(tp)?.levels || []).includes(code)) out.push({ id: tp + '@' + code, topic: tp, li, code }); })); return out; };
const lowest = tp => Math.min(...(topicMeta(tp)?.levels || ['C2']).map(x => CODES.indexOf(x)));
const topicDone = tp => Object.keys(CO().done).some(k => k.startsWith(tp + '@')) || CO().level > lowest(tp);
const missing = l => (topicMeta(l.topic)?.requires || []).filter(r => !topicDone(r));
const dueKeys = () => Object.keys(CO().srs).filter(k => CO().srs[k].due <= cnow()).sort((a, b) => CO().srs[a].due - CO().srs[b].due);
// Only lessons at or above the learner's level are pending; lower ones are optional review.
const nextLesson = () => lessons().find(l => l.li >= (CO().level || 0) && !CO().done[l.id] && !missing(l).length);
// What a topic offers at a given level, for the topic pickers.
const availAt = (m, li) => (m.levels || []).includes(CODES[li]) ? c('avail', CODES[li]) : c('for_now', (m.levels || []).join(', '));
const naAt = (m, li) => !(m.levels || []).includes(CODES[li]);
const lessonData = async id => { const [tp, code] = id.split('@'); const f = await loadTopic(tp); return f.levels[code]; };

async function courseHome() {
  closeModal();
  L = F;
  const co = CO(), goal = C.ob.goal, secs = C.log[dkey(cnow())] || 0, mins = Math.floor(secs / 60), pct = Math.min(1, secs / (goal * 60));
  const due = dueKeys().length, nWords = Object.keys(co.srs).length, nl = nextLesson(), cur = co.level || 0, ls = lessons();
  const title = !nWords && !Object.keys(co.done).length ? c('h_first') : due ? c('h_due', due) : secs >= goal * 60 ? c('h_goal') : c('h_ok');
  const R = 50, CIRC = 2 * Math.PI * R;
  const letters = { es: 'DLMXJVS', en: 'SMTWTFS', da: 'SMTOTFL' }[L] || 'SMTWTFS';
  const week = [...Array(7)].map((_, i) => { const ts = cnow() - (6 - i) * DAY; return `<span class="${(C.log[dkey(ts)] || 0) > 0 ? 'on' : ''}${i === 6 ? ' tdy' : ''}"><i></i>${letters[new Date(ts).getDay()]}</span>`; }).join('');
  const previews = {};
  await Promise.all(pathIds().concat(CI.topics.map(m => m.id)).filter((v, i, a) => a.indexOf(v) === i).map(async id => { try { const d = await loadTopic(id); previews[id] = d; } catch { } }));
  const row = l => {
    const done = co.done[l.id], miss = missing(l), st = done ? 'done' : miss.length ? 'lock' : l.li < cur ? 'opt' : 'open';
    const d = previews[l.topic]?.levels?.[l.code], sample = d ? d.words.slice(0, 3).map(w => w[TO]).join(', ') : '';
    const info = st === 'lock' ? c('first_req', ttl(miss[0])) : st === 'done' ? c('done') + ' · ' + sample : st === 'opt' ? c('opt_rev') + ' · ' + sample : sample;
    return `<li class="c-st is-${st}${nl && l.id === nl.id ? ' nx' : ''}"><button data-c="lesson" data-v="${l.id}" ${st === 'lock' ? 'disabled' : ''}><i class="c-dot" aria-hidden="true">${st === 'done' ? '✓' : st === 'lock' ? '·' : ''}</i><span><strong>${esc(ttl(l.topic))}</strong><small>${esc(info)}</small></span></button></li>`;
  };
  const section = li => {
    const items = ls.filter(l => l.li === li);
    const note = li >= 4 ? (items.length ? '' : `<p class="c-note">${esc(c('soon_c'))}</p>`) : items.length < pathIds().length ? `<p class="c-note">${esc(c('soon'))}</p>` : '';
    return `<h2 class="c-h2">${esc(lvName(li))}${li === cur ? ` <span class="chip">${esc(c('s_level'))}</span>` : ''}</h2>${items.length ? `<ol class="c-path">${items.map(row).join('')}</ol>` : ''}${note}`;
  };
  const below = CODES.map((_, i) => i).filter(i => i < cur && ls.some(l => l.li === i));
  const more = CI.topics.filter(m => m.group !== 'core' && !co.chosen.includes(m.id));
  const counts = [1, 2, 3, 4, 5, 6].map(l => Object.values(co.srs).filter(r => r.lvl === l).length), mx = Math.max(1, ...counts);
  paint(`<div class="c-top"><span class="chip">${esc(PAIR.label)}</span><span class="c-streak">${esc(c('streak', streak()))}</span><button class="chip" data-c="settings">${esc(c('settings'))}</button></div>
    <h1>${esc(title)}</h1><p class="sub">${esc(c('your_lvl', lvName(cur)))}. ${esc(c('plan_goal', goal))}.</p>
    <div class="c-today">
      <svg class="c-ring" viewBox="0 0 120 120" role="img" aria-label="${mins} ${esc(c('of_min', goal))}"><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--acc)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(CIRC * pct).toFixed(1)} ${CIRC.toFixed(1)}" stroke-opacity="${pct ? 1 : 0}" transform="rotate(-90 60 60)"/><text x="60" y="64" text-anchor="middle" font-size="32" font-weight="700" fill="currentColor">${mins}</text><text x="60" y="84" text-anchor="middle" font-size="13" fill="var(--mut)">${esc(c('of_min', goal))}</text></svg>
      <div><div class="c-week">${week}</div><small>${esc(c('week'))}</small></div>
    </div>
    <div class="list c-acts">
      ${due ? `<button class="primary" data-c="review">${esc(c('review', due))}</button>` : ''}
      ${nl ? `<button class="${due ? 'card' : 'primary'}" data-c="lesson" data-v="${nl.id}">${due ? `<strong>${esc(c('go'))}: ${esc(ttl(nl.topic))} · ${nl.code}</strong>` : esc(c('go') + ': ' + ttl(nl.topic) + ' · ' + nl.code)}</button>` : ''}
    </div>
    ${nl || cur >= 4 ? '' : `<p class="c-note">${esc(c('none_here', CODES[cur]))}</p>`}
    ${!soundOn() || hasVoice() ? '' : `<p class="c-note">${esc(c('no_voice'))}</p>`}
    ${below.length ? `<details class="c-more"><summary>${esc(c('earlier'))} (${below.map(i => CODES[i]).join(', ')})</summary>${below.map(section).join('')}</details>` : ''}
    ${CODES.map((_, i) => i).filter(i => i >= cur).map(section).join('')}
    ${more.length ? `<details class="c-more"><summary>${esc(c('g_more'))} (${more.length})</summary><div class="list">${more.map(m => `<div class="c-addrow${naAt(m, cur) ? ' c-na' : ''}"><span><strong>${esc(m.title[L])}</strong><small>${esc(availAt(m, cur))}${previews[m.id] ? ' · ' + Object.values(previews[m.id].levels)[0].words.slice(0, 3).map(w => w[TO]).join(', ') : ''}</small></span><button data-c="addtopic" data-v="${m.id}">+ ${esc(c('add'))}</button></div>`).join('')}</div></details>` : ''}
    <h2 class="c-h2">${esc(c('srs_t'))}</h2><p class="sub">${esc(c('srs_s'))}</p>
    <div class="c-levels">${counts.map((n, i) => `<div class="c-lv"><span>${esc(c('lv')[i + 1])}<small>${esc(c('back_in', INT[i + 1]))}</small></span><div class="bar"><i data-pct="${n / mx * 100}"></i></div><b>${n}</b></div>`).join('')}</div>
    <p class="c-simrow"><button data-c="sim">${esc(c('sim'))}</button><small>${esc(c('sim_s'))}${C.offset ? ' ' + esc(c('ahead', C.offset)) : ''}</small></p>
    <p></p><div class="list"><a class="card c-link" href="${CONV_URL}" target="_blank" rel="noopener"><strong>${esc(c('conv'))} ↗</strong><small>${esc(c('conv_d'))}</small></a>
    <button class="card" data-c="music"><strong>♪ ${esc(c('music'))}</strong><small>${esc(c('music_d'))}</small></button>
    <button class="card special" data-c="practice"><strong>${esc(c('practice'))}</strong><small>${esc(c('practice_d'))}</small></button></div>`);
}

/* ---------- sessions: lesson, review, placement test ---------- */

let sess = null, Q = [], cur = null, answered = false, lastOk = false, tok = 0, st = {};

function buildLesson(id, d) {
  const W = d.words, S = d.sentences, steps = [];
  const w = i => ({ word: W[i], pool: W, key: id + '|' + W[i].id });
  const tips = (d.tips || []).filter(x => x.to === TO && x.text[F]).map(x => x.text[F]);
  [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9]].forEach((b, bi) => {
    b.forEach(i => steps.push({ t: 'present', ...w(i) }));
    steps.push({ t: 'choice', ...w(b[0]) }, { t: 'pick', ...w(b[1]) });
    const sp = b.find(i => spellable(W[i][TO]));
    steps.push(sp !== undefined ? { t: 'spell', ...w(sp) } : { t: 'choice', ...w(b[b.length - 1]) });
    if (bi === 0 && tips[0]) steps.push({ t: 'tip', text: tips[0] });
    if (bi === 1) { steps.push({ t: 'match', ws: W.slice(0, 5) }); if (tips[1]) steps.push({ t: 'tip', text: tips[1] }); }
  });
  steps.push({ t: 'match', ws: W.slice(5, 10) });
  some(W.map((_, i) => i).filter(i => nwords(W[i][TO]) <= 3), 2).forEach(i => steps.push({ t: 'write', ...w(i) }));
  S.slice(0, 2).forEach(s => steps.push({ t: 'order', sent: s, spool: S }));
  steps.push(...speakSteps(W, S));
  if (S.length >= 3) steps.push({ t: 'sent', sent: S[2], spool: S });
  if (d.dialog) steps.push({ t: 'dialog', dialog: d.dialog });
  return steps;
}
async function startLesson(id) {
  const d = await lessonData(id);
  sess = { mode: 'lesson', id, start: Date.now(), count: 0, graded: 0, firstOk: 0, words: d.words.map(x => ({ word: x, key: id + '|' + x.id })) };
  Q = buildLesson(id, d); nextStep();
}
async function startReview() {
  const keys = dueKeys().slice(0, 12); if (!keys.length) return;
  const items = [];
  for (const k of keys) {
    const [lid, wid] = k.split('|');
    try { const d = await lessonData(lid); const word = d.words.find(x => x.id === wid); if (word) items.push({ word, pool: d.words, key: k }); } catch { }
  }
  if (!items.length) return;
  sess = { mode: 'review', start: Date.now(), count: 0, graded: 0, firstOk: 0, words: items };
  Q = mix(items).map(it => {
    const kinds = ['choice', 'pick', 'write']; if (spellable(it.word[TO])) kinds.push('spell');
    if (nwords(it.word[TO]) > 3) kinds.splice(kinds.indexOf('write'), 1);
    return { t: pickR(kinds), ...it };
  });
  nextStep();
}
// Adaptive placement test: blocks of six items from data/course/test/<lang>.json. It starts at the
// declared level; five right moves up a level, fewer moves down, and it stops when the next block
// was already tested. The placed level is the one above the highest block passed.
let TB = {};
async function startTest() {
  try { TB[TO] ||= await getJSON('data/course/test/' + TO + '.json'); } catch { return courseHome(); }
  sess = { mode: 'test', start: Date.now(), count: 0, graded: 0, firstOk: 0, res: {}, words: [], lvl: Math.max(0, CO().level || 0) };
  testBlock();
}
const blank = t => esc(t).replace('___', '<span class="c-blank">____</span>');
function testItem(it, li) {
  const base = { t: 'x', lvl: li };
  if (it.k === 'meaning') return { ...base, kind: 'choose', cap: c('q_choice'), prompt: it.t, speak: true, opts: it.o.map(o => o[F] || o.en), sol: it.t + ' = ' + (it.o[0][F] || it.o[0].en), sayAfter: it.t };
  if (it.k === 'gap') { const full = it.t.replace('___', it.o[0]); return { ...base, kind: 'choose', cap: c('q_gap'), prompt: it.t, hint: it.h?.[F], opts: it.o, sol: full, sayAfter: full }; }
  if (it.k === 'order') return { ...base, kind: 'tiles', cap: c('q_order'), sub: it.h?.[F] || it.h?.en, target: it.t, extra: it.x || [] };
  if (it.k === 'read') return { ...base, kind: 'choose', cap: c('q_read'), text: it.t, sub: it.q[F] || it.q.en, opts: it.o.map(o => o[F] || o.en), sol: it.o[0][F] || it.o[0].en };
  return { ...base, kind: 'choose', cap: it.q ? (it.q[F] || it.q.en) : c('q_natural'), opts: it.o, sol: it.o[0], sayAfter: it.o[0] };
}
function testBlock() {
  const li = sess.lvl; sess.res[li] = { ok: 0, n: 0 };
  Q = mix(TB[TO][CODES[li]]).map(it => testItem(it, li)); nextStep();
}
function testNext() {
  // Called when a block ends: decide the next block or the result.
  const li = sess.lvl, r = sess.res[li], pass = r.n - r.ok < 2, nx = pass ? li + 1 : li - 1;
  if (nx >= 0 && nx < CODES.length && !sess.res[nx]) { sess.lvl = nx; testBlock(); return true; }
  return false;
}
function nextStep() { tok++; stopMic(); if (!Q.length) { if (sess.mode === 'test' && testNext()) return; return finish(); } cur = Q.shift(); answered = false; st = {}; renderStep(); }

const fbIdle = h => `<div class="c-fb" id="cfb"><span class="c-hint">${esc(h || '')}</span></div>`;
const fbNext = (label, h) => `<div class="c-fb" id="cfb"><span class="c-hint">${esc(h || '')}</span><button class="primary" data-c="next">${esc(label)}</button></div>`;
const fbCheck = () => `<div class="c-fb" id="cfb"><span class="c-hint"></span><button class="primary" id="ccheck" data-c="check" disabled>${esc(c('check'))}</button></div>`;
const setFb = h => { const f = document.getElementById('cfb'); if (f) f.outerHTML = h; };
const opt = (i, text) => `<button class="c-opt" data-c="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(text)}</span></button>`;

function renderStep() {
  L = F;
  if (!soundOn() && cur.t === 'write') cur = { ...cur, t: spellable(cur.word[TO]) ? 'spell' : 'choice' };
  if ((cur.t === 'speak' && !speakOn()) || (cur.t === 'hear' && (!soundOn() || !('speechSynthesis' in window)))) { sess.count++; return nextStep(); }
  const s = cur, wd = s.word, pct = sess.count / (sess.count + Q.length + 1) * 100;
  let body = '', fb = fbIdle(c('pick_one')), init = null;
  const cap = k => `<small>${esc(k)}</small>`;
  switch (s.t) {
    case 'present':
      body = `<div class="q c-present">${cap(c('new_w'))}<p>${esc(wd[TO])} ${spk(wd[TO])}</p><span class="hint">${esc(wd[F])}</span></div>`;
      fb = fbNext(c('next')); init = () => say(wd[TO]); break;
    case 'choice':
      st.opts = mix([wd, ...some(s.pool.filter(x => x !== wd), 3)]);
      body = `<div class="q">${cap(c('q_choice'))}<p>${esc(wd[TO])} ${spk(wd[TO])}</p></div><div class="list">${st.opts.map((o, i) => opt(i, o[F])).join('')}</div>`;
      init = () => say(wd[TO]); break;
    case 'pick':
      st.opts = mix([wd, ...some(s.pool.filter(x => x !== wd), 2)]);
      body = `<div class="q">${cap(c('q_pick', wd[F]))}<p>${esc(wd[F])}</p></div><div class="list">${st.opts.map((o, i) => opt(i, o[TO])).join('')}</div>`; break;
    case 'match':
      st.sel = { l: null, r: null }; st.done = 0; st.err = 0;
      body = `<div class="q">${cap(c('q_match'))}</div><div class="cols"><div>${mix(s.ws).map(x => `<button class="c-m" data-c="m" data-s="l" data-v="${esc(x.id)}">${esc(x[TO])}</button>`).join('')}</div><div>${mix(s.ws).map(x => `<button class="c-m" data-c="m" data-s="r" data-v="${esc(x.id)}">${esc(x[F])}</button>`).join('')}</div></div>`;
      fb = fbIdle(c('match_h')); break;
    case 'spell': case 'order': {
      const sp = s.t === 'spell';
      st.target = sp ? core(wd[TO], TO) : s.sent[TO];
      const toks = sp ? Array.from(st.target) : st.target.split(' ');
      const others = sp ? some(Array.from('aeinrstldo' + (CHARS[TO] || []).join('')).filter(x => !st.target.toLowerCase().includes(x)), 2)
        : some(s.spool.filter(x => x !== s.sent).flatMap(x => x[TO].split(' ')).filter(x => !toks.map(cnorm).includes(cnorm(x))), 2);
      st.tiles = mix([...toks, ...others]); st.built = [];
      body = `<div class="q">${cap(sp ? c('q_spell') : c('q_order'))}<p>${esc(sp ? wd[F] : s.sent[F])}</p></div><div class="c-slots" id="cslots"></div><div class="c-pool">${st.tiles.map((x, i) => `<button class="c-tl" data-c="tile" data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
      fb = fbCheck(); break; }
    case 'write':
      body = `<div class="q">${cap(c('q_write'))}<p>${spk(wd[TO], 'big')} <button class="back" data-c="say" data-txt="${esc(wd[TO])}">${esc(c('listen'))}</button></p><span class="hint" id="chint" hidden>${esc(wd[F])}</span></div>
        <p><button class="back" data-c="hint">${esc(c('show_tr'))}</button></p>
        <input type="text" id="cinp" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(c('type_here'))}" placeholder="${esc(c('type_here'))}">
        ${(CHARS[TO] || []).length ? `<div class="c-chars">${CHARS[TO].map(x => `<button data-c="char" data-v="${x}">${x}</button>`).join('')}</div>` : ''}`;
      fb = fbCheck(); init = () => { say(wd[TO]); const i = document.getElementById('cinp'); if (i) i.focus(); }; break;
    case 'sent':
      st.opts = mix(s.spool);
      body = `<div class="q">${cap(c('q_sent'))}<p>${esc(s.sent[F])}</p></div><div class="list">${st.opts.map((o, i) => opt(i, o[TO])).join('')}</div>`; break;
    case 'speak':
      body = `<div class="q c-present">${cap(c('q_speak'))}<p>${esc(s.text)} ${spk(s.text)}</p>${s.tr ? `<span class="hint">${esc(s.tr)}</span>` : ''}</div>
        <div class="c-micbox"><button type="button" class="c-mic" id="cmic" data-c="mic" aria-label="${esc(c('mic'))}">${MIC}</button>
        <p class="c-heard" id="cheard" aria-live="polite">${esc(SREC ? c('mic') : c('rec'))}</p>${SREC ? '' : '<div id="crec"></div>'}
        <small class="c-mnote">${esc(SREC ? c('speak_note') : c('rec_note'))}</small></div>
        <p class="c-nospeak"><button class="back" data-c="nospeak">${esc(c('skip_speak'))}</button></p>`;
      fb = fbNext(c('skip')); init = () => say(s.text); break;
    case 'hear':
      st.opts = mix([0, 1]); st.right = s.pick;
      body = `<div class="q">${cap(c('q_hear'))}<p>${spk(s.pair[s.pick], 'c-big')}</p></div><div class="list">${st.opts.map((o, i) => opt(i, s.pair[o])).join('')}</div>`;
      init = () => say(s.pair[s.pick]); break;
    case 'snote': {
      const n = s.note;
      body = `<div class="theory c-snd"><small>${esc(c('how'))}</small><h2>${esc(n.title)}${n.ipa ? ` <span class="c-ipa">${esc(n.ipa)}</span>` : ''}</h2>${n.lines.map(x => `<p>${esc(x)}</p>`).join('')}
        <div class="c-ex">${n.words.map(w => `<span>${esc(w)} ${spk(w)}</span>`).join('')}</div></div>`;
      fb = fbNext(c('gotit')); break; }
    case 'tip':
      body = `<div class="theory"><small>${esc(c('tip'))}</small><p>${esc(s.text)}</p></div>`; fb = fbNext(c('gotit')); break;
    case 'x': {
      const hint = s.hint ? `<span class="hint" id="chint" hidden>${esc(s.hint)}</span>` : '';
      const head = `<div class="q">${cap(s.cap)}${s.text ? `<p class="c-read">${esc(s.text)}</p>` : ''}${s.prompt ? `<p class="c-gapq">${blank(s.prompt)}${s.speak ? ' ' + spk(s.prompt) : ''}</p>` : ''}${s.sub ? `<p>${esc(s.sub)}</p>` : ''}${hint}</div>${s.hint ? `<p><button class="back" data-c="hint">${esc(c('show_tr'))}</button></p>` : ''}`;
      if (s.kind === 'choose') {
        st.opts = mix(s.opts.map((_, i) => i)); st.right = 0;
        body = `${head}<div class="list">${st.opts.map((o, i) => opt(i, s.opts[o])).join('')}</div>`;
        if (s.speak) init = () => say(s.prompt);
      } else if (s.kind === 'tiles') {
        st.target = s.target; const toks = s.target.split(' ');
        st.tiles = mix([...toks, ...(s.extra || []).filter(x => !toks.map(cnorm).includes(cnorm(x))).slice(0, 2)]); st.built = [];
        body = `${head}<div class="c-slots" id="cslots"></div><div class="c-pool">${st.tiles.map((x, i) => `<button class="c-tl" data-c="tile" data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
        fb = fbCheck();
      } else {
        body = `${head}<input type="text" id="cinp" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(c('type_here'))}" placeholder="${esc(c('type_here'))}">
          ${(CHARS[TO] || []).length ? `<div class="c-chars">${CHARS[TO].map(x => `<button data-c="char" data-v="${x}">${x}</button>`).join('')}</div>` : ''}`;
        fb = fbCheck(); init = () => { const i = document.getElementById('cinp'); if (i) i.focus(); };
      }
      break; }
    case 'dialog':
      st.di = 0;
      body = `<div class="q">${cap(c('dlg_t'))}<p>${esc(c('dlg_s'))}</p></div><div class="c-chat" id="cchat"></div><div class="list" id="copts"></div>`;
      fb = fbIdle(c('dlg_wait')); init = dlgNext; break;
  }
  paint(`<div class="toolbar"><button class="back" data-c="quit">× ${esc(c('back'))}</button><span class="c-tools">${sess.mode === 'test' ? `<span class="chip">${esc(c('test_t'))} · ${CODES[s.lvl]}</span>` : ''}${s.theory ? `<button class="chip" data-c="theory">${esc(c('theory'))}</button>` : ''}${muteBtn()}</span></div><div class="bar"><i data-pct="${pct}"></i></div><div class="c-body">${body}</div>${fb}`);
  if (init) init();
}

function grade(ok, sol, note) {
  answered = true; lastOk = ok; const s = cur;
  if (s.t !== 'match' && s.t !== 'dialog' && s.t !== 'speak' && !s.retry) { sess.graded++; if (ok) sess.firstOk++; }
  if (sess.mode === 'review' && !s.retry) srsUpdate(s.key, ok);
  if (sess.mode === 'test') { const r = sess.res[s.lvl] ||= { ok: 0, n: 0 }; r.n++; if (ok) r.ok++; if (r.n - r.ok >= 2) Q = []; }
  else if (!ok && s.t !== 'speak') Q.push({ ...s, retry: true });
  root.querySelectorAll('.c-body button:not([data-c="say"]),.c-body input').forEach(b => { b.disabled = true; });
  const tail = sess.mode === 'review' ? c('bad_r') : sess.mode === 'test' ? c('bad_t') : c('bad_l');
  setFb(ok ? `<div class="c-fb ok" id="cfb" role="status"><span class="c-msg"><strong>${esc(pickR(c('praise')))}</strong>${note ? `<small>${esc(note)}</small>` : ''}</span><button class="primary" data-c="cont">${esc(c('cont'))}</button></div>`
    : `<div class="c-fb no" id="cfb" role="status"><span class="c-msg"><strong>${esc(c('bad'))}</strong><span class="c-sol">${esc(sol)}</span><small>${esc(tail)}</small></span><button class="primary" data-c="cont">${esc(c('cont'))}</button></div>`);
  const b = document.querySelector('#cfb .primary'); if (b) b.focus({ preventScroll: true });
}
function srsUpdate(key, ok) {
  const r = CO().srs[key] || { lvl: 1, due: 0 };
  if (ok) { r.lvl = Math.min(6, r.lvl + 1); r.due = cnow() + INT[r.lvl] * DAY; } else { r.lvl = Math.max(1, r.lvl - 1); r.due = cnow(); }
  CO().srs[key] = r; csave();
}
function onOpt(i, b) {
  if (answered) return;
  const s = cur;
  if (s.t === 'dialog') return dlgPick(i, b);
  if ('right' in st) {
    const ok = st.opts[i] === st.right;
    root.querySelectorAll('.c-body [data-c="opt"]').forEach((x, j) => { if (st.opts[j] === st.right) x.classList.add('ok'); });
    if (!ok) b.classList.add('no', 'shake');
    if (s.sayAfter) say(s.sayAfter);
    return grade(ok, s.sol);
  }
  const right = s.t === 'sent' ? s.sent : s.word, ok = st.opts[i] === right;
  root.querySelectorAll('.c-body [data-c="opt"]').forEach((x, j) => { if (st.opts[j] === right) x.classList.add('ok'); });
  if (!ok) b.classList.add('no', 'shake');
  if (s.t === 'pick' || s.t === 'sent') say(right[TO]);
  grade(ok, s.t === 'sent' ? right[TO] : `${right[TO]} = ${right[F]}`);
}
function onMatch(b) {
  if (b.classList.contains('done')) return;
  const side = b.dataset.s;
  if (st.sel[side]) st.sel[side].classList.remove('sel');
  b.classList.add('sel'); st.sel[side] = b;
  if (side === 'l') say(b.textContent);
  const { l, r } = st.sel; if (!l || !r) return;
  if (l.dataset.v === r.dataset.v) {
    [l, r].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
    if (++st.done === cur.ws.length) grade(true, '', st.err ? c('n_errors', st.err) : c('no_errors'));
  } else {
    st.err++;
    [l, r].forEach(x => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 420); });
  }
  st.sel = { l: null, r: null };
}
function tiles() {
  document.getElementById('cslots').innerHTML = st.built.map((i, j) => `<button class="c-tl" data-c="untile" data-i="${j}">${esc(st.tiles[i])}</button>`).join('');
  root.querySelectorAll('[data-c="tile"]').forEach(b => { const u = st.built.includes(+b.dataset.i); b.classList.toggle('used', u); b.disabled = u; });
  const n = cur.t === 'spell' ? Array.from(st.target).length : 1;
  document.getElementById('ccheck').disabled = cur.t === 'spell' ? st.built.length !== n : !st.built.length;
}
function tileCheck() {
  const sp = cur.t === 'spell', ans = st.built.map(i => st.tiles[i]).join(sp ? '' : ' ');
  const ok = sp ? ans.toLowerCase() === st.target.toLowerCase() : cnorm(ans) === cnorm(st.target);
  document.getElementById('cslots').classList.add(ok ? 'ok' : 'no');
  grade(ok, sp ? cur.word[TO] : st.target); say(sp ? cur.word[TO] : st.target);
}
function writeCheck() {
  const inp = document.getElementById('cinp'), val = cnorm(inp.value), x = cur.t === 'x';
  const sol = x ? cur.sol : cur.word[TO], shown = x ? cur.answers[0] : cur.word[TO];
  const tg = x ? cur.answers.map(cnorm) : [cnorm(sol), cnorm(core(sol, TO))];
  const done = (ok, note) => { if (ok && x && cur.sayAfter) say(cur.sayAfter); grade(ok, sol, note); };
  if (tg.includes(val)) return done(true);
  if (tg.some(t => fold(t) === fold(val) || (t.length > 3 && lev(t, val) <= 1))) return done(true, c('almost', shown));
  done(false);
}
const bub = (who, line) => `<div class="c-bub ${who}"><span>${esc(line[TO])}<small>${esc(line[F])}</small></span>${who === 'b' ? spk(line[TO], 'xs') : ''}</div>`;
function dlgNext() {
  const box = document.getElementById('cchat'), ops = document.getElementById('copts'), my = tok, D = cur.dialog;
  if (!box) return;
  ops.innerHTML = '';
  if (st.di >= D.length) { answered = true; lastOk = true; return setFb(`<div class="c-fb ok" id="cfb"><span class="c-msg"><strong>${esc(c('dlg_ok'))}</strong></span><button class="primary" data-c="cont">${esc(c('cont'))}</button></div>`); }
  const l = D[st.di];
  if (l.b) { box.insertAdjacentHTML('beforeend', bub('b', l.b)); box.lastElementChild.scrollIntoView({ block: 'nearest' }); say(l.b[TO]); st.di++; setTimeout(() => { if (my === tok) dlgNext(); }, 900); return; }
  ops.innerHTML = l.y.map((o, i) => opt(i, o[TO])).join('');
  setFb(fbIdle(c('dlg_pick')));
}
function dlgPick(i, b) {
  const l = cur.dialog[st.di]; if (!l || !l.y) return;
  if (i === l.a) { document.getElementById('cchat').insertAdjacentHTML('beforeend', bub('y', l.y[l.a])); say(l.y[l.a][TO]); st.di++; dlgNext(); }
  else { b.classList.add('no', 'shake'); b.disabled = true; setFb(fbIdle(c('dlg_no'))); }
}

function finish() {
  const secs = Math.min(1800, Math.round((Date.now() - sess.start) / 1000)); addTime(secs);
  const co = CO(), acc = sess.graded ? Math.round(sess.firstOk / sess.graded * 100) : 100;
  if (sess.mode === 'test') {
    const res = sess.res, tested = Object.keys(res).map(Number).sort((x, y) => x - y);
    const passed = tested.filter(li => res[li].n - res[li].ok < 2);
    const placed = Math.min(5, passed.length ? Math.max(...passed) + 1 : 0);
    sess = null;
    co.level = placed; csave();
    return paint(`<h1>${esc(c('your_lvl', lvName(placed)))}</h1><p class="sub">${esc(c('L')[placed][1])}</p>${placed ? `<p class="sub">${esc(c('test_res_s'))}</p>` : ''}
      <h2 class="c-h2">${esc(c('tested'))}</h2>
      <ol class="c-path">${tested.map(li => { const ok = res[li].n - res[li].ok < 2; return `<li class="c-st ${ok ? 'is-done' : 'is-open'}"><button disabled><i class="c-dot">${ok ? '✓' : ''}</i><span><strong>${esc(lvName(li))}</strong><small>${esc(c('res_line', res[li].ok, res[li].n))} · ${esc(ok ? c('passed') : c('todo'))}</small></span></button></li>`; }).join('')}</ol>
      <p><button class="primary" data-c="home">${esc(c('to_course'))}</button></p>`);
  }
  if (sess.mode === 'practice') {
    const n = sess.graded, id = sess.cat; sess = null; csave();
    return paint(`<h1>${esc(c('pr_done'))}</h1><p class="sub">${esc(c('pr_done_s'))}</p>
      <div class="c-stats"><div><b>${acc}%</b>${esc(c('acc'))}</div><div><b>${secs < 60 ? secs + ' s' : Math.round(secs / 60) + ' min'}</b>${esc(c('time'))}</div><div><b>${n}</b>${esc(c('n_ex'))}</div></div>
      <div class="list"><button class="primary" data-c="prcat" data-v="${esc(id)}">${esc(c('again'))}</button><button class="card" data-c="practice"><strong>${esc(c('practice'))}</strong></button><button class="card" data-c="home"><strong>${esc(c('to_course'))}</strong></button></div>`);
  }
  let up = '';
  if (sess.mode === 'lesson') {
    co.done[sess.id] = true; sess.words.forEach(it => { if (!co.srs[it.key]) co.srs[it.key] = { lvl: 1, due: cnow() + DAY }; });
    const here = lessons().filter(l => l.li === (co.level || 0));
    if (here.length && here.every(l => co.done[l.id]) && (co.level || 0) < 5) { up = c('lvl_done', CODES[co.level || 0]); co.level = (co.level || 0) + 1; }
  }
  csave();
  const Lm = sess.mode === 'lesson';
  paint(`<h1>${esc(up || (Lm ? c('sum_l') : c('sum_r')))}</h1>${up ? `<p class="sub">${esc(c('your_lvl', lvName(co.level)))}</p>` : ''}<p class="sub">${esc(Lm ? c('sum_l_s') : c('sum_r_s'))}</p>
    <div class="c-stats"><div><b>${acc}%</b>${esc(c('acc'))}</div><div><b>${secs < 60 ? secs + ' s' : Math.round(secs / 60) + ' min'}</b>${esc(c('time'))}</div><div><b>${sess.words.length}</b>${esc(Lm ? c('new_n') : c('rev_n'))}</div></div>
    <ul class="c-words">${sess.words.map(it => wordRow(it.word, it.key)).join('')}</ul>
    <p><button class="primary" data-c="home">${esc(c('to_course'))}</button></p>`);
  sess = null;
}
function wordRow(w, key) {
  const r = CO().srs[key]; if (!r) return '';
  const dd = Math.ceil((r.due - cnow()) / DAY), when = r.due <= cnow() ? c('when_today') : dd <= 1 ? c('when_tom') : c('when_n', dd);
  return `<li><span><strong>${esc(w[TO])}</strong><small>${esc(w[F])}</small><small>${esc(when)}</small></span><span class="c-wr"><span class="chip">${esc(c('lvl_n', r.lvl))}</span>${spk(w[TO])}</span></li>`;
}

/* ---------- free practice: grammar categories, vocabulary and sentences, no SRS ---------- */

let PR = null;
const PG = {};
async function practiceHome() {
  closeModal(); L = F;
  try { PR ||= await getJSON('data/practice.json'); } catch { return courseHome(); }
  const li = CO().level || 0;
  const cats = PR.categories.filter(k => k.kind || (k.sources[TO] || []).length);
  paint(`<button class="back" data-c="home">← ${esc(c('back'))}</button><h1>${esc(c('practice'))}</h1><p class="sub">${esc(c('pr_s'))}</p>
    <div class="list">${cats.map(k => `<button class="card" data-c="prcat" data-v="${esc(k.id)}"><strong>${esc(k.title[L] || k.title.en)}</strong><small>${esc(k.desc[L] || k.desc.en)}${k.kind && k.kind !== 'pron' ? ' · ' + esc(c('words_lvl', CODES[li])) : ''}</small></button>`).join('')}</div>`);
}
const fillGap = ex => ex.sentence.replace('___', ex.answer[0]).replace(/\s*\([^)]*\)\s*$/, '').trim();
async function grammarItems(cat) {
  const out = [];
  for (const f of cat.sources[TO] || []) {
    const g = PG[f] ||= await getJSON('data/' + f);
    const th = g.theory?.[F] || g.theory?.en || [];
    g.exercises.forEach(ex => out.push({ ex, th, title: g.title?.[F] || g.title?.en || '', file: f, sibs: g.exercises }));
  }
  return out;
}
function grammarSteps(items) {
  // Each exercise is shown as one of four kinds; the kind is chosen for the learner, not by them.
  const N = 12, pool = items.length >= N ? some(items, N) : [...mix(items), ...mix(items)].slice(0, N);
  const fulls = items.map(it => fillGap(it.ex)), used = { gch: 0, gty: 0, gord: 0, gtr: 0 }, seen = new Map();
  return pool.map(it => {
    const ex = it.ex, full = fillGap(ex), tr = ex.tr?.[F] || ex.tr?.en || '';
    let opts = ex.options && ex.options.length > 1 ? [ex.answer[0], ...ex.options.filter(o => o !== ex.answer[0])] : null;
    if (!opts) { const oth = [...new Set(it.sibs.map(x => x.answer[0]).filter(a => a !== ex.answer[0]))]; if (oth.length >= 2) opts = [ex.answer[0], ...some(oth, 3)]; }
    const kinds = ['gty'];
    if (opts) kinds.push('gch');
    const wc = full.split(' ').length; if (wc >= 3 && wc <= 10) kinds.push('gord');
    if (tr && fulls.filter(f => f !== full).length >= 3) kinds.push('gtr');
    const prev = seen.get(ex); const ks = kinds.filter(k => k !== prev);
    const k = (ks.length ? ks : kinds).sort((a, b) => used[a] - used[b] || Math.random() - .5)[0];
    used[k]++; seen.set(ex, k);
    const base = { t: 'x', theory: { title: it.title, lines: it.th } };
    if (k === 'gch') return { ...base, kind: 'choose', cap: c('q_gap'), prompt: ex.sentence, hint: tr, opts: opts.slice(0, 4), sol: full, sayAfter: full };
    if (k === 'gty') return { ...base, kind: 'type', cap: c('q_type'), prompt: ex.sentence, hint: tr, answers: ex.answer, sol: full, sayAfter: full };
    if (k === 'gord') {
      const toks = full.split(' ').map(cnorm), extra = some([...new Set(fulls.filter(f => f !== full).flatMap(f => f.split(' ')))].filter(w => !toks.includes(cnorm(w)) && w === w.toLowerCase() && !/[.,!?¿¡]/.test(w)), 2);
      return { ...base, kind: 'tiles', cap: c('q_order'), sub: tr, target: full, extra };
    }
    return { ...base, kind: 'choose', cap: c('q_sent'), sub: tr, opts: [full, ...some([...new Set(fulls.filter(f => f !== full))], 3)], sol: full, sayAfter: full };
  });
}
let SPD = {};
// A pronunciation round: three sounds, each with its note, a listening pair and two things to say.
async function pronSteps() {
  SPD[TO] ||= await getJSON('data/speech/' + TO + '.json');
  const all = SPD[TO].sounds.filter(x => !x.only || x.only === F && x.how[F]);
  const steps = [];
  some(all, 3).forEach(x => {
    const note = { title: x.title[F] || x.title.en, ipa: x.ipa, lines: x.how[F] || x.how.en, words: x.words };
    const th = { title: note.title, lines: note.lines };
    steps.push({ t: 'snote', note, theory: th });
    if (x.pairs.length) { const pr = pickR(x.pairs); steps.push({ t: 'hear', pair: pr, pick: Math.random() < .5 ? 0 : 1, sol: '', theory: th }); }
    some(x.words, 1).forEach(w => steps.push({ t: 'speak', text: w, theory: th }));
    steps.push({ t: 'speak', text: x.sentence.t, tr: x.sentence.tr[F], theory: th });
  });
  steps.forEach(st => { if (st.t === 'hear') st.sol = st.pair[st.pick]; });
  return steps;
}
async function levelContent() {
  // Words and sentences from every topic up to the learner's level.
  const li = CO().level || 0, W = [], S = [];
  await Promise.all(CI.topics.map(async m => {
    try { const f = await loadTopic(m.id); CODES.slice(0, li + 1).forEach(code => { const d = f.levels[code]; if (d) { W.push(...d.words); S.push(...d.sentences); } }); } catch { }
  }));
  return { W, S };
}
async function startPractice(id) {
  try { PR ||= await getJSON('data/practice.json'); } catch { return courseHome(); }
  const cat = PR.categories.find(k => k.id === id); if (!cat) return practiceHome();
  let steps = [];
  if (cat.kind === 'pron') steps = await pronSteps();
  else if (cat.kind === 'vocab') {
    const { W } = await levelContent(), ws = some(W, 10), off = Math.floor(Math.random() * 4);
    steps = ws.map((word, i) => {
      const kinds = ['choice', 'pick']; if (spellable(word[TO])) kinds.push('spell'); if (nwords(word[TO]) <= 3) kinds.push('write');
      return { t: kinds[(i + off) % kinds.length], word, pool: W };
    });
    steps.splice(5, 0, { t: 'match', ws: some(W.filter(w => !ws.includes(w)), 5) });
  } else if (cat.kind === 'phrases') {
    const { S } = await levelContent(), ss = some(S.filter(x => nwords(x[TO]) <= 10), 10);
    steps = ss.map((sent, i) => i % 2 ? { t: 'sent', sent, spool: [sent, ...some(S.filter(x => x !== sent), 3)] } : { t: 'order', sent, spool: S });
  } else steps = grammarSteps(await grammarItems(cat));
  sess = { mode: 'practice', cat: id, start: Date.now(), count: 0, graded: 0, firstOk: 0, words: [] };
  Q = steps; nextStep();
}

/* ---------- settings ---------- */

function openSettings(confirmReset) {
  L = F;
  const co = CO(), opts = CI.topics.filter(m => m.group !== 'core');
  modal(`<h2>${esc(c('settings'))}</h2>
    <p class="c-lab">${esc(c('s_goal'))}</p><div class="c-row">${GOALS.map(g => `<button class="${C.ob.goal === g ? 'sel' : ''}" data-c="setgoal" data-v="${g}">${g} min</button>`).join('')}</div>
    <p class="c-lab">${esc(c('sound'))}</p><div class="c-row"><button class="${soundOn() ? 'sel' : ''}" data-c="setsound" data-v="1" aria-pressed="${soundOn()}">${esc(c('on'))}</button><button class="${soundOn() ? '' : 'sel'}" data-c="setsound" data-v="0" aria-pressed="${!soundOn()}">${esc(c('off'))}</button></div>
    <p class="c-lab">${esc(c('s_speak'))}</p><div class="c-row"><button class="${C.speak !== false ? 'sel' : ''}" data-c="setspeak" data-v="1" aria-pressed="${C.speak !== false}">${esc(c('on'))}</button><button class="${C.speak !== false ? '' : 'sel'}" data-c="setspeak" data-v="0" aria-pressed="${C.speak === false}">${esc(c('off'))}</button></div>
    <p class="c-lab">${esc(c('s_level'))}</p><div class="c-row">${CODES.map((x, i) => `<button class="${(co.level || 0) === i ? 'sel' : ''}" data-c="setlevel" data-v="${i}">${x}</button>`).join('')}</div>
    <p class="c-lab">${esc(c('s_pair'))}</p><div class="c-row">${INDEX.pairs.map(p => `<button class="${p.id === C.pair ? 'sel' : ''}" data-c="setpair" data-v="${esc(p.id)}">${esc(p.label)}</button>`).join('')}</div>
    <p class="c-lab">${esc(c('s_topics'))}</p><div class="c-grid">${opts.map(m => `<button class="c-tog${co.chosen.includes(m.id) ? ' sel' : ''}${naAt(m, co.level || 0) ? ' c-na' : ''}" data-c="settog" data-v="${m.id}" aria-pressed="${co.chosen.includes(m.id)}">${esc(m.title[L])}<small>${esc(availAt(m, co.level || 0))}</small></button>`).join('')}</div>
    ${C.offset ? `<p class="c-note">${esc(c('ahead', C.offset))} <button class="back" data-c="realclock">${esc(c('real'))}</button></p>` : ''}
    <div class="list c-gap"><button data-c="test">${esc(c('s_test'))}</button>
    ${confirmReset ? `<p>${esc(c('s_reset_q'))}</p><div class="c-row"><button data-c="settings">${esc(c('cancel'))}</button><button class="primary" data-c="reset2">${esc(c('yes'))}</button></div>` : `<button class="back" data-c="reset1">${esc(c('s_reset'))}</button>`}</div>
    <p><button class="primary" data-c="close">${esc(c('close'))}</button></p>`);
}

/* ---------- events ---------- */

document.addEventListener('click', e => {
  const b = e.target.closest('[data-c]'); if (!b || b.disabled) return;
  const a = b.dataset.c, v = b.dataset.v;
  if (a === 'ovbg') { if (e.target === b) { closeModal(); if (!sess) courseHome(); } return; }
  if (b.tagName !== 'BUTTON') return;
  switch (a) {
    case 'say': return say(b.dataset.txt);
    case 'obpair': setPair(v); ob.step = 1; return onboarding();
    case 'obset': ob.d[b.dataset.k] = b.dataset.k === 'why' ? v : +v; ob.step++; return onboarding();
    case 'obback': ob.step = Math.max(0, ob.step - 1); return onboarding();
    case 'obtog': { const ch = ob.d.chosen, i = ch.indexOf(v); if (i < 0) ch.push(v); else ch.splice(i, 1); const sy = window.scrollY; onboarding(); window.scrollTo(0, sy); return; }
    case 'obnext': ob.step = 5; return onboarding();
    case 'obdone': {
      C.ob = { why: ob.d.why, goal: ob.d.goal };
      CO().chosen = ob.d.chosen.slice(); CO().level = Math.max(0, ob.d.level); csave();
      const th = b.dataset.then, nx = nextLesson(); return th === 'test' ? startTest() : th === 'lesson' && nx ? startLesson(nx.id) : courseHome();
    }
    case 'lesson': return startLesson(v);
    case 'review': return startReview();
    case 'test': closeModal(); return startTest();
    case 'home': return courseHome();
    case 'practice': return practiceHome();
    case 'prcat': return startPractice(v);
    case 'mic': return micGo();
    case 'playme': { if (st.url) safe(() => { const a = new Audio(st.url); a.play().catch(() => { }); }); return; }
    case 'selfok': if (!answered && cur && cur.t === 'speak') return grade(true, cur.text); return;
    case 'nospeak': stopMic(); sess.noSpeak = true; Q = Q.filter(x => x.t !== 'speak'); sess.count++; return nextStep();
    case 'setspeak': C.speak = v === '1'; csave(); return openSettings();
    case 'music': return bonus(PAIR);
    case 'theory': { const th = cur && cur.theory; if (!th) return; return modal(`<h2>${esc(th.title)}</h2>${th.lines.map(x => `<p>${esc(x)}</p>`).join('')}<p><button class="primary" data-c="closeonly">${esc(c('gotit'))}</button></p>`); }
    case 'addtopic': CO().chosen.push(v); csave(); return courseHome();
    case 'sim': C.offset++; csave(); return courseHome();
    case 'opt': return onOpt(+b.dataset.i, b);
    case 'm': return onMatch(b);
    case 'tile': if (answered || st.built.includes(+b.dataset.i)) return; st.built.push(+b.dataset.i); return tiles();
    case 'untile': if (answered) return; st.built.splice(+b.dataset.i, 1); return tiles();
    case 'check': return cur.t === 'write' || cur.kind === 'type' ? writeCheck() : tileCheck();
    case 'hint': { const h = document.getElementById('chint'); if (h) h.hidden = false; b.remove(); return; }
    case 'char': { const inp = document.getElementById('cinp'); const s0 = inp.selectionStart ?? inp.value.length, s1 = inp.selectionEnd ?? s0; inp.value = inp.value.slice(0, s0) + v + inp.value.slice(s1); inp.focus(); inp.setSelectionRange(s0 + 1, s0 + 1); document.getElementById('ccheck').disabled = false; return; }
    case 'next': sess.count++; return nextStep();
    case 'cont': if (lastOk || sess.mode === 'test') sess.count++; return nextStep();
    case 'quit': return modal(`<h2>${esc(c('quit_t'))}</h2><p>${esc(c({ lesson: 'quit_l', test: 'quit_x', practice: 'quit_p' }[sess.mode] || 'quit_r'))}</p><div class="c-row"><button data-c="quit2">${esc(c('quit_y'))}</button><button class="primary" data-c="closeonly">${esc(c('keep'))}</button></div>`);
    case 'quit2': stopMic(); addTime(Math.min(1800, Math.round((Date.now() - sess.start) / 1000))); csave(); sess = null; tok++; safe(() => speechSynthesis.cancel()); return courseHome();
    case 'closeonly': return closeModal();
    case 'settings': return openSettings();
    case 'setgoal': C.ob.goal = +v; csave(); return openSettings();
    case 'setsound': C.sound = v === '1'; csave(); if (!soundOn()) safe(() => speechSynthesis.cancel()); document.body.classList.toggle('c-muted', !soundOn()); return openSettings();
    case 'mute': {
      C.sound = !soundOn(); csave();
      if (!soundOn()) safe(() => speechSynthesis.cancel());
      document.body.classList.toggle('c-muted', !soundOn());
      if (!soundOn() && cur && (cur.t === 'write' || cur.t === 'hear') && !answered) return renderStep();
      b.outerHTML = muteBtn(); return;
    }
    case 'setlevel': CO().level = +v; csave(); return openSettings();
    case 'setpair': setPair(v); if (!CO().chosen.length) CO().chosen = (CI.presets[C.ob.why] || []).slice(); csave(); return courseHome().then(() => openSettings());
    case 'settog': { const ch = CO().chosen, i = ch.indexOf(v); if (i < 0) ch.push(v); else ch.splice(i, 1); csave(); return openSettings(); }
    case 'realclock': C.offset = 0; csave(); return courseHome();
    case 'reset1': return openSettings(true);
    case 'reset2': C = cblank(); csave(); closeModal(); ob = { step: 0, d: {} }; return onboarding();
    case 'close': return courseHome();
  }
});
document.addEventListener('input', e => { if (e.target.id === 'cinp') { const k = document.getElementById('ccheck'); if (k) k.disabled = !e.target.value.trim(); } });
document.addEventListener('keydown', e => {
  if (document.querySelector('.c-ov')) { if (e.key === 'Escape') { closeModal(); if (!sess) courseHome(); } return; }
  if (!sess || !document.getElementById('cfb')) return;
  if (e.key === 'Enter') {
    if (e.target.closest && e.target.closest('#cfb')) return;
    const b = document.querySelector('#cfb .primary:not(:disabled)'); if (b) { e.preventDefault(); b.click(); } return;
  }
  if (e.target.tagName === 'INPUT') return;
  if (/^[1-9]$/.test(e.key) && !answered) { const b = document.querySelector(`.c-body [data-c="opt"][data-i="${+e.key - 1}"]:not(:disabled)`); if (b) b.click(); }
});

/* ---------- start ---------- */

async function courseStart() {
  try {
    INDEX ||= await getJSON('data/index.json');
    CI ||= await getJSON('data/course/index.json');
  } catch { return fail(); }
  if (C.pair && C.ob && INDEX.pairs.some(p => p.id === C.pair)) { setPair(C.pair); return courseHome(); }
  ob = { step: 0, d: {} }; onboarding();
}
