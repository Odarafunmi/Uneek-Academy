import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: From Cables to Cloud — Week 2 (fully seeded).
 * The local network: switches, Wi-Fi & subnetting.
 */
export const itInfraWeek2: Lesson[] = [
  {
    id: 'it-d08',
    month: 1,
    week: 2,
    day: 8,
    dayIndex: 8,
    type: 'video',
    video: {
      youtubeId: '-9tVPipRw-g',
      title: 'Subnetting and subnet masks explained',
      by: 'Networking fundamentals',
      note: 'The single most-tested skill in networking interviews — explained plainly, with the arithmetic demystified.',
    },
    title: 'Subnetting: Drawing Lines Inside an Address',
    duration: '30 min',
    summary:
      'The skill that separates “knows networking” from “can engineer a network”: splitting one address space into clean, sized rooms.',
    concepts: ['Subnet masks & CIDR', 'Network vs host bits', 'Why subnet at all'],
    reflection:
      'Why would a company split one flat network into five subnets? Answer in one line — the answer is the interview answer.',
    tryOn:
      'The /24 instinct: memorise that /24 = 255.255.255.0 = 254 usable hosts, /25 splits it in half (126 each), /26 quarters it (62 each). Say the ladder aloud: 24 → 25 → 26 → 27. It is the spine of every subnetting question.',
    cards: [
      {
        kind: 'hook',
        body: 'Subnetting is not maths. It is interior design for address space — drawing lines so traffic, people, and problems stay in their rooms.',
      },
      {
        kind: 'text',
        title: 'Subnet masks & CIDR',
        body: 'A subnet mask says where the network/host line falls. CIDR notation (/24) counts the network bits: /24 = 24 ones = 255.255.255.0. The host bits decide capacity: 2^h − 2 usable addresses (minus network and broadcast). Every subnetting question is just this line moved left or right.',
      },
      {
        kind: 'definition',
        title: 'Network vs host bits',
        body: 'The mask is a line of ones then zeros: ones = “street”, zeros = “house number”. /24 → three octets of street, one of house number → 254 houses. /25 → the line falls INSIDE the fourth octet — 128 houses per side. Seeing 255.255.255.0 as “24 ones” rather than “three 255s” is the moment subnetting stops being scary.',
      },
      {
        kind: 'definition',
        title: 'Why subnet at all',
        body: 'Flat networks fail loudly: one broadcast storm or misconfigured device takes everything down. Subnets contain broadcasts, separate guests from servers from CCTV, make firewall rules possible (“this VLAN may talk to that one”), and keep a fault in its room. The interview answer: control, security, and containment.',
      },
      {
        kind: 'list',
        title: 'The /24 ladder (memorise this spine)',
        items: [
          '/24 = 255.255.255.0 → 254 usable hosts.',
          '/25 = 255.255.255.128 → 126 usable hosts (two halves).',
          '/26 = 255.255.255.192 → 62 usable hosts (four quarters).',
          '/27 = 255.255.255.224 → 30 usable hosts (eight blocks).',
          '/30 = 255.255.255.252 → 2 usable hosts (router-to-router links).',
        ],
      },
      {
        kind: 'story',
        title: 'The flat network of forty',
        body: 'A forty-person office ran one flat network — printers, guest Wi-Fi, the till system, everything. One intern’s torrent box flooded broadcasts and the tills froze at lunch rush. The fix took an afternoon: three subnets, three purposes. The intern learned; the company learned; the flat network did not survive.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the subnetting guide twice (10), write the /24 ladder from memory (5), five mask↔CIDR conversions (5), the “why subnet?” one-liner ×3 (5), sketch the forty-person office into three subnets (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Practical Networking — free subnetting practice engine: subnetipv4.com',
          'Cloudflare Learning Center — what is a subnet mask / CIDR: cloudflare.com/learning',
          'The famous subnetting “cheat sheet” method: search YouTube “subnetting made easy” for more takes',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A /26 subnet gives how many usable host addresses?',
        options: ['62', '64', '126', '30'],
        answer: 0,
        explanation: '2^6 − 2 = 62 — the ladder pays off instantly.',
        concept: 'Subnet masks & CIDR',
      },
      {
        kind: 'truefalse',
        question: 'The main reason to subnet a network is to make it faster.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Control, security, containment — broadcasts stay in their rooms.',
        concept: 'Why subnet at all',
      },
      {
        kind: 'scenario',
        question: 'An interview asks “why subnet?”. The strongest one-liner is…',
        options: [
          'Contain broadcasts, separate trust zones, and keep faults in their room',
          'To get more IP addresses from the ISP',
          'To make Wi-Fi stronger',
          'Because routers require it',
        ],
        answer: 0,
        explanation: 'The interview answer, sharpened to one line.',
        concept: 'Why subnet at all',
      },
    ],
    share: {
      hook: 'Subnetting is not maths. It is interior design for address space.',
      question: 'What is your one-line “why subnet?”',
      posts: {
        reflective:
          'Day 8 of Uneek Academy’s IT & Network Infrastructure: subnetting — masks as a line of ones and zeros, CIDR counting network bits, and the /24 ladder (24→25→26→27→30). The moment it clicked: 255.255.255.0 is 24 ones, not “three 255s”. The flat-network-of-forty story: one torrent box froze the tills at lunch. Subnets contain.',
        direct:
          'Day 8 of Uneek Academy’s IT course: subnetting demystified. /24 = 254 hosts, /25 = 126, /26 = 62, /30 = 2. The mask is just where the network/host line falls. Why subnet? Control, security, containment. Most-tested skill in networking interviews — and it is just interior design.',
        story:
          'A forty-person office, one flat network, one intern’s torrent box — tills frozen at lunch rush. Day 8 of Uneek Academy’s IT infrastructure course. The fix: three subnets, three purposes, one afternoon. Subnetting is not maths. It is drawing lines so problems stay in their rooms.',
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
      youtubeId: 'lrIaCRxEEgI',
      title: 'How Wi-Fi Works: Wireless Internet Explained',
      by: 'Practical Engineering · WiFi explained',
      note: 'The radio physics beneath every “the Wi-Fi is slow” ticket — channels, contention, and why the air is shared.',
    },
    title: 'Wi-Fi: The Shared Air',
    duration: '30 min',
    summary:
      'Every wireless device in the building shares one invisible medium. Today: channels, bands, contention — and why “slow Wi-Fi” is usually physics, not the internet.',
    concepts: ['Channels & bands (2.4/5/6 GHz)', 'Shared medium contention', 'Coverage vs capacity'],
    reflection:
      'Is your home Wi-Fi’s problem likely coverage, capacity, or interference? One line — and what evidence would confirm it.',
    tryOn:
      'Tonight, scan your own air: use your phone’s Wi-Fi settings or a free analyser app to list nearby networks and their channels. Count the crowd on channel 6 vs 1 vs 11 (2.4 GHz). You are now looking at interference the way a network engineer does.',
    cards: [
      {
        kind: 'hook',
        body: 'Wi-Fi is a conversation in a crowded room where only one person may speak at a time. Most “slow internet” is the crowd, not the internet.',
      },
      {
        kind: 'text',
        title: 'Channels & bands',
        body: '2.4 GHz: long range, few clean channels (1, 6, 11), slow, crowded by microwaves and Bluetooth. 5 GHz: shorter range, many channels, fast. 6 GHz (Wi-Fi 6E/7): wide open, shortest range. Routers auto-pick channels — and often pick badly. Manual channel choice is the cheapest upgrade in home networking.',
      },
      {
        kind: 'definition',
        title: 'Shared medium contention',
        body: 'On a channel, devices take turns (CSMA/CA — listen before speaking, back off on collision). Forty devices on one AP means forty-way turn-taking. The symptom: fine at midnight, crawling at 8pm. This is CAPACITY, not coverage — more speed from the ISP would change nothing.',
      },
      {
        kind: 'definition',
        title: 'Coverage vs capacity',
        body: 'Coverage: “how far does signal reach?” (walls, distance, band choice). Capacity: “how many devices share this air?” (AP count, channel width, density). The fix for each is different — a mesh node fixes coverage; another AP on a clean channel fixes capacity. Diagnosing which of the two is the whole job.',
      },
      {
        kind: 'list',
        title: 'The Wi-Fi triage checklist',
        items: [
          'Slow everywhere or in one room? → coverage map, or interference.',
          'Fine alone, slow with the family? → capacity/airtime contention.',
          '2.4 GHz on a channel matching three neighbours? → interference; move to 1/6/11 or 5 GHz.',
          'Speed test standing next to the router fast, far away slow? → coverage.',
          'Everything slow even on cable? → not Wi-Fi at all; start at the bottom (layer 1!).',
        ],
      },
      {
        kind: 'story',
        title: 'The “bad internet” of block 4',
        body: 'A resident demanded a faster ISP package every month. A neighbour who had done a Wi-Fi day ran one scan: the entire building sat on one 2.4 GHz channel, forty networks deep. A free channel change and a 5 GHz move fixed “the internet” overnight — at zero cost. Physics had been billed as bandwidth for a year.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the Wi-Fi guide (5), scan and record your air (8), triage checklist applied to your own home (10), coverage-vs-capacity one-liners (5), pick one improvement and note the before/after speed (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Wi-Fi Alliance — what the standards mean (Wi-Fi 5/6/6E/7): wi-fi.org',
          'Free Wi-Fi analysers: search “Wi-Fi analyzer” in your app store (open-source options exist for Android)',
          'Cloudflare Learning Center — bandwidth vs speed: cloudflare.com/learning',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Home Wi-Fi is fast at midnight but crawls at 8pm with the family home. The likely cause is…',
        options: [
          'Capacity/airtime contention — many devices sharing one channel',
          'The ISP throttling evening traffic',
          'A dying router',
          'DNS failure',
        ],
        answer: 0,
        explanation: 'The crowd, not the internet — capacity, not speed.',
        concept: 'Shared medium contention',
      },
      {
        kind: 'truefalse',
        question: '2.4 GHz generally offers longer range but slower speeds and fewer clean channels than 5 GHz.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Range vs speed — the everyday band trade-off.',
        concept: 'Channels & bands (2.4/5/6 GHz)',
      },
      {
        kind: 'scenario',
        question: 'A user is slow in the back bedroom but fast in the living room. Diagnosis: …',
        options: [
          'Coverage — signal drops with distance/walls; a node or AP placement fixes it',
          'Capacity — too many devices',
          'DNS',
          'The ISP package is too small',
        ],
        answer: 0,
        explanation: 'Coverage vs capacity — two problems, two different fixes.',
        concept: 'Coverage vs capacity',
      },
    ],
    share: {
      hook: 'Most “slow internet” is the crowd, not the internet.',
      question: 'Coverage or capacity — which is your home Wi-Fi’s real problem?',
      posts: {
        reflective:
          'Day 9 of Uneek Academy’s IT & Network Infrastructure: Wi-Fi as shared air — channels (1/6/11), bands (2.4 vs 5 vs 6 GHz), and contention (“one speaker at a time”). Scanned my own air: eleven networks, most crammed on channel 6. Moved ours to 11 and the evening crawl eased. Physics had been billed as bandwidth.',
        direct:
          'Day 9 of Uneek Academy’s IT course: how Wi-Fi actually works. Shared medium = turn-taking; slow at 8pm = capacity, not speed. Triage: one room slow = coverage; family home slow = contention. One channel scan and a free fix beat a “faster internet package”.',
        story:
          'A resident paid for a faster package every month. One Wi-Fi scan: forty networks on one channel. A channel change fixed “the internet” overnight. Day 9 of Uneek Academy’s IT infrastructure course. The Wi-Fi triage checklist is now in my toolkit.',
      },
    },
  },
  {
    id: 'it-d10',
    month: 1,
    week: 2,
    day: 10,
    dayIndex: 10,
    type: 'reading',
    title: 'Switches & Routers: How a LAN Actually Moves a Frame',
    duration: '30 min',
    summary:
      'The two workhorses of every network — what switches do with MAC addresses, what routers do with IP, and how your packet gets from your laptop to the world.',
    concepts: ['Switching & MAC tables', 'Routing & next hops', 'The path of one packet'],
    reflection:
      'In one line: what does a switch look at, and what does a router look at? That single line resolves most “switch vs router” interview questions.',
    tryOn:
      'Trace the path aloud from your phone to youtube.com and back: radio → AP → switch → router → ISP → … and reverse. Name each device’s job as you pass it. This spoken trace is tomorrow’s practice, warmed up.',
    cards: [
      {
        kind: 'hook',
        body: 'Two machines run every local network on earth: one delivers frames by name-tag, the other delivers packets by address. Today you meet both.',
      },
      {
        kind: 'text',
        title: 'Switching & MAC tables',
        body: 'A SWITCH works at layer 2 with MAC addresses (the hardware name-tag burned into each NIC). It learns which MAC lives on which port — a MAC address table — and forwards frames only where they need to go. Unknown frame? It floods all ports. This is why wired networks are private, fast, and quiet: each frame goes only to its target.',
      },
      {
        kind: 'definition',
        title: 'Routing & next hops',
        body: 'A ROUTER works at layer 3 with IP addresses. It holds a routing table — “network X is reachable via next hop Y” — and moves packets BETWEEN networks. Your home router is the translator between your private LAN and the ISP’s network. Routers connect worlds; switches organise a world.',
      },
      {
        kind: 'definition',
        title: 'The path of one packet',
        body: 'Your request to youtube.com: app wraps HTTP(S) in TCP, in IP, in an Ethernet frame. The switch delivers the frame to the router (by MAC). The router strips to the IP packet, picks the next hop toward the ISP, and NATs your private address. Every hop re-wraps (encapsulation from d1 — the envelopes again). Reverse for the reply.',
      },
      {
        kind: 'list',
        title: 'Switch vs router (the interview table)',
        items: [
          'Switch: layer 2, MAC addresses, learns ports, forwards within a LAN, cheap per port.',
          'Router: layer 3, IP addresses, routing tables, connects networks, applies NAT and policy.',
          'Modern kit blurs lines (“layer 3 switch”), but the mental model holds.',
          'The one-line answer: a switch looks at names; a router looks at addresses.',
        ],
      },
      {
        kind: 'story',
        title: 'The loop that ate the LAN',
        body: 'A well-meaning intern plugged both ends of a cable into the same switch “for redundancy”. Broadcast frames circled forever, multiplying — the whole office LAN collapsed in seconds. Spanning Tree Protocol exists precisely to stop this. Layer 2 has no TTL; loops there are instant disasters. The switch looks at names — but only works in a loop-free world.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate the switch/router sections of Cloudflare’s Learning Center (10), draw the one-packet path with headers shown at each hop (10), the switch-vs-router table from memory (5), aloud trace ×2 (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what is a switch / what is a router: cloudflare.com/learning',
          'Cisco Networking Academy (free courses, incl. Packet Tracer): skillsforall.com',
          'Metcalfe & Boggs’ original 1976 Ethernet paper — see the Library this week',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A switch forwards frames based on…',
        options: [
          'MAC addresses — learned per port in its MAC table',
          'IP addresses from the routing table',
          'Port numbers like 443',
          'DNS names',
        ],
        answer: 0,
        explanation: 'Layer 2 — the name-tags of the local network.',
        concept: 'Switching & MAC tables',
      },
      {
        kind: 'truefalse',
        question: 'Routers connect different networks and decide the next hop by IP.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Switches organise a world; routers connect worlds.',
        concept: 'Routing & next hops',
      },
      {
        kind: 'scenario',
        question: 'Plugging both ends of a cable into the same switch causes…',
        options: [
          'A broadcast loop — frames multiply with no TTL to stop them, collapsing the LAN',
          'A faster connection (link aggregation)',
          'Nothing — the switch ignores it',
          'A DHCP failure',
        ],
        answer: 0,
        explanation: 'The loop that ate the LAN — why Spanning Tree exists.',
        concept: 'Switching & MAC tables',
      },
    ],
    share: {
      hook: 'One machine delivers by name-tag. The other by address.',
      question: 'Switch vs router — what is your one-liner?',
      posts: {
        reflective:
          'Day 10 of Uneek Academy’s IT & Network Infrastructure: switching and routing. Switch = MAC table, frames, local. Router = routing table, packets, between networks. Traced one packet from phone to YouTube and back — encapsulation at every hop. The loop-that-ate-the-LAN story: layer 2 has no TTL. A switch looks at names; a router looks at addresses.',
        direct:
          'Day 10 of Uneek Academy’s IT course: how a LAN moves a frame. Switches learn MACs per port; routers choose next hops by IP; every hop re-wraps the packet. Know the one-liner (“names vs addresses”) and the one-packet trace — two interview staples in one reading day.',
        story:
          'An intern plugged both ends of a cable into the same switch “for redundancy”. Day 10 of Uneek Academy’s IT infrastructure course. The office LAN collapsed in seconds — layer 2 has no TTL, and loops multiply. Spanning Tree Protocol is one of those inventions you only appreciate after the story.',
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
    title: 'Practice: Subnetting by Hand',
    duration: '30 min',
    summary:
      'The drills that make subnetting boring — five full problems solved on paper, step by step, no calculators.',
    concepts: ['The five-step method', 'Block sizes', 'Speed through pattern'],
    exercise:
      'Five problems on paper, each solved with the same five steps: (1) what is the CIDR? (2) how many host bits? (3) block size of the last varying octet? (4) what are the subnet boundaries? (5) network / first host / last host / broadcast for the given address. Problems: 192.168.1.0/26 (fourth subnet?), 10.0.0.0/12 (how many /16s?), 172.16.5.0/27 (boundaries around .40), 192.168.10.64/28 (its range), 203.0.113.0/30 (how many usable?).',
    tryOn:
      'The block-size eye: for any /2x, the block size in the last octet is 2^(8−2x mod 8) — but faster: memorise 128/64/32/16/8/4/2. Drill until “/27” reads as “32-blocks” without thinking.',
    cards: [
      {
        kind: 'hook',
        body: 'Interviews time subnetting. The method does not change with the pressure — today we make the method automatic.',
      },
      {
        kind: 'list',
        title: 'The five-step method (use it every time)',
        items: [
          '1. Read the CIDR. 2. Count host bits (32 − CIDR). 3. Block size = 2^(host bits in last octet). 4. Boundaries = 0, block, 2×block… 5. For the target: network / first / last / broadcast.',
          'Example 192.168.1.40/27: block 32 → boundaries 0/32/64/96… .40 falls in 32–63 → network .32, first .33, last .62, broadcast .63.',
          'Check with the ladder from d8: /27 = 30 usable — and 33→62 is exactly 30.',
        ],
      },
      {
        kind: 'text',
        title: 'Block sizes (the pattern eye)',
        body: '/25=128 · /26=64 · /27=32 · /28=16 · /29=8 · /30=4 · /31=2 · /32=1 (one host — loopback-style). These eight numbers ARE subnetting. When the pattern eye is awake, every problem is a lookup, not a calculation.',
      },
      {
        kind: 'definition',
        title: 'Speed through pattern',
        body: 'Fast subnetting is not clever maths — it is recognising the same eight block sizes in different clothes. Two seconds per boundary is the target. When you see /27 and your mouth wants to say “32”, the skill is installed.',
      },
      {
        kind: 'story',
        title: 'The exam question everyone misses',
        body: '“How many usable hosts in a /30?” — the room calculates 2^2 − 2 = 2 and doubts itself, because the answer feels too small. It is two: a router-to-router link needs exactly two addresses. The doubt, not the arithmetic, is what costs the marks. Pattern confidence beats second-guessing.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Timer: five problems × the five-step method (20), misses redrilled (5), the block-size ladder from memory ×3 (5). Tomorrow you DESIGN with the same numbers.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'SubnetIPv4.com — unlimited free practice problems: subnetipv4.com',
          'Practical Networking’s subnetting method (video series): search YouTube “Practical Networking subnetting”',
          'Your d8 ladder sheet — keep it visible while drilling; graduate to closed-book',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'For 192.168.1.40/27, the network and broadcast are…',
        options: ['.32 and .63', '.40 and .63', '.32 and .62', '.0 and .255'],
        answer: 0,
        explanation: 'Block 32 → boundaries 32–63; .40 lives inside.',
        concept: 'The five-step method',
      },
      {
        kind: 'truefalse',
        question: 'A /30 subnet provides 2 usable host addresses — perfect for a router-to-router link.',
        options: ['True', 'False'],
        answer: 0,
        explanation: '2^2 − 2 = 2 — small on purpose.',
        concept: 'Block sizes',
      },
      {
        kind: 'scenario',
        question: 'During a timed interview subnetting question, the best move is…',
        options: [
          'Follow the same five steps at interview pace — method beats improvisation under pressure',
          'Estimate the answer to save time',
          'Ask to use a calculator',
          'Skip networking questions',
        ],
        answer: 0,
        explanation: 'The method does not change with the pressure.',
        concept: 'Speed through pattern',
      },
    ],
    share: {
      hook: 'The method does not change with the pressure.',
      question: 'How many of the five problems got the five steps right first time?',
      posts: {
        reflective:
          'Day 11 of Uneek Academy’s IT & Network Infrastructure: subnetting by hand — five problems, one five-step method. 192.168.1.40/27 → network .32, broadcast .63. The block-size eye: /27 reads as “32-blocks” now. And the /30 lesson — the answer felt too small but it was exactly two. Pattern confidence beats second-guessing.',
        direct:
          'Day 11 of Uneek Academy’s IT course: five subnetting problems on paper, no calculators. Five steps every time: CIDR → host bits → block size → boundaries → network/first/last/broadcast. Target: two seconds per boundary. When /27 says “32” to your mouth, the skill is installed.',
        story:
          '“How many usable hosts in a /30?” The room calculated 2 and then doubted itself. Day 11 of Uneek Academy’s IT infrastructure course. The arithmetic was fine — the doubt cost the marks. Today’s drill was five problems and one lesson: method under pressure, confidence in small answers.',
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
    title: 'Practice: Design a Small Office Network',
    duration: '30 min',
    summary:
      'Subnetting with a purpose: plan a real 25-person office — VLANs, addressing, DHCP scopes, and the diagram that goes in your portfolio.',
    concepts: ['Design for purpose', 'DHCP scopes', 'The diagram as deliverable'],
    exercise:
      'The brief: 25 staff, 10 guests on Wi-Fi, 4 CCTV cameras, 1 server, 2 printers. Deliver on paper: (1) how many subnets and why; (2) an addressing plan (e.g. 192.168.10.0/24 → /26s for staff, /27 guests, /28 CCTV, /30 router link); (3) DHCP scope per subnet with a static-reservation list; (4) the labelled diagram. Defend two choices out loud as if in interview.',
    tryOn:
      'The interviewer’s follow-up is always “why?”. For every line of your plan, say the why aloud — why guests are separate, why CCTV gets its own subnet, why the server is static. The why is the design.',
    cards: [
      {
        kind: 'hook',
        body: 'Real network design is one question asked for every line of the plan: “why?”. Today you answer it — for a real office, on paper.',
      },
      {
        kind: 'list',
        title: 'The brief (design against this)',
        items: [
          '25 staff (laptops, phones) · 10 guest devices daily · 4 IP cameras · 1 file server · 2 network printers.',
          'Separate trust zones: staff / guest / CCTV / server infrastructure.',
          'Addressing from 192.168.10.0/24 — sized subnets, no waste.',
          'DHCP scopes with reservations for printers and cameras (why?).',
          'One labelled diagram — the deliverable that goes in your portfolio.',
        ],
      },
      {
        kind: 'definition',
        title: 'Design for purpose',
        body: 'Subnet sizes follow PURPOSE, not habit: staff need addresses for growth (a /26 = 62 for 25+ devices is sensible), guests need only isolation and internet (a /27, firewalled off), cameras need static-ish addresses and no internet (a /28). The design says what the business cares about — security, scale, and which traffic may touch which.',
      },
      {
        kind: 'definition',
        title: 'DHCP scopes',
        body: 'Each subnet runs a DHCP scope: range, gateway, DNS, lease time. Devices that must be findable — printers, cameras, servers — get RESERVATIONS (fixed addresses by MAC) or statics. Why? Because “the printer moved again” is a real ticket, and design kills it.',
      },
      {
        kind: 'story',
        title: 'The portfolio diagram',
        body: 'One career-changer’s interview turned when they slid across a hand-drawn office network diagram from a practice week like this one. “I designed this — why guests are on their own subnet, why the camera VLAN has no internet route.” The interviewer stopped asking theory and started discussing the design. The practice week WAS the interview.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full design brief (20): subnets + plan + scopes + diagram. Two “why” defences out loud (7), one self-review against “would this survive the lunch rush and the intern?” (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'draw.io (app.diagrams.net) — redraw this diagram digitally for the portfolio',
          'Cisco Networking Academy — Packet Tracer to simulate the design free: skillsforall.com',
          'Home network design guides: cloudflare.com/learning — search “network architecture”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Why should guest Wi-Fi be its own subnet/VLAN?',
        options: [
          'Isolation — guests reach the internet but not printers, servers, or CCTV',
          'Guests need faster speeds',
          'To save IP addresses',
          'Because routers require it',
        ],
        answer: 0,
        explanation: 'The design says what the business cares about.',
        concept: 'Design for purpose',
      },
      {
        kind: 'truefalse',
        question: 'Network printers should have DHCP reservations so their addresses never move.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Design kills the “printer moved again” ticket.',
        concept: 'DHCP scopes',
      },
      {
        kind: 'scenario',
        question: 'An interviewer points at your diagram and asks “why /26 for staff?”. The strong answer…',
        options: [
          'Links the block size to the headcount and growth — 62 usable covers 25 devices today and expansion',
          'Says /26 is the standard size',
          'Admits you copied a template',
          'Changes the subject to security',
        ],
        answer: 0,
        explanation: 'Every line gets a why — the why is the design.',
        concept: 'The diagram as deliverable',
      },
    ],
    share: {
      hook: 'Real network design is one question, asked for every line: “why?”',
      question: 'What was the hardest “why” to defend in your design?',
      posts: {
        reflective:
          'Day 12 of Uneek Academy’s IT & Network Infrastructure: designed a 25-person office network — four subnets (staff /26, guests /27, CCTV /28, router link /30), DHCP scopes with reservations, and a labelled diagram. Defended two choices out loud: why guests are isolated, why cameras have no internet route. The why is the design. Portfolio diagram #2 secured.',
        direct:
          'Day 12 of Uneek Academy’s IT course: design day. 25 staff, guests, CCTV, a server, printers → four purpose-sized subnets, DHCP with reservations, one diagram. Every line answered “why”. This is the interview exercise — and the deliverable is portfolio-ready.',
        story:
          'A career-changer slid a hand-drawn office network diagram across the interview table. “Why are guests on their own subnet?” — and the theory interview became a design conversation. Day 12 of Uneek Academy’s IT infrastructure course. Practice weeks like today ARE the interview.',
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
    title: 'Game Day: Subnet Sprint & Cable Olympics',
    duration: '30 min',
    summary:
      'The week’s skills at game speed: timed subnetting, cable and port identification, and the design pop-quiz.',
    concepts: ['Timed recall', 'Physical vocabulary', 'Design under pressure'],
    exercise:
      'Three events: (1) SUBNET SPRINT — twenty flashcards (CIDR→block size, address→subnet), two seconds each, scored; (2) CABLE OLYMPICS — identify straight-through vs crossover vs fibre patch from pictures drawn on paper, and name the connector (RJ45!); (3) DESIGN POP-QUIZ — “you have 30 devices and 4 cameras — subnet plan, go!” in 90 seconds, verbally.',
    tryOn:
      'Keep a stopwatch visible. The pressure of the clock is the training: interview subnetting is measured in seconds, and your nerves will borrow confidence from every sprint you have already run.',
    cards: [
      {
        kind: 'hook',
        body: 'Sprint day: the layer map, the addresses, the design — all of it at two seconds per answer. Pressure makes reflexes.',
      },
      {
        kind: 'list',
        title: 'Sprint card set (write on paper)',
        items: [
          '/25 → block? (128) · /26 → (64) · /27 → (32) · /28 → (16) · /29 → (8) · /30 → (4).',
          '192.168.1.77/26 → subnet? (.64, range .64–.127).',
          '172.16.0.0/12 → how many /16s? (16).',
          '10.5.33.200/27 → broadcast? (block 32 → .192–.223 → broadcast .223).',
          'Usable in /29? (6). Usable in /30? (2).',
        ],
      },
      {
        kind: 'text',
        title: 'The physical vocabulary',
        body: 'RJ45 — the everyday copper connector. CAT5e/6/6a — cable grades (1–10 Gbps). Straight-through — device to switch (modern gear auto-senses, but the vocabulary persists). Fibre patch — light instead of electricity, for distance and speed. SFP — the pluggable transceiver. Knowing these words is half of sounding like you have been in a server room.',
      },
      {
        kind: 'story',
        title: 'The two-second candidates',
        body: 'A hiring manager ran exactly this sprint in interviews: six CIDR flashcards on the whiteboard. The candidates who answered in two seconds — from drills exactly like today’s — moved on. The ones who reached for a method each time ran out of clock. The job of the sprint is to make you the two-second candidate.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three events, two full rounds. Record best sprint time; redrill any card that took over five seconds. The score sheet is your week-2 self-assessment.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'SubnetIPv4.com for extra sprint cards: subnetipv4.com',
          'Cable & connector visual guides: search “Ethernet cable types explained” on YouTube',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A /29 subnet has how many usable hosts?',
        options: ['6', '8', '14', '2'],
        answer: 0,
        explanation: '2^3 − 2 = 6 — sprint card material.',
        concept: 'Timed recall',
      },
      {
        kind: 'truefalse',
        question: 'RJ45 is the common connector for twisted-pair Ethernet cables.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Physical vocabulary — half of sounding like a server room regular.',
        concept: 'Physical vocabulary',
      },
      {
        kind: 'scenario',
        question: 'The interview sprint shows a /26 and asks for the block size. Two-second answer: …',
        options: ['64', '32', '128', 'It depends on the address'],
        answer: 0,
        explanation: 'The block-size eye, under the clock.',
        concept: 'Timed recall',
      },
    ],
    share: {
      hook: 'The job of the sprint is to make you the two-second candidate.',
      question: 'What was your best subnet sprint time?',
      posts: {
        reflective:
          'Game day, week 2 of Uneek Academy’s IT & Network Infrastructure: Subnet Sprint (twenty cards, two seconds each), Cable Olympics (RJ45, CAT6, straight-through vs fibre), and 90-second design pop-quits. My wobbles: /29 blocks and 172.16/12 counting. Pressure makes reflexes — and the two-second candidates are built in weeks like this.',
        direct:
          'Day 13 of Uneek Academy’s IT course: Subnet Sprint + Cable Olympics. Timed CIDR flashcards, connector vocabulary, 90-second design challenges. Incidents and interviews are measured in seconds — so practice with a stopwatch.',
        story:
          'A hiring manager put six CIDR flashcards on the whiteboard and a stopwatch beside them. Day 13 of Uneek Academy’s IT infrastructure course. Today I ran the same sprint at home: twenty cards, two seconds each. The job of the sprint is to make you the two-second candidate.',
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
    title: 'Week 2 Recap: The Local Network',
    duration: '30 min',
    summary:
      'Subnetting, Wi-Fi physics, switches and routers, and two designed diagrams — the LAN is no longer a black box.',
    concepts: ['Week 2 synthesis'],
    tryOn:
      'Explain to someone why their Wi-Fi slows down when the family is home (capacity) and why one bedroom is slow (coverage) — in two minutes. Then add your office design diagram to the portfolio folder.',
    reviewTopics: [
      'Subnet masks, CIDR & the /24 ladder',
      'Wi-Fi: bands, channels, contention',
      'Switching (MAC) vs routing (IP)',
      'Subnetting by hand & office design',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Two weeks ago a LAN was a shape on a map. Now it is subnets and channels and MAC tables — designed, drawn, and defended.',
      },
      {
        kind: 'list',
        title: 'This week’s four concepts',
        items: [
          'Subnetting — masks as lines, the ladder, five steps (d8, d11)',
          'Wi-Fi — shared air: coverage vs capacity (d9)',
          'Switches & routers — names vs addresses (d10)',
          'Design — purpose-sized subnets and the portfolio diagram (d12)',
        ],
      },
      {
        kind: 'text',
        title: 'Local networks in one sentence',
        body: 'Rooms with numbered doors, one shared air, name-tags on every frame — and a design that says what the business cares about.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The two-minute Wi-Fi explanation, portfolio filing, and your one confusing thing (next week: the services that make names and mail work).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'SubnetIPv4.com — keep a five-minute weekly drill alive all course',
          'Your d12 diagram — digitise it in draw.io before the career week',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Local networks, in one sentence, are…',
        options: [
          'Numbered rooms, shared air, name-tagged frames, and purposeful design',
          'Switches, routers, and access points connected together',
          'Devices that share one internet connection',
          'A wire with addresses on it',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 2 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Wi-Fi slowness with the family home is usually a capacity problem, not a speed problem.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Coverage vs capacity — the diagnosis split.',
        concept: 'Week 2 synthesis',
      },
      {
        kind: 'scenario',
        question: 'Someone asks the difference between a switch and a router. Best answer: …',
        options: [
          'A switch delivers frames locally by MAC address; a router moves packets between networks by IP',
          'A router is faster than a switch',
          'Switches are for offices, routers for homes',
          'They are the same device',
        ],
        answer: 0,
        explanation: 'The one-liner, in full sentences.',
        concept: 'Week 2 synthesis',
      },
    ],
    share: {
      hook: 'Two weeks ago a LAN was a shape. Now it is a designed system.',
      question: 'What is your one confusing thing going into week 3?',
      posts: {
        reflective:
          'Week 2 recap (Uneek Academy’s IT & Network Infrastructure): subnetting by hand, Wi-Fi physics, switches vs routers, and a designed office network. Explained coverage vs capacity to my cousin — the /24 ladder is now reflex. Portfolio: home map + office design. The LAN is no longer a black box.',
        direct:
          'Week 2 done (IT & Network Infrastructure, Uneek Academy): the local network. Masks and ladders, shared air and contention, MAC vs IP, and design with a why for every line. Week 3: DNS, DHCP, NAT and the web — the services layer.',
        story:
          'Two weeks in: I designed a 25-person office network and defended every choice out loud. Week 2 of Uneek Academy’s IT infrastructure course. Subnetting stopped being maths and became interior design. The LAN is no longer a black box.',
      },
    },
  },
];
