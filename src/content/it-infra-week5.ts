import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: From Cables to Cloud — Week 5 (fully seeded).
 * Run & secure: firewalls, VPN, Wi-Fi defence & the incident method.
 */
export const itInfraWeek5: Lesson[] = [
  {
    id: 'it-d29',
    month: 3,
    week: 5,
    day: 29,
    dayIndex: 29,
    type: 'video',
    video: {
      youtubeId: 'bi1505c0a-M',
      title: 'What Does A Firewall Do',
      by: 'PowerCert Animated Videos',
      note: 'The gatekeeper explained visually — rules, ports, and why “deny all, allow some” is the professional’s reflex.',
    },
    title: 'Firewalls: The Gatekeeper’s Rules',
    duration: '30 min',
    summary:
      'Every network needs a bouncer. Today: rules and order, allow vs deny, and the default posture that separates careful networks from hopeful ones.',
    concepts: ['Rules & order', 'Allow vs deny', 'Default-deny posture'],
    reflection:
      'What is the difference between “deny all, allow some” and “allow all, deny some”? Which does your home network use? One line each.',
    tryOn:
      'Read your own firewall tonight: open Windows Firewall (or your router’s security page) and read five rules aloud with their verdicts. You are reading the gatekeeper’s rulebook — practice for every firewall you will ever meet.',
    cards: [
      {
        kind: 'hook',
        body: 'A firewall is a bouncer with a rulebook: it does not know who you are — it knows what the rules say. Today you learn to read and write the book.',
      },
      {
        kind: 'text',
        title: 'Rules & order',
        body: 'A firewall rule matches traffic (source, destination, port, protocol) and returns a verdict (allow/deny). Rules are evaluated TOP DOWN — the first match wins, and everything below never runs. Misordered rules are the classic firewall bug: a broad allow above a specific deny silently disables the deny. Order is policy.',
      },
      {
        kind: 'definition',
        title: 'Allow vs deny',
        body: 'ALLOW rules punch holes; DENY rules block. Two philosophies: “default-deny” (deny everything, then allow what is needed — the professional reflex) vs “default-allow” (let everything through, block known bad — a hopeful posture). Every security discussion eventually lands here: what is the default?',
      },
      {
        kind: 'definition',
        title: 'Default-deny posture',
        body: 'Deny all, allow some: outbound and inbound. It is harder to live with and impossible to argue against. The bouncer analogy in full: a default-deny club lets in only the guest list; a default-allow club lets in everyone except named trouble. Guess which one survives audits.',
      },
      {
        kind: 'list',
        title: 'The home firewall reading',
        items: [
          'Windows: wf.msc (or “Windows Defender Firewall” in settings) — read inbound rules.',
          'Router: admin page → security/firewall section — the border’s rulebook.',
          'For each rule: source, port, verdict — say them aloud.',
          'Spot the principle: which rules exist because of a service (443 open = a web server), and which because of a fault (someone opened 3389 to “fix something”)?',
        ],
      },
      {
        kind: 'story',
        title: 'The permanent hole',
        body: 'A contractor needed RDP access for one weekend. Someone opened port 3389 “temporarily”. The port was still open two years later — found during an audit, flagged as the network’s worst risk. Temporary openings are the firewall’s most common lie. The rule: every opening gets an owner and an expiry.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the firewall guide (5), read your own rulebook aloud (10), rule-order puzzle (write five rules where a misplaced one breaks the policy — then fix it) (10), default-posture one-liners (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what is a firewall: cloudflare.com/learning',
          'pfSense — the open-source firewall to study (and later virtualise): pfsense.org',
          'iptables/nftables basics for Linux: search “iptables tutorial” (digitalocean.com has open guides)',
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
          'By rule name alphabetically',
          'All rules are combined statistically',
        ],
        answer: 0,
        explanation: 'A broad allow above a specific deny silently disables the deny.',
        concept: 'Rules & order',
      },
      {
        kind: 'truefalse',
        question: 'Default-deny means blocking everything and only allowing what is explicitly needed.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The professional reflex — the guest-list club.',
        concept: 'Default-deny posture',
      },
      {
        kind: 'scenario',
        question: 'An audit finds port 3389 open to the internet “for a contractor, two years ago”. The deeper failure is…',
        options: [
          'Process — temporary openings without owners or expiry dates',
          'The firewall being too slow',
          'The contractor’s laptop',
          'Lack of a better antivirus',
        ],
        answer: 0,
        explanation: 'Temporary openings are the firewall’s most common lie.',
        concept: 'Allow vs deny',
      },
    ],
    share: {
      hook: 'A firewall is a bouncer who does not know you — only what the rules say.',
      question: 'Which philosophy does your home network run: guest list, or open door with a blocklist?',
      posts: {
        reflective:
          'Day 29 of Uneek Academy’s IT & Network Infrastructure: firewalls — rules evaluated top-down (first match wins), allow vs deny, and default-deny as the professional posture. Read my own Windows rulebook aloud: found one port opened “temporarily” a year ago. Every opening needs an owner and an expiry. The gatekeeper’s rulebook is now readable.',
        direct:
          'Day 29 of Uneek Academy’s IT course: firewalls in 30 minutes. Rule order is policy, default-deny is the reflex, and every “temporary” opening is a lie until it has an expiry date. Read your own firewall rules tonight — the practice is free and the habit is career-grade.',
        story:
          'A contractor needed RDP for one weekend. The port was still open two years later. Day 29 of Uneek Academy’s IT infrastructure course. The audit found it; the lesson stuck: temporary openings are the firewall’s most common lie.',
      },
    },
  },
  {
    id: 'it-d30',
    month: 3,
    week: 5,
    day: 30,
    dayIndex: 30,
    type: 'video',
    video: {
      youtubeId: 'p0zLFg-MYoM',
      title: 'How a VPN Works — virtual private networks explained',
      by: 'TechCave',
      note: 'Tunnels, encryption, and remote access — the technology that made working from anywhere possible.',
    },
    title: 'VPNs: The Tunnel Through the Border',
    duration: '30 min',
    summary:
      'Remote work runs on tunnels. Today: what a VPN actually encrypts, site-to-site vs client access, and where VPNs fit in the six-beat story.',
    concepts: ['Tunnels & encryption', 'Client vs site-to-site', 'VPN in the story'],
    reflection:
      'When you use a VPN, what is protected — and what is still visible to the VPN provider? One line. The nuance is the interview answer.',
    tryOn:
      'Sketch the VPN path beside your six-beat story: device → encrypted tunnel → VPN gateway → destination. Note where the NAT border now sits. The story gains a seventh beat today.',
    cards: [
      {
        kind: 'hook',
        body: 'A VPN is a private road through public land: the traffic travels the same internet — but inside a tunnel no one can read.',
      },
      {
        kind: 'text',
        title: 'Tunnels & encryption',
        body: 'A VPN wraps your packets inside an ENCRYPTED tunnel to a gateway (IPsec, WireGuard, OpenVPN are the common engines). The public internet sees only the tunnel’s outer envelope; the contents — and your real destination — stay private. From the far side, your traffic appears to come FROM the gateway. The tunnel is both privacy and presence.',
      },
      {
        kind: 'definition',
        title: 'Client vs site-to-site',
        body: 'CLIENT VPN: your laptop connects to a gateway — remote work, the everyday kind. SITE-TO-SITE: whole offices joined by a permanent tunnel — the branch network becomes one. Same technology, two shapes: one person walking the private road, or two buildings joined by it.',
      },
      {
        kind: 'definition',
        title: 'VPN in the story',
        body: 'The six-beat story grows a seventh beat with a VPN: after TCP/TLS setup TO THE GATEWAY, the real request rides inside the tunnel, and the gateway NATs to the destination. The padlock you see may now be two padlocks: the tunnel’s, and the site’s own TLS. Layers within layers — encapsulation again (d1 strikes back).',
      },
      {
        kind: 'list',
        title: 'What a VPN does and does not do',
        items: [
          'DOES: encrypt the path; hide destinations from your local network/ISP; join remote offices.',
          'DOES NOT: make you anonymous to the VPN provider (they can see the traffic); protect you from phishing; fix a slow last mile.',
          'The nuance line: “a VPN moves your trust from the café to the provider”.',
        ],
      },
      {
        kind: 'story',
        title: 'The café test',
        body: 'A security trainer asked their class to connect to café Wi-Fi and check their router admin page — anyone on the open network could look. Then they connected a VPN: the café saw an opaque tunnel to one IP and nothing else. The demonstration took four minutes and changed every student’s travelling habits.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the VPN guide (5), the seven-beat sketch (8), client-vs-site-to-site one-liners (5), the “does/does not” list from memory (7), the trust-shift sentence ×3 (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'WireGuard — the modern open-source VPN: wireguard.com',
          'Cloudflare Learning Center — what is a VPN: cloudflare.com/learning',
          'The IPsec overview (open standard): search “IPsec explained” (RFC 4301 at rfc-editor.org)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A VPN primarily…',
        options: [
          'Encrypts your traffic through a tunnel to a gateway, hiding contents and destinations from the local path',
          'Makes the internet faster',
          'Hides you from the VPN provider',
          'Replaces the need for HTTPS',
        ],
        answer: 0,
        explanation: 'The tunnel — privacy and presence.',
        concept: 'Tunnels & encryption',
      },
      {
        kind: 'truefalse',
        question: 'With a VPN, the VPN provider can still see your traffic — trust moves from the café to the provider.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The nuance line that interviewers remember.',
        concept: 'Tunnels & encryption',
      },
      {
        kind: 'scenario',
        question: 'Two branch offices need to appear as one network. The right shape: …',
        options: [
          'Site-to-site VPN — a permanent tunnel joining the two networks',
          'Client VPN on every device',
          'A bigger internet plan',
          'A proxy server',
        ],
        answer: 0,
        explanation: 'Same technology, two shapes.',
        concept: 'Client vs site-to-site',
      },
    ],
    share: {
      hook: 'A VPN is a private road through public land.',
      question: 'Where does the trust move when you switch on a VPN?',
      posts: {
        reflective:
          'Day 30 of Uneek Academy’s IT & Network Infrastructure: VPNs — encrypted tunnels to a gateways, client vs site-to-site, and the trust-shift line (“trust moves from the café to the provider”). My six-beat story grew a seventh beat today. The café test demo was brilliant: open Wi-Fi sees everything; with a VPN, one opaque tunnel.',
        direct:
          'Day 30 of Uneek Academy’s IT course: how VPNs work. Tunnels and encryption, the two shapes (client and site-to-site), and honest limits — the provider still sees. Remote work runs on this technology; now it runs on your vocabulary too.',
        story:
          'A security trainer had the class open their router admin page on café Wi-Fi. Anyone could look. Then the VPN went on: the café saw one opaque tunnel. Day 30 of Uneek Academy’s IT infrastructure course. Four minutes that changed how the whole class travels.',
      },
    },
  },
  {
    id: 'it-d31',
    month: 3,
    week: 5,
    day: 31,
    dayIndex: 31,
    type: 'video',
    video: {
      youtubeId: 'ZpAXlvFgG7Q',
      title: 'Network troubleshooting commands: ipconfig, ping, tracert, nslookup',
      by: 'Network troubleshooting · practical walkthrough',
      note: 'The essential command line-up demonstrated on real faults — the exact toolkit of the job.',
    },
    title: 'The Troubleshooter’s Toolkit',
    duration: '30 min',
    summary:
      'Four commands under one method: ipconfig, ping, tracert, nslookup — combined into the isolation order you drilled in week 3, now with hops and timing.',
    concepts: ['The four commands', 'Hops & latency', 'Method over tools'],
    reflection:
      'Your isolation order so far: link → address/gateway → DNS → service. Where do hops (tracert) fit? One line.',
    tryOn:
      'Run the full sequence on a live problem (real or staged): ipconfig /all, ping gateway, ping 8.8.8.8, nslookup site, tracert site. Read each output ALOUD before the next command. The narration is the skill — silent clicking is not troubleshooting.',
    cards: [
      {
        kind: 'hook',
        body: 'Four commands decide most network tickets on earth. Today they become one fluid sequence with a story attached to each output.',
      },
      {
        kind: 'list',
        title: 'The four (and what each proves)',
        items: [
          'ipconfig /all — do I have an address, gateway, DNS? (layer 2–3 state).',
          'ping gateway — does the local road work? (then ping 8.8.8.8 — the internet road).',
          'nslookup name [resolver] — do names resolve? With whom? (layer 7 first half).',
          'tracert name — where does it break along the path? Hops and latency (the map of the journey).',
        ],
      },
      {
        kind: 'definition',
        title: 'Hops & latency',
        body: 'Each router on the path is a HOP; the round-trip time to each is LATENCY. tracert (traceroute on Unix) walks the path hop by hop (TTL tricks — packets that expire return “time exceeded” from each router). Reading tracert: where do times jump? The jump marks the slow or broken link.',
      },
      {
        kind: 'definition',
        title: 'Method over tools',
        body: 'Tools change; the method is the asset. Isolation order (link → addressing → DNS → service) with hops slotted between addressing and service: the path test. Any new tool (mtr, Wireshark, tcpdump) slots into the same order. Interviewers test the order, not the syntax.',
      },
      {
        kind: 'story',
        title: 'The jump at hop 4',
        body: 'A regional office reported “everything is slow”. ping to the gateway: fine. tracert to the cloud app: normal for three hops, then 300 ms at hop 4 and beyond. The fault was an overloaded ISP link between cities — provable, quotable, and sent to the provider with the trace attached. The tool wrote the ticket.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the command walkthrough (5), the full five-command sequence on live traffic with narration (12), tracert output reading ×3 paths (8), the “where do hops fit?” line (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'mtr — the live traceroute/ping hybrid (open source): search “mtr network tool”',
          'The CBT Nuggets triad write-up (ping/tracert/nslookup): cbtnuggets.com — search “troubleshoot external network issues”',
          'Wireshark, for when the four commands are not enough: wireshark.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A tracert shows normal latency for three hops, then 300 ms from hop 4 onward. Conclusion: …',
        options: [
          'The bottleneck sits at or just after hop 4 — the jump marks the slow link',
          'The web server is down',
          'DNS is failing',
          'The local network is at fault',
        ],
        answer: 0,
        explanation: 'Read the jump — the map of the journey.',
        concept: 'Hops & latency',
      },
      {
        kind: 'truefalse',
        question: 'The isolation method is a more durable asset than any specific command’s syntax.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Tools change; the order is the career asset.',
        concept: 'Method over tools',
      },
      {
        kind: 'scenario',
        question: 'In the isolation order, the path test (tracert) fits…',
        options: [
          'Between addressing checks and the service — after the gateway responds, before blaming the app',
          'Always first',
          'Last, as a summary',
          'Only for wireless problems',
        ],
        answer: 0,
        explanation: 'Link → address → path → DNS → service — the full order.',
        concept: 'The four commands',
      },
    ],
    share: {
      hook: 'Four commands decide most network tickets on earth.',
      question: 'Where did the jump appear in your tracert readings?',
      posts: {
        reflective:
          'Day 31 of Uneek Academy’s IT & Network Infrastructure: the troubleshooter’s toolkit — ipconfig, ping, tracert, nslookup as one narrated sequence. Ran it live with commentary on every output (the narration IS the skill). The jump-at-hop-4 story: one overloaded link, provable and quotable. Methods outlive tools.',
        direct:
          'Day 31 of Uneek Academy’s IT course: the four commands in one method. Address check, gateway ping, internet ping, nslookup, tracert — with hops and latency read like a map. The isolation order is the asset; the tools are its vocabulary.',
        story:
          'A regional office: “everything is slow”. tracert showed normal hops — then 300 ms at hop 4. Day 31 of Uneek Academy’s IT infrastructure course. An overloaded ISP link between cities — proven with a trace and sent to the provider. The tool wrote the ticket.',
      },
    },
  },
  {
    id: 'it-d32',
    month: 3,
    week: 5,
    day: 32,
    dayIndex: 32,
    type: 'interactive',
    title: 'Practice: The Incident Method — Five Tickets',
    duration: '30 min',
    summary:
      'Full incidents from first message to fix note: the method, the language, and the documentation — timed.',
    concepts: ['Incident flow', 'Communication under load', 'Fix notes & closure'],
    exercise:
      'Five ticket cards, 5 minutes each: (1) “the internet is down” (whole office); (2) “I cannot print” (one user); (3) “the website is slow for customers”; (4) “my VPN drops every hour”; (5) “new starter cannot log in”. For each: write the first reply, the command order, the likely fix, and the closing note. Clock running; the closing note is the deliverable.',
    tryOn:
      'The closing-note formula: what was wrong, what fixed it, what prevents recurrence — three sentences. Tickets close with notes, not silence; the formula is half of what “ticket discipline” means.',
    cards: [
      {
        kind: 'hook',
        body: 'Incidents are the job’s raw material. Today: five full flows — first reply to closing note — with the clock on.',
      },
      {
        kind: 'list',
        title: 'The incident flow (the shape of every ticket)',
        items: [
          '1. First reply — kind, concrete, moving the diagnosis forward (d18).',
          '2. Isolate — the order: link → address → path → DNS → service.',
          '3. Fix — smallest change that restores service.',
          '4. Verify — with the user (never from your desk alone).',
          '5. Closing note — wrong, fix, prevention (three sentences).',
        ],
      },
      {
        kind: 'definition',
        title: 'Communication under load',
        body: 'During an outage, updates matter as much as fixes: “found the cause, restoring now, 10 minutes” beats silence. Calm is contagious; so is panic. The professional’s tone is the cheapest stability tool in the building.',
      },
      {
        kind: 'definition',
        title: 'Fix notes & closure',
        body: 'The fix note is the organisation’s memory: “Wrong DNS setting on the print server after the router change. Corrected to 10.0.0.53. Add DNS config to the router-change checklist.” Next month’s engineer solves the same fault in minutes because you wrote three sentences. Ticket discipline compounds.',
      },
      {
        kind: 'story',
        title: 'The recurring Tuesday',
        body: 'Every Tuesday at 9:15 the same user “could not log in”. No one read the old tickets. The fifth ticket’s closing note finally wrote the pattern: a scheduled task resets her password weekly. The fix was one line of policy — found only because someone closed tickets with notes.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Five tickets × 5 minutes, full flow (25), then redo the two hardest closing notes from memory (5). Keep every sheet — these are your interview stories in embryo.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'ITIL incident management basics (open summaries): search “ITIL incident management explained”',
          'Free ticketing practice: many ServiceNow/Jira sandboxes are free — search “ServiceNow developer instance”',
          'Real ticket language: Reddit r/talesfromtechsupport',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The closing note formula is…',
        options: [
          'What was wrong, what fixed it, what prevents recurrence',
          'Just the fix',
          'A user satisfaction score',
          'The time spent',
        ],
        answer: 0,
        explanation: 'Three sentences — the organisation’s memory.',
        concept: 'Fix notes & closure',
      },
      {
        kind: 'truefalse',
        question: 'During an outage, progress updates matter as much as the fix itself.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Calm is contagious — communication is a stability tool.',
        concept: 'Communication under load',
      },
      {
        kind: 'scenario',
        question: 'You have restored service from your desk. The ticket is ready to close when…',
        options: [
          'The user confirms it works for them — verify with the user, never alone',
          'The command output looks right',
          'Ten minutes pass',
          'The manager approves',
        ],
        answer: 0,
        explanation: 'Verify with the user — step 4 of the flow.',
        concept: 'Incident flow',
      },
    ],
    share: {
      hook: 'Incidents are the job’s raw material.',
      question: 'Which of the five tickets produced your best closing note?',
      posts: {
        reflective:
          'Day 32 of Uneek Academy’s IT & Network Infrastructure: the incident method — five timed tickets from first reply to closing note. The formula: wrong, fix, prevention. The recurring-Tuesday story: the fifth ticket’s note exposed a scheduled password reset. Ticket discipline compounds. Calm is contagious.',
        direct:
          'Day 32 of Uneek Academy’s IT course: five full incidents, timed. Kind first reply, the isolation order, smallest fix, verify with the user, three-sentence closing note. This flow is the job — drilled until it is shape memory.',
        story:
          'Every Tuesday at 9:15 the same user “could not log in”. Day 32 of Uneek Academy’s IT infrastructure course. The fifth ticket closed with a note — and the note exposed a scheduled task resetting her password weekly. Notes are the organisation’s memory.',
      },
    },
  },
  {
    id: 'it-d33',
    month: 3,
    week: 5,
    day: 33,
    dayIndex: 33,
    type: 'interactive',
    title: 'Practice: Secure Your Own Network',
    duration: '30 min',
    summary:
      'The security audit of your own home: router, Wi-Fi, updates, and the checklist that doubles as your first real security project.',
    concepts: ['The home audit', 'Wi-Fi security', 'Update hygiene'],
    exercise:
      'Audit your own home network and fix as you go: (1) router admin password — change it if default; (2) Wi-Fi encryption — confirm WPA3 or WPA2 (never WEP/open); (3) firmware — check for updates; (4) remote administration — off unless needed; (5) guest network — on and isolated; (6) every device — updates current. Log before/after states. The checklist is a portfolio artefact.',
    tryOn:
      'The one-sentence explanation for each fix, spoken as if to a family member (“WPA2 is the lock on our Wi-Fi; WEP is a lock anyone can pick”). Security explained simply is security that gets adopted.',
    cards: [
      {
        kind: 'hook',
        body: 'Security is not a product — it is a checklist applied to your own door first. Today the project is your home; the artefact is your first security audit.',
      },
      {
        kind: 'list',
        title: 'The home audit checklist',
        items: [
          'Router admin password — unique (the default is public knowledge).',
          'WPA3/WPA2 encryption; WEP or open is an unlocked door.',
          'Router firmware updated (the vendor’s security patches).',
          'Remote admin (WAN management) off — manage from inside only.',
          'Guest network on, isolated from the main LAN.',
          'Device updates — phones, laptops, IoT.',
        ],
      },
      {
        kind: 'definition',
        title: 'Wi-Fi security',
        body: 'WPA3 is current; WPA2 (AES) is acceptable; WEP and open networks are broken locks. The password is the second half — long, unique, in a password manager. And the SSID: hiding it is obscurity, not security. The checklist’s Wi-Fi line is three minutes of work and closes the network’s loudest door.',
      },
      {
        kind: 'definition',
        title: 'Update hygiene',
        body: 'Most exploits use holes already patched. Updates are free defence — the discipline is enabling automatic updates where possible and checking monthly where not. Routers, IoT, and phones first: the devices no one thinks to update are the ones attackers think of first.',
      },
      {
        kind: 'story',
        title: 'The camera on the internet',
        body: 'A family’s baby monitor was reachable from the internet — default password, no updates, port forwarded “to check from work”. A security researcher’s blog had already listed the model’s default credentials. The fix took ten minutes: update, change password, close the port. Ten minutes that the checklist makes automatic.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The six-point audit with before/after log (20), the one-sentence family explanations (7), and the “what would I do next?” reflection — the audit scaled to an office (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'CIS Controls — the open security checklist canon: cisecurity.org',
          'EFF’s Surveillance Self-Defense guides: ssd.eff.org',
          'Router security basics: Krebs on Security — search “home router security” (krebsonsecurity.com)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The strongest Wi-Fi encryption among these is…',
        options: ['WPA3', 'WPA2', 'WEP', 'Open with MAC filtering'],
        answer: 0,
        explanation: 'Current standard; WPA2 acceptable; WEP is a broken lock.',
        concept: 'Wi-Fi security',
      },
      {
        kind: 'truefalse',
        question: 'Hiding your SSID is a meaningful security measure.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Obscurity, not security — the encryption and password are the lock.',
        concept: 'The home audit',
      },
      {
        kind: 'scenario',
        question: 'A home IoT device is exposed to the internet with a default password. The best fix sequence: …',
        options: [
          'Update firmware, change credentials, close the port forwarding',
          'Buy a new device',
          'Move it to 5 GHz',
          'Restart it weekly',
        ],
        answer: 0,
        explanation: 'The baby-monitor story — ten checklist minutes.',
        concept: 'Update hygiene',
      },
    ],
    share: {
      hook: 'Security is a checklist applied to your own door first.',
      question: 'What did the home audit find — and which fix was easiest?',
      posts: {
        reflective:
          'Day 33 of Uneek Academy’s IT & Network Infrastructure: secured my own network — router password changed (it was default!), WPA3 confirmed, firmware updated, remote admin off, guest network isolated. The baby-monitor story: default passwords are public knowledge. Security explained simply gets adopted — the one-sentence family explanations are part of the audit.',
        direct:
          'Day 33 of Uneek Academy’s IT course: the home security audit. Six points — admin password, WPA2/3, firmware, remote admin off, guest isolation, device updates — with before/after log. Security is not a product; it is a checklist. My first security project, done.',
        story:
          'A family’s baby monitor was reachable from the internet — default password, port forwarded “to check from work”. Day 33 of Uneek Academy’s IT infrastructure course. A researcher’s blog already had the credentials. Ten minutes of checklist fixed it. The audit is now habit.',
      },
    },
  },
  {
    id: 'it-d34',
    month: 3,
    week: 5,
    day: 34,
    dayIndex: 34,
    type: 'interactive',
    title: 'Game Day: Outage! The Incident Response Relay',
    duration: '30 min',
    summary:
      'The week’s security and incident skills in relay form: diagnose, communicate, fix, close — as a team or solo.',
    concepts: ['Relay pressure', 'Whole-method recall', 'Composure'],
    exercise:
      'THE RELAY: six outage cards (a switch loop, a DNS typo, a rogue DHCP, an expired certificate, a full disk on the file server, a firewall rule blocking 443). For each: 90 seconds to state the diagnosis, the command order, the fix, and the user update. Score +2 diagnosis, +2 fix, +1 update wording, +1 closing note. Solo mode: run all six; team mode: relay one card each, no repeats of orders.',
    tryOn:
      'Composure rule: when the card stumps you, the move is to say the isolation ORDER out loud and let it carry you. Method beats panic — the relay trains exactly that.',
    cards: [
      {
        kind: 'hook',
        body: 'Relay day: six outages, ninety seconds each — and the prize is composure under the clock.',
      },
      {
        kind: 'list',
        title: 'The outage deck',
        items: [
          'Switch loop (from d10!) — symptoms: LAN-wide collapse, lights blinking wildly.',
          'DNS typo — site down by name, alive by IP (the “wrong period” cousin).',
          'Rogue DHCP — wrong addresses appearing (d16 story).',
          'Expired certificate — browser warnings, “not secure” (d17 beat 3).',
          'Full disk — file server refusing writes (df -h!).',
          'Firewall rule blocking 443 — HTTP works, HTTPS does not (d29 order bug).',
        ],
      },
      {
        kind: 'text',
        title: 'Why relay format',
        body: 'Incidents arrive as fragments: a user line, a graph, a rumour. The relay trains fragment → method → action with no warm-up. The teams that win are not the smartest — they are the ones who say the order out loud and let it carry them. That habit is trainable in one afternoon.',
      },
      {
        kind: 'story',
        title: 'The ninety-second hire',
        body: 'A junior was asked in interview to “talk through a slow website”. They took a breath and started: “First I would confirm the link — ipconfig…”. Ninety seconds of method, no answers guessed. They were hired for the order, not the diagnosis. The relay is that interview, rehearsed.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full relay, both passes if time (24), score + self-notes (3), and redo your worst card’s closing note (3). The deck becomes week 6’s review game.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The outage stories behind each card: d10, d15–d16, d17, d25, d29 in this course',
          'Post-mortem reading (how pros write incidents): search “blameless postmortem examples”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A card stumps you mid-relay. The composure rule says: …',
        options: [
          'Say the isolation order out loud and let the method carry you',
          'Guess a plausible cause quickly',
          'Skip to the next card',
          'Apologise and stop',
        ],
        answer: 0,
        explanation: 'Method beats panic — trainable in one afternoon.',
        concept: 'Composure',
      },
      {
        kind: 'truefalse',
        question: 'The relay card “HTTP works, HTTPS does not” points at the firewall’s 443 rule first.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The order-bug cousin — first match wins.',
        concept: 'Whole-method recall',
      },
      {
        kind: 'scenario',
        question: 'The relay’s scoring rewards the user update because…',
        options: [
          'Communication is part of the fix — calm, clear updates are half the job',
          'Updates make tickets longer',
          'It is filler between fixes',
          'Managers like it',
        ],
        answer: 0,
        explanation: 'The composure habit and the words both score.',
        concept: 'Relay pressure',
      },
    ],
    share: {
      hook: 'The prize is composure under the clock.',
      question: 'Which outage card stumped you — and did the order carry you?',
      posts: {
        reflective:
          'Game day, week 5 of Uneek Academy’s IT & Network Infrastructure: Outage! The relay — six outage cards (switch loop, DNS typo, rogue DHCP, expired cert, full disk, blocked 443), ninety seconds each, closing notes scored. The composure rule worked: say the order out loud and let it carry you. The ninety-second hire story is now my interview image.',
        direct:
          'Day 34 of Uneek Academy’s IT course: the incident response relay. Six outages, ninety seconds each — diagnosis, command order, fix, user update. Method beats panic, and the clock trains it. This is the interview, rehearsed.',
        story:
          'A junior was asked to “talk through a slow website”. They took a breath: “First I would confirm the link — ipconfig…”. Day 34 of Uneek Academy’s IT infrastructure course. Ninety seconds of method, no guesses. Hired for the order. Today’s relay is that room, rehearsed.',
      },
    },
  },
  {
    id: 'it-d35',
    month: 3,
    week: 5,
    day: 35,
    type: 'review',
    dayIndex: 35,
    title: 'Week 5 Recap: Run & Secure',
    duration: '30 min',
    summary:
      'Firewalls, VPNs, the toolkit, incidents, and your home security audit — the network is now defensible and documentable.',
    concepts: ['Week 5 synthesis'],
    tryOn:
      'Walk someone through your home security checklist — what was wrong, what changed, why it matters. Then file the audit log and the five ticket sheets; the portfolio is nearly complete.',
    reviewTopics: [
      'Firewalls: rules, order, default-deny',
      'VPNs: tunnels, shapes, trust',
      'The four-command toolkit & hops',
      'Incident method & ticket discipline',
      'The home security audit',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Five weeks ago the internet was a cloud icon. Now it runs on YOUR mental model: mapped, addressed, served, machine-backed — and defended.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Firewalls — the rulebook: order, posture, expiring openings (d29)',
          'VPNs — tunnels, two shapes, the trust shift (d30)',
          'The toolkit — four commands, hops, method over tools (d31)',
          'Incidents — flow, language, closing notes (d32)',
          'Security — the home audit as first project (d33)',
        ],
      },
      {
        kind: 'text',
        title: 'Run & secure in one sentence',
        body: 'Defended borders, documented changes, calm comms — and a checklist culture that keeps quiet problems quiet.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The checklist walk-through, portfolio filing, and your one confusing thing (week 6: the cloud, the certs, and the job).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'CIS Controls & EFF SSD — standing security shelves: cisecurity.org, ssd.eff.org',
          'Your d31 recordings and tracert readings — evidence of toolkit fluency',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Run & secure, in one sentence, is…',
        options: [
          'Defended borders, documented changes, calm comms, and checklist culture',
          'Firewalls, VPNs and monitoring keeping networks safe',
          'Patching fast and responding faster',
          'Preventing incidents before they happen',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 5 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'The home security audit counts as a real portfolio project.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Before/after logs and one-sentence explanations — exactly what interviews ask about.',
        concept: 'Week 5 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks what a VPN does. The mature answer includes…',
        options: [
          'Both what it protects and what it does not — the trust shift to the provider',
          'That it makes them anonymous online',
          'That it speeds up the internet',
          'A recommendation to buy one immediately',
        ],
        answer: 0,
        explanation: 'Nuance sounds senior because it is senior.',
        concept: 'Week 5 synthesis',
      },
    ],
    share: {
      hook: 'Mapped, served, machine-backed — and defended.',
      question: 'What is your one confusing thing for the final week?',
      posts: {
        reflective:
          'Week 5 recap (Uneek Academy’s IT & Network Infrastructure): firewalls with real rulebook reading, VPN tunnels and the trust shift, the four-command toolkit with hops, five timed incidents, and my home security audit. Walked my family through the checklist — “WPA2 is our lock; WEP is a pickable one.” The network is defensible now. One week to the cloud and the job.',
        direct:
          'Week 5 done (IT & Network Infrastructure, Uneek Academy): run and secure. Rule order is policy, tunnels move trust, the method outlives tools, tickets close with notes, and security is a checklist on your own door. Week 6: cloud, certs, and the career move.',
        story:
          'Tonight I explained my home security audit to my family — the router password, the WPA3 lock, the closed remote admin. Week 5 of Uneek Academy’s IT infrastructure course. Security explained simply gets adopted. The checklist culture starts at home.',
      },
    },
  },
];
