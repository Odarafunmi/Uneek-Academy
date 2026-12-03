import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: From Cables to Cloud — Week 1 (fully seeded).
 * 30-minute sessions on the 3+2+2 rhythm: 3 lectures, 2 practice days,
 * 1 game day, 1 recap. Every lesson carries references to open materials.
 */
export const itInfraWeek1: Lesson[] = [
  {
    id: 'it-d01',
    month: 1,
    week: 1,
    day: 1,
    dayIndex: 1,
    type: 'video',
    video: {
      youtubeId: 'Wz1fG0BD0A4',
      title: 'OSI Model Explained in 4 Minutes (all 7 layers, visual guide)',
      by: 'Networking fundamentals',
      note: 'The seven-layer map that every network job interview and every troubleshooting session is built on — in four visual minutes.',
    },
    title: 'The Seven Layers: A Map of Every Network',
    duration: '30 min',
    summary:
      'Before cables and commands: the map. Every device, every outage, every interview answer in infrastructure sits somewhere on seven layers — and today you get the map.',
    concepts: ['The seven layers', 'Encapsulation', 'Layers as a diagnostic map'],
    reflection:
      'Think of something you use daily — WhatsApp, a bank app, streaming. Which layers do you touch, and which are invisible to you? Write one line.',
    tryOn:
      'Say the seven layers from memory in order tonight — Physical, Data Link, Network, Transport, Session, Presentation, Application. Then say them backwards. This one-minute drill is worth a hundred re-readings.',
    cards: [
      {
        kind: 'hook',
        body: 'When the internet breaks, the first question a good engineer asks is not “what is wrong?” — it is “which LAYER is wrong?”. Today you learn the question.',
      },
      {
        kind: 'text',
        title: 'The seven layers (the working map)',
        body: 'PHYSICAL (7) — bits on wire, light, radio. DATA LINK (6) — frames and MAC addresses on the local network. NETWORK (5) — packets and IP addresses between networks. TRANSPORT (4) — TCP/UDP ports and reliability. SESSION (3) — conversations between apps. PRESENTATION (2) — formats, encryption, encoding. APPLICATION (1) — the protocols apps speak: HTTP, DNS, SSH. Mnemonics abound; the map matters more than the mnemonic.',
      },
      {
        kind: 'definition',
        title: 'Encapsulation',
        body: 'Data travelling down the stack gets wrapped: each layer adds its own header — like an envelope inside an envelope inside a package. The receiving side unwraps in reverse (decapsulation). Once you have seen this wrapping once, packet captures stop being noise and start being mail.',
      },
      {
        kind: 'definition',
        title: 'Layers as a diagnostic map',
        body: 'The professional use of the model: every symptom has a layer. “No lights on the port” — physical. “Connected but no internet” — network. “Site loads but login fails” — application. Interviews ask OSI questions not to test memorisation but to hear this diagnostic thinking.',
      },
      {
        kind: 'story',
        title: 'The outage that was a cable',
        body: 'A junior spent two hours debugging DNS for a whole office offline. The senior walked in, looked at the switch, and pointed: one link light was off. Layer 1. The lesson was not “DNS is hard” — it was “start at the bottom”. Layer order is not academic; it is the repair order.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch and re-watch the layer guide (5), write the seven layers from memory ×3 (5), map three everyday apps to layers (10), the “which layer?” drill on five symptoms (10).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what is the OSI model?: cloudflare.com/learning — search “OSI model”',
          'Khan Academy / free networking primers — search “OSI model explained” on YouTube for more takes',
          'The TCP/IP view (tomorrow’s model): youtube.com watch?v=4TBd995yyos',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A user says “the website loads but my login fails”. Which layer do you check first?',
        options: [
          'Application — the service itself is reachable, so the fault lives higher up',
          'Physical — always start at the cable',
          'Data Link — MAC addressing',
          'Session — cookies are session layer',
        ],
        answer: 0,
        explanation: 'The symptom maps to the layer — that is the model’s professional use.',
        concept: 'Layers as a diagnostic map',
      },
      {
        kind: 'truefalse',
        question: 'Encapsulation means each layer adds its own header as data travels down the stack.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Envelopes inside envelopes — the receiver unwraps in reverse.',
        concept: 'Encapsulation',
      },
      {
        kind: 'scenario',
        question: 'An interview asks “explain the OSI model”. The strongest answer shows…',
        options: [
          'Diagnostic thinking — how the layers map to real symptoms and repair order',
          'Perfect memorisation of all seven names',
          'Knowledge of which layer is most important',
          'The history of who invented the model',
        ],
        answer: 0,
        explanation: 'They are listening for the repair order in your head.',
        concept: 'The seven layers',
      },
    ],
    share: {
      hook: 'When the internet breaks, the first question is “which layer is wrong?”.',
      question: 'Which layer is invisible to you in your daily tech use?',
      posts: {
        reflective:
          'Day 1 of Uneek Academy’s IT & Network Infrastructure course: the seven layers. Physical, Data Link, Network, Transport, Session, Presentation, Application — said forwards and backwards tonight. The outage-that-was-a-cable story: start at the bottom. The map matters more than the mnemonic, and every symptom now has an address.',
        direct:
          'Starting the IT & Network Infrastructure course at Uneek Academy. Day 1: the OSI map — seven layers from bits on wire to the protocols apps speak. Encapsulation = envelopes inside envelopes. And the pro move: when the internet breaks, ask “which layer?” first. The repair order is the layer order.',
        story:
          'A junior spent two hours debugging DNS for a dead office. The senior walked in and pointed at one switch port with no link light. Layer 1. Day 1 of Uneek Academy’s IT infrastructure course. “Start at the bottom” is now permanently in my head.',
      },
    },
  },
  {
    id: 'it-d02',
    month: 1,
    week: 1,
    day: 2,
    dayIndex: 2,
    type: 'video',
    video: {
      youtubeId: '4TBd995yyos',
      title: 'TCP/IP model explanation for network beginners',
      by: 'Networking fundamentals',
      note: 'The four-layer model the internet actually runs on — the practical companion to yesterday’s seven-layer map.',
    },
    title: 'TCP/IP: The Family That Runs Everything',
    duration: '30 min',
    summary:
      'OSI is the map; TCP/IP is the road. Today: the four-layer working model, TCP vs UDP, ports — and why “the internet” is really an agreement.',
    concepts: ['The TCP/IP model', 'TCP vs UDP', 'Ports & sockets'],
    reflection:
      'Name one thing that should use TCP and one that should use UDP — and say WHY in one line each. The “why” is the interview answer.',
    tryOn:
      'The port parade, first pass: memorise these five today — 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 3389 (RDP). Say them with their names aloud. Tomorrow’s game adds ten more.',
    cards: [
      {
        kind: 'hook',
        body: 'TCP/IP is not software you install. It is a treaty — a family of protocols that every device on earth agrees to speak. Today you learn the treaty’s articles.',
      },
      {
        kind: 'text',
        title: 'The four layers (the working model)',
        body: 'NETWORK ACCESS — Ethernet, Wi-Fi, MAC addresses, frames (the road). INTERNET — IP addresses, routing, packets (the address system). TRANSPORT — TCP and UDP, ports (the delivery guarantees). APPLICATION — HTTP, DNS, SSH, SMTP (the languages). Engineers move between this model and OSI fluently; interviews accept either, as long as your logic is clean.',
      },
      {
        kind: 'definition',
        title: 'TCP vs UDP',
        body: 'TCP: connection-oriented, reliable, ordered — the registered post of the internet (web, email, file transfer). UDP: connectionless, fast, no guarantees — the shout-across-the-room (video calls, gaming, DNS lookups). Neither is “better”: a Zoom call that retransmits is a frozen call. Choosing well is design judgement.',
      },
      {
        kind: 'definition',
        title: 'Ports & sockets',
        body: 'If an IP address is the building, the port is the apartment number. One server can host a website (443), email (25), and remote admin (22) because each service listens on its own door. An IP plus a port is a socket — the endpoint of every conversation on the internet.',
      },
      {
        kind: 'list',
        title: 'The five ports to know today',
        items: [
          '22 — SSH (secure remote login, the engineer’s daily door).',
          '53 — DNS (the internet’s address book).',
          '80 — HTTP (the web, unencrypted).',
          '443 — HTTPS (the web, encrypted — where nearly everything lives now).',
          '3389 — RDP (Windows remote desktop).',
        ],
      },
      {
        kind: 'story',
        title: 'The interview that was only ports',
        body: 'A first infrastructure interview ran almost entirely on three questions: “What port does HTTPS use?”, “Why does DNS use UDP?”, “What is the difference between a switch and a router?”. The candidate who had said the port parade aloud every morning for a week walked out with the offer. The questions were not hard. The preparation was consistent.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the TCP/IP guide (5), draw the four layers beside OSI and map them to each other (8), TCP-vs-UDP “why” lines (7), the five-port parade ×3 (5), memory check forwards and back (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — TCP/IP, UDP, ports: cloudflare.com/learning',
          'IANA port number registry (the official list): iana.org/assignments/service-names-and-port-numbers',
          'The original TCP specification — RFC 793: rfc-editor.org (search “RFC 793”)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A video call should mainly use UDP because…',
        options: [
          'Speed matters more than perfect delivery — retransmitted frozen frames are worse than lost ones',
          'Video files are too large for TCP',
          'UDP is more secure',
          'Video calls do not need ports',
        ],
        answer: 0,
        explanation: 'Choosing well is design judgement — the “why” is the interview answer.',
        concept: 'TCP vs UDP',
      },
      {
        kind: 'truefalse',
        question: 'A port is best understood as the apartment number of a building whose address is the IP.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'IP + port = socket — the endpoint of every internet conversation.',
        concept: 'Ports & sockets',
      },
      {
        kind: 'scenario',
        question: 'HTTPS traffic is blocked at the firewall but HTTP works. Which port rule is misconfigured?',
        options: [
          '443 — the encrypted web door',
          '80',
          '53',
          '22',
        ],
        answer: 0,
        explanation: 'Port parade pays off on day one of real work.',
        concept: 'Ports & sockets',
      },
    ],
    share: {
      hook: 'TCP/IP is not software. It is a treaty every device on earth agrees to speak.',
      question: 'What is your one-line “why” for TCP vs UDP?',
      posts: {
        reflective:
          'Day 2 of Uneek Academy’s IT & Network Infrastructure: TCP/IP — the four layers the internet runs on, TCP (registered post) vs UDP (shout across the room), and ports as apartment numbers. Port parade started: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP. The interview that was only ports — preparation beats brilliance.',
        direct:
          'Day 2 of Uneek Academy’s IT course: TCP/IP in 30 minutes. Four layers, TCP vs UDP (reliability vs speed — the why matters), ports and sockets. Know 22/53/80/443/3389 like your own phone number. The internet is an agreement — and you just read the articles.',
        story:
          'A first infrastructure interview ran on three questions: what port is HTTPS, why does DNS use UDP, what is the difference between a switch and a router. Day 2 of Uneek Academy’s course. The questions were not hard. The preparation was consistent. Tonight the port parade begins.',
      },
    },
  },
  {
    id: 'it-d03',
    month: 1,
    week: 1,
    day: 3,
    dayIndex: 3,
    type: 'video',
    video: {
      youtubeId: 'fm_NLOCi1Ns',
      title: 'Static NAT — Network Address Translation',
      by: 'PowerCert Animated Videos',
      note: 'Public vs private addressing and how translation works — the video focuses on static NAT, and its public/private foundation is exactly today’s ground.',
    },
    title: 'Public, Private & The Address Border',
    duration: '30 min',
    summary:
      'Your home has a private address the internet cannot see — and one translator at the border. Today: the IP address system, private ranges, and NAT.',
    concepts: ['IPv4 structure', 'Private ranges', 'NAT & the border'],
    reflection:
      'Find your own device’s private IP today (phone Wi-Fi settings or computer network panel). What does its first octet tell you about your network?',
    tryOn:
      'Memorise the three private ranges like a phone number: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Then check every device in your home against them — the router’s own public IP (shown in the router admin page) should NOT match.',
    cards: [
      {
        kind: 'hook',
        body: 'There are only about 4 billion IPv4 addresses on earth — and far more devices. The internet survived that arithmetic on one clever trick at the border.',
      },
      {
        kind: 'text',
        title: 'IPv4 structure (reading an address like a sentence)',
        body: 'An IPv4 address is 32 bits written as four numbers — 192.168.1.10. The NETWORK portion says which network you are on; the HOST portion says which device you are within it. Where the split falls is the subnet mask’s job (week 2). Routers care about the network part; switches care about the device part. Reading an IP is reading an address: street, then house number.',
      },
      {
        kind: 'definition',
        title: 'Private ranges',
        body: 'Three reserved ranges that never route on the public internet: 10.0.0.0 – 10.255.255.255, 172.16.0.0 – 172.31.255.255, 192.168.0.0 – 192.168.255.255. Every home and office device gets one of these. If an interview asks “what is your IP?” and it starts with 10, 172.16–31, or 192.168 — you are behind a border, safely private.',
      },
      {
        kind: 'definition',
        title: 'NAT & the border',
        body: 'Network Address Translation lets MANY private devices share ONE public address: the router translates at the border, keeping a table of who asked for what. It conserved IPv4 for decades — and it is why your smart TV cannot be reached from the internet without deliberate port forwarding. NAT is the front door: everyone shares it, and it only opens for mail it recognises.',
      },
      {
        kind: 'list',
        title: 'The address checklist',
        items: [
          'IPv4 = 32 bits, four octets, network + host portions.',
          'Private: 10.x / 172.16–31.x / 192.168.x — everywhere in home and office.',
          'Public: globally unique, assigned by providers — the internet’s real street names.',
          'NAT: many-to-one translation at the router; the border’s bookkeeper.',
          'IPv6: 128-bit addresses, solving the arithmetic for good — increasingly the default.',
        ],
      },
      {
        kind: 'story',
        title: 'The printer with the public IP',
        body: 'A small office once put a printer on a public IP “so guests could print”. Within a day it was scanning the internet’s attack bots. The fix was NAT and a private range — the default posture of every sane network. The lesson: private addressing is not a limitation. It is protection.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the NAT guide (5), find and record your own private IP + router public IP (8), private-range memory drill ×3 (5), “public or private?” ten-address quiz on paper (7), notes on your home network map (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what is a private IP / NAT: cloudflare.com/learning',
          'The IPv4 addressing specification — RFC 791: rfc-editor.org',
          'Private address reservation — RFC 1918: rfc-editor.org (search “RFC 1918”)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Which of these is a valid private IPv4 address?',
        options: ['192.168.5.4', '8.8.8.8', '203.0.113.9', '1.1.1.1'],
        answer: 0,
        explanation: '192.168.x is one of the three reserved private ranges.',
        concept: 'Private ranges',
      },
      {
        kind: 'truefalse',
        question: 'NAT exists mainly because IPv4 addresses are scarce — many private devices share one public address.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The border’s bookkeeper — the trick that conserved IPv4 for decades.',
        concept: 'NAT & the border',
      },
      {
        kind: 'scenario',
        question: 'A home device has IP 192.168.1.10 and cannot be reached directly from the internet. Why?',
        options: [
          'It is a private address behind NAT — only the router’s public IP is reachable, by deliberate forwarding',
          'Its firewall is misconfigured',
          'It needs a static public IP',
          'The internet is down',
        ],
        answer: 0,
        explanation: 'The front door only opens for mail it recognises.',
        concept: 'NAT & the border',
      },
    ],
    share: {
      hook: 'Four billion addresses, billions of devices — and one clever trick at the border.',
      question: 'What did your own private IP teach you today?',
      posts: {
        reflective:
          'Day 3 of Uneek Academy’s IT & Network Infrastructure: IP addressing — reading an address as street + house number, the three private ranges (10 / 172.16–31 / 192.168), and NAT as the border’s bookkeeper. Found my own IPs: phone at 192.168.x, router public at 102.x. The printer-with-a-public-ip story is a permanent cautionary tale.',
        direct:
          'Day 3 of Uneek Academy’s IT course: public vs private addressing and NAT. Know the three private ranges like your phone number; understand why one public address serves a whole house. Private addressing is not a limitation — it is protection.',
        story:
          'A small office put a printer on a public IP “so guests could print”. Day 3 of Uneek Academy’s IT infrastructure course — within a day, the attack bots found it. NAT and a private range fixed it in minutes. The internet’s arithmetic has a trick at the border, and the trick keeps you safe.',
      },
    },
  },
  {
    id: 'it-d04',
    month: 1,
    week: 1,
    day: 4,
    dayIndex: 4,
    type: 'interactive',
    title: 'Practice: Read Your Own Network',
    duration: '30 min',
    summary:
      'The first real IT skill: reading a network you did not build. Today’s lab is your own home — addresses, gateways, DNS, and a hand-drawn map.',
    concepts: ['Command-line reconnaissance', 'The gateway & DNS', 'Network mapping'],
    exercise:
      'Run the reconnaissance on your own machines (Windows: ipconfig /all; macOS/Linux: ifconfig or ip addr; phone: Wi-Fi details): record IP, subnet mask, default gateway, DNS server. Then draw your home network on paper — router at the centre, every device labelled with its IP. The map is the deliverable.',
    tryOn:
      'The three-question habit for any network you enter: “What is my address? What is my gateway? Who answers names (DNS)?”. Ask them out loud every time — they are also the first three questions of every phone-based IT support job.',
    cards: [
      {
        kind: 'hook',
        body: 'Support tickets start the same way forever: “the internet is down”. The first skill of the job is not fixing — it is READING the network in front of you.',
      },
      {
        kind: 'list',
        title: 'The reconnaissance checklist',
        items: [
          'ipconfig /all (Windows) or ip addr (Linux/macOS) — run it and screenshot.',
          'Your IPv4 address, subnet mask, default gateway, DNS server(s) — all four recorded.',
          'The gateway is your router — the door to every other network.',
          'The DNS server is who answers names — often the router itself, sometimes 8.8.8.8 or the ISP.',
          'Every device on your Wi-Fi listed and labelled on the map.',
        ],
      },
      {
        kind: 'definition',
        title: 'The gateway & DNS',
        body: 'DEFAULT GATEWAY: the router’s local address — where your device sends anything meant for “outside”. DNS SERVER: the resolver that turns names into IPs (week 3 in depth). When “the internet is down”, these two lines are the fork in the road: if the gateway pings and the name does not resolve, you have a DNS problem, not an internet problem.',
      },
      {
        kind: 'text',
        title: 'Network mapping as a habit',
        body: 'Professionals keep diagrams — of every network they administer. Your hand-drawn home map is the first entry in what will become your portfolio: employers ask for exactly this in interviews (“diagram a small office network”). Paper now, draw.io later; the thinking is the product.',
      },
      {
        kind: 'story',
        title: 'The ticket that read itself',
        body: 'A help-desk rookie took a “no internet” ticket. While the caller talked, they ran ipconfig and saw a 169.254.x address — an APIPA self-assignment, meaning no DHCP answer. “Are you on Wi-Fi or cable?” — cable, unplugged at the wall. Thirty seconds, because the address had already told the story.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: run the commands and record all four values (8), phone reconnaissance (4), draw the full home map with labels (12), the three questions out loud ×3 (6).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Microsoft’s ipconfig documentation: learn.microsoft.com — search “ipconfig”',
          'What an APIPA 169.254 address means (PowerCert): youtube.com — search “APIPA Explained”',
          'Free network diagram tool for later maps: draw.io (app.diagrams.net)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Your machine shows IP 169.254.10.20. What does it mean?',
        options: [
          'No DHCP answer arrived — the device self-assigned; check the link or the DHCP server',
          'The internet is down at the ISP',
          'The DNS server is unreachable',
          'The device has a static public IP',
        ],
        answer: 0,
        explanation: 'APIPA — the address tells the story before the caller does.',
        concept: 'Command-line reconnaissance',
      },
      {
        kind: 'truefalse',
        question: 'The default gateway is the router’s local address — the door to every other network.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Gateway + DNS are the fork in the road of every “internet down” ticket.',
        concept: 'The gateway & DNS',
      },
      {
        kind: 'scenario',
        question: 'The gateway pings fine but browsing fails and nslookup times out. The problem is likely…',
        options: [
          'DNS — the names are not resolving; the internet link itself is alive',
          'The network cable',
          'The IP address configuration',
          'The website is down',
        ],
        answer: 0,
        explanation: 'The fork in the road, applied.',
        concept: 'Network mapping',
      },
    ],
    share: {
      hook: 'The first skill of IT is not fixing — it is reading the network in front of you.',
      question: 'What did your home network map look like?',
      posts: {
        reflective:
          'Day 4 of Uneek Academy’s IT & Network Infrastructure: reconnaissance lab on my own home. ipconfig /all on the laptop, Wi-Fi details on the phone, and a hand-drawn map — router at the centre, nine devices labelled. The three questions (“my address? my gateway? who answers names?”) are now muscle memory. The 169.254 story: the address tells the story first.',
        direct:
          'Day 4 of Uneek Academy’s IT course: read your own network. ipconfig /all → IP, mask, gateway, DNS; draw the map; ask the three questions every time. This is the help desk’s first minute — and interviewers ask for exactly this diagram.',
        story:
          'A rookie took a “no internet” ticket and ran ipconfig while the caller talked. 169.254 — self-assigned, no DHCP. “Are you on cable?” “Yes.” “It is unplugged at the wall.” Day 4 of Uneek Academy’s course. Thirty seconds, because the address had already told the story.',
      },
    },
  },
  {
    id: 'it-d05',
    month: 1,
    week: 1,
    day: 5,
    dayIndex: 5,
    type: 'interactive',
    title: 'Practice: Addressing Drills',
    duration: '30 min',
    summary:
      'The arithmetic of addresses — binary, octets, and private ranges — drilled until it is fast and boring. Boring is the goal.',
    concepts: ['Binary & octets', 'Address classification', 'Speed & accuracy'],
    exercise:
      'Three drill sets on paper (no calculators): (1) convert ten decimal numbers to 8-bit binary and back; (2) classify fifteen addresses — private, public, or special (127.x loopback, 169.254 self-assigned, 0.x, 224.x multicast); (3) answer five “which portion is network vs host” questions using masks /8, /16, /24. Score yourself; repeat the misses.',
    tryOn:
      'The 2-second rule: every classification question must be answered in two seconds. Speed is the point — interviews and incidents do not wait for arithmetic. Drill the misses until the two seconds are boring.',
    cards: [
      {
        kind: 'hook',
        body: 'Subnetting next week is only hard if addressing is slow. Today we make the arithmetic boring — which is exactly where skill lives.',
      },
      {
        kind: 'list',
        title: 'The drill set (write answers, then check)',
        items: [
          'BINARY: 10, 255, 128, 200, 172 → 8-bit binary; and back: 11000000, 00001010, 11111110.',
          'CLASSIFY: 8.8.8.8 · 192.168.0.1 · 10.0.0.5 · 172.15.0.1 · 172.20.0.1 · 127.0.0.1 · 169.254.1.1 · 224.0.0.5 · 1.1.1.1 · 192.168.100.200.',
          'PORTIONS: in 10.1.2.3/8, 172.16.5.4/16, 192.168.1.9/24 — which octets are network, which are host?',
          'TRAPS: 172.15 vs 172.16 (the range starts at 16!); 127.0.0.1 is YOURSELF, not a network.',
        ],
      },
      {
        kind: 'definition',
        title: 'Binary & octets',
        body: 'Each octet is 8 bits — values 0–255. The pattern worth owning: 128-64-32-16-8-4-2-1. Any number is those weights summed. This is not maths for its own sake: subnet masks ARE bit patterns, and the engineer who sees 255.255.255.0 as “24 ones” reads networks at a glance.',
      },
      {
        kind: 'text',
        title: 'Address classification (the quick eye)',
        body: 'The fast eye spots families: 10/172.16–31/192.168 = private; 127 = loopback (yourself); 169.254 = self-assigned (no DHCP); 224+ = multicast; everything else = public. Drill until the eye is instant — this is also the fastest interview question you will ever be asked.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Timer: drill set one (8), two (10), three (7), misses redrilled until two-second answers (5). Keep the scored sheet — next week’s subnetting sits directly on top of it.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Khan Academy — intro to binary: khanacademy.org — search “binary numbers”',
          'Practical Networking’s free subnetting series (next week’s engine): subnetipv4.com',
          'IPv4 addressing basics: cloudflare.com/learning',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The decimal value of binary 11000000 is…',
        options: ['192', '128', '200', '96'],
        answer: 0,
        explanation: '128 + 64 = 192 — the weights make it instant.',
        concept: 'Binary & octets',
      },
      {
        kind: 'truefalse',
        question: '172.15.0.1 is a private address because all 172.x addresses are private.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The private range starts at 172.16 — a classic trap.',
        concept: 'Address classification',
      },
      {
        kind: 'scenario',
        question: 'In 192.168.1.9/24, which part identifies the device on the network?',
        options: [
          'The last octet — the host portion (the /24 leaves 8 host bits)',
          'The first octet',
          'The first two octets',
          'The whole address identifies the device uniquely worldwide',
        ],
        answer: 0,
        explanation: 'Street then house number — /24 means three octets of street.',
        concept: 'Binary & octets',
      },
    ],
    share: {
      hook: 'Skill lives where the arithmetic is boring.',
      question: 'Which drill set exposed the most misses?',
      posts: {
        reflective:
          'Day 5 of Uneek Academy’s IT & Network Infrastructure: addressing drills — binary conversions, fifteen address classifications, network-vs-host portions. My trap: 172.15 (private starts at 172.16!) and the 127.0.0.1 loopback. The two-second rule made it click: speed is the point. Subnetting next week now feels like a step, not a cliff.',
        direct:
          'Day 5 of Uneek Academy’s IT course: make the addressing arithmetic boring. Binary weights (128-64-32-16-8-4-2-1), address families at a glance, network vs host portions. Drilled to two-second answers. This is what interviews actually test — and what incidents demand.',
        story:
          '“Skill lives where the arithmetic is boring.” Day 5 of Uneek Academy’s IT infrastructure course. Ten binaries, fifteen classifications, five portion questions — and the same two traps caught twice (172.15, and forgetting 127.0.0.1 is myself). The misses are redrilled until they are dull. Dull is the goal.',
      },
    },
  },
  {
    id: 'it-d06',
    month: 1,
    week: 1,
    day: 6,
    dayIndex: 6,
    type: 'interactive',
    title: 'Game Day: Layer Detective',
    duration: '30 min',
    summary:
      'The week’s knowledge under playful pressure: diagnose the layer, classify the address, name the port — fast.',
    concepts: ['Diagnostic reflexes', 'Layer vocabulary', 'Playful recall'],
    exercise:
      'Three games at the kitchen table: (1) LAYER WHEEL — spin scenario cards (“the Wi-Fi icon has an X”, “the site loads but the video is frozen”) and call the layer within five seconds; (2) ADDRESS BINGO — classify called addresses on a grid (private/public/special); (3) PORT PARADE ROUND 2 — add 21 FTP, 25 SMTP, 110 POP3, 143 IMAP, 3306 MySQL, 8080 alt-HTTP and quiz both ways (name→port, port→name). Score +1 per correct; +2 for five-second answers.',
    tryOn:
      'Game rule for the day: every wrong answer must be re-explained OUT LOUD in one sentence before the game continues. The correction is the learning; the score is just the engine.',
    cards: [
      {
        kind: 'hook',
        body: 'Professionals do not “know OSI” — they REACT with it. Game day turns this week’s map into reflex.',
      },
      {
        kind: 'list',
        title: 'Scenario cards (cut or write on paper)',
        items: [
          '“No link light on the port.” → Physical.',
          '“Connected, but a 169.254 address.” → Data Link/Network boundary — DHCP did not answer.',
          '“Websites load by IP but not by name.” → Application — DNS.',
          '“The video call freezes but web pages load.” → Transport — UDP path.',
          '“Prints are gibberish characters.” → Presentation — format/encoding.',
          '“The server answers ping but refuses SSH.” → Application — service/port 22.',
        ],
      },
      {
        kind: 'text',
        title: 'Why games work here',
        body: 'Incidents do not wait for thinking — they reward reflexes. The five-second call trains the same muscle a NOC floor or a live interview tests: pattern → layer → next question. The players who laugh at their misses remember them longest; the re-explain rule makes every miss a free lesson.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, full rounds. Save the score sheet: it doubles as a self-assessment of which layers and address families still wobble — week 2 builds directly on the wobbles.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Full IANA port registry when you want the whole catalogue: iana.org/assignments/service-names-and-port-numbers',
          'More scenario practice: search “troubleshooting scenarios” in CompTIA study groups and forums',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: '“Websites load by IP but not by name.” The layer is…',
        options: [
          'Application — name resolution (DNS) is failing, the network is fine',
          'Physical — the cable is degraded',
          'Transport — TCP is retransmitting',
          'Network — routing is broken',
        ],
        answer: 0,
        explanation: 'Pattern → layer → next question. The whole game.',
        concept: 'Diagnostic reflexes',
      },
      {
        kind: 'truefalse',
        question: 'On game day, a wrong answer earns the right to skip ahead and keep the score moving.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'The re-explain rule — correction out loud before play continues.',
        concept: 'Playful recall',
      },
      {
        kind: 'scenario',
        question: 'Port 25 comes up in the parade. What is it?',
        options: [
          'SMTP — email sending',
          'SSH — secure login',
          'DNS — name resolution',
          'HTTPS — secure web',
        ],
        answer: 0,
        explanation: 'Round 2 of the parade — the catalogue is growing.',
        concept: 'Layer vocabulary',
      },
    ],
    share: {
      hook: 'Professionals do not know OSI. They react with it.',
      question: 'Which game showed your biggest gap — and did the re-explain rule close it?',
      posts: {
        reflective:
          'Game day, week 1 of Uneek Academy’s IT & Network Infrastructure — Layer Detective: scenario cards diagnosed in five seconds, address bingo, and port parade round 2 (25 SMTP, 3306 MySQL, 8080…). The re-explain rule taught me more than the scoring: every miss became a one-sentence lesson out loud. Pattern → layer → next question.',
        direct:
          'Day 6 of Uneek Academy’s IT course: game day. Layer wheel (five-second diagnoses), address bingo, and the port parade at round 2. Incidents do not wait for thinking — they reward reflexes. Score +2 for five-second answers; re-explain every miss.',
        story:
          '“The video call freezes but web pages load.” Five seconds: Transport — UDP path. Game day at Uneek Academy. The layer map that took two days to memorise became a reflex in one silly afternoon. Play is the fastest router to reflex.',
      },
    },
  },
  {
    id: 'it-d07',
    month: 1,
    week: 1,
    day: 7,
    dayIndex: 7,
    type: 'review',
    title: 'Week 1 Recap: The Map of Everything',
    duration: '30 min',
    summary:
      'Five ideas: the seven layers, TCP/IP, ports, addressing & NAT, and reading a network — plus your first diagram, which is now portfolio item zero.',
    concepts: ['Week 1 synthesis'],
    tryOn:
      'Teach-back: explain the seven layers AND what NAT is to someone non-technical in three minutes. Then redraw yesterday’s home network map from memory — cleaner, labelled, dated. It is portfolio item zero.',
    reviewTopics: [
      'The OSI seven layers & encapsulation',
      'TCP/IP model, TCP vs UDP',
      'Ports & sockets (the parade so far)',
      'IPv4, private ranges & NAT',
      'Reading a network: commands & mapping',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'A week ago “the internet” was a cloud icon. Now it is layers, addresses, ports, and a border with a bookkeeper — and you can read your own.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Seven layers — every symptom has an address; start at the bottom (d1)',
          'TCP/IP — the treaty: TCP registered post, UDP the shout (d2)',
          'Ports — apartment numbers; the parade of 10+ (d2, d6)',
          'Addressing & NAT — private ranges, the border trick (d3, d5)',
          'Reconnaissance — three questions, commands, maps (d4)',
        ],
      },
      {
        kind: 'text',
        title: 'Infrastructure in one sentence',
        body: 'Agreed layers, numbered addresses, door-numbered services, and humans who read the signs before touching anything.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The teach-back, the redrawn map (dated), and one paragraph: what confused you most this week — that paragraph is week 2’s study target.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — the standing encyclopedia for this course: cloudflare.com/learning',
          'Your week-1 command screenshots — keep them; you will compare them in week 5',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Infrastructure, in one sentence, is…',
        options: [
          'Agreed layers, numbered addresses, door-numbered services, and humans who read before touching',
          'Servers, cables, and cloud platforms working together',
          'The hardware that runs the internet',
          'Configuring networks so they never break',
        ],
        answer: 0,
        explanation: 'The week’s thesis — and the job’s mindset.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your hand-drawn home network diagram is already a portfolio artefact.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Interviewers ask for exactly this — portfolio item zero.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks what NAT is. The best explanation is…',
        options: [
          'The router’s front door trick — many private devices share one public address, translated at the border',
          'A security protocol that encrypts traffic',
          'The way Wi-Fi devices get addresses',
          'A faster version of TCP',
        ],
        answer: 0,
        explanation: 'If you can say it simply, you own it — the teach-back’s whole purpose.',
        concept: 'Week 1 synthesis',
      },
    ],
    share: {
      hook: 'A week ago the internet was a cloud icon. Now it is a map you can read.',
      question: 'What confused you most this week — your week-2 study target?',
      posts: {
        reflective:
          'Week 1 recap, Uneek Academy’s IT & Network Infrastructure: seven layers, TCP/IP, ports, addressing and NAT, reconnaissance. Redrew my home network map from memory — dated, labelled, portfolio item zero. My confusion paragraph: subnet masks (“255.255.255.0 as 24 ones” is next week’s unlock). The internet is no longer a cloud icon.',
        direct:
          'Week 1 done (IT & Network Infrastructure, Uneek Academy): the map of everything. Layers as repair order, TCP vs UDP with reasons, the port parade, private addressing and NAT, and reading any network with three questions. Week 2: switches, Wi-Fi, and subnetting.',
        story:
          'Tonight I explained the seven layers and NAT to my non-technical sister and she got it. Week 1 of Uneek Academy’s IT infrastructure course. The teach-back works. The cloud icon is gone — in its place, layers, addresses, and a border with a bookkeeper.',
      },
    },
  },
];
