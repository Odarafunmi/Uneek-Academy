import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: From Cables to Cloud — Week 4 (fully seeded).
 * The machines: Linux, servers & virtualization.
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
      youtubeId: 'UfUn9c6Tmvo',
      title: 'Linux Command-Line Interface (CLI) Tutorial #001 — Intro, pwd, ls, cd',
      by: 'Tutorial Linux CLI',
      note: 'The first steps into the terminal — where nearly every server on earth actually lives.',
    },
    title: 'Linux: The Language of Servers',
    duration: '30 min',
    summary:
      'Most of the internet runs on Linux. Today: the filesystem as a tree, the first commands, and why the terminal is the natural habitat of infrastructure.',
    concepts: ['The filesystem tree', 'Core navigation', 'The terminal mindset'],
    reflection:
      'Why do servers run without screens? One line — the answer explains why command lines survived touchscreens.',
    tryOn:
      'Tonight, live in the terminal for ten minutes: pwd, ls, cd into a folder, cd .., ls -la, mkdir practice-it, touch notes.txt. No mouse for the whole ten minutes. The discomfort is the lesson — it fades exactly at fluency.',
    cards: [
      {
        kind: 'hook',
        body: 'Behind every app, cloud, and website there is almost always a Linux terminal. Today you take your first steps into the room where infrastructure actually lives.',
      },
      {
        kind: 'text',
        title: 'The filesystem tree',
        body: 'Everything is a file in one tree, rooted at /. Home directories under /home (or /Users), configuration under /etc, logs under /var/log, programs under /usr/bin. pwd says where you are; ls lists what is here; cd moves. The tree is the map — and unlike Windows, there is no C:, only root.',
      },
      {
        kind: 'definition',
        title: 'Core navigation',
        body: 'pwd (where am I?), ls / ls -la (what is here — -la shows hidden files and detail), cd / cd .. / cd ~ (move: absolute, up, home), mkdir (make a directory), touch (make a file), cat (read a file), man (the manual — man ls). Seven commands, and you can already walk any Linux machine on earth.',
      },
      {
        kind: 'definition',
        title: 'The terminal mindset',
        body: 'The CLI is not nostalgia — it is speed, scriptability, and the only interface remote servers reliably give you. GUIs are comfort; the terminal is control. The mindset shift: you do not FIND options in menus, you STATE your intent as commands. It feels harder for one week and easier for the rest of your career.',
      },
      {
        kind: 'list',
        title: 'The first seven commands',
        items: [
          'pwd — print working directory (“where am I?”).',
          'ls -la — list all files with detail.',
          'cd /path — change directory; cd .. up one; cd ~ home.',
          'mkdir name — make a directory.',
          'touch name.txt — make an empty file.',
          'cat name.txt — print a file to the screen.',
          'man command — the manual (press q to quit).',
        ],
      },
      {
        kind: 'story',
        title: 'The screenless server',
        body: 'A new hire asked where the server’s monitor was. The answer: there is none — the machine lives in a rack, headless, managed over a network. SSH and a terminal (week 5) are its only face. The hire spent their first week learning exactly these seven commands — and never needed the monitor after all.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the CLI intro (5), the ten mouseless minutes ×2 (12), seven-command recall from memory (5), filesystem-tree sketch with /etc, /var/log, /home, /usr/bin labelled (8).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Linux Journey — free interactive lessons: linuxjourney.com',
          'The command line for absolute beginners: ubuntu.com — search “command line tutorial”',
          'Free Linux practice in-browser: webminal.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Which command shows your current directory?',
        options: ['pwd', 'ls', 'cd', 'whoami'],
        answer: 0,
        explanation: 'Print working directory — “where am I?”.',
        concept: 'Core navigation',
      },
      {
        kind: 'truefalse',
        question: 'Linux servers are usually managed without a monitor, over the network.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Headless by default — the terminal is their face.',
        concept: 'The terminal mindset',
      },
      {
        kind: 'scenario',
        question: 'You need to see hidden configuration files in a directory. Command: …',
        options: [
          'ls -la — all files, long format',
          'ls',
          'cd',
          'cat',
        ],
        answer: 0,
        explanation: 'The -a flag shows dotfiles — config’s hiding places.',
        concept: 'Core navigation',
      },
    ],
    share: {
      hook: 'Behind every cloud there is a Linux terminal. Today you walked in.',
      question: 'What felt strangest about ten minutes without a mouse?',
      posts: {
        reflective:
          'Day 22 of Uneek Academy’s IT & Network Infrastructure: Linux — the filesystem tree rooted at /, and my first seven commands (pwd, ls -la, cd, mkdir, touch, cat, man). Ten mouseless minutes twice. The screenless-server story: the terminal is not nostalgia, it is control. It feels harder for one week and easier for the rest of a career.',
        direct:
          'Day 22 of Uneek Academy’s IT course: Linux fundamentals. The tree (/, /etc, /var/log, /home), seven commands to walk any server, and the terminal mindset. Most of the internet runs on this — and it took 30 minutes to take the first step.',
        story:
          'A new hire asked where the server’s monitor was. Day 22 of Uneek Academy’s IT infrastructure course. There is none — the machine is headless, managed over a network, and its only face is a terminal. The first week was seven commands. The mouseless ten minutes begin.',
      },
    },
  },
  {
    id: 'it-d23',
    month: 2,
    week: 4,
    day: 23,
    dayIndex: 23,
    type: 'video',
    video: {
      youtubeId: '458aUnDXv_I',
      title: "What's the Difference Between VMs and Containers?",
      by: 'PowerCert Animated Videos',
      note: 'The two technologies that run modern infrastructure — and the trade-off between them explained visually.',
    },
    title: 'Virtual Machines & Containers',
    duration: '30 min',
    summary:
      'One physical server, many workloads: how virtualization and containers squeeze efficiency out of hardware — and where each belongs.',
    concepts: ['Virtual machines', 'Containers', 'Hypervisors & images'],
    reflection:
      'When would you choose a VM over a container? One line — the trade-off question is an interview staple.',
    tryOn:
      'The analogy drill: explain VMs and containers to someone using “apartments vs hotel rooms” (or your own analogy) in two minutes. The analogy you can carry is the concept you own.',
    cards: [
      {
        kind: 'hook',
        body: 'The economics of modern infrastructure is one trick: make one machine behave like many. VMs did it first; containers did it lighter.',
      },
      {
        kind: 'text',
        title: 'Virtual machines',
        body: 'A VM runs a full operating system on virtual hardware, managed by a HYPERVISOR (VMware ESXi, Hyper-V, KVM, VirtualBox). Each VM carries its own kernel, drivers, everything — strong isolation, heavy footprint, boots in minutes. The apartment building: fully separate units, each with its own plumbing.',
      },
      {
        kind: 'definition',
        title: 'Containers',
        body: 'A container shares the host kernel and packages only the app plus its dependencies (Docker, Podman). Near-instant start, tiny footprint, density in the dozens per host. The hotel room: shared building services, private rooms. Weaker isolation than VMs — the trade-off that decides the choice.',
      },
      {
        kind: 'definition',
        title: 'Hypervisors & images',
        body: 'The hypervisor is the landlord of VMs (type 1 bare-metal like ESXi; type 2 hosted like VirtualBox). Images are the templates both worlds clone from: VM images (OVA, qcow2) and container images (Dockerfiles → registry). “Cattle, not pets” — modern ops replaces servers from images instead of nursing them. That philosophy is built on these two technologies.',
      },
      {
        kind: 'list',
        title: 'The choice (the interview table)',
        items: [
          'VM: strong isolation, different OS kernels, legacy apps, multi-tenant hosts.',
          'Container: fast, dense, portable, microservices, CI/CD pipelines.',
          'The modern stack: containers inside VMs on physical hosts — layers of the same trick.',
          'One-line: VMs virtualise hardware; containers virtualise the OS.',
        ],
      },
      {
        kind: 'story',
        title: 'The server room that shrank',
        body: 'A company’s server room held forty physical machines for forty apps. Virtualization collapsed them onto four hosts; containers later collapsed the dev environments into seconds-long starts. The floor space became a meeting room. The trick — one machine behaving like many — rewrote the building.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the VM-vs-containers guide (5), the analogy drill ×2 (6), the choice table from memory (6), sketch the layered stack (physical → hypervisor → VMs → containers) (8), VM-vs-container one-liners (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Docker’s official “what is a container”: docs.docker.com — search “what is a container”',
          'KVM & VirtualBox (free hypervisors to try): virtualbox.org, linux-kvm.org',
          'Red Hat’s open explanation of containers vs VMs: redhat.com — search “containers vs virtual machines”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Containers are lighter than VMs mainly because they…',
        options: [
          'Share the host kernel instead of running a full guest OS',
          'Use faster disks',
          'Do not need an IP address',
          'Run only on Linux hardware',
        ],
        answer: 0,
        explanation: 'Shared kernel = the whole density story.',
        concept: 'Containers',
      },
      {
        kind: 'truefalse',
        question: 'A hypervisor is the layer that lets multiple VMs share one physical host.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The landlord of VMs — type 1 or type 2.',
        concept: 'Hypervisors & images',
      },
      {
        kind: 'scenario',
        question: 'An interview asks “when would you choose a VM over a container?”. Strong answer: …',
        options: [
          'When isolation must be strong, the workload needs its own kernel, or multi-tenant separation matters',
          'When you want faster startup',
          'When the app is small',
          'Always — VMs are more secure so always better',
        ],
        answer: 0,
        explanation: 'The trade-off question — one line, decided by requirements.',
        concept: 'Virtual machines',
      },
    ],
    share: {
      hook: 'Modern infrastructure is one trick: make one machine behave like many.',
      question: 'What is your go-to analogy for VMs vs containers?',
      posts: {
        reflective:
          'Day 23 of Uneek Academy’s IT & Network Infrastructure: VMs and containers. VMs virtualise hardware (the apartment building); containers virtualise the OS (the hotel). Hypervisors as landlords, images as templates, “cattle not pets”. My analogy drill landed: strong isolation vs fast and dense. The server room that shrank — forty machines became four hosts and a meeting room.',
        direct:
          'Day 23 of Uneek Academy’s IT course: virtualization in 30 minutes. VMs = full OS on virtual hardware via a hypervisor; containers = shared kernel, app-only, instant. The choice is the interview question: isolation vs density. Modern stacks stack them both.',
        story:
          'A company’s server room held forty physical machines. Virtualization collapsed them onto four hosts; containers made dev environments start in seconds. Day 23 of Uneek Academy’s IT infrastructure course. The floor space became a meeting room — the trick rewrote the building.',
      },
    },
  },
  {
    id: 'it-d24',
    month: 2,
    week: 4,
    day: 24,
    dayIndex: 24,
    type: 'reading',
    title: 'Servers & Directory Services: What Runs a Company Network',
    duration: '30 min',
    summary:
      'The roles a server plays — domain controllers, file shares, print, DNS — and why Active Directory is the heartbeat of the corporate network.',
    concepts: ['Server roles', 'Active Directory', 'Files, shares & permissions'],
    reflection:
      'Why does almost every company run a directory service? One line — identity as infrastructure.',
    tryOn:
      'The account story: narrate what happens when a new employee joins — account created in the directory, groups assigned, permissions follow. Five beats, aloud. This is help-desk reality in story form.',
    cards: [
      {
        kind: 'hook',
        body: 'A “server” is not a machine — it is a ROLE. One box can be a domain controller, file host, and print server at once. Today you meet the roles that run companies.',
      },
      {
        kind: 'text',
        title: 'Server roles',
        body: 'DOMAIN CONTROLLER — authenticates users, enforces policy (the identity heart). FILE SERVER — shared storage with permissions. PRINT SERVER — queues and drivers. DNS/DHCP — often hosted on the same box (d15–d16). WEB/APP servers — the services users touch. Windows Server or Linux fills these roles; the names change, the jobs do not.',
      },
      {
        kind: 'definition',
        title: 'Active Directory',
        body: 'Active Directory Domain Services (AD DS) is Microsoft’s directory: a database of users, computers, groups, and policies for a whole organisation. Group Policy pushes settings; Organisational Units tidy the tree; Kerberos tickets prove identity. When someone says “the domain”, this is it. Nearly every help-desk and sysadmin job lists AD for this reason.',
      },
      {
        kind: 'definition',
        title: 'Files, shares & permissions',
        body: 'Shared folders carry PERMISSIONS: who may read, write, or change — by user and group. The golden rule: assign permissions to GROUPS, never individuals (joiners/leavers stay sane). NTFS permissions + share permissions combine to the effective access — and “I cannot open the folder” tickets are their daily traffic.',
      },
      {
        kind: 'list',
        title: 'The new-employee story (five beats)',
        items: [
          '1. HR request → account created in Active Directory.',
          '2. Group membership assigned (department, role).',
          '3. Permissions follow the groups — files, apps, VPN.',
          '4. Laptop joins the domain — policy configures it.',
          '5. First login: one identity, everywhere. The directory IS the company.',
        ],
      },
      {
        kind: 'story',
        title: 'The leaver who stayed',
        body: 'An employee left on a Friday; their account stayed active — and their VPN worked all weekend. The audit finding wrote itself: no offboarding checklist. The fix was process, not technology: a leaver ticket that disables the account at 5pm. Identity is infrastructure — and its failures are quiet until they are loud.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read Microsoft Learn’s AD overview (10), the five-beat account story ×2 (8), roles vocabulary (file/print/domain controller) (7), permissions one-liners (5). Next week’s career day prices this vocabulary highly.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Microsoft Learn — what is Active Directory?: learn.microsoft.com — search “Active Directory overview”',
          'Hands-on AD lab project (Josh Madakor’s walkthrough on YouTube): youtube.com watch?v=MHsI8hJmggI',
          'Samba — the open-source AD-compatible server: samba.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The domain controller’s core job is…',
        options: [
          'Authenticating users and enforcing policy — the identity heart of the network',
          'Hosting the company website',
          'Assigning IP addresses',
          'Storing backups',
        ],
        answer: 0,
        explanation: 'Identity as infrastructure.',
        concept: 'Active Directory',
      },
      {
        kind: 'truefalse',
        question: 'Permissions should be assigned to groups rather than individual users.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The golden rule — joiners and leavers stay sane.',
        concept: 'Files, shares & permissions',
      },
      {
        kind: 'scenario',
        question: 'A leaver’s account still allows VPN access on Monday. The fix is primarily…',
        options: [
          'Process — an offboarding checklist that disables accounts at departure',
          'A stronger firewall',
          'A VPN client update',
          'More monitoring tools',
        ],
        answer: 0,
        explanation: 'The leaver who stayed — process is infrastructure too.',
        concept: 'Active Directory',
      },
    ],
    share: {
      hook: 'A server is not a machine. It is a role.',
      question: 'What surprised you most about how a company’s identity actually works?',
      posts: {
        reflective:
          'Day 24 of Uneek Academy’s IT & Network Infrastructure: servers and directory services. Domain controller, file, print, DNS/DHCP roles — and Active Directory as the identity heart. The five-beat new-employee story: one account, groups, permissions, policy, login. The leaver who stayed on VPN all weekend: process is infrastructure too. Permissions go to groups, never people.',
        direct:
          'Day 24 of Uneek Academy’s IT course: what runs a company network. Server roles, Active Directory (why every help-desk job lists it), and shares with group-based permissions. The new-employee five-beater explains the whole machine. Identity is infrastructure.',
        story:
          'An employee left on Friday; their account and VPN worked all weekend. Day 24 of Uneek Academy’s IT infrastructure course. The audit finding wrote itself. The fix was not technology — it was an offboarding checklist. Identity failures are quiet until they are loud.',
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
    title: 'Practice: Terminal Bootcamp',
    duration: '30 min',
    summary:
      'Fifteen commands that run the internet, drilled until your fingers know them. The practical core of Linux fluency.',
    concepts: ['The fifteen commands', 'File operations', 'Help & safety'],
    exercise:
      'The drill circuit (in a Linux VM, WSL, or webminal.org): navigate (pwd, ls -la, cd, cd ..), create and move (mkdir, touch, cp, mv), inspect (cat, grep for a word in a file, find by name), system (whoami, df -h, free -h or top, ps aux | head), help (man ls, ls --help). Each command run five times, then a closed-book circuit: twelve prompts answered without notes (“find every .txt file”, “show me the first five processes”…).',
    tryOn:
      'The 3×5 rule: any command you cannot type from memory five times in a row is not learned — drill it again. Muscle memory is the deliverable of today, not notes.',
    cards: [
      {
        kind: 'hook',
        body: 'Fifteen commands sit under most of the internet. Today they move from the page to your fingers.',
      },
      {
        kind: 'list',
        title: 'The fifteen (the internet’s vocabulary)',
        items: [
          'Navigate: pwd · ls -la · cd · cd ..',
          'Create/move: mkdir · touch · cp · mv · rm (careful!)',
          'Inspect: cat · grep word file · find . -name "*.txt"',
          'System: whoami · df -h · ps aux · top (q to quit)',
          'Help: man ls · ls --help — the manual is a skill, not a fallback.',
        ],
      },
      {
        kind: 'definition',
        title: 'File operations',
        body: 'cp copies; mv moves (and renames); rm removes FOREVER — no recycle bin in the terminal. The professional reflex: look before rm (ls the exact path first), and never rm -rf anything you typed at speed. Respect for rm is part of terminal maturity.',
      },
      {
        kind: 'definition',
        title: 'Help & safety',
        body: 'man ls, ls --help, and apropos keyword give you any answer the machine knows. Reading man pages is the skill that outlives every command list. Pair it with Tab-completion (type a few letters, press Tab) and the terminal becomes forgiving — mostly.',
      },
      {
        kind: 'story',
        title: 'The candidate who typed',
        body: 'A hands-on interview gave a simple test: “find the five largest files in this directory”. One candidate reached for the mouse and menus of a GUI file manager; the job was headless. The other typed du -a | sort -n | tail — learned in bootcamps exactly like today. The typing decided it.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full circuit (20): five runs each + the closed-book twelve. Redrill everything that stalled (7), and write the three commands that scare you most on a sticky note for the game day (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Linux Journey — file and command lessons: linuxjourney.com',
          'Bandit (game-based terminal training): overthewire.org/wargames/bandit',
          'The grep deep-dive (when you are ready): youtube.com — search “grep tutorial” (e.g. watch?v=w04askoR4yk)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Which command searches for a word inside a file?',
        options: ['grep', 'find', 'cat', 'man'],
        answer: 0,
        explanation: 'grep is the text world’s search engine.',
        concept: 'The fifteen commands',
      },
      {
        kind: 'truefalse',
        question: 'rm in the terminal deletes permanently — there is no recycle bin.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Look before rm — terminal maturity in one habit.',
        concept: 'File operations',
      },
      {
        kind: 'scenario',
        question: 'You cannot remember a command’s options. The professional move: …',
        options: [
          'man command (or command --help) — reading the manual is a skill',
          'Guess and run it',
          'Search social media first',
          'Give up and use a GUI',
        ],
        answer: 0,
        explanation: 'The help system outlives every command list.',
        concept: 'Help & safety',
      },
    ],
    share: {
      hook: 'Fifteen commands sit under most of the internet.',
      question: 'Which three commands were on your “scares me” sticky note — and are they drilled?',
      posts: {
        reflective:
          'Day 25 of Uneek Academy’s IT & Network Infrastructure: terminal bootcamp — fifteen commands drilled 3×5 until my fingers know them (pwd, ls -la, cd, mkdir, touch, cp, mv, rm, cat, grep, find, whoami, df, ps, man). The closed-book circuit exposed mv and find. And the candidate-who-typed story: du -a | sort -n | tail beats any mouse in a headless interview.',
        direct:
          'Day 25 of Uneek Academy’s IT course: terminal bootcamp. Fifteen commands, five runs each, closed-book circuit, and the 3×5 rule — five clean runs or not learned. grep searches, find locates, rm deletes forever, man explains. Muscle memory is the deliverable.',
        story:
          '“Find the five largest files in this directory.” One candidate reached for a mouse; the other typed du -a | sort -n | tail. Day 25 of Uneek Academy’s IT infrastructure course. The job was headless. The typing decided it. Bootcamp continues.',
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
    title: 'Practice: Build Your First Virtual Lab',
    duration: '30 min',
    summary:
      'The lab that becomes a portfolio: VirtualBox, a Linux VM, a Windows trial VM — planned, documented, and broken on purpose.',
    concepts: ['Lab architecture', 'Documentation habit', 'Break-fix learning'],
    exercise:
      'The build plan (today is the plan + first install; the rest fills out in week 6): download VirtualBox + an Ubuntu Desktop ISO; create a VM (2 GB RAM, 25 GB disk, bridged networking); install; take a SNAPSHOT named “clean”; break something on purpose (change a hostname, stop a service); restore the snapshot. Document every command in a plain text log — this log is your portfolio.',
    tryOn:
      'The documentation rule for the rest of the course: if it was not written down, it did not happen. One line per command, one line per fix. Your future interview stories are being written today.',
    cards: [
      {
        kind: 'hook',
        body: 'Theory meets practice in a lab of your own — where breaking things is homework and snapshots erase consequences. This is where careers get built.',
      },
      {
        kind: 'list',
        title: 'The build checklist',
        items: [
          'VirtualBox (virtualbox.org) + Ubuntu ISO (ubuntu.com/download) — both free.',
          'VM spec: 2 GB RAM, 25 GB dynamically allocated disk, bridged adapter networking.',
          'Install Ubuntu inside the VM — follow the installer; snapshots are next.',
          'Snapshot “clean” — your undo button. Then break on purpose and restore.',
          'The log: every command, dated, in one text file.',
        ],
      },
      {
        kind: 'definition',
        title: 'Lab architecture',
        body: 'A useful lab mirrors reality in miniature: one Linux VM (today), one Windows trial VM (180-day evaluation, next week), and later a tiny network between them. Bridged networking puts VMs on your real LAN — they get DHCP addresses like real devices (d16 live!). The architecture grows with the course.',
      },
      {
        kind: 'definition',
        title: 'Break-fix learning',
        body: 'The lab’s rule: deliberately break, then fix. Wrong hostname, stopped networking, deleted config — every fix from a snapshot is a lesson with zero risk. Professionals learn in break-fix labs; interviews reward the stories those labs generate. “I broke the network in my lab and here is how I found it” is a winning sentence.',
      },
      {
        kind: 'story',
        title: 'The lab that got the job',
        body: 'A candidate with no IT experience showed an interviewer their lab log: weeks of documented break-fix entries — DNS broken and fixed, DHCP scope exhaustion, a restored snapshot after a deleted config. The interviewer read the log and skipped the quiz. “You already work like a tech — you just have not been paid yet.”',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The build plan executed as far as possible (22): download, create, install, snapshot, one deliberate break + restore, the log started. Reflection on the break-fix loop (8). If downloads are slow, do the plan on paper and start the downloads in the background — tomorrow picks up.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'VirtualBox manual — snapshots & networking: docs.oracle.com — search “VirtualBox manual”',
          'Ubuntu server guide: ubuntu.com/server/docs',
          'Windows Server evaluation (180 days, free): microsoft.com — search “Windows Server evaluation”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A snapshot is best understood as…',
        options: [
          'A restore point — a saved state of the VM you can return to after breaking things',
          'A screenshot of the VM screen',
          'A backup of the whole host machine',
          'A speed optimisation',
        ],
        answer: 0,
        explanation: 'The undo button that makes break-fix learning safe.',
        concept: 'Break-fix learning',
      },
      {
        kind: 'truefalse',
        question: 'Bridged networking gives a VM its own address on the real LAN via the same DHCP server as other devices.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'DORA live — the lab behaves like real gear.',
        concept: 'Lab architecture',
      },
      {
        kind: 'scenario',
        question: 'An interviewer with two equal candidates asks what they have practised. The differentiator is…',
        options: [
          'A documented lab log of break-fix exercises — evidence of working like a tech',
          'A longer course certificate list',
          'Faster typing',
          'More theory notes',
        ],
        answer: 0,
        explanation: 'The lab that got the job.',
        concept: 'Documentation habit',
      },
    ],
    share: {
      hook: 'Where breaking things is homework and snapshots erase consequences.',
      question: 'What did you deliberately break today — and how did the restore feel?',
      posts: {
        reflective:
          'Day 26 of Uneek Academy’s IT & Network Infrastructure: built my first virtual lab — VirtualBox, Ubuntu VM, bridged networking (it got a DHCP address like real gear!), snapshot “clean”, and one deliberate break + restore. The documentation rule: if it was not written down, it did not happen. The lab log is portfolio from today.',
        direct:
          'Day 26 of Uneek Academy’s IT course: virtual lab day. VirtualBox + Ubuntu, snapshots as undo buttons, break-fix as a learning method, and every command documented. Free tools, zero risk, real skills — the lab where careers get built.',
        story:
          'A candidate with no IT experience showed their lab log: weeks of documented break-fix entries. The interviewer read it and skipped the quiz. “You already work like a tech — you just have not been paid yet.” Day 26 of Uneek Academy’s IT infrastructure course. My log starts today.',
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
    title: 'Game Day: CLI Scavenger Hunt',
    duration: '30 min',
    summary:
      'The terminal under playful pressure: find things, fix things, and race the clock — with the VM-vs-container debate as the halftime show.',
    concepts: ['Command fluency', 'Puzzle logic', 'Debate & articulation'],
    exercise:
      'Three events: (1) SCAVENGER HUNT — ten prompts solved by command only (“create a folder called vault; make three notes in it; find every .txt file; show me the 10 largest files; count lines in notes1.txt”); (2) FIX-IT RALLY — three broken states on purpose (wrong directory, renamed config, full disk check via df) found and fixed against the clock; (3) HALFTIME DEBATE — 90 seconds each side: “containers will replace VMs”. Argue both sides — twice.',
    tryOn:
      'Debate rule: you must argue the side you DISAGREE with, at least once. The exercise installs the trade-off better than any summary — and interviewers love the nuance.',
    cards: [
      {
        kind: 'hook',
        body: 'Game day in the terminal: commands at speed, puzzles under pressure, and a debate where you must argue against yourself.',
      },
      {
        kind: 'list',
        title: 'Scavenger hunt deck (command-only answers)',
        items: [
          'Create folder “vault”, three .txt notes inside → mkdir; touch ×3 (or echo).',
          'Find every .txt file under home → find ~ -name "*.txt".',
          'Which file has the word “password”? → grep -r password ~ (carefully!).',
          'Show the 10 largest files → du -a | sort -n | tail.',
          'How much disk is free? → df -h. Who am I? → whoami.',
          'Read the manual for grep, quit it → man grep, q.',
        ],
      },
      {
        kind: 'text',
        title: 'Why argue against yourself',
        body: 'The VM-vs-container debate has no single right answer — which is why it is great training. Arguing the side you disagree with forces you past slogans into trade-offs (“density vs isolation”) — exactly where interview answers live. Nuance sounds senior because it IS senior.',
      },
      {
        kind: 'story',
        title: 'The hunt that became a job task',
        body: 'A study group’s scavenger hunt prompts were so close to a real interview’s practical test that one learner walked in and recognised the shape instantly: create, find, grep, explain. They finished early and helped the other candidate. Play had rehearsed the exact room.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three events (22), with scores and times recorded. Anything that stalled goes on the sticky-note list for week 6’s review. Debates: both sides, twice — the second side always disagrees with you.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'OverTheWire Bandit for endless hunt levels: overthewire.org/wargames/bandit',
          'The containers-vs-VMs references from d23 — revisit before the debate',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'To find every .txt file under your home directory, use…',
        options: ['find ~ -name "*.txt"', 'ls *.txt', 'grep -r ".txt"', 'cat *.txt'],
        answer: 0,
        explanation: 'find locates by name; grep searches by content.',
        concept: 'Command fluency',
      },
      {
        kind: 'truefalse',
        question: 'The debate rule: you must at least once argue the side you disagree with.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Trade-offs live on the other side of slogans.',
        concept: 'Debate & articulation',
      },
      {
        kind: 'scenario',
        question: 'df -h shows the root filesystem at 100%. The scavenger hunt skill that helps next: …',
        options: [
          'du -a | sort -n | tail — find what is eating the disk',
          'rm -rf /',
          'Restart the VM',
          'df -h again',
        ],
        answer: 0,
        explanation: 'Fix-it rally logic: measure, locate, then act.',
        concept: 'Puzzle logic',
      },
    ],
    share: {
      hook: 'In the hunt, play rehearses the room.',
      question: 'Which side of the VM-vs-container debate was harder for you — and why?',
      posts: {
        reflective:
          'Game day, week 4 of Uneek Academy’s IT & Network Infrastructure: CLI scavenger hunt (find, grep, du|sort|tail against the clock), fix-it rally with broken states, and a debate where I HAD to argue that containers replace VMs — then that they never will. The trade-offs only appeared from the side I disagreed with. Nuance sounds senior.',
        direct:
          'Day 27 of Uneek Academy’s IT course: game day in the terminal. Command-only scavenger hunt, break-fix races, and the VM-vs-containers debate — both sides, twice. The 3×5 rule made the commands survive the clock. Play rehearses the room.',
        story:
          'Our study group’s scavenger hunt was so close to a real interview’s practical test that a learner recognised the shape — create, find, grep, explain — and finished early. Day 27 of Uneek Academy’s IT infrastructure course. Play rehearsed the exact room.',
      },
    },
  },
  {
    id: 'it-d28',
    month: 2,
    week: 4,
    day: 28,
    type: 'review',
    dayIndex: 28,
    title: 'Week 4 Recap: The Machines',
    duration: '30 min',
    summary:
      'Linux, servers, directories, virtualization, and a lab of your own — the machine layer is named, touched, and documented.',
    concepts: ['Week 4 synthesis'],
    tryOn:
      'Show your lab to someone — screen-share or over the shoulder — and narrate what the VM, the snapshot, and the log are for. Teaching the lab cements it; the audience question sharpens it.',
    reviewTopics: [
      'Linux: tree, commands, terminal mindset',
      'Server roles & Active Directory',
      'VMs, containers & hypervisors',
      'The virtual lab & documentation',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Four weeks in: layers, addresses, services — and now the machines themselves, with a lab where you break them safely.',
      },
      {
        kind: 'list',
        title: 'This week’s four concepts',
        items: [
          'Linux — the tree and fifteen commands (d22, d25)',
          'Servers & AD — roles, identity, permissions (d24)',
          'VMs vs containers — the trick of many from one (d23)',
          'The lab — snapshots, break-fix, documentation (d26)',
        ],
      },
      {
        kind: 'text',
        title: 'The machines in one sentence',
        body: 'Roles on shared hardware, identities in a directory, environments in snapshots — documented by the humans who keep them running.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The lab show-and-tell, portfolio week (lab log + week 4 sheets filed), and your one confusing thing (week 5: security, Wi-Fi defence, and the incident method).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Linux Journey & Bandit — keep both alive as weekly habits: linuxjourney.com, overthewire.org',
          'Your lab log — the document interviewers will read',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The machines layer, in one sentence, is…',
        options: [
          'Roles on shared hardware, identities in a directory, environments in snapshots — documented by humans',
          'Servers running virtual machines and containers',
          'The software that runs on networks',
          'Linux, Windows and hypervisors working together',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 4 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'The documentation habit — one line per command — is as much a deliverable as the lab itself.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'If it was not written down, it did not happen.',
        concept: 'Week 4 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks to understand your lab. The best response is…',
        options: [
          'A show-and-tell: narrate the VM, snapshot, and log — teaching cements it',
          'Send them the course link and move on',
          'Describe it vaguely to avoid questions',
          'Let them play with it unsupervised',
        ],
        answer: 0,
        explanation: 'The show-and-tell is the cement.',
        concept: 'Week 4 synthesis',
      },
    ],
    share: {
      hook: 'Roles, identities, snapshots — and a lab where you break them safely.',
      question: 'What is your one confusing thing going into week 5?',
      posts: {
        reflective:
          'Week 4 recap (Uneek Academy’s IT & Network Infrastructure): Linux, server roles and Active Directory, VMs vs containers, and my own virtual lab with a documentation log. Showed the lab to my sister — the snapshot-as-undo-button explanation survived a real audience. Machines layer: named, touched, documented.',
        direct:
          'Week 4 done (IT & Network Infrastructure, Uneek Academy): the machines. Linux at the terminal, AD and server roles, the many-from-one trick, and a break-fix lab with real documentation. Week 5: security, firewalls/VPNs, and the incident method.',
        story:
          'Show-and-tell night: my virtual lab, narrated. Week 4 of Uneek Academy’s IT infrastructure course. The VM, the “clean” snapshot, the command log — explained out loud to a real human. Teaching the lab cements it. Four weeks of machines and maps behind me.',
      },
    },
  },
];
