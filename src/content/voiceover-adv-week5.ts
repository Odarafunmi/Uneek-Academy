import type { Lesson } from '../lib/types';

/**
 * Voiceover II: Intermediate to Advanced — Week 5 (fully seeded).
 * The pro studio: mastering chains, pickups and punch-ins, self-direction —
 * then the mastering lab, the self-direction lab, and Engineer for a Day.
 */
export const voiceoverAdvWeek5: Lesson[] = [
  {
    id: 'voa-d29',
    month: 3,
    week: 5,
    day: 29,
    dayIndex: 29,
    type: 'video',
    video: {
      youtubeId: 'UnRyjAFCfUs',
      title: 'How to make your voice sound better in Audacity',
      by: 'Audacity voice processing walkthrough',
      note: 'The working processing chain in free software — EQ, compression, noise reduction — the tools between your raw take and a delivered file.',
    },
    title: 'The Mastering Chain: EQ, Compression & Polish',
    duration: '30 min',
    summary:
      'Raw takes do not deliver — processed ones do, invisibly. Today: the professional chain order, what each tool does to your voice, and the art of using them almost not at all.',
    concepts: ['Chain order', 'EQ as taste', 'Compression as consistency'],
    reflection:
      'Process one old take through the full chain today and A/B it against the raw. Which single tool made the biggest honest improvement — and which one can you hear working (a warning sign)?',
    tryOn:
      'The gentle-chain run: take yesterday’s best raw file and apply, in order: high-pass (low rumble cut), gentle EQ (low-shelf warmth + high-shelf air), light compression (2–3 dB gain reduction), de-ess if needed, normalise to spec. Stop at every step to A/B. The chain should be inaudible as “processing” — only audible as “quality”.',
    cards: [
      {
        kind: 'hook',
        body: 'The mastering chain is where good reads become deliverable files — and where most beginners do too much. The professional’s secret is almost boring: gentle tools, right order, barely there.',
      },
      {
        kind: 'text',
        title: 'Chain order (memorise the sequence)',
        body: 'The order matters as much as the settings: (1) CLEAN — remove noises first (foundation d10); (2) HIGH-PASS — cut low rumble below ~80 Hz; (3) EQ — shape tone (subtractive first, additive lightly); (4) COMPRESS — even out levels (gentle ratios); (5) DE-ESS — tame sibilance if present; (6) LIMIT/NORMALISE — final level to spec. Processing out of order makes every tool work harder and sound worse.',
      },
      {
        kind: 'definition',
        title: 'EQ as taste',
        body: 'EQ is the microphone’s finishing school: subtract rumble and mud (200–400 Hz boxiness), add air sparingly (10–12 kHz shelf), presence only if the read sits back (3–5 kHz). Taste rule: cut what bothers; boost only what was already good. Big boosts sound like processing — small cuts sound like a better room.',
      },
      {
        kind: 'definition',
        title: 'Compression as consistency',
        body: 'Compression narrows the dynamic range so quiet words survive loud speakers. Gentle settings (2:1–3:1, 2–3 dB reduction, fast-ish attack) keep the acting intact; heavy settings flatten the performance you worked for. The compressed file should sound like the raw take with better manners.',
      },
      {
        kind: 'list',
        title: 'Working settings baseline (Audacity, adjust to taste)',
        items: [
          'High-pass: 80 Hz, 12 dB/octave.',
          'EQ: −2 dB at 250 Hz (mud), +1.5 dB shelf at 10 kHz (air) — then listen, not preset.',
          'Compressor: threshold so peaks reduce ~2–3 dB, ratio 2.5:1, makeup gain to taste.',
          'De-ess: only if the sibilance demands it — gentle, targeted.',
          'Normalise: peaks at −3 dB (ACX) or brief-specific (clients give numbers; follow them).',
        ],
      },
      {
        kind: 'story',
        title: 'The file that sounded like plastic',
        body: 'A demo contestant’s file was rejected from a shortlist with the note “processed beyond trust”. The raw takes — hidden in the folder — were excellent. The chain had been doing the acting: heavy compression, a smiley-face EQ, aggressive de-essing. The fix: three gentle moves instead of seven aggressive ones. The next demo got the callback.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: the gentle-chain run on an old take (15), A/B at every step with notes (8), settings written into the studio file (4), one processed file exported to spec (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Audacity processing walkthrough (this video) — the whole chain in free software',
          'Compression & de-essing specifically: youtube.com watch?v=QopMFiJnoCA',
          'Audacity’s own mastering guide: support.audacityteam.org',
          'ACX technical specs as the numeric benchmark: acx.com/help',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Why does chain ORDER matter?',
        options: [
          'Out of order, every tool works harder and sounds worse — clean, cut, shape, even, tame, level',
          'It does not — settings are what matter',
          'Legal delivery requirements specify order',
          'Older software requires it',
        ],
        answer: 0,
        explanation: 'The sequence is half the craft.',
        concept: 'Chain order',
      },
      {
        kind: 'truefalse',
        question: 'Big EQ boosts are the fastest way to a professional sound.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Cut what bothers; boost only what was already good — small cuts sound like a better room.',
        concept: 'EQ as taste',
      },
      {
        kind: 'scenario',
        question: 'Your compressed file “sounds compressed” — the acting feels flattened. The fix is…',
        options: [
          'Gentler settings — 2–3 dB reduction, 2.5:1 — the file should sound like the raw with better manners',
          'More compression until it evens out',
          'Add EQ after compression to compensate',
          'Compress twice at lighter settings',
        ],
        answer: 0,
        explanation: 'The plastic-file story — three gentle moves beat seven aggressive ones.',
        concept: 'Compression as consistency',
      },
    ],
    share: {
      hook: 'The chain should be inaudible as processing — audible only as quality.',
      question: 'Which tool made the biggest honest improvement in your A/B?',
      posts: {
        reflective:
          'Day 29 of Uneek Academy’s Voiceover II: the mastering chain — clean, high-pass, EQ, compress, de-ess, level. The gentle-chain run on an old take: +2 dB of air and 2 dB of reduction did more than every preset I have tried. “Processed beyond trust” is now a phrase I fear appropriately. Small cuts sound like a better room. Names matter: Chain order, EQ as taste, Compression as consistency are working words now, not just definitions. The short version: The chain should be inaudible as processing — audible only as quality. Which tool made the biggest honest improvement in your A/B?',
        direct:
          'Mastering chain (Day 29, Uneek Academy’s Voiceover II): the order is half the craft — clean → high-pass → EQ → compress → de-ess → level. Gentle tools, barely there: cut what bothers, boost almost nothing, 2–3 dB of compression. The raw take with better manners is the goal. What today covered, in one line: Raw takes do not deliver — processed ones do, invisibly. Do this today: The gentle-chain run: take yesterday’s best raw file and apply. The short version: The chain should be inaudible as processing — audible only as quality. Which tool made the biggest honest improvement in your A/B?',
        story:
          'A demo was rejected with the note “processed beyond trust” — the raw takes inside were excellent. Day 29 of Uneek Academy’s Voiceover II. The chain had been doing the acting. Three gentle moves later, the next demo got the callback. Polish is service, not performance. What today covered, in one line: Raw takes do not deliver — processed ones do, invisibly. My try-on: The gentle-chain run: take yesterday’s best raw file and apply. Today’s working words: Chain order, EQ as taste, Compression as consistency — used, not just defined. Which tool made the biggest honest improvement in your A/B?',
      },
    },
  },
  {
    id: 'voa-d30',
    month: 3,
    week: 5,
    day: 30,
    dayIndex: 30,
    type: 'video',
    video: {
      youtubeId: 'S6JdiU4U-N8',
      title: 'Get flawless audiobook edits — punch-ins & lining up takes',
      by: 'REAPER narration workflow',
      note: 'The retake craft: punching in, lining up takes, and keeping a session clean — the skill every long-form and campaign job eventually demands.',
    },
    title: 'Pickups & Punch-Ins: The Art of the Retake',
    duration: '30 min',
    summary:
      'Last week you matched a pickup by ear. Today: the full retake craft — punching in cleanly, lining up takes, and keeping a session audibly whole.',
    concepts: ['Punch-in craft', 'Lining up takes', 'Session hygiene'],
    reflection:
      'After today’s punch-in drill, listen to the seam at volume in headphones. Did it survive? Write the one variable that made the difference (breath edge, distance, energy, or room).',
    tryOn:
      'The three-punch drill: pick a sentence from an old session file and punch in three fixes — (1) a stumbled word, (2) a wrong emphasis, (3) a level drop. Each punch: re-listen first, match breath-edges, record with lead-in and lead-out audio. Play the joined file in headphones at volume.',
    cards: [
      {
        kind: 'hook',
        body: 'The retake is where professionalism is measured. Anyone can re-record a line; joining it invisibly to a performance from Tuesday is the art.',
      },
      {
        kind: 'text',
        title: 'Punch-in craft',
        body: 'A punch-in replaces a fragment inside existing audio. The craft rules: re-listen to the target FIRST (never memory), record with audio on BOTH sides of the fix (breath before and after — the editor needs edges), match the performance — the words are done, you are re-covering footsteps in snow. Split at breath boundaries; never mid-phoneme; keep the cut on low-energy moments.',
      },
      {
        kind: 'definition',
        title: 'Lining up takes',
        body: 'When takes are joined (Audiobook chapter assembly, campaign series), the seams hide at breaths and natural pauses. Technique: align on breath-crossings, crossfade over the quietest points (10–30 ms), and check phase by listening in mono. A lined-up session should play as one continuous person, not a quilt.',
      },
      {
        kind: 'definition',
        title: 'Session hygiene',
        body: 'The unsexy system that makes retakes possible at all: take labelling (scene, page, take number), a running session log (what was kept and why), separate punch tracks so originals are never destroyed, and the setup file (mic, distance, chain — week 4). Hygiene is what makes the year-later pickup possible — and what studios whisper about when you leave.',
      },
      {
        kind: 'list',
        title: 'The retake checklist',
        items: [
          'Re-listen to target (twice: content, then energy).',
          'Match setup — mic, distance, chain from the session file.',
          'Record with breath-edges both sides.',
          'Cut at breath boundaries; crossfade at low-energy points.',
          'Listen in headphones at volume AND once on a phone speaker — both must pass.',
          'Log the punch (where, why) in the session record.',
        ],
      },
      {
        kind: 'story',
        title: 'The seam that got caught',
        body: 'A narrator proudly delivered a novel with forty punch-ins. The proofing listener caught one: “Chapter eleven, minute thirty — the room changes.” A forgotten fan. The narrator now keeps a “seam checklist” phone recording of the room tone per session — thirty seconds that make every later punch invisible.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: the three-punch drill (18), join-and-listen at volume (5), session hygiene audit of your own folders (5), room-tone file created (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Punch-in and lining-up workflow (this video) — REAPER, but the craft is portable to Audacity',
          'Foundation day 12 (the pipeline) — where the hygiene habits began',
          'ACX check as the final gate on any assembled file: acx.com/help',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A punch-in should be recorded…',
        options: [
          'With breath-edges on both sides, after re-listening to the target — never from memory',
          'As tightly cropped as possible to save editing',
          'Only after checking the script’s grammar',
          'In a better acoustic space than the original',
        ],
        answer: 0,
        explanation: 'The editor needs edges; the joiner needs a match.',
        concept: 'Punch-in craft',
      },
      {
        kind: 'truefalse',
        question: 'Seams in assembled takes should be split mid-phoneme where the waveform is easiest to see.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Breath boundaries and low-energy points — never mid-phoneme.',
        concept: 'Lining up takes',
      },
      {
        kind: 'scenario',
        question: 'A proofing listener caught a seam where “the room changes”. The root cause is…',
        options: [
          'Missing setup continuity — a changed element (fan, distance) not logged in the session file',
          'Bad editing technique at the join',
          'The narrator’s performance drifting',
          'Compression artefacts',
        ],
        answer: 0,
        explanation: 'The thirty-second room-tone recording prevents it — hygiene is the system.',
        concept: 'Session hygiene',
      },
    ],
    share: {
      hook: 'Anyone can re-record a line. Joining it invisibly to Tuesday’s performance is the art.',
      question: 'What single variable made your seam survive?',
      posts: {
        reflective:
          'Day 30 of Uneek Academy’s Voiceover II: pickups & punch-ins — re-listen first, breath-edges both sides, split at breaths, crossfade at quiet points, check in headphones AND on a phone. My three-punch drill survived the volume test on the second try (the variable: breath-edge matching). Session hygiene audit done; room-tone file created. Seams are measured in headphones. What today covered, in one line: Last week you matched a pickup by ear. The day’s vocabulary, now mine to use: Punch-in craft, Lining up takes, Session hygiene. If you remember one line: Anyone can re-record a line. What single variable made your seam survive?',
        direct:
          'Retake craft (Day 30, Uneek Academy’s Voiceover II): punch-in rules (re-listen, match setup, breath-edges, cut at breaths), lining up takes (crossfades at low energy, mono check), and session hygiene (labels, logs, punch tracks, room tone). The year-later pickup runs on this system. What today covered, in one line: Last week you matched a pickup by ear. Do this today: The three-punch drill: pick a sentence from an old session file and punch in three fixes. Names matter: Punch-in craft, Lining up takes, Session hygiene are working words now, not just definitions. What single variable made your seam survive?',
        story:
          'A narrator delivered a novel with forty punch-ins. A proofing listener caught one: “Chapter eleven — the room changes.” Day 30 of Uneek Academy’s Voiceover II. Now every session starts with thirty seconds of room tone. The art of the retake is mostly the discipline of the record. Today’s hands-on: The three-punch drill: pick a sentence from an old session file and punch in three fixes. Names matter: Punch-in craft, Lining up takes, Session hygiene are working words now, not just definitions. If you remember one line: Anyone can re-record a line. What single variable made your seam survive?',
      },
    },
  },
  {
    id: 'voa-d31',
    month: 3,
    week: 5,
    day: 31,
    dayIndex: 31,
    type: 'reading',
    title: 'Self-Direction: Your Own Director in the Booth',
    duration: '30 min',
    summary:
      'Most of your career will be directed by nobody. Today: the self-direction system — how pros choose takes, run alternates, and quality-check alone.',
    concepts: ['Self-direction system', 'The alternate habit', 'Solo quality gates'],
    reflection:
      'Recall the last time you chose between your own takes. What question did you ask yourself — and was it the right one?',
    tryOn:
      'The five-alternate set: record ONE line five completely different ways (subtext variants, foundation d5 method), then self-direct: choose the take a casting director would, using only brief-fit and truth as criteria. Write the decision in one sentence. The sentence is the skill.',
    cards: [
      {
        kind: 'hook',
        body: 'In a studio, the director does the choosing. In your booth, you are the director, the actor, the engineer, and the client’s proxy. Self-direction is the skill that makes solo work safe.',
      },
      {
        kind: 'text',
        title: 'The self-direction system',
        body: 'Four hats, four questions: DIRECTOR — “what does this piece need?” (brief + story analysis); ACTOR — “what is true here?” (subtext loaded); ENGINEER — “is the file clean?” (the chain + specs); CLIENT — “would this pass to them unchanged?” Working solo means running all four in order — most bad self-directed files fail because the CLIENT hat was never worn.',
      },
      {
        kind: 'definition',
        title: 'The alternate habit',
        body: 'Solo sessions should generate alternates deliberately: for every tricky line, 3–5 genuinely different takes (not five attempts at the same one). Alternates are the raw material of choice — and clients notice when your submissions include a thoughtful “or this way” version. In games work (week 4), alternates are literally the deliverable.',
      },
      {
        kind: 'definition',
        title: 'Solo quality gates',
        body: 'The objective checks that replace a second pair of ears: technical (ACX-Check, loudness targets, headphones at volume), performance (the seven-second hook test; the blind test from week 4), and the TIME GATE — never send the same day when stakes are high; sleep is a reviewer. Pros build gates so their worst work never leaves the folder.',
      },
      {
        kind: 'list',
        title: 'The self-direction session script',
        items: [
          'Brief read as director (the three questions at career scale).',
          'Record pass 1 as actor (loaded, honest).',
          'Generate alternates on flagged lines only.',
          'Engineer gate: technical checks on every candidate.',
          'Client gate: “send it unchanged?” — with the sleep rule for high stakes.',
          'Log the chosen take and WHY (the decision journal — pattern data).',
        ],
      },
      {
        kind: 'story',
        title: 'The submission with a note',
        body: 'A voice actor’s audition came with a second file labelled “or this way — more whispered”. The casting director booked the whispered one and wrote back: “you directed better than most sessions I run.” Self-direction, visible in the submission, is a credential.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: the five-alternate set (12), the four-hat decision on your own set (8), quality gates run on the winner (6), decision journal entry (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Self-direction in game sessions (the hardest solo room): thevoicerealm.com — search “video game voice actor”',
          'Audition submission craft (samples, specs, notes): voices.com/blog',
          'The pick-one rule (foundation day 12) — self-direction’s ancestor',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The “client hat” in self-direction asks…',
        options: [
          '“Would this pass to them unchanged?” — the gate most solo files fail',
          '“Do I like this take?”',
          '“Is this my best performance?”',
          '“Will this get me paid?”',
        ],
        answer: 0,
        explanation: 'The fourth hat is the one people skip.',
        concept: 'Self-direction system',
      },
      {
        kind: 'truefalse',
        question: 'Five takes of the same interpretation count as useful alternates.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Alternates must be genuinely different — raw material of choice.',
        concept: 'The alternate habit',
      },
      {
        kind: 'scenario',
        question: 'High-stakes audition, finished at 11pm. The professional gate says…',
        options: [
          'Sleep on it — the time gate: never send the same day when stakes are high',
          'Send it while the energy is fresh',
          'Record three more versions and send all',
          'Send it and follow up tomorrow',
        ],
        answer: 0,
        explanation: 'Sleep is a reviewer — gates protect the reputation.',
        concept: 'Solo quality gates',
      },
    ],
    share: {
      hook: 'Most of your career will be directed by nobody. Be the director anyway.',
      question: 'What question do you ask when choosing your own takes — and is it the right one?',
      posts: {
        reflective:
          'Day 31 of Uneek Academy’s Voiceover II: self-direction — four hats (director/actor/engineer/CLIENT), the alternate habit (five genuinely different takes), and quality gates including the sleep rule. The five-alternate set with a written decision sentence is harder and more clarifying than any directed session I have done. The submission with a note story: self-direction is a credential. The ground covered today: Most of your career will be directed by nobody. If you remember one line: Most of your career will be directed by nobody. What question do you ask when choosing your own takes — and is it the right one?',
        direct:
          'Self-direction system (Day 31, Uneek Academy’s Voiceover II): run the four hats in order; generate real alternates on flagged lines; pass technical, blind, and TIME gates before anything leaves the folder. Solo work is safe only with gates. The decision journal turns choices into pattern data. What today covered, in one line: Most of your career will be directed by nobody. Today’s task, if you are following along: The five-alternate set: record ONE line five completely different ways. What question do you ask when choosing your own takes — and is it the right one?',
        story:
          'A submission with a second file labelled “or this way — more whispered”. The casting reply: “you directed better than most sessions I run.” Day 31 of Uneek Academy’s Voiceover II. Self-direction is not guessing alone — it is a system that shows. What today covered, in one line: Most of your career will be directed by nobody. Today’s working words: Self-direction system, The alternate habit, Solo quality gates — used, not just defined. If you remember one line: Most of your career will be directed by nobody. What question do you ask when choosing your own takes — and is it the right one?',
      },
    },
  },
  {
    id: 'voa-d32',
    month: 3,
    week: 5,
    day: 32,
    dayIndex: 32,
    type: 'interactive',
    title: 'Practice: The Mastering Lab (Three Files to Spec)',
    duration: '30 min',
    summary:
      'Three raw takes, three targets, one chain — the processing lab that turns settings into judgement.',
    concepts: ['Spec targeting', 'Chain judgement', 'A/B discipline'],
    exercise:
      'Process three DIFFERENT raw takes (yours or deliberately flawed practice takes) to three targets: (1) ACX audiobook spec (noise floor ≤ −60 dB, peaks ≤ −3 dB, RMS range met), (2) a “bright promo” tone target (client brief: airier, present), (3) a “warm intimate” tone target (brief: closer, softer). One chain family, three adjustments. Export all three with spec notes attached.',
    tryOn:
      'The A/B discipline rule: every single processing step gets an instant before/after toggle BEFORE you move on. If you cannot hear the improvement clearly, remove the step. Inaudible processing is the goal; invisible bad processing is the fear.',
    cards: [
      {
        kind: 'hook',
        body: 'Settings are recipes. Judgement is cooking. Today you cook three dishes from one kitchen.',
      },
      {
        kind: 'list',
        title: 'The three targets',
        items: [
          'TARGET 1 — ACX spec: run the ACX-Check habit until all three numbers pass. This is engineering, not taste.',
          'TARGET 2 — Bright promo: more air shelf, presence if needed, tighter compression. Brief-fit judged aloud.',
          'TARGET 3 — Warm intimate: low-shelf warmth, less air, gentler compression, closeness preserved. The temptation is mud — resist with one small mid-cut.',
          'Each export carries a note: tools used, dB moved, one sentence of why.',
        ],
      },
      {
        kind: 'definition',
        title: 'Spec targeting',
        body: 'Clients deliver numbers: noise floors, peak ceilings, loudness ranges (LUFS), formats. Meeting them is not optional polish — it is the entry ticket. The advanced habit: keep a spec sheet per market (audiobook, broadcast, e-learning platform) in the studio file, and run the gate every export.',
      },
      {
        kind: 'text',
        title: 'Chain judgement',
        body: 'Three files from one chain family prove judgement: the SAME tools, different intentions. Notice what changes: not the tool list but the amounts and the target picture. This is the week-1 colour lesson applied to engineering — processing is placement for your file.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Timer: raw takes selected (3), Target 1 (8), Target 2 (7), Target 3 (7), A/B notes and spec sheet updated (5). The three exports are portfolio evidence of engineering skill.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The chain and working settings: day 29 cards',
          'ACX-Check plugin (free): Audacity wiki — search “ACX-Check”',
          'Audacity mastering guide: support.audacityteam.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Meeting client numeric specs is…',
        options: [
          'The entry ticket — noise floor, peaks, loudness, format are non-negotiable',
          'A nice bonus of professional work',
          'Only relevant for audiobooks',
          'The editor’s responsibility, not the voice actor’s',
        ],
        answer: 0,
        explanation: 'Gates run on every export — the spec sheet lives in the studio file.',
        concept: 'Spec targeting',
      },
      {
        kind: 'truefalse',
        question: 'If you cannot clearly hear a processing step’s improvement in an A/B, keep it for safety.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Remove it — inaudible processing is the goal.',
        concept: 'A/B discipline',
      },
      {
        kind: 'scenario',
        question: 'The warm-intimate target came out muddy. The smartest single fix is…',
        options: [
          'One small mid-cut (250–400 Hz) — resist adding more warmth on top',
          'More low-shelf boost',
          'Heavier compression to tighten it',
          'Start over with a different chain',
        ],
        answer: 0,
        explanation: 'Mud is fixed by subtraction — cuts sound like a better room.',
        concept: 'Chain judgement',
      },
    ],
    share: {
      hook: 'Settings are recipes. Judgement is cooking. Three dishes, one kitchen.',
      question: 'Which target required the most restraint?',
      posts: {
        reflective:
          'Day 32 of Uneek Academy’s Voiceover II — the Mastering Lab: one chain family, three targets (ACX spec, bright promo, warm intimate). The A/B discipline rule is now law — one step I could not hear got removed and the file improved. Warm-intimate fought mud until a single mid-cut. Processing is placement for your file. Today’s territory, mapped: Three raw takes, three targets, one chain — the processing lab that turns settings into judgement. My try-on: The A/B discipline rule: every single processing step gets an instant before/after toggle BEFORE you move on. Which target required the most restraint?',
        direct:
          'Mastering Lab (Day 32, Uneek Academy’s Voiceover II): three raw takes → three briefs → one chain family with judgement. Spec targeting is the entry ticket; A/B at every step; cuts before boosts. The same tools, different intentions — engineering is colour work. Today’s territory, mapped: Three raw takes, three targets, one chain — the processing lab that turns settings into judgement. The mission today: The A/B discipline rule: every single processing step gets an instant before/after toggle BEFORE you move on. The day’s vocabulary, now mine to use: Spec targeting, Chain judgement, A/B discipline. Which target required the most restraint?',
        story:
          'Same chain, three files: a spec-passing audiobook chapter, a bright promo, a warm intimate read. Day 32 of Uneek Academy’s Voiceover II. The tools barely changed; the intentions changed everything. Processing is placement — for the file this time. The ground covered today: Three raw takes, three targets, one chain — the processing lab that turns settings into judgement. My try-on: The A/B discipline rule: every single processing step gets an instant before/after toggle BEFORE you move on. Today’s working words: Spec targeting, Chain judgement, A/B discipline — used, not just defined. Which target required the most restraint?',
      },
    },
  },
  {
    id: 'voa-d33',
    month: 3,
    week: 5,
    day: 33,
    dayIndex: 33,
    type: 'interactive',
    title: 'Practice: Self-Direction & Pickups Lab',
    duration: '30 min',
    summary:
      'The full solo cycle: direct yourself through a piece, generate alternates, run the gates, then punch in fixes — the self-contained session.',
    concepts: ['Solo cycle', 'Alternate delivery', 'Gate discipline'],
    exercise:
      'One continuous solo session: (1) pick a 60-second piece (ad or narration) and run the four hats; (2) record, flagging two lines for alternates; (3) record 3 alternates per flagged line; (4) choose via the client hat with a written decision; (5) punch in ONE improvement into the chosen take; (6) run every gate and export. The whole cycle, alone.',
    tryOn:
      'The “or this way” note: submit-ready packages include one labelled alternate with a one-line note. Write yours as if a casting director will read it — “or this way — closer, more whispered”. The note is self-direction made visible.',
    cards: [
      {
        kind: 'hook',
        body: 'Yesterday the system. Today the cycle — the whole self-directed session run solo, from brief to export, with nobody to ask.',
      },
      {
        kind: 'list',
        title: 'The solo cycle (six stages)',
        items: [
          'DIRECT — brief, three questions, intended colour.',
          'ACT — main pass, lines flagged as you go.',
          'ALTERNATE — 3 takes per flagged line, genuinely different.',
          'CHOOSE — client hat, decision written in one sentence.',
          'FIX — one punch-in improvement into the winner.',
          'GATE — technical + blind + send-decision; export with the “or this way” note.',
        ],
      },
      {
        kind: 'definition',
        title: 'Alternate delivery',
        body: 'How alternates are packaged matters: labelled clearly (“Take 3 — softer”), brief-fit stated in the note, never more than the brief asks. Pros deliver alternates as SERVICE — the client’s choice made easier — never as indecision. One confident primary, one thoughtful option: that rhythm reads as experience.',
      },
      {
        kind: 'text',
        title: 'Gate discipline under time pressure',
        body: 'The cycle is designed to run in 30 minutes — which is exactly when gates get skipped. The discipline: gates are stages, not afterthoughts. A file that failed the blind test never reaches the technical gate; a file that failed the client hat never gets exported. Order is protection.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full cycle on the timer — 5/5/7/5/4/4 minutes per stage. Keep the package: primary, alternate with note, gate log, decision sentence. That package is a submission.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Self-direction system: day 31 cards',
          'Pickup craft: day 30 cards + youtube.com watch?v=S6JdiU4U-N8',
          'Submission conventions: voices.com/blog audition guidance',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Alternates should be delivered as…',
        options: [
          'Service — one confident primary, one thoughtful labelled option that makes the client’s choice easier',
          'Proof of effort — as many versions as possible',
          'A hedge against rejection',
          'Required audition volume',
        ],
        answer: 0,
        explanation: 'Rhythm reads as experience; volume reads as indecision.',
        concept: 'Alternate delivery',
      },
      {
        kind: 'truefalse',
        question: 'Under time pressure, gates may be skipped when the take feels strong.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Gates are stages, not afterthoughts — order is protection.',
        concept: 'Gate discipline',
      },
      {
        kind: 'scenario',
        question: 'Your blind test failed on the chosen take. The cycle says…',
        options: [
          'It never reaches the technical gate — return to alternates or re-choose',
          'Export it — the technical quality is fine',
          'Fix it with processing',
          'Send both failed and alternate versions',
        ],
        answer: 0,
        explanation: 'A file that failed the blind test never reaches the technical gate.',
        concept: 'Solo cycle',
      },
    ],
    share: {
      hook: 'One confident primary, one thoughtful option. That rhythm reads as experience.',
      question: 'What did your decision sentence say?',
      posts: {
        reflective:
          'Day 33 of Uneek Academy’s Voiceover II — the Self-Direction & Pickups Lab: the full solo cycle in thirty minutes. Brief → main pass → alternates → client-hat decision → one punch-in → gates → package. My decision sentence: “Take 2 lands the promise instead of the product.” The “or this way” note is self-direction made visible — and the whole package is now a submission. What today covered, in one line: The full solo cycle: direct yourself through a piece, generate alternates, run the gates, then punch in fixes — the self-contained session. What did your decision sentence say?',
        direct:
          'Solo cycle (Day 33, Uneek Academy’s Voiceover II): direct, act, alternate, choose, fix, gate — six stages, thirty minutes, nobody to ask. Alternates as service (primary + one labelled option); gates in order; decision sentences logged. The package — primary, note, gate log — IS a submission. The ground covered today: The full solo cycle: direct yourself through a piece, generate alternates, run the gates, then punch in fixes — the self-contained session. Today’s working words: Solo cycle, Alternate delivery, Gate discipline — used, not just defined. The short version: One confident primary, one thoughtful option. What did your decision sentence say?',
        story:
          'Thirty minutes: brief to export, alone. Day 33 of Uneek Academy’s Voiceover II. The hardest second was the choice — Take 2 or Take 4 — and the sentence that settled it: “Take 2 lands the promise instead of the product.” Wrote it down. That sentence is the skill. What today covered, in one line: The full solo cycle: direct yourself through a piece, generate alternates, run the gates, then punch in fixes — the self-contained session. Today’s hands-on: The “or this way” note: submit-ready packages include one labelled alternate with a one-line note. What did your decision sentence say?',
      },
    },
  },
  {
    id: 'voa-d34',
    month: 3,
    week: 5,
    day: 34,
    dayIndex: 34,
    type: 'interactive',
    title: 'Game Day: Engineer for a Day',
    duration: '30 min',
    summary:
      'The rescue game: diagnose and fix deliberately broken takes — the engineering ear trained by problem-solving.',
    concepts: ['Diagnostic hearing', 'Rescue workflow', 'Fix judgement'],
    exercise:
      'Create (or have a partner create) four damaged takes: (1) a rumbly room take, (2) a sibilant take, (3) a level-jumping take, (4) a plosive-battered take. Diagnose each in 60 seconds (name the problem), then rescue each to passable spec. Score +1 per correct diagnosis, +1 per successful rescue, +5 if the rescue is inaudible as processing.',
    tryOn:
      'The diagnostic order: room → level → tone → detail. Fixing in the wrong order (tone before room) wastes moves — the same chain-order logic from d29, applied backwards from problems.',
    cards: [
      {
        kind: 'hook',
        body: 'You have been building clean chains all week. Today someone hands you broken ones — and the engineering ear grows fastest when it has to rescue.',
      },
      {
        kind: 'list',
        title: 'The four rescue cases',
        items: [
          'CASE 1 — Rumble: fridge, traffic, or desk thump under everything. Rescue: high-pass + targeted noise reduction + source note for next time.',
          'CASE 2 — Sibilance: hard s’s spiking. Rescue: gentle de-ess + slight presence cut; the real fix is mic distance and angle (note it).',
          'CASE 3 — Level jumps: loud/quiet drift. Rescue: gentle compression + manual level riding on the worst swing.',
          'CASE 4 — Plosives: p/b blasts. Rescue: high-pass helps slightly; spectral repair or a re-take is honest — knowing WHEN to re-take is a winning move.',
        ],
      },
      {
        kind: 'definition',
        title: 'Diagnostic hearing',
        body: 'Naming a problem by listening — “low rumble, room-based”, “sibilance at 6–8 kHz”, “level drift around minute one”. The vocabulary of diagnosis is the vocabulary of rescue. Engineers trust the person who can SAY what is wrong before touching a knob.',
      },
      {
        kind: 'definition',
        title: 'Fix judgement',
        body: 'The advanced engineering ethic: some problems are fixed, some are prevented, some are re-taken. Rescuing a ruined take for forty minutes is a professional failure dressed as diligence. The game scores knowing WHEN to stop — +5 when the honest answer is “this one gets a re-record”.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Create the four broken takes (10 min — deliberately flawed recording is a fun skill), diagnose all four (4), rescue with the diagnostic order (12), scoring and source notes (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The chain, working settings, and the plastic-file warning: day 29 cards',
          'Audacity noise reduction & repair tools guide: manual.audacityteam.org',
          'Freesound for practice noise layers (deliberately ruin clean takes!): freesound.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The diagnostic order for broken takes is…',
        options: [
          'Room → level → tone → detail — fix foundations before polish',
          'Tone → room → detail → level',
          'Detail → tone → level → room',
          'Whatever the loudest problem is first',
        ],
        answer: 0,
        explanation: 'Chain order logic applied backwards from problems.',
        concept: 'Diagnostic hearing',
      },
      {
        kind: 'truefalse',
        question: 'Rescuing a ruined take for forty minutes is a mark of professional diligence.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Knowing when to re-take is the winning move — fix judgement.',
        concept: 'Fix judgement',
      },
      {
        kind: 'scenario',
        question: 'A take is plosive-battered throughout. The honest rescue is often…',
        options: [
          'Re-record — spectral repair of every blast costs more than a clean re-take',
          'High-pass and hope',
          'De-esser at maximum',
          'Compression to hide the blasts',
        ],
        answer: 0,
        explanation: 'Some problems are re-taken — that judgement is the game’s +5.',
        concept: 'Rescue workflow',
      },
    ],
    share: {
      hook: 'The engineering ear grows fastest when it has to rescue.',
      question: 'Which case taught you the most?',
      posts: {
        reflective:
          'Game day, week 5 of Uneek Academy’s Voiceover II — Engineer for a Day: four broken takes (rumble, sibilance, level jumps, plosives) diagnosed and rescued. Scored 7/8 + one +5 for the honest “this one gets a re-record”. The diagnostic order (room → level → tone → detail) changed my rescue speed completely. Deliberately ruining takes is oddly delightful. The ground covered today: The rescue game: diagnose and fix deliberately broken takes — the engineering ear trained by problem-solving. Names matter: Diagnostic hearing, Rescue workflow, Fix judgement are working words now, not just definitions. Which case taught you the most?',
        direct:
          'Day 34 of Uneek Academy’s Voiceover II: rescue game — diagnose in 60 seconds, fix foundations before polish, and know when the honest answer is “re-take”. Diagnostic hearing (“low rumble, room-based”) is the vocabulary engineers trust. +5 for inaudible rescue — or honest surrender. The ground covered today: The rescue game: diagnose and fix deliberately broken takes — the engineering ear trained by problem-solving. Today’s task, if you are following along: The diagnostic order: room → level → tone → detail. The day’s vocabulary, now mine to use: Diagnostic hearing, Rescue workflow, Fix judgement. Which case taught you the most?',
        story:
          'Today I broke four recordings on purpose and spent thirty minutes saving them. Day 34 of Uneek Academy’s Voiceover II. Case 4 — the plosive massacre — taught me the deepest engineering lesson: the bravest fix is sometimes the re-record. The rescue game is the best teacher I have met. Today’s territory, mapped: The rescue game: diagnose and fix deliberately broken takes — the engineering ear trained by problem-solving. The drill I ran: The diagnostic order: room → level → tone → detail. The short version: The engineering ear grows fastest when it has to rescue. Which case taught you the most?',
      },
    },
  },
  {
    id: 'voa-d35',
    month: 3,
    week: 5,
    day: 35,
    dayIndex: 35,
    type: 'review',
    title: 'Week 5 Recap: The Studio & Session, Pro',
    duration: '30 min',
    summary:
      'Five ideas: chain order, punch-in craft, self-direction, spec targeting, and fix judgement — plus a studio file that now runs like a professional’s.',
    concepts: ['Week 5 synthesis'],
    tryOn:
      'The full-package test: assemble one submission — primary take, one labelled alternate with note, spec sheet, gate log — and hand it to a real person as if it were a job. The package is the week’s product.',
    reviewTopics: [
      'Mastering chain order & gentle processing',
      'Pickups, punch-ins & lining up takes',
      'Self-direction: four hats & the alternate habit',
      'Spec targeting & A/B discipline',
      'Diagnostic hearing & fix judgement',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'The studio is no longer a place you record. It is a system that produces deliverables — and the system is now yours.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Chain order — clean, cut, shape, even, tame, level; barely there (d29)',
          'Punch-in craft — re-listen, match, breath-edges, cut at breaths (d30)',
          'Self-direction — four hats, alternates as service, gates in order (d31, d33)',
          'Spec targeting — the entry ticket; A/B discipline (d32)',
          'Fix judgement — diagnose, rescue, or honestly re-take (d34)',
        ],
      },
      {
        kind: 'text',
        title: 'The pro studio in one sentence',
        body: 'A system where raw takes become deliverables — processed invisibly, retaken seamlessly, chosen deliberately, and gated so the folder’s worst work never leaves.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full-package test (try-on), plus the studio file update: spec sheets per market, room-tone file, session log template, decision journal format.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'ACX-Check as the standing gate: Audacity wiki — “ACX-Check”',
          'Your week-5 exports (three targets + the package) — portfolio engineering evidence',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The pro studio, in one sentence, is…',
        options: [
          'A system turning raw takes into deliverables — invisible processing, seamless retakes, deliberate choices, protective gates',
          'A room with professional equipment',
          'A place where recordings are edited',
          'A quiet space with a good microphone',
        ],
        answer: 0,
        explanation: 'The system is now yours — that is the week’s result.',
        concept: 'Week 5 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'The submission package — primary, labelled alternate, spec sheet, gate log — is a professional artefact.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The week’s product — and next week’s selling point.',
        concept: 'Week 5 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A client’s take fails your gate at 2am before a deadline. Week 5 says…',
        options: [
          'Gates protect reputations — communicate honestly, deliver the best gated file, or negotiate the time',
          'Send it ungated — the deadline is sacred',
          'Skip the blind test and send',
          'Blame the file quality and ask for more money',
        ],
        answer: 0,
        explanation: 'The folder’s worst work never leaves — even at 2am.',
        concept: 'Week 5 synthesis',
      },
    ],
    share: {
      hook: 'The studio is not a place you record. It is a system that produces deliverables.',
      question: 'What is in your submission package?',
      posts: {
        reflective:
          'Week 5 recap, Uneek Academy’s Voiceover II: chain order, punch-in craft, self-direction with four hats, spec targeting, and fix judgement. The full-package test passed — primary, alternate with note, spec sheet, gate log — handed to a friend as if it were a job. “Looks like a studio sent it.” The system is mine now. Week 6: the business of the working artist. What today covered, in one line: Five ideas: chain order, punch-in craft, self-direction, spec targeting, and fix judgement — plus a studio file that now runs like a professional’s. What is in your submission package?',
        direct:
          'Week 5 done (Voiceover II, Uneek Academy): the pro studio as a system — invisible processing, seamless retakes, deliberate self-direction, protective gates. The submission package is the product. Final week: rates, contracts, AI literacy, and the repeat-client engine. Today’s territory, mapped: Five ideas: chain order, punch-in craft, self-direction, spec targeting, and fix judgement — plus a studio file that now runs like a professional’s. Names matter: Week 5 synthesis are working words now, not just definitions. If you remember one line: The studio is not a place you record. What is in your submission package?',
        story:
          'Tonight I assembled a submission package and handed it over like a job. “Looks like a studio sent it,” she said. Week 5 of Uneek Academy’s Voiceover II. The studio is not a room. It is a system — and the system is now mine. Today’s territory, mapped: Five ideas: chain order, punch-in craft, self-direction, spec targeting, and fix judgement — plus a studio file that now runs like a professional’s. The day’s vocabulary, now mine to use: Week 5 synthesis. If you remember one line: The studio is not a place you record. What is in your submission package?',
      },
    },
  },
];
