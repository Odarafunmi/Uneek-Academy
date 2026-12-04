import type { Lesson } from '../lib/types';

/**
 * Voiceover: Make Your Voice Work — Week 2 (fully seeded).
 * The home studio: mic technique, room and gear, editing — then the
 * full recording pipeline practised from silence to exported file.
 */
export const voiceoverWeek2: Lesson[] = [
  {
    id: 'vo-d08',
    month: 1,
    week: 2,
    day: 8,
    dayIndex: 8,
    type: 'video',
    video: {
      youtubeId: 'JIhFueCHWck',
      title: 'How to Record Professional Voice Overs at Home',
      by: 'Home studio practice',
      note: 'Mic distance, plosive control, gain staging, and monitoring — the four habits that make a bedroom sound like a booth.',
    },
    title: 'Mic Technique: Distance, Plosives & Gain',
    duration: '30 min',
    summary:
      'The microphone is not a talent detector — it is a distance-and-pressure translator. Learn the four controls that make clean takes possible.',
    concepts: ['Proximity & off-axis', 'Plosive control', 'Gain staging'],
    reflection:
      'Which of the four controls (distance, angle, pop filter, gain) made the biggest difference in your test takes today?',
    tryOn:
      'Run the distance test: record one sentence at three distances from the mic — “fist”, “shaka” (thumb-to-pinky span), and too close. Listen for when the voice gets “radio” (proximity bass), when it sounds thin, and when breaths and plosives spike. Note your sweet spot.',
    cards: [
      {
        kind: 'hook',
        body: 'Here is the industry’s dirty secret: the biggest sonic difference between a beginner and a pro is about eight inches of air and a deliberate angle.',
      },
      {
        kind: 'text',
        title: 'Distance and the proximity effect',
        body: 'Closer to the mic means more bass — the proximity effect. A fist-to-shaka distance (roughly 15–25 cm) is the everyday starting point: full without booming. Too far and the room enters the take; too close and every breath becomes weather. Distance is a creative dial too — one step in for intimacy, one step out for authority.',
      },
      {
        kind: 'definition',
        title: 'Plosives & off-axis reading',
        body: 'Plosives are the blasts from “p”, “b”, “t” sounds that hit the capsule like small storms. Defences: a pop filter (or a pen in front of the mic as a field trick), and reading slightly off-axis — aim your mouth just past the mic, not into it. The voice still arrives; the blasts do not.',
      },
      {
        kind: 'definition',
        title: 'Gain staging',
        body: 'Gain is how loudly the interface listens. Too high and peaks distort (digital distortion is forever); too low and the noise floor rises when you normalise. Aim for peaks around −12 to −6 dB while reading at performance volume. Set it once, test loud words (“STOP!”), then leave it alone.',
      },
      {
        kind: 'list',
        title: 'Monitoring: the Lombard habit',
        items: [
          'Wear headphones while recording — always. You need to hear exactly what the mic hears.',
          'Lane & Tranel (1971): speakers unconsciously raise their voice in noise (the Lombard sign) — headphones keep you calibrated.',
          'Headphones also reveal mouth noise, chair squeaks, and page turns you would otherwise discover in editing.',
        ],
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: distance test (10), plosive sentences with and without filter/angle (10), gain test with one shouted word (5), listen-back notes (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Lane & Tranel (1971), the Lombard sign: doi.org/10.1044/jshr.1404.677',
          'Audacity documentation on recording levels (free): manual.audacityteam.org',
          'Home-studio comparison for every budget: youtube.com watch?v=e8khYW1x4Ag',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The proximity effect means…',
        options: [
          'Moving closer to the mic adds bass to the voice',
          'The mic picks up the room more when close',
          'Volume rises when you lean in',
          'Proximity causes digital distortion',
        ],
        answer: 0,
        explanation: 'Bass grows with closeness — a dial for intimacy, a hazard for boom.',
        concept: 'Proximity & off-axis',
      },
      {
        kind: 'truefalse',
        question: 'Reading slightly off-axis (aiming just past the mic) helps control plosives.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The voice still arrives; the blasts go past the capsule.',
        concept: 'Plosive control',
      },
      {
        kind: 'scenario',
        question: 'Your take clips (“STOP!” distorts). What should change?',
        options: [
          'Lower the interface gain before recording — digital distortion cannot be undone',
          'Turn the word down in editing',
          'Say the word more quietly and hope',
          'Record in a different app',
        ],
        answer: 0,
        explanation: 'Gain staging happens before the take — peaks around −12 to −6 dB.',
        concept: 'Gain staging',
      },
    ],
    share: {
      hook: 'Eight inches of air and a deliberate angle — that is most of the “studio sound”.',
      question: 'Which control made the biggest difference in your test takes?',
      posts: {
        reflective:
          'Day 8 of Uneek Academy’s voiceover course: mic technique. Distance test (fist → shaka → too close) showed me where my voice stops being thin and starts booming. Off-axis plus a pop filter killed my plosives. And the Lombard science: wear headphones, stay calibrated. The mic is not a talent detector — it is a distance-and-pressure translator. The day’s vocabulary, now mine to use: Proximity & off-axis, Plosive control, Gain staging. The short version: Eight inches of air and a deliberate angle — that is most of the “studio sound”. Which control made the biggest difference in your test takes?',
        direct:
          'Bedroom to booth in three dials: distance (15–25 cm), angle (slightly off-axis), and gain (peaks −12 to −6 dB). Day 8 of Uneek Academy’s voiceover course — plus headphone monitoring backed by 1971 speech science. My sweet spot is one shaka span away. What is yours? Today’s territory, mapped: The microphone is not a talent detector — it is a distance-and-pressure translator. Do this today: Run the distance test: record one sentence at three distances from the mic — “fist”, “shaka” (thumb-to-pinky span), and too close. The day’s vocabulary, now mine to use: Proximity & off-axis, Plosive control, Gain staging.',
        story:
          'The biggest difference between a beginner’s recording and a pro’s is not the microphone. It is about eight inches of air and a deliberate angle. Day 8 of Uneek Academy’s voiceover course: I recorded one sentence at three distances and heard the whole truth about my technique in ninety seconds. Today’s territory, mapped: The microphone is not a talent detector — it is a distance-and-pressure translator. My try-on: Run the distance test: record one sentence at three distances from the mic — “fist”, “shaka” (thumb-to-pinky span), and too close. Which control made the biggest difference in your test takes?',
      },
    },
  },
  {
    id: 'vo-d09',
    month: 1,
    week: 2,
    day: 9,
    dayIndex: 9,
    type: 'video',
    video: {
      youtubeId: 'e8khYW1x4Ag',
      title: 'Home VO Studio Setup For Beginners',
      by: 'Home studio practice',
      note: 'What to buy (and not buy) first — mics, interfaces, acoustic treatment, and where the noise actually comes from.',
    },
    title: 'The Studio in Your Room',
    duration: '30 min',
    summary:
      'The good news: your first studio is mostly free. The honest news: the room matters more than the mic. Budget, noise floor, and what to fix first.',
    concepts: ['Noise floor', 'Room treatment', 'USB vs XLR'],
    reflection:
      'List the three noisiest things in your recording space right now. Which can you switch off, which can you avoid, and which must you record around?',
    tryOn:
      'Do the silence test: record 30 seconds of pure room — no talking. Put on headphones and listen at volume. Make a “noise inventory”: fridge, fan, traffic, computer hum. Then record the same 30 seconds with one improvement (closet, blanket, time of day). Compare the two files.',
    cards: [
      {
        kind: 'hook',
        body: 'You cannot edit out a refrigerator. Beginners buy microphones; professionals quiet rooms.',
      },
      {
        kind: 'text',
        title: 'Noise floor: the invisible gatekeeper',
        body: 'The noise floor is the hiss and hum under every take. Clients and platforms (ACX for audiobooks, most studios) set maximum noise-floor standards — fail them and the file is rejected no matter how good the read was. The discipline: find the noise first (silence test), eliminate what you can (switch off, wait, move), then treat what remains.',
      },
      {
        kind: 'list',
        title: 'Room treatment, cheapest first',
        items: [
          'Soft mass around you: clothes, blankets, duvets — a closet full of clothes is a genuine vocal booth.',
          'Kill the hard parallel surfaces first: a bookshelf beats a bare wall; a rug beats a floor.',
          'Reflection filters and foam are last, not first — mass and softness do the work.',
          'Desk stability matters: a wobbling desk is a rumble generator; a towel under the mic kills table thumps.',
        ],
      },
      {
        kind: 'definition',
        title: 'USB vs XLR — the honest version',
        body: 'USB mics plug straight into the computer: one purchase, immediate results, great for learning and even paid work. XLR mics route through an audio interface: more upgrade paths, better preamps, standard for studios. Neither beats a quiet room. Start where your budget is; upgrade when the room is solved and the work demands it.',
      },
      {
        kind: 'story',
        title: 'The $0 booth',
        body: 'A working narrator’s first audiobook contract was recorded in a wardrobe, blankets over the door, laptop on a stool outside the cubicle. The ACX check passed on the first try. The engineer who reviewed it said only: “Good room.” It cost nothing but attention.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: silence test and noise inventory (10), one room improvement (5), second silence test and comparison (5), gear notes for later (10). Save both silence files — they are the baseline of your studio story.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Audacity’s free audiobook mastering guide (the processing chain clients expect): support.audacityteam.org',
          'ACX technical requirements (the industry noise-floor benchmark): acx.com/help',
          'LibriVox recording guide — room and gear in volunteer-friendly language: librivox.org/about-recording/',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What is the “noise floor”?',
        options: [
          'The constant hiss and hum beneath every recording',
          'The quietest part of your script',
          'The mic’s maximum volume',
          'The cost of the cheapest usable setup',
        ],
        answer: 0,
        explanation: 'Clients set noise-floor standards — find it and fix it before recording.',
        concept: 'Noise floor',
      },
      {
        kind: 'truefalse',
        question: 'A closet full of clothes can be a legitimate vocal booth.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Soft mass is the core of acoustic treatment — the $0 booth is real.',
        concept: 'Room treatment',
      },
      {
        kind: 'scenario',
        question: 'You have $100 and a noisy bedroom. What is the best first spend?',
        options: [
          'Solve the noise first — soft mass and a quiet time of day cost little; the mic is not the problem',
          'The best USB mic you can afford',
          'Acoustic foam tiles for one wall',
          'A better editing program',
        ],
        answer: 0,
        explanation: 'You cannot edit out a refrigerator — room beats gear every time.',
        concept: 'USB vs XLR',
      },
    ],
    share: {
      hook: 'You cannot edit out a refrigerator. Quiet the room before you buy the mic.',
      question: 'What was on your noise inventory today?',
      posts: {
        reflective:
          'Day 9 of Uneek Academy’s voiceover course: the silence test. Thirty seconds of pure room, headphones at volume — my fridge, my ceiling fan, and a distant generator all introduced themselves. One improvement later (fan off, blanket over the hard wall), the second file was a different studio. The $0 booth is real: mass and softness first, mics later. Today’s territory, mapped: The good news: your first studio is mostly free. My try-on: Do the silence test: record 30 seconds of pure room — no talking. The short version: You cannot edit out a refrigerator. What was on your noise inventory today?',
        direct:
          'Building a home voiceover studio? Day 9 of Uneek Academy’s voiceover course: noise floor first, room treatment second, gear third. USB mics genuinely work; closets genuinely work; acoustic foam is last, not first. Do the 30-second silence test tonight — you will hear exactly what your recordings are standing on. Do this today: Do the silence test: record 30 seconds of pure room — no talking. Names matter: Noise floor, Room treatment, USB vs XLR are working words now, not just definitions. The short version: You cannot edit out a refrigerator. What was on your noise inventory today?',
        story:
          'A narrator’s first audiobook was recorded in a wardrobe, blankets over the door, laptop on a stool outside. The ACX check passed first try. The engineer’s whole review: “Good room.” Day 9 of Uneek Academy’s voiceover course. The studio in your room is mostly free — and it starts with thirty seconds of silence. What today covered, in one line: The good news: your first studio is mostly free. The day’s vocabulary, now mine to use: Noise floor, Room treatment, USB vs XLR. The short version: You cannot edit out a refrigerator. What was on your noise inventory today?',
      },
    },
  },
  {
    id: 'vo-d10',
    month: 1,
    week: 2,
    day: 10,
    dayIndex: 10,
    type: 'video',
    video: {
      youtubeId: 'vlzOb4OLj94',
      title: 'Getting started with Audacity',
      by: 'Audacity (open source)',
      note: 'The free, open-source editor that runs the voiceover world’s entry level — record, edit, export.',
    },
    title: 'Editing: Clean Takes in Audacity',
    duration: '30 min',
    summary:
      'Editing is not fixing bad reads — it is presenting good ones. The minimal professional chain: trim, clean, level, export.',
    concepts: ['Editing hygiene', 'Noise reduction', 'Export specs'],
    reflection:
      'What is one thing you will now always fix in editing — and one thing you refuse to edit (because it must be right in the take)?',
    tryOn:
      'Import a short take and run the minimal chain: trim silence at the ends, remove one noise (click, breath, page turn), apply gentle noise reduction from a room-tone sample, normalise to −3 dB. Export a WAV and an MP3. Play both — hear what the format does.',
    cards: [
      {
        kind: 'hook',
        body: 'The editing rule that saves careers: edit the performance, never the voice. If it sounded wrong, it was wrong — fix it in the take.',
      },
      {
        kind: 'text',
        title: 'The minimal professional chain',
        body: 'Four steps in order: (1) trim — tight but not surgical: a breath before a phrase is human; (2) clean — click, pop, chair, page-turn removal; (3) noise reduction — sample the room tone, reduce gently (over-reduction creates underwater artefacts); (4) level — normalise or compress lightly so every word is audible at the client’s spec.',
      },
      {
        kind: 'definition',
        title: 'Noise reduction — how not to ruin a take',
        body: 'Noise reduction learns the noise from a second of pure room tone (your day-9 silence file!) and subtracts it. Gentle settings (6–12 dB reduction) keep the voice natural. Aggressive settings make speech swim. Fix the room first; reduce second. The best noise reduction is the one you barely need.',
      },
      {
        kind: 'list',
        title: 'Export specs worth memorising',
        items: [
          'WAV 48 kHz / 24-bit — the universal delivery format for video and studio work.',
          'MP3 192 kbps or higher — for quick shares and some auditions.',
          'Audiobook (ACX/Audible): MP3, 192 kbps constant, noise floor ≤ −60 dB, peaks ≤ −3 dB.',
          'Name files like a professional: Project_Read_Date_Take.wav.',
        ],
      },
      {
        kind: 'example',
        title: 'The ACX-Check habit',
        items: [
          'Install the free ACX-Check plugin (search “ACX-Check Audacity” on the Audacity wiki).',
          'Run it on every audition file — it tests noise floor, peaks, and RMS in one click.',
          'Even if you never record an audiobook, it is the fastest honest audit of your chain.',
        ],
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: import take (2), trim (5), clean + noise reduction (10), level + export both formats (8), listen-back notes (5). Keep the folder of finished files — practice work that sounds delivered is a portfolio seed.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Audacity (free and open source): audacityteam.org — manual: manual.audacityteam.org',
          'Audacity audiobook mastering guide: support.audacityteam.org',
          'ACX-Check plugin download: Audacity wiki — search “ACX-Check”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What does noise reduction learn the noise from?',
        options: [
          'A sample of pure room tone from the same recording',
          'The loudest part of the take',
          'A preset built into the software',
          'The quietest spoken word',
        ],
        answer: 0,
        explanation: 'That is why the silence test has a second life in editing.',
        concept: 'Noise reduction',
      },
      {
        kind: 'truefalse',
        question: 'Aggressive noise reduction is safest for audition files.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Over-reduction makes speech swim — gentle 6–12 dB, room solved first.',
        concept: 'Editing hygiene',
      },
      {
        kind: 'scenario',
        question: 'A take has a stumbled word in the middle. What is the professional fix?',
        options: [
          'Punch in (re-record just the line) or redo the take — fix it in performance, not editing surgery',
          'Cut and splice the syllables until they match',
          'Pitch-shift the stumble to hide it',
          'Leave it — editing is only for noise',
        ],
        answer: 0,
        explanation: 'Edit the performance, never the voice.',
        concept: 'Export specs',
      },
    ],
    share: {
      hook: 'Edit the performance, never the voice.',
      question: 'What will you always fix in editing — and never?',
      posts: {
        reflective:
          'Day 10 of Uneek Academy’s voiceover course: Audacity, the open-source workhorse. Trim, clean, gentle noise reduction from a room-tone sample, level, export WAV + MP3. My first normalised file sounded “delivered” for the first time. The rule I am keeping: edit the performance, never the voice — if it sounded wrong, it was wrong in the take. Today’s territory, mapped: Editing is not fixing bad reads — it is presenting good ones. Today’s hands-on: Import a short take and run the minimal chain: trim silence at the ends. What will you always fix in editing — and never?',
        direct:
          'Editing 101 for voiceover (Day 10, Uneek Academy): trim → clean → gentle noise reduction → level → export. Free tools, professional chain: Audacity + the ACX-Check plugin. Export WAV 48/24 for studio work, MP3 192 for auditions. And the golden rule — if it sounded wrong, it was wrong. Fix it in the take. Today’s territory, mapped: Editing is not fixing bad reads — it is presenting good ones. The mission today: Import a short take and run the minimal chain: trim silence at the ends. What will you always fix in editing — and never?',
        story:
          'My first edited file: I tried to polish a stumble into confidence. It swam. The lesson from Uneek Academy’s voiceover course day 10 — “edit the performance, never the voice” — sent me back to re-record one line. Thirty seconds of re-take beat thirty minutes of surgery. That is the whole craft in one lesson. Today’s territory, mapped: Editing is not fixing bad reads — it is presenting good ones. The drill I ran: Import a short take and run the minimal chain: trim silence at the ends. What will you always fix in editing — and never?',
      },
    },
  },
  {
    id: 'vo-d11',
    month: 1,
    week: 2,
    day: 11,
    dayIndex: 11,
    type: 'interactive',
    title: 'Practice: Mic Drills (The Booth Gym)',
    duration: '30 min',
    summary:
      'Technique becomes instinct only through reps. Today’s gym session: distance shifts, level control, and movement that does not ruin the take.',
    concepts: ['Consistent level', 'Dynamic control', 'Booth stillness'],
    exercise:
      'Record the drill set below as one continuous session. Rules: one take per drill, keep every file. On playback, score each drill 1–5 for consistency. The goal is not brilliance — it is the same voice in the same place every time.',
    tryOn:
      'The “do not move” test: record a paragraph while deliberately swivelling in your chair. Listen to the level and tone wander. Then record it again sitting still (only your face and breath moving). The difference is why booth discipline exists.',
    cards: [
      {
        kind: 'hook',
        body: 'Studio engineers have a word for takes that wander around the microphone: “editing”. They would rather not.',
      },
      {
        kind: 'list',
        title: 'Drill 1 — Distance intervals',
        items: [
          'Read one sentence at three distances without changing volume.',
          'Harder: shift distance mid-sentence and keep the level even.',
          'Why it matters: clients cut takes together — consistency is editability.',
        ],
      },
      {
        kind: 'list',
        title: 'Drill 2 — The loud-soft ladder',
        items: [
          'Read a paragraph from whisper-intent to announcement — never actually shouting.',
          'Listen: did the voice distort, or the room change? Both are information.',
          'Voiceover rarely needs volume; it always needs dynamic control.',
        ],
      },
      {
        kind: 'list',
        title: 'Drill 3 — Booth stillness',
        items: [
          'One paragraph seated still: face and breath move, body does not.',
          'One paragraph with deliberate chair-swivel chaos — listen to the damage.',
          'Note the two habits that leak into your reads (leaning, rocking, page-flip).',
        ],
      },
      {
        kind: 'definition',
        title: 'Consistent level',
        body: 'Every word delivered at the same apparent loudness — the deliverable editors love. It comes from support (week 1), distance discipline (week 2), and the habit of checking levels in headphones while reading, not after.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: warm-up (5), three drills × two rounds (18), playback scoring (7). Write down your two leak habits — tomorrow’s pipeline will test them.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'National Theatre bodywork warm-up (posture feeds stillness): youtube.com watch?v=Tc-_hoG4nec',
          'More mic drills from the home-studio community: search “voiceover mic technique drills” on YouTube',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Why do editors love consistent-level takes?',
        options: [
          'Cuts between takes join seamlessly — consistency is editability',
          'They are louder and sell better',
          'They need less noise reduction',
          'Consistent takes compress better',
        ],
        answer: 0,
        explanation: 'Clients stitch takes together — the seam must not show.',
        concept: 'Consistent level',
      },
      {
        kind: 'truefalse',
        question: 'Booth stillness means no facial expression.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Face and breath move freely — the body stays put so tone stays put.',
        concept: 'Booth stillness',
      },
      {
        kind: 'scenario',
        question: 'Your loud-soft ladder distorted on the loud rung. What failed?',
        options: [
          'Gain staging or shouting instead of supported intensity',
          'The microphone was too cheap',
          'The room is too small',
          'Dynamic reads always distort at home',
        ],
        answer: 0,
        explanation: 'Voiceover needs dynamic control, not volume — and headroom set before.',
        concept: 'Dynamic control',
      },
    ],
    share: {
      hook: 'Consistency is editability. The seam between takes must not show.',
      question: 'What are your two leak habits?',
      posts: {
        reflective:
          'Day 11 of Uneek Academy’s voiceover course — the booth gym: distance intervals, a loud-soft ladder (intensity without shouting), and the swivel test. My leak habits: leaning in on important words and rocking on laughs. Playback scored my consistency 2/5 → 4/5 across the session. Editors do not want brilliance; they want the same voice in the same place every time. Today’s territory, mapped: Technique becomes instinct only through reps. Today’s hands-on: The “do not move” test: record a paragraph while deliberately swivelling in your chair. The short version: Consistency is editability. What are your two leak habits?',
        direct:
          'Voiceover mic drills (Day 11, Uneek Academy): same voice, same place, every take. Distance intervals without volume change; loud-soft ladders with support, not shouting; booth stillness with a living face. Score yourself 1–5 on consistency — that number is what you are actually training. The ground covered today: Technique becomes instinct only through reps. The mission today: The “do not move” test: record a paragraph while deliberately swivelling in your chair. Names matter: Consistent level, Dynamic control, Booth stillness are working words now, not just definitions. The short version: Consistency is editability. What are your two leak habits?',
        story:
          'I recorded a paragraph while swivelling in my chair, then sat still and did it again. The first file wandered like a phone call; the second sounded like a studio. Day 11 of Uneek Academy’s voiceover course. Booth discipline is not stiffness — it is giving the listener nothing to notice but the words. Today’s territory, mapped: Technique becomes instinct only through reps. My try-on: The “do not move” test: record a paragraph while deliberately swivelling in your chair. Today’s working words: Consistent level, Dynamic control, Booth stillness — used, not just defined. What are your two leak habits?',
      },
    },
  },
  {
    id: 'vo-d12',
    month: 1,
    week: 2,
    day: 12,
    dayIndex: 12,
    type: 'interactive',
    title: 'Practice: Your First Full Take (Silence to File)',
    duration: '30 min',
    summary:
      'The complete pipeline in one session: warm-up, room check, read, edit, deliver. A 30-second finished file that sounds delivered.',
    concepts: ['Session workflow', 'Deliverable standards', 'The finish habit'],
    exercise:
      'Deliver one finished 30-second file: warm up (5 min), silence test (2), record a 30-second ad script — 3 takes, pick the best (10), edit to spec (8), export and name it properly (3), one listen-through (2). The file is the deliverable; everything else is process.',
    tryOn:
      'The pick-one-take rule: after your three takes, choose ONE using only this question — “which take would I send if this were real?” Do not splice. Deciding is today’s real skill.',
    cards: [
      {
        kind: 'hook',
        body: 'Talent gets you to the booth. Workflow gets you out of it with a file someone can actually use.',
      },
      {
        kind: 'list',
        title: 'The pipeline (memorise the shape)',
        items: [
          'Warm up — five minutes, every session, no exceptions (d3).',
          'Room check — thirty seconds of silence; if the room is loud, stop and fix (d9).',
          'Record — three takes maximum today; headphones on (d8).',
          'Pick one — the “which would I send?” question; no splicing (today’s skill).',
          'Edit to spec — trim, clean, gentle reduction, level (d10).',
          'Deliver — proper file name, format per the brief, one final listen.',
        ],
      },
      {
        kind: 'definition',
        title: 'Deliverable standards',
        body: 'A file is “delivered” when: the noise floor is inaudible at normal volume, peaks do not clip, every word is audible, the name follows a professional convention, and the format matches the brief. None of this is taste — it is the contract between your file and their deadline.',
      },
      {
        kind: 'example',
        title: 'Today’s script (30 seconds, conversational)',
        items: [
          '“There is a moment in every morning when the house is still yours. No traffic, no screens — just the kettle and the light. That is the moment our tea was made for. Slow mornings, properly brewed. Find your blend at Harbour and Steep.”',
          'Read it once for sense, once for sound, once for the person you are talking to.',
        ],
      },
      {
        kind: 'text',
        title: 'The finish habit',
        body: 'Unfinished practice teaches finishing poorly. A tiny deliverable — one named, exported, spec-passing file — per practice day builds the muscle clients actually pay for: someone who finishes. Your folder of finished files is now a portfolio in progress.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The timer is the tutor: 30 minutes, full pipeline, one finished file named “HarbourSteep_30s_Date_Take1.wav”. If you finish early, do the pick-one-take exercise again with last week’s cold reads.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Voices.com sample scripts (more 30-second practice material with style specs): voices.com/blog',
          'ACX submission checklist (deliverable standards in their strictest form): acx.com/help',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Today’s “pick one take” rule trains…',
        options: [
          'Decisive professional judgement — the “which would I send?” muscle',
          'Editing speed',
          'Memorisation',
          'Mic technique',
        ],
        answer: 0,
        explanation: 'Deciding is a skill — splicing around decisions is avoidance.',
        concept: 'Session workflow',
      },
      {
        kind: 'truefalse',
        question: 'A “delivered” file is one that sounds good at normal volume.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Delivered = noise floor inaudible, no clipping, all words audible, correct name and format.',
        concept: 'Deliverable standards',
      },
      {
        kind: 'scenario',
        question: 'You finish the edit 10 minutes early. What is the best use of the time?',
        options: [
          'Run the pick-one-take exercise on an earlier read — more finishing reps',
          'Add reverb to make the file special',
          'Record five more takes of the same script',
          'Stop — practice should not exceed its schedule',
        ],
        answer: 0,
        explanation: 'The finish habit compounds — more completed decisions, more skill.',
        concept: 'The finish habit',
      },
    ],
    share: {
      hook: 'Talent gets you to the booth. Workflow gets you out with a usable file.',
      question: 'What did the “which would I send?” question reveal about your takes?',
      posts: {
        reflective:
          'Day 12 of Uneek Academy’s voiceover course: my first complete pipeline — warm-up, silence check, three takes, pick ONE (no splicing), edit to spec, export with a real filename. The deliverable: a 30-second ad for a fictional tea brand that sounds delivered. The pick-one question is harder than editing around the decision — and it is the actual job. Today’s territory, mapped: The complete pipeline in one session: warm-up, room check, read, edit, deliver. The day’s vocabulary, now mine to use: Session workflow, Deliverable standards, The finish habit. What did the “which would I send?” question reveal about your takes?',
        direct:
          'First full voiceover take, start to finish (Day 12, Uneek Academy): warm up → room check → 3 takes → pick one → trim/clean/level → export WAV with a professional name. Thirty seconds of finished audio beats thirty minutes of almost. The finish habit is what clients pay for. Today’s territory, mapped: The complete pipeline in one session: warm-up, room check, read, edit, deliver. Names matter: Session workflow, Deliverable standards, The finish habit are working words now, not just definitions. The short version: Talent gets you to the booth. What did the “which would I send?” question reveal about your takes?',
        story:
          '“Which take would I send if this were real?” Day 12 of Uneek Academy’s voiceover course forced one decision instead of infinite splicing. Take 2 won — not the cleanest, the truest. Exported, named, done. A tiny finished file, and the first time my practice folder looked like a portfolio. Today’s hands-on: The pick-one-take rule: after your three takes, choose ONE using only this question — “which take would I send if this were real?” Do not splice. If you remember one line: Talent gets you to the booth. What did the “which would I send?” question reveal about your takes?',
      },
    },
  },
  {
    id: 'vo-d13',
    month: 1,
    week: 2,
    day: 13,
    dayIndex: 13,
    type: 'interactive',
    title: 'Game Day: The Sound Lab',
    duration: '30 min',
    summary:
      'Four playful experiments that train the ear: sound effects with your mouth, reverb hunting, whisper worlds, and the noise detective.',
    concepts: ['Ear training', 'Sound design basics', 'Playful precision'],
    exercise:
      'Run all four labs below in 30 minutes and save at least one result from each. The ear is the instrument behind the instrument — today it gets its own gym.',
    tryOn:
      'The Sound Effect Challenge with a partner twist: name ten sounds and try to make them with only your mouth and one household object. This is how game and animation audio adventures begin.',
    cards: [
      {
        kind: 'hook',
        body: 'Before a single plugin existed, actors made storms with rice in a drum and horses with coconut shells. Your mouth is the original sound library.',
      },
      {
        kind: 'list',
        title: 'Lab 1 — Mouth Foley (sound effects challenge)',
        items: [
          'Ten sounds, mouth and one household object only: rain, fire, footsteps, door creak, bird, sword, train, crowd, heartbeat, explosion.',
          'Record three of them into a phone note as “effects stems”.',
          'Game designers call this Foley; voice actors call it Tuesday.',
        ],
      },
      {
        kind: 'list',
        title: 'Lab 2 — Whisper worlds',
        items: [
          'Whisper a secret in three spaces: a closet, a tiled bathroom, outdoors.',
          'Listen to how the space rewrites the same whisper.',
          'The lesson: your recording space is always “performing too”.',
        ],
      },
      {
        kind: 'list',
        title: 'Lab 3 — Reverb hunt',
        items: [
          'Clap once in five different spaces (hallway, stairwell, bathroom, car, small room).',
          'Record the claps and listen to how long the sound stays (that is reverb time).',
          'Dry spaces (closets) are for clean voice; lively spaces are for effect — know which you are in.',
        ],
      },
      {
        kind: 'list',
        title: 'Lab 4 — Noise detective',
        items: [
          'Record 20 seconds of your room and hunt the noises: identify and count every sound.',
          'Bonus round: name the frequency family — hum (low), hiss (high), click (transient).',
          'The detective ear is what makes editing fast and setups quiet.',
        ],
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The only rule: play. Save one file per lab. Your sound-effects stems folder has started — game day artefacts become demo material later.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Freesound — Creative Commons effects library (study how pros make the same sounds): freesound.org',
          'BBC Sound Effects — RemArc licence for personal/educational use: bbc.co.uk/soundeffects',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What does the reverb hunt teach?',
        options: [
          'How a space rewrites sound — dry spaces for clean voice, lively ones for effect',
          'How to add reverb in software',
          'Which rooms are cheapest to treat',
          'How claps replace microphones',
        ],
        answer: 0,
        explanation: 'Your recording space is always performing too.',
        concept: 'Ear training',
      },
      {
        kind: 'truefalse',
        question: 'Mouth-made sound effects are a real professional skill in games and animation.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Foley and vocal effects are part of the working voice actor’s kit.',
        concept: 'Sound design basics',
      },
      {
        kind: 'scenario',
        question: 'The noise detective finds a low hum in every recording. First move?',
        options: [
          'Track the hum to its source (fridge, computer, mains) and eliminate it at the source',
          'Increase noise reduction to maximum',
          'Speak louder over it',
          'Accept it — all rooms hum',
        ],
        answer: 0,
        explanation: 'Detective work beats reduction — elimination at the source.',
        concept: 'Playful precision',
      },
    ],
    share: {
      hook: 'Your mouth is the original sound library. Today we played its whole catalogue.',
      question: 'Which lab changed how you hear your own space?',
      posts: {
        reflective:
          'Game day, week 2 of Uneek Academy’s voiceover course — the Sound Lab: mouth Foley (I made rain with rice and a drum — chef’s kiss), whisper worlds, a reverb hunt across five spaces, and noise detective. I can hear my room differently now: the hallway has a 2-second tail, my closet is bone dry. Ear training in disguise. Today’s territory, mapped: Four playful experiments that train the ear: sound effects with your mouth, reverb hunting, whisper worlds, and the noise detective. The short version: Your mouth is the original sound library. Which lab changed how you hear your own space?',
        direct:
          'Day 13 of Uneek Academy’s voiceover course is game day: make rain with rice, whisper in five spaces, clap-hunt reverb, detect noise by frequency. Sounds silly; it is exactly how game and animation audio gets made — and how quiet studios get built. Your ears are the instrument behind the instrument. What today covered, in one line: Four playful experiments that train the ear: sound effects with your mouth, reverb hunting, whisper worlds, and the noise detective. The day’s vocabulary, now mine to use: Ear training, Sound design basics, Playful precision. Which lab changed how you hear your own space?',
        story:
          'Actors used to make storms with rice in a drum and horses with coconut shells. Today’s game day at Uneek Academy: ten mouth-made sound effects, a reverb hunt, and a noise detective round. My closet is bone dry and my stairwell sings. The ear got its own gym — and it needed one. The drill I ran: The Sound Effect Challenge with a partner twist: name ten sounds and try to make them with only your mouth and one household object. The short version: Your mouth is the original sound library. Which lab changed how you hear your own space?',
      },
    },
  },
  {
    id: 'vo-d14',
    month: 1,
    week: 2,
    day: 14,
    dayIndex: 14,
    type: 'review',
    title: 'Week 2 Recap: The Studio in Your Room',
    duration: '30 min',
    summary:
      'Five ideas: proximity and plosives, noise floors, gentle reduction, consistency, and the finish habit — plus an honest studio audit.',
    concepts: ['Week 2 synthesis'],
    tryOn:
      'Do the studio audit: silence test, distance test, and one finished file walk-through — are you within deliverable standards? Write your studio’s current one-line verdict and its one next upgrade.',
    reviewTopics: [
      'Mic technique: distance, plosives, gain, monitoring',
      'Noise floor & room treatment',
      'Editing hygiene & export specs',
      'Consistent level & booth stillness',
      'The full session pipeline',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'A week ago the microphone was an oracle. Now it is a tool — and the room around it is a decision you control.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Mic technique — distance dials, off-axis plosive control, gain staged before the take, headphones always (d8)',
          'Noise floor — find it first; soft mass and quiet hours beat any gear (d9)',
          'Editing hygiene — trim, clean, gentle reduction; fix performances in takes (d10)',
          'Consistency — same voice, same place; stillness with a living face (d11)',
          'The pipeline — warm-up to delivered file, and the pick-one-take rule (d12)',
        ],
      },
      {
        kind: 'text',
        title: 'The studio verdict',
        body: 'Your studio is not a room — it is a chain: quiet room → clean take → gentle edit → correct export. Any weak link is audible. This week you built the whole chain once; next week you put voices in it.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The audit, plus one promise to future-you: write the single next upgrade your studio needs (a pop filter? a closet reorganisation? a better chair?) and when you will make it.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Audacity mastering guide — re-read after a week of real files: support.audacityteam.org',
          'ACX technical specs as your standing benchmark: acx.com/help',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'What is the studio “chain” that must be strong in every link?',
        options: [
          'Quiet room → clean take → gentle edit → correct export',
          'Expensive mic → loud voice → many takes → fast upload',
          'Warm-up → script → audience → applause',
          'Recording → publishing → marketing → feedback',
        ],
        answer: 0,
        explanation: 'Any weak link is audible.',
        concept: 'Week 2 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'After two weeks, the microphone should feel like an oracle whose verdicts you must accept.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'It is a tool with four dials you now control.',
        concept: 'Week 2 synthesis',
      },
      {
        kind: 'scenario',
        question: 'Your silence test is clean but your takes sound thin. What is the first check?',
        options: [
          'Distance — too far from the mic (and possibly gain too low)',
          'Buy a condenser mic',
          'Add bass in editing',
          'The room needs foam',
        ],
        answer: 0,
        explanation: 'Thin usually means far — return to the distance test.',
        concept: 'Week 2 synthesis',
      },
    ],
    share: {
      hook: 'Your studio is a chain: quiet room, clean take, gentle edit, correct export.',
      question: 'What is your studio’s one next upgrade?',
      posts: {
        reflective:
          'Week 2 recap, Uneek Academy’s voiceover course: the studio in my room is a chain I can now build end to end — quiet room, distance-tested take, gentle edit, exported WAV. Studio audit verdict: “thin but clean — move one shaka closer.” The microphone is no longer an oracle; it is four dials. Week 3: commercials — selling with honesty. The drill I ran: Do the studio audit: silence test, distance test, and one finished file walk-through — are you within deliverable standards. Today’s working words: Week 2 synthesis — used, not just defined. What is your studio’s one next upgrade?',
        direct:
          'Week 2 done (Uneek Academy, voiceover): mic technique, noise floors, Audacity to spec, booth discipline, and my first finished take pipeline. It turns out “studio quality” is not a purchase — it is a chain of decisions. Auditing my room this weekend: silence test + distance test + one delivered file. What today covered, in one line: Five ideas: proximity and plosives, noise floors, gentle reduction, consistency, and the finish habit — plus an honest studio audit. If you remember one line: Your studio is a chain: quiet room, clean take, gentle edit, correct export. What is your studio’s one next upgrade?',
        story:
          'Two weeks ago I recorded a stranger’s voice on my phone and winced. Tonight my studio audit says: “thin but clean — one shaka closer.” Week 2 of Uneek Academy’s voiceover course. The room is quiet, the files are named, the finish habit is real. Next week we sell things with honesty. What today covered, in one line: Five ideas: proximity and plosives, noise floors, gentle reduction, consistency, and the finish habit — plus an honest studio audit. The short version: Your studio is a chain: quiet room, clean take, gentle edit, correct export. What is your studio’s one next upgrade?',
      },
    },
  },
];
