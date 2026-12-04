import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 3 (fully seeded).
 * IP addressing, subnetting & core services. Week ends with Checkpoint 1.
 */
export const itInfraWeek3: Lesson[] = [
  {
    id: 'it-d15',
    month: 2,
    week: 3,
    day: 15,
    dayIndex: 15,
    type: 'video',
    video: {
      youtubeId: '5WfiTHiU4x8',
      title: 'What is an IP Address? // You SUCK at Subnetting // EP 1',
      by: 'NetworkChuck',
      note: 'IP addresses explained with energy and analogies — the beginner’s favourite first address lesson.',
    },
    title: 'IP Addresses: Public, Private & the Gateway',
    duration: '30 min',
    summary:
      'By the end you can read an IP address like a sentence — street and house number — and say why your home hides behind one public address.',
    concepts: ['IP address structure', 'Public vs private', 'The default gateway'],
    reflection:
      'Find your own device’s IP today (phone Wi-Fi settings or ipconfig). Is it private or public — and how do you know?',
    tryOn:
      'The three-question habit starts now — ask it of every network you touch: “What is my address? What is my gateway? Who answers names?”. Say them aloud on your own network today.',
    cards: [
      {
        kind: 'hook',
        body: 'Without addresses, a network is shouting in the dark. Today you learn to read them — and discover your home is hiding behind one.',
      },
      {
        kind: 'text',
        title: 'IP address structure (street + house number)',
        body: 'An IPv4 address is four numbers with dots — 192.168.1.25. The NETWORK portion is the street; the HOST portion is the house number. Where the line falls is the SUBNET MASK’s job (tomorrow). Routers care about the street; switches deliver to the house. Reading an IP is reading an address — and the app that tells you the street/mask/gateway trio is ipconfig.',
      },
      {
        kind: 'definition',
        title: 'Public vs private (the hiding trick)',
        body: 'PRIVATE addresses (10.x, 172.16–31.x, 192.168.x) work only inside your home or office — millions of homes use the same 192.168.1.x, harmlessly. Your router holds ONE PUBLIC address from the ISP and translates everyone through it (NAT — Friday’s topic). Private addressing is not a limitation; it is protection and the trick that saved the internet from running out of addresses.',
      },
      {
        kind: 'definition',
        title: 'The default gateway',
        body: 'The GATEWAY is your router’s local address — the door to every OTHER network. Anything addressed to “somewhere else” (like the internet) goes to the gateway first. When “the internet is down”, the gateway is the fork in the road: if it answers ping and the internet does not, the fault is beyond it; if it does not answer, the fault is inside your walls.',
      },
      {
        kind: 'list',
        title: 'The address checklist',
        items: [
          'IPv4 = 32 bits, four octets: street (network) + house (host).',
          'Private: 10.x · 172.16–31.x · 192.168.x — everywhere in homes and offices.',
          'Public: globally unique, from the ISP — the internet’s real street names.',
          'Gateway: the router’s address — the door out of your network.',
          'IPv6: the newer, vastly longer address family — the future-proofing (Friday’s peek).',
        ],
      },
      {
        kind: 'story',
        title: 'The printer with the public address',
        body: 'A small office put a printer on a public IP “so guests could print”. Within a day, internet scanners were hammering it. The fix took ten minutes: private range behind the router. The lesson: private addressing is not a cage — it is the wall that keeps the wild internet out.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the IP guide (6), find and record your own IP + gateway (ipconfig or Wi-Fi settings) (8), public-or-private? ten-address quiz (7), the three questions aloud ×3 (6), reflection (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what is an IP address / private IP: cloudflare.com/learning',
          'Professor Messer — “IPv4 Addressing” (Network+ N10-009 1.7): professormesser.com',
          'The private address reservation: rfc-editor.org — search “RFC 1918”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Which of these is a private address?',
        options: ['192.168.1.25', '8.8.8.8', '203.0.113.9', '1.1.1.1'],
        answer: 0,
        explanation: '192.168.x — one of the three reserved private ranges.',
        concept: 'Public vs private',
      },
      {
        kind: 'truefalse',
        question: 'The default gateway is the router’s local address — the door to other networks.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The fork in the road of every “internet down” fault.',
        concept: 'The default gateway',
      },
      {
        kind: 'scenario',
        question: 'Your ipconfig shows 192.168.1.50. This means…',
        options: [
          'You have a private address behind a router that translates to the public internet',
          'Your computer is directly on the internet',
          'The address is invalid',
          'You need a new network card',
        ],
        answer: 0,
        explanation: 'The hiding trick — normal and protective.',
        concept: 'Public vs private',
      },
    ],
    share: {
      hook: 'Without addresses, a network is shouting in the dark.',
      question: 'What did your own IP teach you today?',
      posts: {
        reflective:
          'Day 15 of Uneek Academy’s Zero to IT-Ready: IP addresses — street and house number, private ranges (10 / 172.16–31 / 192.168) vs public, and the default gateway as the door out. Found my own: 192.168.x behind the router. The printer-with-a-public-ip story: private addressing is a wall, not a cage. The three-question habit starts now. My try-on: The three-question habit starts now — ask it of every network you touch: “What is my address? What is my gateway? Who answers names?”. The short version: Without addresses, a network is shouting in the dark. What did your own IP teach you today?',
        direct:
          'Day 15 of Uneek Academy’s IT course: IP addressing for beginners. Read an address as street + house; know the three private ranges; know the gateway. Your home hides behind one public address — the trick that saved the internet. Simple, and it sticks. What I can now do after today: read an IP address like a sentence — street and house number — and say why your home hides behind one public address. The day’s vocabulary, now mine to use: IP address structure, Public vs private, The default gateway. What did your own IP teach you today?',
        story:
          'A small office put a printer on a public IP “so guests could print”. Day 15 of Uneek Academy’s Zero to IT-Ready course. The scanners found it within a day. Private range, ten-minute fix. Walls matter. The outcome is concrete — read an IP address like a sentence — street and house number — and say why your home hides behind one public address. The drill I ran: The three-question habit starts now — ask it of every network you touch: “What is my address? What is my gateway? Who answers names?”. What did your own IP teach you today?',
      },
    },
  },
  {
    id: 'it-d16',
    month: 2,
    week: 3,
    day: 16,
    dayIndex: 16,
    type: 'video',
    video: {
      youtubeId: '-9tVPipRw-g',
      title: 'Subnetting and subnet masks explained',
      by: 'Networking fundamentals',
      note: 'The one skill every networking course builds toward — explained plainly, arithmetic demystified.',
    },
    title: 'Subnetting: Drawing Lines Inside an Address',
    duration: '30 min',
    summary:
      'By the end you can say what a subnet mask does and split a small network into rooms — the skill interviews test most.',
    concepts: ['Subnet masks & CIDR', 'Network vs host bits', 'Why we subnet'],
    reflection:
      'Why would a company split one network into several smaller ones? One line — it is the interview answer.',
    tryOn:
      'The /24 ladder, said aloud three times: /24 = 254 usable · /25 = 126 · /26 = 62 · /27 = 30 · /30 = 2. This spine carries the whole topic — say it while making tea.',
    cards: [
      {
        kind: 'hook',
        body: 'Subnetting is not maths. It is interior design for address space — drawing lines so traffic, people, and problems stay in their rooms.',
      },
      {
        kind: 'text',
        title: 'Subnet masks & CIDR (where the line falls)',
        body: 'The mask says where the street ends and the house number begins. CIDR notation counts the network bits: /24 = 24 ones = 255.255.255.0 = three octets of street. The host bits set capacity: 2^h − 2 usable addresses (minus the street itself and the broadcast house). Every subnetting question is just this line moved left or right.',
      },
      {
        kind: 'definition',
        title: 'Network vs host bits',
        body: 'A mask is ones then zeros: ones = street, zeros = house numbers. /24 → 254 houses on one street. /25 → the line falls INSIDE the last octet: two streets of 126. Seeing 255.255.255.0 as “24 ones” — not “three 255s” — is the moment subnetting stops being scary.',
      },
      {
        kind: 'definition',
        title: 'Why we subnet',
        body: 'Flat networks fail loudly: one misconfigured device can bother everyone. Subnets CONTAIN broadcasts, SEPARATE guests from servers from tills, make firewall rules possible, and keep a fault in its room. The one-liner: control, security, and containment.',
      },
      {
        kind: 'list',
        title: 'The /24 ladder (memorise the spine)',
        items: [
          '/24 = 255.255.255.0 → 254 usable hosts.',
          '/25 = 255.255.255.128 → 126 usable (two halves).',
          '/26 = 255.255.255.192 → 62 usable (four quarters).',
          '/27 = 255.255.255.224 → 30 usable (eight blocks).',
          '/30 = 255.255.255.252 → 2 usable (router-to-router links).',
        ],
      },
      {
        kind: 'story',
        title: 'The flat network of forty',
        body: 'A forty-person office ran one flat network — printers, guest Wi-Fi, the till system. An intern’s torrent box flooded the network and the tills froze at lunch. The fix: three subnets, three purposes, one afternoon. The lesson: rooms exist so trouble stays in them.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the subnetting guide twice (10), the /24 ladder ×3 (5), five mask↔CIDR conversions (5), “why subnet?” one-liner ×3 (5), sketch the forty-person office into rooms (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Practical Networking — free subnetting practice engine: subnetipv4.com',
          'Jeremy’s IT Lab — “Subnetting Part 1 | Day 13”: youtube.com — search “Jeremy’s IT Lab subnetting day 13”',
          'Cloudflare Learning Center — subnet masks & CIDR: cloudflare.com/learning',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A /26 subnet gives how many usable addresses?',
        options: ['62', '64', '126', '30'],
        answer: 0,
        explanation: '2^6 − 2 = 62 — the ladder pays off instantly.',
        concept: 'Subnet masks & CIDR',
      },
      {
        kind: 'truefalse',
        question: 'The main reason to subnet is to make the network faster.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Control, security, containment — trouble stays in its room.',
        concept: 'Why we subnet',
      },
      {
        kind: 'scenario',
        question: 'In 192.168.1.9/24, which part identifies the device?',
        options: [
          'The last octet — the host portion',
          'The first octet',
          'The first two octets',
          'The whole address, worldwide',
        ],
        answer: 0,
        explanation: 'Street then house number — /24 leaves one octet of house.',
        concept: 'Network vs host bits',
      },
    ],
    share: {
      hook: 'Subnetting is interior design for address space.',
      question: 'What is your one-line “why we subnet”?',
      posts: {
        reflective:
          'Day 16 of Uneek Academy’s Zero to IT-Ready: subnetting demystified — masks as where the street/house line falls, CIDR counting ones, and the /24 ladder (24→25→26→27→30). The flat-network-of-forty story: one torrent box froze the tills. Rooms exist so trouble stays in them. The ladder is now my tea-time chant. What I can now do after today: say what a subnet mask does and split a small network into rooms — the skill interviews test most. The drill I ran: The /24 ladder, said aloud three times: /24 = 254 usable · /25 = 126 ·. What is your one-line “why we subnet”?',
        direct:
          'Day 16 of Uneek Academy’s IT course: subnet masks and CIDR. /24 = 254 hosts, /26 = 62, /30 = 2. The mask is just where the line falls. Why subnet? Control, security, containment. The most-tested interview skill — and it is interior design. The mission today: The /24 ladder, said aloud three times: /24 = 254 usable · /25 = 126 ·. Today’s working words: Subnet masks & CIDR, Network vs host bits, Why we subnet — used, not just defined. The short version: Subnetting is interior design for address space. What is your one-line “why we subnet”?',
        story:
          'A forty-person office, one flat network, one intern’s torrent box — tills frozen at lunch rush. Day 16 of Uneek Academy’s Zero to IT-Ready course. The fix: three rooms, one afternoon. Subnetting is not maths — it is drawing lines so problems stay in their rooms. The outcome is concrete — say what a subnet mask does and split a small network into rooms — the skill interviews test most. The drill I ran: The /24 ladder, said aloud three times: /24 = 254 usable · /25 = 126 ·. What is your one-line “why we subnet”?',
      },
    },
  },
  {
    id: 'it-d17',
    month: 2,
    week: 3,
    day: 17,
    dayIndex: 17,
    type: 'video',
    video: {
      youtubeId: 'mpQZVYPuDGU',
      title: 'DNS Explained (Domain Name System)',
      by: 'PowerCert Animated Videos',
      note: 'The internet’s address book — and two neighbours (DHCP and NAT) that make everyday networks work.',
    },
    title: 'DNS, DHCP & NAT: The Quiet Services',
    duration: '30 min',
    summary:
      'By the end you can describe how names become addresses, how devices get their addresses automatically, and how one public address serves a whole home.',
    concepts: ['DNS lookups', 'DHCP & DORA', 'NAT & the border'],
    reflection:
      '“It works by IP but not by name” — which service is guilty? One line. This single sentence is a real help-desk diagnosis.',
    tryOn:
      'Run two lookups today: nslookup google.com (the default resolver answers) and nslookup google.com 8.8.8.8 (ask Google directly). Read both outputs aloud — you are querying the internet’s address book yourself.',
    cards: [
      {
        kind: 'hook',
        body: 'Three invisible servants run every network you will ever touch: one translates names, one hands out addresses, and one hides the house behind the door.',
      },
      {
        kind: 'text',
        title: 'DNS (names → addresses)',
        body: 'DNS is the internet’s address book: your device asks a RESOLVER “what is google.com’s address?”, the resolver walks root → .com → google.com servers (or answers from cache), and returns an IP — usually in under 100 ms. The fault signature worth gold: “works by IP, fails by name” = DNS, every time.',
      },
      {
        kind: 'definition',
        title: 'DHCP & DORA (addresses handed out)',
        body: 'DHCP hands devices their addresses automatically: DISCOVER (client broadcasts) → OFFER (server proposes 192.168.1.50) → REQUEST (client accepts) → ACKNOWLEDGE (confirmed, with gateway and DNS too). Four packets, milliseconds. No answer? Windows self-assigns a 169.254.x address — the “nobody answered” badge that diagnoses the fault instantly.',
      },
      {
        kind: 'definition',
        title: 'NAT & the border (the hiding trick)',
        body: 'Network Address Translation lets MANY private devices share ONE public address: the router rewrites your source address at the border and keeps a table to translate replies home. It conserved the internet’s addresses for decades and is why your smart TV cannot be reached from outside without deliberate port forwarding.',
      },
      {
        kind: 'list',
        title: 'The three signatures (learn these faults)',
        items: [
          'Works by IP, fails by name → DNS.',
          '169.254.x address → DHCP never answered.',
          'Everything shares one public IP at the border → NAT (normal!).',
          'Bonus: ping the gateway first — it forks every “internet down” ticket.',
        ],
      },
      {
        kind: 'story',
        title: 'The wrong period',
        body: 'A migration went live with one full stop misplaced in a DNS record — “www.site.com..” — and the name went invalid. The server answered by IP; phones went dark. Two hours of “the server is down” tickets, then one nslookup exposed the malformed record in three seconds. The invisible servants fail in invisible ways.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch DNS explained (6), the two nslookup runs read aloud (6), DORA acted out with two hands ×2 (5), the three signatures from memory (5), NAT explained to a mirror (5), reflection (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'PowerCert — “DHCP Explained”: youtube.com — search “PowerCert DHCP explained”',
          'NAT explained: youtube.com watch?v=fm_NLOCi1Ns',
          'Cloudflare Learning Center — DNS, DHCP, NAT: cloudflare.com/learning',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Ping by IP works but ping by name fails. The guilty service is…',
        options: ['DNS — names are not resolving; the path is fine', 'DHCP', 'NAT', 'The network cable'],
        answer: 0,
        explanation: 'The signature sentence of the help desk.',
        concept: 'DNS lookups',
      },
      {
        kind: 'truefalse',
        question: 'DORA — Discover, Offer, Request, Acknowledge — is how DHCP hands out addresses.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Four packets, milliseconds — the handshake every device uses.',
        concept: 'DHCP & DORA',
      },
      {
        kind: 'scenario',
        question: 'A device shows IP 169.254.10.5. This badge means…',
        options: [
          'No DHCP server answered — the device self-assigned; check the link or the DHCP server',
          'The internet is down at the ISP',
          'DNS is misconfigured',
          'The device has a static public address',
        ],
        answer: 0,
        explanation: 'The “nobody answered” badge — instant diagnosis.',
        concept: 'DHCP & DORA',
      },
    ],
    share: {
      hook: 'Three invisible servants: one translates names, one hands out addresses, one hides the house.',
      question: 'Which of the three signatures have you already seen in real life?',
      posts: {
        reflective:
          'Day 17 of Uneek Academy’s Zero to IT-Ready: DNS (names→addresses), DHCP (DORA in four packets), and NAT (one public address, many devices). Ran my first nslookup queries and acted out DORA with my hands. The three signatures: “works by IP not name” = DNS, 169.254 = DHCP silence, shared public IP = NAT. The wrong-period story: invisible servants fail invisibly. What I can now do after today: describe how names become addresses, how devices get their addresses automatically, and how one public address serves a whole home. Which of the three signatures have you already seen in real life?',
        direct:
          'Day 17 of Uneek Academy’s IT course: the quiet services — DNS, DHCP, NAT. Names translated, addresses handed out (DORA), the house hidden behind one door (NAT). Learn the three fault signatures and half of help-desk triage is yours. What I can now do after today: describe how names become addresses, how devices get their addresses automatically, and how one public address serves a whole home. Do this today: Run two lookups today: nslookup google.com (the default resolver answers) and nslookup google.com 8.8.8.8 (ask Google directly). Which of the three signatures have you already seen in real life?',
        story:
          'A migration went live with one misplaced full stop in DNS. Two hours of “the server is down” tickets — then one nslookup found it in three seconds. Day 17 of Uneek Academy’s Zero to IT-Ready course. The quiet servants fail in quiet ways; the tools make them speak. My try-on: Run two lookups today: nslookup google.com (the default resolver answers) and nslookup google.com 8.8.8.8 (ask Google directly). Names matter: DNS lookups, DHCP & DORA, NAT & the border are working words now, not just definitions. Which of the three signatures have you already seen in real life?',
      },
    },
  },
  {
    id: 'it-d18',
    month: 2,
    week: 3,
    day: 18,
    dayIndex: 18,
    type: 'interactive',
    title: 'Practice: Subnetting Drills & Addressing Review',
    duration: '30 min',
    summary:
      'The arithmetic made boring — five subnet problems, the ladder at speed, and the addressing quiz from memory.',
    concepts: ['The five-step method', 'Block sizes', 'Speed through pattern'],
    exercise:
      'The drill session: (1) FIVE PROBLEMS on paper with the same five steps (read CIDR → count host bits → block size → boundaries → network/first/last/broadcast): 192.168.1.0/26 (range of the third block), 10.0.0.0/12 (how many /16s?), 172.16.5.0/27 (block around .40), 192.168.10.64/28 (its range), 203.0.113.0/30 (usable count); (2) LADDER AT SPEED — twenty CIDR→block-size flashes at two seconds; (3) ADDRESS QUIZ — ten public/private/special classifications from memory.',
    tryOn:
      'The block-size eye: /25=128, /26=64, /27=32, /28=16, /29=8, /30=4. Drill until “/27” reads as “32-blocks” without thinking. That is the whole skill, installed.',
    cards: [
      {
        kind: 'hook',
        body: 'Today subnetting becomes boring — which is exactly where skill lives. Tomorrow’s checkpoint measures it.',
      },
      {
        kind: 'list',
        title: 'The five-step method (every time)',
        items: [
          '1. Read the CIDR. 2. Count host bits (32 − CIDR). 3. Block size in the last octet. 4. Boundaries: 0, block, 2×block… 5. Network / first / last / broadcast.',
          'Worked: 192.168.1.40/27 → block 32 → boundaries 0/32/64 → .40 in 32–63 → network .32, first .33, last .62, broadcast .63.',
          'Check with the ladder: /27 = 30 usable — and .33→.62 is exactly 30.',
        ],
      },
      {
        kind: 'definition',
        title: 'Block sizes (the pattern eye)',
        body: '/25=128 · /26=64 · /27=32 · /28=16 · /29=8 · /30=4 · /31=2 · /32=1. These eight numbers ARE subnetting. When the eye is awake, every problem is a lookup, not a calculation. Two seconds per boundary is the target.',
      },
      {
        kind: 'story',
        title: 'The question everyone second-guesses',
        body: '“How many usable hosts in a /30?” The room computes 2^2 − 2 = 2 and then doubts the answer because it feels too small. It IS two — a router-to-router link needs exactly two. The doubt, not the arithmetic, costs the marks. Pattern confidence beats second-guessing.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full drill session (22): five problems with the method, ladder at speed, address quiz. Misses redrilled (5), the block-size eye recorded on the wall sheet (3). Checkpoint tomorrow — this sheet is the study guide.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'SubnetIPv4.com — unlimited practice problems: subnetipv4.com',
          'Subnetting step-by-step: youtube.com watch?v=zmqHpx6gcc0',
          'Jeremy’s IT Lab — “Subnetting Part 2 | Day 14”: youtube.com — search “Jeremy’s IT Lab subnetting day 14”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'For 192.168.1.40/27, the network and broadcast are…',
        options: ['.32 and .63', '.40 and .63', '.32 and .62', '.0 and .255'],
        answer: 0,
        explanation: 'Block 32 → boundaries 32–63.',
        concept: 'The five-step method',
      },
      {
        kind: 'truefalse',
        question: 'A /30 provides 2 usable host addresses.',
        options: ['True', 'False'],
        answer: 0,
        explanation: '2^2 − 2 = 2 — small on purpose, for router links.',
        concept: 'Block sizes',
      },
      {
        kind: 'scenario',
        question: '“/27” should read in your head as…',
        options: ['32-blocks', '30 usable', '224 mask', 'It depends on the address'],
        answer: 0,
        explanation: 'The block-size eye — the whole skill, installed.',
        concept: 'Speed through pattern',
      },
    ],
    share: {
      hook: 'Today subnetting becomes boring — that is where skill lives.',
      question: 'How many of the five problems were right first time?',
      posts: {
        reflective:
          'Day 18 of Uneek Academy’s Zero to IT-Ready: subnetting drills — five problems, one five-step method, and the ladder at two-second speed. 192.168.1.40/27 → .32–.63. The /30 lesson: the answer felt too small but was exactly right. Pattern confidence beats second-guessing. Checkpoint tomorrow. The ground covered today: The arithmetic made boring — five subnet problems, the ladder at speed, and the addressing quiz from memory. The drill I ran: The block-size eye: /25=128, /26=64, /27=32, /28=16, /29=8, /30=4. If you remember one line: Today subnetting becomes boring — that is where skill lives. How many of the five problems were right first time?',
        direct:
          'Day 18 of Uneek Academy’s IT course: make the subnetting arithmetic boring. Five steps, eight block sizes, two seconds per boundary. Tomorrow’s Checkpoint 1 measures it — today’s wall sheet is the study guide. What today covered, in one line: The arithmetic made boring — five subnet problems, the ladder at speed, and the addressing quiz from memory. Today’s task, if you are following along: The block-size eye: /25=128, /26=64, /27=32, /28=16, /29=8, /30=4. Today’s working words: The five-step method, Block sizes, Speed through pattern — used, not just defined. How many of the five problems were right first time?',
        story:
          '“How many usable hosts in a /30?” The room calculated 2 — then doubted itself. Day 18 of Uneek Academy’s Zero to IT-Ready course. The doubt, not the arithmetic, costs the marks. Today I drilled until small answers feel certain. The ground covered today: The arithmetic made boring — five subnet problems, the ladder at speed, and the addressing quiz from memory. Today’s hands-on: The block-size eye: /25=128, /26=64, /27=32, /28=16, /29=8, /30=4. Today’s working words: The five-step method, Block sizes, Speed through pattern — used, not just defined. How many of the five problems were right first time?',
      },
    },
  },
  {
    id: 'it-d19',
    month: 2,
    week: 3,
    day: 19,
    dayIndex: 19,
    type: 'interactive',
    title: 'Checkpoint 1: Addressing & Services — Quiz and Lab',
    duration: '30 min',
    summary:
      'First scored checkpoint: a cumulative quiz on addressing and services, plus the four-department IP plan lab. 70% unlocks the badge; retries always allowed.',
    concepts: ['Checkpoint assessment', 'IP planning', 'Verification tools'],
    exercise:
      'THE CHECKPOINT (scored, two parts): (1) QUIZ — the six questions below, plus five self-made flashcards from your two weakest topics. Aim 70%+; below it, redo the weak drills and retry — nothing blocks progress. (2) LAB: design an IP plan for a company with FOUR departments (Sales 20 devices, Accounts 10, Warehouse 8, Guest 12) from 192.168.10.0/24 — write each subnet and its size; then in Packet Tracer configure DHCP pools and DNS, and VERIFY with ipconfig /all and nslookup on a client. WHAT YOU SHOULD SEE: each department in its own subnet, a client receiving an address by DHCP, and a name resolving via your DNS. HINT: the /26 and /27 blocks from the ladder cover all four rooms.',
    tryOn:
      'The verification habit: after every fix, PROVE it — ipconfig shows the address arriving, nslookup shows the name resolving. “It looks fine” is not verification.',
    cards: [
      {
        kind: 'hook',
        body: 'Checkpoint day: three weeks of building, measured. This is practice for every certification exam and job test you will ever take — calm, methodical, honest.',
      },
      {
        kind: 'text',
        title: 'How checkpoints work in this course',
        body: 'Checkpoints fall at weeks 3, 6, 8 and 10: a scored quiz plus a lab. 70% unlocks the badge. Below 70%, the result shows your weak topics and offers a retry — it NEVER blocks your progress. The point is not the score; it is the map of what to revisit. (Week 6 ends the Core track with “IT Foundations Ready”; week 10 ends everything with “IT-Ready”.)',
      },
      {
        kind: 'definition',
        title: 'IP planning (the lab’s core skill)',
        body: 'Planning addresses for a company = deciding how many rooms (subnets), what size each needs (ladder blocks), and what goes in each (DHCP pools, statics for printers/servers). It is subnetting with a purpose — and exactly the task “junior network technician” job ads describe. Your plan page goes in the portfolio.',
      },
      {
        kind: 'story',
        title: 'The first checkpoint of many',
        body: 'A learner scored 60% on their first checkpoint — subnetting blocks wobbled. The result map sent them back to the ladder for two days; the retry was 90%. Three months later the same drill-speed showed up in a certification practice exam: 850+. Checkpoint honesty is not failure — it is direction.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the checkpoint (22): quiz, flashcards, the four-department lab with verification. Score recorded in the lab log (3), and — whatever the score — one paragraph on the ONE topic to revisit (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'SubnetIPv4.com — targeted practice on your weak blocks: subnetipv4.com',
          'ipconfig & nslookup docs: learn.microsoft.com — search “ipconfig”, “nslookup”',
          'Your checkpoint plan page — portfolio artefact #3',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The four-department plan needs 20, 10, 8 and 12 addresses. The tightest fit from the ladder…',
        options: [
          '/26 (62) for Sales; /27 (30) each for Accounts, Warehouse, and Guest',
          '/24 for each department',
          '/30 everywhere',
          'One flat /24 for all four',
        ],
        answer: 0,
        explanation: 'Subnetting with a purpose — rooms sized to the people.',
        concept: 'IP planning',
      },
      {
        kind: 'truefalse',
        question: 'A checkpoint score below 70% blocks progress until the retry passes.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'It never blocks — it maps what to revisit.',
        concept: 'Checkpoint assessment',
      },
      {
        kind: 'scenario',
        question: 'After configuring DHCP, how do you VERIFY it worked?',
        options: [
          'ipconfig /all on a client — the address, gateway and DNS actually arrived',
          'The router lights look green',
          'The pool page saved',
          'A colleague says it should work',
        ],
        answer: 0,
        explanation: '“It looks fine” is not verification — prove it.',
        concept: 'Verification tools',
      },
      {
        kind: 'mcq',
        question: 'In DORA, the packet that CONFIRMS the lease is the…',
        options: ['Acknowledge', 'Offer', 'Discover', 'Request'],
        answer: 0,
        explanation: 'Discover → Offer → Request → Acknowledge.',
        concept: 'Checkpoint assessment',
      },
      {
        kind: 'truefalse',
        question: 'nslookup queries DNS — it turns names into addresses.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The verification tool for the quiet service.',
        concept: 'Verification tools',
      },
      {
        kind: 'scenario',
        question: 'Your checkpoint result shows subnetting as the weak topic. The method says…',
        options: [
          'Drill the ladder and the five-step method for two days, then retry — honest direction',
          'Ignore it and move on',
          'Switch courses',
          'Memorise the quiz answers',
        ],
        answer: 0,
        explanation: 'Checkpoint honesty is direction, not failure.',
        concept: 'Checkpoint assessment',
      },
    ],
    share: {
      hook: 'Checkpoint day: three weeks of building, measured.',
      question: 'What did the checkpoint map say about your next two days?',
      posts: {
        reflective:
          'Checkpoint 1 at Uneek Academy’s Zero to IT-Ready — the quiz, my flashcards, and the four-department IP plan in Packet Tracer (Sales /26, the rest /27, DHCP verified with ipconfig, names with nslookup). The score matters less than the map: [topic] goes back on the drill list. The verification habit: “it looks fine” is not verification. Today’s territory, mapped: First scored checkpoint: a cumulative quiz on addressing and services, plus the four-department IP plan lab. The day’s vocabulary, now mine to use: Checkpoint assessment, IP planning, Verification tools. What did the checkpoint map say about your next two days?',
        direct:
          'First checkpoint done (Uneek Academy): addressing and services quiz + a real IP plan lab with DHCP and DNS verification. 70% for the badge, retries allowed, nothing blocks. The four-department plan is now portfolio artefact #3. Today’s task, if you are following along: The verification habit: after every fix, PROVE it — ipconfig shows the address arriving, nslookup shows the name resolving. Names matter: Checkpoint assessment, IP planning, Verification tools are working words now, not just definitions. The short version: Checkpoint day: three weeks of building, measured. What did the checkpoint map say about your next two days?',
        story:
          'A learner scored 60% on their first checkpoint, drilled the ladder two days, retried at 90% — and months later the same speed earned 850+ on a cert practice exam. Today was my Checkpoint 1. The map matters more than the mark. The drill I ran: The verification habit: after every fix, PROVE it — ipconfig shows the address arriving, nslookup shows the name resolving. The day’s vocabulary, now mine to use: Checkpoint assessment, IP planning, Verification tools. The short version: Checkpoint day: three weeks of building, measured. What did the checkpoint map say about your next two days?',
      },
    },
  },
  {
    id: 'it-d20',
    month: 2,
    week: 3,
    day: 20,
    dayIndex: 20,
    type: 'interactive',
    title: 'Game Day: Subnet Sprint & Service Relay',
    duration: '30 min',
    summary:
      'The week’s hardest skill and quietest services at game speed: timed subnetting, DORA relay, and signature triage.',
    concepts: ['Timed recall', 'Service stories', 'Triage reflexes'],
    exercise:
      'Three games: (1) SUBNET SPRINT — twenty flashcards (CIDR→block, address→subnet), two seconds each; (2) DORA RELAY — act and call the four packets in order against the clock, four rounds; (3) SIGNATURE TRIAGE — ten fault cards (“works by IP, not name”, “169.254 address”…) matched to DNS/DHCP/NAT/other in five seconds, then fix one-liners.',
    tryOn:
      'Keep a stopwatch visible. The pressure of the clock is the training — checkpoint retries and job tests both run in seconds, and nerves borrow confidence from every sprint you have run.',
    cards: [
      {
        kind: 'hook',
        body: 'Sprint day: the ladder, the handshake, and the three signatures — all at game speed. Pressure makes reflexes.',
      },
      {
        kind: 'list',
        title: 'Sprint deck (write on paper)',
        items: [
          '/25→128 · /26→64 · /27→32 · /28→16 · /29→8 · /30→4.',
          '192.168.1.77/26 → subnet? (.64, range .64–.127).',
          '172.16.0.0/12 → how many /16s? (16).',
          '10.5.33.200/27 → broadcast? (.192–.223 → .223).',
          'Usable in /29? (6). Usable in /30? (2).',
        ],
      },
      {
        kind: 'text',
        title: 'Why game the services',
        body: 'DORA and the fault signatures are STORIES — and stories survive pressure better than lists. Acting the handshake with your hands, racing the triage cards, laughing at the misses: this is how “169.254” becomes a reflex diagnosis instead of a fact you once read.',
      },
      {
        kind: 'story',
        title: 'The relay at the study group',
        body: 'A study group raced DORA relays and signature triage weekly. At a real help-desk interview, the scenario card was “laptop has 169.254 and cannot browse”. The answer came out in four seconds — DHCP never answered, check the link — and the interviewer smiled: “that is the fastest one today”. The relay had already played that room.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, two rounds each (22), any card over three seconds redrilled (5), best times on the log sheet (3). Keep the deck — the capstone week reuses it.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'SubnetIPv4.com for extra sprint cards: subnetipv4.com',
          'DORA packet names — the d17 card set is your deck base',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Sprint card: /29 gives how many usable hosts?',
        options: ['6', '8', '14', '2'],
        answer: 0,
        explanation: '2^3 − 2 = 6.',
        concept: 'Timed recall',
      },
      {
        kind: 'truefalse',
        question: 'In signature triage, “works by IP but not by name” maps to DNS.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The signature reflex — four-second diagnoses are built here.',
        concept: 'Triage reflexes',
      },
      {
        kind: 'scenario',
        question: 'DORA relay, first packet: the client shouts…',
        options: [
          'Discover — “any DHCP servers out here?”',
          'Offer',
          'Request',
          'Acknowledge',
        ],
        answer: 0,
        explanation: 'The handshake acted out — stories survive pressure.',
        concept: 'Service stories',
      },
    ],
    share: {
      hook: 'Pressure makes reflexes — sprint day.',
      question: 'What was your best subnet sprint time?',
      posts: {
        reflective:
          'Game day, week 3 of Uneek Academy’s Zero to IT-Ready: subnet sprint (twenty cards, two seconds each), DORA relay races, and signature triage at five seconds per fault. My wobbles: /29 blocks and broadcast edges — drilled until dull. “169.254 → DHCP never answered” is now reflex, not recall. The ground covered today: The week’s hardest skill and quietest services at game speed: timed subnetting, DORA relay, and signature triage. Names matter: Timed recall, Service stories, Triage reflexes are working words now, not just definitions. The short version: Pressure makes reflexes — sprint day. What was your best subnet sprint time?',
        direct:
          'Day 20 of Uneek Academy’s IT course: game day. Timed subnetting, the DORA handshake relay, and fault-signature triage. Checkpoints and job tests run in seconds — so practice with a stopwatch. What today covered, in one line: The week’s hardest skill and quietest services at game speed: timed subnetting, DORA relay, and signature triage. The mission today: Keep a stopwatch visible. Today’s working words: Timed recall, Service stories, Triage reflexes — used, not just defined. If you remember one line: Pressure makes reflexes — sprint day. What was your best subnet sprint time?',
        story:
          'A study group raced DORA relays weekly. At a help-desk interview: “laptop has 169.254, cannot browse” — four-second answer, fastest of the day. Day 20 of Uneek Academy’s Zero to IT-Ready course. The relay had already played that room. The ground covered today: The week’s hardest skill and quietest services at game speed: timed subnetting, DORA relay, and signature triage. My try-on: Keep a stopwatch visible. Names matter: Timed recall, Service stories, Triage reflexes are working words now, not just definitions. If you remember one line: Pressure makes reflexes — sprint day. What was your best subnet sprint time?',
      },
    },
  },
  {
    id: 'it-d21',
    month: 2,
    week: 3,
    day: 21,
    dayIndex: 21,
    type: 'review',
    title: 'Week 3 Recap: Addresses, Rooms & Quiet Services',
    duration: '30 min',
    summary:
      'Five ideas: IP addresses, subnetting, DNS, DHCP, NAT — and Checkpoint 1 in the log. You can now plan a small network.',
    concepts: ['Week 3 synthesis'],
    tryOn:
      'Teach-back: explain to someone why their home has ONE public address but many devices — NAT, in two minutes. Then file the checkpoint plan page in the portfolio folder.',
    reviewTopics: [
      'IP addresses — public, private, gateway',
      'Subnet masks, CIDR, the ladder',
      'DNS — names to addresses',
      'DHCP — DORA, the 169.254 badge',
      'NAT — the border trick',
      'Checkpoint 1: quiz + four-department plan',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Three weeks in: the parts, the boxes, the maps — and now the addresses and rooms. Small networks no longer intimidate you; they invite you.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Addresses — street + house, private vs public (d15)',
          'Subnetting — the ladder, the five steps (d16)',
          'DNS — the signature: works by IP, not name (d17)',
          'DHCP — DORA and the 169.254 badge (d17)',
          'Checkpoint — the map of what to revisit (d19)',
        ],
      },
      {
        kind: 'text',
        title: 'Addressing in one sentence',
        body: 'Houses with numbers, rooms with doors, names answered at the border — planned by people who measure twice.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The NAT teach-back, portfolio filing, and your one confusing thing — week 4 builds the moving network: switching, VLANs, and routing.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your checkpoint plan page + score — logged and dated',
          'The ladder sheet on the wall — it never comes down',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Addressing, in one sentence, is…',
        options: [
          'Houses with numbers, rooms with doors, names answered at the border — planned by people who measure twice',
          'IP addresses, subnet masks, and gateways on every device',
          'How devices find each other on a network',
          'The system that routes packets to their destinations',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 3 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'You can now plan the addressing for a small company — the checkpoint proved it.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The four-department plan is real junior-tech work.',
        concept: 'Week 3 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks why their home has one public IP but ten devices. The answer is…',
        options: [
          'NAT — the router translates every device through one public address at the border',
          'Their devices share an IP internally',
          'The ISP gives each device a hidden address',
          'DNS hides the devices',
        ],
        answer: 0,
        explanation: 'The teach-back’s target — if they follow it, you own it.',
        concept: 'Week 3 synthesis',
      },
    ],
    share: {
      hook: 'Small networks no longer intimidate you — they invite you.',
      question: 'What is your one confusing thing for switching week?',
      posts: {
        reflective:
          'Week 3 recap (Uneek Academy’s Zero to IT-Ready): IP addressing, subnetting ladders, DNS/DHCP/NAT, and Checkpoint 1 — quiz plus the four-department IP plan. Explained NAT to my brother (“one door, many rooms”) and he got it. Addresses, rooms, and quiet services: named and usable. My try-on: Teach-back: explain to someone why their home has ONE public address but many devices — NAT, in two minutes. Today’s working words: Week 3 synthesis — used, not just defined. The short version: Small networks no longer intimidate you — they invite you. What is your one confusing thing for switching week?',
        direct:
          'Week 3 done (Zero to IT-Ready, Uneek Academy): addressing and core services — plus my first scored checkpoint (quiz + real IP plan lab). Week 4: switching, VLANs, and routing — the network starts moving. What today covered, in one line: Five ideas: IP addresses, subnetting, DNS, DHCP, NAT — and Checkpoint 1 in the log. Today’s task, if you are following along: Teach-back: explain to someone why their home has ONE public address but many devices — NAT, in two minutes. The day’s vocabulary, now mine to use: Week 3 synthesis. What is your one confusing thing for switching week?',
        story:
          'Checkpoint 1 done: the quiz, the plan, the verification. Week 3 of Uneek Academy’s Zero to IT-Ready course. The score matters less than the map — and the map says: ladders strong, [topic] to revisit. Measured and moving on. What today covered, in one line: Five ideas: IP addresses, subnetting, DNS, DHCP, NAT — and Checkpoint 1 in the log. The drill I ran: Teach-back: explain to someone why their home has ONE public address but many devices — NAT, in two minutes. Names matter: Week 3 synthesis are working words now, not just definitions. What is your one confusing thing for switching week?',
      },
    },
  },
];
