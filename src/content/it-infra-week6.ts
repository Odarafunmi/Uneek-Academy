import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 6 (fully seeded).
 * Security, troubleshooting tools & working in IT. Core Final Checkpoint.
 */
export const itInfraWeek6: Lesson[] = [
  {
    id: 'it-d36',
    month: 3,
    week: 6,
    day: 36,
    dayIndex: 36,
    type: 'video',
    video: {
      youtubeId: 'SBcDGb9l6yo',
      title: 'The CIA Triad - CompTIA Security+ SY0-701 - 1.2',
      by: 'Professor Messer',
      note: 'The three goals behind all security work — from the free Security+ course the industry studies.',
    },
    title: 'Security Fundamentals: CIA, Threats & Phishing',
    duration: '30 min',
    summary:
      'By the end you can name the three goals of security, describe who attacks systems and why, and spot the classic phishing tells.',
    concepts: ['The CIA triad', 'Threat actors', 'Phishing & social engineering'],
    reflection:
      'Which of the three — confidentiality, integrity, availability — does a ransomware attack hurt most? (Trick: all three. One line each.)',
    tryOn:
      'The phishing hunt: open your email today’s spam/promotions folder and find ONE suspicious message. List its tells aloud (urgency? mismatched sender? link that hovers differently?). You are now harder to phish than most of the internet.',
    cards: [
      {
        kind: 'hook',
        body: 'Security is not paranoia — it is three goals, defended by people who know the attacker’s playbook. Today you get both.',
      },
      {
        kind: 'text',
        title: 'The CIA triad (the three goals)',
        body: 'CONFIDENTIALITY — only the right people see it (encryption, access controls). INTEGRITY — nothing and nobody changes it undetected (hashing, signatures). AVAILABILITY — it works when needed (redundancy, backups, DDoS defence). Every security control serves at least one goal; every attack harms at least one. The triad is the measuring stick of the whole field.',
      },
      {
        kind: 'definition',
        title: 'Threat actors (who is out there)',
        body: 'SCRIPT KIDDIES (low skill, loud tools), HACKTIVISTS (message-driven), CYBERCRIMINALS (money — ransomware, fraud), INSIDERS (the dangerous proximity), NATION-STATES (patience and budgets). Motive predicts method: criminals phish for money; insiders just log in. Defences are shaped by WHO you fear — the question is always “what do they want?”.',
      },
      {
        kind: 'definition',
        title: 'Phishing & social engineering',
        body: 'PHISHING is fraud by message: urgency, fear, curiosity — “your account closes today!”. Tells: mismatched sender addresses, links that hover differently to their text, requests for passwords (never legitimate), unexpected attachments, pressure to bypass process. Social engineering attacks the HUMAN because the human is cheaper than the firewall. The habit: hover before click; verify by a second channel; report, never just delete.',
      },
      {
        kind: 'list',
        title: 'The phishing tells (the spam-folder checklist)',
        items: [
          'Urgency or threats — “within 24 hours”.',
          'Sender address does not match the name (hover!).',
          'Links whose hover-URL differs from the text.',
          'Any request for your password — nobody legitimate asks.',
          'Unexpected attachments or “shared documents”.',
          'Asks you to bypass process or keep it secret.',
        ],
      },
      {
        kind: 'story',
        title: 'The invoice that almost was',
        body: 'A finance officer received “the CEO’s” urgent wire request — correct name, correct logo, real urgency. One habit saved it: they called the CEO to verify. It was not the CEO. The second-channel habit — verify unusual requests another way — is the cheapest control in security. Security awareness is not suspicion; it is a pause.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the CIA triad (6), triad applied to three attacks (8), the phishing hunt with tells listed (10), threat-actor matching (4), reflection (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer Security+ SY0-701 — free course (CIA Triad 1.2, Threat Actors 2.1, Impersonation 2.2): professormesser.com',
          'Phishing tells checklist (university security office): search “phishing warning signs” — many .edu guides are open',
          'Have I Been Pwned — see real breach scale: haveibeenpwned.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A control that keeps data unchanged and undetected-tampered serves which goal?',
        options: ['Integrity', 'Confidentiality', 'Availability', 'Authentication'],
        answer: 0,
        explanation: 'C — I — A: see it, trust it, use it.',
        concept: 'The CIA triad',
      },
      {
        kind: 'truefalse',
        question: 'Any legitimate organisation may ask for your password by email.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Nobody legitimate ever asks. Ever.',
        concept: 'Phishing & social engineering',
      },
      {
        kind: 'scenario',
        question: 'An “urgent” wire request comes from “the CEO”. The security-habit response: …',
        options: [
          'Verify by a second channel — call the CEO directly; the habit saved the finance officer',
          'Send it quickly — the CEO is important',
          'Reply to the email asking if it is really them',
          'Forward it to a colleague to handle',
        ],
        answer: 0,
        explanation: 'Security awareness is a pause, not suspicion.',
        concept: 'Phishing & social engineering',
      },
    ],
    share: {
      hook: 'Security is three goals, defended by people who know the playbook.',
      question: 'What did your phishing hunt find?',
      posts: {
        reflective:
          'Day 36 of Uneek Academy’s Zero to IT-Ready: security fundamentals — the CIA triad (confidentiality, integrity, availability), threat actors (motive predicts method), and the phishing tells. Hunted my spam folder and listed a real lure’s tells. The almost-invoice story: verify unusual requests by a second channel. A pause, not suspicion. What I can now do after today: name the three goals of security, describe who attacks systems and why, and spot the classic phishing tells. The drill I ran: The phishing hunt: open your email today’s spam/promotions folder and find ONE suspicious message. What did your phishing hunt find?',
        direct:
          'Day 36 of Uneek Academy’s IT course: security fundamentals. CIA triad as the measuring stick, who attacks and why, and the six phishing tells — hover before click, never give the password, report and verify. Cheapest control in security: a habit. Today’s promise, kept: name the three goals of security, describe who attacks systems and why, and spot the classic phishing tells. Names matter: The CIA triad, Threat actors, Phishing & social engineering are working words now, not just definitions. The short version: Security is three goals, defended by people who know the playbook. What did your phishing hunt find?',
        story:
          'A finance officer got “the CEO’s” urgent wire request — real name, real logo, real urgency. Day 36 of Uneek Academy’s Zero to IT-Ready course. One habit saved it: they called the CEO. It was not the CEO. Second-channel verification is now one of my habits too. My try-on: The phishing hunt: open your email today’s spam/promotions folder and find ONE suspicious message. Names matter: The CIA triad, Threat actors, Phishing & social engineering are working words now, not just definitions. The short version: Security is three goals, defended by people who know the playbook. What did your phishing hunt find?',
      },
    },
  },
  {
    id: 'it-d37',
    month: 3,
    week: 6,
    day: 37,
    dayIndex: 37,
    type: 'video',
    video: {
      youtubeId: 'bi1505c0a-M',
      title: 'What Does A Firewall Do',
      by: 'PowerCert Animated Videos',
      note: 'The gatekeeper explained visually — rules, order, and the default posture of careful networks.',
    },
    title: 'Firewalls, ACLs, Encryption & MFA',
    duration: '30 min',
    summary:
      'By the end you can read a firewall rule’s order, explain what an ACL does, and say why MFA and encryption are non-negotiable.',
    concepts: ['Firewall rules & order', 'ACLs', 'Encryption & MFA'],
    reflection:
      '“Deny all, allow some” vs “allow all, deny some” — which does your home router run? One line each, and your guess at home.',
    tryOn:
      'Read your own firewall tonight: open Windows Firewall (wf.msc) or your router’s security page and read five rules aloud with their verdicts. You are reading the gatekeeper’s rulebook — practice for every firewall you will ever meet.',
    cards: [
      {
        kind: 'hook',
        body: 'The bouncer, the list, the locks, and the double-check: today’s four controls stand between every network and the wild internet.',
      },
      {
        kind: 'text',
        title: 'Firewall rules & order',
        body: 'A firewall matches traffic (source, destination, port) and returns allow/deny — evaluated TOP DOWN, first match wins. A broad “allow” above a specific “deny” silently disables it — order is policy. The professional posture: DEFAULT-DENY (deny everything, allow only what is needed) — the guest-list club, not the open door.',
      },
      {
        kind: 'definition',
        title: 'ACLs (the router’s list)',
        body: 'An ACCESS CONTROL LIST is the rulebook applied to a router or switch interface: permit or deny by address, port, protocol — the same top-down logic as firewalls, one layer closer to the packets. Cisco’s “standard ACLs” (by source) vs “extended” (by everything) are classic interview vocabulary. “Allow or deny?” drills make the logic reflex.',
      },
      {
        kind: 'definition',
        title: 'Encryption & MFA (the lock and the double-check)',
        body: 'ENCRYPTION scrambles data so only the right keys read it — at rest (disk) and in transit (TLS, week 3’s padlock). MFA — multi-factor authentication — demands two proofs: something you KNOW (password), HAVE (phone/key), ARE (fingerprint). Passwords get stolen; your phone does not. MFA is the single highest-value security habit in the industry’s opinion — and the one to set up on your own accounts tonight.',
      },
      {
        kind: 'list',
        title: 'The four controls on one page',
        items: [
          'Firewall — border bouncer; default-deny; order is policy.',
          'ACL — the router interface’s permit/deny list.',
          'Encryption — the lock: TLS in transit, BitLocker/LUKS at rest.',
          'MFA — the double-check: know + have + are.',
          'The temporary-opening rule: every hole gets an owner and an expiry.',
        ],
      },
      {
        kind: 'story',
        title: 'The permanent hole',
        body: 'A contractor needed RDP for one weekend. Someone opened 3389 “temporarily”. Two years and one audit later, it was the network’s worst risk — found still open. Temporary openings are the firewall’s most common lie. The rule: owner and expiry on every hole.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the firewall guide (5), your own rulebook read aloud (8), allow-or-deny? ten-rule quiz (7), MFA set up on ONE real account today (8), reflection (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer — “Firewall Types” (SY0-701 3.2), “Multifactor Authentication” (4.6), “Encrypting Data” (1.4): professormesser.com',
          'Jeremy’s IT Lab — “Standard ACLs | Day 34”: youtube.com — search “Jeremy’s IT Lab ACL day 34”',
          'Cloudflare Learning Center — firewalls & TLS: cloudflare.com/learning',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Firewall rules are evaluated…',
        options: [
          'Top down — first match wins; order is policy',
          'Bottom up — last match wins',
          'Alphabetically by rule name',
          'By statistical majority',
        ],
        answer: 0,
        explanation: 'A broad allow above a specific deny silently wins.',
        concept: 'Firewall rules & order',
      },
      {
        kind: 'truefalse',
        question: 'MFA requires two proofs such as a password AND a phone — stolen passwords alone stop being enough.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Know + have + are — the highest-value habit in security.',
        concept: 'Encryption & MFA',
      },
      {
        kind: 'scenario',
        question: 'An audit finds port 3389 open to the internet “for a contractor, two years ago”. The deeper failure: …',
        options: [
          'Process — temporary openings without owners or expiry dates',
          'The firewall being too slow',
          'The contractor’s laptop',
          'Weak antivirus',
        ],
        answer: 0,
        explanation: 'Temporary openings are the firewall’s most common lie.',
        concept: 'Firewall rules & order',
      },
    ],
    share: {
      hook: 'The bouncer, the list, the locks, and the double-check.',
      question: 'Did you set up MFA on a real account today?',
      posts: {
        reflective:
          'Day 37 of Uneek Academy’s Zero to IT-Ready: firewalls (top-down, default-deny), ACLs (the router’s permit/deny list), encryption (TLS and at-rest locks), and MFA — set up on my email today. Read my own firewall rulebook aloud; found one “temporary” port from a year ago. Owner and expiry on every hole. My try-on: Read your own firewall tonight: open Windows Firewall (wf.msc) or your router’s security page and read five rules aloud with their verdicts. Today’s working words: Firewall rules & order, ACLs, Encryption & MFA — used, not just defined. Did you set up MFA on a real account today?',
        direct:
          'Day 37 of Uneek Academy’s IT course: the four controls — firewall, ACL, encryption, MFA. Order is policy; default-deny is the posture; MFA is the double-check nobody skips. Read your own firewall rules tonight — the practice is free. The skill added today: read a firewall rule’s order, explain what an ACL does, and say why MFA and encryption are non-negotiable. The day’s vocabulary, now mine to use: Firewall rules & order, ACLs, Encryption & MFA. If you remember one line: The bouncer, the list, the locks, and the double-check. Did you set up MFA on a real account today?',
        story:
          'A contractor needed RDP for one weekend. The port was still open two years later. Day 37 of Uneek Academy’s Zero to IT-Ready course. The audit found it; the lesson stuck: temporary openings are the firewall’s most common lie. Today’s promise, kept: read a firewall rule’s order, explain what an ACL does, and say why MFA and encryption are non-negotiable. Names matter: Firewall rules & order, ACLs, Encryption & MFA are working words now, not just definitions. If you remember one line: The bouncer, the list, the locks, and the double-check. Did you set up MFA on a real account today?',
      },
    },
  },
  {
    id: 'it-d38',
    month: 3,
    week: 6,
    day: 38,
    dayIndex: 38,
    type: 'video',
    video: {
      youtubeId: 'ZpAXlvFgG7Q',
      title: 'Network troubleshooting commands: ipconfig, ping, tracert, nslookup',
      by: 'Network troubleshooting · practical walkthrough',
      note: 'The four commands of the trade, demonstrated on live faults — plus the workplace around them.',
    },
    title: 'Troubleshooting Tools & Working in IT',
    duration: '30 min',
    summary:
      'By the end you can run the four-command triage in order and describe how real IT teams work — tickets, SLAs, escalation, documentation.',
    concepts: ['The four commands', 'The isolation order', 'IT operations at work'],
    reflection:
      'Where does each tool sit in the isolation order — link, address, path, DNS, service? One line each. The order is the career asset.',
    tryOn:
      'Run the full triad sequence on live traffic with narration: ipconfig /all → ping gateway → ping 8.8.8.8 → nslookup site → tracert site. Read every output ALOUD before the next command. Silent clicking is not troubleshooting.',
    cards: [
      {
        kind: 'hook',
        body: 'The tools of fault-finding and the customs of the workplace: today the Core track’s two halves meet — finding faults and holding the job.',
      },
      {
        kind: 'list',
        title: 'The four commands (and what each proves)',
        items: [
          'ipconfig /all — address, mask, gateway, DNS? (link & layer 3 state).',
          'ping gateway, then 8.8.8.8 — the local road, then the internet road.',
          'nslookup name [resolver] — do names resolve? With whom? (layer 7 first half).',
          'tracert name — where does it break along the path? Hops and latency.',
          'The order: link → address → path → DNS → service. Tools change; the order is the asset.',
        ],
      },
      {
        kind: 'definition',
        title: 'Wireshark (the microscope)',
        body: 'When the four commands are not enough, WIRESHARK captures the packets themselves — the frames of week 2 made visible. You will only need its basics: capture on an interface, filter (http, dns, ip.addr==…), follow a stream. It is the tool that turns “it is slow somewhere” into “the server answers in 300 ms here”. Free, open source, and career gold on a CV.',
      },
      {
        kind: 'definition',
        title: 'IT operations at work (the customs)',
        body: 'TICKETS are the unit of work: priority, category, assignment. SLAs — service level agreements — promise response and fix times (“P1: respond in 15 minutes”). ESCALATION is the ladder: help desk → sysadmin → vendor. CHANGE MANAGEMENT: big changes get planned, approved, and documented — because “it worked before the change” is the most expensive sentence in IT. DOCUMENTATION is not bureaucracy; it is the team’s memory (your closing notes from week 1, at scale).',
      },
      {
        kind: 'story',
        title: 'The change that was not documented',
        body: 'A firewall rule changed at 4pm “to fix one user”. By 6pm the payments system was unreachable — nobody knew the change existed. It took four hours to find one missing rule. The post-mortem: change management. Every change, documented, reversible. The customs exist because of evenings like that.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the command walkthrough (6), the narrated triad sequence on live traffic (10), tracert reading ×2 (5), the workplace vocabulary from memory (SLA, escalation, change management) (6), reflection (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Wireshark intro (Chris Greer lesson 1): youtube.com — search “Chris Greer learn wireshark 15 minutes”',
          'Professor Messer — “Document Types” (A+ 220-1102 4.1) & “Change Management” (4.2): professormesser.com',
          'mtr — the live traceroute hybrid: search “mtr network tool”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In the isolation order, the path test (tracert) sits…',
        options: [
          'After the gateway responds, before DNS and the service',
          'Always first',
          'Last, as a summary',
          'Only for wireless',
        ],
        answer: 0,
        explanation: 'Link → address → path → DNS → service.',
        concept: 'The isolation order',
      },
      {
        kind: 'truefalse',
        question: 'An SLA promises response and fix times — e.g. a P1 incident gets a 15-minute response.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The customs of the workplace — vocabulary that runs the job.',
        concept: 'IT operations at work',
      },
      {
        kind: 'scenario',
        question: 'A firewall rule changed at 4pm; payments died by 6pm; nobody knew of the change. The prevention: …',
        options: [
          'Change management — every change planned, documented, reversible',
          'A faster firewall',
          'More monitoring only',
          'A longer SLA',
        ],
        answer: 0,
        explanation: '“It worked before the change” — the most expensive sentence in IT.',
        concept: 'IT operations at work',
      },
    ],
    share: {
      hook: 'Finding faults and holding the job — the Core track’s two halves meet.',
      question: 'Which workplace custom surprised you most?',
      posts: {
        reflective:
          'Day 38 of Uneek Academy’s Zero to IT-Ready: the four-command triage in order (ipconfig → ping → nslookup → tracert, narrated live) and the customs of IT work — tickets, SLAs, escalation, change management. The undocumented-change story: four hours for one missing rule. Tools change; the order is the asset. Wireshark next on my list. The skill added today: run the four-command triage in order and describe how real IT teams work — tickets, SLAs, escalation, documentation. If you remember one line: Finding faults and holding the job — the Core track’s two halves meet. Which workplace custom surprised you most?',
        direct:
          'Day 38 of Uneek Academy’s IT course: troubleshooting tools and working in IT. The four commands in isolation order, Wireshark as the microscope, and the workplace vocabulary — SLA, escalation, change management. This is the job, described honestly. The skill added today: run the four-command triage in order and describe how real IT teams work — tickets, SLAs, escalation, documentation. Names matter: The four commands, The isolation order, IT operations at work are working words now, not just definitions. The short version: Finding faults and holding the job — the Core track’s two halves meet. Which workplace custom surprised you most?',
        story:
          'A firewall rule changed at 4pm “to fix one user”; payments were unreachable by 6pm. Day 38 of Uneek Academy’s Zero to IT-Ready course. Four hours to find one undocumented change. The customs exist because of evenings like that. What I can now do after today: run the four-command triage in order and describe how real IT teams work — tickets, SLAs, escalation, documentation. Today’s hands-on: Run the full triad sequence on live traffic with narration: ipconfig /all → ping gateway → ping 8.8.8.8 → nslookup site → tracert site. Which workplace custom surprised you most?',
      },
    },
  },
  {
    id: 'it-d39',
    month: 3,
    week: 6,
    day: 39,
    dayIndex: 39,
    type: 'interactive',
    title: 'Practice: Phishing, ACLs & the Decision Tree',
    duration: '30 min',
    summary:
      'The Core track’s final drills: spot the phish, rule the ACL, and walk the “network is down” decision tree.',
    concepts: ['Security reflexes', 'Allow or deny', 'Decision trees'],
    exercise:
      'Three drill sets: (1) PHISHING SPOT — ten message cards (realistic lures), flagged safe/phish with the tell named; (2) ACL ALLOW-OR-DENY? — ten rule requests ordered into a working list (watch for order bugs!); (3) THE DECISION TREE — “the network is down” scenarios walked step by step: which question first, which command, which fix — the tree from weeks 1–6, now complete.',
    tryOn:
      'The tree on the wall, final form: LINK? → ADDRESS/GATEWAY? → PATH? → DNS? → SERVICE? — with the command for each fork. Tomorrow’s final checkpoint uses exactly this.',
    cards: [
      {
        kind: 'hook',
        body: 'Final drills before the Core checkpoint: the baddies spotted, the rules ordered, the tree walked. Everything converges tomorrow.',
      },
      {
        kind: 'list',
        title: 'The complete decision tree (wall version)',
        items: [
          'LINK? — cable/Wi-Fi associated, link lights, ipconfig shows 169.254? (no → layer 1/2).',
          'ADDRESS & GATEWAY? — valid IP, mask; ping the gateway (no → DHCP or config).',
          'PATH? — ping 8.8.8.8; tracert for where it breaks (no → routing/ISP).',
          'DNS? — nslookup; try 8.8.8.8 as resolver (broken → DNS config/server).',
          'SERVICE? — by IP or port? curl/telnet/nc to the port (broken → the app).',
          'Every fork has a command. Every command has an expected output. Predict, then run.',
        ],
      },
      {
        kind: 'definition',
        title: 'Order bugs in ACLs',
        body: 'The ACL drill’s trap: rules are top-down. “Deny 10.0.0.5” AFTER “permit 10.0.0.0/8” never fires — the permit matched first. Reordering is the fix. This one bug pattern explains half of all firewall tickets — and spotting it is a party trick in interviews.',
      },
      {
        kind: 'story',
        title: 'The tree in anger',
        body: 'A real outage: “nobody can work!” The trainee asked ONE question from the tree — “can you ping your gateway?” — and heard “what is a gateway?”. Five minutes later: the office router had died overnight. Not the ISP, not the cloud: the box in the cupboard. The tree finds the box in the cupboard.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three drill sets (22), the wall tree finalised (5), and the two hardest scenarios redone from memory (3). Checkpoint tomorrow — this wall is the study sheet.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your weeks 1–6 command sheets — the tree’s evidence base',
          'Phishing examples for extra cards: search “phishing email examples” (security vendor education pages)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The decision tree’s FIRST fork asks…',
        options: [
          'Is the link up? — cable/Wi-Fi/physical, before everything else',
          'Is DNS working?',
          'Is the website down?',
          'What did the user change?',
        ],
        answer: 0,
        explanation: 'Start at the bottom — the week-1 rule, now a tree.',
        concept: 'Decision trees',
      },
      {
        kind: 'truefalse',
        question: 'An ACL that permits 10.0.0.0/8 BEFORE denying 10.0.0.5 never blocks 10.0.0.5.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Top-down, first match wins — the order bug.',
        concept: 'Allow or deny',
      },
      {
        kind: 'scenario',
        question: 'A phish card reads “your mailbox is full — click here within 24 hours or lose emails”. The tell: …',
        options: [
          'Urgency plus a credential-capture link — classic phishing',
          'Nothing — mailboxes do fill up',
          'The grammar is fine, so it is safe',
          'It came from inside the company',
        ],
        answer: 0,
        explanation: 'The tells checklist — reflexes before the click.',
        concept: 'Security reflexes',
      },
    ],
    share: {
      hook: 'The baddies spotted, the rules ordered, the tree walked.',
      question: 'Which drill set humbled you most before the checkpoint?',
      posts: {
        reflective:
          'Day 39 of Uneek Academy’s Zero to IT-Ready: final Core drills — phishing spot (ten lures), ACL allow-or-deny (the order bug!), and the complete decision tree on the wall. LINK → ADDRESS → PATH → DNS → SERVICE, each fork with its command. The tree-in-anger story: one question found the dead router in the cupboard. Checkpoint tomorrow. The ground covered today: The Core track’s final drills: spot the phish, rule the ACL, and walk the “network is down” decision tree. If you remember one line: The baddies spotted, the rules ordered, the tree walked. Which drill set humbled you most before the checkpoint?',
        direct:
          'Day 39 of Uneek Academy’s IT course: practice day — phishing spotting, ACL ordering, and the full “network is down” decision tree. Every fork has a command; every command has an expected output. Predict, then run. Core Final Checkpoint tomorrow. The ground covered today: The Core track’s final drills: spot the phish, rule the ACL, and walk the “network is down” decision tree. Do this today: The tree on the wall, final form: LINK? → ADDRESS/GATEWAY? → PATH? → DNS? → SERVICE? — with the command for each fork. Which drill set humbled you most before the checkpoint?',
        story:
          'A real outage: “nobody can work!” One question from the tree — “can you ping your gateway?” Day 39 of Uneek Academy’s Zero to IT-Ready course. Five minutes later: the router in the cupboard had died. Not the ISP. The tree finds the box in the cupboard. The ground covered today: The Core track’s final drills: spot the phish, rule the ACL, and walk the “network is down” decision tree. My try-on: The tree on the wall, final form: LINK? → ADDRESS/GATEWAY? → PATH? → DNS? → SERVICE? — with the command for each fork. Which drill set humbled you most before the checkpoint?',
      },
    },
  },
  {
    id: 'it-d40',
    month: 3,
    week: 6,
    day: 40,
    dayIndex: 40,
    type: 'interactive',
    title: 'Core Final Checkpoint: Quiz & Broken-Network Lab',
    duration: '30 min',
    summary:
      'The Core track’s final assessment: a cumulative quiz and a deliberately broken small-office network to diagnose and repair. Passes unlock “IT Foundations Ready”.',
    concepts: ['Cumulative assessment', 'Fault diagnosis', 'Repair & verification'],
    exercise:
      'THE CORE FINAL (scored, two parts): (1) QUIZ — the six questions below plus your own ten flashcards from the whole Core track (week 1–6 topics); 70% for the badge, retries always allowed. (2) LAB: in Packet Tracer, load or build a small-office network with FOUR planted faults — addressing overlap, a missing VLAN, a missing static route, and a blocking ACL. Find and fix each using the decision tree; log every step (symptom → tree fork → command → fix). WHAT YOU SHOULD SEE: every ping restored end to end, and four logged diagnosis entries. HINT: run the tree from the wall — LINK first, always.',
    tryOn:
      'The log entry format for each fault: SYMPTOM → FORK → COMMAND → FIX → PROOF. Five lines per fault. This format IS the interview answer format.',
    cards: [
      {
        kind: 'hook',
        body: 'The Core track’s summit: everything you have learned, measured against a broken network that needs YOU. This is the job, in one afternoon.',
      },
      {
        kind: 'text',
        title: 'What “IT Foundations Ready” means',
        body: 'Passing this checkpoint certifies what the industry calls FOUNDATIONS: hardware and OS words, networking basics, addressing and subnetting, core services, switching and routing, servers and security, and the troubleshooting method with real tools. It is the content of CompTIA A+ / Network+ cores — and the floor of every help-desk and junior technician role. The certificate page and “what’s next” (the Extension track — Windows Server, cloud, automation, capstone) unlock tonight.',
      },
      {
        kind: 'definition',
        title: 'The four planted faults (the lab’s anatomy)',
        body: 'ADDRESSING OVERLAP — two devices share an IP (symptom: intermittent chaos; fix: the plan). MISSING VLAN — a device in the wrong room (symptom: cannot reach the right peers). MISSING ROUTE — the one-way conversation from week 4 (symptom: works one direction). BLOCKING ACL — the order bug from yesterday (symptom: one path refused). Four faults, four forks of the tree, one method.',
      },
      {
        kind: 'story',
        title: 'The first repair',
        body: 'Every tech remembers their first complete repair — symptom to proof, alone. One learner’s was exactly this lab: forty minutes, four faults, one clean log. “That was when it stopped being theory,” they said. Tonight the same sentence is available to you.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the checkpoint (22): quiz, flashcards, the four-fault lab with logged five-line entries. Score and log (3), and the one paragraph: which fork of the tree needs more drilling (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your wall tree + all six weeks of logs — the only study sheet you need',
          'SubnetIPv4.com for last-minute ladder warm-ups: subnetipv4.com',
          'The Extension track awaits — week 7 begins with Windows Server and Active Directory for real',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Symptom: one direction pings, the other does not, between two offices. The planted fault is likely…',
        options: [
          'A missing static route — the return path from week 4’s lesson',
          'A DNS typo',
          'A dead monitor',
          'A full disk',
        ],
        answer: 0,
        explanation: 'Networking is a two-way conversation.',
        concept: 'Fault diagnosis',
      },
      {
        kind: 'truefalse',
        question: 'The Core Final Checkpoint passing score is 70%, with retries always allowed and never blocking.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Assessment as a map — not a gate.',
        concept: 'Cumulative assessment',
      },
      {
        kind: 'scenario',
        question: 'Your five-line log entry format is…',
        options: [
          'Symptom → fork → command → fix → proof — the interview answer format',
          'Problem → solution',
          'Time spent → outcome',
          'Ticket number → close',
        ],
        answer: 0,
        explanation: 'Five lines per fault — method made visible.',
        concept: 'Repair & verification',
      },
      {
        kind: 'mcq',
        question: 'An ACL denies a host that should be allowed — but the deny sits after a broad permit. The fix: …',
        options: [
          'Reorder — top-down, first match wins; the broad permit swallowed the deny',
          'Add a second deny',
          'Restart the router',
          'Widen the permit',
        ],
        answer: 0,
        explanation: 'The order bug — half of all firewall tickets.',
        concept: 'Fault diagnosis',
      },
      {
        kind: 'truefalse',
        question: '“IT Foundations Ready” covers the floor of help-desk and junior technician roles.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The summit of the Core track — and the floor of the job.',
        concept: 'Cumulative assessment',
      },
      {
        kind: 'scenario',
        question: 'Mid-lab you are stuck. The method says…',
        options: [
          'Return to the tree — LINK first — and run the fork’s command with a predicted output',
          'Guess the most complex fault',
          'Rebuild the whole topology',
          'Skip to the quiz',
        ],
        answer: 0,
        explanation: 'The tree carries you — that is what it is for.',
        concept: 'Repair & verification',
      },
    ],
    share: {
      hook: 'The Core summit: a broken network that needs YOU.',
      question: 'Which planted fault took you longest — and which tree fork found it?',
      posts: {
        reflective:
          'Core Final Checkpoint at Uneek Academy’s Zero to IT-Ready — the cumulative quiz and the four-fault broken network: addressing overlap, wrong VLAN, missing route, order-bug ACL. Five-line log entries (symptom → fork → command → fix → proof) for each. “IT Foundations Ready” unlocked. The first repair that stopped being theory. On to the Extension. The drill I ran: The log entry format for each fault: SYMPTOM → FORK → COMMAND → FIX → PROOF. The short version: The Core summit: a broken network that needs YOU. Which planted fault took you longest — and which tree fork found it?',
        direct:
          'Core track COMPLETE (Uneek Academy, Zero to IT-Ready): six weeks — foundations, networking, addressing, building, systems, security — and the final checkpoint passed with a repaired small-office network. IT Foundations Ready. The Extension (Windows Server, cloud, automation, capstone) starts next. Do this today: The log entry format for each fault: SYMPTOM → FORK → COMMAND → FIX → PROOF. Names matter: Cumulative assessment, Fault diagnosis, Repair & verification are working words now, not just definitions. If you remember one line: The Core summit: a broken network that needs YOU. Which planted fault took you longest — and which tree fork found it?',
        story:
          'Every tech remembers their first complete repair — symptom to proof, alone. Day 40 of Uneek Academy’s Zero to IT-Ready course. Mine was tonight: forty minutes, four faults, one clean log. It stopped being theory. Today’s territory, mapped: The Core track’s final assessment: a cumulative quiz and a deliberately broken small-office network to diagnose and repair. Today’s hands-on: The log entry format for each fault: SYMPTOM → FORK → COMMAND → FIX → PROOF. If you remember one line: The Core summit: a broken network that needs YOU. Which planted fault took you longest — and which tree fork found it?',
      },
    },
  },
  {
    id: 'it-d41',
    month: 3,
    week: 6,
    day: 41,
    dayIndex: 41,
    type: 'interactive',
    title: 'Game Day: The Help-Desk Floor',
    duration: '30 min',
    summary:
      'Core track celebration with purpose: ticket triage relay, layer-and-tool bingo, and the “explain it to the user” rounds.',
    concepts: ['Triage under pressure', 'Whole-method recall', 'Plain-language skill'],
    exercise:
      'Three games: (1) TICKET TRIAGE RELAY — twelve ticket cards (“the internet is down”, “I cannot print”, “the VPN drops hourly”…) triaged in 60 seconds each: first reply + tree fork + first command; (2) TOOL BINGO — call the fault (“names fail!”), mark nslookup/IP-config/ping/tracert on the grid; (3) EXPLAIN IT TO THE USER — technical fixes rephrased for a non-technical caller in one sentence, judged by the group.',
    tryOn:
      'Game rule: the “explain it” sentence must contain NO jargon — no “DNS”, no “layer 3”. The constraint trains the skill the help desk is actually judged on.',
    cards: [
      {
        kind: 'hook',
        body: 'The Core track closes at the help desk: tickets flying, tools called, and every fix explained like a human. Play is how the job gets rehearsed.',
      },
      {
        kind: 'list',
        title: 'Triage deck (sample tickets)',
        items: [
          '“The internet is down” (whole office) — link first; the tree’s first fork.',
          '“I cannot print” (one user) — address of the printer; the reservation story.',
          '“My laptop says 169.254” — DHCP; the badge diagnosis.',
          '“The site loads but says not secure” — the certificate; beat 3 of the story.',
          '“It is slow after yesterday’s change” — change management; the undocumented rule.',
        ],
      },
      {
        kind: 'text',
        title: 'Why the plain-language constraint',
        body: 'Help-desk work is judged on what the USER experiences: calm, clear, kind words that move the fix forward. “Let me check your address settings — can you run ipconfig with me?” beats any technical display. The games train triage AND translation — because the job needs both, and interviews listen for both.',
      },
      {
        kind: 'story',
        title: 'The relay that became a job',
        body: 'A study group’s triage relays produced one member’s interview answers verbatim: first replies, tree forks, plain-language explainers. The interviewer later admitted: “your answers sounded like someone who had already worked the desk.” The game had scripted the calm.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, full rounds (22), jargon-free explainers recorded for the two hardest tickets (5), scores on the log sheet (3). This deck reappears at the final week’s olympiad.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Real ticket language: reddit.com/r/talesfromtechsupport',
          'Your weeks 1–6 closing notes — the deck’s script source',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Ticket: “the internet is down” for a whole office. The first triage move: …',
        options: [
          'Link check — is it one user or everyone? Then the tree’s first fork',
          'Restart the ISP modem',
          'Reinstall the browser',
          'Check the DNS server first',
        ],
        answer: 0,
        explanation: 'Scope first, then the tree — triage in one breath.',
        concept: 'Triage under pressure',
      },
      {
        kind: 'truefalse',
        question: 'The “explain it” rule: no jargon in the user-facing sentence.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The skill the help desk is judged on.',
        concept: 'Plain-language skill',
      },
      {
        kind: 'scenario',
        question: 'A user reports “my laptop says 169.254”. Your diagnosis, in game tempo: …',
        options: [
          'DHCP never answered — the self-assigned badge; check the link first',
          'The laptop is broken',
          'The internet is down',
          'A virus',
        ],
        answer: 0,
        explanation: 'The badge diagnosis — reflex by now.',
        concept: 'Whole-method recall',
      },
    ],
    share: {
      hook: 'Tickets flying, tools called, every fix explained like a human.',
      question: 'Which ticket’s plain-language version was hardest to write?',
      posts: {
        reflective:
          'Game day closing the Core track (Uneek Academy’s Zero to IT-Ready): the help-desk floor — ticket triage relay (60 seconds per card), tool bingo, and jargon-free explainers. The plain-language constraint trained what the desk is judged on. The relay-that-became-a-job story: “you sound like someone who has worked the desk.” The game scripted the calm. The ground covered today: Core track celebration with purpose: ticket triage relay, layer-and-tool bingo, and the “explain it to the user” rounds. Today’s working words: Triage under pressure, Whole-method recall, Plain-language skill — used, not just defined. Which ticket’s plain-language version was hardest to write?',
        direct:
          'Day 41 of Uneek Academy’s IT course: game day at the help desk. Ticket triage, tool bingo, and explain-it-without-jargon rounds. Core track play, job-grade rehearsal — and the deck returns at the final olympiad. Today’s territory, mapped: Core track celebration with purpose: ticket triage relay, layer-and-tool bingo, and the “explain it to the user” rounds. Today’s task, if you are following along: Game rule: the “explain it” sentence must contain NO jargon — no “DNS”, no “layer 3”. The short version: Tickets flying, tools called, every fix explained like a human. Which ticket’s plain-language version was hardest to write?',
        story:
          'A study group’s triage relays produced one member’s interview answers verbatim. Day 41 of Uneek Academy’s Zero to IT-Ready course. “Your answers sounded like someone who had already worked the desk.” Play scripts calm. The ground covered today: Core track celebration with purpose: ticket triage relay, layer-and-tool bingo, and the “explain it to the user” rounds. My try-on: Game rule: the “explain it” sentence must contain NO jargon — no “DNS”, no “layer 3”. Names matter: Triage under pressure, Whole-method recall, Plain-language skill are working words now, not just definitions. Which ticket’s plain-language version was hardest to write?',
      },
    },
  },
  {
    id: 'it-d42',
    month: 3,
    week: 6,
    day: 42,
    dayIndex: 42,
    type: 'review',
    title: 'Core Complete: IT Foundations Ready',
    duration: '30 min',
    summary:
      'The Core track, closed and certified: six weeks from “what is inside a computer” to a repaired small-office network — and a map of what comes next.',
    concepts: ['Core completion', 'The foundations map', 'What’s next'],
    tryOn:
      'The celebration teach-back: tell ONE person the whole Core journey in five minutes — parts to repaired networks. Then photograph your artefact folder: home map, IP plan, two-office design, server lab, checkpoint logs.',
    reviewTopics: [
      'Week 1 — computers, Windows, the six steps',
      'Week 2 — networks: devices, maps, cables, protocols',
      'Week 3 — addressing, subnetting, quiet services',
      'Week 4 — switching, VLANs, routing',
      'Week 5 — servers, Linux, RAID & backups',
      'Week 6 — security, tools, working in IT',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Six weeks ago you opened a computer and did not know what you were looking at. Tonight you diagnosed and repaired a broken network. That distance is real, and it is yours.',
      },
      {
        kind: 'list',
        title: 'The foundations map (what “ready” means)',
        items: [
          'Hardware & OS words — the parts, binary, Windows and Linux basics.',
          'Networking — devices, models, cables, protocols, ports.',
          'Addressing — IP, subnetting, DNS, DHCP, NAT.',
          'Building — switches, VLANs, routes, two-office labs.',
          'Systems & security — servers, AD basics, firewalls, MFA, phishing.',
          'The method — six steps, the decision tree, five-line logs.',
        ],
      },
      {
        kind: 'definition',
        title: 'What’s next (your choice, any time)',
        body: 'The EXTENSION TRACK (weeks 7–10) deepens the job-grade skills: Windows Server and Active Directory for real, cloud fundamentals (AWS & Azure), automation and scripting, and a presented capstone — ending at “IT-Ready”. Take it now, take it later, or pause and certify: the certification path (A+ → Network+ → CCNA/Security+, cloud fundamentals) is mapped in the Library’s roadmap guide. Either way: keep the weekly drills alive and the lab log growing.',
      },
      {
        kind: 'story',
        title: 'The first email',
        body: 'A learner’s Core teach-back was to their uncle, who had asked “what are you even studying?”. Five minutes later an email arrived: “my company’s IT guy is retiring — send me your folder.” The first interview came from a kitchen-table explanation. Tell someone — the campaign starts in conversations.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The five-minute teach-back (10), the artefact folder photographed and indexed (10), one thank-you to whoever supported the six weeks (5), and the choice: Extension now, or the certification plan first (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The certification roadmap guide in this Library — the next map',
          'Your lab logs, six weeks dated — the evidence',
          'Whatever your opportunity is: the folder, the method, and the tree travel with you',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: '“IT Foundations Ready” means you can…',
        options: [
          'Cover the foundations floor: hardware to security, with the method and real tools — the help-desk baseline',
          'Apply for senior network engineer roles',
          'Skip certification entirely',
          'Manage a datacentre',
        ],
        answer: 0,
        explanation: 'The summit of Core — and the floor of the job.',
        concept: 'The foundations map',
      },
      {
        kind: 'truefalse',
        question: 'The artefact folder (maps, plans, labs, logs) is the part of this course that interviews actually read.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The evidence — five artefacts and counting.',
        concept: 'Core completion',
      },
      {
        kind: 'scenario',
        question: 'Someone asks what you learned in six weeks. The strongest shape: …',
        options: [
          'The five-minute journey — parts to repaired networks, told as a story',
          'A list of topics covered',
          'Your quiz scores',
          'The tools you used',
        ],
        answer: 0,
        explanation: 'The first email — campaigns start in conversations.',
        concept: 'Core completion',
      },
    ],
    share: {
      hook: 'From opening a box to repairing a network. Six weeks. Real.',
      question: 'Who will you tell the five-minute journey to first?',
      posts: {
        reflective:
          'Core complete — Uneek Academy’s Zero to IT-Ready: IT Foundations Ready unlocked. Six weeks: from “what is inside a computer” to diagnosing four planted faults in a small-office network. The artefact folder: home map, IP plan, two-office design, server lab, checkpoint logs. The five-minute teach-back happened at the kitchen table. Next: the Extension — or the cert plan. Either way, the method travels. Names matter: Core completion, The foundations map, What’s next are working words now, not just definitions. The short version: From opening a box to repairing a network. Who will you tell the five-minute journey to first?',
        direct:
          'CORE TRACK DONE (Uneek Academy, Zero to IT-Ready): IT Foundations Ready. Hardware, networking, addressing, building, systems, security — six weeks, daily practice, a repaired broken network as the final. The Extension track (Windows Server, cloud, automation, capstone) is next. Today’s task, if you are following along: The celebration teach-back: tell ONE person the whole Core journey in five minutes — parts to repaired networks. Today’s working words: Core completion, The foundations map, What’s next — used, not just defined. The short version: From opening a box to repairing a network. Who will you tell the five-minute journey to first?',
        story:
          'A learner’s five-minute teach-back was to their uncle. An email followed: “my company’s IT guy is retiring — send me your folder.” Day 42 of Uneek Academy’s Zero to IT-Ready course. I told my own journey tonight. Campaigns start in conversations. What today covered, in one line: The Core track, closed and certified: six weeks from “what is inside a computer” to a. Today’s working words: Core completion, The foundations map, What’s next — used, not just defined. The short version: From opening a box to repairing a network. Who will you tell the five-minute journey to first?',
      },
    },
  },
];
