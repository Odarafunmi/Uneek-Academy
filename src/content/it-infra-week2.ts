import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 2 (fully seeded).
 * Networking fundamentals: devices, models, cabling, protocols.
 */
export const itInfraWeek2: Lesson[] = [
  {
    id: 'it-d08',
    month: 1,
    week: 2,
    day: 8,
    dayIndex: 8,
    type: 'reading',
    title: 'What a Network Is & the Devices In It',
    duration: '30 min',
    summary:
      'By the end you can explain what a network is using a post-office analogy and name what switches, routers, and access points do.',
    concepts: ['What a network is', 'Switches & routers', 'Access points & the edge'],
    reflection:
      'Your home has a network RIGHT NOW. How many devices are on it — and what is the box they all connect to called?',
    tryOn:
      'Map your home network on paper: the internet line in, the box (router), and every device around it. Label each device with how it connects — cable or Wi-Fi. This map is portfolio artefact number one.',
    cards: [
      {
        kind: 'hook',
        body: 'A network is not wires and blinking lights. It is an agreement between machines to pass messages — like a postal system with addresses, roads, and sorting offices.',
      },
      {
        kind: 'text',
        title: 'What a network is (the post office, not the wires)',
        body: 'A NETWORK is two or more computers that exchange messages. The post office analogy: DEVICES are the houses, ADDRESSES (we will meet IP addresses in week 3) tell the mail where to go, the CABLES and WI-FI are the roads, and the DEVICES in the middle are sorting offices and junctions. The internet is just this system, worldwide, with many postal companies (ISPs) handing mail to each other.',
      },
      {
        kind: 'definition',
        title: 'Switches & routers (the two workhorses)',
        body: 'A SWITCH connects the devices in ONE building or office — it delivers messages locally by the device’s hardware name (MAC address — next lesson). A ROUTER connects DIFFERENT networks to each other — your home to the internet, one office to another. The one-liner: a switch is the local mail sorter; a router is the post office between towns. Every home “Wi-Fi box” is actually several devices in one case: router, switch, access point, and firewall.',
      },
      {
        kind: 'definition',
        title: 'Access points & the edge',
        body: 'An ACCESS POINT (AP) is the Wi-Fi broadcaster — a wireless door onto the wired network. Your laptop talks to the AP; the AP talks to the switch. At the EDGE of your network sits the router (and the modem before it, which speaks to your ISP). Knowing which box does what is the first skill of “the internet is down” — because each box has its own lights, and the lights tell you which one is guilty.',
      },
      {
        kind: 'list',
        title: 'The cast of a network',
        items: [
          'Devices — computers, phones, printers (the houses).',
          'Switch — local sorter, connects devices in one network.',
          'Router — connects networks; the door to the internet.',
          'Access point — Wi-Fi door onto the wired network.',
          'Modem — speaks to the ISP over the phone line/coax/fibre.',
          'Firewall — the security guard at the border (week 6).',
        ],
      },
      {
        kind: 'story',
        title: 'The blinking lights',
        body: 'A new tech was told “the network is down” and started restarting software. The senior walked to the wall and looked at the switch: one port’s light was dead. A cable in meeting room 3 had been kicked loose. Two seconds of looking at the right box. The lesson: know which box does what BEFORE the emergency — then the lights read like a sentence.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the post-office analogy retold in your own words (5), your home network map drawn and labelled (12), the cast from memory (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “Free CCNA | Network Devices | Day 1”: youtube.com — search “Jeremy’s IT Lab network devices day 1”',
          'PowerCert — “Hub vs Switch vs Router”: youtube.com — search “PowerCert hub switch router”',
          'Professor Messer — “Network Topologies” (Network+ N10-009 1.6): professormesser.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The device that connects your home network to the internet is the…',
        options: ['Router', 'Switch', 'Access point', 'Modem only'],
        answer: 0,
        explanation: 'The post office between towns — the door to the internet.',
        concept: 'Switches & routers',
      },
      {
        kind: 'truefalse',
        question: 'A switch delivers messages locally inside one network; a router moves messages between different networks.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The one-liner that answers half of all interview questions.',
        concept: 'Switches & routers',
      },
      {
        kind: 'scenario',
        question: 'A “Wi-Fi box” at home is usually several devices in one case. Which of these is NOT typically inside it?',
        options: [
          'A hypervisor',
          'A router',
          'A switch',
          'An access point',
        ],
        answer: 0,
        explanation: 'Router + switch + AP + firewall — the all-in-one of every home.',
        concept: 'Access points & the edge',
      },
    ],
    share: {
      hook: 'A network is not wires. It is a postal system for machines.',
      question: 'How many devices are on your home network map?',
      posts: {
        reflective:
          'Day 8 of Uneek Academy’s Zero to IT-Ready: what a network is — the post office analogy (houses, addresses, roads, sorting offices), switches as local sorters, routers as the post office between towns, access points as Wi-Fi doors. Drew my home network map: 9 devices, one busy box. Portfolio artefact #1. The drill I ran: Map your home network on paper: the internet line in, the box (router), and every device around it. The day’s vocabulary, now mine to use: What a network is, Switches & routers, Access points & the edge. How many devices are on your home network map?',
        direct:
          'Day 8 of Uneek Academy’s IT course: networking starts here. What a network is, and the cast — switch (local sorter), router (between networks), access point (Wi-Fi door), modem (talks to the ISP). The blinking-lights story: know which box does what before the emergency. What I can now do after today: explain what a network is using a post-office analogy and name what switches, routers, and access points do. The mission today: Map your home network on paper: the internet line in, the box (router), and every device around it. How many devices are on your home network map?',
        story:
          '“The network is down.” A new tech restarted software; the senior looked at one dead switch light — a cable kicked loose in meeting room 3. Day 8 of Uneek Academy’s Zero to IT-Ready course. The lights read like a sentence, once you know the cast. The outcome is concrete — explain what a network is using a post-office analogy and name what switches, routers, and access points do. My try-on: Map your home network on paper: the internet line in, the box (router), and every device around it. How many devices are on your home network map?',
      },
    },
  },
  {
    id: 'it-d09',
    month: 1,
    week: 2,
    day: 9,
    dayIndex: 9,
    type: 'video',
    video: {
      youtubeId: 'Wz1fG0BD0A4',
      title: 'OSI Model Explained in 4 Minutes (all 7 layers, visual guide)',
      by: 'Networking fundamentals',
      note: 'The map that every network conversation sits on — introduced AFTER the real-world cast, exactly where it belongs.',
    },
    title: 'The Maps: OSI, TCP/IP, Ethernet & MAC Addresses',
    duration: '30 min',
    summary:
      'By the end you can put the seven-layer map on the cast you met yesterday and say what a MAC address is for.',
    concepts: ['The seven layers', 'TCP/IP in brief', 'MAC addresses'],
    reflection:
      'Take yesterday’s home map: which of your devices work at which layers? One line — the AP is layer 1–2, the router touches layer 3…',
    tryOn:
      'Say the seven layers from memory tonight (Physical, Data Link, Network, Transport, Session, Presentation, Application) — forwards once, backwards once. One minute. Then find your MAC address: ipconfig /all → “Physical Address”. Read it aloud.',
    cards: [
      {
        kind: 'hook',
        body: 'Yesterday you met the boxes. Today you get the MAP the boxes are drawn on — the same map every IT job interview uses.',
      },
      {
        kind: 'text',
        title: 'The seven layers (a map, not a mountain)',
        body: 'PHYSICAL (7) — bits on wire, light, radio. DATA LINK (6) — frames and MAC addresses on the local network. NETWORK (5) — packets and IP addresses between networks. TRANSPORT (4) — TCP/UDP and ports. SESSION (3) — conversations. PRESENTATION (2) — formats and encryption. APPLICATION (1) — the protocols apps speak (HTTP, DNS). The pro use: every SYMPTOM has a layer. “No lights on the port” — physical. “Connected but no internet” — network. “Site loads but login fails” — application.',
      },
      {
        kind: 'definition',
        title: 'TCP/IP in brief',
        body: 'The internet actually runs a simpler four-layer model — TCP/IP: NETWORK ACCESS (cables, Wi-Fi, MAC) → INTERNET (IP addresses, routing) → TRANSPORT (TCP/UDP, ports) → APPLICATION (HTTP, DNS, SSH). OSI is the detailed map for learning; TCP/IP is the working map. Engineers move between them fluently — you only need both names so interviews do not surprise you.',
      },
      {
        kind: 'definition',
        title: 'MAC addresses (the hardware name-tag)',
        body: 'Every network card (NIC) carries a MAC address — a permanent hardware name like 00:1A:2B:3C:4D:5E. It works ONLY on the local network (the street), while IP addresses work between networks (the country). Switches deliver by MAC; routers deliver by IP. ipconfig /all shows it as “Physical Address”.',
      },
      {
        kind: 'story',
        title: 'The four-minute map',
        body: 'A learner watched the four-minute OSI video five times over a week and said “it finally stopped being a list”. The trick was order: they had already met cables, switches, and routers — so the layers were labels on things they knew, not abstract rules. Maps land after the territory. That is why this course opens the box first.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the layer guide twice (8), seven layers from memory ×2 (5), your home map relabelled with layers (8), MAC address hunt via ipconfig /all (5), reflection (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “OSI Model & TCP/IP Suite | Day 3”: youtube.com — search “Jeremy’s IT Lab OSI day 3”',
          'Professor Messer — “Understanding the OSI Model” (Network+ N10-009 1.1): professormesser.com',
          'TCP/IP model explained: youtube.com watch?v=4TBd995yyos',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A switch forwards frames using…',
        options: [
          'MAC addresses — the hardware name-tags of the local network',
          'IP addresses from a routing table',
          'Port numbers like 443',
          'DNS names',
        ],
        answer: 0,
        explanation: 'Switches deliver by MAC; routers deliver by IP.',
        concept: 'MAC addresses',
      },
      {
        kind: 'truefalse',
        question: '“Connected to Wi-Fi but no internet” maps most closely to the Network layer.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Every symptom has a layer — the map’s professional use.',
        concept: 'The seven layers',
      },
      {
        kind: 'scenario',
        question: 'An interviewer asks “explain the OSI model”. The strongest answer shows…',
        options: [
          'How the layers map to real symptoms and repair order — the diagnostic use',
          'Perfect memorisation of the seven names only',
          'Which layer is most important',
          'Who invented the model',
        ],
        answer: 0,
        explanation: 'They listen for the repair order in your head.',
        concept: 'The seven layers',
      },
    ],
    share: {
      hook: 'Yesterday you met the boxes. Today you get the map they are drawn on.',
      question: 'Which layer is your home network’s weakest right now?',
      posts: {
        reflective:
          'Day 9 of Uneek Academy’s Zero to IT-Ready: the seven-layer map — laid over yesterday’s boxes like labels on a city I already walked. TCP/IP as the working map, MAC addresses as hardware name-tags (found mine via ipconfig /all). The four-minute-map story: maps land after the territory. That is why we opened the box first. The skill added today: put the seven-layer map on the cast you met yesterday and say what a MAC address is for. Today’s working words: The seven layers, TCP/IP in brief, MAC addresses — used, not just defined. Which layer is your home network’s weakest right now?',
        direct:
          'Day 9 of Uneek Academy’s IT course: OSI, TCP/IP, Ethernet, and MAC addresses. Seven layers as a symptom map (“which layer is wrong?”), switches by MAC, routers by IP. Learned the map after the territory — it sticks. Today’s task, if you are following along: Say the seven layers from memory tonight (Physical, Data Link, Network, Transport, Session, Presentation, Application) — forwards once, backwards once. Names matter: The seven layers, TCP/IP in brief, MAC addresses are working words now, not just definitions. If you remember one line: Yesterday you met the boxes. Which layer is your home network’s weakest right now?',
        story:
          'A learner watched the four-minute OSI video five times before it stopped being a list. Day 9 of Uneek Academy’s Zero to IT-Ready course. My trick: I already knew the boxes, so the layers were labels, not rules. Maps land after the territory. What I can now do after today: put the seven-layer map on the cast you met yesterday and say what a MAC address is for. My try-on: Say the seven layers from memory tonight (Physical, Data Link, Network, Transport, Session, Presentation, Application) — forwards once, backwards once. Which layer is your home network’s weakest right now?',
      },
    },
  },
  {
    id: 'it-d10',
    month: 1,
    week: 2,
    day: 10,
    dayIndex: 10,
    type: 'video',
    video: {
      youtubeId: 'HGzzZRVCNX8',
      title: 'Twisted Pair Cable: UTP/STP, solid/stranded, & class/category',
      by: 'Network cabling fundamentals',
      note: 'The physical layer up close — the cable types under every port you will ever troubleshoot.',
    },
    title: 'Cabling, Connectors & Wireless Basics',
    duration: '30 min',
    summary:
      'By the end you can tell copper from fibre, name the RJ45 connector and cable categories, and say why Wi-Fi is a shared road.',
    concepts: ['Copper & fibre', 'Connectors & categories', 'Wireless basics'],
    reflection:
      'Look at the cable behind your router right now (or imagine one): what connector is on the end? One line.',
    tryOn:
      'The cable ID walk: find three network cables in your world (router, office wall, a spare) and identify the connector (RJ45?) and the category text printed on the cable jacket (CAT5e? CAT6?). Photograph or write the labels down — cable ID is a real interview test.',
    cards: [
      {
        kind: 'hook',
        body: 'Before the clever stuff: the wire. Half of all “the network is down” faults live at layer 1 — in the copper, the glass, or the air.',
      },
      {
        kind: 'text',
        title: 'Copper & fibre (the two roads)',
        body: 'COPPER (twisted pair — the everyday cable) carries electricity: cheap, flexible, up to 100 metres. Its categories: CAT5e (1 Gbps), CAT6/6a (up to 10 Gbps), CAT7/8 (datacentres). FIBRE carries light: immune to electrical noise, goes kilometres, costs more — used between buildings and in backbones. Rule of thumb: copper to the desk, fibre between buildings.',
      },
      {
        kind: 'definition',
        title: 'Connectors & categories',
        body: 'RJ45 — the plastic clip connector on every twisted-pair cable (learn this name; it is interview gold). The connector on fibre is usually LC or SC. The jacket of a cable PRINTS its category — CAT5e, CAT6 — read the cable rather than trusting its looks. And beware the loop: both ends of one cable into the same switch creates a broadcast storm (week 4).',
      },
      {
        kind: 'definition',
        title: 'Wireless basics',
        body: 'Wi-Fi is radio: devices SHARE the air and take turns speaking (CSMA/CA — listen first, then talk). 2.4 GHz travels farther but is slower and crowded (microwaves, Bluetooth!); 5/6 GHz are faster, shorter-ranged, cleaner. “Slow Wi-Fi” is usually either COVERAGE (too far, too many walls) or CAPACITY (too many devices in the air) — the fix differs. We go deeper on this in week 3’s drills.',
      },
      {
        kind: 'list',
        title: 'Physical-layer vocabulary',
        items: [
          'Twisted pair (UTP/STP) — everyday copper Ethernet cable.',
          'RJ45 — the connector that clicks into every switch port.',
          'CAT5e / CAT6 / CAT6a — cable speed categories (read the jacket!).',
          'Fibre (LC/SC connectors) — light, distance, backbone.',
          '100 metres — the copper distance limit; beyond it, fibre or a switch.',
        ],
      },
      {
        kind: 'story',
        title: 'The 90-metre fault',
        body: 'An office ran one long cable through a ceiling to a far meeting room — 110 metres, stapled over a fluorescent light. The link “worked” but dropped constantly. A tester showed the length and the noise. The fix was fibre to that room. Layer-1 faults do not announce themselves — they just make everything else look unreliable.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the cable guide (8), cable ID walk with labels recorded (10), copper-vs-fibre one-liners (5), the 90-metre story retold as a diagnosis (5), reflection (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer — “Copper Cabling / Optical Fiber / Connectors” (Network+ N10-009 1.5): professormesser.com',
          'Jeremy’s IT Lab — “Wireless Fundamentals | Day 55”: youtube.com — search “Jeremy’s IT Lab wireless day 55”',
          'How Wi-Fi works: youtube.com watch?v=lrIaCRxEEgI',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The everyday Ethernet connector you will meet at every desk is the…',
        options: ['RJ45', 'LC', 'USB-C', 'HDMI'],
        answer: 0,
        explanation: 'Interview gold: know the names of the things you touch.',
        concept: 'Connectors & categories',
      },
      {
        kind: 'truefalse',
        question: 'Fibre cable carries light and is immune to electrical interference — good between buildings.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Copper to the desk, fibre between buildings.',
        concept: 'Copper & fibre',
      },
      {
        kind: 'scenario',
        question: 'A far meeting room’s link drops constantly over a 110-metre cable run near fluourescent lights. The layer-1 diagnosis: …',
        options: [
          'Copper over distance and noise — fibre or a mid-run switch is the fix',
          'DNS failure',
          'The switch needs a reboot',
          'Wi-Fi interference',
        ],
        answer: 0,
        explanation: 'The 90-metre fault — layer 1 makes everything else look unreliable.',
        concept: 'Copper & fibre',
      },
    ],
    share: {
      hook: 'Before the clever stuff: the wire. Half of all faults live at layer 1.',
      question: 'What did the cable labels in your world actually say?',
      posts: {
        reflective:
          'Day 10 of Uneek Academy’s Zero to IT-Ready: cabling and wireless — copper (CAT5e/6, RJ45) vs fibre (light, distance), and Wi-Fi as shared air. The cable ID walk found CAT5e behind my router. The 90-metre fault story: layer 1 does not announce itself — it makes everything else look unreliable. The skill added today: tell copper from fibre, name the RJ45 connector and cable categories, and say why Wi-Fi is a shared road. Today’s working words: Copper & fibre, Connectors & categories, Wireless basics — used, not just defined. What did the cable labels in your world actually say?',
        direct:
          'Day 10 of Uneek Academy’s IT course: the physical layer. Twisted pair and its categories, RJ45, fibre for distance, Wi-Fi’s shared road. Read the cable jacket, trust the tester, start at the bottom. This is where “the network is down” usually lives. The skill added today: tell copper from fibre, name the RJ45 connector and cable categories, and say why Wi-Fi is a shared road. Names matter: Copper & fibre, Connectors & categories, Wireless basics are working words now, not just definitions. The short version: Before the clever stuff: the wire. What did the cable labels in your world actually say?',
        story:
          'An office ran 110 metres of copper over a fluorescent light to a far room. The link dropped constantly — nothing looked broken. Day 10 of Uneek Academy’s Zero to IT-Ready course. A cable tester told the truth: length and noise. The fix was fibre. Layer-1 faults are quiet like that. The skill added today: tell copper from fibre, name the RJ45 connector and cable categories, and say why Wi-Fi is a shared road. The day’s vocabulary, now mine to use: Copper & fibre, Connectors & categories, Wireless basics. What did the cable labels in your world actually say?',
      },
    },
  },
  {
    id: 'it-d11',
    month: 1,
    week: 2,
    day: 11,
    dayIndex: 11,
    type: 'interactive',
    title: 'Practice: Ports & Protocols — Learn Them by Play',
    duration: '30 min',
    summary:
      'The languages of the network — TCP vs UDP and the everyday ports — installed through matching drills rather than memorisation.',
    concepts: ['TCP vs UDP', 'Ports & doors', 'The everyday twenty'],
    exercise:
      'The learn-by-play session: (1) TCP-vs-UDP sort — twenty example uses (web, video call, email, gaming, DNS, file transfer…) sorted into reliable (TCP) or fast (UDP), each with a one-word why; (2) PORT MATCHING — pairs: 22↔SSH, 53↔DNS, 80↔HTTP, 443↔HTTPS, 25↔SMTP, 110↔POP3, 143↔IMAP, 3306↔MySQL, 3389↔RDP, 67/68↔DHCP — match both directions against a timer; (3) the walk-through: say what happens to one web request using today’s words (address → door → language).',
    tryOn:
      'The 2-second rule applies to ports now: flash a number, name the service in two seconds. Drill the misses three times each. Boring is the goal.',
    cards: [
      {
        kind: 'hook',
        body: 'If addresses are houses and cables are roads, PROTOCOLS are the languages and PORTS are the doors. Today: the doors of the internet.',
      },
      {
        kind: 'definition',
        title: 'TCP vs UDP (registered post vs shouting)',
        body: 'TCP: connection-first, reliable, ordered — the registered post of the internet (web, email, files). UDP: no handshake, fast, loss-tolerant — the shout across the room (video calls, gaming, DNS lookups). Neither is “better”: a retransmitted video call is a frozen call. Choosing well is design judgement — and “why does DNS use UDP?” is a classic interview question (speed: one tiny question-answer does not need a handshake).',
      },
      {
        kind: 'definition',
        title: 'Ports & doors',
        body: 'If an IP address is the building, the PORT is the door number. One server can host a website (443), email (25), and remote admin (22) because each service listens on its own door. Ports 0–1023 are the well-known doors; your browser uses temporary high numbers. An IP plus a port is a SOCKET — the endpoint of every conversation on the internet.',
      },
      {
        kind: 'list',
        title: 'The everyday twenty (start with ten)',
        items: [
          '22 SSH — secure remote login · 53 DNS — names to addresses.',
          '80 HTTP — the web (open) · 443 HTTPS — the web (locked).',
          '25 SMTP — sending mail · 110 POP3 / 143 IMAP — collecting mail.',
          '67/68 DHCP — addresses handed out · 3306 MySQL — databases.',
          '3389 RDP — Windows remote desktop · 20/21 FTP — file transfer.',
          'Ten more come with week 5’s security work — the parade grows.',
        ],
      },
      {
        kind: 'story',
        title: 'The interview that was only ports',
        body: 'A first infrastructure interview ran on three questions: “what port does HTTPS use?”, “why does DNS use UDP?”, “what is the difference between a switch and a router?”. The candidate had drilled the parade aloud every morning for a week — 443, speed and no handshake, local sorter vs between-towns — and walked out with the offer. The questions were not hard. The preparation was consistent.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full play session (22): the TCP/UDP sort, the port matching two directions, the web-request walk-through aloud ×2. Misses redrilled at two seconds (5), one-liners written (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “TCP & UDP | Day 30”: youtube.com — search “Jeremy’s IT Lab TCP UDP day 30”',
          'Professor Messer — “Common Ports” (Network+ N10-009 1.4): professormesser.com',
          'The full port catalogue: iana.org/assignments/service-names-and-port-numbers',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A video call should mainly use UDP because…',
        options: [
          'Speed beats perfect delivery — retransmitted frozen frames are worse than lost ones',
          'Video files are too large for TCP',
          'UDP is encrypted',
          'Video calls do not use ports',
        ],
        answer: 0,
        explanation: 'The “why” is the interview answer.',
        concept: 'TCP vs UDP',
      },
      {
        kind: 'truefalse',
        question: 'HTTPS uses port 443.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The parade’s most valuable pair.',
        concept: 'Ports & doors',
      },
      {
        kind: 'scenario',
        question: 'One server runs a website, mail, and remote admin. How is that possible?',
        options: [
          'Each service listens on its own port — 443, 25, 22 — the doors of one building',
          'It runs three operating systems',
          'Ports are only for routers',
          'It is not possible',
        ],
        answer: 0,
        explanation: 'IP + port = socket. The building has many doors.',
        concept: 'Ports & doors',
      },
    ],
    share: {
      hook: 'If addresses are houses, protocols are languages and ports are doors.',
      question: 'Which port pair took you over two seconds?',
      posts: {
        reflective:
          'Day 11 of Uneek Academy’s Zero to IT-Ready: ports and protocols by play — TCP (registered post) vs UDP (shout across the room), twenty doors of the internet matched at speed. The web-request walk-through now uses real words: address, door, language. The interview-that-was-only-ports story: consistent beats clever. Today’s territory, mapped: The languages of the network — TCP vs UDP and the everyday ports — installed through matching drills rather than memorisation. My try-on: The 2-second rule applies to ports now: flash a number, name the service in two seconds. Which port pair took you over two seconds?',
        direct:
          'Day 11 of Uneek Academy’s IT course: TCP, UDP, and the everyday ports — learned by matching drills. 22/53/80/443/25/3306… drilled to two-second recall. Why DNS uses UDP (speed, no handshake) is now part of my answer set. The ground covered today: The languages of the network — TCP vs UDP and the everyday ports — installed through matching drills rather than memorisation. Today’s working words: TCP vs UDP, Ports & doors, The everyday twenty — used, not just defined. The short version: If addresses are houses, protocols are languages and ports are doors. Which port pair took you over two seconds?',
        story:
          'A first interview ran on three questions: HTTPS’s port, why DNS uses UDP, switch vs router. Day 11 of Uneek Academy’s Zero to IT-Ready course. The candidate had drilled the parade every morning for a week. The questions were not hard. The preparation was consistent. My try-on: The 2-second rule applies to ports now: flash a number, name the service in two seconds. Names matter: TCP vs UDP, Ports & doors, The everyday twenty are working words now, not just definitions. The short version: If addresses are houses, protocols are languages and ports are doors. Which port pair took you over two seconds?',
      },
    },
  },
  {
    id: 'it-d12',
    month: 1,
    week: 2,
    day: 12,
    dayIndex: 12,
    type: 'interactive',
    title: 'Practice Lab: Build a Home Network in Packet Tracer',
    duration: '30 min',
    summary:
      'First simulator lab: build a home and small-office network in Cisco Packet Tracer and watch a request travel in simulation mode.',
    concepts: ['Packet Tracer', 'Topology building', 'Simulation mode'],
    exercise:
      'THE LAB (numbered, self-checked): (1) Create a free Cisco Networking Academy account (netacad.com) and install Packet Tracer. (2) Drag in a router, a switch, two PCs, a laptop, and a wireless access point. (3) Cable the devices (choose the right cable type from the menu — straight-through!). (4) Give each device an IP address in the same range (192.168.1.x) and ping between two PCs. (5) SIMULATION MODE: watch a ping travel — see the frame wrapped and unwrapped at each hop. WHAT YOU SHOULD SEE: green link lights everywhere, successful pings, and the packet animation crossing the switch. HINT: if pings fail, check every device has a DIFFERENT address and the same mask (255.255.255.0).',
    tryOn:
      'While building, narrate each step with this week’s words: “straight-through cable to the switch, MAC on the frame, IP on the packet…”. The narration installs the vocabulary in your hands.',
    cards: [
      {
        kind: 'hook',
        body: 'Today the post office gets built for real — on a screen, for free. Packet Tracer is where every Cisco student and half of YouTube’s network teachers build their worlds.',
      },
      {
        kind: 'text',
        title: 'Why a simulator',
        body: 'Packet Tracer is a free network SIMULATOR: drag devices, cable them, configure addresses, and WATCH packets move. Real switches cost money and do not show you the frames. Simulators let you break, rebuild, and see inside — the VM lesson’s philosophy applied to networks. Every lab from here to the capstone can live in it.',
      },
      {
        kind: 'definition',
        title: 'Simulation mode (seeing the mail move)',
        body: 'Simulation mode slows the network to frame-by-frame: you SEE the ping wrapped as a frame (MAC addresses added), delivered by the switch, unwrapped at the target, and answered. This is encapsulation from yesterday’s map — live. Watching it once beats rereading the definition five times.',
      },
      {
        kind: 'story',
        title: 'The interview with a laptop',
        body: 'A help-desk candidate was asked “have you ever configured a network?”. They opened Packet Tracer on their laptop and walked the interviewer through their home topology — addressing, pings, the simulation window. It took four minutes. The interviewer stopped the quiz: “you have been practising. That is what I needed to know.”',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the lab (22): install, topology, cable, address, ping, simulation. Log every step in your lab file (5), and screenshot the working topology — portfolio artefact #2 (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cisco — “Getting Started with Cisco Packet Tracer” (free, ~2h): netacad.com — packet tracer resources',
          'Jeremy’s IT Lab — Packet Tracer follow-along labs: youtube.com — search “Jeremy’s IT Lab packet tracer lab”',
          'Cabling in Packet Tracer tips: search “Packet Tracer cable types straight-through”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Simulation mode in Packet Tracer lets you…',
        options: [
          'Watch packets move frame-by-frame — encapsulation made visible',
          'Run faster than real time',
          'Emulate Windows',
          'Bypass addressing',
        ],
        answer: 0,
        explanation: 'Seeing the mail move once beats reading the definition five times.',
        concept: 'Simulation mode',
      },
      {
        kind: 'truefalse',
        question: 'Two PCs in the same lab must have different IP addresses and the same subnet mask to ping each other.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The classic first-lab failure — and its instant fix.',
        concept: 'Topology building',
      },
      {
        kind: 'scenario',
        question: 'Your ping fails between two lab PCs. First check (lab style): …',
        options: [
          'Addresses: different IPs, same mask, everything cabled with link lights green',
          'Buy a new switch',
          'Reinstall Packet Tracer',
          'Change the cables to fibre',
        ],
        answer: 0,
        explanation: 'Method again — the six steps at lab speed.',
        concept: 'Topology building',
      },
    ],
    share: {
      hook: 'Today the post office gets built for real — on a screen, for free.',
      question: 'What broke first in your lab — and how did you find it?',
      posts: {
        reflective:
          'Day 12 of Uneek Academy’s Zero to IT-Ready: built my first network in Packet Tracer — router, switch, PCs, AP, straight-through cables, 192.168.1.x addressing, pings green. And simulation mode: watched the frame wrap and unwrap at each hop. Encapsulation is no longer a definition. The narrated lab (“MAC on the frame, IP on the packet”) installed the vocabulary in my hands. What today covered, in one line: First simulator lab: build a home and small-office network in Cisco Packet Tracer and watch a request travel in simulation mode. What broke first in your lab — and how did you find it?',
        direct:
          'Lab day at Uneek Academy: Cisco Packet Tracer — a home and small-office topology built, addressed, pinged, and watched in simulation mode. Free tool, real vocabulary, portfolio screenshot #2. The interview-with-a-laptop story is now imaginable. The ground covered today: First simulator lab: build a home and small-office network in Cisco Packet Tracer and watch a request travel in simulation mode. Do this today: While building, narrate each step with this week’s words: “straight-through cable to the switch, MAC on the frame, IP on the packet…”. What broke first in your lab — and how did you find it?',
        story:
          'A candidate was asked “have you ever configured a network?”. They opened Packet Tracer and walked through their home topology — four minutes. Day 12 of Uneek Academy’s Zero to IT-Ready course. The interviewer stopped the quiz. Today I built the topology that could do the same. The ground covered today: First simulator lab: build a home and small-office network in Cisco Packet Tracer and watch a request travel in simulation mode. Today’s working words: Packet Tracer, Topology building, Simulation mode — used, not just defined. What broke first in your lab — and how did you find it?',
      },
    },
  },
  {
    id: 'it-d13',
    month: 1,
    week: 2,
    day: 13,
    dayIndex: 13,
    type: 'interactive',
    title: 'Game Day: Layers, Cables & Ports at Speed',
    duration: '30 min',
    summary:
      'The three big vocabularies of the week in game form: OSI drag-and-drop, cable ID, and the port parade — timed.',
    concepts: ['Layer reflexes', 'Physical ID', 'Port recall'],
    exercise:
      'Three games: (1) OSI DRAG-AND-DROP (paper version) — twenty item cards (“MAC address”, “a TCP handshake”, “the RJ45 clip”, “a DNS lookup”…) sorted onto the seven layers; five seconds each; (2) CABLE ID — sketch cards of connectors and jackets, named fast; (3) PORT PARADE ROUND 2 — the ten from yesterday plus 21 FTP, 20 FTP-data, 123 NTP, 161 SNMP, 993 IMAPS, 995 POP3S — both directions under the clock.',
    tryOn:
      'Game rule: when a card stalls you, say its LAYER or CATEGORY out loud before moving on — the pause teaches the reflex. Score is just the engine.',
    cards: [
      {
        kind: 'hook',
        body: 'Three vocabularies, one afternoon: layers, cables, ports. By sunset they answer before you think.',
      },
      {
        kind: 'list',
        title: 'Drag-and-drop item deck (with answers)',
        items: [
          'MAC address frame → Data Link · IP packet → Network · TCP segment → Transport.',
          'RJ45 clip, copper pair, light in fibre → Physical.',
          'HTTP request, DNS lookup → Application.',
          'TLS encryption format → Presentation · login session → Session.',
          'Tricky ones live at borders — argue them out loud; the argument is the learning.',
        ],
      },
      {
        kind: 'text',
        title: 'Why the clock',
        body: 'Interviews and incidents both run on recognition speed. The five-second card trains pattern → answer → next question, the same muscle a NOC floor tests. And the game’s laughter keeps week 2’s mountain of words from feeling like homework.',
      },
      {
        kind: 'story',
        title: 'The two-second candidates',
        body: 'A hiring manager flashed six port cards on a whiteboard with a stopwatch. The candidates answering in two seconds — from games exactly like today’s — moved on. The ones reaching for methods each time ran out of clock. Games are how you become the two-second candidate.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, two rounds each (22), stalled cards drilled to five seconds (5), scores on the log sheet (3). Next week’s games reuse this deck at harder speed.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'OSI layer quick reference: cloudflare.com/learning — “what is the OSI model”',
          'Port registry for the curious: iana.org/assignments/service-names-and-port-numbers',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In the drag-and-drop game, “a TCP handshake” belongs to which layer?',
        options: ['Transport', 'Network', 'Data Link', 'Application'],
        answer: 0,
        explanation: 'TCP/UDP and ports live at Transport — segment country.',
        concept: 'Layer reflexes',
      },
      {
        kind: 'truefalse',
        question: 'Port 123 belongs to NTP — time synchronisation.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Round 2 of the parade — the catalogue grows.',
        concept: 'Port recall',
      },
      {
        kind: 'scenario',
        question: 'A game card stalls you. The rule says: …',
        options: [
          'Say its layer or category out loud before moving on — the pause teaches the reflex',
          'Skip it silently',
          'Look it up later without saying it',
          'End the game',
        ],
        answer: 0,
        explanation: 'The pause teaches the reflex — score is just the engine.',
        concept: 'Layer reflexes',
      },
    ],
    share: {
      hook: 'Three vocabularies, one afternoon — by sunset they answer before you think.',
      question: 'Which game’s deck will you keep on the wall?',
      posts: {
        reflective:
          'Game day, week 2 of Uneek Academy’s Zero to IT-Ready: OSI drag-and-drop (twenty cards, five seconds each), cable ID sketches, and the port parade at round 2 (123 NTP, 161 SNMP, 993 IMAPS…). The stalled-card rule — say the layer out loud — closed my gaps fastest. The two-second candidates are built in weeks like this. What today covered, in one line: The three big vocabularies of the week in game form: OSI drag-and-drop, cable ID, and the port parade — timed. The day’s vocabulary, now mine to use: Layer reflexes, Physical ID, Port recall. Which game’s deck will you keep on the wall?',
        direct:
          'Day 13 of Uneek Academy’s IT course: game day. Layers at five seconds, cables named fast, ports both directions under the clock. Interviews and incidents run on recognition speed — games train exactly that. What today covered, in one line: The three big vocabularies of the week in game form: OSI drag-and-drop, cable ID, and the port parade — timed. The day’s vocabulary, now mine to use: Layer reflexes, Physical ID, Port recall. If you remember one line: Three vocabularies, one afternoon — by sunset they answer before you think. Which game’s deck will you keep on the wall?',
        story:
          'A hiring manager flashed six port cards with a stopwatch beside them. Day 13 of Uneek Academy’s Zero to IT-Ready course. Today I ran the same game at home: three vocabularies, two rounds each. The job of the game is to make me the two-second candidate. The drill I ran: Game rule: when a card stalls you, say its LAYER or CATEGORY out loud before moving on — the pause teaches the reflex. Names matter: Layer reflexes, Physical ID, Port recall are working words now, not just definitions. Which game’s deck will you keep on the wall?',
      },
    },
  },
  {
    id: 'it-d14',
    month: 1,
    week: 2,
    day: 14,
    dayIndex: 14,
    type: 'review',
    title: 'Week 2 Recap: The Network Is No Longer Magic',
    duration: '30 min',
    summary:
      'Five ideas: what a network is, the maps, the cables, the languages, and your first built topology. The internet is now a describable thing.',
    concepts: ['Week 2 synthesis'],
    tryOn:
      'Final teach-back of the week: describe how a message travels from your laptop to a friend’s — houses, roads, sorting offices, doors, languages. Two minutes. Then log week 2 in your lab file.',
    reviewTopics: [
      'What a network is — the post office analogy',
      'Switches, routers, access points, modem',
      'OSI & TCP/IP maps, MAC addresses',
      'Copper, fibre, connectors, wireless',
      'TCP/UDP, ports — and the first Packet Tracer lab',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Two weeks ago a network was a cloud icon. Now it is a postal system with maps, roads, doors, and languages — and you have built one.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'The postal system — devices, switch, router, AP (d8)',
          'The maps — seven layers, TCP/IP, MAC names (d9)',
          'The roads — copper, fibre, RJ45, wireless (d10)',
          'The languages & doors — TCP/UDP, the port parade (d11)',
          'The build — Packet Tracer topology + simulation (d12)',
        ],
      },
      {
        kind: 'text',
        title: 'Networking fundamentals in one sentence',
        body: 'Messages wrapped in names and doors, travelling roads of copper and radio, sorted by boxes you can now point at.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The two-minute teach-back, the lab-log entry, and your one confusing thing — week 3 is addresses: IP, subnetting, and the services that make names work.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your Packet Tracer topology file — save it; the capstone grows from it',
          'Jeremy’s IT Lab Day 1–3 — the depth shelf for this week: youtube.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Networking fundamentals, in one sentence, are…',
        options: [
          'Messages wrapped in names and doors, travelling roads of copper and radio, sorted by pointable boxes',
          'Switches, routers, and cables moving data between computers',
          'The OSI model and its seven layers',
          'Packets with addresses finding their way',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 2 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your Packet Tracer topology is a saved artefact that the final capstone will grow from.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Portfolio artefact #2 — and the capstone’s seed.',
        concept: 'Week 2 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks how a message gets to their phone on Wi-Fi. The best answer uses…',
        options: [
          'The postal analogy — houses, roads, sorting offices, doors, languages',
          'The OSI model verbatim',
          'Protocol specifications',
          '“It just goes over the internet”',
        ],
        answer: 0,
        explanation: 'If a friend follows it, you own it.',
        concept: 'Week 2 synthesis',
      },
    ],
    share: {
      hook: 'Two weeks ago a network was a cloud icon. Now it is a describable system.',
      question: 'What is your one confusing thing heading into addressing week?',
      posts: {
        reflective:
          'Week 2 recap (Uneek Academy’s Zero to IT-Ready): the postal system, the seven-layer map, cables and connectors, TCP/UDP and ports, and my first Packet Tracer build. Explained a message’s journey to my cousin — houses, roads, sorting offices, doors, languages — and she followed it. The network is no longer magic. Today’s hands-on: Final teach-back of the week: describe how a message travels from your laptop to a friend’s — houses, roads, sorting offices, doors, languages. The short version: Two weeks ago a network was a cloud icon. What is your one confusing thing heading into addressing week?',
        direct:
          'Week 2 done (Zero to IT-Ready, Uneek Academy): networking fundamentals. Devices, models, cabling, protocols — plus a built topology in Packet Tracer. Week 3: IP addressing, subnetting, and DNS/DHCP/NAT. Checkpoint 1 at the end of it. What today covered, in one line: Five ideas: what a network is, the maps, the cables, the languages, and your first built topology. Do this today: Final teach-back of the week: describe how a message travels from your laptop to a friend’s — houses, roads, sorting offices, doors, languages. What is your one confusing thing heading into addressing week?',
        story:
          'Tonight I described how a message travels to my friend’s phone — and watched the “aha”. Week 2 of Uneek Academy’s Zero to IT-Ready course. The postal system is mine now. Next: addresses. Today’s territory, mapped: Five ideas: what a network is, the maps, the cables, the languages, and your first built topology. My try-on: Final teach-back of the week: describe how a message travels from your laptop to a friend’s — houses, roads, sorting offices, doors, languages. The short version: Two weeks ago a network was a cloud icon. What is your one confusing thing heading into addressing week?',
      },
    },
  },
];
