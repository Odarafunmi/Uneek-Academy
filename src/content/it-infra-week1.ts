import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 1 (fully seeded).
 * IT Foundations: computers, Windows & the troubleshooting method.
 * Zero-to-ready trajectory: no assumed knowledge. 30-min sessions on the
 * house rhythm: 3 lectures, 2 practice days, game day, recap.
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
      youtubeId: 'HB4I2CgkcCo',
      title: 'Computer Basics: Inside a Computer',
      by: 'GCFLearnFree.org',
      note: 'The honest starting line: what the parts of a computer actually are, in plain words.',
    },
    title: 'What IT Is & What Is Inside a Computer',
    duration: '30 min',
    summary:
      'By the end you can name the main parts of a computer and say what the people in an IT team actually do. Welcome to the trade — today we open the box.',
    concepts: ['IT roles', 'Hardware components', 'Input-process-output-storage'],
    reflection:
      'Which IT role sounds closest to you today — help desk, network technician, sysadmin, security? Write one line about why. It is allowed to change by week 10.',
    tryOn:
      'Open the case of a computer you own (a laptop: look up its teardown video instead of unscrewing it) and NAME three parts out loud — “that is the RAM, that is the drive, that is the motherboard”. If you cannot open one, name the parts on your own machine from the video: where is the CPU? Where is the storage?',
    cards: [
      {
        kind: 'hook',
        body: 'Every expert in this field once opened a computer and did not know what they were looking at. That is the starting line — and it is a fine place to start.',
      },
      {
        kind: 'text',
        title: 'What IT work actually is',
        body: 'IT — information technology — is the trade of making computers useful for people. The roles you will hear about: HELP DESK / IT SUPPORT (first line: fixing laptops, accounts, printers); NETWORK TECHNICIAN (cables, switches, Wi-Fi); SYSTEM ADMINISTRATOR (servers, accounts, backups); SECURITY (keeping the baddies out); CLOUD (the same machines, rented online). This course walks you to the door of the first four. None of them requires genius — they require method.',
      },
      {
        kind: 'definition',
        title: 'Hardware components (the cast)',
        body: 'MOTHERBOARD — the city everything connects to. CPU — the brain that runs instructions. RAM — the desk where work happens now (fast, forgets on power-off). STORAGE (HDD/SSD) — the filing cabinet (slow-ish, remembers everything). POWER SUPPLY — the heart. Plus cards for graphics, sound, and NETWORKING (the NIC — remember this one; the network card is where this course lives).',
      },
      {
        kind: 'definition',
        title: 'Input, process, output, storage',
        body: 'Every computer, from a phone to a server, does four jobs: takes INPUT (keyboard, mic), PROCESSES it (CPU), gives OUTPUT (screen, speaker), and STORES it (drive). When something “does not work”, it is always one of the four broken or disconnected. This is the first troubleshooting map you own.',
      },
      {
        kind: 'story',
        title: 'The ticket about a “broken computer”',
        body: 'A first-week help-desk tech got a call: “it will not turn on, the whole computer is dead”. They walked over and found the monitor power light off — the computer was humming happily under the desk. The monitor was not plugged in. The tech felt embarrassed; the senior said: “good — you learned the first rule. Check what is actually broken before you theorise.” The four jobs: was it INPUT, PROCESS, OUTPUT, or STORAGE? It was output. The output was unplugged.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the hardware guide (5), name the four jobs of a computer from memory ×3 (5), list the IT roles and mark the one nearest to you (8), the parts hunt on your own machine (10), reflection line (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer A+ — free hardware videos (motherboards, CPU, RAM, storage): professormesser.com — search “A+ 220-1201 training course”',
          'GCFLearnFree computer basics: gcflearnfree.org',
          'What IT roles really do: reddit.com/r/ITCareerQuestions — read a few “day in the life” posts',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A user says “my computer is dead — the screen is black”. Your first check, using the four-jobs map…',
        options: [
          'Output — is the monitor on and plugged in? The computer itself may be fine',
          'Storage — the hard drive must have failed',
          'Replace the computer',
          'Reinstall Windows',
        ],
        answer: 0,
        explanation: 'Check what is actually broken before theorising — the first rule of the trade.',
        concept: 'Input-process-output-storage',
      },
      {
        kind: 'truefalse',
        question: 'RAM keeps your files after the power goes off.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'RAM is the desk — it clears when power drops. The drive is the filing cabinet.',
        concept: 'Hardware components',
      },
      {
        kind: 'scenario',
        question: 'Someone asks what the NIC does. The plain answer is…',
        options: [
          'It is the network card — the part that lets the computer talk to a network',
          'It stores network passwords',
          'It speeds up the processor',
          'It is the power connector',
        ],
        answer: 0,
        explanation: 'The NIC is where this whole course lives — remember the name.',
        concept: 'Hardware components',
      },
    ],
    share: {
      hook: 'Every expert once opened a computer and did not know what they were looking at.',
      question: 'Which IT role is nearest to you right now?',
      posts: {
        reflective:
          'Day 1 of Uneek Academy’s IT & Network Infrastructure (Zero to IT-Ready): opened the box — motherboard, CPU, RAM, storage, and the four jobs (input, process, output, storage). And the IT roles: help desk, network, sysadmin, security, cloud. The “broken computer” story: the monitor was unplugged. Check what is actually broken before you theorise. Starting line accepted. The drill I ran: Open the case of a computer you own and NAME three parts out loud. The short version: Every expert once opened a computer and did not know what they were looking at. Which IT role is nearest to you right now?',
        direct:
          'Starting Uneek Academy’s Zero to IT-Ready course. Day 1: what IT work is and what is inside a computer. Input-process-output-storage is the first troubleshooting map I own — and the NIC is where the networking begins. No prior knowledge needed; the trajectory starts here. The mission today: Open the case of a computer you own and NAME three parts out loud. Names matter: IT roles, Hardware components, Input-process-output-storage are working words now, not just definitions. The short version: Every expert once opened a computer and did not know what they were looking at. Which IT role is nearest to you right now?',
        story:
          'A first-week tech got a ticket: “the computer is dead”. The monitor was unplugged. Day 1 of Uneek Academy’s IT infrastructure course. The senior said: “good — you learned the first rule.” Today I learned it too, before it could embarrass me. Today’s hands-on: Open the case of a computer you own and NAME three parts out loud. Today’s working words: IT roles, Hardware components, Input-process-output-storage — used, not just defined. The short version: Every expert once opened a computer and did not know what they were looking at. Which IT role is nearest to you right now?',
      },
    },
  },
  {
    id: 'it-d02',
    month: 1,
    week: 1,
    day: 2,
    dayIndex: 2,
    type: 'reading',
    title: 'Binary, Operating Systems & Windows Essentials',
    duration: '30 min',
    summary:
      'By the end you can say how computers count in 1s and 0s and what an operating system does for them. The words behind the screens.',
    concepts: ['Binary', 'Operating systems', 'Windows essentials'],
    reflection:
      'Why do computers count in binary? One line — and then: what does the operating system do that the hardware cannot?',
    tryOn:
      'The 8-bit drill: write 1, 5, 10, 42, 100 in binary using the 128-64-32-16-8-4-2-1 weights. Then find your Windows version: press Windows key + R, type winver, read the dialog out loud.',
    cards: [
      {
        kind: 'hook',
        body: 'Under every picture, song, and message on your computer there are only two symbols: on and off. Today you learn to read them — and meet the software that makes them civilised.',
      },
      {
        kind: 'text',
        title: 'Binary (counting with switches)',
        body: 'A computer part is either on (1) or off (0) — like a light switch. Eight switches in a row make a byte; their weights are 128-64-32-16-8-4-2-1. So 01010000 = 64+16 = 80. Every photo, song, and document is just long strings of these switches. You do not need to do this maths daily — but once you have seen it, “files”, “speed”, and “why old photos are huge” all make more sense.',
      },
      {
        kind: 'definition',
        title: 'Operating systems',
        body: 'The OPERATING SYSTEM (OS) is the manager between you and the hardware: Windows, macOS, Linux, Android, iOS. It gives every program turns with the CPU, organises files on storage, draws the screen, and talks to the network card. Without an OS, a computer is a very expensive paperweight. When people say “the server runs Linux”, they mean its manager is Linux.',
      },
      {
        kind: 'definition',
        title: 'Windows essentials (the vocabulary of the job)',
        body: 'FILES and FOLDERS (the cabinet system); the DESKTOP; the START menu; SETTINGS; the CONTROL PANEL’s descendants; TASK MANAGER (Ctrl+Shift+Esc — the emergency window); FILE EXPLORER; and the COMMAND PROMPT (tomorrow’s tool). Know these names — support tickets speak in them.',
      },
      {
        kind: 'list',
        title: 'The words to own today',
        items: [
          'Binary — 1s and 0s; byte = 8 bits; a kilobyte ≈ a thousand bytes.',
          'OS — the hardware’s manager (Windows/macOS/Linux/Android/iOS).',
          'RAM vs storage — desk vs filing cabinet.',
          'winver — the command that names your Windows version.',
          'Task Manager — the window that shows what is running and what is stuck.',
        ],
      },
      {
        kind: 'story',
        title: 'The 1s and 0s behind a photo',
        body: 'A learner asked “why is one photo 5 MB but my essay is 50 KB?”. The answer is binary: the essay is a few thousand characters (each one byte-ish); the photo is millions of pixels, each a handful of bytes describing colour. Six million little switches versus fifty thousand. The whole of “why is my disk full” lives in that comparison.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the 8-bit drill ×5 numbers (8), winver + Task Manager tour — open it and find the hung app (7), OS one-liners (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer — “Binary Math” (Network+ N10-009, section 1.7): youtube.com — search “Professor Messer binary math”',
          'Professor Messer — “An Overview of Windows” (A+ 220-1102, 1.1): professormesser.com — free A+ course index',
          'Khan Academy — binary numbers: khanacademy.org — search “binary”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Binary 00101000 equals which decimal number?',
        options: ['40', '28', '80', '210'],
        answer: 0,
        explanation: '32 + 8 = 40 — the weights (128-64-32-16-8-4-2-1) do the work.',
        concept: 'Binary',
      },
      {
        kind: 'truefalse',
        question: 'The operating system is the manager that gives programs turns with the hardware.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Without the OS, a computer is an expensive paperweight.',
        concept: 'Operating systems',
      },
      {
        kind: 'scenario',
        question: 'A program is “not responding”. The Windows tool that shows what is running and lets you end it: …',
        options: [
          'Task Manager (Ctrl+Shift+Esc)',
          'winver',
          'File Explorer',
          'Control Panel',
        ],
        answer: 0,
        explanation: 'The emergency window — every tech opens it reflexively.',
        concept: 'Windows essentials',
      },
    ],
    share: {
      hook: 'Under everything on your screen: two symbols. On, and off.',
      question: 'What surprised you most — binary, or how much the OS does?',
      posts: {
        reflective:
          'Day 2 of Uneek Academy’s Zero to IT-Ready: binary (128-64-32-16-8-4-2-1 — I can convert 8 bits now!), operating systems as the hardware’s manager, and the Windows vocabulary of the job. The photo-vs-essay story explains “why is my disk full”. And winver + Task Manager are already in my toolkit. What I can now do after today: say how computers count in 1s and 0s and what an operating system does for them. Today’s hands-on: The 8-bit drill: write 1, 5, 10, 42, 100 in binary using the 128-64-32-16-8-4-2-1 weights. What surprised you most — binary, or how much the OS does?',
        direct:
          'Day 2 of Uneek Academy’s IT course: binary, operating systems, Windows essentials. Bytes are eight light switches; the OS is the manager; Task Manager is the emergency window. The plain words behind the screens — learned. The outcome is concrete — say how computers count in 1s and 0s and what an operating system does for them. Today’s task, if you are following along: The 8-bit drill: write 1, 5, 10, 42, 100 in binary using the 128-64-32-16-8-4-2-1 weights. The short version: Under everything on your screen: two symbols. What surprised you most — binary, or how much the OS does?',
        story:
          '“Why is one photo 5 MB but my essay 50 KB?” Day 2 of Uneek Academy’s Zero to IT-Ready course. Six million little switches versus fifty thousand. Binary answered a question I had ignored for years. What I can now do after today: say how computers count in 1s and 0s and what an operating system does for them. The drill I ran: The 8-bit drill: write 1, 5, 10, 42, 100 in binary using the 128-64-32-16-8-4-2-1 weights. If you remember one line: Under everything on your screen: two symbols. What surprised you most — binary, or how much the OS does?',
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
      youtubeId: 'vydsH8_37I0',
      title: 'Windows Command Line: ipconfig — quick command line tutorial',
      by: 'Windows Command Line tutorials',
      note: 'Your first real IT commands — ipconfig and friends, demonstrated on a live connection.',
    },
    title: 'The Windows Command Line, Users & Permissions',
    duration: '30 min',
    summary:
      'By the end you can run basic commands in the Windows command prompt and explain what users and permissions are for. The text window that runs the job.',
    concepts: ['The command prompt', 'Users & groups', 'File permissions'],
    reflection:
      'Why do IT people use a text window when there are pretty buttons? One line — the answer is why the job exists.',
    tryOn:
      'Open the command prompt (Windows key + R → cmd) and run five commands: ipconfig, ipconfig /all, ping 8.8.8.8, hostname, whoami. Read each output OUT LOUD — even if it is gibberish today. Tomorrow’s drills make it speak.',
    cards: [
      {
        kind: 'hook',
        body: 'The buttons can fail. The text window almost never does. Today you take your first steps in the interface that runs every server on earth.',
      },
      {
        kind: 'text',
        title: 'The command prompt',
        body: 'The COMMAND PROMPT (cmd) — and its modern sibling PowerShell (week 9) — lets you TELL the computer what to do in words: ipconfig shows your network address; ping asks “are you there?”; hostname names your machine; whoami names YOU; dir lists files; cd moves between folders. Professionals use it because it is fast, scriptable, and works when the buttons are gone.',
      },
      {
        kind: 'definition',
        title: 'Users & groups',
        body: 'Every person on a computer is a USER account. GROUPS collect users so permissions can be granted once: “Accounting” may see the accounting folder; “Admins” may change settings. Companies do not manage people one by one — they manage groups. This single idea is half of Active Directory (week 5 and 7).',
      },
      {
        kind: 'definition',
        title: 'File permissions',
        body: 'PERMISSIONS decide who may read, write, or run a file. Your own files: yours. Shared folders: controlled by groups. “Access denied” is a permissions story, not a broken computer. The golden rule you will hear again: assign permissions to GROUPS, never to individuals — joiners and leavers stay sane.',
      },
      {
        kind: 'story',
        title: 'The intern and the command window',
        body: 'An intern’s first task: “find out how many machines are on the network”. They spent a day clicking through settings. The senior typed three commands and had a list. The intern asked “how do I learn that?” The answer: “one command a day, typed and understood. In a month you will be the one typing.” Today is your day one.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the ipconfig walkthrough (5), the five commands typed and read aloud (10), users & groups tour (open netplwiz or Settings → Accounts, look at your account type) (8), permissions one-liners (5), reflection (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer — Windows command line & users/groups (A+ series): professormesser.com — free A+ course index',
          'Microsoft’s command reference: learn.microsoft.com — search “command prompt commands”',
          'File systems & permissions overview (NTFS): search “PowerCert NTFS permissions” on YouTube',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Which command shows your computer’s network address?',
        options: ['ipconfig', 'hostname', 'whoami', 'dir'],
        answer: 0,
        explanation: 'Your first real IT command — it will not be your last.',
        concept: 'The command prompt',
      },
      {
        kind: 'truefalse',
        question: 'Permissions should be assigned to groups rather than to individual users.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The golden rule — joiners and leavers stay sane.',
        concept: 'File permissions',
      },
      {
        kind: 'scenario',
        question: 'A colleague gets “Access denied” opening a shared folder. The likely issue is…',
        options: [
          'Permissions — their account or group is not on the folder’s access list',
          'The network cable',
          'The monitor',
          'Their password expired',
        ],
        answer: 0,
        explanation: '“Access denied” is a permissions story, not a broken computer.',
        concept: 'Users & groups',
      },
    ],
    share: {
      hook: 'The buttons can fail. The text window almost never does.',
      question: 'What did your first ipconfig output look like?',
      posts: {
        reflective:
          'Day 3 of Uneek Academy’s Zero to IT-Ready: the Windows command prompt — ipconfig, ping, hostname, whoami typed and read aloud. Plus users, groups, and permissions (“access denied is a permissions story”). The intern story: one command a day, typed and understood. Day one is done. The skill added today: run basic commands in the Windows command prompt and explain what users and permissions are for. Today’s working words: The command prompt, Users & groups, File permissions — used, not just defined. If you remember one line: The buttons can fail. What did your first ipconfig output look like?',
        direct:
          'Day 3 of Uneek Academy’s IT course: Windows command line, users, and permissions. Five commands run today. Groups make permissions manageable. The text window is where IT work actually happens — and it is learnable one command at a time. Today’s promise, kept: run basic commands in the Windows command prompt and explain what users and permissions are for. Today’s working words: The command prompt, Users & groups, File permissions — used, not just defined. If you remember one line: The buttons can fail. What did your first ipconfig output look like?',
        story:
          'An intern spent a day clicking to list the network’s machines. The senior typed three commands. Day 3 of Uneek Academy’s Zero to IT-Ready course. “How do I learn that?” — “One command a day, typed and understood.” Today was my day one. What I can now do after today: run basic commands in the Windows command prompt and explain what users and permissions are for. Names matter: The command prompt, Users & groups, File permissions are working words now, not just definitions. The short version: The buttons can fail. What did your first ipconfig output look like?',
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
    title: 'Practice: The Troubleshooting Method & Your First Ticket',
    duration: '30 min',
    summary:
      'The six steps that every IT job uses — taught, drilled, and applied to your first ticket note.',
    concepts: ['The six steps', 'Theory before action', 'Ticket notes'],
    exercise:
      'Two drills: (1) THE SIX STEPS from memory — Identify the problem → Establish a theory → Test the theory → Establish a plan & fix → Verify & prevent → Document. Apply them to three paper scenarios (“email will not send”, “printer prints gibberish”, “laptop battery dies at 40%”): write each step’s action in one line. (2) FIRST TICKET: write the closing note for one scenario — what was wrong, what fixed it, what prevents it next time.',
    tryOn:
      'The discipline drill: for each scenario, write the THEORY before the fix. “Theory: the cable came unplugged — because the problem is total, not slow.” Testing theories instead of guessing is the whole method.',
    cards: [
      {
        kind: 'hook',
        body: 'Troubleshooting is not talent. It is six steps, followed in order, by everyone from the first-timer to the chief engineer.',
      },
      {
        kind: 'list',
        title: 'The six steps (CompTIA’s — the industry standard)',
        items: [
          '1. IDENTIFY the problem — gather symptoms, ask when it last worked.',
          '2. Establish a THEORY of probable cause — question the obvious first.',
          '3. TEST the theory — if confirmed, move to fix; if not, make a new theory.',
          '4. Establish a PLAN OF ACTION and implement the fix — smallest change first.',
          '5. VERIFY full system functionality — with the user, and add prevention if possible.',
          '6. DOCUMENT findings, actions, outcomes — the ticket note.',
        ],
      },
      {
        kind: 'definition',
        title: 'Theory before action',
        body: 'Amateurs guess and poke. Professionals form a theory and test it. “The printer prints gibberish → theory: wrong driver, because the text mode changed after the update.” The theory may be WRONG — that is fine; step 3 sends you back to step 2. The method is a loop, not a ladder.',
      },
      {
        kind: 'definition',
        title: 'Ticket notes',
        body: 'A TICKET is the record of a problem from report to fix. The closing note formula: WHAT was wrong, WHAT fixed it, WHAT prevents recurrence. Three sentences. These notes are the team’s memory — and, one day, your interview stories.',
      },
      {
        kind: 'story',
        title: 'The six steps in the wild',
        body: 'A help-desk team tested candidates with one scenario: “a user cannot log in after a password reset”. The strong answers never jumped to fixes — they said step 1 out loud (“when did it last work? what changed?”), then a theory (“cached old credentials”), then the test (reboot / clear cache). The method was the interview. The fix was the easy part.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full drill set (20): six steps from memory ×2, three scenarios × six lines, one closing note. Redrill the step order until it is smooth (5), and your best note read aloud (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'CompTIA’s six-step troubleshooting theory — any A+ study guide section on “troubleshooting methodology”',
          'Professor Messer A+ — troubleshooting methodology video: youtube.com — search “Professor Messer troubleshooting methodology”',
          'Real ticket language: reddit.com/r/talesfromtechsupport',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Step 2 of the troubleshooting method is…',
        options: [
          'Establish a theory of probable cause — question the obvious first',
          'Fix the problem immediately',
          'Document findings',
          'Escalate to a senior',
        ],
        answer: 0,
        explanation: 'Theory before action — the method’s beating heart.',
        concept: 'The six steps',
      },
      {
        kind: 'truefalse',
        question: 'If a theory fails its test, the method says to jump straight to the fix.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'Back to step 2 with a new theory — it is a loop, not a ladder.',
        concept: 'Theory before action',
      },
      {
        kind: 'scenario',
        question: 'A good closing note contains…',
        options: [
          'What was wrong, what fixed it, what prevents recurrence',
          'Only the fix',
          'The time spent',
          'The user’s mood',
        ],
        answer: 0,
        explanation: 'Three sentences — the team’s memory.',
        concept: 'Ticket notes',
      },
    ],
    share: {
      hook: 'Troubleshooting is not talent. It is six steps in order.',
      question: 'Which of the six steps is hardest for you to remember?',
      posts: {
        reflective:
          'Day 4 of Uneek Academy’s Zero to IT-Ready: the six-step troubleshooting method — identify, theorise, test, plan, verify, document. Drilled on three scenarios and wrote my first ticket note. The discipline: theory before action. The method is a loop, not a ladder — and it is the interview, not just the fix. The ground covered today: The six steps that every IT job uses — taught, drilled, and applied to your first ticket note. Today’s hands-on: The discipline drill: for each scenario, write the THEORY before the fix. Which of the six steps is hardest for you to remember?',
        direct:
          'Day 4 of Uneek Academy’s IT course: the troubleshooting method. Six steps (Identify → Theory → Test → Plan → Verify → Document) applied to real scenarios, plus ticket-note writing. This is the most portable skill in IT — it fixes printers, networks, and interviews. Today’s territory, mapped: The six steps that every IT job uses — taught, drilled, and applied to your first ticket note. Do this today: The discipline drill: for each scenario, write the THEORY before the fix. If you remember one line: Troubleshooting is not talent. Which of the six steps is hardest for you to remember?',
        story:
          'A help-desk team tested candidates with one login scenario. The strong answers said step 1 out loud before touching anything. Day 4 of Uneek Academy’s Zero to IT-Ready course. The method was the interview. Today I started practising it. The ground covered today: The six steps that every IT job uses — taught, drilled, and applied to your first ticket note. Today’s hands-on: The discipline drill: for each scenario, write the THEORY before the fix. Today’s working words: The six steps, Theory before action, Ticket notes — used, not just defined. Which of the six steps is hardest for you to remember?',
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
    title: 'Practice Lab: Your First Virtual Machine & Ticket',
    duration: '30 min',
    summary:
      'Hands-on day: install VirtualBox, create a VM, make users, share a folder — and run a full ticket from report to note.',
    concepts: ['Virtual machines', 'Hands-on setup', 'The full ticket cycle'],
    exercise:
      'THE LAB (numbered, self-checked): (1) Download and install VirtualBox from virtualbox.org. (2) Create a VM — 2 GB RAM, 25 GB disk — and install Ubuntu Desktop (ubuntu.com/download) OR use a Windows evaluation ISO. (3) Inside the VM, create two user accounts and give each a different password. (4) Create a shared folder and set who can write to it. (5) TICKET SIMULATION: a partner (or future-you) reports “I cannot open the shared folder” — run the six steps and write the closing note. WHAT YOU SHOULD SEE: two accounts that can log in separately, and a folder one user can write to but the other can only read. HINT: if the installer stalls, give the VM more memory (3 GB) and retry.',
    tryOn:
      'The log rule from today on: one line per action in a plain text file (“10:32 created user ‘guest1’”). If it was not written down, it did not happen — this log is portfolio evidence.',
    cards: [
      {
        kind: 'hook',
        body: 'Today your computer grows a second computer inside it — the lab where you will break things safely for the rest of this course.',
      },
      {
        kind: 'text',
        title: 'Why a virtual machine',
        body: 'A VIRTUAL MACHINE (VM) is a pretend computer running inside yours, with its own files and settings. Break it? Delete it and start again — zero risk. IT teams run thousands of VMs on real servers; you are learning the same skill on a laptop. VirtualBox is the free tool; Ubuntu or a Windows evaluation ISO is the free fuel.',
      },
      {
        kind: 'definition',
        title: 'The lab checklist mindset',
        body: 'Real IT work follows CHECKLISTS: numbered steps, expected results, and a self-check at the end. Today’s lab is written that way on purpose. Tick each step; verify “what you should see” before moving on. This habit is what “methodical” means — and what hiring managers mean when they say it.',
      },
      {
        kind: 'story',
        title: 'The lab that became a job offer',
        body: 'A career-changer kept exactly this log: VM installed, two users created, folder shared, ticket note written — dated lines for two months. In an interview they slid it across the table. The manager read three lines and said: “you already work like a tech. When can you start?” The lab was small. The habit was the hire.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the lab (22): install, create, users, share, ticket. Log every step. Self-check against “what you should see” (5), and file the ticket note with your log (3). If downloads run slow, install in the background and complete steps 3–5 tomorrow — the log keeps you honest either way.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'VirtualBox manual (installation & VM creation): docs.oracle.com — search “VirtualBox user manual”',
          'Ubuntu Desktop download: ubuntu.com/download',
          'Windows evaluation ISOs: microsoft.com — search “Windows evaluation center”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The main advantage of practicing in a VM is…',
        options: [
          'Break-and-reset safety — you can destroy and rebuild it without risk',
          'VMs are faster than real computers',
          'They do not need updates',
          'They are required for the exam',
        ],
        answer: 0,
        explanation: 'The lab where you break things safely — the career-changer’s engine.',
        concept: 'Virtual machines',
      },
      {
        kind: 'truefalse',
        question: 'A good lab checklist includes expected results to check after each step.',
        options: ['True', 'False'],
        answer: 0,
        explanation: '“What you should see” — the self-check that makes a checklist methodical.',
        concept: 'Hands-on setup',
      },
      {
        kind: 'scenario',
        question: 'During the ticket simulation, the six steps begin with…',
        options: [
          'Identify the problem — gather symptoms and ask when it last worked',
          'Reinstalling the OS',
          'Buying a new laptop',
          'Changing the permissions at random',
        ],
        answer: 0,
        explanation: 'The full ticket cycle — method first, fix later.',
        concept: 'The full ticket cycle',
      },
    ],
    share: {
      hook: 'Today your computer grows a second computer inside it.',
      question: 'What does your lab log’s first entry say?',
      posts: {
        reflective:
          'Day 5 of Uneek Academy’s Zero to IT-Ready: lab day — VirtualBox installed, a VM built, two users created, a shared folder with real permissions, and a full ticket simulation. The log rule: if it was not written down, it did not happen. The checklist mindset (“what you should see”) is what “methodical” means. Breaking things safely begins. What today covered, in one line: Hands-on day: install VirtualBox, create a VM, make users, share a folder — and run a full ticket from report to note. What does your lab log’s first entry say?',
        direct:
          'Lab day at Uneek Academy: my first VM, first users, first shared folder, first ticket note. Free tools (VirtualBox + Ubuntu), numbered steps, expected results, self-check. This is the hands-on half of IT — and the log is already portfolio evidence. What today covered, in one line: Hands-on day: install VirtualBox, create a VM, make users, share a folder — and run a full ticket from report to note. The day’s vocabulary, now mine to use: Virtual machines, Hands-on setup, The full ticket cycle. The short version: Today your computer grows a second computer inside it. What does your lab log’s first entry say?',
        story:
          'A career-changer kept a dated lab log: VM, users, folder, ticket notes — two months of lines. In the interview the manager read three and said: “you already work like a tech.” Day 5 of Uneek Academy’s Zero to IT-Ready course. My log starts today. What today covered, in one line: Hands-on day: install VirtualBox, create a VM, make users, share a folder — and run a full ticket from report to note. My try-on: The log rule from today on: one line per action in a plain text file (“10:32 created user ‘guest1’”). What does your lab log’s first entry say?',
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
    title: 'Game Day: Hardware & Command-Line Games',
    duration: '30 min',
    summary:
      'The week’s vocabulary under playful pressure: component matching, command bingo, and binary blitz.',
    concepts: ['Vocabulary recall', 'Command fluency', 'Playful speed'],
    exercise:
      'Three games on paper: (1) COMPONENT MATCHING — shuffle cards of parts (CPU, RAM, SSD, NIC, PSU, motherboard) against their one-line jobs; 30 seconds per pair. (2) COMMAND BINGO — call out jobs (“see my address!”, “is it alive?”) and mark ipconfig, ping, hostname, whoami, dir, winver on a grid. (3) BINARY BLITZ — ten 8-bit conversions at ten seconds each. Score +1 correct, +2 under five seconds.',
    tryOn:
      'The teach rule: every card you get wrong, explain to yourself OUT LOUD in one sentence before play continues. The correction is the lesson; the score is just the engine.',
    cards: [
      {
        kind: 'hook',
        body: 'Game day turns this week’s words into reflexes — and reflexes are what calm sounds like on day one of the job.',
      },
      {
        kind: 'list',
        title: 'Component matching deck',
        items: [
          'CPU — runs instructions (the brain).',
          'RAM — the desk for current work (fast, forgets).',
          'SSD/HDD — the filing cabinet (storage).',
          'NIC — the network card (this course’s home).',
          'PSU — the power supply (the heart).',
          'Motherboard — the city connecting everything.',
        ],
      },
      {
        kind: 'text',
        title: 'Why games this early',
        body: 'Vocabulary is the first mountain in any trade. Games compress recognition into reflex — and the laughter of getting one wrong locks the correction in better than rereading. The five-second rule is the same one job interviews use when they flash hardware questions across a table.',
      },
      {
        kind: 'story',
        title: 'The game night hire',
        body: 'A study group played command bingo weekly through their first month. One member interviewed for a trainee role and recognised the interviewer’s questions as their own bingo cards — “see my address” → ipconfig, said in half a second. The game had already played this scene.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, two full rounds each (20), wrong cards re-explained aloud (7), best scores recorded on the log sheet (3). Keep the sheet — week 2’s games build on it.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Extra component cards: gcflearnfree.org computer basics glossary',
          'More command bingo calls: learn.microsoft.com — “command prompt commands” list',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Command bingo: “is it alive?” marks which command?',
        options: ['ping', 'dir', 'winver', 'hostname'],
        answer: 0,
        explanation: 'Ping asks “are you there?” — the oldest question in networking.',
        concept: 'Command fluency',
      },
      {
        kind: 'truefalse',
        question: 'On game day, a wrong card must be re-explained out loud before play continues.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The teach rule — correction is the lesson.',
        concept: 'Playful speed',
      },
      {
        kind: 'scenario',
        question: 'In the matching game, the NIC pairs with…',
        options: [
          'The network card — letting the computer talk to a network',
          'The power supply',
          'Storage for files',
          'The screen output',
        ],
        answer: 0,
        explanation: 'The card where this whole course lives.',
        concept: 'Vocabulary recall',
      },
    ],
    share: {
      hook: 'Game day turns words into reflexes.',
      question: 'Which game exposed your biggest gap — and did the teach rule close it?',
      posts: {
        reflective:
          'Game day, week 1 of Uneek Academy’s Zero to IT-Ready: component matching, command bingo (“see my address!” → ipconfig), and binary blitz. The teach rule — every wrong card re-explained aloud — taught me more than the scoring. Vocabulary is the first mountain; games are the fastest path over it. Today’s territory, mapped: The week’s vocabulary under playful pressure: component matching, command bingo, and binary blitz. Today’s hands-on: The teach rule: every card you get wrong, explain to yourself OUT LOUD in one sentence before play continues. Which game exposed your biggest gap — and did the teach rule close it?',
        direct:
          'Day 6 of Uneek Academy’s IT course: game day. Component matching, command bingo, binary blitz at ten seconds each. The week’s vocabulary becomes reflex — and reflex is what calm sounds like on day one of the job. Today’s task, if you are following along: The teach rule: every card you get wrong, explain to yourself OUT LOUD in one sentence before play continues. Names matter: Vocabulary recall, Command fluency, Playful speed are working words now, not just definitions. The short version: Game day turns words into reflexes. Which game exposed your biggest gap — and did the teach rule close it?',
        story:
          'A study group played command bingo weekly. At a job interview, one member recognised the questions as their own bingo cards — “see my address” → ipconfig, half a second. Day 6 of Uneek Academy’s Zero to IT-Ready course. The game had already played this scene. The ground covered today: The week’s vocabulary under playful pressure: component matching, command bingo, and binary blitz. Names matter: Vocabulary recall, Command fluency, Playful speed are working words now, not just definitions. The short version: Game day turns words into reflexes. Which game exposed your biggest gap — and did the teach rule close it?',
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
    title: 'Week 1 Recap: You Are Not a Beginner Anymore',
    duration: '30 min',
    summary:
      'Five ideas: what IT is, what is inside a computer, binary and OS words, the command line, and the six steps. The foundation is poured.',
    concepts: ['Week 1 synthesis'],
    tryOn:
      'Teach-back: explain to someone what is inside a computer AND the six troubleshooting steps — in three minutes total. Then add week 1 to your lab log as a one-paragraph summary.',
    reviewTopics: [
      'IT roles & the four jobs (input-process-output-storage)',
      'Hardware: motherboard, CPU, RAM, storage, NIC',
      'Binary & operating systems',
      'Windows command line, users & permissions',
      'The six-step troubleshooting method & tickets',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Seven days ago “IT” was a vague word. Now it is parts, commands, methods, and a lab — and you have used all four.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'The four jobs — every fault maps to input/process/output/storage (d1)',
          'The cast — motherboard, CPU, RAM, storage, NIC (d1)',
          'Binary & OS — the switches and their manager (d2)',
          'The command line — ipconfig, ping, and friends (d3)',
          'The six steps — the industry’s method, and your first ticket note (d4)',
        ],
      },
      {
        kind: 'text',
        title: 'IT foundations in one sentence',
        body: 'Computers do four jobs; people use six steps; everything is written down.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The teach-back, the log paragraph, and your one confusing thing — next week we connect these boxes to each other: networks.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your week-1 lab log — the first page of your portfolio',
          'Professor Messer A+ index — the depth shelf whenever a topic nags: professormesser.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'IT foundations, in one sentence, are…',
        options: [
          'Computers do four jobs; people use six steps; everything is written down',
          'Hardware, software, and networks working together',
          'Keeping computers running and users happy',
          'Knowing the parts and fixing what breaks',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your lab log from this week is already a portfolio artefact.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Dated lines of real work — the career-changer’s evidence.',
        concept: 'Week 1 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks what a sysadmin does. The honest answer includes…',
        options: [
          'Managing servers, accounts, and backups — groups, permissions, and the six steps all day',
          'Building computers from parts',
          'Writing software',
          'Designing websites',
        ],
        answer: 0,
        explanation: 'The roles map — and the method threads through all of them.',
        concept: 'Week 1 synthesis',
      },
    ],
    share: {
      hook: 'Seven days ago IT was a vague word. Now it is parts, commands, and method.',
      question: 'What is your one confusing thing going into networking week?',
      posts: {
        reflective:
          'Week 1 recap (Uneek Academy’s Zero to IT-Ready): what IT is, what is inside a computer, binary, Windows commands, users and permissions, and the six-step method with my first ticket note. Explained it all to a friend in three minutes. “Computers do four jobs; people use six steps; everything is written down.” The foundation is poured. The ground covered today: Five ideas: what IT is, what is inside a computer, binary and OS words, the command line, and the six steps. Today’s working words: Week 1 synthesis — used, not just defined. What is your one confusing thing going into networking week?',
        direct:
          'Week 1 done (Zero to IT-Ready, Uneek Academy): IT foundations. Parts, binary, OS words, the command line, and the troubleshooting method. Week 2: networking — the devices, the maps, the cables, and the languages. The ground covered today: Five ideas: what IT is, what is inside a computer, binary and OS words, the command line, and the six steps. Do this today: Teach-back: explain to someone what is inside a computer AND the six troubleshooting steps — in three minutes total. Names matter: Week 1 synthesis are working words now, not just definitions. What is your one confusing thing going into networking week?',
        story:
          'Tonight I taught my sister what is inside a computer and the six troubleshooting steps. Week 1 of Uneek Academy’s Zero to IT-Ready course. She got it — which means I have it. The foundation is poured. What today covered, in one line: Five ideas: what IT is, what is inside a computer, binary and OS words, the command line, and the six steps. Names matter: Week 1 synthesis are working words now, not just definitions. The short version: Seven days ago IT was a vague word. What is your one confusing thing going into networking week?',
      },
    },
  },
];
