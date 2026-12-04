import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 4 (fully seeded).
 * Building networks: switching, VLANs, routing, WAN.
 */
export const itInfraWeek4: Lesson[] = [
  {
    id: 'it-d22',
    month: 2,
    week: 4,
    day: 22,
    dayIndex: 22,
    type: 'video',
    video: {
      youtubeId: 'l11LY0dxPqA',
      title: 'ARP — How switches build their CAM / MAC address table',
      by: 'Networking fundamentals',
      note: 'The learning loop that makes every switch work — how machines discover each other’s hardware names.',
    },
    title: 'How Switches Work',
    duration: '30 min',
    summary:
      'By the end you can explain how a switch learns which device is on which port — and why that makes local traffic fast and private.',
    concepts: ['The MAC table', 'Learning & forwarding', 'Broadcast & the loop danger'],
    reflection:
      'Why does a switch send a frame to only one port instead of all of them? One line — the answer is the switch’s whole value.',
    tryOn:
      'The switch story aloud: a frame arrives → switch reads the SOURCE mac and learns the port → checks the DESTINATION mac in its table → forwards out one port (or floods if unknown). Tell it twice — once slowly, once at speed.',
    cards: [
      {
        kind: 'hook',
        body: 'The switch is the quietest hero of every network: it learns who lives where, and delivers privately, one door at a time.',
      },
      {
        kind: 'text',
        title: 'The MAC table (who lives where)',
        body: 'A switch keeps a MAC ADDRESS TABLE: hardware name → port. It learns by watching — every frame’s SOURCE mac is recorded with the port it arrived on. Delivering? It looks up the DESTINATION mac: found → one port only; unknown → flood all ports and let the target reply (which teaches the switch). This is why wired traffic is private: your frames do not wander the building.',
      },
      {
        kind: 'definition',
        title: 'Learning & forwarding',
        body: 'The switch’s life is three verbs: LEARN (source mac → port), FORWARD (destination found → one port), FLOOD (destination unknown → all ports). Compare a hub — the ancient cousin that simply shouts everything to everyone (you will still meet the word; know it is obsolete). The learning loop runs in milliseconds and needs no configuration. Plug and learn.',
      },
      {
        kind: 'definition',
        title: 'Broadcast & the loop danger',
        body: 'Flooded frames are BROADCASTs — everyone hears them. Fine in small doses; fatal in loops. Plug both ends of a cable into the same switch and broadcasts multiply forever — layer 2 has no stop-watch (TTL) — collapsing the LAN in seconds. Spanning Tree Protocol exists to prevent this. The rule: one cable, two DIFFERENT devices, never both ends in the same switch “for luck”.',
      },
      {
        kind: 'story',
        title: 'The loop that ate the LAN',
        body: 'A well-meaning intern plugged both ends of a cable into the same switch “for redundancy”. The office LAN collapsed in seconds — every frame duplicated, circling forever. The senior pulled one cable and the world returned. “Redundancy has a protocol,” they said. “Its name is Spanning Tree.” The intern never forgot it — neither will you.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the MAC-table guide (7), the switch story aloud ×2 (6), learn/forward/flood flashcards written (6), loop-danger explained to a mirror (5), reflection + home map revisited — which ports does your router-switch use? (6).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “Switch Interfaces | Day 9”: youtube.com — search “Jeremy’s IT Lab switch interfaces day 9”',
          'Spanning Tree (optional depth): youtube.com — search “Jeremy’s IT Lab spanning tree day 20”',
          'Professor Messer — network devices section (Network+ N10-009 1.6): professormesser.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A switch learns who lives where by recording…',
        options: [
          'Each frame’s SOURCE mac address with its arrival port',
          'The destination IP from the routing table',
          'The device’s hostname',
          'DHCP leases',
        ],
        answer: 0,
        explanation: 'Watch the source, deliver to the destination — the learning loop.',
        concept: 'The MAC table',
      },
      {
        kind: 'truefalse',
        question: 'If a switch does not know the destination mac, it floods the frame out of all ports.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Flood until learned — the third verb of switch life.',
        concept: 'Learning & forwarding',
      },
      {
        kind: 'scenario',
        question: 'Both ends of one cable are plugged into the same switch. The result: …',
        options: [
          'A broadcast loop — frames multiply with no TTL to stop them, collapsing the LAN',
          'A faster aggregated link',
          'Nothing happens',
          'DHCP fails only',
        ],
        answer: 0,
        explanation: 'The loop that ate the LAN — redundancy has a protocol.',
        concept: 'Broadcast & the loop danger',
      },
    ],
    share: {
      hook: 'The quietest hero: it learns who lives where and delivers one door at a time.',
      question: 'Can you tell the learn/forward/flood story at speed yet?',
      posts: {
        reflective:
          'Day 22 of Uneek Academy’s Zero to IT-Ready: how switches work — the MAC table learned from source addresses, forward-or-flood delivery, and the loop danger (layer 2 has no stop-watch). The intern-and-the-cable story is permanent now. Wired traffic is private because the switch delivers one door at a time. The drill I ran: The switch story aloud: a frame arrives → switch reads the SOURCE mac and learns the. Names matter: The MAC table, Learning & forwarding, Broadcast & the loop danger are working words now, not just definitions. Can you tell the learn/forward/flood story at speed yet?',
        direct:
          'Day 22 of Uneek Academy’s IT course: switching. Learn (source mac → port), forward (known destination), flood (unknown). Private local delivery in milliseconds, zero config. And never plug both ends of a cable into the same switch — Spanning Tree exists because someone did. The outcome is concrete — explain how a switch learns which device is on which port — and why that makes local traffic fast and private. If you remember one line: The quietest hero: it learns who lives where and delivers one door at a time. Can you tell the learn/forward/flood story at speed yet?',
        story:
          'An intern plugged both ends of a cable into the same switch “for redundancy”. Day 22 of Uneek Academy’s Zero to IT-Ready course. The LAN collapsed in seconds — layer 2 has no stop-watch. “Redundancy has a protocol,” said the senior. Its name is Spanning Tree. The outcome is concrete — explain how a switch learns which device is on which port — and why that makes local traffic fast and private. Today’s working words: The MAC table, Learning & forwarding, Broadcast & the loop danger — used, not just defined. Can you tell the learn/forward/flood story at speed yet?',
      },
    },
  },
  {
    id: 'it-d23',
    month: 2,
    week: 4,
    day: 23,
    dayIndex: 23,
    type: 'reading',
    title: 'VLANs & Trunking: One Switch, Many Rooms',
    duration: '30 min',
    summary:
      'By the end you can explain what a VLAN is — one physical switch behaving as several separated networks — and what a trunk does.',
    concepts: ['VLANs', 'Trunking & tagging', 'VLAN design'],
    reflection:
      'Which three VLANs would you give a small office — and what would each hold? One line each.',
    tryOn:
      'The three-room plan for YOUR world: label home devices into VLANs (Family, Guest, IoT) on paper — which devices go where, and why the guest room cannot reach the family room. This is d12’s lab, abstracted.',
    cards: [
      {
        kind: 'hook',
        body: 'One switch can be many rooms. VLANs are walls made of software — the single most useful idea in office networking.',
      },
      {
        kind: 'text',
        title: 'VLANs (virtual LANs)',
        body: 'A VLAN splits ONE physical switch into several separated virtual switches: VLAN 10 = staff, VLAN 20 = guests, VLAN 30 = cameras. Devices in different VLANs cannot talk directly — traffic between them must pass through a ROUTER (this crossing is called INTER-VLAN routing). The walls are software, but they are real: broadcasts stop at the VLAN edge, and one noisy device stays in its room.',
      },
      {
        kind: 'definition',
        title: 'Trunking & tagging (802.1Q)',
        body: 'A TRUNK is a cable that carries MANY VLANs between switches, with each frame TAGGED (802.1Q — a small label naming its VLAN). Access ports (to devices) carry one VLAN; trunk ports (switch-to-switch) carry many, tagged. The post-office version: separate mail streams, labelled, sharing one big road.',
      },
      {
        kind: 'definition',
        title: 'VLAN design (rooms with purposes)',
        body: 'VLANs follow PURPOSE: staff / guest / voice / cameras / servers. Design questions: who may talk to whom (via the router’s rules — week 6), how big each room is (week 3’s blocks), and what happens when a device MOVES (port VLAN assignment changes). The interview answer: VLANs give security, contain broadcasts, and make policy possible.',
      },
      {
        kind: 'list',
        title: 'The VLAN vocabulary',
        items: [
          'VLAN — a separated broadcast domain on shared hardware.',
          'Access port — one VLAN, for devices.',
          'Trunk — many VLANs, tagged with 802.1Q, switch-to-switch.',
          'Inter-VLAN routing — the router crossing between rooms.',
          'Native VLAN — the untagged default (know it exists; misconfigurations live here).',
        ],
      },
      {
        kind: 'story',
        title: 'The guest who visited the till',
        body: 'A café ran guest Wi-Fi and the card till on one flat network “to save time”. A security audit found the till reachable from the guest VLAN — a single misconfiguration from a card breach. The fix: two VLANs, one router rule, an afternoon. The wall was invisible; its absence was almost very visible.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the three-room plan drawn (8), access-vs-trunk one-liners (5), the guest-and-the-till story retold as a diagnosis (5), reflection (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “VLANs Part 1 | Day 16” and the Day 18 lab: youtube.com — search “Jeremy’s IT Lab VLANs”',
          'PowerCert — “What is a VLAN?”: youtube.com — search “PowerCert VLAN”',
          'The 802.1Q standard summary: search “802.1Q VLAN tagging explained”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A VLAN is best described as…',
        options: [
          'One physical switch behaving as several separated virtual networks',
          'A faster type of cable',
          'A wireless standard',
          'A backup of the configuration',
        ],
        answer: 0,
        explanation: 'Walls made of software — real walls.',
        concept: 'VLANs',
      },
      {
        kind: 'truefalse',
        question: 'A trunk port carries many VLANs between switches, with frames tagged (802.1Q).',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Access = one room’s door; trunk = the labelled highway.',
        concept: 'Trunking & tagging',
      },
      {
        kind: 'scenario',
        question: 'Guest Wi-Fi and the card till share one flat network. The correct fix: …',
        options: [
          'Separate VLANs with a router rule between them — the guest room cannot reach the till',
          'A faster internet plan',
          'Hide the till’s IP address',
          'Turn the till off at night',
        ],
        answer: 0,
        explanation: 'The guest who visited the till — walls prevent near-breaches.',
        concept: 'VLAN design',
      },
    ],
    share: {
      hook: 'One switch can be many rooms. The walls are software — but they are real.',
      question: 'What are your three rooms — and what goes in each?',
      posts: {
        reflective:
          'Day 23 of Uneek Academy’s Zero to IT-Ready: VLANs — one switch, many rooms. Access ports vs trunks (802.1Q tags), inter-VLAN routing through the router, and design by purpose. Drew my three rooms: Family, Guest, IoT. The guest-and-the-till story: the wall was invisible; its absence was almost very visible. Today’s promise, kept: explain what a VLAN is — one physical switch behaving as several separated networks — and what a trunk does. Today’s hands-on: The three-room plan for YOUR world: label home devices into VLANs on paper. What are your three rooms — and what goes in each?',
        direct:
          'Day 23 of Uneek Academy’s IT course: VLANs and trunking. Software walls on shared hardware — staff, guests, cameras in separate rooms; tagged trunks between switches; the router as the only door between rooms. VLANs = security, containment, policy. What I can now do after today: explain what a VLAN is — one physical switch behaving as several separated networks — and what a trunk does. Today’s working words: VLANs, Trunking & tagging, VLAN design — used, not just defined. The short version: One switch can be many rooms. What are your three rooms — and what goes in each?',
        story:
          'A café ran guest Wi-Fi and the card till on one flat network. Day 23 of Uneek Academy’s Zero to IT-Ready course. An audit found the till reachable from the guest VLAN. Two VLANs and one router rule later, the invisible wall existed. Almost-breaches teach best. The outcome is concrete — explain what a VLAN is — one physical switch behaving as several separated networks — and what a trunk does. The drill I ran: The three-room plan for YOUR world: label home devices into VLANs on paper. What are your three rooms — and what goes in each?',
      },
    },
  },
  {
    id: 'it-d24',
    month: 2,
    week: 4,
    day: 24,
    dayIndex: 24,
    type: 'video',
    video: {
      youtubeId: 'AzXys5kxpAM',
      title: 'Everything Routers Do — routing tables, static & dynamic routes',
      by: 'Practical Networking',
      note: 'Routers and routing tables taught properly — how packets find their way between networks.',
    },
    title: 'Routing, Static Routes, WAN & VPN',
    duration: '30 min',
    summary:
      'By the end you can read a simple routing table entry and say how two offices connect — and what a VPN does about the distance.',
    concepts: ['Routing tables', 'Static & default routes', 'WAN & VPN overview'],
    reflection:
      'In one line each: what does a switch look at, and what does a router look at? The pair that answers “switch vs router” forever.',
    tryOn:
      'Route-reading drill: from the table “192.168.2.0/24 via 10.0.0.2 · 0.0.0.0/0 via 10.0.0.1”, say aloud where a packet to 192.168.2.5 goes, and where one to 8.8.8.8 goes. The default route (0.0.0.0/0) is “the door out when nothing else matches”.',
    cards: [
      {
        kind: 'hook',
        body: 'Routers are the post offices between towns: they do not care what is in the letter — only which town it is for, and which road leads there.',
      },
      {
        kind: 'text',
        title: 'Routing tables (the sat-nav of the network)',
        body: 'Every router keeps a ROUTING TABLE: “network X is reachable via next hop Y”. Entries come three ways: DIRECTLY CONNECTED (plugged in), STATIC (written by hand), DYNAMIC (learned from routing protocols — RIP, OSPF, EIGRP). The packet’s destination IP is matched against the table; the LONGEST matching prefix wins. Reading one line of a routing table is a job-interview staple.',
      },
      {
        kind: 'definition',
        title: 'Static & default routes',
        body: 'A STATIC ROUTE is a hand-written instruction: “to reach 192.168.2.0/24, send packets to 10.0.0.2”. A DEFAULT ROUTE (0.0.0.0/0) is the catch-all: “everything I do not recognise goes to the ISP”. Small networks run beautifully on static + default — the first thing you will configure between the lab’s two offices.',
      },
      {
        kind: 'definition',
        title: 'WAN & VPN overview',
        body: 'A WAN connects networks across distance — the internet being the largest. Between offices, companies rent links or run a VPN: an ENCRYPTED TUNNEL through the public internet (IPsec/WireGuard) so the two offices behave as one private network. One line for the interview: a VPN is a private road through public land.',
      },
      {
        kind: 'list',
        title: 'The router one-liners',
        items: [
          'Switch looks at MAC (names); router looks at IP (addresses).',
          'Routing table: network → next hop; longest match wins.',
          'Static = hand-written; dynamic = learned; default = door out.',
          'VPN: encrypted tunnel — a private road through public land.',
          'The pair: switches organise a world; routers connect worlds.',
        ],
      },
      {
        kind: 'story',
        title: 'The missing road',
        body: 'Two branch offices were linked, and everything worked — except one application, which timed out in one direction only. The cause: a static route existed for the outbound path, but the far router had no route back. Packets arrived; replies had no road home. The fix: one line of static route. Networking is a two-way conversation — plan both directions.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the routers guide (8), route-reading drill ×4 tables (8), switch-vs-router one-liners ×3 (5), the missing-road story as a diagnosis (5), reflection (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Practical Networking — how routers choose paths: youtube.com watch?v=PDcwijVC4XE',
          'VPN explained: youtube.com watch?v=p0zLFg-MYoM',
          'Jeremy’s IT Lab — “Routing Fundamentals | Day 11” and “Static Routing | Day 11 part 2”: youtube.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A routing table entry says “192.168.2.0/24 via 10.0.0.2”. A packet to 192.168.2.5 goes…',
        options: [
          'To next hop 10.0.0.2 — the road the table names',
          'To the default gateway only',
          'Back to the sender',
          'It is dropped',
        ],
        answer: 0,
        explanation: 'Network → next hop. Reading one line is an interview staple.',
        concept: 'Routing tables',
      },
      {
        kind: 'truefalse',
        question: 'A default route (0.0.0.0/0) sends everything that matches no other entry toward the ISP.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The catch-all door out.',
        concept: 'Static & default routes',
      },
      {
        kind: 'scenario',
        question: 'Two offices connect over the public internet but must behave as one private network. The tool: …',
        options: [
          'A VPN — an encrypted tunnel through public land',
          'A bigger switch',
          'Static IPs on every device',
          'A new modem',
        ],
        answer: 0,
        explanation: 'The private road — remote work’s foundation.',
        concept: 'WAN & VPN overview',
      },
    ],
    share: {
      hook: 'Routers are post offices between towns — they only care which road leads where.',
      question: 'What is your one-liner for switch vs router?',
      posts: {
        reflective:
          'Day 24 of Uneek Academy’s Zero to IT-Ready: routing — tables (network → next hop, longest match), static and default routes, and WAN/VPN as a private road through public land. The route-reading drill made tables readable. The missing-road story: networking is a two-way conversation — plan both directions. The outcome is concrete — read a simple routing table entry and say how two offices connect — and what a VPN does about the distance. The day’s vocabulary, now mine to use: Routing tables, Static & default routes, WAN & VPN overview. What is your one-liner for switch vs router?',
        direct:
          'Day 24 of Uneek Academy’s IT course: routers and routing. Static routes hand-written, dynamic learned, default the door out — and a routing table is just a list of roads. Switches look at names; routers look at addresses. What I can now do after today: read a simple routing table entry and say how two offices connect — and what a VPN does about the distance. The mission today: Route-reading drill: from the table “192.168.2.0/24 via 10.0.0.2 · 0.0.0.0/0 via 10.0.0.1”, say aloud where a packet to 192.168.2.5 goes, and where one to 8.8.8.8 goes. What is your one-liner for switch vs router?',
        story:
          'Two offices linked fine — except one app timed out in one direction only. No route back. Day 24 of Uneek Academy’s Zero to IT-Ready course. One static line fixed it. Networking is a two-way conversation — both directions need roads. The skill added today: read a simple routing table entry and say how two offices connect — and what a VPN does about the distance. Today’s hands-on: Route-reading drill: from the table “192.168.2.0/24 via 10.0.0.2 · 0.0.0.0/0 via 10.0.0.1”, say aloud where a packet to 192.168.2.5 goes, and where one to 8.8.8.8 goes. What is your one-liner for switch vs router?',
      },
    },
  },
  {
    id: 'it-d25',
    month: 2,
    week: 4,
    day: 25,
    dayIndex: 25,
    type: 'interactive',
    title: 'Practice: VLAN Scenarios & Routing-Table Drills',
    duration: '30 min',
    summary:
      'The week’s two big ideas under drill conditions: assign VLANs like an engineer and read routing tables like a sat-nav.',
    concepts: ['VLAN assignment', 'Table reading', 'Design reasoning'],
    exercise:
      'Two drill sets: (1) VLAN SCENARIOS — ten cases (“the till must never be reachable from guest Wi-Fi”, “the boss wants phones and laptops separated but talking”…) — write the VLAN plan + the one-line why; (2) ROUTING-TABLE READING — five tables, five questions each (“where does a packet to X go?”, “what happens to unknown destinations?”, “which route wins?”); plus one PLANNING task: draw the two-office topology for Friday’s lab and write both directions of every static route.',
    tryOn:
      'The “why” rule: every VLAN and every route line gets a spoken reason. Design is not the drawing — it is the reason.',
    cards: [
      {
        kind: 'hook',
        body: 'Design under drill: rooms assigned, roads read, reasons spoken. Tomorrow you build it; today you plan it.',
      },
      {
        kind: 'list',
        title: 'VLAN scenario deck (sample cases)',
        items: [
          'Till + guest Wi-Fi → separate VLANs, one router rule, audit-proof.',
          'Phones + laptops → voice VLAN + data VLAN, both reaching the server room.',
          'Cameras → own VLAN, no internet route needed.',
          'Visitors in the meeting room → guest VLAN, internet only.',
          'Servers → server VLAN, reached through rules, never broadcasts.',
        ],
      },
      {
        kind: 'definition',
        title: 'Table reading (the sat-nav habit)',
        body: 'For every packet question: find the LONGEST matching prefix in the table; that row names the next hop. No match → default route (0.0.0.0/0) → the door out. Drill until the eye runs the lookup in three seconds — that is exactly the interview tempo.',
      },
      {
        kind: 'story',
        title: 'The whiteboard test',
        body: 'A junior network interview consisted of one whiteboard drawing: “two offices, three VLANs each — plan the addressing and the routes”. The candidate who had drilled scenarios exactly like today’s filled the board in ten minutes, narrating reasons as they went. They were not the most experienced applicant. They were the most practised.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full drill session (22): ten VLAN scenarios with reasons, five routing tables, the two-office plan drawn with BOTH directions of each route (that plan is tomorrow’s lab sheet). One-liners recorded (3), reasons spoken (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “Static Routing | Day 11 part 2” (lab follow-along): youtube.com',
          'VLAN design examples: search “small office VLAN design” — draw.io for the final plan',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Two matching routes exist for one destination: /24 and /16. Which wins?',
        options: [
          'The /24 — the longest matching prefix',
          'The /16 — the larger network',
          'They load-balance',
          'The first configured',
        ],
        answer: 0,
        explanation: 'Longest match — the table’s one rule.',
        concept: 'Table reading',
      },
      {
        kind: 'truefalse',
        question: 'Every VLAN and route in a design should have a spoken reason behind it.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Design is not the drawing — it is the reason.',
        concept: 'Design reasoning',
      },
      {
        kind: 'scenario',
        question: 'The scenario “phones and laptops separated but able to reach the server room” calls for…',
        options: [
          'A voice VLAN and a data VLAN, with router rules allowing both to the server VLAN',
          'One flat VLAN for everything',
          'Separate physical switches only',
          'Static IPs on the phones',
        ],
        answer: 0,
        explanation: 'Rooms with doors — the VLAN plan’s whole art.',
        concept: 'VLAN assignment',
      },
    ],
    share: {
      hook: 'Rooms assigned, roads read, reasons spoken.',
      question: 'Which VLAN scenario taught you the most?',
      posts: {
        reflective:
          'Day 25 of Uneek Academy’s Zero to IT-Ready: VLAN scenarios (ten plans, each with a spoken why) and routing-table drills (longest match at three-second speed). The two-office lab plan is drawn with BOTH directions of every static route — lesson learned from the missing-road story. Design is not the drawing; it is the reason. Today’s territory, mapped: The week’s two big ideas under drill conditions: assign VLANs like an engineer and read routing tables like a sat-nav. The drill I ran: The “why” rule: every VLAN and every route line gets a spoken reason. Which VLAN scenario taught you the most?',
        direct:
          'Day 25 of Uneek Academy’s IT course: practice day — VLAN planning and routing-table reading under drill conditions. Tomorrow I build the two-office network in Packet Tracer from today’s sheet. The whiteboard test is now imaginable. Today’s territory, mapped: The week’s two big ideas under drill conditions: assign VLANs like an engineer and read routing tables like a sat-nav. The mission today: The “why” rule: every VLAN and every route line gets a spoken reason. Today’s working words: VLAN assignment, Table reading, Design reasoning — used, not just defined. Which VLAN scenario taught you the most?',
        story:
          'A junior network interview was one whiteboard: two offices, three VLANs each. Day 25 of Uneek Academy’s Zero to IT-Ready course. The candidate who had drilled today’s scenarios filled the board in ten minutes. Not the most experienced — the most practised. Today’s territory, mapped: The week’s two big ideas under drill conditions: assign VLANs like an engineer and read routing tables like a sat-nav. The drill I ran: The “why” rule: every VLAN and every route line gets a spoken reason. If you remember one line: Rooms assigned, roads read, reasons spoken. Which VLAN scenario taught you the most?',
      },
    },
  },
  {
    id: 'it-d26',
    month: 2,
    week: 4,
    day: 26,
    dayIndex: 26,
    type: 'interactive',
    title: 'Practice Lab: Two Branch Offices in Packet Tracer',
    duration: '30 min',
    summary:
      'The build: two offices, department VLANs, a link between them, static routes both ways — and a full connectivity test.',
    concepts: ['Multi-site topology', 'Static routes in practice', 'End-to-end testing'],
    exercise:
      'THE LAB (numbered, self-checked): (1) In Packet Tracer, build office A and office B — each with a switch, two department VLANs (e.g. Sales on VLAN 10, Accounts on VLAN 20), and two PCs; (2) connect the offices through two routers with a link between them; (3) configure static routes in BOTH directions (yesterday’s sheet); (4) assign PCs to VLANs and give addresses per your plan; (5) TEST end to end: ping Sales-A to Sales-B, then Sales-A to Accounts-B (should CROSS the router). WHAT YOU SHOULD SEE: every ping green, including between VLANs through the router. HINT: if one direction fails, the missing route is almost always the RETURN path — check both tables.',
    tryOn:
      'Narrate as you build: “VLAN 10 tag on the trunk, static route out of s0/0/0…”. The narration is the interview rehearsal — and the fix for jargon-shyness.',
    cards: [
      {
        kind: 'hook',
        body: 'Today the lab grows up: two offices, two rooms each, roads between them. This is the topology job ads call “a small company network”.',
      },
      {
        kind: 'text',
        title: 'Why this lab matters',
        body: 'Everything this month converges here: addressing (week 3), switch learning and VLANs (this week), routing (yesterday). Configuring static routes between segmented offices is REAL junior network work — and the resulting diagram is the single most useful artefact in your portfolio so far.',
      },
      {
        kind: 'definition',
        title: 'End-to-end testing (the proof)',
        body: 'A build is not done when it is configured — it is done when it is PROVEN. Test within a VLAN (local switch), between VLANs (router), and between offices (full path). Keep a ping per test in the log. “Verified with pings from A to B and B to A” is the sentence that closes real change tickets.',
      },
      {
        kind: 'story',
        title: 'The diagram at the interview',
        body: 'The career-changer from week 1’s lab story kept building: by week 4 they had exactly this two-office topology, drawn and dated. Their interview packet was three pages: home map, IP plan, two-office design. “Walk me through this,” the manager said — and the interview became a design conversation they had already rehearsed.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the lab (22): topology, VLANs, routes both ways, tests logged. Screenshot the working network (3) and file it as portfolio artefact #4 — the design page (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Jeremy’s IT Lab — “Static Routing | Day 11 part 2” follow-along: youtube.com',
          'Packet Tracer VLAN lab guides: netacad.com — community tutorials',
          'draw.io — redraw the topology cleanly for the portfolio: app.diagrams.net',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Ping works within each office but not between offices. The first suspect: …',
        options: [
          'Static routes — especially the RETURN direction on the far router',
          'The VLAN tags',
          'The PCs’ screensavers',
          'DNS',
        ],
        answer: 0,
        explanation: 'Networking is a two-way conversation — plan both directions.',
        concept: 'Static routes in practice',
      },
      {
        kind: 'truefalse',
        question: 'A build is done when it is configured.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'It is done when it is PROVEN — pings logged end to end.',
        concept: 'End-to-end testing',
      },
      {
        kind: 'scenario',
        question: 'Sales-A must reach Accounts-B (different VLANs, different offices). The packet crosses…',
        options: [
          'Switch → router (inter-VLAN) → WAN link → router → switch — the full path',
          'Only the two switches',
          'The AP',
          'It cannot — different VLANs never talk',
        ],
        answer: 0,
        explanation: 'The full path — today’s whole journey.',
        concept: 'Multi-site topology',
      },
    ],
    share: {
      hook: 'Today the lab grows up — two offices, roads between them.',
      question: 'What broke in your build — and what taught you to look at the return path?',
      posts: {
        reflective:
          'Lab day at Uneek Academy’s Zero to IT-Ready: two branch offices in Packet Tracer — department VLANs, routers linked, static routes BOTH ways, and end-to-end pings logged. My bug: the missing return route (one-way conversations look exactly like “the network is down”). Portfolio artefact #4: the design page. This is what job ads call “a small company network”. What today covered, in one line: The build: two offices, department VLANs, a link between them, static routes both ways — and a full connectivity test. What broke in your build — and what taught you to look at the return path?',
        direct:
          'Built a two-office network today: VLANs, static routes in both directions, full ping verification — in Cisco Packet Tracer, free. Uneek Academy’s Zero to IT-Ready, week 4. The topology is dated, logged, and portfolio-ready. Today’s task, if you are following along: Narrate as you build: “VLAN 10 tag on the trunk, static route out of s0/0/0…”. The day’s vocabulary, now mine to use: Multi-site topology, Static routes in practice, End-to-end testing. The short version: Today the lab grows up — two offices, roads between them. What broke in your build — and what taught you to look at the return path?',
        story:
          'A career-changer’s interview packet: home map, IP plan, two-office design — three pages. “Walk me through this,” the manager said. Day 26 of Uneek Academy’s Zero to IT-Ready course. The interview became a design conversation they had rehearsed. My page exists as of today. Today’s territory, mapped: The build: two offices, department VLANs, a link between them, static routes both ways — and a full connectivity test. My try-on: Narrate as you build: “VLAN 10 tag on the trunk, static route out of s0/0/0…”. What broke in your build — and what taught you to look at the return path?',
      },
    },
  },
  {
    id: 'it-d27',
    month: 2,
    week: 4,
    day: 27,
    dayIndex: 27,
    type: 'interactive',
    title: 'Game Day: Route the Packet & Design Duel',
    duration: '30 min',
    summary:
      'The month’s building skills at game speed: hop-by-hop packet races, VLAN sorting, and a timed design duel.',
    concepts: ['Path reflexes', 'Design under time', 'Vocabulary at speed'],
    exercise:
      'Three games: (1) ROUTE THE PACKET — board-game style: a packet card with a destination IP races across a drawn topology; players call each hop (“switch by MAC… router by IP… NAT at the border”) in order, timed; (2) VLAN SORT — device cards sorted into rooms with one-word reasons; (3) DESIGN DUEL — 90 seconds: sketch a three-room office and say two routes aloud. Score +1 per correct hop, +2 for a clean design.',
    tryOn:
      'Game rule: every hop must be NAMED (layer, device, or verb — “learn”, “forward”, “translate”). Name it or move back a square. The naming IS the training.',
    cards: [
      {
        kind: 'hook',
        body: 'Packet races and design duels: the month’s machinery at game speed — where reflexes are forged and vocabularies stick.',
      },
      {
        kind: 'list',
        title: 'Packet race script (the default journey)',
        items: [
          'Laptop wraps the message (encapsulation) → sends by MAC to the switch.',
          'Switch learns and forwards (one port) → to the router (the gateway).',
          'Router reads the IP, picks the route (longest match) → NAT rewrites the source.',
          'Across the WAN/VPN link → far router → far switch → destination.',
          'Reply retraces it all — the return path, called hop by hop.',
        ],
      },
      {
        kind: 'text',
        title: 'Why race packets',
        body: 'Troubleshooting is mostly knowing where the packet SHOULD be. Racing the path — naming every hop — turns the topology from a drawing into a story you can replay backwards when a fault appears. The design duel adds the clock, because interviews and outages share one thing: time pressure.',
      },
      {
        kind: 'story',
        title: 'The duel that beat the CV',
        body: 'At a study group’s game night, the design duel winner was a learner with no IT job history. Three months later the same 90-second sketch — done calmly on a whiteboard in an interview — earned the role. Their CV listed almost nothing; their hands remembered everything the game had drilled.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, two full rounds (22), any hop that stalled named ten times fast (5), scores on the log sheet (3). The packet-race script goes on the wall beside the ladder.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The hop vocabulary lives in d22–d24 — reuse those cards as the deck',
          'draw.io for speed-sketching practice: app.diagrams.net',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Mid-race, the packet crosses from one VLAN to another. The device that carries it is the…',
        options: ['Router (inter-VLAN routing)', 'Switch', 'Access point', 'Modem'],
        answer: 0,
        explanation: 'Walls need doors — the router is the door.',
        concept: 'Path reflexes',
      },
      {
        kind: 'truefalse',
        question: 'Game rule: every hop must be named — layer, device, or verb — or you move back.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The naming IS the training.',
        concept: 'Vocabulary at speed',
      },
      {
        kind: 'scenario',
        question: 'The design duel gives you 90 seconds for a three-room office. The strong approach: …',
        options: [
          'Sketch rooms and say two routes aloud — calm, named, reason-first',
          'Draw every device imaginable',
          'Write out full configurations',
          'Describe it verbally without drawing',
        ],
        answer: 0,
        explanation: 'The duel that beat the CV — hands that remember.',
        concept: 'Design under time',
      },
    ],
    share: {
      hook: 'Packet races and design duels — where reflexes are forged.',
      question: 'Which hop name took you longest to recall under the clock?',
      posts: {
        reflective:
          'Game day, week 4 of Uneek Academy’s Zero to IT-Ready: route-the-packet races (every hop named — “learn, forward, translate”), VLAN sorting, and 90-second design duels. The naming rule trained the path backwards — exactly how faults will be traced. The duel-that-beat-the-CV story: hands remember what CVs cannot say. The ground covered today: The month’s building skills at game speed: hop-by-hop packet races, VLAN sorting, and a timed design duel. Today’s hands-on: Game rule: every hop must be NAMED (layer, device, or verb — “learn”, “forward”, “translate”). Which hop name took you longest to recall under the clock?',
        direct:
          'Day 27 of Uneek Academy’s IT course: game day. Packet races across a topology, VLAN sorts, timed design duels. Troubleshooting is knowing where the packet should be — so we race it until the path is reflex. The ground covered today: The month’s building skills at game speed: hop-by-hop packet races, VLAN sorting, and a timed design duel. Names matter: Path reflexes, Design under time, Vocabulary at speed are working words now, not just definitions. If you remember one line: Packet races and design duels — where reflexes are forged. Which hop name took you longest to recall under the clock?',
        story:
          'At a study group’s game night, the design duel winner had no IT job history. Day 27 of Uneek Academy’s Zero to IT-Ready course. Three months later, the same 90-second sketch on an interview whiteboard won the role. Their hands remembered everything the game drilled. Today’s hands-on: Game rule: every hop must be NAMED (layer, device, or verb — “learn”, “forward”, “translate”). Names matter: Path reflexes, Design under time, Vocabulary at speed are working words now, not just definitions. The short version: Packet races and design duels — where reflexes are forged. Which hop name took you longest to recall under the clock?',
      },
    },
  },
  {
    id: 'it-d28',
    month: 2,
    week: 4,
    day: 28,
    dayIndex: 28,
    type: 'review',
    title: 'Week 4 Recap: The Network Moves',
    duration: '30 min',
    summary:
      'Five ideas: switching, VLANs, routing, WAN/VPN, and the two-office build. Halfway through the Core track — you can now build AND explain.',
    concepts: ['Week 4 synthesis'],
    tryOn:
      'The halfway teach-back: explain to someone how a message gets from one office to another — rooms, trunks, routers, routes. Three minutes. Then log the two-office design in the portfolio.',
    reviewTopics: [
      'Switching — MAC table, learn/forward/flood',
      'VLANs & trunking — rooms and tagged roads',
      'Routing — tables, static & default routes',
      'WAN & VPN — the private road',
      'The two-office lab & end-to-end testing',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Halfway through the Core track: four weeks ago “network” was a word; now it is a thing you design, build, test, and explain.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Switches — learn, forward, flood; loops kill (d22)',
          'VLANs — software walls, tagged trunks (d23)',
          'Routers — tables and longest match (d24)',
          'Static routes — both directions, always (d24–d26)',
          'The build — two offices, tested end to end (d26)',
        ],
      },
      {
        kind: 'text',
        title: 'Building networks in one sentence',
        body: 'Rooms with doors, roads with labels, and proof at both ends of every path.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The three-minute teach-back, the portfolio entry, and your one confusing thing — week 5 meets the machines: Linux, Windows Server, and the virtual lab again.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your two-office design page — artefact #4, dated and filed',
          'The packet-race script on the wall — it carries into week 6’s fault-finding',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Building networks, in one sentence, is…',
        options: [
          'Rooms with doors, roads with labels, and proof at both ends of every path',
          'Switches, routers, VLANs and routes configured correctly',
          'Designing topologies that scale',
          'Connecting devices so data flows reliably',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 4 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'You are halfway through the Core track — and can now design, build and explain a small network.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The checkpoint and the build prove it.',
        concept: 'Week 4 synthesis',
      },
      {
        kind: 'scenario',
        question: 'Explaining one office-to-office message to a friend, the key beats are…',
        options: [
          'Rooms (VLANs), the tagged trunk, the routers’ tables, and the return path',
          'The full OSI model',
          'TCP/IP headers',
          'The cable categories',
        ],
        answer: 0,
        explanation: 'If a friend follows it, you own it.',
        concept: 'Week 4 synthesis',
      },
    ],
    share: {
      hook: 'Four weeks ago network was a word. Now it is a thing you build and explain.',
      question: 'What is your one confusing thing heading into servers week?',
      posts: {
        reflective:
          'Week 4 recap (Uneek Academy’s Zero to IT-Ready): switching, VLANs, routing, VPNs, and the two-office build with end-to-end proof. Three-minute teach-back to my sister: rooms, trunks, routers, return paths. Halfway through the Core track — and the network is no longer something I use; it is something I make. My try-on: The halfway teach-back: explain to someone how a message gets from one office to another — rooms, trunks, routers, routes. Today’s working words: Week 4 synthesis — used, not just defined. If you remember one line: Four weeks ago network was a word. What is your one confusing thing heading into servers week?',
        direct:
          'Week 4 done (Zero to IT-Ready, Uneek Academy): building networks. MAC tables, VLAN walls, routing tables, static routes both ways — built and tested a two-office topology in Packet Tracer. Week 5: Linux, servers, and the machines behind the services. What today covered, in one line: Five ideas: switching, VLANs, routing, WAN/VPN, and the two-office build. The mission today: The halfway teach-back: explain to someone how a message gets from one office to another — rooms, trunks, routers, routes. Today’s working words: Week 4 synthesis — used, not just defined. What is your one confusing thing heading into servers week?',
        story:
          'Tonight I explained how a message crosses between two offices — and watched it land. Week 4 of Uneek Academy’s Zero to IT-Ready course. Halfway through the Core track: I can build AND explain. That combination is the job. What today covered, in one line: Five ideas: switching, VLANs, routing, WAN/VPN, and the two-office build. My try-on: The halfway teach-back: explain to someone how a message gets from one office to another — rooms, trunks, routers, routes. If you remember one line: Four weeks ago network was a word. What is your one confusing thing heading into servers week?',
      },
    },
  },
];
