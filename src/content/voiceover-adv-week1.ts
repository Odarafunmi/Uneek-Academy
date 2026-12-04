import type { Lesson } from '../lib/types';

/**
 * Voiceover II: Intermediate to Advanced — Week 1 (fully seeded).
 * 30-minute sessions on the 3+2+2 rhythm. Every lesson carries references.
 * Week 1 — The Instrument, Deeper: resonance mastery, read architecture,
 * dynamics and colour.
 */
export const voiceoverAdvWeek1: Lesson[] = [
  {
    id: 'voa-d01',
    month: 1,
    week: 1,
    day: 1,
    dayIndex: 1,
    type: 'video',
    video: {
      youtubeId: 'rBoOyCLlCcU',
      title: 'Vocal warm-ups: resonance',
      by: 'National Theatre, London',
      note: 'The National Theatre’s voice department on resonance work — the same training professional actors use to colour and carry a voice.',
    },
    title: 'Resonance & Placement: Your Five Rooms',
    duration: '30 min',
    summary:
      'Intermediate voices have sound. Advanced voices have address — they know which room of the body each line lives in, and they can move house mid-sentence.',
    concepts: ['Five placements', 'Colour on purpose', 'Moving between rooms'],
    reflection:
      'Record one sentence in all five placements today. Which room does your natural speaking voice default to — and which room are you least comfortable visiting?',
    tryOn:
      'Run the elevator drill: say “I know exactly where we are going” five times, moving floors — chest, throat, mask, nose-ish twang, head. Keep meaning identical while the colour changes. The meaning staying put is the whole trick.',
    cards: [
      {
        kind: 'hook',
        body: 'Beginners discover resonance. Professionals address it: “Give me that line from the mask — now drop it into the chest for the last three words.” Placement is mail the voice learns to deliver.',
      },
      {
        kind: 'text',
        title: 'The five rooms (a working map)',
        body: 'CHEST — warmth, gravity, bedtime, authority. THROAT — the everyday conversational middle. MASK (cheekbones/nose bridge) — brightness, presence, sales energy. NASAL/TWANG — character colour, comedy, folk texture (use with taste). HEAD — lightness, youth, lift, air. None is “better”: a documentary lives in chest-and-throat; a toy ad plays in mask; an elf commutes to head. Advanced means choosing.',
      },
      {
        kind: 'definition',
        title: 'Colour on purpose',
        body: 'Colour = the emotional temperature a placement adds to the same words. The advanced skill is not range for its own sake — it is assignment: every sentence of a script gets a deliberate colour, and the palette tells the story. Audiences read colour faster than they read words.',
      },
      {
        kind: 'list',
        title: 'Placement tells that work at this level',
        items: [
          '“From the mask, but keep it dry” — bright and unsentimental (promo pickups).',
          '“Chest on the hook, throat for the body” — intimate authority (brand films).',
          '“Head voice with weight” — young and serious (YA narration).',
          '“Twang on the verbs only” — a comic texture without a cartoon.',
          '“Stay in one room for the whole spot” — consistency as a style choice.',
        ],
      },
      {
        kind: 'text',
        title: 'Moving between rooms',
        body: 'The advanced move is the mid-sentence shift: “I have waited years for this” — chest on “waited years”, mask lift on “this”. Shifts like punctuation: they organise feeling. Practise shifts on breath marks (week 1 of the foundation course) so the movement happens on air, not on tension.',
      },
      {
        kind: 'story',
        title: 'The note that was a colour',
        body: 'A director’s note stumped a working voice: “It’s great — now make it Tuesday.” After two confused takes the director clarified: “Same words — like a plain, decent Tuesday. Nothing epic.” The actor dropped from mask into throat and it landed instantly. At advanced level, notes are often colour notes. Placement vocabulary is how you translate them.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: resonance warm-up (5), five-room sentence (10), elevator drill (10), playback noting which room sells which meaning (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'National Theatre resonance class (this video) + the full warm-up series: youtube.com — “National Theatre vocal warm-ups”',
          'Patsy Rodenburg on resonance and support — The Right to Speak (library standard)',
          'Foundation refresh: breath placement, day 2 of “Voiceover: Make Your Voice Work”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'At advanced level, resonance placement is best described as…',
        options: [
          'Deliberate assignment — each line gets a colour chosen for its meaning',
          'A natural trait of good voices',
          'A way to sound more professional',
          'Volume control in different registers',
        ],
        answer: 0,
        explanation: 'Colour is assigned, not discovered — that is the intermediate-to-advanced jump.',
        concept: 'Colour on purpose',
      },
      {
        kind: 'truefalse',
        question: 'The elevator drill keeps the meaning identical while the colour changes.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Meaning stays put; placement travels — the whole trick.',
        concept: 'Moving between rooms',
      },
      {
        kind: 'scenario',
        question: 'A director says “make it Tuesday”. The fastest professional read of the note is…',
        options: [
          'A colour note — plain, unepic, everyday throat-level warmth',
          'Read it slower and quieter',
          'Read it on Tuesdays only',
          'Ask for a different script',
        ],
        answer: 0,
        explanation: 'At this level, notes arrive as colours — placement vocabulary translates them.',
        concept: 'Five placements',
      },
    ],
    share: {
      hook: 'Beginners discover resonance. Professionals address it.',
      question: 'Which of the five rooms is your voice’s home — and which is unvisited?',
      posts: {
        reflective:
          'Day 1 of Uneek Academy’s Voiceover II: resonance mastery. Five rooms of the body — chest, throat, mask, twang, head — and the elevator drill moving between them mid-sentence. My home is throat; my unvisited room is head-with-weight. The mind-bender: “make it Tuesday” is a colour note. Placement is mail the voice learns to deliver. Today’s hands-on: Run the elevator drill: say “I know exactly where we are going” five times, moving floors — chest, throat, mask, nose-ish twang, head. The short version: Beginners discover resonance. Which of the five rooms is your voice’s home — and which is unvisited?',
        direct:
          'Intermediate voices have sound; advanced voices have address. Day 1 of Uneek Academy’s Voiceover II — the five placements (chest/throat/mask/twang/head), colour on purpose, and shifting rooms mid-sentence like punctuation. Same words, five rooms, five different Tuesdays. Today’s territory, mapped: Intermediate voices have sound. The mission today: Run the elevator drill: say “I know exactly where we are going” five times, moving floors — chest, throat, mask, nose-ish twang, head. Names matter: Five placements, Colour on purpose, Moving between rooms are working words now, not just definitions. Which of the five rooms is your voice’s home — and which is unvisited?',
        story:
          '“It’s great — now make it Tuesday.” An advanced voice actor got that note, took two confused takes, then dropped from mask to throat and landed it. Day 1 of Uneek Academy’s Voiceover II. At this level, direction arrives as colour — and placement is how you answer. The ground covered today: Intermediate voices have sound. Today’s hands-on: Run the elevator drill: say “I know exactly where we are going” five times, moving floors — chest, throat, mask, nose-ish twang, head. If you remember one line: Beginners discover resonance. Which of the five rooms is your voice’s home — and which is unvisited?',
      },
    },
  },
  {
    id: 'voa-d02',
    month: 1,
    week: 1,
    day: 2,
    dayIndex: 2,
    type: 'video',
    video: {
      youtubeId: 'hYyJ-6w3XIw',
      title: 'The Art of Commercial Voiceover — read, analyse & perform like a pro',
      by: 'Professional VO breakdown',
      note: 'A comprehensive pro-level walkthrough of how commercial copy is analysed and built into a read — the deep-dive companion to the foundation course’s three questions.',
    },
    title: 'Read Architecture: Subtext, Phrasing & Emphasis',
    duration: '30 min',
    summary:
      'The same words can carry five different intentions. Today: the professional’s blueprint — subtext under the words, phrasing as thought, emphasis as argument.',
    concepts: ['Subtext', 'Phrasing as thought', 'Emphasis as argument'],
    reflection:
      'Write the subtext of one line from today’s practice as a single inner sentence (what you actually mean underneath). How did the read change when you spoke the inner sentence first?',
    tryOn:
      'The inner-sentence pass: take one line, write its subtext (“I need you to trust me on this”), say the subtext out loud once, then say the actual line. Record both. The second should now be a different, truer read — that pipeline is the skill.',
    cards: [
      {
        kind: 'hook',
        body: 'Between the words on the page and the words in the microphone sits one invisible layer. Professionals spend most of their prep there.',
      },
      {
        kind: 'text',
        title: 'Subtext: the sentence beneath',
        body: 'Subtext is what you actually mean while saying something else: “The kitchen looks… different” might mean “I hate it” or “you have changed”. Advanced reads are built by deciding the subtext FIRST and letting the words ride on it. Casting can hear when subtext is missing — the read sounds “read”. (The pro breakdown in today’s video walks this architecture across real commercial copy.)',
      },
      {
        kind: 'definition',
        title: 'Phrasing as thought',
        body: 'Phrases are not grammar — they are units of thought. “I came home // to find the lights on.” vs “I came home to find // the lights on.” Two different characters. Advanced phrasing rule: break where the THOUGHT changes, not where the comma is (commas are hints, not laws).',
      },
      {
        kind: 'definition',
        title: 'Emphasis as argument',
        body: 'Every sentence makes an argument; emphasis decides which part you are staking the claim on. “I never said she stole it” — seven readings, seven scandals. The professional habit: underline the ARGUMENT word (not the biggest word), and let everything else support it.',
      },
      {
        kind: 'list',
        title: 'The architecture pass (prep in four moves)',
        items: [
          'Decide subtext — one inner sentence per thought-unit.',
          'Mark thought-breaks — where the mind moves, not where the commas sit.',
          'Choose the argument words — one per sentence, rarely two.',
          'Assign colour (yesterday’s rooms) — which room each beat lives in.',
        ],
      },
      {
        kind: 'story',
        title: 'The underline that booked it',
        body: 'Two finalists read the same insurance line. The first underlined “protect”. The second underlined “you”. “Protect” made it about the company; “you” made it about the listener. One word of argument — the whole brief — and the second one booked.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: the architecture pass on one 30-second script (10), inner-sentence takes recorded (8), emphasis swaps — same sentence, three argument words (7), listen and name the differences (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The pro commercial breakdown (this video) — study the analysis stage closely',
          'Voice123’s commercial guide — audition prep questions (“how should the listener feel?”): voice123.com/thebooth/commercial-voice-over/',
          'Spotlight’s commercial VO essentials (annotation systems for sessions): spotlight.com — search “commercial voice over”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Subtext is…',
        options: [
          'The sentence beneath the sentence — what you actually mean while saying the words',
          'Text written below the main script',
          'The emotional tone of the music bed',
          'A subtitle added in post-production',
        ],
        answer: 0,
        explanation: 'Decide it first; let the words ride on it.',
        concept: 'Subtext',
      },
      {
        kind: 'truefalse',
        question: 'Phrases should break where the thought changes — commas are hints, not laws.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Phrasing is units of thought, not grammar.',
        concept: 'Phrasing as thought',
      },
      {
        kind: 'scenario',
        question: '“I never said she stole it.” Which reading accuses someone else of saying it?',
        options: [
          'Emphasis on “I” — the argument is about who spoke',
          'Emphasis on “stole”',
          'Emphasis on “she”',
          'Emphasis on “never”',
        ],
        answer: 0,
        explanation: 'Emphasis is argument — one word stakes the claim.',
        concept: 'Emphasis as argument',
      },
    ],
    share: {
      hook: 'Between the page and the microphone sits one invisible layer. Pros live there.',
      question: 'What subtext did you find under today’s line?',
      posts: {
        reflective:
          'Day 2 of Uneek Academy’s Voiceover II: read architecture. Subtext first — I wrote the inner sentence under a line and the read transformed. Then phrasing as thought (commas are hints, not laws) and emphasis as argument (“I never said she stole it” has seven scandals in it). The underline that books is the argument word, not the biggest word. Names matter: Subtext, Phrasing as thought, Emphasis as argument are working words now, not just definitions. If you remember one line: Between the page and the microphone sits one invisible layer. What subtext did you find under today’s line?',
        direct:
          'Advanced voiceover reads are engineered, not felt by luck (Day 2, Uneek Academy’s Voiceover II): decide subtext → mark thought-breaks → choose argument words → assign colour. Same words, five intentions. Casting hears when the invisible layer is missing. Today’s territory, mapped: The same words can carry five different intentions. Do this today: The inner-sentence pass: take one line. The day’s vocabulary, now mine to use: Subtext, Phrasing as thought, Emphasis as argument. If you remember one line: Between the page and the microphone sits one invisible layer. What subtext did you find under today’s line?',
        story:
          'Two finalists read the same insurance line. One underlined “protect”, one underlined “you”. One made it about the company; one made it about the listener. Day 2 of Uneek Academy’s Voiceover II taught me where the read actually gets built: in the invisible layer beneath the words. Today’s territory, mapped: The same words can carry five different intentions. Today’s working words: Subtext, Phrasing as thought, Emphasis as argument — used, not just defined. If you remember one line: Between the page and the microphone sits one invisible layer. What subtext did you find under today’s line?',
      },
    },
  },
  {
    id: 'voa-d03',
    month: 1,
    week: 1,
    day: 3,
    dayIndex: 3,
    type: 'video',
    video: {
      youtubeId: '7_MvlGKwLh0',
      title: 'Vocal warm-ups: opening the voice',
      by: 'National Theatre, London',
      note: 'Freeing dynamic range — the bodywork that lets a voice move from whisper-intent to full sail without strain.',
    },
    title: 'Dynamics, Colour & the Emotional Palette',
    duration: '30 min',
    summary:
      'Range is not how many voices you own — it is how far inside one voice you can travel. Today: dynamics as storytelling, and the emotional colour wheel the pros practise with.',
    concepts: ['Dynamic storytelling', 'The emotional palette', 'Intensity without volume'],
    reflection:
      'Spin today’s emotional colour wheel (try-on) and record one line per drawn colour. Which colour is your voice’s honest default — and which felt like acting?',
    tryOn:
      'The colour wheel drill: find an “emotional colour wheel” (search the phrase — the circular mood charts actors use) and spin for three colours. Read “I did not know that” in each. The advanced rule: describe the colour in words first (“wry, sunlit, forgiving”), then read.',
    cards: [
      {
        kind: 'hook',
        body: 'A working promo actor warms up with an emotional colour wheel before every session. Not scales — colours. This is what range training looks like past the basics.',
      },
      {
        kind: 'text',
        title: 'Dynamic storytelling',
        body: 'Dynamics = the shape of energy across a piece. The advanced read has architecture: an opening level, a place it rises, a place it drops to listen, a landing. Monotone-level reads sound “professional” for eight seconds and invisible after that. Build every read a dynamic shape — even a whispered one has movement.',
      },
      {
        kind: 'definition',
        title: 'Intensity without volume',
        body: 'The core pro skill: more feeling without more loudness. Intensity lives in precision — tighter articulation on key words, more breath under quiet lines, slower timing on the beat that matters (and none of it in the throat). Volume is the last resort of a short dynamic toolkit.',
      },
      {
        kind: 'definition',
        title: 'The emotional palette',
        body: 'Naming feelings with precision — not “sad” but “disappointed-in-a-friend sad”; not “happy” but “relieved-happy”. The precision feeds placement (d1), subtext (d2), and direction response. The colour wheel is simply a practice tool for stretching the names you can reach.',
      },
      {
        kind: 'story',
        title: 'The whisper that carried',
        body: 'In a film scene, an actor’s whispered line covered the cinema better than the shouting before it. The secret was textbook: whisper-intent with full support, precision on every consonant, and a drop in level that MADE people lean in. Dynamics is not loudness. It is choreography.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: opening-the-voice warm-up (5), colour wheel ×3 recorded (10), dynamic-shape the week’s script — mark rises and drops (10), listen for the shape (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'National Theatre — opening the voice (this video) and the full warm-up series: youtube.com — “National Theatre vocal warm-ups”',
          'The emotional colour wheel practice (search “emotional colour wheel”) — the warm-up habit described in the promo world: kabirsvoice.com (promo practice notes)',
          'Vocal safety at high dynamics — the 60/10 rule (60 min voice, 10 min rest): thevoicerealm.com video-game voice acting guide',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: '“Intensity without volume” is achieved mainly through…',
        options: [
          'Precision — articulation, breath under quiet lines, timing on the beat that matters',
          'Pushing harder from the diaphragm',
          'Speaking faster with more energy',
          'Adding compression in editing',
        ],
        answer: 0,
        explanation: 'Volume is the last resort of a short toolkit.',
        concept: 'Intensity without volume',
      },
      {
        kind: 'truefalse',
        question: 'A read with a dynamic shape means one that rises steadily to a loud finish.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Shape = choreography of energy — rises, drops, and landings, even in whispers.',
        concept: 'Dynamic storytelling',
      },
      {
        kind: 'scenario',
        question: 'Direction: “wry, sunlit, forgiving.” What does an advanced reader do first?',
        options: [
          'Translate the colour into placement and subtext — then read',
          'Read it several ways until one matches',
          'Ask for a simpler note',
          'Read it brighter and louder',
        ],
        answer: 0,
        explanation: 'The palette feeds placement and subtext — colours are actionable at this level.',
        concept: 'The emotional palette',
      },
    ],
    share: {
      hook: 'Range is not how many voices you own. It is how far inside one voice you can travel.',
      question: 'What is your voice’s honest default colour?',
      posts: {
        reflective:
          'Day 3 of Uneek Academy’s Voiceover II: dynamics as storytelling + the emotional colour wheel (yes, the one working promo actors warm up with). Three spins: “wry, sunlit, forgiving” destroyed my default read in the best way. My honest default: “capable-neutral”. The whisper-that-carried story is proof: dynamics is choreography, not loudness. My try-on: The colour wheel drill: find an “emotional colour wheel” (search the phrase — the circular mood charts actors use) and spin for three colours. Names matter: Dynamic storytelling, The emotional palette, Intensity without volume are working words now, not just definitions. What is your voice’s honest default colour?',
        direct:
          'Advanced dynamic work (Day 3, Uneek Academy’s Voiceover II): build every read an energy shape; intensity lives in precision, not volume; name colours precisely (“disappointed-in-a-friend sad” not “sad”). Warm up with an emotional colour wheel — the pro habit behind range. The ground covered today: Range is not how many voices you own — it is how far inside one voice you can travel. Names matter: Dynamic storytelling, The emotional palette, Intensity without volume are working words now, not just definitions. If you remember one line: Range is not how many voices you own. What is your voice’s honest default colour?',
        story:
          'A whispered line covered a cinema better than the shouting before it — full support, every consonant precise, and a drop that made the audience lean in. Day 3 of Uneek Academy’s Voiceover II. Dynamics is not loudness. It is choreography. Today’s territory, mapped: Range is not how many voices you own — it is how far inside one voice you can travel. Names matter: Dynamic storytelling, The emotional palette, Intensity without volume are working words now, not just definitions. If you remember one line: Range is not how many voices you own. What is your voice’s honest default colour?',
      },
    },
  },
  {
    id: 'voa-d04',
    month: 1,
    week: 1,
    day: 4,
    dayIndex: 4,
    type: 'interactive',
    title: 'Practice: The Resonance Lab',
    duration: '30 min',
    summary:
      'Placement becomes skill only with reps on real copy. Today: one script, five rooms, deliberate assignments — and the mid-sentence shift.',
    concepts: ['Placement fluency', 'Assignment logic', 'The shift on air'],
    exercise:
      'Take one 30-second script (yesterday’s or new) and record it twice: (1) whole script in ONE room of your choice, (2) whole script with a deliberate placement assignment per beat — written in the margin first. Then record the killer version: one line with a mid-sentence room shift on a breath mark.',
    tryOn:
      'The shift-on-air rule: any placement change must land on a breath or a pause — never mid-word. Drill it: “I have waited [shift] years for this.” The move must be invisible to listeners and audible to directors.',
    cards: [
      {
        kind: 'hook',
        body: 'Yesterday you met the rooms. Today you learn to furnish a script in them — on purpose, in pencil, before the mic.',
      },
      {
        kind: 'list',
        title: 'The lab, step by step',
        items: [
          'Read the script once for meaning (always first).',
          'Margin assignments: mark each beat C (chest), T (throat), M (mask), N (twang), H (head).',
          'Record the assigned version. Listen once — did the colour match the intention?',
          'Record one mid-sentence shift line — the shift lands on air (try-on rule).',
          'Re-assign one beat differently and re-record — hear what changed.',
        ],
      },
      {
        kind: 'definition',
        title: 'Placement fluency',
        body: 'The speed and honesty with which your voice reaches a requested room. Fluency drills are colour drills: request a room, speak inside one second. Directors at this level give placement notes casually — your response must be equally casual.',
      },
      {
        kind: 'text',
        title: 'Assignment logic',
        body: 'Arbitrary colours sound arbitrary. Working logics that hold up: meaning-based (weighty beats → chest; bright beats → mask), contrast-based (the dry fact → throat after a mask-lit flourish), and character-based (the person’s home room vs their stressed room). Write your logic in the margin too — one word per beat is enough.',
      },
      {
        kind: 'story',
        title: 'The coloured page',
        body: 'A session actor’s scripts come back from the booth looking like abstract art — three colours of highlighter and margin initials. A junior asked what the codes meant. “Where the voice lives,” she said. The art was made before the take; the take was just delivery.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: margin assignments (6), single-room pass (5), assigned pass (7), the shift-on-air line ×3 (7), re-assign and compare (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'National Theatre resonance work for warm-up before any placement lab: youtube.com watch?v=rBoOyCLlCcU',
          'Your foundation course “Resonance placement” card (day 4 of Make Your Voice Work) — the definitions hold at this level',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Mid-sentence placement shifts must land…',
        options: [
          'On a breath or pause — never mid-word',
          'Exactly on the stressed word',
          'Whenever the emotion changes',
          'Only at the start of sentences',
        ],
        answer: 0,
        explanation: 'Invisible to listeners, audible to directors — the shift-on-air rule.',
        concept: 'The shift on air',
      },
      {
        kind: 'truefalse',
        question: 'Placement assignments work best as arbitrary variety across a script.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Arbitrary colours sound arbitrary — use meaning, contrast, or character logic.',
        concept: 'Assignment logic',
      },
      {
        kind: 'scenario',
        question: 'The director asks for a line “from the mask, dry” and you deliver it in one second. What is this skill called?',
        options: [
          'Placement fluency — casual requests, casual responses',
          'Range',
          'Timbre control',
          'Impression work',
        ],
        answer: 0,
        explanation: 'Fluency is speed-and-honesty to request — drilled like scales.',
        concept: 'Placement fluency',
      },
    ],
    share: {
      hook: 'The art is made before the take. The take is just delivery.',
      question: 'What assignment logic did your margin use today?',
      posts: {
        reflective:
          'Day 4 of Uneek Academy’s Voiceover II — the Resonance Lab: one script, margin assignments (C/T/M/N/H), two recorded passes, one mid-sentence shift on air. My logic was meaning-based; one contrast-based re-assignment changed the whole commercial. The “coloured page” story is now my method: art in pencil, take as delivery. What today covered, in one line: Placement becomes skill only with reps on real copy. Names matter: Placement fluency, Assignment logic, The shift on air are working words now, not just definitions. If you remember one line: The art is made before the take. What assignment logic did your margin use today?',
        direct:
          'Resonance Lab (Day 4, Uneek Academy’s Voiceover II): assign placements in the margin BEFORE recording; one-room pass vs assigned pass vs the shift-on-air line. Placement fluency = a director’s casual “from the mask, dry” answered in one second. Arbitrary colours sound arbitrary — assignments need logic. The mission today: The shift-on-air rule: any placement change must land on a breath or a pause — never mid-word. The day’s vocabulary, now mine to use: Placement fluency, Assignment logic, The shift on air. The short version: The art is made before the take. What assignment logic did your margin use today?',
        story:
          'A session actor’s scripts look like abstract art — three highlighters and margin initials. “Where the voice lives,” she says. Day 4 of Uneek Academy’s Voiceover II: I made my first coloured page today. The take afterwards felt like delivery for the first time. Today’s territory, mapped: Placement becomes skill only with reps on real copy. My try-on: The shift-on-air rule: any placement change must land on a breath or a pause — never mid-word. The day’s vocabulary, now mine to use: Placement fluency, Assignment logic, The shift on air. What assignment logic did your margin use today?',
      },
    },
  },
  {
    id: 'voa-d05',
    month: 1,
    week: 1,
    day: 5,
    dayIndex: 5,
    type: 'interactive',
    title: 'Practice: The Subtext Lab (Five Underneath)',
    duration: '30 min',
    summary:
      'One line, five hidden intentions — the inner-sentence pipeline drilled until it becomes instant.',
    concepts: ['Subtext switching', 'The inner sentence', 'Reads that betray'],
    exercise:
      'Take the line “I never thought you would actually do it.” and record it under five written subtexts: (1) “I am proud of you”, (2) “I am furious”, (3) “I am relieved”, (4) “I am heartbroken”, (5) “I no longer know you”. Write each inner sentence in full, say the inner sentence, then the line — one take each.',
    tryOn:
      'The silent-ten rule: for each take, hold the inner sentence in mind for ten full seconds before speaking. The read carries whatever the mind was holding — the ten seconds are the mechanism.',
    cards: [
      {
        kind: 'hook',
        body: 'Voice actors are often asked “how do you cry on cue?” The honest answer is today’s method: they do not fake the tear — they load the sentence beneath.',
      },
      {
        kind: 'text',
        title: 'Subtext switching',
        body: 'Audition sides ask for it constantly: the same page, three different people. The switch is a mental move, not a vocal one — the voice follows the inner sentence automatically. If the read does not change, the inner sentence was decoration: load it longer, picture the person it is aimed at.',
      },
      {
        kind: 'definition',
        title: 'The inner sentence',
        body: 'A complete, first-person, emotionally charged sentence you would only say to yourself. Not a label (“angry”) — a sentence (“after everything I did, you went back to them”). Labels inform; sentences move. The take rides on the sentence.',
      },
      {
        kind: 'definition',
        title: 'Reads that betray',
        body: 'Advanced listeners hear when a read “betrays” its words — sweet words, bitter voice. That contradiction is subtext showing. Mastered deliberately (today’s heartbroken take), it is one of the most magnetic effects in the craft; done accidentally, it is the number-one note beginners get: “your voice and the words disagree”.',
      },
      {
        kind: 'story',
        title: 'The audition that changed nothing',
        body: 'An actor prepared an audition three ways and all three sounded identical. The coach asked one question: “Who are you talking to in version two?” No answer. The voice had changed adjectives; the mind had never changed person. One specific person, one specific grudge — the takes separated instantly.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: write five inner sentences (6), the silent-ten takes ×5 (15), playback with the question “which subtext would a stranger name?” (6), notes (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The pro commercial breakdown on analysis-before-performance: youtube.com watch?v=hYyJ-6w3XIw',
          'Character backstory work (the engine under subtext): day 22 of “Make Your Voice Work” + iwanttobeavoiceactor.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A strong inner sentence is…',
        options: [
          'Complete, first-person, emotionally charged — aimed at a specific person',
          'An emotion label like “angry” or “happy”',
          'A paraphrase of the script line',
          'A stage direction from the brief',
        ],
        answer: 0,
        explanation: 'Labels inform; sentences move.',
        concept: 'The inner sentence',
      },
      {
        kind: 'truefalse',
        question: 'If the read does not change across subtexts, the voice is the problem to train.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The inner sentence was decoration — load it longer, picture the person.',
        concept: 'Subtext switching',
      },
      {
        kind: 'scenario',
        question: 'Sweet words land with a bitter voice — a director calls it “your voice and the words disagree”. This is…',
        options: [
          'Subtext showing — powerful when deliberate, a beginner note when accidental',
          'A resonance placement error',
          'Poor script analysis',
          'Mispronunciation of the key word',
        ],
        answer: 0,
        explanation: 'Betrayal is one of the most magnetic effects — when you mean it.',
        concept: 'Reads that betray',
      },
    ],
    share: {
      hook: 'They do not fake the tear. They load the sentence beneath.',
      question: 'Which subtext was hardest to make real today?',
      posts: {
        reflective:
          'Day 5 of Uneek Academy’s Voiceover II — the Subtext Lab: one line, five inner sentences, the silent-ten method. “I never thought you would actually do it” as heartbreak versus fury versus relief — five different people appeared. My hardest: “I no longer know you” (it needed a specific face). Labels inform; sentences move. The drill I ran: The silent-ten rule: for each take, hold the inner sentence in mind for ten full seconds before speaking. Today’s working words: Subtext switching, The inner sentence, Reads that betray — used, not just defined. Which subtext was hardest to make real today?',
        direct:
          'Subtext Lab (Day 5, Uneek Academy’s Voiceover II): the inner-sentence pipeline — write a complete charged sentence, hold it ten seconds, speak. One line, five subtexts, one take each. If the reads sound identical, the subtext was decoration. Audition sides demand exactly this switch. Today’s territory, mapped: One line, five hidden intentions — the inner-sentence pipeline drilled until it becomes instant. Names matter: Subtext switching, The inner sentence, Reads that betray are working words now, not just definitions. If you remember one line: They do not fake the tear. Which subtext was hardest to make real today?',
        story:
          'An actor prepared an audition three ways and all three sounded identical. “Who are you talking to in version two?” — silence. The voice changed adjectives; the mind never changed person. Day 5 of Uneek Academy’s Voiceover II. One grudge later, three distinct takes. The ground covered today: One line, five hidden intentions — the inner-sentence pipeline drilled until it becomes instant. Today’s hands-on: The silent-ten rule: for each take, hold the inner sentence in mind for ten full seconds before speaking. If you remember one line: They do not fake the tear. Which subtext was hardest to make real today?',
      },
    },
  },
  {
    id: 'voa-d06',
    month: 1,
    week: 1,
    day: 6,
    dayIndex: 6,
    type: 'interactive',
    title: 'Game Day: The Colour Wheel Studio',
    duration: '30 min',
    summary:
      'Spin, name, and deliver. Four rounds of colour games that turn this week’s architecture into reflex.',
    concepts: ['Colour reflex', 'Named delivery', 'Playful precision'],
    exercise:
      'Four rounds with the emotional colour wheel (or homemade wheel — 12 named colours on paper): (1) spin ×5, name the colour precisely before reading; (2) director calls colours mid-take; (3) same line, colour changing every phrase; (4) blind test — partner names the colour from your read. Score +1 per recognisable colour.',
    tryOn:
      'Round 1’s naming rule is the training: the colour must be named in FULL words (“heavy, sunlit, apologetic”) before any reading. Naming speed is thinking speed — and thinking speed is what sessions bill for.',
    cards: [
      {
        kind: 'hook',
        body: 'This week built the architecture. Game day bolts it into reflex — because sessions do not wait for pencil.',
      },
      {
        kind: 'list',
        title: 'The four rounds',
        items: [
          'ROUND 1 — Spin & name: five colours, full names, one line each.',
          'ROUND 2 — Colour direction: a partner (or timer) calls colours; you pivot in one take.',
          'ROUND 3 — The rainbow line: one sentence, colour change every phrase — deliberately absurd, fully committed.',
          'ROUND 4 — Blind test: reads without labels; partner names the colour you meant.',
        ],
      },
      {
        kind: 'definition',
        title: 'Colour reflex',
        body: 'The trained path from heard note to placed read in one breath. Week 1 taught the rooms (d1), the layer beneath (d2), and the palette (d3); today removes the thinking gap. By the last round, naming and delivering should start fusing into one action.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full wheel, all four rounds, +1 per recognisable colour in round 4. Save the best round-3 rainbow line — it is secretly an excellent range sample.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Emotional colour wheel charts (search “emotional colour wheel”) — or make your own: 12 precise mood names on paper',
          'The promo actor’s colour-wheel warm-up habit: kabirsvoice.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Round 1 requires naming the colour in full words before reading. The skill is…',
        options: [
          'Naming speed — thinking speed — what sessions bill for',
          'Vocabulary size',
          'Memorising the wheel',
          'Breath control',
        ],
        answer: 0,
        explanation: 'From heard note to placed read in one breath.',
        concept: 'Colour reflex',
      },
      {
        kind: 'truefalse',
        question: 'Round 3 (colour change every phrase) is meant to sound natural and sellable.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Deliberately absurd, fully committed — the range gym, not a demo piece.',
        concept: 'Playful precision',
      },
      {
        kind: 'scenario',
        question: 'In round 4 your partner keeps naming the wrong colour. First thing to examine?',
        options: [
          'Whether the colour you intended had enough placement contrast to be heard',
          'Your partner’s listening skills',
          'The microphone distance',
          'The script’s wording',
        ],
        answer: 0,
        explanation: 'If it cannot be heard, it cannot be directed — contrast is the medium.',
        concept: 'Named delivery',
      },
    ],
    share: {
      hook: 'Sessions do not wait for pencil. Game day removes the thinking gap.',
      question: 'How many colours did the blind test get right?',
      posts: {
        reflective:
          'Game day, week 1 of Uneek Academy’s Voiceover II — the Colour Wheel Studio: spin-and-name, mid-take colour calls, a rainbow line, and the blind test. My blind-test score: 4/5. The surprise lesson: if a colour cannot be HEARD, it cannot be directed — placement contrast is the medium. Round 3 is secretly a range demo. The drill I ran: Round 1’s naming rule is the training: the colour must be named in FULL words (“heavy, sunlit, apologetic”) before any reading. If you remember one line: Sessions do not wait for pencil. How many colours did the blind test get right?',
        direct:
          'Day 6 of Uneek Academy’s Voiceover II: colour games — name the colour in full words, pivot on call, change colour every phrase, survive the blind test. Colour reflex is the product: heard note → placed read in one breath. +1 per recognisable colour. Do this today: Round 1’s naming rule is the training: the colour must be named in FULL words (“heavy, sunlit, apologetic”) before any reading. The day’s vocabulary, now mine to use: Colour reflex, Named delivery, Playful precision. If you remember one line: Sessions do not wait for pencil. How many colours did the blind test get right?',
        story:
          '“Wry, sunlit, forgiving” — five seconds to name, one second to deliver. Game day at Uneek Academy’s Voiceover II. By round 3 my one sentence cycled through colours every phrase like a drunk traffic light; by round 4 my partner named every colour but one. The thinking gap is closing. The ground covered today: Spin, name, and deliver. Today’s hands-on: Round 1’s naming rule is the training: the colour must be named in FULL words (“heavy, sunlit, apologetic”) before any reading. If you remember one line: Sessions do not wait for pencil. How many colours did the blind test get right?',
      },
    },
  },
  {
    id: 'voa-d07',
    month: 1,
    week: 1,
    day: 7,
    dayIndex: 7,
    type: 'review',
    title: 'Week 1 Recap: The Instrument, Deeper',
    duration: '30 min',
    summary:
      'Five ideas: the five rooms, read architecture, dynamic storytelling, placement fluency, subtext loading — plus the coloured-page method, now yours.',
    concepts: ['Week 1 synthesis'],
    tryOn:
      'Teach-back: explain the coloured-page method to someone in two minutes — margin assignments, subtext under, argument words, colour by beat. Then re-record week 1’s opening sentence and hear the difference.',
    reviewTopics: [
      'Five placements & colour on purpose',
      'Read architecture: subtext, phrasing, emphasis',
      'Dynamics & the emotional palette',
      'Placement fluency & the shift on air',
      'Subtext loading & the inner sentence',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'One week past the foundation, your instrument has an address system. Everything in voiceover now becomes a delivery problem — and you own the mail.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Five rooms — chest/throat/mask/twang/head, assigned not discovered (d1)',
          'Read architecture — subtext first, thought-breaks, argument words (d2)',
          'Dynamic storytelling — intensity without volume; colour naming (d3)',
          'Placement fluency — shifts on air; margin logic (d4)',
          'Subtext loading — inner sentences, the silent-ten (d5)',
        ],
      },
      {
        kind: 'text',
        title: 'The coloured page, in one sentence',
        body: 'A script prepared with margin letters, argument words, and one inner sentence per beat — so the take is delivery, not decision. That page is the week-1 artefact and the working professional’s habit.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The teach-back, plus one full coloured page prepared for next week’s character work — it will carry the voice-design lab.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Revisit the NT resonance + opening-the-voice pair as your standing warm-up: youtube.com — “National Theatre vocal warm-ups”',
          'Foundation course reference shelf (day 42 of Make Your Voice Work) still stands',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The coloured page method means…',
        options: [
          'Margin assignments + argument words + inner sentences — decision before take',
          'Highlighting the emotional lines in colour',
          'Printing scripts on coloured paper',
          'Adding colour effects in the mix',
        ],
        answer: 0,
        explanation: 'The week-1 artefact — delivery replaces decision.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Advanced work reduces the need for preparation once range is trained.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Advanced work moves preparation earlier — into the page.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A new note arrives mid-session: “more Tuesday”. Week 1’s answer is…',
        options: [
          'Translate the colour into placement + level + pace — one take, no debate',
          'Ask the director to define Tuesday',
          'Read everything louder and warmer',
          'Record many versions hoping one matches',
        ],
        answer: 0,
        explanation: 'Colour notes are actionable now — that was the whole point.',
        concept: 'Week 1 synthesis',
      },
    ],
    share: {
      hook: 'Your instrument now has an address system. Everything else is delivery.',
      question: 'What does your coloured page look like?',
      posts: {
        reflective:
          'Week 1 recap, Uneek Academy’s Voiceover II: five rooms of resonance, read architecture, dynamics as choreography, placement fluency, subtext loading. The artefact: my first coloured page — margin letters, argument words, inner sentences. The take that followed was delivery for the first time. Week 2: designing voices. The ground covered today: Five ideas: the five rooms, read architecture, dynamic storytelling, placement fluency, subtext loading — plus the coloured-page method, now yours. The day’s vocabulary, now mine to use: Week 1 synthesis. If you remember one line: Your instrument now has an address system. What does your coloured page look like?',
        direct:
          'Week 1 done (Voiceover II, Uneek Academy): the instrument deeper — placement as address, subtext as the invisible layer, intensity without volume, colour as direction. Advanced work moves preparation earlier: into the page. Week 2: voice design & dialects. What today covered, in one line: Five ideas: the five rooms, read architecture, dynamic storytelling, placement fluency, subtext loading — plus the coloured-page method, now yours. Do this today: Teach-back: explain the coloured-page method to someone in two minutes — margin assignments, subtext under, argument words, colour by beat. What does your coloured page look like?',
        story:
          '“Make it Tuesday.” A week ago that note would have broken me. Tonight I translated it into throat-level, plain warmth and delivered in one take. Week 1 of Uneek Academy’s Voiceover II. The instrument has an address system — and the mail runs on time. The ground covered today: Five ideas: the five rooms, read architecture, dynamic storytelling, placement fluency, subtext loading — plus the coloured-page method, now yours. Today’s working words: Week 1 synthesis — used, not just defined. If you remember one line: Your instrument now has an address system. What does your coloured page look like?',
      },
    },
  },
];
