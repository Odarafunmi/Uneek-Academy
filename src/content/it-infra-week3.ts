import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: From Cables to Cloud — Week 3 (fully seeded).
 * The services: DNS, DHCP, NAT & the web.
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
      youtubeId: 'mpQZVYPuDGU',
      title: 'DNS Explained (Domain Name System)',
      by: 'PowerCert Animated Videos',
      note: 'The internet’s address book — recursive resolvers, root servers, and the lookup that happens in milliseconds.',
    },
    title: 'DNS: The Internet’s Address Book',
    duration: '30 min',
    summary:
      'Every website visit begins with a lookup. Today: how a name becomes an IP — and why “it works by IP but not by name” is always DNS.',
    concepts: ['The lookup chain', 'Record types', 'TTL & caching'],
    reflection:
      'What is the difference between a recursive resolver and an authoritative server? One line each — the distinction interviewers listen for.',
    tryOn:
      'Run three lookups today and read the answers: nslookup google.com, nslookup google.com 8.8.8.8 (ask a specific resolver), and nslookup -type=MX google.com (mail records). You are querying the internet’s address book directly.',
    cards: [
      {
        kind: 'hook',
        body: 'When DNS works, nobody knows it exists. When it breaks, the internet is “down”. It is the single most common fault in networking — and the most satisfying to diagnose.',
      },
      {
        kind: 'text',
        title: 'The lookup chain',
        body: 'Your device asks its RECURSIVE RESOLVER (often the router). No cache? The resolver asks a ROOT server (“who handles .com?”), then the TLD (“who handles google.com?”), then the AUTHORITATIVE server (“here is its A record”). The resolver caches the answer and returns it — typically under 100 ms. Your browser never talks to the root; the resolver does the walking.',
      },
      {
        kind: 'definition',
        title: 'Record types',
        body: 'A/AAAA — name to IPv4/IPv6. CNAME — alias to another name. MX — mail servers. TXT — verification and policy (SPF/DKIM). NS — which servers are authoritative. SRV, CAA, PTR — specialised. You do not need all of them today; you need to know the lookup answers in typed RECORDS, and that different questions use different types.',
      },
      {
        kind: 'definition',
        title: 'TTL & caching',
        body: 'Each record carries a TTL — how long resolvers may cache it. Low TTL = changes propagate fast (and queries increase). High TTL = fast lookups, slow changes. Half of “I changed DNS an hour ago and nothing happened” is TTL patience. Caching is why DNS is fast — and why old answers linger.',
      },
      {
        kind: 'list',
        title: 'The DNS fault checklist',
        items: [
          'Ping by IP works, by name fails → DNS resolution.',
          'nslookup name 8.8.8.8 works but default fails → your resolver/config is the problem.',
          'One device broken, others fine → that device’s DNS setting or cache.',
          'Changed recently and still old → TTL/cache; wait or flush.',
          'Everything broken → is the router answering? Check d4’s three questions.',
        ],
      },
      {
        kind: 'story',
        title: 'The two-hour outage of the wrong period',
        body: 'A migration went live: one full stop where a comma belonged in a zone record — “www.site.com..” — and the name became invalid. The site worked by IP; phones and dashboards went dark. Two hours of “the server is down” tickets later, someone ran nslookup and saw the malformed record. Layer 7 faults hide behind layer-1 language. The tool took three seconds.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch DNS explained (5), run the three lookups and read the outputs (8), record types from memory (5), the fault checklist applied to two imagined outages (7), resolver-vs-authoritative one-liners (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what is DNS? cloudflare.com/learning/dns',
          'The DNS specification — RFC 1035: rfc-editor.org',
          'Google Public DNS (8.8.8.8) documentation: developers.google.com/speed/public-dns',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Ping by IP succeeds but ping by name fails. The fault is in…',
        options: [
          'DNS resolution — the network path is fine, names are not being resolved',
          'The physical cable',
          'The default gateway',
          'The web server',
        ],
        answer: 0,
        explanation: 'The classic signature — “works by IP but not by name” is always DNS.',
        concept: 'The lookup chain',
      },
      {
        kind: 'truefalse',
        question: 'A CNAME record maps a name to another name; an A record maps a name to an IPv4 address.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Typed records — different questions, different types.',
        concept: 'Record types',
      },
      {
        kind: 'scenario',
        question: 'You moved a website an hour ago and visitors still see the old one. Likely cause: …',
        options: [
          'TTL caching — resolvers still hold the old answer within its time-to-live',
          'The server is misconfigured',
          'Propagation “takes 24 hours” by design',
          'The registrar is slow',
        ],
        answer: 0,
        explanation: 'Half of DNS-change confusion is TTL patience.',
        concept: 'TTL & caching',
      },
    ],
    share: {
      hook: 'When DNS works, nobody knows it exists. When it breaks, the internet is down.',
      question: 'What did your three lookups (A, resolver-swap, MX) reveal?',
      posts: {
        reflective:
          'Day 15 of Uneek Academy’s IT & Network Infrastructure: DNS — the lookup chain (recursive resolver walks root → TLD → authoritative), record types (A/AAAA, CNAME, MX, TXT), and TTL caching. Ran my first nslookup queries and swapped resolvers live. The “wrong period” outage story: layer 7 faults hide behind layer-1 language. “Works by IP but not by name” is always DNS.',
        direct:
          'Day 15 of Uneek Academy’s IT course: DNS in 30 minutes. The lookup chain, typed records, TTL caching, and the fault checklist. Three nslookup commands and the internet’s address book becomes readable. The most common fault in networking — and the most satisfying to diagnose.',
        story:
          'A migration went live with one full stop where a comma belonged. The site answered by IP; every phone and dashboard went dark. Two hours of “the server is down” tickets — then nslookup showed the malformed record in three seconds. Day 15 of Uneek Academy’s IT infrastructure course. DNS is invisible until it isn’t.',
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
      youtubeId: '0JFSgX2eoSM',
      title: 'How DHCP Works | Networking Basics for Beginners',
      by: 'Networking fundamentals',
      note: 'DORA in four steps — the conversation that gives every device an address before you even notice.',
    },
    title: 'DHORA: The Handshake That Gives Addresses',
    duration: '30 min',
    summary:
      'No device configures itself by magic. Today: the four-step DHCP handshake, scopes and leases — and the 169.254 tell-tale.',
    concepts: ['DORA', 'Scopes & leases', 'The 169.254 signature'],
    reflection:
      'Walk through DORA in your own words in four sentences. Say them aloud — the walk-through is week 5’s troubleshooting muscle.',
    tryOn:
      'The DORA drill: Discover, Offer, Request, Acknowledge — act it out with two hands (client, server) and say each packet aloud. Physicalising the handshake installs it faster than reading it five more times.',
    cards: [
      {
        kind: 'hook',
        body: 'Every phone, laptop, and smart TV on earth gets its address through the same four-packet handshake. It takes milliseconds — and its failure has a famous signature.',
      },
      {
        kind: 'text',
        title: 'DORA (the four steps)',
        body: 'DISCOVER — client broadcasts “any DHCP servers out here?”. OFFER — server replies “you can have 192.168.1.50”. REQUEST — client says “I will take that one, please”. ACKNOWLEDGE — server confirms, with the details: gateway, DNS, lease time. Four packets, milliseconds, and your device joins the network.',
      },
      {
        kind: 'definition',
        title: 'Scopes & leases',
        body: 'A SCOPE is the pool of addresses a server may hand out (192.168.1.20–.200, say), plus options: gateway, DNS servers, lease duration. A LEASE is the temporary rental — renewed at half-life automatically. Reservations (by MAC) pin devices like printers to fixed addresses. The scope is the inventory; the lease is the contract.',
      },
      {
        kind: 'definition',
        title: 'The 169.254 signature',
        body: 'No DHCP answer? Windows self-assigns a 169.254.x.x (APIPA) address — a deliberate “I heard nothing” badge. Seeing 169.254 tells you instantly: link problem, DHCP server down, or wrong VLAN. The address confesses the fault before the user finishes the sentence.',
      },
      {
        kind: 'list',
        title: 'The DHCP fault checklist',
        items: [
          'One device failing → its Wi-Fi/cable first (layer 1!), then renew: ipconfig /release && /renew.',
          'Whole network failing → is the DHCP server/router up? Scope exhausted?',
          'Addresses but no internet → the OFFER’s options: gateway/DNS may be wrong.',
          'Duplicate IP conflicts → two servers on one LAN (rogue router’s DHCP!), or statics inside the scope.',
          '169.254 anywhere → the DORA handshake never completed.',
        ],
      },
      {
        kind: 'story',
        title: 'The rogue router',
        body: 'An office’s devices started getting addresses from 192.168.1.x instead of 10.0.x.x — gateway unreachable, internet “down” for half the floor. Someone had plugged a home router into a wall port to “extend Wi-Fi”; its DHCP began answering first. Two DHCP servers, one LAN: chaos. The fix was finding the device and one switch-port policy. Scopes are contracts — and contracts must be enforced.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch DHCP explained (5), the DORA hand-acting drill ×3 (5), scope/lease vocabulary (5), apply the fault checklist to three imagined outages (10), your own network’s DHCP range found via router admin or ipconfig (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The DHCP specification — RFC 2131: rfc-editor.org',
          'Cloudflare Learning Center — what is DHCP: cloudflare.com/learning',
          'See it on the wire — DHCP with Wireshark (NetworkLessons via YouTube): youtube.com — search “DHCP DORA Wireshark”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The correct DORA order is…',
        options: [
          'Discover → Offer → Request → Acknowledge',
          'Discover → Request → Offer → Acknowledge',
          'Offer → Discover → Acknowledge → Request',
          'Request → Offer → Discover → Acknowledge',
        ],
        answer: 0,
        explanation: 'Four packets, milliseconds — the handshake that joins every network.',
        concept: 'DORA',
      },
      {
        kind: 'truefalse',
        question: 'A 169.254.x.x address means the device self-assigned because no DHCP server answered.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The famous signature — the address confesses the fault.',
        concept: 'The 169.254 signature',
      },
      {
        kind: 'scenario',
        question: 'Half an office suddenly gets addresses in the wrong range with no internet. Likely cause: …',
        options: [
          'A rogue DHCP server (often a home router) plugged into the LAN answering first',
          'The ISP is down',
          'DNS failure',
          'A switch loop',
        ],
        answer: 0,
        explanation: 'Two servers, one LAN — chaos. The rogue router story.',
        concept: 'Scopes & leases',
      },
    ],
    share: {
      hook: 'Every device on earth joins the network with the same four-packet handshake.',
      question: 'What does the 169.254 signature tell you — and how fast can you say it?',
      posts: {
        reflective:
          'Day 16 of Uneek Academy’s IT & Network Infrastructure: DHCP — DORA acted out with two hands (Discover, Offer, Request, Acknowledge), scopes as inventory, leases as contracts, and the 169.254 confession. The rogue-router story: one home router on a wall port handed out the wrong addresses to half an office. Scopes are contracts that must be enforced.',
        direct:
          'Day 16 of Uneek Academy’s IT course: DHCP explained. DORA in four packets, scopes and leases, reservations for printers, and the 169.254 signature that confesses “no DHCP answered”. The fault checklist covers single devices, whole networks, and rogue servers.',
        story:
          'Half an office lost internet because someone plugged a home router into a wall port “to extend Wi-Fi”. Day 16 of Uneek Academy’s IT infrastructure course. Its DHCP began answering first — wrong addresses, wrong gateway, chaos. Four-packet handshakes are simple; trust is the hard part.',
      },
    },
  },
  {
    id: 'it-d17',
    month: 2,
    week: 3,
    day: 17,
    dayIndex: 17,
    type: 'reading',
    title: 'NAT & The Journey of One Web Request',
    duration: '30 min',
    summary:
      'From keystroke to screen in one continuous story: DNS, TCP, TLS, HTTP — and the NAT border in the middle.',
    concepts: ['The full request story', 'TLS in brief', 'HTTP vs HTTPS'],
    reflection:
      'Tell the story of one web request aloud — from pressing Enter to the page appearing. Six beats. This is THE interview question of infrastructure.',
    tryOn:
      'Write the story as a six-beat timeline on paper: (1) name → DNS lookup, (2) SYN handshake, (3) TLS hello & certificates, (4) HTTP GET via NAT, (5) response packets reassembled, (6) page renders. Pin it where you see it daily — it is the spine of the whole course.',
    cards: [
      {
        kind: 'hook',
        body: 'Somewhere between your Enter key and the screen, a name turned into an address, a handshake negotiated trust, and a border translated you. Six beats. Tell the story and you ARE an infrastructure person.',
      },
      {
        kind: 'list',
        title: 'The six beats (the story spine)',
        items: [
          '1. DNS lookup — the name becomes an IP (d15).',
          '2. TCP handshake — SYN, SYN-ACK, ACK to port 443 (d2).',
          '3. TLS hello — certificates, key exchange: “encrypted channel agreed” (today).',
          '4. HTTP GET — through NAT: your private source becomes the router’s public IP (d3).',
          '5. Response — packets travel back, NAT translates home, TCP reassembles in order.',
          '6. Render — the browser paints. What you see is the last 5% of the work.',
        ],
      },
      {
        kind: 'definition',
        title: 'TLS in brief',
        body: 'Transport Layer Security is the trust negotiation before content: the server presents a CERTIFICATE (signed by a trusted authority), keys are exchanged, and everything after is encrypted. HTTPS = HTTP inside TLS. The padlock icon is this negotiation’s receipt. You will go deeper in week 5; today you need the beat in the story.',
      },
      {
        kind: 'definition',
        title: 'HTTP vs HTTPS',
        body: 'HTTP: plaintext — anyone on the path can read and modify. HTTPS: TLS-wrapped — confidential and tamper-evident. The whole web moved to HTTPS in the last decade; port 80 survives as the “redirect to 443” door. When a site “is not secure”, it is beat 3 failing — certificate expired, wrong name, untrusted signer.',
      },
      {
        kind: 'text',
        title: 'NAT in the story',
        body: 'Beat 4’s magic trick: your packet leaves with SOURCE 192.168.1.50:52344 and the router rewrites it to its public IP:62344, logging the mapping. The reply arrives at the router, is translated back, and delivered. From the server’s view, your whole house is one address. From your view, nothing happened at all.',
      },
      {
        kind: 'story',
        title: 'The question that ends interviews',
        body: '“Walk me through what happens when you type google.com into a browser.” It is asked at help desks and at senior network roles alike — because it reveals the whole map in the candidate’s head. The six beats, spoken calmly, in ninety seconds: that is a hire. Practise it tonight; it is free career capital.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the six-beat timeline from memory ×3 (8), the story spoken aloud ×2 (7), TLS-vs-HTTP one-liners (5). Tomorrow you will trace it live with tools.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — what happens in a TLS handshake / what is HTTPS: cloudflare.com/learning',
          'HTTP semantics — RFC 9110: rfc-editor.org',
          'Watch the request on the wire — HTTP with Wireshark walkthrough: youtube.com — search “HTTP Wireshark capture” (e.g. CBT Nuggets & NetworkChuck DNS/HTTP demos)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In the six-beat story, TLS happens…',
        options: [
          'After the TCP handshake, before the HTTP request — trust is negotiated first',
          'Before DNS',
          'After the page renders',
          'Instead of TCP',
        ],
        answer: 0,
        explanation: 'Trust before content — the beats in order.',
        concept: 'The full request story',
      },
      {
        kind: 'truefalse',
        question: 'HTTPS means HTTP carried inside an encrypted TLS channel.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The padlock is the negotiation’s receipt.',
        concept: 'HTTP vs HTTPS',
      },
      {
        kind: 'scenario',
        question: 'A browser warns “your connection is not private”. Which beat is failing?',
        options: [
          'Beat 3 — TLS: the certificate is expired, wrong, or untrusted',
          'Beat 1 — DNS',
          'Beat 4 — NAT',
          'Beat 6 — the browser',
        ],
        answer: 0,
        explanation: 'Every symptom has a beat.',
        concept: 'TLS in brief',
      },
    ],
    share: {
      hook: 'Six beats run between your Enter key and the screen.',
      question: 'Can you tell the six-beat story aloud in ninety seconds?',
      posts: {
        reflective:
          'Day 17 of Uneek Academy’s IT & Network Infrastructure: the journey of one web request — DNS lookup, TCP handshake, TLS certificates, HTTP GET through NAT, reassembly, render. Written as a six-beat timeline and said aloud twice. TLS = trust before content; the padlock is the receipt. “Walk me through typing google.com” — the question that ends interviews — is now my story to tell.',
        direct:
          'Day 17 of Uneek Academy’s IT course: NAT and the one-web-request story. Six beats: name→IP, SYN handshake, TLS trust, GET through the border, reassembly, render. HTTPS = HTTP inside TLS. Learn this story — it is the most asked question in infrastructure interviews.',
        story:
          '“Walk me through what happens when you type google.com.” Day 17 of Uneek Academy’s IT infrastructure course. Help desks and senior roles ask the same question — because the answer shows the whole map. Six beats, ninety seconds. Tonight I practised until it was calm.',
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
    title: 'Practice: DNS & DHCP Troubleshooting Drills',
    duration: '30 min',
    summary:
      'Real commands against real scenarios: find the fault, name the layer, fix it. The core skill of the help desk, drilled.',
    concepts: ['nslookup & ipconfig drills', 'Fault isolation order', 'Ticket language'],
    exercise:
      'Five scenario cards solved with commands (write the command, predict the output, then describe the fix): (1) one laptop cannot browse but others can; (2) all devices resolve names slowly; (3) a device holds 169.254.10.10; (4) ping 8.8.8.8 fine, ping google.com fails; (5) a printer’s address changed and nothing can find it. For each: which command first, what output confirms it, one-line fix.',
    tryOn:
      'Ticket language drill: for each scenario, write the first reply to the user as a real support tech would — one sentence, kind, and concrete (“Let me check your address settings — can you run ipconfig for me?”). The words are part of the skill.',
    cards: [
      {
        kind: 'hook',
        body: 'Troubleshooting is not guessing — it is questions in a fixed order, each one halving the possibilities. Today the order gets drilled until it is reflex.',
      },
      {
        kind: 'list',
        title: 'The isolation order (always this order)',
        items: [
          '1. Layer 1/2 — is the link up? (cable, Wi-Fi association, link light, ipconfig for 169.254).',
          '2. Layer 3 — do I have an address, mask, gateway? Does the gateway ping?',
          '3. DNS — do names resolve? nslookup, and with 8.8.8.8 as the comparison resolver.',
          '4. The service — is the port open? Does the page answer by IP?',
          'Rule: never debug DNS before the link is proven, and never debug the link after DNS is proven.',
        ],
      },
      {
        kind: 'text',
        title: 'Predicting the output',
        body: 'The pro habit: before running a command, say what the output SHOULD look like if your theory is right. “ipconfig should show 169.254 if DHCP failed.” Then run it. Prediction sharpens the eye — and turns every command into a test, not a poke.',
      },
      {
        kind: 'definition',
        title: 'Ticket language',
        body: 'A good first reply: kind, concrete, and moving the diagnosis forward. “The internet is down” → “Thanks for flagging — I can see your machine has a valid address; let me test name resolution now.” Ticket discipline (documented steps, clear user comms) is half of what IT support jobs actually assess.',
      },
      {
        kind: 'story',
        title: 'The five-minute ticket',
        body: 'A tech was handed “the whole office can’t print”. Others would have restarted the print server. They ran nslookup on the printer’s name — no record. The DHCP reservation had been deleted; the printer sat at a new address with a stale DNS entry. Fix: restore the reservation. Five minutes, because the order was followed.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Five scenarios × (command + prediction + fix) (20), ticket-language replies written (7), redo the two hardest from memory (3). Keep the sheet — week 5 builds the full incident method on it.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Microsoft nslookup documentation: learn.microsoft.com — search “nslookup”',
          'Linux/macOS equivalents: dig & host (search “dig command tutorial”)',
          'Real-world tickets to read for language: search Reddit r/talesfromtechsupport',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'First command for “my laptop cannot browse but others can”…',
        options: [
          'ipconfig /all — confirm link, address, gateway, DNS before anything else',
          'Restart the router',
          'Reinstall the browser',
          'Call the ISP',
        ],
        answer: 0,
        explanation: 'The isolation order starts at the bottom.',
        concept: 'Fault isolation order',
      },
      {
        kind: 'truefalse',
        question: '“Predict the output before running the command” is a professional habit that turns commands into tests.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Prediction sharpens the eye.',
        concept: 'nslookup & ipconfig drills',
      },
      {
        kind: 'scenario',
        question: 'Ping 8.8.8.8 works; ping google.com fails; nslookup google.com 8.8.8.8 works. The fault: …',
        options: [
          'The default DNS resolver setting on the device or router — the path and DNS itself are fine',
          'The internet connection',
          'The website',
          'The cable',
        ],
        answer: 0,
        explanation: 'The comparison resolver isolates the fault to configuration.',
        concept: 'Fault isolation order',
      },
    ],
    share: {
      hook: 'Troubleshooting is questions in a fixed order — each one halving the possibilities.',
      question: 'Which scenario took you the longest — and which order step did you skip?',
      posts: {
        reflective:
          'Day 18 of Uneek Academy’s IT & Network Infrastructure: DNS & DHCP troubleshooting drills — five scenarios, commands with predictions before output, and ticket-language replies. The isolation order is now reflex: link → address/gateway → DNS → service. “Predict the output first” turned commands into tests. The five-minute print ticket ran on exactly this order.',
        direct:
          'Day 18 of Uneek Academy’s IT course: troubleshooting drills. Five scenarios, the fixed isolation order (link, layer 3, DNS, service), and real support language. The pro habit: predict the output before you run the command. This is the help desk’s core skill — drilled.',
        story:
          '“The whole office can’t print.” One nslookup: the printer’s name had no record — its DHCP reservation was gone. Day 18 of Uneek Academy’s IT infrastructure course. Five-minute fix, because the isolation order was followed instead of restarting things and hoping.',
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
    title: 'Practice: The One-Web-Request Walk-Through',
    duration: '30 min',
    summary:
      'The story, spoken and traced: walk the six beats with real tools, and rehearse the interview answer until it is calm.',
    concepts: ['Live tracing', 'Story ownership', 'Interview calibration'],
    exercise:
      'Trace a real request to a site of your choice: nslookup for the address (beat 1), watch the connection in your browser’s DevTools Network tab (beats 2–5 visible: DNS/TCP/TLS timings), note the certificate (padlock → certificate viewer). Then tell the full story aloud twice — once technical, once for a non-technical friend. Record the 90-second version on your phone and listen back once.',
    tryOn:
      'The calibration test: your story should be 60–120 seconds and end at “the page renders”. If it runs long, cut detail; if short, add one concrete tool or number per beat. Calibrated answers sound senior.',
    cards: [
      {
        kind: 'hook',
        body: 'Yesterday it was a timeline on paper. Today it becomes yours: traced with tools, spoken aloud, calibrated like the interview answer it will be.',
      },
      {
        kind: 'list',
        title: 'The trace (tools per beat)',
        items: [
          'Beat 1 — nslookup site.com → the IP, the resolver, the record type.',
          'Beats 2–5 — browser DevTools → Network tab → timing waterfall (DNS, TCP, TLS columns).',
          'Beat 3 — padlock → certificate: who signed it, when it expires.',
          'Beat 4 — your router’s WAN IP (admin page) vs your device IP — the NAT pair.',
          'Beat 6 — the render: what the waterfall looks like once content streams in.',
        ],
      },
      {
        kind: 'definition',
        title: 'Story ownership',
        body: 'Ownership sounds like: specific numbers (“under 30 milliseconds of DNS”), one tool per beat (“nslookup tells me”), and calm pacing. It does not sound like recited jargon. The difference is rehearsal — the record-and-listen-back loop is the fastest calibration tool there is.',
      },
      {
        kind: 'definition',
        title: 'Interview calibration',
        body: 'Interviewers ask the google.com question at every level because answers self-sort: memorised lists say “trained”, traced stories say “I have done this”. Add one line they will remember (“the padlock is the certificate’s receipt”) and the answer becomes yours, not the textbook’s.',
      },
      {
        kind: 'story',
        title: 'The recorded answer',
        body: 'One learner recorded the walk-through on their phone, listened back once, and heard themselves say “the server does DNS” — a small wrongness. They fixed it, re-recorded, and gave the corrected version in an interview three days later. The interviewer nodded at exactly that line. One recording, one fix, one nod.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The live trace (12), the two tellings — technical + non-technical (8), the recorded 90-second version + one listen-back and calibration edit (10). Keep the recording; it is interview material with a shelf life.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Chrome DevTools Network tab guide: developer.chrome.com/docs/devtools/network',
          'How to view a TLS certificate in any browser: search “view SSL certificate” + your browser',
          'The deeper dive behind beat 3 — Cloudflare’s TLS handshake explainer: cloudflare.com/learning',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In browser DevTools, which timings map to the early beats?',
        options: [
          'The DNS, TCP, and TLS columns of the connection waterfall',
          'The image-load order only',
          'The JavaScript execution time',
          'The cache headers',
        ],
        answer: 0,
        explanation: 'The beats leave visible traces in the waterfall.',
        concept: 'Live tracing',
      },
      {
        kind: 'truefalse',
        question: 'A calibrated walk-through answer should run 60–120 seconds and end at the page rendering.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Cut detail if long; add one tool or number per beat if short.',
        concept: 'Interview calibration',
      },
      {
        kind: 'scenario',
        question: 'Your recorded answer says “the server does the DNS lookup”. What is wrong?',
        options: [
          'The client’s resolver does the lookup (the server hosts records; the resolver walks the chain)',
          'Nothing — it is correct',
          'DNS happens after the TCP handshake',
          'The browser does DNS at render time',
        ],
        answer: 0,
        explanation: 'The recording caught what reading missed — the exact story of the week.',
        concept: 'Story ownership',
      },
    ],
    share: {
      hook: 'Traced with tools, spoken aloud, calibrated — the story becomes yours.',
      question: 'What did the record-and-listen-back catch in your telling?',
      posts: {
        reflective:
          'Day 19 of Uneek Academy’s IT & Network Infrastructure: traced a real web request — nslookup, DevTools timing waterfall (DNS/TCP/TLS columns), the certificate behind the padlock, my NAT pair at the router. Then the 90-second telling, recorded and listened back once. It caught “the server does DNS” — one fix, and the story is genuinely mine now.',
        direct:
          'Day 19 of Uneek Academy’s IT course: the web-request walk-through as interview prep. Trace it live with nslookup and DevTools, tell it twice (technical + plain), record the 90-second version and calibrate. Answers self-sort in interviews: recited says trained, traced says done.',
        story:
          'I recorded the “what happens when you type a URL” answer and heard myself say “the server does DNS”. Day 19 of Uneek Academy’s IT infrastructure course. Fixed it, re-recorded, and now the six beats come out calm and correct. The phone recording is interview material with a shelf life.',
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
    title: 'Game Day: Service Match-Up & Record Rummy',
    duration: '30 min',
    summary:
      'Ports, protocols, and DNS records — matched at speed, with the six-beat story as the lightning round.',
    concepts: ['Port recall', 'Record vocabulary', 'Story under pressure'],
    exercise:
      'Three games: (1) SERVICE MATCH-UP — pairs on paper: 22↔SSH, 53↔DNS, 80↔HTTP, 443↔HTTPS, 25↔SMTP, 110↔POP3, 143↔IMAP, 3306↔MySQL, 3389↔RDP, 67/68↔DHCP — shuffle, match against the clock; (2) RECORD RUMMY — draw a scenario (“send mail to this domain”), play the right record type (MX!); (3) LIGHTNING ROUND — the six-beat story told in 60 seconds, judged by a timer and a listener.',
    tryOn:
      'Play the bad-guy round: for each record or port, name ONE way it fails and the symptom. “MX wrong → mail bounces, web fine.” Failure vocabulary is what separates passers from practitioners.',
    cards: [
      {
        kind: 'hook',
        body: 'Ports and records are the vocabulary of the services layer. Game day turns vocabulary into fluency.',
      },
      {
        kind: 'list',
        title: 'Record Rummy deck (scenario → card)',
        items: [
          '“Send mail to this domain” → MX.',
          '“Point blog.example.com at another name” → CNAME.',
          '“Prove domain ownership to a cloud tool” → TXT.',
          '“Answer with the IPv6 address” → AAAA.',
          '“Which servers are authoritative?” → NS.',
          '“Reverse: IP to name” → PTR.',
        ],
      },
      {
        kind: 'text',
        title: 'Why the speed matters',
        body: 'A live incident is a port and a record away from solved — the tech who says “3306? That is MySQL” while the caller talks is already halfway to the fix. Games compress the lookup into recall, and recall is what calm sounds like under pressure.',
      },
      {
        kind: 'story',
        title: 'The lightning round winner',
        body: 'At a study group’s game night, the six-beat lightning round went to a learner who had recorded themselves yesterday — 58 seconds, every beat, no jargon stumble. The others had read the story. They had SPOKEN it. The mouth needs its own practice; game day supplies it.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, full rounds (20), the bad-guy failure rounds (7), redrill any pair that took over three seconds (3). Score sheets become the week-3 self-assessment.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The full port catalogue when curiosity strikes: iana.org/assignments/service-names-and-port-numbers',
          'Record types reference: cloudflare.com/learning — search “DNS records”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: '“The domain must receive email.” Which record?',
        options: ['MX', 'A', 'CNAME', 'TXT'],
        answer: 0,
        explanation: 'Record Rummy’s first pair.',
        concept: 'Record vocabulary',
      },
      {
        kind: 'truefalse',
        question: 'Ports 67 and 68 belong to DHCP.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Server 67, client 68 — the match-up deck’s sneakiest pair.',
        concept: 'Port recall',
      },
      {
        kind: 'scenario',
        question: 'The lightning round timer is at 45 seconds and you have only said four beats. The move: …',
        options: [
          'Compress beats 5 and 6 to one line each and land the ending — calibration over completeness',
          'Start over from beat 1',
          'Add more detail to beats 1–4 to use the time',
          'Stop and apologise',
        ],
        answer: 0,
        explanation: 'Calibrated answers sound senior.',
        concept: 'Story under pressure',
      },
    ],
    share: {
      hook: 'Vocabulary becomes fluency at game speed.',
      question: 'Which pair took you over three seconds — and is it drilled now?',
      posts: {
        reflective:
          'Game day, week 3 of Uneek Academy’s IT & Network Infrastructure: Service Match-Up (ten port pairs against the clock), Record Rummy (MX, CNAME, TXT, NS, PTR), and the six-beat lightning round — 58 seconds on my second try. The bad-guy round (“MX wrong → mail bounces, web fine”) is my favourite way to learn now. Failure vocabulary separates passers from practitioners.',
        direct:
          'Day 20 of Uneek Academy’s IT course: game day at the services layer. Port pairs, DNS record scenarios, and the six-beat story on a 60-second timer. Play the bad-guy round too: name one way each thing fails. Fluency is just recall under pressure.',
        story:
          'The six-beat lightning round went to whoever had recorded themselves yesterday — 58 seconds, every beat, no jargon stumble. Day 20 of Uneek Academy’s IT infrastructure course. The others had read the story; the winner had spoken it. The mouth needs its own practice.',
      },
    },
  },
  {
    id: 'it-d21',
    month: 2,
    week: 3,
    day: 21,
    type: 'review',
    dayIndex: 21,
    title: 'Week 3 Recap: The Services That Serve You',
    duration: '30 min',
    summary:
      'DNS, DHCP, NAT, TLS and the six-beat story — the invisible services are now named, checked, and tellable.',
    concepts: ['Week 3 synthesis'],
    tryOn:
      'Final polish of the six-beat story — tell it once more, at dinner, to a real human. Then log week 3 in your portfolio: the troubleshooting sheets and the traced request notes.',
    reviewTopics: [
      'DNS: lookups, records, TTL & faults',
      'DHCP: DORA, scopes, the 169.254 tell',
      'NAT in the request story',
      'TLS & HTTPS',
      'Troubleshooting drills & ticket language',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'A week ago, names and addresses were magic. Now they are lookups and handshakes — and you can tell the whole story aloud.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'DNS — the address book: chain, records, caching (d15)',
          'DHCP — DORA, scopes, the 169.254 confession (d16)',
          'The six beats — the story spine of the course (d17)',
          'Troubleshooting — the isolation order + ticket language (d18)',
          'Fluency — ports, records, spoken stories (d19–d20)',
        ],
      },
      {
        kind: 'text',
        title: 'The services in one sentence',
        body: 'Names answered, addresses assigned, borders translated, trust negotiated — quietly, constantly, and diagnosably.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The dinner telling, portfolio logging, and your one confusing thing (week 4: the machines behind the services — servers and Linux).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Cloudflare Learning Center — the standing reference shelf: cloudflare.com/learning',
          'Your d19 recording — keep it; re-record in week 6 before interviews',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The services layer, in one sentence, is…',
        options: [
          'Names answered, addresses assigned, borders translated, trust negotiated — quietly and diagnosably',
          'DNS, DHCP, NAT and TLS working together',
          'The protocols that make the internet possible',
          'Servers that provide resources to clients',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 3 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'The six-beat story now works equally well for a technical and a non-technical audience.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Two tellings, one story — the week’s practice design.',
        concept: 'Week 3 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A device has an address, the gateway pings, but nothing resolves. You reach for…',
        options: [
          'nslookup — DNS is the suspect; compare the default resolver against 8.8.8.8',
          'The cable',
          'ipconfig /renew',
          'The browser cache',
        ],
        answer: 0,
        explanation: 'The isolation order, third step — drilled until reflex.',
        concept: 'Week 3 synthesis',
      },
    ],
    share: {
      hook: 'Names answered, addresses assigned, borders translated, trust negotiated.',
      question: 'What is your one confusing thing heading into the servers week?',
      posts: {
        reflective:
          'Week 3 recap (Uneek Academy’s IT & Network Infrastructure): DNS, DHCP, NAT, TLS — and the six-beat story told at dinner tonight. The troubleshooting isolation order is reflex now: link → address → DNS → service. Portfolio: drill sheets + traced request notes. The invisible services are named and diagnosable.',
        direct:
          'Week 3 done (IT & Network Infrastructure, Uneek Academy): the services. DNS lookups and records, DORA and scopes, the NAT border, TLS trust, and troubleshooting drills with real ticket language. The six-beat web-request story is now mine. Week 4: servers, Linux, virtualization.',
        story:
          'Told the “what happens when you type a URL” story at dinner — to my non-technical cousin — and she followed all six beats. Week 3 of Uneek Academy’s IT infrastructure course. Names, handshakes, borders, trust: no longer magic, just services.',
      },
    },
  },
];
