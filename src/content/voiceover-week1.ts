import type { Lesson } from '../lib/types';

/**
 * Voiceover: Make Your Voice Work — Week 1 (fully seeded).
 * 30-minute sessions on the 3+2+2 rhythm: 3 lectures, 2 practice days,
 * 1 game day, 1 recap. Every lesson carries references to open materials.
 */
export const voiceoverWeek1: Lesson[] = [
  {
    id: 'vo-d01',
    month: 1,
    week: 1,
    day: 1,
    dayIndex: 1,
    type: 'video',
    video: {
      youtubeId: 'Lsp6-5TUr98',
      title: 'How to Get Started in Voice Over for Beginners: Complete Guide',
      by: 'Working voiceover pro · livestream guide',
      note: 'A complete, no-fluff map of how people actually enter the voiceover industry today.',
    },
    title: 'What Voiceover Actually Is',
    duration: '30 min',
    summary:
      'Before the first read: the honest map of the industry — where the work lives, what a voice actor’s day looks like, and the one skill every genre shares.',
    concepts: ['Industry map', 'The acting core', 'The VO day'],
    reflection:
      'Which corner of the voiceover world pulls you first — ads, characters, or narration? Write one line about why. Your answer will shape which practice days you love.',
    tryOn:
      'Record yourself on your phone reading this line once: “Good morning — and welcome back.” Play it back once. Do not judge it — just meet your recorded voice. That first listen is the bravest thirty seconds of the course.',
    cards: [
      {
        kind: 'hook',
        body: 'Steve Blum, voice of a hundred famous characters, was asked what people misunderstand about his job. His answer: “Most of our time is actually spent driving, auditioning and reading descriptions of characters.” Welcome to the real thing.',
      },
      {
        kind: 'text',
        title: 'The map: where the work lives',
        body: 'Commercials (the biggest entry market — radio, TV, online), promo and trailers (high energy, tight timing), corporate and e-learning (steady narration work), audiobooks (long-form acting), animation and games (characters and role play), dubbing and localisation (precise, growing), and the quiet steady work: phone systems, explainers, medical narration. Different genres, one instrument.',
      },
      {
        kind: 'definition',
        title: 'The acting core',
        body: 'Voiceover is acting that happens to be invisible. The commercial is a conversation with one person. The character is a person with a want. The book is a story told to one listener. Funny voices are garnish; acting is the meal — which is why this course practices more than it lectures.',
      },
      {
        kind: 'story',
        title: 'The two demos',
        body: 'A beginner once played an industry pro two demos: one with a deep “voice of God” announcer read, one with his ordinary voice telling a friend about a product. The pro skipped past the announcer instantly. “Where is the guy from the second one?” he asked. “That one books.”',
      },
      {
        kind: 'text',
        title: 'What a real day looks like',
        body: 'Auditions most mornings — volume with taste. Marketing and follow-ups. Sessions at whatever hour the client lives in. Admin, invoices, water, warm-ups. And practice — always practice. Rejection is not the exception; it is the weather. This course dresses you for it.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Choose your phone-recording spot now — any quiet corner. The try-on is one sentence and one listen. The only goal is to begin without judging.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Dee Bradley Baker’s free classic for aspiring voice actors: iwanttobeavoiceactor.com',
          'Andy Field’s honest modern map: andyfieldvoiceover.com/how-to-become-a-voice-actor/',
          'Sample scripts with real style specs (practice gold): voices.com/blog',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What is the one skill every voiceover genre shares?',
        options: [
          'Acting — being a person with a want, not making funny voices',
          'Having a deep or unusual voice',
          'Owning expensive equipment',
          'Speaking quickly',
        ],
        answer: 0,
        explanation: 'Ads, characters, and books are all acting problems wearing different hats.',
        concept: 'The acting core',
      },
      {
        kind: 'truefalse',
        question: 'Most of a working voice actor’s time is spent recording in the booth.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Steve Blum’s honest map: driving, auditioning, reading specs — the booth is the tip.',
        concept: 'The VO day',
      },
      {
        kind: 'scenario',
        question: 'You have recorded your first sentence and it sounds strange to you. What is true?',
        options: [
          'Everyone hears their recorded voice as strange at first — the win is listening without judging',
          'Your voice is unsuitable for voiceover',
          'You should train your voice to sound different first',
          'Professional voice actors always loved their recorded voice',
        ],
        answer: 0,
        explanation: 'Meeting your recorded voice is a skill — today was day one of it.',
        concept: 'Industry map',
      },
    ],
    share: {
      hook: 'Voiceover is acting that happens to be invisible.',
      question: 'Which corner of the voiceover world pulls you first — and why?',
      posts: {
        reflective:
          'Day 1 of Uneek Academy’s voiceover course: the honest industry map. Steve Blum — voice of a hundred characters — says the job is mostly “driving, auditioning and reading character descriptions.” The booth is the tip. And the core of every genre is the same: acting. My try-on: one sentence recorded on my phone, listened back once without judging. Which corner pulls you — ads, characters, or narration? Today’s territory, mapped: Before the first read: the honest map of the industry. The day’s vocabulary, now mine to use: Industry map, The acting core, The VO day.',
        direct:
          'Starting the voiceover course at Uneek Academy. Day 1: ads, animation, games, audiobooks, e-learning, dubbing — where the work actually lives. The myth that you need a “radio voice” dies early: the demo that books is the natural voice in conversation. Recorded my first sentence today. It sounded weird. That is normal. Today’s task, if you are following along: Record yourself on your phone reading this line once: “Good morning — and welcome back.” Play it back once. The short version: Voiceover is acting that happens to be invisible. Which corner of the voiceover world pulls you first — and why?',
        story:
          'A beginner played an industry pro two demos: a booming announcer read, and his ordinary voice telling a friend about a product. The pro skipped the announcer instantly: “Where is the guy from the second one? That one books.” Day 1 of Uneek Academy’s voiceover course. The voice you are looking for is not a new one. It is yours, working. The ground covered today: Before the first read: the honest map of the industry. If you remember one line: Voiceover is acting that happens to be invisible. Which corner of the voiceover world pulls you first — and why?',
      },
    },
  },
  {
    id: 'vo-d02',
    month: 1,
    week: 1,
    day: 2,
    dayIndex: 2,
    type: 'video',
    video: {
      youtubeId: 'Tc-_hoG4nec',
      title: 'Vocal warm-ups: breathing (with bodywork)',
      by: 'National Theatre, London',
      note: 'The National Theatre’s voice department shares its breathing and bodywork warm-up — institution-grade training, free.',
    },
    title: 'Breath: The Fuel Under Every Read',
    duration: '30 min',
    summary:
      'Every long sentence, every gentle one, every big announcement rides on one thing. Today: breathing on support — the professional kind.',
    concepts: ['Breath support', 'Breathing on support', 'Breath marks'],
    reflection:
      'Where did you feel the breath today — chest or ribs? The ribs widening is the signal to watch all week.',
    tryOn:
      'Run the support drill once: breathe out on a long “shhhh” until you feel the diaphragm lift and tension begin — then practise stopping just before the tension. That stopping point is your support. Then read one sentence placing breath marks ( ˅ ) before the phrases.',
    cards: [
      {
        kind: 'hook',
        body: 'The voice is a wind instrument. You can own the finest reed in the world — without air in the right place, it makes no music.',
      },
      {
        kind: 'text',
        title: 'What breath support actually is',
        body: 'Support is not “breathe deeply and shout”. It is keeping steady pressure under the voice so tone can be effortless and sentences can land whole. Exhale fully on “shhhh” and you will feel the sequence: the lungs empty, the diaphragm lifts, and then — right before the squeeze — there is a quiet natural position. That is where speech lives.',
      },
      {
        kind: 'definition',
        title: 'Breathing on support',
        body: 'The practice of speaking from that pre-tension position: ribs gently wide, belly free, no pushing. Supported speech is easier to sustain, easier to modulate, and — critically for a microphone — free of the squeeze that makes listeners subtly tense.',
      },
      {
        kind: 'example',
        title: 'Breath marks: punctuation for air',
        body: 'Take a script and mark every phrase break with a small “˅”. Read only where the marks allow. You will discover most scripts give you more air than you thought — and that shortening breaths at commas (not random places) makes the read sound organised. Professionals pre-breathe; amateurs chase air.',
      },
      {
        kind: 'story',
        title: 'The engineer’s note',
        body: 'A voice actor’s first studio session: she kept running out of air in the second half of long sentences and blaming her lungs. The engineer paused and said: “You are breathing at full stops. Breathe at commas.” Two marks later, every sentence landed whole. The lungs were never the problem.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Do the support drill and one marked sentence now. Do it standing once and sitting once — notice how the ribs move in both.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'National Theatre warm-up series (this video + resonance, opening, articulation): youtube.com — search “National Theatre vocal warm-ups”',
          'Dee Bradley Baker on breath and control: iwanttobeavoiceactor.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What is breath support in voice work?',
        options: [
          'Steady pressure under the voice from a relaxed pre-tension position',
          'Taking the biggest breath possible before speaking',
          'Pushing hard from the throat to stay loud',
          'Speaking faster to finish before the air runs out',
        ],
        answer: 0,
        explanation: 'Support is steady and quiet — pushing is its enemy.',
        concept: 'Breath support',
      },
      {
        kind: 'truefalse',
        question: 'You should breathe at the nearest available gap in a sentence.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Breathe at punctuation — commas before full stops — so phrases land whole.',
        concept: 'Breath marks',
      },
      {
        kind: 'scenario',
        question: 'You keep running out of air halfway through long sentences. First fix?',
        options: [
          'Mark breaths at phrase breaks before reading — pre-planned air beats chased air',
          'Bigger lungs — more lung capacity exercises',
          'Speak the second half quieter',
          'Rewrite the script shorter',
        ],
        answer: 0,
        explanation: 'The engineer’s note: breathe at commas. Planning is most of breath control.',
        concept: 'Breathing on support',
      },
    ],
    share: {
      hook: 'The voice is a wind instrument. Put the air in the right place first.',
      question: 'Chest or ribs — where did your breath sit today?',
      posts: {
        reflective:
          'Day 2 of Uneek Academy’s voiceover course: breath support, National Theatre style. The drill — exhale on “shhhh” until the diaphragm lifts, then stop before the tension — found the exact spot speech should live. And breath marks: I read one sentence with planned air and it landed whole for the first time. “Breathe at commas.” What a line. Today’s territory, mapped: Every long sentence, every gentle one, every big announcement rides on one thing. Names matter: Breath support, Breathing on support, Breath marks are working words now, not just definitions. Chest or ribs — where did your breath sit today?',
        direct:
          'Why do voice actors sound effortless while long sentences land whole? Day 2 of Uneek Academy’s voiceover course: support — steady air from a relaxed position — plus breath marks at phrase breaks. The lungs are rarely the problem; the planning is. Try the shhhh drill and mark one sentence today. What today covered, in one line: Every long sentence, every gentle one, every big announcement rides on one thing. Do this today: Run the support drill once: breathe out on a long “shhhh” until you feel the diaphragm. Chest or ribs — where did your breath sit today?',
        story:
          'A voice actor ran out of air in every long sentence and blamed her lungs. The engineer paused the session: “You are breathing at full stops. Breathe at commas.” Day 2 of Uneek Academy’s voiceover course — two marks later, every sentence landed whole. The voice is a wind instrument. Put the air in the right place first. The ground covered today: Every long sentence, every gentle one, every big announcement rides on one thing. Names matter: Breath support, Breathing on support, Breath marks are working words now, not just definitions. Chest or ribs — where did your breath sit today?',
      },
    },
  },
  {
    id: 'vo-d03',
    month: 1,
    week: 1,
    day: 3,
    dayIndex: 3,
    type: 'video',
    video: {
      youtubeId: 'jYXPwY-jTv0',
      title: 'Gentle warm up for vocal health (5 minute reset)',
      by: 'Vocal health practice',
      note: 'A guided five-minute daily vocal care routine — exactly the length of a professional pre-session warm-up.',
    },
    title: 'Warm Up — and Do No Harm',
    duration: '30 min',
    summary:
      'The five minutes that start every session — and the honest evidence about what warm-ups can and cannot do for a working voice.',
    concepts: ['Vocal warm-up', 'Vocal hygiene', 'Fatigue signals'],
    reflection:
      'Rate your voice before and after the warm-up today (1–10: ease, clarity, energy). A week of these ratings teaches you your own instrument better than any book.',
    tryOn:
      'Run today’s five-minute warm-up before any other voice work: easy breathing, gentle hums, lip trills, two tongue twisters, one sentence of script at full attention. Then notice the difference in your first read.',
    cards: [
      {
        kind: 'hook',
        body: 'Every voice teacher prescribes warm-ups. The researchers tested them. What they found is more useful — and more honest — than the myth.',
      },
      {
        kind: 'text',
        title: 'What the evidence says',
        body: 'Milbrath and Solomon (2003) studied whether warm-ups alleviate vocal fatigue. The useful conclusions: warm-ups prepare — they ease onset of sound, focus production, and prime attention — but they are not armour. They do not refresh a tired voice and never license overuse. Hydration, pacing, and rest do the heavy protective work.',
      },
      {
        kind: 'definition',
        title: 'Vocal hygiene',
        body: 'The unglamorous professional habits: water before and during sessions, no whispering when hoarse (it is harsher than gentle speech), no shouting over noise, breaks every hour of heavy use, sleep as a vocal tool, and — the hardest one — stopping when the voice says stop.',
      },
      {
        kind: 'list',
        title: 'The five-minute protocol',
        items: [
          '60 seconds easy breathing — ribs widen, nothing forced.',
          'Gentle hums up and down — a small siren, never loud.',
          'Lip trills through a phrase or two — the great equaliser.',
          'Two tongue twisters at conversational volume.',
          'One sentence of your first script — full attention, no performance.',
        ],
      },
      {
        kind: 'text',
        title: 'Fatigue is information',
        body: 'Hoarseness at the end of a long day is normal; hoarseness that will not lift is a message. A working voice has an annual budget of effort — spend it on sessions, not on arguing with the microphone. If pain or persistent change appears: stop, and see a laryngologist or speech-language pathologist. That is professionalism, not weakness.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the protocol now and start a seven-day ease-rating note (just “before/after, 1–10”). Patterns will appear by Thursday.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Milbrath & Solomon (2003), warm-ups and vocal fatigue: doi.org/10.1044/1092-4388(2003/035)',
          'National Theatre full warm-up series (free): youtube.com — “National Theatre vocal warm-ups”',
          'Jenevora Williams on protecting your voice: youtube.com watch?v=b9crZMJCtuQ',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'According to the research, warm-ups mainly…',
        options: [
          'Prepare the voice and attention — but do not make a tired voice fresh',
          'Rebuild damaged vocal cords',
          'Give you two extra hours of vocal stamina',
          'Are mostly placebo',
        ],
        answer: 0,
        explanation: 'Preparation, not armour — hydration, pacing and rest protect.',
        concept: 'Vocal warm-up',
      },
      {
        kind: 'truefalse',
        question: 'Whispering is a gentle way to rest a hoarse voice.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Whispering is harsher than easy gentle speech — rest with quiet, not whispering.',
        concept: 'Vocal hygiene',
      },
      {
        kind: 'scenario',
        question: 'Your voice is hoarse in a way that has not lifted for several days. What is professional?',
        options: [
          'Stop heavy voice use and see a laryngologist or speech-language pathologist',
          'Warm up longer and push through',
          'Record anyway but edit carefully',
          'Drink honey and continue at full volume',
        ],
        answer: 0,
        explanation: 'Persistent change is a message — the annual budget of effort is real.',
        concept: 'Fatigue signals',
      },
    ],
    share: {
      hook: 'Warm-ups are preparation, not armour. Water, pacing and rest do the protecting.',
      question: 'What did your before-and-after ease rating show today?',
      posts: {
        reflective:
          'Day 3 of Uneek Academy’s voiceover course: the honest evidence on warm-ups (Milbrath & Solomon 2003) — they prepare you, they do not armour you. The five-minute protocol: breathe, hum, lip trill, twisters, one attentive sentence. My before/after rating jumped from 5 to 8. And the hard lesson: whispering is not rest. Hydration, pacing, and stopping are. Today’s territory, mapped: The five minutes that start every session — and the honest evidence about what warm-ups can and cannot do for a working voice. If you remember one line: Warm-ups are preparation, not armour. What did your before-and-after ease rating show today?',
        direct:
          'Warm up in five minutes, work like a professional. Day 3 of Uneek Academy’s voiceover course — the National Theatre protocol plus the science: warm-ups ease the voice and prime attention; fatigue is beaten by habits, not humming. Hoarseness that will not lift means stop and see a specialist. Started my seven-day rating note today. The ground covered today: The five minutes that start every session — and the honest evidence about what warm-ups can and cannot do for a working voice. If you remember one line: Warm-ups are preparation, not armour. What did your before-and-after ease rating show today?',
        story:
          'The myth: warm-ups make you invincible. The truth from the research: they prepare, they do not protect. Protection is water, pacing, and the courage to stop. Day 3 of Uneek Academy’s voiceover course. My five minutes are now the threshold between my day and the booth — and the first read after it lands differently every time. Today’s territory, mapped: The five minutes that start every session — and the honest evidence about what warm-ups can and cannot do for a working voice. If you remember one line: Warm-ups are preparation, not armour. What did your before-and-after ease rating show today?',
      },
    },
  },
  {
    id: 'vo-d04',
    month: 1,
    week: 1,
    day: 4,
    dayIndex: 4,
    type: 'interactive',
    title: 'Practice: Diction Bootcamp',
    duration: '30 min',
    summary:
      'Clarity is not stiffness. Today’s booth session: articulation that stays conversational, and resonance that stays you.',
    concepts: ['Articulation', 'Resonance placement', 'Clarity without stiffness'],
    exercise:
      'Record the twister ladder below at conversational volume — three speeds. Keep the best single take. Then read the five “precision lines” and listen for the final consonants. Jot which sounds lose clarity on playback.',
    tryOn:
      'The final-consonant rule for today: land every “t”, “d”, “k”, and “g” at the end of words. Overdo it once on purpose, then dial it back to conversation level. Clarity is a dial, not a switch.',
    cards: [
      {
        kind: 'hook',
        body: 'The words “articulation” and “stiffness” are not synonyms — but most beginners meet them as a package deal. Today we separate them.',
      },
      {
        kind: 'text',
        title: 'Articulation: the last consonant rule',
        body: 'Listeners forgive soft beginnings; they lose words at soft endings. The working rule: final consonants land — t, d, k, g, s especially. Everything else can stay as soft and conversational as you like. This one habit fixes most intelligibility problems without adding an ounce of stiffness.',
      },
      {
        kind: 'list',
        title: 'The twister ladder (record all three speeds)',
        items: [
          'Red lorry, yellow lorry — slow, medium, fast.',
          'She sells sea-shells by the sea-shore.',
          'Unique New York, you know you need unique New York.',
          'The big black bug bit the big black bear.',
          'Peter Piper picked a peck of pickled peppers.',
        ],
      },
      {
        kind: 'definition',
        title: 'Resonance placement',
        body: 'Where the voice feels like it vibrates — chest (warm, low), mask/cheekbones (bright, present), head (light, high). Placement is seasoning: a commercial read might sit in the mask, a bedtime story in the chest. The instrument stays the same; the room inside it changes.',
      },
      {
        kind: 'example',
        title: 'Precision lines (read and review endings)',
        items: [
          '“Your account has been updated.” (land the “-ed”s)',
          '“That is the best part.” (the final “t” decides it)',
          '“We will be there in five minutes.” (clipped endings, soft middle)',
          '“Nothing beats the real thing.” (final consonants carry the claim)',
          '“It is what it is.” (soft, quick, perfectly clear)',
        ],
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set the timer to 30 minutes: warm-up, ladder at three speeds, precision lines twice, review endings. Keep one take you are proud of — the first artefact of your own judgement.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'National Theatre — articulation warm-up (free): youtube.com watch?v=uRdFtrv2yGA',
          'National Theatre — resonance (free): youtube.com watch?v=rBoOyCLlCcU',
          'Tongue twister collections with practice notes: search “voiceover tongue twister drills” — or reuse the LibriVox recording guide’s exercises: librivox.org/about-recording/',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Where do most intelligibility problems actually live?',
        options: [
          'In soft final consonants at the ends of words',
          'In soft beginnings of words',
          'In speaking too slowly',
          'In the listener’s hearing',
        ],
        answer: 0,
        explanation: 'Land the endings — everything else can stay conversational.',
        concept: 'Articulation',
      },
      {
        kind: 'truefalse',
        question: 'Resonance placement means changing your whole voice to sound “professional”.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'It is seasoning — same instrument, different room inside it.',
        concept: 'Resonance placement',
      },
      {
        kind: 'scenario',
        question: 'Your read sounds clear but robotic. What is the dial to adjust?',
        options: [
          'Ease the endings back toward conversation — clarity is a dial, not a switch',
          'Add more speed to sound natural',
          'Enunciate even harder for safety',
          'Lower the voice for warmth',
        ],
        answer: 0,
        explanation: 'Overdone articulation is the stiff package deal — dial it to conversation.',
        concept: 'Clarity without stiffness',
      },
    ],
    share: {
      hook: 'Clarity is a dial, not a switch. Land the endings; keep the middle human.',
      question: 'Which sounds lose clarity when you hear yourself back?',
      posts: {
        reflective:
          'Day 4 of Uneek Academy’s voiceover course, diction bootcamp: the last-consonant rule. Land the t, d, k, g at endings; keep everything else conversational. Recorded the twister ladder at three speeds and the five precision lines — playback showed my endings were disappearing at speed. One dial, huge difference. Clarity without stiffness is real. The drill I ran: The final-consonant rule for today: land every “t”, “d”, “k”, and “g” at the end of words. Today’s working words: Articulation, Resonance placement, Clarity without stiffness — used, not just defined. Which sounds lose clarity when you hear yourself back?',
        direct:
          'Want to be understood without sounding robotic? Day 4 of Uneek Academy’s voiceover course: final consonants land, everything else stays soft. Twisters at three speeds + precision lines, 30 minutes, one kept take. Resonance is seasoning (chest = warm, mask = bright). Articulation is not stiffness — not when you know which dial to turn. Do this today: The final-consonant rule for today: land every “t”, “d”, “k”, and “g” at the end of words. Names matter: Articulation, Resonance placement, Clarity without stiffness are working words now, not just definitions. Which sounds lose clarity when you hear yourself back?',
        story:
          '“The best part.” Two words. If the final “t” lands, the line is crisp; if it vanishes, so does the claim. Day 4 of Uneek Academy’s voiceover course taught me that listeners lose words at endings, not beginnings. The twister ladder exposed my fast-speed mush. Three speeds later, one take I actually kept. The bootcamp works. The drill I ran: The final-consonant rule for today: land every “t”, “d”, “k”, and “g” at the end of words. Today’s working words: Articulation, Resonance placement, Clarity without stiffness — used, not just defined. Which sounds lose clarity when you hear yourself back?',
      },
    },
  },
  {
    id: 'vo-d05',
    month: 1,
    week: 1,
    day: 5,
    dayIndex: 5,
    type: 'interactive',
    title: 'Practice: Your First Reads (Cold Reading)',
    duration: '30 min',
    summary:
      'The single most common voiceover task is reading something you have never seen — well. Today: cold reading as a learnable skill.',
    concepts: ['Cold reading', 'Marking scripts', 'First-take honesty'],
    exercise:
      'Cold-read the five one-line scripts below straight through, once each — no second takes. Then give yourself ONE re-read of the hardest line. Record everything. Listen once. Jot: what improved in the second read, and what the first read had that the second lost.',
    tryOn:
      'The eyes-ahead rule: train your eyes to run one phrase ahead of your mouth while reading aloud. Practise on any text today — a news paragraph, a package label. It is the engine of smooth cold reads.',
    cards: [
      {
        kind: 'hook',
        body: 'A casting director’s inbox is full of prepared reads. The one who sounds like a human meeting words for the first time — and meaning them — gets the callback.',
      },
      {
        kind: 'text',
        title: 'What a cold read really is',
        body: 'Not a test of memory — a test of comprehension under time pressure. The skill: scan for the three questions (who is speaking, to whom, what do they want — we formalise these in Week 3), let the first take be honest rather than perfect, and adjust in the re-read without losing what worked.',
      },
      {
        kind: 'definition',
        title: 'Marking scripts',
        body: 'Light pencil (or digital) marks made in seconds: underlines for key words, small “˅” breath marks, circles around words you always trip on. Marking is not cheating — it is how professionals leave their hands free of worry and their voice free of panic.',
      },
      {
        kind: 'list',
        title: 'Five one-line scripts (cold, once each)',
        items: [
          '“Your order arrives tomorrow — and honestly, you are going to love it.” (warm retail)',
          '“Stop. Before you scroll — this one is different.” (social hook)',
          '“For over fifty years, families have trusted us with their mornings.” (heritage brand)',
          '“The storm is coming. Stay indoors, stay informed.” (emergency advisory)',
          '“You deserve a holiday that actually feels like one.” (travel, dreamy)',
        ],
      },
      {
        kind: 'text',
        title: 'First-take honesty',
        body: 'Something strange happens in take one: you are slightly uncertain, and that uncertainty sounds like genuineness. In take two you are confident — and confident can tip into performed. The working habit: always keep take one in the folder. Professionals often pick it, or steal its best seconds into take three.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: warm-up (5), eyes-ahead drills (5), five cold lines once each (10), one re-read of the hardest (3), single listen-through (7). Keep the folder — today it starts.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Voices.com sample scripts with style specs (for all of Week 1–2 practice): voices.com/blog — search “sample scripts”',
          'More practice lines from any page of Project Gutenberg (public domain): gutenberg.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A cold read tests…',
        options: [
          'Comprehension under time pressure — not memory',
          'How well you memorise scripts',
          'How unusual your voice sounds',
          'Your ability to plan every pause',
        ],
        answer: 0,
        explanation: 'Understand fast, read honestly, adjust once — that is the skill.',
        concept: 'Cold reading',
      },
      {
        kind: 'truefalse',
        question: 'Marking a script before reading it is a beginner crutch.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'It is standard professional practice — marks free the voice from worry.',
        concept: 'Marking scripts',
      },
      {
        kind: 'scenario',
        question: 'Take one sounds warm and real; take two sounds polished and flat. What do experienced readers do?',
        options: [
          'Keep take one — or lift its best seconds into the final version',
          'Always use the latest take',
          'Do five more takes until polish wins',
          'Assume take one was a fluke',
        ],
        answer: 0,
        explanation: 'First-take honesty is a real phenomenon — protect it.',
        concept: 'First-take honesty',
      },
    ],
    share: {
      hook: 'The first take sounds human because it is. Keep it.',
      question: 'What improved in your re-read today — and what did it lose?',
      posts: {
        reflective:
          'Day 5 of Uneek Academy’s voiceover course: cold reading. Five one-line scripts, one take each — then one re-read of the hardest. My re-read was smoother and colder; my first take had something alive in it. The eyes-ahead rule (eyes one phrase ahead of the mouth) is already changing my fluency. Cold reading is a learnable skill, not a talent. The ground covered today: The single most common voiceover task is reading something you have never seen — well. The short version: The first take sounds human because it is. What improved in your re-read today — and what did it lose?',
        direct:
          'Most voiceover work is reading words you have never seen — well. Day 5 of Uneek Academy’s voiceover course: the cold-read skill (scan for who/to whom/what), script marking in seconds, and first-take honesty. Five lines, one take each, 30 minutes. The one who sounds human meeting the words gets the callback. Today’s task, if you are following along: The eyes-ahead rule: train your eyes to run one phrase ahead of your mouth while reading aloud. The day’s vocabulary, now mine to use: Cold reading, Marking scripts, First-take honesty. What improved in your re-read today — and what did it lose?',
        story:
          'A casting director once said the inbox is full of perfect reads and empty of true ones. Day 5 of Uneek Academy’s voiceover course: my take one stumbled slightly and sounded like a person; take two was polished and flat. Now I keep every take one in the folder. The first take sounds human because it is. The ground covered today: The single most common voiceover task is reading something you have never seen — well. If you remember one line: The first take sounds human because it is. What improved in your re-read today — and what did it lose?',
      },
    },
  },
  {
    id: 'vo-d06',
    month: 1,
    week: 1,
    day: 6,
    dayIndex: 6,
    type: 'interactive',
    title: 'Game Day: Twisters, Ladders & Sound Balls',
    duration: '30 min',
    summary:
      'The voice learns fastest at play. Four games today — range, spontaneity, and the joy of getting it wrong on purpose.',
    concepts: ['Play', 'Vocal range', 'Spontaneity'],
    exercise:
      'Run all four games below in 30 minutes. Rules: volume of attempts over quality of attempts, one genuine laugh minimum. Jot which game showed you something your voice can already do.',
    tryOn:
      'The Repeat-After-Game with a twist today: record a partner (or a video host) saying a line and repeat it with the SAME energy, not the same sound. Energy-copying is the gateway skill to character work.',
    cards: [
      {
        kind: 'hook',
        body: 'Professionals have a secret training method. It is called playing badly on purpose, laughing, and doing it again.',
      },
      {
        kind: 'list',
        title: 'Game 1 — Twister tournament',
        items: [
          'Three rounds of your worst twister, each round faster than the last.',
          'Score: +1 per clean run, +2 if you did it without your face tensing.',
          'Tournament rule: you may only win by finishing with a smile.',
        ],
      },
      {
        kind: 'list',
        title: 'Game 2 — The pitch ladder',
        items: [
          'Say “hello” at five pitches: from the floor of your voice to the ceiling.',
          'Now say a full sentence at each rung — staying conversational.',
          'Discover: your usable range is wider than your everyday range.',
        ],
      },
      {
        kind: 'list',
        title: 'Game 3 — Sound ball (solo version)',
        items: [
          'Throw an imaginary ball with a sound as you release it (“whoosh”, “boing”, “zzzip”).',
          'Catch it back with a different sound each time.',
          'This is improvisation’s first lesson: accept what comes and build on it.',
        ],
      },
      {
        kind: 'list',
        title: 'Game 4 — The emotional ladder',
        items: [
          'Take one line (“I did not know that.”) and say it ten ways: happy, tired, suspicious, delighted, grieving, proud, scared, in love, bored, triumphant.',
          'Record it. You have just made your first character reel in embryo.',
        ],
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The only rule of game day: the messier the better. Save one recording from each game — they are the before-photos of your voice.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Improv and voice games are shared endlessly — search “voice acting warm up games” on YouTube for community versions',
          'Patsy Rodenburg on energy and presence (three circles): youtube.com watch?v=Ub27yeXKUTY',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What is game day actually training?',
        options: [
          'Range, spontaneity, and freedom from the fear of getting it wrong',
          'Memorisation of twisters',
          'Lung capacity',
          'Software skills',
        ],
        answer: 0,
        explanation: 'Play is the fastest teacher — especially for range.',
        concept: 'Play',
      },
      {
        kind: 'truefalse',
        question: 'On game day, the number of attempts matters more than the quality of each one.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Volume of playful attempts — quality arrives on its own schedule.',
        concept: 'Spontaneity',
      },
      {
        kind: 'scenario',
        question: 'You feel silly doing the emotional ladder. What does the lesson say?',
        options: [
          'The silliness is the training — voices grow at the edge of dignity',
          'Skip the games; they are optional fun',
          'Only do the emotions that feel natural',
          'Do it silently instead',
        ],
        answer: 0,
        explanation: 'One genuine laugh minimum — the rule exists for exactly this moment.',
        concept: 'Vocal range',
      },
    ],
    share: {
      hook: 'The voice learns fastest at play. One genuine laugh minimum.',
      question: 'Which game showed you something your voice can already do?',
      posts: {
        reflective:
          'Game day, week 1 of Uneek Academy’s voiceover course: twister tournament, pitch ladder, sound ball, and the emotional ladder — one line, ten feelings. My “I did not know that” went from delighted to grieving and sounded like ten different people. Play is range training in disguise. The messier the better really is the method. My try-on: The Repeat-After-Game with a twist today: record a partner saying a line and repeat it with the SAME energy. Today’s working words: Play, Vocal range, Spontaneity — used, not just defined. Which game showed you something your voice can already do?',
        direct:
          'Day 6 of Uneek Academy’s voiceover course is game day — twisters, pitch ladders, sound balls, emotional ladders. It looks silly and it is the fastest voice training there is: range, spontaneity, freedom from the fear of getting it wrong. One genuine laugh minimum. Mine happened in minute two. What today covered, in one line: The voice learns fastest at play. The mission today: The Repeat-After-Game with a twist today: record a partner saying a line and repeat it with the SAME energy. If you remember one line: The voice learns fastest at play. Which game showed you something your voice can already do?',
        story:
          'Professionals have a secret training method: playing badly on purpose, laughing, and doing it again. Game day in week 1 of Uneek Academy’s voiceover course. Ten emotions, one line, one recording I will keep forever as the “before” photo. My voice did things today I did not schedule. Today’s territory, mapped: The voice learns fastest at play. Today’s hands-on: The Repeat-After-Game with a twist today: record a partner saying a line and repeat it with the SAME energy. Names matter: Play, Vocal range, Spontaneity are working words now, not just definitions. Which game showed you something your voice can already do?',
      },
    },
  },
  {
    id: 'vo-d07',
    month: 1,
    week: 1,
    day: 7,
    dayIndex: 7,
    type: 'review',
    title: 'Week 1 Recap: Meet Your Instrument',
    duration: '30 min',
    summary:
      'Five ideas: the acting core, support, warm-ups as preparation, clarity dials, and cold-read honesty — plus the first week’s ears-on check.',
    concepts: ['Week 1 synthesis'],
    tryOn:
      'Teach the week to someone in two minutes — “voiceover is acting, the voice is a wind instrument, warm-ups prepare but do not armour, endings carry clarity, and the first take is honest.” Then listen to your day-1 recording and hear what a week did.',
    reviewTopics: [
      'The acting core & the industry map',
      'Breath support & breath marks',
      'Warm-ups & vocal hygiene',
      'Articulation dials & resonance',
      'Cold reading & first-take honesty',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Seven days ago your recorded voice was a stranger. Today it is an instrument you have met — and started to tune.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'The acting core — voiceover is acting invisible; the natural voice books (d1)',
          'Support — steady air, breathe at commas, mark the phrases (d2)',
          'Warm-ups — preparation not armour; hygiene is protection (d3)',
          'Clarity dials — land the endings, keep the middle human; resonance is seasoning (d4)',
          'Cold reads — eyes ahead, mark fast, keep the first take (d5)',
        ],
      },
      {
        kind: 'text',
        title: 'The week in one sentence',
        body: 'You met the instrument (air, mouth, ears), met the job (acting, genres, reality), and met your own recorded voice without flinching. Everything else in this course is detail on that foundation.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The ears-on check: play your day-1 recording and today’s best take back to back. Write one sentence on what changed. That sentence is your voice diary’s first real entry.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Revisit any week-1 reference — Dee Bradley Baker (iwanttobeavoiceactor.com) is the one worth a full evening',
          'Start a free LibriVox account to look around: librivox.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What holds week 1 together?',
        options: [
          'Meet the instrument honestly — air, mouth, ears, and the acting core',
          'Buy the right equipment',
          'Find your signature voice',
          'Learn the industry’s rules',
        ],
        answer: 0,
        explanation: 'Foundation first — everything else is detail on it.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'A week of practice should have made your voice sound like someone else’s.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The point is your voice working — not a new voice.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks what you learned in week one. Best answer?',
        options: [
          '“Voiceover is acting; the voice is a wind instrument; and the first take is honest.”',
          '“I am learning to do voices.”',
          '“I bought a microphone.”',
          '“I am practising tongue twisters.”',
        ],
        answer: 0,
        explanation: 'The teach-back is the recap’s job — if you can say it, you own it.',
        concept: 'Week 1 synthesis',
      },
    ],
    share: {
      hook: 'Seven days ago your recorded voice was a stranger. Today it is an instrument.',
      question: 'What changed between your day-1 take and today’s best?',
      posts: {
        reflective:
          'Week 1 recap, Uneek Academy’s voiceover course: the acting core, breath support, warm-ups as preparation not armour, clarity dials, cold-read honesty. Played day 1 against today’s best take — the voice is the same voice, but it lands whole now. The line I am keeping: “The first take sounds human because it is.” Week 2: the studio in my room. Today’s hands-on: Teach the week to someone in two minutes. The day’s vocabulary, now mine to use: Week 1 synthesis. The short version: Seven days ago your recorded voice was a stranger. What changed between your day-1 take and today’s best?',
        direct:
          'Week 1 done (Uneek Academy, voiceover): met the instrument, met the job, met my recorded voice. Support at commas, endings that land, five-minute warm-ups, first takes kept. Next week: mic technique, home studio, and editing with Audacity. The craft before the gear — that order is deliberate. What today covered, in one line: Five ideas: the acting core, support, warm-ups as preparation, clarity dials, and cold-read honesty — plus the first week’s ears-on check. If you remember one line: Seven days ago your recorded voice was a stranger. What changed between your day-1 take and today’s best?',
        story:
          'A week ago “Good morning — and welcome back” stumbled out of my phone and I could barely listen. Tonight I played it beside today’s take and heard the same person, finally breathing at the commas. Week 1 of Uneek Academy’s voiceover course. The instrument is met. The work begins. The ground covered today: Five ideas: the acting core, support, warm-ups as preparation, clarity dials, and cold-read honesty — plus the first week’s ears-on check. If you remember one line: Seven days ago your recorded voice was a stranger. What changed between your day-1 take and today’s best?',
      },
    },
  },
];
