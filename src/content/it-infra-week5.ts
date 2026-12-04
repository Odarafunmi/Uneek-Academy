import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 5 (fully seeded).
 * Servers and systems: Linux, Windows Server basics, virtualization, backup.
 */
export const itInfraWeek5: Lesson[] = [
  {
    id: 'it-d29',
    month: 3,
    week: 5,
    day: 29,
    dayIndex: 29,
    type: 'video',
    video: {
      youtubeId: 'UfUn9c6Tmvo',
      title: 'Linux Command-Line Interface Tutorial #001 — intro, pwd, ls, cd',
      by: 'Tutorial Linux CLI',
      note: 'First steps in the terminal that runs most of the internet — navigation, files, and calm.',
    },
    title: 'Linux Basics: The Command Line, Files & Permissions',
    duration: '30 min',
    summary:
      'By the end you can walk around a Linux filesystem with five commands and say who may read or write a file.',
    concepts: ['The filesystem tree', 'Core commands', 'Users & permissions'],
    reflection:
      'Why do servers run without screens? One line — the answer explains why command lines survived touchscreens.',
    tryOn:
      'Ten mouseless minutes in a Linux terminal (your VM, webminal.org, or WSL): pwd, ls -la, cd into a folder, cd .., mkdir practice, touch notes.txt, cat notes.txt. The discomfort is the lesson — it fades exactly at fluency.',
    cards: [
      {
        kind: 'hook',
        body: 'Behind most of the internet there is a Linux terminal. Today you take your first steps into the room where servers live.',
      },
      {
        kind: 'text',
        title: 'The filesystem tree',
        body: 'Everything is a file in one tree, rooted at /. Home directories under /home; configuration under /etc; logs under /var/log; programs under /usr/bin. pwd says where you are; ls lists what is here (ls -la shows hidden files); cd moves. No C: drive — just root. The tree is the map.',
      },
      {
        kind: 'definition',
        title: 'Core commands (the first seven)',
        body: 'pwd (where am I?) · ls -la (what is here?) · cd / cd .. / cd ~ (move) · mkdir (make a folder) · touch (make a file) · cat (read a file) · man (the manual — press q to quit). Seven commands walk any Linux machine on earth. Linux is also where “everything is a file” becomes real: settings, devices, logs — all readable.',
      },
      {
        kind: 'definition',
        title: 'Users & permissions (Linux edition)',
        body: 'Each file has an OWNER and a GROUP, with permissions: read (r), write (w), execute (x) — shown by ls -l as rwxr-xr-x (owner/group/others). The sudo command runs things AS ADMIN (“superuser do” — with great power…). The same group-based logic as week 1’s Windows lesson — the words just wear different clothes.',
      },
      {
        kind: 'story',
        title: 'The screenless server',
        body: 'A new hire asked where the server’s monitor was. There is none — the machine lives in a rack, headless, managed over a network. The first week was seven commands. The monitor was never needed. The terminal is not nostalgia; it is the server’s only face.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the CLI intro (6), the ten mouseless minutes ×2 (10), seven commands from memory (4), permission reading (ls -l outputs decoded ×3) (7), reflection (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Linux Journey — free interactive lessons: linuxjourney.com',
          'freeCodeCamp — “Introduction to Linux” full course (use chapters 1–2): youtube.com watch?v=sWbUDq4S6Y8',
          'Practice in-browser: webminal.org',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Which command shows your current directory in Linux?',
        options: ['pwd', 'ls', 'cd', 'whoami'],
        answer: 0,
        explanation: 'Print working directory — “where am I?”.',
        concept: 'The filesystem tree',
      },
      {
        kind: 'truefalse',
        question: 'ls -l shows file permissions — who may read, write, or execute.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'rwxr-xr-x — owner, group, others. The code of access.',
        concept: 'Users & permissions',
      },
      {
        kind: 'scenario',
        question: 'A command needs administrator rights. The Linux way: …',
        options: ['Prefix it with sudo — run as the superuser', 'Reboot into safe mode', 'Ask the file owner', 'Use chmod'],
        answer: 0,
        explanation: '“Superuser do” — with great power comes a password prompt.',
        concept: 'Users & permissions',
      },
    ],
    share: {
      hook: 'Behind most of the internet there is a Linux terminal. Today you walked in.',
      question: 'What felt strangest about ten minutes without a mouse?',
      posts: {
        reflective:
          'Day 29 of Uneek Academy’s Zero to IT-Ready: Linux basics — the tree rooted at /, seven commands (pwd, ls -la, cd, mkdir, touch, cat, man), and permissions as rwxr-xr-x. Ten mouseless minutes twice. The screenless-server story: the terminal is the server’s only face — and it took 30 minutes to start speaking to it. What I can now do after today: walk around a Linux filesystem with five commands and say who may read or write a file. The day’s vocabulary, now mine to use: The filesystem tree, Core commands, Users & permissions. What felt strangest about ten minutes without a mouse?',
        direct:
          'Day 29 of Uneek Academy’s IT course: Linux fundamentals. The filesystem tree, seven commands to walk any server, users and permissions in rwx form, and sudo. Most of the internet runs on this — and it started with pwd. The outcome is concrete — walk around a Linux filesystem with five commands and say who may read or write a file. The day’s vocabulary, now mine to use: The filesystem tree, Core commands, Users & permissions. The short version: Behind most of the internet there is a Linux terminal. What felt strangest about ten minutes without a mouse?',
        story:
          'A new hire asked where the server’s monitor was. Day 29 of Uneek Academy’s Zero to IT-Ready course. There is none — headless, managed over a network, its only face a terminal. First week on the job: seven commands. Today I learned them. The skill added today: walk around a Linux filesystem with five commands and say who may read or write a file. Today’s hands-on: Ten mouseless minutes in a Linux terminal : pwd. Names matter: The filesystem tree, Core commands, Users & permissions are working words now, not just definitions. What felt strangest about ten minutes without a mouse?',
      },
    },
  },
  {
    id: 'it-d30',
    month: 3,
    week: 5,
    day: 30,
    dayIndex: 30,
    type: 'reading',
    title: 'Linux Administration: Packages, Networking & SSH',
    duration: '30 min',
    summary:
      'By the end you can install software on Linux, check its network settings, and explain what SSH is for.',
    concepts: ['Package managers', 'Linux networking', 'SSH — the remote door'],
    reflection:
      'Why is SSH called “the remote door” — and why does the whole internet guard it carefully? One line.',
    tryOn:
      'In your Linux VM: run apt list --installed | head (or the equivalent for your distro), then ip addr, then read /etc/hosts with cat. Three commands, three worlds: software, network, names.',
    cards: [
      {
        kind: 'hook',
        body: 'Linux servers are managed from far away, updated in seconds, and reconfigured without a screen. Today: the three admin skills that make that possible.',
      },
      {
        kind: 'text',
        title: 'Package managers (software by the shelf)',
        body: 'Linux installs software from curated REPOSITORIES: apt (Ubuntu/Debian), dnf (Fedora), yum (older Red Hat). sudo apt update refreshes the shelf; sudo apt install nginx adds a package. No hunting installers — one command, trusted source, repeatable. “What is installed?” is answered the same way: apt list --installed.',
      },
      {
        kind: 'definition',
        title: 'Linux networking',
        body: 'ip addr shows addresses (the Linux ipconfig); ip route shows the routing table (week 4, again!); /etc/hosts maps names locally before DNS; the config increasingly lives in netplan/NetworkManager files under /etc. The same three questions apply — address? gateway? who answers names? — the tools just wear penguin clothes.',
      },
      {
        kind: 'definition',
        title: 'SSH — the remote door',
        body: 'SSH (Secure Shell, port 22) is the encrypted terminal into a remote machine: ssh user@server. It replaces “walk to the server room” with “type from anywhere” — and it is the most guarded door in infrastructure: keys over passwords, no root login, fail2ban for the brute-force bots that knock all day. If you learn ONE remote tool, this is it.',
      },
      {
        kind: 'list',
        title: 'The admin trio',
        items: [
          'apt / dnf — install and update software from trusted shelves.',
          'ip addr / ip route — the network in Linux words.',
          'ssh user@server — the encrypted remote terminal (port 22).',
          'Bonus: systemctl status nginx — the service check you will use all week.',
        ],
      },
      {
        kind: 'story',
        title: 'The 3am door',
        body: 'A company’s SSH was open to the internet with password login. The brute-force logs showed 40,000 attempts a night. One key-based login change and a firewall rule later: silence. The remote door is a superpower — and guarding it is the first sysadmin habit.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and annotate (10), the three admin commands in your VM (8), SSH explained to a mirror including the guard habits (7), apt-vs-download one-liners (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'freeCodeCamp — “Introduction to Linux” (packages & networking chapters): youtube.com watch?v=sWbUDq4S6Y8',
          'SSH crash course: youtube.com — search “SSH crash course beginners” (e.g. NetworkChuck “you need to learn SSH”)',
          'Linux Journey — permissions & packages: linuxjourney.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'On Ubuntu, the command to install nginx is…',
        options: ['sudo apt install nginx', 'install nginx', 'yum add nginx', 'nginx --get'],
        answer: 0,
        explanation: 'Software by the shelf — one trusted command.',
        concept: 'Package managers',
      },
      {
        kind: 'truefalse',
        question: 'SSH runs on port 22 and gives an encrypted terminal into a remote machine.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The remote door — guarded like one.',
        concept: 'SSH — the remote door',
      },
      {
        kind: 'scenario',
        question: 'A server’s SSH shows thousands of failed login attempts in the logs. The hardening response: …',
        options: [
          'Key-based auth, no root login, firewall/fail2ban — guard the door',
          'Change the SSH port and hope',
          'Disable SSH entirely',
          'Nothing — bots always knock',
        ],
        answer: 0,
        explanation: 'The 3am door — the first sysadmin habit.',
        concept: 'SSH — the remote door',
      },
    ],
    share: {
      hook: 'Managed from far away, updated in seconds, without a screen.',
      question: 'Which of the admin trio will you use first — apt, ip, or ssh?',
      posts: {
        reflective:
          'Day 30 of Uneek Academy’s Zero to IT-Ready: Linux administration — apt shelves, ip addr/route (the penguin ipconfig), and SSH as the guarded remote door. Ran all three in my VM. The 3am door story: 40,000 brute-force knocks a night, silenced by keys and one firewall rule. The same three questions — address, gateway, names — in new clothes. Today’s hands-on: In your Linux VM: run apt list --installed | head (or the equivalent for your distro), then ip addr, then read /etc/hosts with cat. Which of the admin trio will you use first — apt, ip, or ssh?',
        direct:
          'Day 30 of Uneek Academy’s IT course: Linux admin basics. Package managers (sudo apt install…), networking commands, and SSH on port 22 — the encrypted remote terminal every sysadmin lives in. Guard the door: keys over passwords. Today’s promise, kept: install software on Linux, check its network settings, and explain what SSH is for. The day’s vocabulary, now mine to use: Package managers, Linux networking, SSH — the remote door. If you remember one line: Managed from far away, updated in seconds, without a screen. Which of the admin trio will you use first — apt, ip, or ssh?',
        story:
          'A company’s SSH logged 40,000 failed logins a night — password auth open to the internet. Day 30 of Uneek Academy’s Zero to IT-Ready course. Keys, no root login, one firewall rule: silence. The remote door is a superpower; guarding it is a habit. My try-on: In your Linux VM: run apt list --installed | head (or the equivalent for your distro), then ip addr, then read /etc/hosts with cat. The day’s vocabulary, now mine to use: Package managers, Linux networking, SSH — the remote door. Which of the admin trio will you use first — apt, ip, or ssh?',
      },
    },
  },
  {
    id: 'it-d31',
    month: 3,
    week: 5,
    day: 31,
    dayIndex: 31,
    type: 'video',
    video: {
      youtubeId: 'Rgu8Nug5PCo',
      title: 'What is a Server and Server Types Explained for Beginners',
      by: 'CompTIA A+ training',
      note: 'Servers vs desktops, and the roles a server can play — the machines behind every service.',
    },
    title: 'Servers, Windows Server & Active Directory Basics',
    duration: '30 min',
    summary:
      'By the end you can say what makes a server a server, name the common server roles, and explain what Active Directory is for.',
    concepts: ['Servers & roles', 'Windows Server', 'Active Directory basics'],
    reflection:
      'Why do companies run their own servers instead of using the cloud for everything? One line — and it is a real interview question.',
    tryOn:
      'The role hunt: name five server roles (file, print, web, DNS/DHCP, directory) and match each to a company need out loud. Then narrate the new-employee story from memory: account → groups → permissions → policy → login.',
    cards: [
      {
        kind: 'hook',
        body: 'A server is not a mysterious machine. It is a computer with a job — and today you meet the jobs.',
      },
      {
        kind: 'text',
        title: 'Servers & roles',
        body: 'What makes a SERVER: hardware built for uptime (ECC memory, redundant power), an OS tuned for services (Windows Server, Linux), and no keyboard/monitor needed — it serves OTHERS over the network. ROLES: FILE server (shared storage), PRINT server, WEB server, DNS/DHCP (week 3’s servants, hosted deliberately), and DIRECTORY server (identity — the next card). One machine can wear many hats.',
      },
      {
        kind: 'definition',
        title: 'Windows Server',
        body: 'Windows Server is Windows built for the back office: roles and features instead of apps, management by Server Manager / PowerShell, and the licence model companies know. It runs file shares, DNS, DHCP, web (IIS), and — the headline role — Active Directory. Even if your future runs Linux, you WILL meet Windows Server; its evaluation ISOs are free for labs.',
      },
      {
        kind: 'definition',
        title: 'Active Directory basics (identity as infrastructure)',
        body: 'Active Directory (AD) is the company’s ID CARD SYSTEM: a database of USERS, GROUPS, and COMPUTERS, with GROUP POLICY pushing rules to them. One login, everywhere. The help desk lives in it: create accounts, reset passwords, add to groups. Almost every support job lists AD for this reason — we build one for real in week 7.',
      },
      {
        kind: 'story',
        title: 'The leaver who stayed',
        body: 'An employee left on Friday; their account stayed active and their VPN worked all weekend. The audit finding wrote itself. The fix was not technology but process: a leaver checklist that disables the account at 5pm. Identity is infrastructure — its failures are quiet until they are loud.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the server guide (6), role matching ×5 (7), the new-employee story ×2 aloud (6), Windows Server vs Windows 10 one-liners (5), reflection + “why run your own servers?” (6).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Windows Server & AD playlists (free): classcentral.com — search “Manage Your Windows Infrastructure With Active Directory” and “Windows Server Administration Full Course”',
          'Hands-on AD lab preview: youtube.com watch?v=MHsI8hJmggI',
          'Microsoft Learn — what is Active Directory?: learn.microsoft.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The core job of a domain controller (Active Directory) is…',
        options: [
          'Authenticating users and enforcing policy — the identity heart',
          'Hosting the company website',
          'Assigning IP addresses',
          'Storing backups',
        ],
        answer: 0,
        explanation: 'Identity as infrastructure.',
        concept: 'Active Directory basics',
      },
      {
        kind: 'truefalse',
        question: 'A server differs from a desktop mainly by being built and configured to serve other machines over the network.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Uptime hardware, service OS, no screen needed.',
        concept: 'Servers & roles',
      },
      {
        kind: 'scenario',
        question: 'A new employee starts Monday. The account story begins with…',
        options: [
          'The account created in Active Directory, then groups, then permissions follow',
          'A new laptop unboxed',
          'An email address created',
          'A security badge',
        ],
        answer: 0,
        explanation: 'The five-beat story — the help desk’s daily script.',
        concept: 'Active Directory basics',
      },
    ],
    share: {
      hook: 'A server is not mysterious. It is a computer with a job.',
      question: 'Which server role would you want to manage first?',
      posts: {
        reflective:
          'Day 31 of Uneek Academy’s Zero to IT-Ready: servers — uptime hardware, service OS, roles (file, print, web, DNS/DHCP, directory). Windows Server as the back-office OS, and Active Directory as the company’s ID-card system. The leaver-who-stayed story: identity failures are quiet until loud. Week 7 I build a domain for real. What I can now do after today: say what makes a server a server, name the common server roles, and explain what Active Directory is for. The day’s vocabulary, now mine to use: Servers & roles, Windows Server, Active Directory basics. Which server role would you want to manage first?',
        direct:
          'Day 31 of Uneek Academy’s IT course: servers and Active Directory basics. What makes a server a server, the common roles, and AD — one login, everywhere. Why companies still run their own servers is now a question I can answer. The mission today: The role hunt: name five server roles (file, print, web, DNS/DHCP, directory) and match each to a company need out loud. Names matter: Servers & roles, Windows Server, Active Directory basics are working words now, not just definitions. The short version: A server is not mysterious. Which server role would you want to manage first?',
        story:
          'An employee left on Friday; their account and VPN worked all weekend. Day 31 of Uneek Academy’s Zero to IT-Ready course. The audit finding wrote itself. The fix: process, not technology. Identity is infrastructure. What I can now do after today: say what makes a server a server, name the common server roles, and explain what Active Directory is for. The drill I ran: The role hunt: name five server roles (file, print, web, DNS/DHCP, directory) and match each to a company need out loud. The short version: A server is not mysterious. Which server role would you want to manage first?',
      },
    },
  },
  {
    id: 'it-d32',
    month: 3,
    week: 5,
    day: 32,
    dayIndex: 32,
    type: 'interactive',
    title: 'Practice: Command Quiz, RAID & Backup Drills',
    duration: '30 min',
    summary:
      'The systems vocabulary under drill: type-the-command prompts, RAID level matching, and backup-type scenarios.',
    concepts: ['Command recall', 'RAID levels', 'Backup strategies'],
    exercise:
      'Three drill sets: (1) TYPE-THE-COMMAND — fifteen prompts, answer typed from memory (“list files with detail”, “show my IP”, “install nginx”, “who am I”, “read the manual for grep”…), scored; (2) RAID MATCHING — RAID 0 (striping, speed, no safety), RAID 1 (mirroring), RAID 5 (striping + parity), RAID 10 (mirrors of stripes) matched to needs; (3) BACKUP SCENARIOS — full vs incremental vs differential matched to company cases (“restore one deleted file fast”, “archive for seven years”, “rebuild a whole server tonight”).',
    tryOn:
      'The 2-second rule for commands too: prompt → typed in two seconds or it goes on the redrill list. Muscle memory is today’s deliverable.',
    cards: [
      {
        kind: 'hook',
        body: 'Storage has three worries — speed, safety, and getting things BACK. Today’s drills cover all three: commands, RAID, and backups.',
      },
      {
        kind: 'list',
        title: 'RAID at a glance',
        items: [
          'RAID 0 — striping: FAST, no safety (one disk dies, all lost).',
          'RAID 1 — mirroring: SAFE, half the capacity.',
          'RAID 5 — striping + parity: balance (one disk may die); needs 3+ disks.',
          'RAID 10 — mirrors of stripes: fast AND safe; needs 4+ disks.',
          'The interview answer: RAID is NOT a backup — it is live protection against disk death.',
        ],
      },
      {
        kind: 'definition',
        title: 'Backup strategies (the 3-2-1 rule)',
        body: 'FULL (everything), INCREMENTAL (changes since the last backup of any kind — fast to make, chained to restore), DIFFERENTIAL (changes since the last FULL — faster to restore). The 3-2-1 rule: 3 copies, on 2 media types, 1 offsite. And the only backup that counts is the one you have RESTORED from — test restores are the pro habit.',
      },
      {
        kind: 'definition',
        title: 'Command recall (why it must be instant)',
        body: 'Commands at 2 seconds are tools; commands at 30 seconds are homework. The type-the-command quiz trains the gap away — the same reason subnetting got its sprint. Everything in this course that must survive pressure gets drilled at speed.',
      },
      {
        kind: 'story',
        title: 'The restore that was never tested',
        body: 'A company backed up every night for two years — and discovered at the worst moment that the backups were corrupt. The restore script had never been run. The post-mortem line became company law: “a backup you have not restored is a hope, not a plan.” Test restores, quarterly.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full drill session (22): fifteen commands typed, RAID matched, backup scenarios solved. Redrill the misses to two seconds (5), and write your own 3-2-1 plan for ONE thing you care about (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'PowerCert — “RAID Explained” and “Backup Types Explained”: youtube.com — search “PowerCert RAID”, “PowerCert backup types”',
          'The 3-2-1 backup rule: search “3-2-1 backup rule explained”',
          'Linux Journey for the command redrills: linuxjourney.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'RAID 1 provides…',
        options: [
          'Mirroring — a full safety copy on a second disk, at half the capacity',
          'Striping for speed only',
          'Parity across three disks',
          'Offsite backup',
        ],
        answer: 0,
        explanation: 'Safety first — and never call RAID a backup.',
        concept: 'RAID levels',
      },
      {
        kind: 'truefalse',
        question: 'Incremental backups store changes since the last backup of any kind; differential stores changes since the last full backup.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Fast to make vs fast to restore — the trade-off.',
        concept: 'Backup strategies',
      },
      {
        kind: 'scenario',
        question: 'A company needs to restore ONE deleted file from last Tuesday as fast as possible. The best setup: …',
        options: [
          'Frequent incrementals or differentials with a recent full — and a tested restore',
          'Monthly full backups only',
          'RAID 5',
          'A larger disk',
        ],
        answer: 0,
        explanation: 'The restore that was never tested — hopes are not plans.',
        concept: 'Backup strategies',
      },
    ],
    share: {
      hook: 'Speed, safety, and getting things back — drilled.',
      question: 'Which drill set exposed your wobbles?',
      posts: {
        reflective:
          'Day 32 of Uneek Academy’s Zero to IT-Ready: command quiz (fifteen typed), RAID matching (0/1/5/10 — speed vs safety), and backup scenarios (full/incremental/differential + the 3-2-1 rule). The never-tested-restore story: “a backup you have not restored is a hope, not a plan.” My 3-2-1 plan for my photos is written. The ground covered today: The systems vocabulary under drill: type-the-command prompts, RAID level matching, and backup-type scenarios. The day’s vocabulary, now mine to use: Command recall, RAID levels, Backup strategies. The short version: Speed, safety, and getting things back — drilled. Which drill set exposed your wobbles?',
        direct:
          'Day 32 of Uneek Academy’s IT course: systems drills — type-the-command at two seconds, RAID levels matched to needs, backup strategies to company cases. RAID is not a backup; test restores quarterly. Vocabulary that job ads assume — drilled. The ground covered today: The systems vocabulary under drill: type-the-command prompts, RAID level matching, and backup-type scenarios. Do this today: The 2-second rule for commands too: prompt → typed in two seconds or it goes on the redrill list. Today’s working words: Command recall, RAID levels, Backup strategies — used, not just defined. Which drill set exposed your wobbles?',
        story:
          'A company backed up nightly for two years — and found the backups corrupt when it mattered. Day 32 of Uneek Academy’s Zero to IT-Ready course. The restore had never been tested. The post-mortem line became law: a backup you have not restored is a hope, not a plan. What today covered, in one line: The systems vocabulary under drill: type-the-command prompts, RAID level matching, and backup-type scenarios. Names matter: Command recall, RAID levels, Backup strategies are working words now, not just definitions. The short version: Speed, safety, and getting things back — drilled. Which drill set exposed your wobbles?',
      },
    },
  },
  {
    id: 'it-d33',
    month: 3,
    week: 5,
    day: 33,
    dayIndex: 33,
    type: 'interactive',
    title: 'Practice Lab: Ubuntu Server, SSH & a Web Page',
    duration: '30 min',
    summary:
      'The systems lab: a Linux VM with a static IP, reachable by SSH, serving a web page — snapshotted as your backup.',
    concepts: ['Static IP & services', 'SSH in practice', 'Snapshots as safety'],
    exercise:
      'THE LAB (numbered, self-checked): (1) Install an Ubuntu VM (Desktop is fine) and set a STATIC IP (edit netplan or use the network settings); (2) enable SSH (sudo apt install openssh-server) and connect from the host — ssh user@vm-ip; (3) install NGINX (sudo apt install nginx) and open the VM’s IP in a browser — the welcome page must load; (4) take a VM SNAPSHOT named “nginx-clean”. WHAT YOU SHOULD SEE: the page served from the VM’s static address, an SSH session from the host, and a snapshot listed. HINT: if SSH connects but nginx does not load, check the firewall (sudo ufw status) and the VM’s IP on the right interface.',
    tryOn:
      'The closing line of the lab log: what would you do to RESTORE from the snapshot? Write the two steps before you need them. Recovery written in calm is worth ten minutes in panic.',
    cards: [
      {
        kind: 'hook',
        body: 'Today your VM becomes a real server: a fixed address, a remote door, and a web page for the world — plus the snapshot that makes it all safe to break.',
      },
      {
        kind: 'text',
        title: 'Why this exact lab',
        body: 'Static IP + SSH + a web service is the smallest possible REAL server — and the shape of every junior sysadmin task. The static address makes it findable (no DHCP surprises), SSH makes it manageable (the remote door), NGINX makes it useful (something to serve), and the snapshot makes it safe (the undo button from week 1’s VM lesson).',
      },
      {
        kind: 'definition',
        title: 'Snapshots as safety',
        body: 'A snapshot is a saved state of the VM — restore point, not backup (the distinction from yesterday’s drill). For labs it is the perfect safety: break networking on purpose tomorrow, restore in ten seconds. Professional parallels: VM snapshots in datacentres, image-based rebuilds, the “cattle not pets” philosophy.',
      },
      {
        kind: 'story',
        title: 'The three-page portfolio',
        body: 'The career-changer’s portfolio now reads: home map, IP plan, two-office design — and today’s server lab, with a screenshot of the served page and the SSH session. “Four artefacts, six weeks,” their mentor noted. “Most applicants have zero.” The lab log does the talking.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the lab (22): static IP, SSH, NGINX, snapshot — all logged. Screenshot the served page + SSH session (3), and write the restore steps (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'NGINX setup basics: nginx.org — beginner’s guide',
          'Netplan static IP examples: canonical.com — search “netplan static ip”',
          'LNX2 (Sanjeev Thiyagarajan) — Linux & NGINX walkthroughs: classcentral.com — search “Linux for Beginners NGINX”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The VM needs a static IP for this lab because…',
        options: [
          'It must stay findable — no DHCP surprises for SSH or the web page',
          'Static IPs are faster',
          'NGINX requires one by design',
          'The snapshot needs it',
        ],
        answer: 0,
        explanation: 'Findable, manageable, useful, safe — the lab’s four beats.',
        concept: 'Static IP & services',
      },
      {
        kind: 'truefalse',
        question: 'A VM snapshot is a restore point for the lab — not a substitute for real backups.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Yesterday’s distinction — snapshots are safety, backups are insurance.',
        concept: 'Snapshots as safety',
      },
      {
        kind: 'scenario',
        question: 'SSH connects fine but the nginx page will not load. First suspect: …',
        options: [
          'The firewall (ufw status) or the interface’s IP — the service is up but the road is blocked',
          'The snapshot',
          'The apt repository',
          'The disk is full',
        ],
        answer: 0,
        explanation: 'The lab’s HINT — method applied to systems.',
        concept: 'Static IP & services',
      },
    ],
    share: {
      hook: 'Today your VM becomes a real server.',
      question: 'What does your served page say — and what did the snapshot teach you?',
      posts: {
        reflective:
          'Lab day at Uneek Academy’s Zero to IT-Ready: Ubuntu with a static IP, SSH from my host, NGINX serving a real page — and a “nginx-clean” snapshot. The restore steps are written BEFORE I need them. Four portfolio artefacts now: home map, IP plan, two-office design, server lab. Most applicants have zero. Today’s territory, mapped: The systems lab: a Linux VM with a static IP, reachable by SSH, serving a web page — snapshotted as your backup. The short version: Today your VM becomes a real server. What does your served page say — and what did the snapshot teach you?',
        direct:
          'Built a real little server today: static IP, SSH remote door, NGINX web page, VM snapshot — all free tools. Uneek Academy’s Zero to IT-Ready, week 5. This is the smallest real sysadmin task — and the shape of the job. The ground covered today: The systems lab: a Linux VM with a static IP, reachable by SSH, serving a web page — snapshotted as your backup. The day’s vocabulary, now mine to use: Static IP & services, SSH in practice, Snapshots as safety. What does your served page say — and what did the snapshot teach you?',
        story:
          'The career-changer’s portfolio: home map, IP plan, two-office design, server lab. Day 33 of Uneek Academy’s Zero to IT-Ready course. “Four artefacts, six weeks,” the mentor said. “Most applicants have zero.” My page is served and snapshotted. The ground covered today: The systems lab: a Linux VM with a static IP, reachable by SSH, serving a web page — snapshotted as your backup. Today’s hands-on: The closing line of the lab log: what would you do to RESTORE from the snapshot? Write the two steps before you need them. What does your served page say — and what did the snapshot teach you?',
      },
    },
  },
  {
    id: 'it-d34',
    month: 3,
    week: 5,
    day: 34,
    dayIndex: 34,
    type: 'interactive',
    title: 'Game Day: RAID, Backup & Command Puzzles',
    duration: '30 min',
    summary:
      'Systems week at game speed: RAID roulette, restore races, and the command puzzle box.',
    concepts: ['Storage reflexes', 'Recovery thinking', 'Command speed'],
    exercise:
      'Three games: (1) RAID ROULETTE — spin scenario cards (“two disks, want safety”, “four disks, want both”, “video editing speed only”) and call the RAID level in five seconds; (2) RESTORE RACE — given three backup sets (full Sun + Mon/Wed incrementals + Thu differential), race to answer “which files restore a Tuesday deletion?”, timed; (3) COMMAND PUZZLE BOX — solve riddles with commands (“I show who is logged in…”, “I am the manual, quit me with q”…).',
    tryOn:
      'Game rule: every answer gets its WHY in one breath (“RAID 1 — mirroring, safety, half capacity”). The why survives job interviews; the label alone does not.',
    cards: [
      {
        kind: 'hook',
        body: 'Storage week’s vocabulary in play: the disks spin, the backups chain, and the commands answer before you think.',
      },
      {
        kind: 'list',
        title: 'Restore race deck (the worked case)',
        items: [
          'Full backup Sunday · incremental Mon/Wed · differential Thursday.',
          'Tuesday deletion → restore: Sunday full + Monday incremental.',
          'Thursday corruption → restore: Sunday full + Thursday differential (one set!).',
          'The moral: incrementals chain, differentials re-accumulate — know which you hold.',
        ],
      },
      {
        kind: 'text',
        title: 'Why game storage',
        body: 'RAID and backups are the topics people “kind of know” — and kind-of knowing fails at 2am during a restore. Games force precision: five seconds, one breath of why. The restore race in particular rehearses the exact thinking a real recovery demands: what do I hold, what does it cover, in what order does it stack.',
      },
      {
        kind: 'story',
        title: 'The game night that became a policy',
        body: 'A study group’s restore races exposed everyone’s blind spot on differential-vs-incremental. One member brought it to work; their manager realised the company’s backup chain had the same blind spot — and changed the schedule. A game fixed a real risk. Play is serious practice.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, two full rounds (22), every answer with its why (5), scores on the log sheet (3). The deck goes beside the ladder and the packet-race script on the wall.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'RAID & backup references from d32 — the deck’s source',
          'Command cheat for the puzzle box: linuxjourney.com & learn.microsoft.com command lists',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'RAID roulette: “four disks, want speed AND safety” spins…',
        options: ['RAID 10', 'RAID 0', 'RAID 1', 'RAID 5 only'],
        answer: 0,
        explanation: 'Mirrors of stripes — fast and safe, 4+ disks.',
        concept: 'Storage reflexes',
      },
      {
        kind: 'truefalse',
        question: 'To restore a Tuesday deletion with a Sunday full + Mon/Wed incrementals, you need the full AND Monday’s incremental.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The chain — incrementals stack from the last backup of any kind.',
        concept: 'Recovery thinking',
      },
      {
        kind: 'scenario',
        question: 'Game rule: every answer needs its WHY because…',
        options: [
          'The why survives interviews; the label alone does not',
          'It makes the game longer',
          'The score depends on it',
          'It is tradition',
        ],
        answer: 0,
        explanation: 'One breath of why — the interview’s real question.',
        concept: 'Command speed',
      },
    ],
    share: {
      hook: 'The disks spin, the backups chain, the commands answer before you think.',
      question: 'Which game exposed the gap you did not know you had?',
      posts: {
        reflective:
          'Game day, week 5 of Uneek Academy’s Zero to IT-Ready: RAID roulette (RAID 10 for speed-and-safety), restore races (Sunday full + Monday incremental for a Tuesday delete), and command puzzle boxes. Every answer got its WHY in one breath. The game night that became a policy — play is serious practice. Today’s territory, mapped: Systems week at game speed: RAID roulette, restore races, and the command puzzle box. Today’s hands-on: Game rule: every answer gets its WHY in one breath (“RAID 1 — mirroring, safety, half capacity”). Which game exposed the gap you did not know you had?',
        direct:
          'Day 34 of Uneek Academy’s IT course: game day. RAID levels at five seconds, backup-chain restore races, command riddles. “Kind of knowing” storage fails at 2am — games force precision. The ground covered today: Systems week at game speed: RAID roulette, restore races, and the command puzzle box. The mission today: Game rule: every answer gets its WHY in one breath (“RAID 1 — mirroring, safety, half capacity”). If you remember one line: The disks spin, the backups chain, the commands answer before you think. Which game exposed the gap you did not know you had?',
        story:
          'A study group’s restore races exposed everyone’s blind spot on differential-vs-incremental. One member brought it to work — and found the same gap in the company’s real backup schedule. Day 34 of Uneek Academy’s Zero to IT-Ready course. A game fixed a real risk. Today’s territory, mapped: Systems week at game speed: RAID roulette, restore races, and the command puzzle box. Names matter: Storage reflexes, Recovery thinking, Command speed are working words now, not just definitions. If you remember one line: The disks spin, the backups chain, the commands answer before you think. Which game exposed the gap you did not know you had?',
      },
    },
  },
  {
    id: 'it-d35',
    month: 3,
    week: 5,
    day: 35,
    dayIndex: 35,
    type: 'review',
    title: 'Week 5 Recap: The Machines & Their Care',
    duration: '30 min',
    summary:
      'Five ideas: Linux, admin tools, server roles & AD, RAID and backups, and the served-page lab. The machines are named, touched, and kept safe.',
    concepts: ['Week 5 synthesis'],
    tryOn:
      'Show-and-tell: walk someone through your server lab — the static IP, the SSH door, the page, the snapshot. Three minutes. Then log week 5 in the portfolio.',
    reviewTopics: [
      'Linux — tree, commands, permissions',
      'Admin — apt, ip, ssh',
      'Servers & roles; Active Directory basics',
      'RAID & backup strategies',
      'The Ubuntu + NGINX lab with snapshot',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Five weeks: parts, boxes, addresses, rooms, roads — and now the machines themselves, administered and protected.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'Linux — the tree and seven commands (d29)',
          'Admin trio — apt, ip, ssh (d30)',
          'Servers & AD — roles and identity (d31)',
          'RAID & backups — safety and recovery (d32, d34)',
          'The lab — static IP, SSH, NGINX, snapshot (d33)',
        ],
      },
      {
        kind: 'text',
        title: 'Servers & systems in one sentence',
        body: 'Headless machines with jobs, reached by guarded doors, protected by measured layers of safety.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The show-and-tell, portfolio filing, and your one confusing thing — week 6 closes the Core track: security, the full troubleshooting toolkit, and working in IT.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your server lab page — artefact #5 in the making',
          'Linux Journey & webminal — the weekly habit that keeps commands alive',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Servers & systems, in one sentence, is…',
        options: [
          'Headless machines with jobs, reached by guarded doors, protected by measured safety',
          'Linux and Windows servers running services for users',
          'The hardware and software that keep companies working',
          'Computers that serve files, apps and logins over a network',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 5 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your NGINX lab page, SSH session and snapshot form a genuine portfolio artefact.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Artefact #5 — real junior sysadmin work.',
        concept: 'Week 5 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks what Active Directory is. The cleanest answer: …',
        options: [
          'The company’s ID-card system — one login, groups, and policy everywhere',
          'A backup tool for Windows',
          'The internet’s address book',
          'A type of server hardware',
        ],
        answer: 0,
        explanation: 'Identity as infrastructure — in one breath.',
        concept: 'Week 5 synthesis',
      },
    ],
    share: {
      hook: 'Headless machines with jobs, reached by guarded doors.',
      question: 'What is your one confusing thing for the Core-final week?',
      posts: {
        reflective:
          'Week 5 recap (Uneek Academy’s Zero to IT-Ready): Linux, admin tools, server roles and AD, RAID and backups, and my served-page lab with snapshot. Show-and-tell to my study partner: static IP, SSH door, NGINX page, undo button. “Headless machines with jobs, reached by guarded doors.” One week to IT Foundations Ready. The ground covered today: Five ideas: Linux, admin tools, server roles & AD, RAID and backups, and the served-page lab. The day’s vocabulary, now mine to use: Week 5 synthesis. The short version: Headless machines with jobs, reached by guarded doors. What is your one confusing thing for the Core-final week?',
        direct:
          'Week 5 done (Zero to IT-Ready, Uneek Academy): servers and systems. Linux commands, apt/ip/ssh, Windows Server and AD basics, RAID and backups — plus a real little web server, snapshotted. Week 6: security, troubleshooting tools, and working in IT. Core finale. Today’s task, if you are following along: Show-and-tell: walk someone through your server lab — the static IP, the SSH door, the page, the snapshot. Names matter: Week 5 synthesis are working words now, not just definitions. The short version: Headless machines with jobs, reached by guarded doors. What is your one confusing thing for the Core-final week?',
        story:
          'Tonight my virtual server served a page to my laptop over SSH-configured NGINX — and I snapshotted it. Week 5 of Uneek Academy’s Zero to IT-Ready course. The machines are named, touched, and kept safe. Next week: the Core track finishes. The ground covered today: Five ideas: Linux, admin tools, server roles & AD, RAID and backups, and the served-page lab. My try-on: Show-and-tell: walk someone through your server lab — the static IP, the SSH door, the page, the snapshot. The day’s vocabulary, now mine to use: Week 5 synthesis. What is your one confusing thing for the Core-final week?',
      },
    },
  },
];
