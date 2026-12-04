import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 10 (fully seeded).
 * Extension track finale: the capstone, the final checkpoint, the IT Olympics,
 * and the "IT-Ready" recap. Course complete at day 70.
 */
export const itInfraWeek10: Lesson[] = [
  {
    id: 'it-d64',
    month: 5,
    week: 10,
    day: 64,
    dayIndex: 64,
    type: 'reading',
    title: 'Reading: Build a Small-Office Network Topology & IP Plan',
    duration: '30 min',
    summary:
      'By the end you can design a full small-office network on paper — topology, IP plan, and a clear diagram a stranger can read.',
    concepts: ['Topology design', 'The complete IP plan', 'Diagram as deliverable'],
    reflection:
      'The diagram is for strangers — someone joins the team Monday and must understand the office from your drawing. Does yours pass? One honest line.',
    tryOn:
      'Draw on paper FIRST (15 minutes), then redraw in draw.io (app.diagrams.net, free). The paper draft is the thinking; the tool is the polish. Export as PNG — the capstone artefact.',
    cards: [
      {
        kind: 'hook',
        body: 'The capstone opens the way real projects open: on paper, with a design before a single device is configured.',
      },
      {
        kind: 'text',
        title: 'The brief (your capstone’s office)',
        body: 'Design the network for: one router/firewall (the border), one switch, one Wi-Fi access point, one server, two printers, and workstations for three departments (Admin, Sales, Tech — 10, 8, 6 hosts; each department its own subnet). Name everything with a naming scheme. The diagram must show: devices, connections, VLANs or subnets, and the addressing plan.',
      },
      {
        kind: 'definition',
        title: 'The complete IP plan (week 3’s method, full-scale)',
        body: 'Pick 192.168.x.0/24 (or 10.x — your choice, justify it). Subnet for the three departments + servers + management: five subnets from one plan (VLSM or equal split — justify). Each subnet: network address, usable range, broadcast, gateway, DNS. Include the DHCP vs static decision per subnet (workstations = DHCP; devices = static). This plan is the document your future self will read at 2 a.m. — write it that well.',
      },
      {
        kind: 'definition',
        title: 'The diagram as a deliverable',
        body: 'Professional diagrams use: a title block (name, date, version), a legend (device symbols, line types), and layers of detail (physical vs logical where useful). Tool: draw.io / diagrams.net (free, exports PNG/PDF). The standard to beat: a stranger can answer “where does the Sales laptop get its IP?” from the drawing alone.',
      },
      {
        kind: 'story',
        title: 'The interview diagram',
        body: 'A candidate was asked to “design a small network” on a whiteboard. They drew the capstone — the same office, the same plan — with the legend and title block habits intact. “Where did you learn to draw like that?” the interviewer asked. “A course capstone,” they said, and meant it.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The brief read (5), paper draft (15), IP plan table in notes (6), reflection (4). Tomorrow’s reading turns the plan into security and resilience decisions.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'draw.io / diagrams.net (app.diagrams.net) — free diagramming; exports PNG/PDF',
          'RFC 1918 — private address space: rfc-editor.org',
          'Your week-3 IP plan method — today scales it; subnetipv4.com for practice checks',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In a professional IP plan, workstations typically get addresses from…',
        options: [
          'DHCP — devices (servers, printers, network gear) get statics',
          'Static assignments for everything',
          'Whatever the OS picks',
          'Public addresses',
        ],
        answer: 0,
        explanation: 'The DHCP-vs-static decision — part of the plan.',
        concept: 'The complete IP plan',
      },
      {
        kind: 'truefalse',
        question: 'A good network diagram lets a stranger answer basic questions from the drawing alone.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The standard to beat.',
        concept: 'Diagram as deliverable',
      },
      {
        kind: 'scenario',
        question: 'The office has Admin (10 hosts), Sales (8), Tech (6), servers, and management. The plan needs…',
        options: [
          'Five subnets from one address space, each sized and justified',
          'One flat network for simplicity',
          'Five different private ranges for variety',
          'A public block per department',
        ],
        answer: 0,
        explanation: 'Week 3’s method, full-scale.',
        concept: 'Topology design',
      },
    ],
    share: {
      hook: 'Real projects open on paper.',
      question: 'What did the paper draft teach you that the tool could not?',
      posts: {
        reflective:
          'Day 64 of Uneek Academy’s Zero to IT-Ready: the capstone opens on paper — a small-office topology with three departments, five subnets, a full IP plan, and a draw.io diagram with legend and title block. The interview-diagram story: the capstone IS the whiteboard answer. The standard: a stranger can read the plan at 2 a.m. Today’s promise, kept: design a full small-office network on paper — topology, IP plan, and a clear diagram a stranger can read. If you remember one line: Real projects open on paper. What did the paper draft teach you that the tool could not?',
        direct:
          'Day 64 of Uneek Academy’s IT course: capstone week begins. Small-office network design — topology, IP plan (DHCP vs static per subnet), and a professional diagram. Paper first, draw.io second. Today’s promise, kept: design a full small-office network on paper — topology, IP plan, and a clear diagram a stranger can read. The mission today: Draw on paper FIRST (15 minutes), then redraw in draw.io (app.diagrams.net, free). Today’s working words: Topology design, The complete IP plan, Diagram as deliverable — used, not just defined. What did the paper draft teach you that the tool could not?',
        story:
          'A candidate was asked to design a small network on a whiteboard. Day 64 of Uneek Academy’s Zero to IT-Ready course. They drew the capstone — legend, title block, plan intact. “Where did you learn to draw like that?” The answer: a course capstone. The outcome is concrete — design a full small-office network on paper — topology, IP plan, and a clear diagram a stranger can read. The day’s vocabulary, now mine to use: Topology design, The complete IP plan, Diagram as deliverable. What did the paper draft teach you that the tool could not?',
      },
    },
  },
  {
    id: 'it-d65',
    month: 5,
    week: 10,
    day: 65,
    dayIndex: 65,
    type: 'reading',
    title: 'Reading: Add Security & Redundancy — the Resilient Version',
    duration: '30 min',
    summary:
      'By the end you can add security and resilience layers to a network design — segmentation, backups, and failover — turning a diagram into a system.',
    concepts: ['Segmentation & security', 'Backup & restore plan', 'Redundancy where it counts'],
    reflection:
      'Where would YOU add redundancy first in this office — and what does it cost? One line; cost-awareness is the senior habit.',
    tryOn:
      'The security pass on your diagram: add a firewall rule table (allow/deny by source, destination, port), a backup schedule, and one redundancy improvement with its cost written beside it. Red-line the diagram — literally, in red.',
    cards: [
      {
        kind: 'hook',
        body: 'Yesterday’s diagram is honest but fragile. Today it grows the layers that let it survive Monday — and Friday.',
      },
      {
        kind: 'text',
        title: 'Segmentation & security (the red lines)',
        body: 'VLANs or separate subnets per department (the plan already has them — now enforce with rules). Firewall policy: default-deny between departments, allow only what the business needs (Admin → servers; everyone → DNS/DHCP; nothing → the management network except admins). Wi-Fi: staff and guest separated (the captive-portal decision, applied). Server subnet: no direct internet; the DMZ shape if any service faces out.',
      },
      {
        kind: 'definition',
        title: 'Backup & restore plan',
        body: 'The 3-2-1 shape: three copies, two media types, one offsite (or offline). Schedule: daily incrementals, weekly fulls, monthly restore TEST (the test is the backup — an untested backup is a rumour). Retention: 30 days, justified. Document the RESTORE steps — recovery is the deliverable, not the copy.',
      },
      {
        kind: 'definition',
        title: 'Redundancy where it counts',
        body: 'Redundancy is a budget: spend it where downtime hurts. Candidates: dual WAN links (the border), a spare switch or stack, UPS on the router and server, a second DNS server, RAID or snapshots on the server (week 5’s tools). Each addition gets a cost beside it — the one-page answer tomorrow is built on this table.',
      },
      {
        kind: 'story',
        title: 'The restore test that found the flaw',
        body: 'A small office believed its backups. The first monthly restore test failed — the tape had never been readable. The plan’s red lines were added that weekend: offsite copy, restore runbook, and the ritual that made the flaw visible before the fire. Test restores, not backups.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The red-line pass (12): firewall table, backup schedule with 3-2-1, redundancy choices costed. Restore runbook drafted (8), reflection (4), diagram version 2 saved (6).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'CIS Benchmarks (cisecurity.org) — the security-hardening reference shelf',
          'Professor Messer — “Availability & Redundancy” (Security+ SY0-701 1.2): professormesser.com',
          'Your week-5 backup/RAID notes and week-6 firewall table — today composes them',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The 3-2-1 backup shape means…',
        options: [
          'Three copies, two media types, one offsite — with restore TESTS as the ritual',
          'Three days of retention',
          'Two servers, one tape',
          'Three full backups a day',
        ],
        answer: 0,
        explanation: 'The restore test is the backup.',
        concept: 'Backup & restore plan',
      },
      {
        kind: 'truefalse',
        question: 'Redundancy is a budget — spend it where downtime hurts most, each choice costed.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The senior habit.',
        concept: 'Redundancy where it counts',
      },
      {
        kind: 'scenario',
        question: 'The plan places all departments on one flat network. The security red line: …',
        options: [
          'Segment per department (VLAN/subnet) with default-deny between them — allow only business needs',
          'Add a second antivirus',
          'A brighter indicator light',
          'Nothing — flat is simpler and safe',
        ],
        answer: 0,
        explanation: 'Segmentation — the red-line pass.',
        concept: 'Segmentation & security',
      },
    ],
    share: {
      hook: 'From a diagram to a system — the red-line pass.',
      question: 'Which redundancy choice earned its cost — and which did not?',
      posts: {
        reflective:
          'Day 65 of Uneek Academy’s Zero to IT-Ready: the capstone grows security and resilience — segmentation with default-deny rules, 3-2-1 backups with restore tests, redundancy costed choice by choice. The restore-test story: the tape was never readable; the ritual found the flaw before the fire. Diagram v2, in red. Today’s promise, kept: add security and resilience layers to a network design — segmentation, backups, and failover — turning a diagram into a system. If you remember one line: From a diagram to a system — the red-line pass. Which redundancy choice earned its cost — and which did not?',
        direct:
          'Day 65 of Uneek Academy’s IT course: capstone, resilient edition. Firewall rule tables, backup schedules (3-2-1 with restore tests), and costed redundancy. The difference between a diagram and a system. Today’s promise, kept: add security and resilience layers to a network design — segmentation, backups, and failover — turning a diagram into a system. Today’s working words: Segmentation & security, Backup & restore plan, Redundancy where it counts — used, not just defined. If you remember one line: From a diagram to a system — the red-line pass. Which redundancy choice earned its cost — and which did not?',
        story:
          'A small office’s monthly restore test failed — the backup tape had never been readable. Day 65 of Uneek Academy’s Zero to IT-Ready course. Test restores, not backups. The red lines went on that weekend. The outcome is concrete — add security and resilience layers to a network design — segmentation, backups, and failover — turning a diagram into a system. My try-on: The security pass on your diagram: add a firewall rule table. The short version: From a diagram to a system — the red-line pass. Which redundancy choice earned its cost — and which did not?',
      },
    },
  },
  {
    id: 'it-d66',
    month: 5,
    week: 10,
    day: 66,
    dayIndex: 66,
    type: 'reading',
    title: 'Reading: Interview Preparation, Cert Roadmap & Your 90-Day Plan',
    duration: '30 min',
    summary:
      'By the end you can decode IT interview formats, map the certification ladder, and write your own dated 90-day plan — the path after day 70.',
    concepts: ['Interview formats', 'Certification roadmap', 'The 90-day plan'],
    reflection:
      'Which of the three interview formats scares you most — and what rehearsed answer would defuse it? One honest line.',
    tryOn:
      'Write your 90-day plan tonight: days 1–30 (cert study + apply), 31–60 (lab + interview practice), 61–90 (apply seriously + first role). Three bullets per phase, dated. The plan is the course’s final artefact.',
    cards: [
      {
        kind: 'hook',
        body: 'Seventy days built the skills. Today builds the doorway: interviews decoded, certifications mapped, ninety days planned.',
      },
      {
        kind: 'text',
        title: 'Interview formats (what to expect)',
        body: 'PHONE SCREEN — HR basics and enthusiasm; rehearse your two-sentence story. TECHNICAL — fundamentals questions (“what is a subnet?”, “walk me through a down server”) and script-reading; your flashcards and drills ARE this interview. HANDS-ON — troubleshoot this machine, cable this rack, fix this VM; your lab habit wins here. STAR stories (Situation, Task, Action, Result) frame every soft answer.',
      },
      {
        kind: 'definition',
        title: 'Certification roadmap (the map, from here)',
        body: 'COMPTIA A+ → help-desk/field roles (your week 1–5 material). NETWORK+ → network technician (your weeks 2–4 + week 11’s depth). SECURITY+ → security-adjacent roles (your week 6). Then branches: CCNA (cisco.netacad.com), Microsoft (learn.microsoft.com — AZ-900 cloud, MD-102 endpoints), Linux (LPIC-1 / RHCSA), AWS Cloud Practitioner. Certifications open doors; labs keep them open. The outline’s §3 shelf has the free study material for each.',
      },
      {
        kind: 'definition',
        title: 'The 90-day plan (the launch document)',
        body: 'Days 1–30: choose ONE cert, study 45 min/day (Messer/JIT playlists), polish portfolio (lab log + capstone + scripts). Days 31–60: home lab one evening a week, mock interviews (the flashcard game), apply to 5 roles/week. Days 61–90: apply to 10/week, interview, iterate stories, keep labbing. The 90-day plan is not a wish — it is a runbook. Yours, dated, tonight.',
      },
      {
        kind: 'story',
        title: 'The 90-day plan, followed',
        body: 'A learner wrote their plan on day 66 of this course — cert by day 30, applications by day 45, offer on day 84. “The plan made the chaos navigable,” they said. “Every Monday I checked three boxes. The job came out of box three.” Launch documents work because they survive tired weeks.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Interview formats rehearsed (10), cert chosen with one source pinned (8), the 90-day plan written and dated (8), reflection (4). Tomorrow: the cumulative drill.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'CompTIA certifications map: comptia.org',
          'Microsoft Learn (free training paths): learn.microsoft.com · Cisco Networking Academy: skillsforall.com',
          'Professor Messer’s study groups & exam tips: professormesser.com — the interview-prep shelf too',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The technical interview format (“what is a subnet?”, “walk me through a down server”) is rehearsed by…',
        options: [
          'Your flashcards and drills — the course WAS the preparation',
          'Buying a certification',
          'Reading job ads',
          'Nothing — interviews are random',
        ],
        answer: 0,
        explanation: 'The drills map to the formats.',
        concept: 'Interview formats',
      },
      {
        kind: 'truefalse',
        question: 'Certifications open doors; labs keep them open.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The map’s caption.',
        concept: 'Certification roadmap',
      },
      {
        kind: 'scenario',
        question: 'The 90-day plan’s first phase (days 1–30) centres on…',
        options: [
          'One cert studied daily + portfolio polish — then applications scale up',
          'Applying to 100 roles immediately',
          'Waiting for inspiration',
          'Starting a second course before finishing this one',
        ],
        answer: 0,
        explanation: 'The launch document’s shape.',
        concept: 'The 90-day plan',
      },
    ],
    share: {
      hook: 'Skills built; today builds the doorway.',
      question: 'What is the first checkbox of YOUR 90-day plan?',
      posts: {
        reflective:
          'Day 66 of Uneek Academy’s Zero to IT-Ready: interview formats decoded (phone, technical, hands-on — my drills rehearse each), the certification roadmap mapped (A+, Network+, Security+ → branches), and my 90-day plan written and dated. The launch-document story: “Every Monday I checked three boxes.” Launch documents survive tired weeks. What I can now do after today: decode IT interview formats, map the certification ladder, and write your own dated 90-day plan — the path after day 70. Names matter: Interview formats, Certification roadmap, The 90-day plan are working words now, not just definitions. What is the first checkbox of YOUR 90-day plan?',
        direct:
          'Day 66 of Uneek Academy’s IT course: interview prep, the certification roadmap (CompTIA → CCNA/Azure/Linux/cloud), and a dated 90-day plan. Seventy days built the skills; tonight built the doorway. The skill added today: decode IT interview formats, map the certification ladder, and write your own dated 90-day plan — the path after day 70. The mission today: Write your 90-day plan tonight: days 1–30 (cert study + apply), 31–60 (lab + interview practice), 61–90 (apply seriously + first role). The short version: Skills built; today builds the doorway. What is the first checkbox of YOUR 90-day plan?',
        story:
          'A learner wrote their 90-day plan on day 66 of Uneek Academy’s Zero to IT-Ready course. Day 84: the offer. “The plan made the chaos navigable.” Mine is dated as of tonight. What I can now do after today: decode IT interview formats, map the certification ladder, and write your own dated 90-day plan — the path after day 70. Today’s hands-on: Write your 90-day plan tonight: days 1–30 (cert study + apply), 31–60 (lab + interview practice), 61–90 (apply seriously + first role). The short version: Skills built; today builds the doorway. What is the first checkbox of YOUR 90-day plan?',
      },
    },
  },
  {
    id: 'it-d67',
    month: 5,
    week: 10,
    day: 67,
    dayIndex: 67,
    type: 'interactive',
    title: 'Practice: The Cumulative Drill — Every Reflex, One Session',
    duration: '30 min',
    summary:
      'The full course under drill: one circuit through every skill station — hardware to cloud to scripts — timed and scored.',
    concepts: ['Cumulative recall', 'The timed circuit', 'Gap map'],
    exercise:
      'THE CIRCUIT (ten stations, three minutes each, score as you go): (1) name every part inside a PC; (2) an OSI-layer spoken map; (3) subnet 192.168.40.0/24 into 4; (4) cable/connector identification (from photos or descriptions); (5) DHCP/DNS story in 30 seconds; (6) troubleshooting tree for “email down”; (7) security-question lightning (phishing tell, CIA, firewall rule); (8) Windows Server role matching; (9) cloud mapping (six names); (10) predict a script’s output. Record scores per station — the gap map for tomorrow’s quiz. HINT: stations 3 and 10 decide most of the final quiz’s shape.',
    tryOn:
      'The gap-map ritual: circle the two weakest stations, and tonight review ONLY those flashcard sets. Targeted revision beats general rereading.',
    cards: [
      {
        kind: 'hook',
        body: 'Every reflex, one circuit: the course runs through you station by station — and the map of your gaps draws itself.',
      },
      {
        kind: 'text',
        title: 'Why the circuit format',
        body: 'Real interviews and real days are circuits — questions jump domains; context-switching is the skill. The circuit also measures honestly: per-station scores beat a vague “I think I know it”. The format mirrors week 8’s olympiad logic but cumulative — sixty-seven days, ten stations.',
      },
      {
        kind: 'definition',
        title: 'The gap map (the point)',
        body: 'The drill’s product is not the score — it is the MAP. Two circled stations become tonight’s flashcard sets and tomorrow’s pre-quiz review. The method: measure, target, re-measure. Candidates who know their gaps study efficiently; candidates who do not, reread everything.',
      },
      {
        kind: 'story',
        title: 'The two weak stations',
        body: 'A learner’s circuit revealed subnetting and Windows Server roles as weak stations. Two evenings of targeted drill — not a full reread — and their final quiz score jumped fourteen points. “The map made the revision small,” they said. Small and aimed.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full circuit (24), scores per station logged (2), the gap map circled (2), targeted flashcards reviewed for the two weak stations (2). Final quiz tomorrow — the runbook week.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your complete flashcard shelf — all 69 prior days',
          'The d19 checkpoint’s question bank — the final quiz’s format sibling',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The cumulative drill’s product is…',
        options: [
          'The gap map — two weak stations targeted tonight',
          'The total score alone',
          'A certificate',
          'A new notebook',
        ],
        answer: 0,
        explanation: 'Measure, target, re-measure.',
        concept: 'Gap map',
      },
      {
        kind: 'truefalse',
        question: 'Circuit training — jumping between domains — mirrors how real interviews and real days work.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Context-switching is the skill.',
        concept: 'The timed circuit',
      },
      {
        kind: 'scenario',
        question: 'Your circuit shows subnetting as a weak station. Tonight: …',
        options: [
          'Targeted subnetting flashcards and drills — small and aimed',
          'Reread the entire course',
          'Skip revision — sleep on it',
          'Start a different topic',
        ],
        answer: 0,
        explanation: 'The map makes revision small.',
        concept: 'Gap map',
      },
    ],
    share: {
      hook: 'Sixty-seven days, ten stations — and a map of what to sharpen.',
      question: 'Which station of the circuit are you proudest of?',
      posts: {
        reflective:
          'Day 67 of Uneek Academy’s Zero to IT-Ready: the cumulative circuit — ten stations, three minutes each, from parts to scripts. My gap map circles [your two], targeted tonight. The two-weak-stations story: the map made the revision small — small and aimed. Final quiz tomorrow. The ground covered today: The full course under drill: one circuit through every skill station — hardware to cloud to scripts — timed and scored. The drill I ran: The gap-map ritual: circle the two weakest stations, and tonight review ONLY those flashcard sets. Which station of the circuit are you proudest of?',
        direct:
          'Day 67 of Uneek Academy’s IT course: cumulative drill day. Every reflex in one timed circuit — hardware, OSI, subnetting, security, server, cloud, scripts. The gap map IS the product. Final checkpoint next. The ground covered today: The full course under drill: one circuit through every skill station — hardware to cloud to scripts — timed and scored. Do this today: The gap-map ritual: circle the two weakest stations, and tonight review ONLY those flashcard sets. Today’s working words: Cumulative recall, The timed circuit, Gap map — used, not just defined. Which station of the circuit are you proudest of?',
        story:
          'A learner’s circuit revealed two weak stations. Two evenings of targeted drill — not a reread — and their final quiz score jumped fourteen points. Day 67 of Uneek Academy’s Zero to IT-Ready course. “The map made the revision small.” The drill I ran: The gap-map ritual: circle the two weakest stations, and tonight review ONLY those flashcard sets. Today’s working words: Cumulative recall, The timed circuit, Gap map — used, not just defined. The short version: Sixty-seven days, ten stations — and a map of what to sharpen. Which station of the circuit are you proudest of?',
      },
    },
  },
  {
    id: 'it-d68',
    month: 5,
    week: 10,
    day: 68,
    dayIndex: 68,
    type: 'interactive',
    title: 'FINAL CHECKPOINT: The Comprehensive Quiz & Capstone Certification',
    duration: '30 min',
    summary:
      'The final checkpoint: a comprehensive quiz over all ten weeks, the capstone evaluated, and the IT-Ready certification earned.',
    concepts: ['Final assessment', 'Capstone defence', 'IT-Ready certification'],
    exercise:
      'THE FINAL CHECKPOINT (scored, three parts): (1) QUIZ — the six questions below + five flashcards from your gap map; 70% for certification, retries allowed and mapped. (2) CAPSTONE DEFENCE: submit the diagram (v2, red lines included), the IP plan, and the one-page summary — and answer two review questions in writing (“why this subnetting?”, “what fails first and why?”). (3) PORTFOLIO AUDIT: tick the artefact list below. WHAT YOU SHOULD SEE: a scored result, a defended capstone, and a complete portfolio. HINT: the one-pager should read like a document you would hand a client.',
    tryOn:
      'The artefact list: lab log (days 12, 17, 23, 26, 35, 40, 47, 54), home-network map, tool docs, two scripts, capstone package, checkpoint scores. Ticking it is the certification ceremony.',
    cards: [
      {
        kind: 'hook',
        body: 'The final checkpoint: everything the course promised, measured. Quiz, capstone defence, portfolio audit — then the certification.',
      },
      {
        kind: 'text',
        title: 'How the final checkpoint works',
        body: 'Comprehensive quiz (six questions + your gap-map flashcards), the capstone defence above, and the portfolio audit. 70% earns the IT-Ready certification (C — Proficient — at 85%); below it, the map of weak weeks and a structured retry. Every result routes forward: even a pass has its next step in tomorrow’s ceremony.',
      },
      {
        kind: 'definition',
        title: 'The capstone defence',
        body: 'Defending the design is the interview-for-the-job: two written answers (“why this subnetting?”, “what fails first and why?”) prove the design is YOURS. Defences rehearse the technical interview’s whiteboard question. The one-pager — topology summary, address table, security decisions, budget table, bill of materials — is the capstone’s face.',
      },
      {
        kind: 'story',
        title: 'The portfolio that answered first',
        body: 'A graduate’s portfolio — capstone, scripts, lab log, checkpoint scores — answered the interviewer’s questions before they were asked. “I had read everything the night before,” the interviewer said. “The design defence was just confirming it was yours.” It was.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full checkpoint (24): quiz, gap-map flashcards, capstone defence written (3), portfolio audit ticked (3). Tomorrow: the olympics and the ceremony.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your complete portfolio — the audit’s checklist',
          'The d66 90-day plan — the certification’s first checkbox lives there',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The final checkpoint’s three parts are…',
        options: [
          'Comprehensive quiz, capstone defence, portfolio audit',
          'Quiz, essay, presentation',
          'Lab, quiz, attendance',
          'Interview, CV, quiz',
        ],
        answer: 0,
        explanation: 'The complete measure.',
        concept: 'Final assessment',
      },
      {
        kind: 'truefalse',
        question: 'The capstone defence includes written answers to “why this subnetting?” and “what fails first and why?”.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Proof the design is yours.',
        concept: 'Capstone defence',
      },
      {
        kind: 'scenario',
        question: 'Quiz result: 62% with weak spots in cloud and scripting. The method: …',
        options: [
          'The map of weak weeks + structured retry — then certification',
          'No certification ever',
          'Memorise the answers and retest blind',
          'Skip to job applications',
        ],
        answer: 0,
        explanation: 'Checkpoints route forward.',
        concept: 'Final assessment',
      },
      {
        kind: 'mcq',
        question: 'A /24 split into four equal subnets gives networks…',
        options: [
          '.0, .64, .128, .192 with mask /26',
          '.0, .32, .64, .96 with /27',
          '.0, .50, .100, .150 with /25',
          '.0, .128, .256, .384 with /24',
        ],
        answer: 0,
        explanation: 'Cumulative — the capstone’s plan math.',
        concept: 'Final assessment',
      },
      {
        kind: 'truefalse',
        question: '“Security OF the cloud” is the provider’s duty in the shared responsibility model.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Cumulative — the line from week 8.',
        concept: 'Final assessment',
      },
      {
        kind: 'scenario',
        question: 'A user reports a website down but email works. The first dependency you name in your troubleshooting tree: …',
        options: [
          'DNS resolution for the website name — breadth of the failure narrows the layer',
          'The server’s power supply',
          'The switch firmware',
          'The user’s password',
        ],
        answer: 0,
        explanation: 'Cumulative — the method, still working.',
        concept: 'Final assessment',
      },
    ],
    share: {
      hook: 'Everything the course promised, measured.',
      question: 'Which portfolio artefact are you proudest of presenting?',
      posts: {
        reflective:
          'Final checkpoint at Uneek Academy’s Zero to IT-Ready: the comprehensive quiz (70% for certification), the capstone defence (“why this subnetting?”, “what fails first?”), and the portfolio audit — lab log, maps, scripts, capstone, scores. The portfolio-answered-first story: evidence before questions. The IT-Ready certification: [your result]. What today covered, in one line: The final checkpoint: a comprehensive quiz over all ten weeks, the capstone evaluated, and the IT-Ready certification earned. The day’s vocabulary, now mine to use: Final assessment, Capstone defence, IT-Ready certification. If you remember one line: Everything the course promised, measured. Which portfolio artefact are you proudest of presenting?',
        direct:
          'FINAL CHECKPOINT done (Uneek Academy): comprehensive quiz across ten weeks, capstone defended in writing, portfolio audited. The IT-Ready certification is earned — and the 90-day plan starts Monday. What today covered, in one line: The final checkpoint: a comprehensive quiz over all ten weeks, the capstone evaluated, and the IT-Ready certification earned. Today’s task, if you are following along: The artefact list: lab log (days 12, 17, 23, 26, 35, 40, 47, 54), home-network map, tool docs, two scripts, capstone package, checkpoint scores. If you remember one line: Everything the course promised, measured. Which portfolio artefact are you proudest of presenting?',
        story:
          'A graduate’s portfolio answered the interviewer’s questions before they were asked. Day 68 of Uneek Academy’s Zero to IT-Ready course. “The design defence was just confirming it was yours.” Mine is defended as of today. What today covered, in one line: The final checkpoint: a comprehensive quiz over all ten weeks, the capstone evaluated, and the IT-Ready certification earned. Today’s hands-on: The artefact list: lab log (days 12, 17, 23, 26, 35, 40, 47, 54), home-network map, tool docs, two scripts, capstone package, checkpoint scores. The short version: Everything the course promised, measured. Which portfolio artefact are you proudest of presenting?',
      },
    },
  },
  {
    id: 'it-d69',
    month: 5,
    week: 10,
    day: 69,
    dayIndex: 69,
    type: 'interactive',
    title: 'The IT Olympics & Graduation Ceremony',
    duration: '30 min',
    summary:
      'The grand finale: the best games of all ten weeks, the final scores, the certificate, and the pledge to the 90-day plan.',
    concepts: ['Olympiad rounds', 'The certificate', 'The launch'],
    exercise:
      'THE IT OLYMPICS (six rounds, house rules, scores totalled): (1) Subnet Sprint (week 3); (2) OSI Relay (week 2); (3) Command Match (week 5); (4) Security Lightning (week 6); (5) Cloud Jeopardy (week 8); (6) Bug Hunt (week 9). Then THE CEREMONY: final scores read, the IT-Ready certificate awarded (your name, your scores, the date), the capstone presented in 90 seconds, and the 90-day plan signed. WHAT YOU SHOULD SEE: a room (or a call) celebrating evidence. HINT: invite someone to the ceremony — witnesses make commitments real.',
    tryOn:
      'The graduation pledge, spoken aloud: “In ninety days I will have [cert], [applications], and [lab goal] — because this course taught me to learn by doing.” Then date it.',
    cards: [
      {
        kind: 'hook',
        body: 'The olympiad of everything: six rounds of the games that taught the reflexes — and the ceremony that makes seventy days official.',
      },
      {
        kind: 'text',
        title: 'Why a ceremony',
        body: 'The completion effect (week 1’s lesson) needs a ritual to lock in: certificates, witnesses, and a spoken pledge convert effort into identity. You are not “someone who took a course” — you are someone who finished one, evidenced. The ceremony makes it official. Enjoy it on purpose.',
      },
      {
        kind: 'definition',
        title: 'The certificate (yours, earned)',
        body: 'Uneek Academy — Certificate of Completion: IT & Network Infrastructure: Zero to IT-Ready. Holder: [your name]. Score: [your checkpoint average]. Capstone: [your office]. Date: [today]. The certificate records evidence; the portfolio carries it. Both travel to LinkedIn, CVs, and interviews.',
      },
      {
        kind: 'story',
        title: 'The invite',
        body: 'A learner invited their sibling to their online graduation ceremony — six games, a certificate read aloud, a pledge spoken. The sibling recorded it. “That video is my confidence on bad days,” the learner said. Witnesses make commitments real — and memories portable.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full olympiad (20), the ceremony run (6): scores read, certificate filled, capstone presented, pledge spoken and dated (4). Tomorrow closes the course — bring the whole story.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your full game shelf — six weeks of decks, ready-made',
          'The 90-day plan (d66) — the pledge’s content, signed',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The ceremony exists because completion needs…',
        options: [
          'A ritual — certificates, witnesses, and a spoken pledge lock in the identity',
          'More quizzes',
          'A longer course',
          'Nothing — finishing is enough',
        ],
        answer: 0,
        explanation: 'The completion effect, applied.',
        concept: 'The certificate',
      },
      {
        kind: 'truefalse',
        question: 'The graduation pledge includes dated specifics — cert, applications, lab goal — because vague promises dissolve.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Date it — the ritual’s rule.',
        concept: 'The launch',
      },
      {
        kind: 'scenario',
        question: 'The olympiad’s six rounds come from…',
        options: [
          'The best games of weeks 2–9 — the reflexes, in competition form',
          'New games invented for the finale',
          'Random internet quizzes',
          'The certification exam',
        ],
        answer: 0,
        explanation: 'The house-of-games finale.',
        concept: 'Olympiad rounds',
      },
    ],
    share: {
      hook: 'Six rounds, one certificate, a pledge dated.',
      question: 'Who did you invite to the ceremony — and what did the pledge say?',
      posts: {
        reflective:
          'Day 69 of Uneek Academy’s Zero to IT-Ready: the IT Olympics (six rounds: subnet sprint, OSI relay, command match, security lightning, cloud Jeopardy, bug hunt) and the graduation ceremony — scores read, certificate earned, capstone presented in 90 seconds, 90-day pledge spoken and dated. The invite story: witnesses make commitments real. The video is my confidence on bad days. What today covered, in one line: The grand finale: the best games of all ten weeks, the final scores, the certificate, and the pledge to the 90-day plan. Who did you invite to the ceremony — and what did the pledge say?',
        direct:
          'Day 69 of Uneek Academy’s IT course: the IT Olympics and graduation. Six game rounds from ten weeks, the IT-Ready certificate, and a dated pledge to the 90-day plan. Seventy days: officially complete tomorrow. The ground covered today: The grand finale: the best games of all ten weeks, the final scores, the certificate, and the pledge to the 90-day plan. Today’s working words: Olympiad rounds, The certificate, The launch — used, not just defined. The short version: Six rounds, one certificate, a pledge dated. Who did you invite to the ceremony — and what did the pledge say?',
        story:
          'Invited my sibling to my graduation ceremony — six games, a certificate read aloud, a pledge spoken. Day 69 of Uneek Academy’s Zero to IT-Ready course. She recorded it. “That video is my confidence on bad days.” Today’s territory, mapped: The grand finale: the best games of all ten weeks, the final scores, the certificate, and the pledge to the 90-day plan. Today’s working words: Olympiad rounds, The certificate, The launch — used, not just defined. The short version: Six rounds, one certificate, a pledge dated. Who did you invite to the ceremony — and what did the pledge say?',
      },
    },
  },
  {
    id: 'it-d70',
    month: 5,
    week: 10,
    day: 70,
    dayIndex: 70,
    type: 'review',
    title: 'Course Complete: IT-Ready — The Road Goes On',
    duration: '30 min',
    summary:
      'Seventy days, from “what is a network?” to IT-Ready: the complete journey revisited, the artefacts inventoried, and the road ahead mapped.',
    concepts: ['Course complete'],
    tryOn:
      'The final teach-back: tell someone the whole journey in three minutes — from parts to capstone — and name the moment it clicked. Then open the 90-day plan and do checkbox one this week.',
    reviewTopics: [
      'Months 1–2: Parts, networks, addressing',
      'Month 3: Systems, security & the desk',
      'Month 4: Windows Server & cloud',
      'Month 5: Automation & capstone',
      'The road ahead: 90-day plan',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Seventy days ago, “network” was a big word. Today it is your vocabulary — and the road ahead is a plan, not a fog.',
      },
      {
        kind: 'list',
        title: 'The journey, mapped (five months)',
        items: [
          'Month 1 — parts and protocols: what is inside, how signals move (days 1–14).',
          'Month 2 — addressing and services: subnetting, DHCP/DNS, the first lab network (15–28).',
          'Month 3 — systems, security, the desk: Linux, servers, the CIA triad, help-desk craft (29–42).',
          'Month 4 — Windows Server and cloud: domains, GPO, the shared responsibility line (43–56).',
          'Month 5 — automation and capstone: three languages, two scripts, one designed office (57–70).',
        ],
      },
      {
        kind: 'text',
        title: 'The portfolio (your evidence)',
        body: 'Lab log (nine builds), home-network map, tool documentation, two scripts, the capstone package (diagram, IP plan, security plan, one-pager), checkpoint scores, and this course’s complete card shelf. Evidence beats claims — the portfolio says “I learn by doing” in documents.',
      },
      {
        kind: 'definition',
        title: 'The road ahead (it is a plan)',
        body: 'Your 90-day plan (d66) is the contract with your future self: cert study, applications, labs, iteration. The shelf keeps giving — Messer, Jeremy’s IT Lab, freeCodeCamp, Microsoft Learn, Cisco skillsforall. Return here for the reflexes; go there for the depth. And if you ever drift: pick ONE project — projects teach; tutorials collect.',
      },
      {
        kind: 'story',
        title: 'The message, one year later',
        body: 'A graduate messaged: “One year since day 1 of Uneek Academy. I am a network technician now. The capstone diagram hangs in my cube.” Seventy days of structure beat seven months of wandering — and the road, it turns out, did go on. Your turn.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The three-minute journey teach-back (8), the portfolio inventoried and shared (8), checkbox one of the 90-day plan started (10), the final reflection written (4). Day 70 is not the end — it is the launch.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your complete shelf — 70 days of cards, games, and labs',
          'The free-training shelf guide (library) — the study material for the road ahead',
          'automatetheboringstuff.com · cs50.harvard.edu · skillsforall.com · learn.microsoft.com — the depth shelves',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The portfolio’s purpose is…',
        options: [
          'Evidence that says “I learn by doing” in documents — claims are cheap, artefacts are not',
          'Decoration for the CV',
          'Course decoration',
          'A substitute for interviews',
        ],
        answer: 0,
        explanation: 'The course’s evidence doctrine.',
        concept: 'Course complete',
      },
      {
        kind: 'truefalse',
        question: 'The 90-day plan is the contract with your future self — and checkbox one is due this week.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Launch, not finish.',
        concept: 'Course complete',
      },
      {
        kind: 'scenario',
        question: 'Six months from now the momentum fades. The course’s counsel: …',
        options: [
          'Pick ONE project — projects teach; tutorials collect',
          'Restart the course from day 1',
          'Collect more tutorials',
          'Wait for motivation',
        ],
        answer: 0,
        explanation: 'The method, for the road.',
        concept: 'Course complete',
      },
    ],
    share: {
      hook: '“Network” was a big word. Now it is your vocabulary.',
      question: 'What was the moment it all clicked for you?',
      posts: {
        reflective:
          'Day 70 — COURSE COMPLETE (Uneek Academy’s Zero to IT-Ready): seventy days from “what is a network?” to a defended capstone, two scripts, nine lab builds, and an IT-Ready certification. The message story: “The capstone diagram hangs in my cube.” My portfolio is inventoried; my 90-day plan’s first checkbox starts this week. The road goes on. The drill I ran: The final teach-back: tell someone the whole journey in three minutes — from parts to capstone — and name the moment it clicked. The short version: “Network” was a big word. What was the moment it all clicked for you?',
        direct:
          'COURSE COMPLETE (Uneek Academy): IT & Network Infrastructure: Zero to IT-Ready — 70 days, ten weeks, five months. Parts to networks to domains to cloud to scripts to a defended capstone. IT-Ready — and the 90-day plan starts now. The ground covered today: Seventy days, from “what is a network?” to IT-Ready: the complete journey revisited, the artefacts inventoried, and the road ahead mapped. Today’s task, if you are following along: The final teach-back: tell someone the whole journey in three minutes — from parts to capstone — and name the moment it clicked. What was the moment it all clicked for you?',
        story:
          'A graduate’s message: “One year since day 1. I am a network technician now. The capstone diagram hangs in my cube.” Day 70 of my Uneek Academy’s Zero to IT-Ready course. Seventy days of structure beat seven months of wandering. The road goes on — my turn. The ground covered today: Seventy days, from “what is a network?” to IT-Ready: the complete journey revisited, the artefacts inventoried, and the road ahead mapped. Today’s working words: Course complete — used, not just defined. If you remember one line: “Network” was a big word. What was the moment it all clicked for you?',
      },
    },
  },
];
