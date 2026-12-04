import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 9 (fully seeded).
 * Extension track: scripting for every IT task.
 */
export const itInfraWeek9: Lesson[] = [
  {
    id: 'it-d57',
    month: 5,
    week: 9,
    day: 57,
    dayIndex: 57,
    type: 'video',
    video: {
      youtubeId: 'UVUd9_k9C6A',
      title: 'PowerShell Fundamentals',
      by: 'Windows scripting fundamentals',
      note: 'Windows’ automation language — pipelines and cmdlets, the help desk’s superpower.',
    },
    title: 'PowerShell Essentials: Pipelines & Cmdlets',
    duration: '30 min',
    summary:
      'By the end you can run cmdlets, read pipelines, and write a one-liner that answers a real help-desk question.',
    concepts: ['Cmdlets & pipelines', 'Objects, not text', 'The help desk one-liner'],
    reflection:
      'What is one repetitive task from your week-7 help-desk life that a script could own? One line — it becomes Friday’s project.',
    tryOn:
      'The pipeline read aloud: Get-Service | Where-Object {$_.Status -eq "Running"} | Select-Object Name — say each stage in English (“list services, keep the running ones, show their names”). Pipelines are sentences; read them like sentences.',
    cards: [
      {
        kind: 'hook',
        body: 'PowerShell is the language that makes the Windows help desk small: the same questions you answered by hand, answered by scripts.',
      },
      {
        kind: 'text',
        title: 'Cmdlets & pipelines',
        body: 'A CMDLET is a command with a verb-noun name: Get-Service, Set-ExecutionPolicy, Get-ADUser. A PIPELINE chains them with | — each stage hands its output to the next, like an assembly line. The reading rule: read right to left at first (“filter, then show”), then aloud stage by stage. Verb-noun naming means you can guess commands: Get- for reading, Set- for changing, New- for creating.',
      },
      {
        kind: 'definition',
        title: 'Objects, not text',
        body: 'PowerShell pipelines pass OBJECTS with properties — not bare strings. That is why Select-Object Name works: the service object HAS a Name property. The habit that pays: pipe to Get-Member when unsure what an object carries. Bash (tomorrow) streams text; PowerShell streams things. Both are power; the shape differs.',
      },
      {
        kind: 'definition',
        title: 'The help-desk one-liner',
        body: '“Who has not logged in for 90 days?” “Which accounts are locked?” “What is using disk on the file server?” Each is a one-liner in PowerShell — and each is a ticket you close in seconds instead of clicking through consoles. The senior’s edge is not typing speed; it is recognising the one-liner shape inside the question.',
      },
      {
        kind: 'story',
        title: 'The ninety-day cleanup',
        body: 'A help-desk analyst scripted the weekly dormant-account check — three lines of PowerShell where they had spent an hour clicking. The script’s output became the weekly report; the hour became the scripting lesson they taught the rest of the desk. Automation compounds: one script, then a habit, then a culture.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the fundamentals (7), pipeline reading ×5 (8), verb-noun guessing game (6), one-liner drafted for your repetitive task (6), reflection (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Microsoft Learn — PowerShell fundamentals (free): learn.microsoft.com — search “powershell fundamentals”',
          'PowerShell’s built-in help: Get-Help about_pipelines — the docs travel with the tool',
          'Jeremy’s IT Lab — “Automation with Python & PowerShell | Day 63”: youtube.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In PowerShell, Get-Service | Where-Object {$_.Status -eq "Running"} | Select-Object Name does…',
        options: [
          'Lists services, keeps the running ones, shows their names — a pipeline of objects',
          'Deletes stopped services',
          'Installs new services',
          'Restarts the computer',
        ],
        answer: 0,
        explanation: 'Read the pipeline stage by stage — sentences.',
        concept: 'Cmdlets & pipelines',
      },
      {
        kind: 'truefalse',
        question: 'PowerShell pipelines pass objects with properties, not bare text.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Why Select-Object Name works.',
        concept: 'Objects, not text',
      },
      {
        kind: 'scenario',
        question: 'A weekly task takes an hour of clicking. The PowerShell habit says first…',
        options: [
          'Recognise the one-liner shape in the question — then script it once',
          'Click faster',
          'Buy a tool',
          'Ask for a smaller workload',
        ],
        answer: 0,
        explanation: 'The senior’s edge — shape recognition.',
        concept: 'The help desk one-liner',
      },
    ],
    share: {
      hook: 'The questions you answered by hand — answered by scripts.',
      question: 'What repetitive task would YOU give to a script first?',
      posts: {
        reflective:
          'Day 57 of Uneek Academy’s Zero to IT-Ready (Extension): PowerShell — cmdlets with verb-noun names, pipelines read like sentences, and objects flowing instead of text. The ninety-day cleanup story: three lines replacing an hour of clicking, then a team habit. My first one-liner drafts target my week-7 repetitive task. The skill added today: run cmdlets, read pipelines, and write a one-liner that answers a real help-desk question. Today’s working words: Cmdlets & pipelines, Objects, not text, The help desk one-liner — used, not just defined. What repetitive task would YOU give to a script first?',
        direct:
          'Day 57 of Uneek Academy’s IT course: PowerShell fundamentals. Verb-noun cmdlets, pipelines as sentences, objects with properties. The help desk’s superpower: recognising the one-liner inside the ticket. The outcome is concrete — run cmdlets, read pipelines, and write a one-liner that answers a real help-desk question. Do this today: The pipeline read aloud: Get-Service | Where-Object {$_.Status -eq “Running”} | Select-Object Name. Today’s working words: Cmdlets & pipelines, Objects, not text, The help desk one-liner — used, not just defined. The short version: The questions you answered by hand — answered by scripts. What repetitive task would YOU give to a script first?',
        story:
          'A help-desk analyst scripted the weekly dormant-account check — three lines where an hour of clicking used to live. Day 57 of Uneek Academy’s Zero to IT-Ready course. The hour became the lesson they taught the desk. Automation compounds. Today’s promise, kept: run cmdlets, read pipelines, and write a one-liner that answers a real help-desk question. Names matter: Cmdlets & pipelines, Objects, not text, The help desk one-liner are working words now, not just definitions. If you remember one line: The questions you answered by hand — answered by scripts. What repetitive task would YOU give to a script first?',
      },
    },
  },
  {
    id: 'it-d58',
    month: 5,
    week: 9,
    day: 58,
    dayIndex: 58,
    type: 'video',
    video: {
      youtubeId: 'k91lumNE2zU',
      title: 'Linux BASH Shell Script Basics Part 1',
      by: 'Linux scripting fundamentals',
      note: 'The Linux automation language — text pipelines and scripts that run the internet’s servers.',
    },
    title: 'Bash Scripting Basics',
    duration: '30 min',
    summary:
      'By the end you can read a simple Bash script, explain variables and loops, and write a script that reports on a Linux server.',
    concepts: ['Scripts & shebang', 'Variables & loops', 'The server report script'],
    reflection:
      'Which is more readable to you — PowerShell’s verb-noun or Bash’s short commands — and why? One honest line.',
    tryOn:
      'The anatomy read: for a five-line Bash script, name the shebang, the variable, the command, the output line. Anatomy first; then your own first script tomorrow.',
    cards: [
      {
        kind: 'hook',
        body: 'Bash is the language of Linux servers — and Linux runs most of the internet. Its scripts are small, sharp, and everywhere.',
      },
      {
        kind: 'text',
        title: 'Scripts & the shebang',
        body: 'A Bash script is a text file of shell commands, saved and made executable (chmod +x). Its first line — #!/bin/bash — is the SHEBANG: it tells the system which interpreter runs the script. Naming convention matters in shops: server-report.sh, backup-nightly.sh. The discipline: comment your scripts — future-you is a stranger.',
      },
      {
        kind: 'definition',
        title: 'Variables & loops',
        body: 'Variables hold values: NAME="lagos"; echo $NAME. Loops repeat: for f in *.log; do echo $f; done — “for each log file, say its name”. Conditionals branch: if [ -f /etc/passwd ]; then… Tests like -f (file exists) and -s (non-empty) are the script’s senses. Three shapes — variable, loop, if — cover most beginner scripts.',
      },
      {
        kind: 'definition',
        title: 'The server report script',
        body: 'The classic first project: a script that prints hostname, uptime, disk free, memory, and the five heaviest processes — the same five checks you ran by hand in week 5’s drill. Output to screen or a log file. One script, five reflexes — the daily-health habit, automated.',
      },
      {
        kind: 'story',
        title: 'The 3 a.m. script',
        body: 'A junior’s first Bash script checked disk space and mailed a warning at 80%. Six months later, at 3 a.m., the mail arrived before the users noticed. The on-call senior wrote back one line: “Good script.” Two words the junior never forgot — proof that small automations protect real systems.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the Bash basics (7), anatomy read ×3 scripts (7), the three shapes sketched from memory (6), server-report spec written (6), reflection (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'freeCodeCamp — Linux command line & scripting tutorial (Beau Carnes): youtube.com — search “freeCodeCamp Linux command line full course Beau Carnes”',
          'The Bash manual: gnu.org/software/bash/manual — “about_bash” for the tour',
          'Ryan’s Tutorials — Linux Shell Scripting: ryanstutorials.net',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The first line of a Bash script — #!/bin/bash — is called…',
        options: [
          'The shebang — it names the interpreter',
          'The comment header',
          'The variable block',
          'The loop declaration',
        ],
        answer: 0,
        explanation: 'Anatomy first.',
        concept: 'Scripts & shebang',
      },
      {
        kind: 'truefalse',
        question: 'A for-loop repeats commands once per item in a list — the script’s workhorse.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'One of the three shapes.',
        concept: 'Variables & loops',
      },
      {
        kind: 'scenario',
        question: 'You want a script to warn when disk use passes 80%. The script’s “sense” is…',
        options: [
          'A conditional test on the df output — if the threshold passes, warn',
          'A longer loop',
          'A bigger variable',
          'A louder echo',
        ],
        answer: 0,
        explanation: 'The 3 a.m. script’s shape.',
        concept: 'The server report script',
      },
    ],
    share: {
      hook: 'Linux runs the internet; Bash runs Linux.',
      question: 'PowerShell or Bash — which reads more naturally to you, and why?',
      posts: {
        reflective:
          'Day 58 of Uneek Academy’s Zero to IT-Ready: Bash scripting — the shebang, variables, loops, and the three shapes that cover most beginner scripts. The server-report script = week 5’s five checks, automated. The 3 a.m. story: “Good script.” — two words, one career. The skill added today: read a simple Bash script, explain variables and loops, and write a script that reports on a Linux server. Today’s hands-on: The anatomy read: for a five-line Bash script, name the shebang, the variable, the command, the output line. PowerShell or Bash — which reads more naturally to you, and why?',
        direct:
          'Day 58 of Uneek Academy’s IT course: Bash basics. Shebang, variables, for-loops, conditionals — and the classic first project: a server health-report script. Linux runs the internet; its scripts run Linux. Today’s task, if you are following along: The anatomy read: for a five-line Bash script, name the shebang, the variable, the command, the output line. Names matter: Scripts & shebang, Variables & loops, The server report script are working words now, not just definitions. If you remember one line: Linux runs the internet; Bash runs Linux. PowerShell or Bash — which reads more naturally to you, and why?',
        story:
          'A junior’s first Bash script mailed a disk warning at 80%. Six months later it arrived at 3 a.m., before users noticed. Day 58 of Uneek Academy’s Zero to IT-Ready course. The on-call senior replied: “Good script.” Small automations protect real systems. The skill added today: read a simple Bash script, explain variables and loops, and write a script that reports on a Linux server. The drill I ran: The anatomy read: for a five-line Bash script, name the shebang, the variable, the command, the output line. PowerShell or Bash — which reads more naturally to you, and why?',
      },
    },
  },
  {
    id: 'it-d59',
    month: 5,
    week: 9,
    day: 59,
    dayIndex: 59,
    type: 'video',
    video: {
      youtubeId: 'rfscVS0vtbw',
      title: 'Learn Python – Full Course for Beginners (freeCodeCamp)',
      by: 'freeCodeCamp.org',
      note: 'One of the most trusted free programming courses in the world — begin with the first 30 minutes; the rest is a reference shelf.',
    },
    title: 'Python for IT Tasks (First Steps)',
    duration: '30 min',
    summary:
      'By the end you can read a Python script line by line and explain why Python is the IT generalist’s tool of choice.',
    concepts: ['Python basics', 'Why Python for IT', 'Reading code'],
    reflection:
      'Coding is not magic — it is instructions, read top to bottom. What surprised you about how readable Python is? One line.',
    tryOn:
      'The read-aloud rule: take a ten-line Python script and read each line in plain English before running it. If a line resists, that is the line to learn. Reading first — the habit of every good engineer.',
    cards: [
      {
        kind: 'hook',
        body: 'Python is the Swiss Army knife of IT: the same loops you met in Bash, with a gentler syntax and a library for everything.',
      },
      {
        kind: 'text',
        title: 'Python basics (the first shelf)',
        body: 'Indentation defines blocks (no braces). Variables are names with values. print() speaks. for and if behave like Bash’s, spelled out. Functions wrap steps under a name: def check_disk(): … Lists hold many values. The first thirty minutes of the freeCodeCamp course covers exactly this shelf — and the whole video remains as a reference for later.',
      },
      {
        kind: 'definition',
        title: 'Why Python for IT tasks',
        body: 'Because IT tasks are data problems: parse this log, check these hosts, create these accounts from CSV, call this API. Python’s standard library and the requests/paramiko/pandas ecosystem make each of these a short script. Cross-platform too — the same script on Windows and Linux. For automation engineers and cloud roles, Python is the default assumption.',
      },
      {
        kind: 'definition',
        title: 'Reading code (the actual first skill)',
        body: 'Professionals read far more code than they write. The reading rule: predict each line before running, then compare prediction to output. Errors are teachers: the traceback names the line. The fear of code dissolves in one habit — reading aloud, line by line, like today’s rule. Your two scripts tomorrow will be read first, run second.',
      },
      {
        kind: 'story',
        title: 'The script that got the job',
        body: 'A candidate’s portfolio held one Python script: it read a CSV of users and reported which lacked MFA — eighty lines with comments. “That script is our Tuesday,” the interviewer said. It was not elegant; it was read, run, and useful. Readable beats clever, every interview.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: first 30 min of the Python course (video, 12 min of it), the read-aloud rule on a ten-line script (8), Python-vs-Bash comparison (5), “why Python” in your words (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'freeCodeCamp — “Learn Python – Full Course for Beginners” (Mosh Hamedani): youtube.com/watch?v=rfscVS0vtbw',
          'Python official tutorial: docs.python.org/3/tutorial — the authoritative shelf',
          'CS50P — Harvard’s “CS50’s Introduction to Programming with Python”: cs50.harvard.edu/python',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Python defines code blocks using…',
        options: ['Indentation — spacing is the syntax', 'Curly braces', 'Semicolons', 'Parentheses'],
        answer: 0,
        explanation: 'The gentler syntax’s most famous rule.',
        concept: 'Python basics',
      },
      {
        kind: 'truefalse',
        question: 'Professionals read more code than they write — reading is the actual first skill.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Today’s read-aloud rule.',
        concept: 'Reading code',
      },
      {
        kind: 'scenario',
        question: 'The task: create 50 accounts from a CSV. The natural tool: …',
        options: [
          'Python — it is a data problem, and the standard library does CSVs natively',
          'A spreadsheet, clicked by hand',
          'PowerPoint',
          'A larger monitor',
        ],
        answer: 0,
        explanation: 'IT tasks are data problems — Python’s home turf.',
        concept: 'Why Python for IT',
      },
    ],
    share: {
      hook: 'Coding is instructions, read top to bottom.',
      question: 'Which line of your first Python read-aloud surprised you most?',
      posts: {
        reflective:
          'Day 59 of Uneek Academy’s Zero to IT-Ready: Python for IT tasks — the first shelf (indentation, variables, loops, functions), why IT work is data work, and the reading rule: predict each line before running. The portfolio story: one readable script got the job. Readable beats clever. The outcome is concrete — read a Python script line by line and explain why Python is the IT generalist’s tool of choice. Today’s hands-on: The read-aloud rule: take a ten-line Python script and read each line in plain English before running it. Which line of your first Python read-aloud surprised you most?',
        direct:
          'Day 59 of Uneek Academy’s IT course: Python first steps. Blocks by indentation, lists, functions — and the rule that dissolves code fear: read each line aloud before you run it. Python is the IT generalist’s tool of choice. The skill added today: read a Python script line by line and explain why Python is the IT generalist’s tool of choice. The day’s vocabulary, now mine to use: Python basics, Why Python for IT, Reading code. If you remember one line: Coding is instructions, read top to bottom. Which line of your first Python read-aloud surprised you most?',
        story:
          'A candidate’s portfolio held one Python script: CSV in, “who lacks MFA?” out. “That script is our Tuesday,” the interviewer said. Day 59 of Uneek Academy’s Zero to IT-Ready course. Not elegant — read, run, useful. The outcome is concrete — read a Python script line by line and explain why Python is the IT generalist’s tool of choice. Today’s hands-on: The read-aloud rule: take a ten-line Python script and read each line in plain English before running it. If you remember one line: Coding is instructions, read top to bottom. Which line of your first Python read-aloud surprised you most?',
      },
    },
  },
  {
    id: 'it-d60',
    month: 5,
    week: 9,
    day: 60,
    dayIndex: 60,
    type: 'interactive',
    title: 'Practice: Read the Script — Comment, Predict, Explain',
    duration: '30 min',
    summary:
      'The reading drill that dissolves code fear: scripts annotated line by line, predictions checked, and explanations spoken.',
    concepts: ['Reading drill', 'Predict & verify', 'Explain aloud'],
    exercise:
      'SIX scripts on the table (two PowerShell, two Bash, two Python), each 8–15 lines: for each — (1) COMMENT every line in plain English in your notes; (2) PREDICT the output before running; (3) run (or check against the given output) and mark mismatches; (4) EXPLAIN the whole script aloud in 60 seconds. Start with the server-report shapes from d58–d59. HINT: mismatches are the lesson — each one names a concept to revisit.',
    tryOn:
      'The 60-second explanation is the real skill: “this script lists locked accounts, filters to those locked over a day, and prints them as a table.” If you cannot say it, you have not read it.',
    cards: [
      {
        kind: 'hook',
        body: 'You do not learn to read code by writing more — you learn by reading, predicting, and explaining. Today is the gym.',
      },
      {
        kind: 'list',
        title: 'The reading protocol (per script)',
        items: [
          'Comment every line — plain English, in your notes.',
          'Predict the output — write it BEFORE running.',
          'Run (or compare) — mark every mismatch.',
          'Explain aloud in 60 seconds — no notes.',
          'Name the script’s three-shape skeleton (variable, loop, if).',
        ],
      },
      {
        kind: 'definition',
        title: 'Why predict-first works',
        body: 'Prediction forces the brain to simulate execution — the exact skill debugging runs on. When prediction and output diverge, the gap names the concept (“oh — the loop starts at zero”). Engineers who predict first debug in minutes; those who run first debug in hours. The drill installs the habit on purpose.',
      },
      {
        kind: 'story',
        title: 'The reading group',
        body: 'Four learners met weekly to read one script aloud together — comment, predict, explain, rotate. Within a month, job postings that said “ability to read automation scripts” stopped scaring them. None had become developers; all had become literate. Literacy was the requirement all along.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full drill (24): six scripts through the protocol, mismatches logged as concept-revisit notes (3), two 60-second explanations recorded (3). Tomorrow: you write the scripts.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Rosetta Code (rosettacode.org) — the same task in many languages; a reading gym',
          'Your d57–d59 script skeletons — the drill’s starter shelf',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The predict-first protocol exists because it trains…',
        options: [
          'Simulating execution — the skill debugging runs on',
          'Typing speed',
          'Memorising syntax',
          'Buying the right IDE',
        ],
        answer: 0,
        explanation: 'Divergences name the concept.',
        concept: 'Predict & verify',
      },
      {
        kind: 'truefalse',
        question: 'If you cannot explain a script aloud in 60 seconds, you have not finished reading it.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The drill’s real skill.',
        concept: 'Explain aloud',
      },
      {
        kind: 'scenario',
        question: 'Your prediction and the script’s output diverge. The method: …',
        options: [
          'Treat the mismatch as the lesson — it names the concept to revisit',
          'Delete the prediction',
          'Skip to the next script',
          'Assume the computer is wrong',
        ],
        answer: 0,
        explanation: 'Mismatches are the curriculum.',
        concept: 'Predict & verify',
      },
    ],
    share: {
      hook: 'Read, predict, explain — the code-gym session.',
      question: 'Which mismatch taught you the most today?',
      posts: {
        reflective:
          'Day 60 of Uneek Academy’s Zero to IT-Ready: the script-reading drill — six scripts annotated line by line, outputs predicted before running, 60-second explanations spoken. The reading group story: four learners, weekly, became literate — not developers. Literacy was the requirement. Today’s territory, mapped: The reading drill that dissolves code fear: scripts annotated line by line, predictions checked, and explanations spoken. The drill I ran: The 60-second explanation is the real skill: “this script lists locked accounts. The day’s vocabulary, now mine to use: Reading drill, Predict & verify, Explain aloud. Which mismatch taught you the most today?',
        direct:
          'Day 60 of Uneek Academy’s IT course: practice day — read the script. Comment every line, predict the output, explain in 60 seconds. Code fear dissolves one protocol at a time. Today’s territory, mapped: The reading drill that dissolves code fear: scripts annotated line by line, predictions checked, and explanations spoken. Today’s task, if you are following along: The 60-second explanation is the real skill: “this script lists locked accounts. The day’s vocabulary, now mine to use: Reading drill, Predict & verify, Explain aloud. If you remember one line: Read, predict, explain — the code-gym session. Which mismatch taught you the most today?',
        story:
          'Four learners met weekly to read one script aloud — comment, predict, explain, rotate. Day 60 of Uneek Academy’s Zero to IT-Ready course. Within a month, job ads asking for “ability to read automation scripts” stopped scaring them. The ground covered today: The reading drill that dissolves code fear: scripts annotated line by line, predictions checked, and explanations spoken. Today’s hands-on: The 60-second explanation is the real skill: “this script lists locked accounts. The day’s vocabulary, now mine to use: Reading drill, Predict & verify, Explain aloud. Which mismatch taught you the most today?',
      },
    },
  },
  {
    id: 'it-d61',
    month: 5,
    week: 9,
    day: 61,
    dayIndex: 61,
    type: 'interactive',
    title: 'Lab: Build Two Real IT Scripts — Reachability & Users-from-CSV',
    duration: '30 min',
    summary:
      'Two scripts that are Tuesdays at real jobs: a reachability checker and a user-creation tool from CSV.',
    concepts: ['Reachability script', 'CSV user tool', 'Output that reports'],
    exercise:
      'SCRIPT ONE — REACHABILITY: ping or Test-Connection a list of ten hosts (you pick real ones: your router, 8.8.8.8, the lab server), print host + up/down, and exit non-zero if any are down (the CI-friendly shape). SCRIPT TWO — USERS FROM CSV: read a CSV of five names/departments and print the account plan (username, OU/group, home drive) — PowerShell or Python; the real version would call New-ADUser; the plan printout is today’s deliverable. WHAT YOU SHOULD SEE: two scripts that run clean twice — idempotence checked. HINT: comment every line as you write — the d60 protocol, inverted.',
    tryOn:
      'The idempotence check: run each script twice. If the second run errors on “already exists”, add the check — scripts must survive being run again. This one habit separates scripts from toys.',
    cards: [
      {
        kind: 'hook',
        body: 'Two scripts today — and each is a literal Tuesday at a real help desk or operations team. Yours, commented, in the portfolio.',
      },
      {
        kind: 'text',
        title: 'Script one — reachability checker',
        body: 'Read a host list (text file, one per line). For each: ping with a timeout, record up/down, print a table, exit non-zero if any down. The exit-code discipline is the professional layer: scripts that signal failure become building blocks for schedulers and CI. Ten lines of Python or three of PowerShell — either counts.',
      },
      {
        kind: 'definition',
        title: 'Script two — users from CSV',
        body: 'The onboarding classic: CSV with names and departments → the script derives usernames (first.last), places (OU/group by department), and prints the account plan table. Today’s deliverable is the PLAN (the real New-ADUser call comes when you have a lab domain). Deriving usernames deterministically is half the ticket work — and the part that never gets old.',
      },
      {
        kind: 'definition',
        title: 'Output that reports',
        body: 'A script’s output is a document: what ran, what happened, what needs eyes. The report shape: summary line, per-item result, failures last and loud. Logging to a file with timestamps makes scripts auditable — the property that lets them run unattended. Design the output before the logic; the reader is the customer.',
      },
      {
        kind: 'story',
        title: 'The onboarding Friday',
        body: 'A company onboarded twelve people on one Monday — the HR sheet arrived as CSV Friday evening. The new starter’s script turned it into account plans in four minutes. “It was my third week,” they said. “The script did the talking.” Two Tuesdays, one reputation.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The two scripts built and commented (22), idempotence checked by double runs (4), outputs designed as reports (2), reflection logged (2). Both go in the portfolio with the d60 annotations.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Python’s csv module docs: docs.python.org/3/library/csv.html',
          'Microsoft Learn — “Use PowerShell for Windows administration”: learn.microsoft.com',
          'Your d57–d60 skeletons — today’s starter code is your own notes',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A reachability script should exit non-zero when a host is down because…',
        options: [
          'Exit codes let schedulers and CI detect failure — the script becomes a building block',
          'It looks professional',
          'It saves memory',
          'Non-zero runs faster',
        ],
        answer: 0,
        explanation: 'The exit-code discipline.',
        concept: 'Reachability script',
      },
      {
        kind: 'truefalse',
        question: 'Running a script twice without erroring is the idempotence check — scripts must survive being re-run.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Today’s professional habit.',
        concept: 'CSV user tool',
      },
      {
        kind: 'scenario',
        question: 'Before writing the logic of a reporting script, the method says design…',
        options: [
          'The output report — the reader is the customer',
          'The variable names',
          'The file extension',
          'The license',
        ],
        answer: 0,
        explanation: 'Output that reports.',
        concept: 'Output that reports',
      },
    ],
    share: {
      hook: 'Two scripts, two literal Tuesdays at real jobs.',
      question: 'Which script earns the top line of your portfolio — and why?',
      posts: {
        reflective:
          'Day 61 of Uneek Academy’s Zero to IT-Ready: built two real IT scripts — a reachability checker (with exit codes, the CI-friendly shape) and a CSV users-from-file tool printing account plans. The idempotence check: run twice, survive both. The onboarding-Friday story: four minutes, third week, the script did the talking. What today covered, in one line: Two scripts that are Tuesdays at real jobs: a reachability checker and a user-creation tool from CSV. The day’s vocabulary, now mine to use: Reachability script, CSV user tool, Output that reports. Which script earns the top line of your portfolio — and why?',
        direct:
          'Day 61 of Uneek Academy’s IT course: lab — two portfolio scripts. Reachability checker with proper exit codes; CSV-to-user-plan tool with derived usernames. Run-twice checked, output designed as reports. These are Tuesdays at real jobs. What today covered, in one line: Two scripts that are Tuesdays at real jobs: a reachability checker and a user-creation tool from CSV. Today’s task, if you are following along: The idempotence check: run each script twice. Names matter: Reachability script, CSV user tool, Output that reports are working words now, not just definitions. Which script earns the top line of your portfolio — and why?',
        story:
          'HR’s onboarding CSV arrived Friday evening — twelve starters, one Monday. Day 61 of Uneek Academy’s Zero to IT-Ready course. The new starter’s script made account plans in four minutes. “The script did the talking.” Today’s territory, mapped: Two scripts that are Tuesdays at real jobs: a reachability checker and a user-creation tool from CSV. My try-on: The idempotence check: run each script twice. The day’s vocabulary, now mine to use: Reachability script, CSV user tool, Output that reports. If you remember one line: Two scripts, two literal Tuesdays at real jobs. Which script earns the top line of your portfolio — and why?',
      },
    },
  },
  {
    id: 'it-d62',
    month: 5,
    week: 9,
    day: 62,
    dayIndex: 62,
    type: 'interactive',
    title: 'Game Day: Script Puzzles & Debugging Relay',
    duration: '30 min',
    summary:
      'Scripting at game speed: broken scripts diagnosed, output puzzles solved, and the three-shape skeleton raced.',
    concepts: ['Debug reflexes', 'Output puzzles', 'The skeleton race'],
    exercise:
      'Three games: (1) BUG HUNT — five deliberately broken scripts (a missing indent, a wrong operator, an off-by-one loop): find and fix in teams; (2) OUTPUT PUZZLE — predict the printed output of tricky snippets, score one point per exact line; (3) SKELETON RACE — given a task in words (“print the five biggest files”), sketch the three-shape skeleton fastest — structure first, syntax later.',
    tryOn:
      'Bug-hunt scoring: the finder explains the bug in one sentence (“the test used = instead of -eq”) — diagnosis is the skill, not the fix.',
    cards: [
      {
        kind: 'hook',
        body: 'Scripting games train what interviews test: reading, predicting, and diagnosing under friendly pressure.',
      },
      {
        kind: 'list',
        title: 'Bug-hunt deck (the five classics)',
        items: [
          'The missing indent (Python block swallowed).',
          'The wrong operator (= vs -eq / == confusion).',
          'The off-by-one loop (starts at 1, lists start at 0).',
          'The unquoted variable (spacing breaks it).',
          'The forgotten check (script assumes it runs once).',
        ],
      },
      {
        kind: 'text',
        title: 'Why these games',
        body: 'Technical screens for IT roles increasingly include “read this script” or “what does this print?” — the output puzzle is that screen, rehearsed. Bug hunts install the diagnostic one-sentence. The skeleton race trains the layout instinct before syntax anxiety. All three are playable in a lunch break — forever.',
      },
      {
        kind: 'story',
        title: 'The relay that became a habit',
        body: 'A study pair played output puzzles over lunch for two weeks. Their first technical screen asked exactly that: “what does this script print?”. They finished early and compared notes afterwards — the game had been the interview. Play the format of the test.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, full rounds (22), your own one broken script authored for next week’s relay (5), scores logged (3). The bug-hunt deck becomes week-10’s olympiad round.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Rosetta Code (rosettacode.org) — puzzle snippets across languages',
          'Your d57–d61 scripts — the relays’ source material',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Bug-hunt scoring awards points for…',
        options: [
          'The one-sentence diagnosis — diagnosis is the skill',
          'The fastest keyboard',
          'The longest fix',
          'The most tools used',
        ],
        answer: 0,
        explanation: 'Not the fix — the explanation.',
        concept: 'Debug reflexes',
      },
      {
        kind: 'truefalse',
        question: '“What does this script print?” puzzles rehearse the exact shape of technical screens.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Play the format of the test.',
        concept: 'Output puzzles',
      },
      {
        kind: 'scenario',
        question: 'Skeleton race prompt: “print the five biggest files”. The fastest correct first move: …',
        options: [
          'Sketch the three shapes — list files, sort by size, take five — then write syntax',
          'Open a documentation tab',
          'Rename the task file',
          'Install an extension',
        ],
        answer: 0,
        explanation: 'Structure first — the layout instinct.',
        concept: 'The skeleton race',
      },
    ],
    share: {
      hook: 'Read, predict, diagnose — at lunch-break speed.',
      question: 'Which bug in the hunt would have cost YOU the most time in real life?',
      posts: {
        reflective:
          'Game day, week 9 of Uneek Academy’s Zero to IT-Ready: bug hunt (five classic bugs, one-sentence diagnoses), output puzzles (the technical screen, rehearsed), and skeleton races (structure before syntax). The lunch-pair story: the game WAS the interview format. Play the test. Today’s hands-on: Bug-hunt scoring: the finder explains the bug in one sentence (“the test used = instead of -eq”) — diagnosis is the skill, not the fix. Names matter: Debug reflexes, Output puzzles, The skeleton race are working words now, not just definitions. Which bug in the hunt would have cost YOU the most time in real life?',
        direct:
          'Day 62 of Uneek Academy’s IT course: scripting game day. Broken-script hunts, predict-the-output puzzles, and skeleton races. Interviews test reading and diagnosis — so we play those. The ground covered today: Scripting at game speed: broken scripts diagnosed, output puzzles solved, and the three-shape skeleton raced. The mission today: Bug-hunt scoring: the finder explains the bug in one sentence (“the test used = instead of -eq”) — diagnosis is the skill, not the fix. If you remember one line: Read, predict, diagnose — at lunch-break speed. Which bug in the hunt would have cost YOU the most time in real life?',
        story:
          'A study pair played output puzzles over lunch for two weeks. Their first technical screen asked exactly that: “what does this script print?”. Day 62 of Uneek Academy’s Zero to IT-Ready course. They finished early. The game had been the interview. The drill I ran: Bug-hunt scoring: the finder explains the bug in one sentence (“the test used = instead of -eq”) — diagnosis is the skill, not the fix. Names matter: Debug reflexes, Output puzzles, The skeleton race are working words now, not just definitions. Which bug in the hunt would have cost YOU the most time in real life?',
      },
    },
  },
  {
    id: 'it-d63',
    month: 5,
    week: 9,
    day: 63,
    dayIndex: 63,
    type: 'review',
    title: 'Week 9 Recap: Scripts as a Reflex',
    duration: '30 min',
    summary:
      'Five ideas: PowerShell pipelines, Bash’s three shapes, Python’s readability, the reading protocol, and two real scripts. Automation is now a reflex, not a subject.',
    concepts: ['Week 9 synthesis'],
    tryOn:
      'Teach-back: explain to a friend what your reachability script does and why the exit code matters. Two minutes. Then commit both scripts to the portfolio with comments.',
    reviewTopics: [
      'PowerShell — cmdlets & pipelines',
      'Bash — shebang, variables, loops',
      'Python for IT tasks',
      'Reading protocol — comment, predict, explain',
      'Two real scripts + game day',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Nine weeks: parts, networks, systems, cloud — and now the reflex that scales all of it: “I could script that.”',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'PowerShell — objects in pipelines (d57)',
          'Bash — the three shapes (d58)',
          'Python — read first (d59)',
          'The protocol — comment, predict, explain (d60)',
          'The scripts — reachability, CSV users (d61)',
        ],
      },
      {
        kind: 'text',
        title: 'Scripting in one sentence',
        body: 'Reading code, predicting it, and shaping it into a script that reports — the reflex that turns repeated work into one trusted line.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The teach-back, portfolio filing (both scripts + comments), and your one confusing thing — week 10 builds the capstone and the path.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your scripting artefacts — six annotations, two scripts, one bug authored',
          'Automate the Boring Stuff with Python (automatetheboringstuff.com) — the free book for the road',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Scripting, in one sentence, is…',
        options: [
          'Reading code, predicting it, and shaping it into a script that reports — turning repeated work into one trusted line',
          'Writing code once and trusting it forever',
          'Automating tasks so they run reliably without you',
          'Typing commands faster than the GUI allows',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 9 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your two scripts and their comments belong in the job portfolio.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Evidence, week 9.',
        concept: 'Week 9 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A teammate repeats a 30-minute task weekly. The reflex now: …',
        options: [
          '“I could script that” — read the task’s shapes, sketch the skeleton, automate with an exit code and a report',
          '“That is their problem”',
          '“Scripts are for developers”',
          '“Do it manually — safer”',
        ],
        answer: 0,
        explanation: 'The reflex is the week’s real deliverable.',
        concept: 'Week 9 synthesis',
      },
    ],
    share: {
      hook: '“I could script that” — the reflex is installed.',
      question: 'What is your one confusing thing heading into the final week?',
      posts: {
        reflective:
          'Week 9 recap (Uneek Academy’s Zero to IT-Ready, Extension): PowerShell pipelines, Bash’s three shapes, Python read-first, the comment-predict-explain protocol, and two real scripts — reachability and CSV users — commented and filed. “I could script that” is now a reflex. Automation is no longer a subject. Today’s territory, mapped: Five ideas: PowerShell pipelines, Bash’s three shapes, Python’s readability, the reading protocol, and two real scripts. The day’s vocabulary, now mine to use: Week 9 synthesis. If you remember one line: “I could script that” — the reflex is installed. What is your one confusing thing heading into the final week?',
        direct:
          'Week 9 done (Zero to IT-Ready): scripting — PowerShell, Bash, Python; reading protocols; two portfolio scripts with exit codes and reports. Final week next: the capstone network, the interview path, and the IT Olympics. Today’s territory, mapped: Five ideas: PowerShell pipelines, Bash’s three shapes, Python’s readability, the reading protocol, and two real scripts. The mission today: Teach-back: explain to a friend what your reachability script does and why the exit code matters. If you remember one line: “I could script that” — the reflex is installed. What is your one confusing thing heading into the final week?',
        story:
          'Teach-back day: explained my reachability script to a friend, including why the exit code matters. Week 9 of Uneek Academy’s Zero to IT-Ready course. She asked if I could script her inventory task. “I could script that” — and I meant it. Today’s territory, mapped: Five ideas: PowerShell pipelines, Bash’s three shapes, Python’s readability, the reading protocol, and two real scripts. My try-on: Teach-back: explain to a friend what your reachability script does and why the exit code matters. The day’s vocabulary, now mine to use: Week 9 synthesis. What is your one confusing thing heading into the final week?',
      },
    },
  },
];
