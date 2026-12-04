import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 7 (fully seeded).
 * Extension track: Windows Server and Active Directory in practice.
 */
export const itInfraWeek7: Lesson[] = [
  {
    id: 'it-d43',
    month: 4,
    week: 7,
    day: 43,
    dayIndex: 43,
    type: 'reading',
    title: 'Install Windows Server & Understand Server Roles',
    duration: '30 min',
    summary:
      'By the end you can install Windows Server in a VM and name the roles a company’s first server usually takes on.',
    concepts: ['Windows Server install', 'Roles & features', 'The evaluation lab'],
    reflection:
      'Why does a company’s first server almost always become the domain controller? One line — the answer is about identity.',
    tryOn:
      'Download the Windows Server evaluation ISO (180 days, free from Microsoft) and START the VM install in the background — even if you do not finish it today. The download is the step most people never take.',
    cards: [
      {
        kind: 'hook',
        body: 'The Extension opens on the machine at the heart of company IT: Windows Server — installed by you, in a VM, for free.',
      },
      {
        kind: 'text',
        title: 'Windows Server install (the shape of it)',
        body: 'The EVALUATION ISO (microsoft.com — “Windows Server evaluation”, 180 days free) installs like Windows: boot the VM, choose Desktop Experience (with the familiar interface), set an admin password. Differences matter at first boot: no app store, no consumer apps — SERVER MANAGER opens instead, ready to add ROLES. Installation is the easy half; the roles are the job.',
      },
      {
        kind: 'definition',
        title: 'Roles & features (the job menu)',
        body: 'A ROLE is a server job: Active Directory Domain Services (identity), DNS, DHCP, File and Storage, Web Server (IIS), Remote Desktop. FEATURES are the supporting tools. Server Manager adds roles in a wizard; PowerShell adds them in one line (Install-WindowsFeature). One machine, many hats — but the first hat is almost always the directory.',
      },
      {
        kind: 'definition',
        title: 'The evaluation lab (free, honest, temporary)',
        body: 'The 180-day evaluation is full-featured — perfect for labs, honest about its expiry (rearm or rebuild; labs are cattle, not pets). Snapshots from week 5’s habit apply: snapshot “clean install” before every experiment. If your laptop cannot run it, the cloud VM alternative (week 8) covers the same ground.',
      },
      {
        kind: 'story',
        title: 'The first server of a small company',
        body: 'A 20-person company’s first real server did four jobs the day it arrived: the domain controller (logins), the file server (shares), the print server, and DNS/DHCP. One box, four roles, one admin. Understanding that consolidation — and the day it outgrows it — is exactly what “junior sysadmin” means.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the roles matched to company needs (8), the install steps narrated from memory (7), VM spec decisions (RAM, disk) noted (5). The ISO download runs in the background for tomorrow’s lab.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Windows Server evaluation (180 days, free): microsoft.com — search “Windows Server evaluation center”',
          'Windows Server & AD video course (Q Tutorial, 80 videos): classcentral.com — search “Manage Your Windows Infrastructure With Active Directory” (videos 4–8 for install)',
          'Microsoft Learn — Windows Server fundamentals: learn.microsoft.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The first role a small company’s server usually takes on is…',
        options: [
          'Active Directory Domain Services — identity for everyone',
          'Web server',
          'FTP server',
          'Mail server',
        ],
        answer: 0,
        explanation: 'Identity first — everything else logs in through it.',
        concept: 'Roles & features',
      },
      {
        kind: 'truefalse',
        question: 'The Windows Server evaluation gives 180 days of full features — free for labs.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Free, honest, temporary — labs are cattle, not pets.',
        concept: 'The evaluation lab',
      },
      {
        kind: 'scenario',
        question: 'After installing Windows Server, the first boot opens…',
        options: [
          'Server Manager — the role-adding dashboard, not a consumer desktop',
          'The app store',
          'A browser',
          'The Xbox app',
        ],
        answer: 0,
        explanation: 'The job menu opens first — roles are the work.',
        concept: 'Windows Server install',
      },
    ],
    share: {
      hook: 'The Extension opens on the machine at the heart of company IT.',
      question: 'Which role would you give a company’s first server — and why?',
      posts: {
        reflective:
          'Week 7 begins (Uneek Academy’s Zero to IT-Ready, Extension track): Windows Server — evaluation ISO, the install shape, and roles as the job menu (AD DS, DNS, DHCP, file, IIS). The first-server story: one box, four roles, one admin. ISO downloading in the background. The directory comes first because identity comes first. Names matter: Windows Server install, Roles & features, The evaluation lab are working words now, not just definitions. If you remember one line: The Extension opens on the machine at the heart of company IT. Which role would you give a company’s first server — and why?',
        direct:
          'Extension track, day 1: Windows Server install and server roles. Free 180-day evaluation, Server Manager, and the job menu — AD DS first, because identity is the first job. Uneek Academy’s Zero to IT-Ready. The skill added today: install Windows Server in a VM and name the roles a company’s first server usually takes on. Do this today: Download the Windows Server evaluation ISO and START the VM install in the background. If you remember one line: The Extension opens on the machine at the heart of company IT. Which role would you give a company’s first server — and why?',
        story:
          'A 20-person company’s first real server did four jobs on day one: logins, shares, printing, DNS/DHCP. Day 43 of Uneek Academy’s Zero to IT-Ready course. One box, four roles, one admin. The consolidation story is exactly what “junior sysadmin” means. My try-on: Download the Windows Server evaluation ISO and START the VM install in the background. Names matter: Windows Server install, Roles & features, The evaluation lab are working words now, not just definitions. If you remember one line: The Extension opens on the machine at the heart of company IT. Which role would you give a company’s first server — and why?',
      },
    },
  },
  {
    id: 'it-d44',
    month: 4,
    week: 7,
    day: 44,
    dayIndex: 44,
    type: 'reading',
    title: 'Active Directory: Domains, Users, Groups & OUs',
    duration: '30 min',
    summary:
      'By the end you can explain the directory’s structure — domains, OUs, groups — and narrate the account lifecycle that runs every help desk.',
    concepts: ['Domains & OUs', 'Users & groups', 'The account lifecycle'],
    reflection:
      'Why do permissions attach to groups rather than users? One line — the golden rule, from week 1, at company scale.',
    tryOn:
      'The account lifecycle aloud, five beats: create user → place in OU → add to groups → permissions follow → verify by logging in. Then the leaver version: disable → remove access → document. Both scripts, spoken.',
    cards: [
      {
        kind: 'hook',
        body: 'Active Directory is the company’s ID-card system — and today you learn to run it: the boxes, the people, and the lifecycle.',
      },
      {
        kind: 'text',
        title: 'Domains & OUs (the filing system)',
        body: 'A DOMAIN is a security boundary with its own user database (company.local). ORGANISATIONAL UNITS (OUs) are folders inside it — by department, location, or function — and the unit you apply POLICY to. The domain controller holds the database; additional DCs replicate it for safety. Forests and trees exist for large companies; you need their names, not their complexity.',
      },
      {
        kind: 'definition',
        title: 'Users & groups (the golden rule at scale)',
        body: 'Users are created with usernames, passwords, and properties (department, manager — the help desk searches these). GROUPS carry permissions: security groups for access, distribution lists for email; global vs universal matters only in multi-domain setups. The golden rule from week 1 becomes gospel here: permissions to GROUPS, never individuals.',
      },
      {
        kind: 'definition',
        title: 'The account lifecycle (the help desk’s daily script)',
        body: 'JOINER: create account → OU → groups → verify login (the five beats). MOVER: change OU/groups → access follows. LEAVER: disable at the agreed hour → remove group access → document. The leaver-who-stayed story (week 5) is why the LEAVER script is non-negotiable. Automation of these scripts (PowerShell — week 9) is the sysadmin’s favourite trick.',
      },
      {
        kind: 'story',
        title: 'The OU that matched the org chart',
        body: 'A company’s AD grew messy: users in default containers, policies applied user by user. A new admin reorganised by department OU — one afternoon of dragging — and suddenly “apply this setting to all of Sales” was one policy click. The structure you choose in week one of a domain saves years of clicking.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the five-beat lifecycle ×2 (6), OU design for a three-department company drawn (8), golden-rule one-liners (4), reflection (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AD course videos 29–31 (users, groups, OUs): classcentral.com — “Manage Your Windows Infrastructure With Active Directory”',
          'Hands-on AD lab walkthrough: youtube.com watch?v=MHsI8hJmggI',
          'Microsoft Learn — Active Directory overview: learn.microsoft.com — search “Active Directory domain services”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Group Policy is applied to…',
        options: [
          'OUs — the folders that organise users and computers by purpose',
          'Individual users only',
          'The whole internet',
          'Printers',
        ],
        answer: 0,
        explanation: 'Structure saves clicking — OUs are the policy unit.',
        concept: 'Domains & OUs',
      },
      {
        kind: 'truefalse',
        question: 'A leaver’s account should be disabled at the agreed hour and the removal documented.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The leaver script — non-negotiable since week 5’s story.',
        concept: 'The account lifecycle',
      },
      {
        kind: 'scenario',
        question: 'The new-employee five-beat script runs in this order: …',
        options: [
          'Create user → place in OU → add to groups → permissions follow → verify login',
          'Groups → user → login → OU → permissions',
          'Login → create → document → groups → OU',
          'Permissions → groups → user → OU → login',
        ],
        answer: 0,
        explanation: 'The help desk’s daily script — speak it until smooth.',
        concept: 'The account lifecycle',
      },
    ],
    share: {
      hook: 'The company’s ID-card system — boxes, people, and lifecycles.',
      question: 'How would you structure the OUs for a company you know?',
      posts: {
        reflective:
          'Day 44 of Uneek Academy’s Zero to IT-Ready (Extension): Active Directory structure — domains, OUs as the policy unit, groups carrying permissions (the golden rule at scale), and the joiner/mover/leaver lifecycle. Drew an OU design for a three-department company. The OU-matched-org-chart story: structure saves years of clicking. Today’s promise, kept: explain the directory’s structure — domains, OUs, groups — and narrate the account lifecycle that runs every help desk. Today’s working words: Domains & OUs, Users & groups, The account lifecycle — used, not just defined. How would you structure the OUs for a company you know?',
        direct:
          'Day 44 of Uneek Academy’s IT course: Active Directory — domains, users, groups, OUs. Permissions to groups, policy to OUs, and the joiner/mover/leaver scripts that run every help desk. Tomorrow I apply policy for real. What I can now do after today: explain the directory’s structure — domains, OUs, groups — and narrate the account lifecycle that runs every help desk. Today’s working words: Domains & OUs, Users & groups, The account lifecycle — used, not just defined. The short version: The company’s ID-card system — boxes, people, and lifecycles. How would you structure the OUs for a company you know?',
        story:
          'A company’s AD grew messy — users everywhere, policy user by user. One admin reorganised by department OU in an afternoon. Day 44 of Uneek Academy’s Zero to IT-Ready course. “Apply to all of Sales” became one click. Structure saves years. Today’s promise, kept: explain the directory’s structure — domains, OUs, groups — and narrate the account lifecycle that runs every help desk. My try-on: The account lifecycle aloud, five beats: create user → place in OU → add to groups → permissions follow → verify by logging in. How would you structure the OUs for a company you know?',
      },
    },
  },
  {
    id: 'it-d45',
    month: 4,
    week: 7,
    day: 45,
    dayIndex: 45,
    type: 'video',
    video: {
      youtubeId: 'elnE9wmvlTE',
      title: 'How to make and apply group policies in a domain',
      by: 'Windows Server lab demos',
      note: 'Group Policy created and applied, step by step — the control panel of the whole domain.',
    },
    title: 'DNS & DHCP on Windows Server, and Group Policy',
    duration: '30 min',
    summary:
      'By the end you can say how DNS and DHCP run inside a Windows domain and what a Group Policy object does to a room of machines.',
    concepts: ['AD-integrated DNS', 'Windows DHCP', 'Group Policy objects'],
    reflection:
      'What is the difference between a setting changed on ONE PC and the same setting pushed by GPO? One line — it is the difference between a fix and a policy.',
    tryOn:
      'The GPO story aloud: “an admin creates a GPO, links it to an OU, and every computer in that OU receives the setting at next login — no touching the machines”. Two tellings: technical, and for your grandmother.',
    cards: [
      {
        kind: 'hook',
        body: 'The domain runs on two servants you already know — DNS and DHCP — wearing Windows clothes. And Group Policy is the remote control for a whole building.',
      },
      {
        kind: 'text',
        title: 'AD-integrated DNS (the directory’s address book)',
        body: 'A Windows domain DEPENDS on DNS: clients find the domain controller by looking up special records (_ldap._tcp…). AD-integrated DNS stores those records inside the directory itself — replicated with it, secured with it. Break DNS in a domain and logins break with it. Week 3’s servant, promoted to king.',
      },
      {
        kind: 'definition',
        title: 'Windows DHCP (the familiar DORA, in a suit)',
        body: 'The same DORA handshake from week 3 — installed as a role, authorised in AD (so rogue servers cannot join), with SCOPES configured per subnet and RESERVATIONS for printers and servers. Authorisation is the Windows twist: only DHCP servers the directory trusts may hand out addresses. The rogue-router story (week 3) is solved by this one feature.',
      },
      {
        kind: 'definition',
        title: 'Group Policy objects (the remote control)',
        body: 'A GPO is a bundle of settings — password rules, drive mappings, desktop wallpapers, security lockdowns — LINKED to an OU and applied to its members at login/refresh. “Mapped drives for Accounting”, “no USB for interns”, “screensaver after 5 minutes” — all one GPO each. The admin’s superpower: configure once, apply to a room.',
      },
      {
        kind: 'story',
        title: 'The policy that saved a Monday',
        body: 'A company was hit by ransomware from one intern’s USB stick. Afterward, one GPO blocked USB storage across the whole domain — configured in twenty minutes. Every future intern’s stick simply did nothing. Policy is prevention at scale.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the GPO walkthrough (7), the GPO story ×2 (technical + grandmother) (7), DNS-in-a-domain explained in your own words (6), Windows DHCP vs rogue-router contrast (6), reflection (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AD course videos 32–40 (DNS, DHCP, GPO): classcentral.com — “Manage Your Windows Infrastructure With Active Directory”',
          '“Group Policy basics for beginners”: youtube.com — search “Group Policy for beginners”',
          'Microsoft Learn — GPO fundamentals: learn.microsoft.com — search “group policy overview”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In a Windows domain, clients find the domain controller through…',
        options: [
          'DNS special records — AD-integrated DNS is the directory’s address book',
          'Broadcast announcements',
          'A local hosts file',
          'DHCP option 15 only',
        ],
        answer: 0,
        explanation: 'Break DNS in a domain and logins break with it.',
        concept: 'AD-integrated DNS',
      },
      {
        kind: 'truefalse',
        question: 'Windows DHCP servers must be authorised in Active Directory — keeping rogue servers off the network.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The rogue-router story, solved by one feature.',
        concept: 'Windows DHCP',
      },
      {
        kind: 'scenario',
        question: '“Block USB storage for all interns’ machines” is best delivered by…',
        options: [
          'A GPO linked to the interns’ OU — configure once, apply to the room',
          'Visiting each laptop',
          'An email asking interns not to use USBs',
          'A firewall rule',
        ],
        answer: 0,
        explanation: 'Policy is prevention at scale.',
        concept: 'Group Policy objects',
      },
    ],
    share: {
      hook: 'The domain’s servants — and the remote control for a building.',
      question: 'Which GPO would you write first for a real company?',
      posts: {
        reflective:
          'Day 45 of Uneek Academy’s Zero to IT-Ready: DNS inside the domain (the directory’s address book — break it and logins die), Windows DHCP with AD authorisation (the rogue-router cure), and Group Policy as the remote control. The USB-ransomware story: one GPO, twenty minutes, prevention at scale. The grandmother telling worked. What I can now do after today: say how DNS and DHCP run inside a Windows domain and what a Group Policy object does to a room of machines. Today’s hands-on: The GPO story aloud: “an admin creates a GPO. Which GPO would you write first for a real company?',
        direct:
          'Day 45 of Uneek Academy’s IT course: DNS and DHCP on Windows Server + Group Policy. AD-integrated DNS, authorised scopes, and GPOs that configure once and apply to a room. This is the control panel of a company network. Today’s promise, kept: say how DNS and DHCP run inside a Windows domain and what a Group Policy object does to a room of machines. Today’s task, if you are following along: The GPO story aloud: “an admin creates a GPO. The day’s vocabulary, now mine to use: AD-integrated DNS, Windows DHCP, Group Policy objects. Which GPO would you write first for a real company?',
        story:
          'Ransomware arrived on an intern’s USB stick. Day 45 of Uneek Academy’s Zero to IT-Ready course. Afterward, one GPO blocked USB storage domain-wide — twenty minutes of configuration. Every future stick did nothing. Policy is prevention at scale. What I can now do after today: say how DNS and DHCP run inside a Windows domain and what a Group Policy object does to a room of machines. The drill I ran: The GPO story aloud: “an admin creates a GPO. Today’s working words: AD-integrated DNS, Windows DHCP, Group Policy objects — used, not just defined. Which GPO would you write first for a real company?',
      },
    },
  },
  {
    id: 'it-d46',
    month: 4,
    week: 7,
    day: 46,
    dayIndex: 46,
    type: 'interactive',
    title: 'Practice: AD Drills & the File/Web/FTP Servers',
    duration: '30 min',
    summary:
      'The domain’s vocabulary drilled, plus the file, web, and FTP roles that complete a company server.',
    concepts: ['AD terminology', 'File & web roles', 'FTP & transfers'],
    exercise:
      'Three drill sets: (1) AD TERMS MATCH — domain, OU, GPO, DC, forest, trust, security group, distinguished name… matched to definitions, two directions; (2) ROLE MATCH — “the team shares a drive” → file server; “the company website” → IIS; “designers upload big files” → FTP; “everyone logs in once” → AD DS; (3) LIFECYCLE SPEED-RUN — the joiner and leaver scripts narrated against the clock, ten beats in sixty seconds.',
    tryOn:
      'The one-breath definitions: every AD term said in one breath (“an OU is the folder you apply policy to”). Interviews collect these breaths.',
    cards: [
      {
        kind: 'hook',
        body: 'The domain’s words, the server’s remaining jobs, and the scripts at speed — the Extension’s vocabulary installed.',
      },
      {
        kind: 'list',
        title: 'The AD term deck (one-breath versions)',
        items: [
          'DOMAIN — a security boundary with its own user database.',
          'OU — the folder users live in; the unit policy applies to.',
          'GPO — a bundle of settings linked to an OU.',
          'DC — domain controller; the server holding the directory.',
          'FOREST — the collection of a company’s domains; TRUST — the bridge between them.',
          'SECURITY GROUP — the thing permissions attach to (never individuals).',
        ],
      },
      {
        kind: 'definition',
        title: 'File, web & FTP servers',
        body: 'FILE SERVER — shared folders with permissions (the bread and butter of support tickets). WEB (IIS) — the company’s sites and apps. FTP/SFTP — large file transfer (insecure FTP is legacy; SFTP over SSH is the modern habit — worth the distinction in interviews). BACKUPS (week 5’s drills) guard all three.',
      },
      {
        kind: 'story',
        title: 'The ten-beat hire',
        body: 'A candidate was asked “walk me through creating a new user”. They ran the ten beats — create, OU, groups, policy, verify — in sixty seconds, calmly. “Where did you learn that?” the interviewer asked. “I drilled the script until it was smooth.” Scripts beat knowledge under pressure.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three drill sets (22), one-breath definitions recorded for your six weakest terms (5), scores on the log sheet (3). Tomorrow’s lab uses every one of these terms for real.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AD course videos 41–50 & 79–80 (file/web/FTP roles): classcentral.com — “Manage Your Windows Infrastructure With Active Directory”',
          'PowerCert — “FTP Explained”: youtube.com — search “PowerCert FTP explained”',
          'Jeremy’s IT Lab — “FTP & TFTP | Day 43”: youtube.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: '“The design team needs to upload 2 GB files to a server.” The role: …',
        options: [
          'FTP/SFTP — file transfer service (SFTP preferred — the secure habit)',
          'DNS',
          'DHCP',
          'Print server',
        ],
        answer: 0,
        explanation: 'Role matching — the company’s needs in server words.',
        concept: 'File & web roles',
      },
      {
        kind: 'truefalse',
        question: 'Permissions attach to security groups — never to individual users.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The golden rule — gospel at domain scale.',
        concept: 'AD terminology',
      },
      {
        kind: 'scenario',
        question: '“Walk me through creating a new user” in sixty seconds. The strong answer runs…',
        options: [
          'The ten-beat script — create, OU, groups, policy, verify — calmly and in order',
          'Whatever comes to mind, in any order',
          'A disclaimer that it depends',
          'Only the password policy',
        ],
        answer: 0,
        explanation: 'Scripts beat knowledge under pressure.',
        concept: 'AD terminology',
      },
    ],
    share: {
      hook: 'The domain’s words, installed at speed.',
      question: 'Which AD term took the most repetitions to own?',
      posts: {
        reflective:
          'Day 46 of Uneek Academy’s Zero to IT-Ready: AD drills (terms matched two directions, one-breath definitions), role matching (file/IIS/FTP for real needs), and the ten-beat lifecycle speed-run. The ten-beat-hire story: scripts beat knowledge under pressure. Tomorrow the domain gets built for real. My try-on: The one-breath definitions: every AD term said in one breath (“an OU is the folder you apply policy to”). The day’s vocabulary, now mine to use: AD terminology, File & web roles, FTP & transfers. If you remember one line: The domain’s words, installed at speed. Which AD term took the most repetitions to own?',
        direct:
          'Day 46 of Uneek Academy’s IT course: practice day — Active Directory terminology, file/web/FTP roles, and the joiner/leaver scripts at speed. Vocabulary collected one breath at a time — tomorrow’s lab uses all of it. What today covered, in one line: The domain’s vocabulary drilled, plus the file, web, and FTP roles that complete a company server. Today’s task, if you are following along: The one-breath definitions: every AD term said in one breath (“an OU is the folder you apply policy to”). The short version: The domain’s words, installed at speed. Which AD term took the most repetitions to own?',
        story:
          '“Walk me through creating a new user.” Ten beats, sixty seconds, calm. Day 46 of Uneek Academy’s Zero to IT-Ready course. “Where did you learn that?” — “I drilled the script until smooth.” Today I drilled mine. The ground covered today: The domain’s vocabulary drilled, plus the file, web, and FTP roles that complete a company server. My try-on: The one-breath definitions: every AD term said in one breath (“an OU is the folder you apply policy to”). The day’s vocabulary, now mine to use: AD terminology, File & web roles, FTP & transfers. Which AD term took the most repetitions to own?',
      },
    },
  },
  {
    id: 'it-d47',
    month: 4,
    week: 7,
    day: 47,
    dayIndex: 47,
    type: 'interactive',
    title: 'Practice Lab: Build a Mini Company Domain',
    duration: '30 min',
    summary:
      'The Extension’s flagship lab: a domain controller, a joined client, users and groups, DHCP, and a shared folder — a company in miniature.',
    concepts: ['Domain build', 'Client join', 'Shares & policy'],
    exercise:
      'THE LAB (numbered, self-checked): (1) Promote your Windows Server VM to a DOMAIN CONTROLLER (AD DS + DNS roles; new forest company.local); (2) join a second VM (Windows client) to the domain; (3) create users and a security group in department OUs; (4) configure a DHCP scope (authorised) so the client gets an address; (5) create a shared folder with group-based permissions and map it. WHAT YOU SHOULD SEE: a client logging in with a domain account, receiving a DHCP address, and opening the shared folder it is permitted — while another account is denied. HINT: snapshot the DC BEFORE promoting — demotion is no fun.',
    tryOn:
      'The lab log gets a diagram today: DC, client, scope, share — one page, dated. This is the portfolio artefact that makes “I built a domain” a sentence you can defend.',
    cards: [
      {
        kind: 'hook',
        body: 'Today your VMs become a company: one directory, one joined laptop, real logins, real shares. This is the lab job ads call “a small Windows domain”.',
      },
      {
        kind: 'text',
        title: 'Why this lab is the flagship',
        body: 'Every Extension skill converges: roles (d43), the directory (d44), DNS/DHCP/policy (d45), and the scripts (d46). Building a domain end to end — and PROVING it with a denied-permission test — is the artefact that separates “studied AD” from “ran AD”. The screenshot of the denied access is the proof.',
      },
      {
        kind: 'definition',
        title: 'The proof discipline',
        body: 'Test BOTH sides of every permission: the account that SHOULD open the share opens it; the account that should NOT is denied. Positive tests only prove half the design. This both-sides habit is what auditors check and what interviewers probe — and it takes one extra minute.',
      },
      {
        kind: 'story',
        title: 'The domain in a folder',
        body: 'One learner kept this lab’s log — promotion steps, join, users, scope, share, denied-test — as a single dated folder. Three weeks later an interviewer asked “have you ever built a domain?” and received that folder. “Most candidates describe one,” the manager said. “You showed one.”',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the lab (22): promote, join, users/groups, DHCP, share + both-sides test. Diagram + screenshots filed (5), restore-in-theory noted from the snapshot habit (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AD course videos 29–31 + 79–80 (the lab’s steps): classcentral.com — “Manage Your Windows Infrastructure With Active Directory”',
          'Josh Madakor’s AD lab project: youtube.com watch?v=MHsI8hJmggI',
          'Microsoft Learn — deploy a small AD forest: learn.microsoft.com — search “deploy Active Directory lab”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Before promoting a server to a domain controller, the safety habit is…',
        options: [
          'Take a VM snapshot — demotion is no fun',
          'Buy a second licence',
          'Email the team',
          'Defragment the disk',
        ],
        answer: 0,
        explanation: 'The snapshot habit, at domain scale.',
        concept: 'Domain build',
      },
      {
        kind: 'truefalse',
        question: 'Testing a share means proving BOTH sides — the permitted account opens it and the unpermitted one is denied.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Positive tests prove half the design.',
        concept: 'Shares & policy',
      },
      {
        kind: 'scenario',
        question: 'The lab’s shared folder opens for everyone. The fix in golden-rule terms: …',
        options: [
          'Permissions to the security group, not “Everyone” — then re-run the both-sides test',
          'Bigger disk space',
          'A new GPO wallpaper',
          'Reinstall the client',
        ],
        answer: 0,
        explanation: 'The golden rule — enforced by the denied test.',
        concept: 'Shares & policy',
      },
    ],
    share: {
      hook: 'Today your VMs become a company.',
      question: 'What did the denied-account test prove about your design?',
      posts: {
        reflective:
          'Lab day (Uneek Academy’s Zero to IT-Ready, Extension): built a mini company domain — DC promoted, client joined, users and groups in OUs, authorised DHCP, a share with group permissions and BOTH-SIDES tests. Snapshot before promotion. The domain-in-a-folder story: “most candidates describe a domain; you showed one.” My folder exists. What today covered, in one line: The Extension’s flagship lab: a domain controller, a joined client, users and groups, DHCP, and a shared folder — a company in miniature. If you remember one line: Today your VMs become a company. What did the denied-account test prove about your design?',
        direct:
          'Built a small Windows domain today: domain controller, joined client, AD users and groups, DHCP, shared folder with tested permissions — in free VMs. Uneek Academy’s Zero to IT-Ready, Extension track. This is the flagship artefact of the course. What today covered, in one line: The Extension’s flagship lab: a domain controller, a joined client, users and groups, DHCP, and a shared folder — a company in miniature. Names matter: Domain build, Client join, Shares & policy are working words now, not just definitions. The short version: Today your VMs become a company. What did the denied-account test prove about your design?',
        story:
          'One learner kept their domain lab as a single dated folder. At interview: “have you ever built a domain?” — the folder answered. Day 47 of Uneek Academy’s Zero to IT-Ready course. “Most candidates describe one. You showed one.” What today covered, in one line: The Extension’s flagship lab: a domain controller, a joined client, users and groups, DHCP, and a shared folder — a company in miniature. The day’s vocabulary, now mine to use: Domain build, Client join, Shares & policy. If you remember one line: Today your VMs become a company. What did the denied-account test prove about your design?',
      },
    },
  },
  {
    id: 'it-d48',
    month: 4,
    week: 7,
    day: 48,
    dayIndex: 48,
    type: 'interactive',
    title: 'Game Day: Domain & Permission Puzzles',
    duration: '30 min',
    summary:
      'Windows Server week at game speed: OU placement puzzles, permission inheritance races, and GPO mystery rounds.',
    concepts: ['Directory reflexes', 'Permission logic', 'Policy thinking'],
    exercise:
      'Three games: (1) OU PLACEMENT — user cards (“new intern in Sales”, “the CEO”, “a shared meeting-room PC”) sorted into an OU tree with policy notes, five seconds each; (2) PERMISSION RACES — effective-access puzzles (“group A: read, group B: write, user in both…”) solved aloud; (3) GPO MYSTERY — “every intern’s desktop changed overnight” — name the cause and the GPO in three questions.',
    tryOn:
      'Game rule: every permission answer names the GROUP first (“the Sales group gets read because…”). Groups-first speech is the golden rule in your mouth.',
    cards: [
      {
        kind: 'hook',
        body: 'The directory under playful pressure: where people go, who gets what, and why the desktops changed. Reflexes for the room where AD lives.',
      },
      {
        kind: 'list',
        title: 'GPO mystery deck (sample cases)',
        items: [
          '“All interns lost USB access overnight” → GPO on the interns’ OU.',
          '“Sales drives disappeared” → drive-map GPO mislinked to the wrong OU.',
          '“One OU’s screensaver locks at 5 minutes, the rest do not” → link scope — policy follows the OU.',
          '“A policy will not apply” → group filtering, or the object not in the OU at all.',
        ],
      },
      {
        kind: 'text',
        title: 'Why puzzle the directory',
        body: 'AD work is pattern recognition at speed: OU here, group there, policy somewhere. The puzzles compress the reasoning into seconds — and the laughter at a wrong placement locks the inheritance rule in for good. Interviews use exactly these mysteries: “the interns’ desktops changed — what happened?”',
      },
      {
        kind: 'story',
        title: 'The mystery round that got the job',
        body: 'An interview’s technical round was one mystery: “a user’s mapped drives vanished after a reorganisation”. The candidate asked three questions — which OU, which GPO, which groups — and named the mislinked drive-map policy. The interviewer stopped early: “you asked exactly the right three.” The game deck had rehearsed the questions.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, two rounds each (22), wrong answers re-spoken groups-first (5), scores logged (3). This deck joins the olympiad in week 10.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'GPO & OU references from d45–d46 — the deck’s source',
          'Microsoft Learn — GPO processing order: learn.microsoft.com — search “Group Policy processing”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A GPO linked to an OU applies to…',
        options: [
          'The users and computers inside that OU',
          'Everyone in the domain always',
          'The domain controller only',
          'The internet',
        ],
        answer: 0,
        explanation: 'Policy follows the OU — the mystery deck’s key.',
        concept: 'Policy thinking',
      },
      {
        kind: 'truefalse',
        question: 'When answering permission questions, the game rule is to name the GROUP first.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Groups-first speech — the golden rule in your mouth.',
        concept: 'Permission logic',
      },
      {
        kind: 'scenario',
        question: '“All interns lost USB access overnight.” Three questions in, the cause is…',
        options: [
          'A GPO on the interns’ OU — configured by someone with prevention in mind',
          'A Windows update',
          'The interns’ hardware failing',
          'Coincidence',
        ],
        answer: 0,
        explanation: 'Policy is prevention at scale — sometimes it surprises.',
        concept: 'Directory reflexes',
      },
    ],
    share: {
      hook: 'Where people go, who gets what, and why the desktops changed.',
      question: 'Which mystery round taught you the most?',
      posts: {
        reflective:
          'Game day, week 7 of Uneek Academy’s Zero to IT-Ready: OU placement puzzles, permission inheritance races, and GPO mysteries (“the interns’ desktops changed — three questions to the cause”). The groups-first rule locked in the golden rule in speech. The mystery-round-that-got-the-job story: the right three questions beat the right answer. Today’s territory, mapped: Windows Server week at game speed: OU placement puzzles, permission inheritance races, and GPO mystery rounds. Names matter: Directory reflexes, Permission logic, Policy thinking are working words now, not just definitions. The short version: Where people go, who gets what, and why the desktops changed. Which mystery round taught you the most?',
        direct:
          'Day 48 of Uneek Academy’s IT course: game day — domain puzzles. OU sorting, effective-access races, GPO mysteries at three questions each. AD at reflex speed — and the deck joins the week-10 olympiad. The ground covered today: Windows Server week at game speed: OU placement puzzles, permission inheritance races, and GPO mystery rounds. Today’s task, if you are following along: Game rule: every permission answer names the GROUP first (“the Sales group gets read because…”). If you remember one line: Where people go, who gets what, and why the desktops changed. Which mystery round taught you the most?',
        story:
          'An interview’s technical round was one mystery: mapped drives vanished. Three questions — which OU, which GPO, which groups — and the mislinked policy named. Day 48 of Uneek Academy’s Zero to IT-Ready course. “You asked exactly the right three.” The game deck rehearsed those questions. Today’s hands-on: Game rule: every permission answer names the GROUP first (“the Sales group gets read because…”). The day’s vocabulary, now mine to use: Directory reflexes, Permission logic, Policy thinking. If you remember one line: Where people go, who gets what, and why the desktops changed. Which mystery round taught you the most?',
      },
    },
  },
  {
    id: 'it-d49',
    month: 4,
    week: 7,
    day: 49,
    dayIndex: 49,
    type: 'review',
    title: 'Week 7 Recap: The Domain Is Yours',
    duration: '30 min',
    summary:
      'Five ideas: Windows Server, AD structure, DNS/DHCP/GPO, the file and web roles, and the mini-domain lab. The company’s identity system is no longer a black box.',
    concepts: ['Week 7 synthesis'],
    tryOn:
      'Show the domain lab to someone — walk them through the login, the share, and the denied account. Three minutes. Then file the domain-in-a-folder artefact.',
    reviewTopics: [
      'Windows Server — install & roles',
      'AD — domains, OUs, groups, lifecycle',
      'DNS, DHCP & Group Policy in the domain',
      'File, web, FTP roles',
      'The mini company domain lab',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Three weeks of Extension to go: cloud, automation, capstone. But first — the domain, built and proven, is in your hands.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Windows Server — roles as the job menu (d43)',
          'AD structure — OUs, groups, the lifecycle (d44)',
          'The servants — AD DNS, authorised DHCP (d45)',
          'Policy — GPO as the remote control (d45–d46)',
          'The build — domain, client, share, both-sides test (d47)',
        ],
      },
      {
        kind: 'text',
        title: 'The domain in one sentence',
        body: 'One identity, many machines — structured by purpose, policed by groups, proven by tests.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The show-and-tell, portfolio filing, and your one confusing thing — week 8 lifts everything into the cloud.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your domain-in-a-folder — artefact #6, dated and defensible',
          'The AD course playlist continues as the depth shelf: classcentral.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The domain, in one sentence, is…',
        options: [
          'One identity, many machines — structured by purpose, policed by groups, proven by tests',
          'A server that manages logins and policies for a company',
          'The directory database of users and computers',
          'Group Policy applied across an organisation',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 7 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your mini-domain lab (with the denied-account proof) is the course’s flagship artefact so far.',
        options: ['True', 'False'],
        answer: 0,
        explanation: '“You showed one” — artefact #6.',
        concept: 'Week 7 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks what Active Directory is now that you have built one. The honest answer mentions…',
        options: [
          'The ID-card system, the OUs you drew, and the denied test you ran',
          'Wikipedia’s definition',
          'That it is complicated',
          'A Microsoft product they would not understand',
        ],
        answer: 0,
        explanation: 'Built things explain themselves.',
        concept: 'Week 7 synthesis',
      },
    ],
    share: {
      hook: 'The domain, built and proven, is in your hands.',
      question: 'What is your one confusing thing heading into cloud week?',
      posts: {
        reflective:
          'Week 7 recap (Uneek Academy’s Zero to IT-Ready, Extension): Windows Server roles, AD structure and lifecycles, DNS/DHCP/GPO in the domain, and the mini company domain — built, logged, and proven with the denied-account test. Showed it to my study partner. “One identity, many machines.” The black box is opened. Today’s territory, mapped: Five ideas: Windows Server, AD structure, DNS/DHCP/GPO, the file and web roles, and the mini-domain lab. Today’s hands-on: Show the domain lab to someone — walk them through the login, the share, and the denied account. What is your one confusing thing heading into cloud week?',
        direct:
          'Week 7 done (Zero to IT-Ready): the Windows domain — installed, joined, policed, shared, tested. Free VMs, real skills, folder-shaped evidence. Week 8: cloud fundamentals — AWS, Azure, and the shared responsibility line. Today’s territory, mapped: Five ideas: Windows Server, AD structure, DNS/DHCP/GPO, the file and web roles, and the mini-domain lab. Do this today: Show the domain lab to someone — walk them through the login, the share, and the denied account. The short version: The domain, built and proven, is in your hands. What is your one confusing thing heading into cloud week?',
        story:
          'Tonight my domain logged in a client, served a share, and denied the wrong account — all watched by a friend I narrated it to. Week 7 of Uneek Academy’s Zero to IT-Ready course. The company’s identity system is no longer a black box. The ground covered today: Five ideas: Windows Server, AD structure, DNS/DHCP/GPO, the file and web roles, and the mini-domain lab. Today’s working words: Week 7 synthesis — used, not just defined. The short version: The domain, built and proven, is in your hands. What is your one confusing thing heading into cloud week?',
      },
    },
  },
];
