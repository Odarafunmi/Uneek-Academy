import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: From Cables to Cloud — Week 6 (fully seeded).
 * The working professional: cloud, certifications, the job, and the capstone.
 */
export const itInfraWeek6: Lesson[] = [
  {
    id: 'it-d36',
    month: 3,
    week: 6,
    day: 36,
    dayIndex: 36,
    type: 'video',
    video: {
      youtubeId: 'HuHJZDefmCc',
      title: 'Cloud Overview — complete cloud computing introduction for beginners (AWS, Azure, GCP)',
      by: 'Version IT · cloud fundamentals',
      note: 'The whole cloud landscape in one overview — the final destination of the “cables to cloud” journey.',
    },
    title: 'The Cloud: Someone Else’s Computers',
    duration: '30 min',
    summary:
      'Everything you have learned — layers, addressing, services, machines — now appears with a new landlord. Today: IaaS/PaaS/SaaS, the big three, and the shared responsibility line.',
    concepts: ['IaaS/PaaS/SaaS', 'Regions & availability zones', 'Shared responsibility'],
    reflection:
      '“The cloud is just someone else’s computers” — but what does the cloud actually TAKE from your job, and what does it ADD? Two lines.',
    tryOn:
      'Map the course to the cloud aloud: “switches and routers become VPCs and subnets; the firewall becomes a security group; the VM becomes an EC2 instance; DNS is Route 53…”. Six mappings — the translation that makes cloud job descriptions readable.',
    cards: [
      {
        kind: 'hook',
        body: 'The cloud is not a place — it is the same infrastructure you have studied for five weeks, run at enormous scale, and rented by the minute. You already speak its language.',
      },
      {
        kind: 'text',
        title: 'IaaS/PaaS/SaaS (the three rents)',
        body: 'IAAS — rent the machines (VMs, networks, storage: EC2, Azure VMs); you manage OS up. PAAS — rent the platform (databases, app hosting: Heroku, Azure App Service); you manage code only. SAAS — rent the software (Gmail, Office 365); you manage nothing. Same building, three lease lengths.',
      },
      {
        kind: 'definition',
        title: 'Regions & availability zones',
        body: 'A REGION is a geographic area (eu-west-1); AVAILABILITY ZONES are its independent data centres. Design rule: spread critical work across zones so one fire does not end the business. This is the cloud’s version of “don’t run one flat network” — resilience by design, geography as the subnet.',
      },
      {
        kind: 'definition',
        title: 'Shared responsibility',
        body: 'THE line of cloud computing: the provider secures the building (hardware, hypervisor, network); you secure what you put in it (data, access, configuration, patches on your OS). Most cloud breaches are customer-side misconfiguration — open S3 buckets, weak IAM. The cloud does not remove your jobs; it removes the rack work and sharpens the config work.',
      },
      {
        kind: 'list',
        title: 'The mappings (course → cloud)',
        items: [
          'Subnets & VLANs → VPCs and subnets (d8/d12 become cloud networking).',
          'Firewall rules → security groups & NACLs (d29, same rule-order logic).',
          'VMs → EC2 / Azure VMs (d23, rented by the minute).',
          'DNS servers → Route 53 / Azure DNS (d15, as a managed service).',
          'Directory → Entra ID / IAM (d24, identity as a managed core).',
          'The lab → a free cloud tier (d26, with a bill alarm!).',
        ],
      },
      {
        kind: 'story',
        title: 'The four-figure surprise',
        body: 'A learner’s lab script spun up cloud resources for an experiment and kept running — the bill arrived at four figures. It became their best interview story: “I learned the shared responsibility model with my own money. Now I set billing alarms first.” Cloud fluency includes the bill.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the cloud overview (5), the six course→cloud mappings from memory (8), three-rents one-liners (5), shared responsibility ×2 aloud (7), the billing-alarm habit written into your lab checklist (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AWS free tier & billing alarms: aws.amazon.com/free',
          'Azure fundamentals learning path (free): learn.microsoft.com — search “Azure fundamentals”',
          'Google Cloud free tier: cloud.google.com/free',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In the shared responsibility model, the CUSTOMER is responsible for…',
        options: [
          'Their data, access control, and guest-OS configuration — the provider owns the building',
          'The physical security of data centres',
          'Hypervisor patching',
          'Network hardware failures',
        ],
        answer: 0,
        explanation: 'The provider secures the building; you secure what you put in it.',
        concept: 'Shared responsibility',
      },
      {
        kind: 'truefalse',
        question: 'SaaS means you rent the machines and manage everything above the hypervisor.',
        options: ['True', 'False'],
        answer: 1,
        explanation: 'That is IaaS — SaaS is renting the software itself.',
        concept: 'IaaS/PaaS/SaaS',
      },
      {
        kind: 'scenario',
        question: 'A design must survive one data centre catching fire. The concept: …',
        options: [
          'Availability zones — independent data centres within a region, workloads spread across them',
          'Regions — different continents',
          'Backups — restore within hours',
          'CDN caching',
        ],
        answer: 0,
        explanation: 'Resilience by design — geography as the subnet.',
        concept: 'Regions & availability zones',
      },
    ],
    share: {
      hook: 'The cloud is the same infrastructure — new landlord, rented by the minute.',
      question: 'What does the cloud take from the IT job — and what does it add?',
      posts: {
        reflective:
          'Day 36 of Uneek Academy’s IT & Network Infrastructure: the cloud — IaaS/PaaS/SaaS as three lease lengths, regions and availability zones, and the shared responsibility line. The six mappings clicked: my subnets are VPCs now, my firewall rules are security groups. The four-figure lab bill story: cloud fluency includes the bill. Billing alarms first.',
        direct:
          'Day 36 of Uneek Academy’s IT course: cloud fundamentals. Three rents (IaaS/PaaS/SaaS), the big three providers, zones for resilience, and the shared responsibility model — you secure what you put in the building. Everything from five weeks maps straight onto it.',
        story:
          'A learner’s lab script kept running after the experiment — the cloud bill hit four figures. Day 36 of Uneek Academy’s IT infrastructure course. It became their best interview story: “I learned shared responsibility with my own money. Now I set billing alarms first.” The cloud has a landlord, and the meter is real.',
      },
    },
  },
  {
    id: 'it-d37',
    month: 3,
    week: 6,
    day: 37,
    dayIndex: 37,
    type: 'reading',
    title: 'Certifications & the Career Map',
    duration: '30 min',
    summary:
      'The credentials that open infrastructure doors — A+, Network+, Security+, CCNA, cloud fundamentals — and the honest role each plays.',
    concepts: ['The certification ladder', 'Study systems', 'Certs vs proof'],
    reflection:
      'Which certification matches the opportunity YOU are positioning for? One line, and one reason. The specificity is the plan.',
    tryOn:
      'Pick your first certification TODAY and do three things: download its official objectives PDF, find one free full course (Professor Messer or similar), and put the first study block in your calendar. The gap between “planning” and “starting” is one calendar entry.',
    cards: [
      {
        kind: 'hook',
        body: 'Certifications are not knowledge — they are door-openers with question banks. Today you map the ladder, pick your first rung, and start.',
      },
      {
        kind: 'text',
        title: 'The certification ladder',
        body: 'A+ — help-desk entry: hardware, OS, troubleshooting (the first door). NETWORK+ — today’s course, certified (subnetting, protocols, wireless). SECURITY+ — the security vocabulary (government/contractors often require it). CCNA — Cisco’s deeper networking (the network-engineer door). AZ-900/AWS Cloud Practitioner — cloud vocabulary. The ladder is not “higher is better” — it is “which door is yours”.',
      },
      {
        kind: 'definition',
        title: 'Study systems',
        body: 'The pattern of everyone who passes: objectives → free course → practice exams → exam. Professor Messer’s free A+/Network+ videos are the community’s standard first pass; practice exams (ExamCompass, Dion on Udemy) reveal the gaps; the objectives PDF keeps the study honest. 60–90 days at an hour a day is the common rhythm — the same rhythm as this course.',
      },
      {
        kind: 'definition',
        title: 'Certs vs proof',
        body: 'The honest trade: certs open the resume door; labs and documentation win the interview. Best together — the cert gets you read, the lab log (d26!) gets you hired. Candidates with both move fastest; candidates with proof alone still move. Never wait for a cert to start building.',
      },
      {
        kind: 'list',
        title: 'The free-training shelf',
        items: [
          'Professor Messer — free full A+/Network+/Security+ courses: youtube.com (search “Professor Messer” — e.g. watch?v=87t6P5ZHTP0).',
          'Google IT Support Professional Certificate (financial aid available): coursera.org.',
          'Cisco Networking Academy — free intro courses + Packet Tracer: skillsforall.com.',
          'Microsoft Learn — free paths incl. AZ-900: learn.microsoft.com.',
          'CompTIA exam objectives (free PDFs): comptia.org.',
        ],
      },
      {
        kind: 'story',
        title: 'The objectives PDF',
        body: 'A candidate studied networking videos for three months and failed Network+ by 20 points — they had studied topics, not objectives. They printed the official objectives, ticked each line with a self-rating, and drilled only the 1s and 2s. Passed in six weeks. The exam is the objectives, restated as questions.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: read and compare two certification outlines (10), choose yours with the one-line reason (5), download the objectives + find the free course (10), calendar the first study block (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'CompTIA certification pages & objectives: comptia.org',
          'Professor Messer’s free courses & study groups: professormesser.com',
          'Cisco certifications (CCNA): learningnetwork.cisco.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The most common first certification for help-desk entry is…',
        options: [
          'CompTIA A+ — hardware, OS, troubleshooting basics',
          'CCNA',
          'AWS Solutions Architect',
          'CISSP',
        ],
        answer: 0,
        explanation: 'The first door — and the ladder starts at the door in front of you.',
        concept: 'The certification ladder',
      },
      {
        kind: 'truefalse',
        question: 'Certifications open the resume door; labs and documentation win the interview — best used together.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Certs vs proof — the honest trade.',
        concept: 'Certs vs proof',
      },
      {
        kind: 'scenario',
        question: 'You are studying for Network+ but keep drifting to interesting off-topic videos. The corrective system: …',
        options: [
          'Study against the official objectives PDF — tick each line; the exam is the objectives restated',
          'Watch more videos until it feels familiar',
          'Take the exam early to see the format',
          'Switch to a different certification',
        ],
        answer: 0,
        explanation: 'The objectives PDF story — study topics vs objectives.',
        concept: 'Study systems',
      },
    ],
    share: {
      hook: 'Certifications are door-openers with question banks. Pick your door.',
      question: 'Which certification is YOUR first rung — and why that one?',
      posts: {
        reflective:
          'Day 37 of Uneek Academy’s IT & Network Infrastructure: the certification ladder — A+ (the first door), Network+, Security+, CCNA, cloud fundamentals. The objectives-PDF story hit home: study objectives, not vibes. I picked mine, downloaded the objectives, found the free course, and put the first study block in my calendar. The gap between planning and starting is one calendar entry.',
        direct:
          'Day 37 of Uneek Academy’s IT course: certifications and the career map. The ladder is not higher-is-better — it is which-door-is-yours. Free training shelf: Professor Messer, Google IT Support cert, Cisco Skills for All, Microsoft Learn. Certs open doors; labs win interviews. Both, together.',
        story:
          'A candidate studied networking videos for three months and failed Network+ by 20 points. They printed the objectives, drilled only the weak lines, passed in six weeks. Day 37 of Uneek Academy’s IT infrastructure course. The exam is the objectives, restated as questions. Mine are printed as of tonight.',
      },
    },
  },
  {
    id: 'it-d38',
    month: 3,
    week: 6,
    day: 38,
    dayIndex: 38,
    type: 'reading',
    title: 'Getting the First Job: Help Desk, Home Lab & the Interview',
    duration: '30 min',
    summary:
      'The practical playbook: how people actually break into infrastructure — help desk as the door, the lab as proof, and the interview as method-telling.',
    concepts: ['The help-desk door', 'The portfolio', 'Interview formats'],
    reflection:
      'What is YOUR strongest artefact right now — the lab log, the home map, the office design, or the security audit? One line. The answer is your resume’s headline.',
    tryOn:
      'Write three resume bullets from the course’s actual work — “Designed a 25-person office network with purpose-sized subnets and DHCP reservations”; “Ran a security audit of a home network: WPA3, firmware, remote admin policy”; “Built a virtual lab with documented break-fix exercises”. Course work IS experience when written concretely.',
    cards: [
      {
        kind: 'hook',
        body: 'The first job is the hardest and most formulaic: the door is usually the help desk, the proof is the lab, and the interview is you telling method-tales. Here is the playbook.',
      },
      {
        kind: 'text',
        title: 'The help-desk door',
        body: 'Most infrastructure careers start at help desk / IT support: tickets, passwords, printers, and the isolation order all day. It is not a detour — it is the training ground where AD, DNS, DHCP, and people-skills stop being theory. Hiring managers promote from help desk to sysadmin/network roles fastest because the proof is daily. The door is unglamorous and wide.',
      },
      {
        kind: 'definition',
        title: 'The portfolio',
        body: 'With no job history, artefacts substitute: the home network map (d4), the office design (d12), the lab log (d26), the security audit (d33), the traced web request (d19). Together they say “I already work like a tech”. Put them in one folder or a simple page; bring the log to interviews. The portfolio is not extra — it is the application.',
      },
      {
        kind: 'definition',
        title: 'Interview formats',
        body: 'Phone screen (basics + ticket language) → practical test (commands, subnetting, “walk me through…”) → scenario questions (“the internet is down, first step?”). All three are this course rehearsed: the six-beat story, the sprint, the relay. The format rewards method-tellers: say the order out loud and narrate as you go.',
      },
      {
        kind: 'list',
        title: 'The playbook checklist',
        items: [
          'Apply for ALL entry roles — the requirements list is a wish list, not a gate.',
          'Resume: three concrete artefact bullets (today’s try-on).',
          'LinkedIn/Indeed alerts for “help desk”, “IT support”, “junior network”.',
          'Interview prep: the six-beat story, five relay cards, the subnet sprint — aloud, weekly.',
          'Community: r/ITCareerQuestions, local tech meetups — referrals beat applications.',
        ],
      },
      {
        kind: 'story',
        title: 'The career-changer’s 90 days',
        body: 'A retail worker started exactly this course in January: home map, office design, lab log, security audit, A+ study. In April they applied for twelve help-desk roles with a portfolio folder. Two interviews, one offer — the hiring manager said the lab log decided it. The path is not secret; it is just consistently walked.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: the three resume bullets (10), the artefact inventory — list and date every deliverable so far (8), the playbook checklist personalised (7), five minutes practising “tell me about yourself” with the artefact headline (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'r/ITCareerQuestions — the living playbook: reddit.com/r/ITCareerQuestions',
          'Google IT Support Professional Certificate (career services included): coursera.org',
          'Home-lab portfolio inspiration: search YouTube “home lab portfolio IT” (e.g. Josh Madakor’s AD project: watch?v=MHsI8hJmggI)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The most common entry door to infrastructure careers is…',
        options: [
          'Help desk / IT support — where method and people-skills become daily proof',
          'Junior network engineer directly',
          'Cloud architect trainee',
          'Security analyst',
        ],
        answer: 0,
        explanation: 'Unglamorous and wide — and promotions run fastest from it.',
        concept: 'The help-desk door',
      },
      {
        kind: 'truefalse',
        question: 'When you have no job history, concrete artefacts (lab log, designs, audits) substitute for experience on the application.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The portfolio is not extra — it is the application.',
        concept: 'The portfolio',
      },
      {
        kind: 'scenario',
        question: 'The practical test says “walk me through a slow website”. The winning approach: …',
        options: [
          'Narrate the isolation order aloud — method-telling beats guessing the answer',
          'Guess the most likely cause and defend it',
          'List every tool you know',
          'Ask for hints',
        ],
        answer: 0,
        explanation: 'The ninety-second hire — the interview rewards the order.',
        concept: 'Interview formats',
      },
    ],
    share: {
      hook: 'The door is the help desk. The proof is the lab. The interview is method-telling.',
      question: 'What is your strongest artefact right now?',
      posts: {
        reflective:
          'Day 38 of Uneek Academy’s IT & Network Infrastructure: the first-job playbook. Help desk as the wide door, artefacts as experience (wrote three resume bullets from real course work: office network design, home security audit, documented lab), and interviews as method-telling. The career-changer’s 90 days: the path is not secret, just consistently walked. My artefact folder is dated and ready.',
        direct:
          'Day 38 of Uneek Academy’s IT course: getting hired. Apply for all entry roles (requirements are wish lists), lead with artefacts, rehearse the six-beat story and relay cards aloud weekly. The help desk is not a detour — it is the training ground. Course work IS experience when written concretely.',
        story:
          'A retail worker started the course in January: maps, designs, lab, audit, A+ study. Twelve applications in April, two interviews, one offer — the lab log decided it. Day 38 of Uneek Academy’s IT infrastructure course. The path is not secret; it is just consistently walked.',
      },
    },
  },
  {
    id: 'it-d39',
    month: 3,
    week: 6,
    day: 39,
    dayIndex: 39,
    type: 'interactive',
    title: 'Capstone: The Home Lab Plan & Portfolio',
    duration: '30 min',
    summary:
      'The course’s centrepiece: a complete home lab plan — diagram, budget, five projects — as the portfolio’s flagship artefact.',
    concepts: ['Lab architecture v2', 'Budget & hardware', 'The five projects'],
    exercise:
      'The capstone brief: design your lab’s next stage and document it as a plan: (1) the diagram (VirtualBox today → a second VM, a tiny VLAN or pfSense firewall VM); (2) the budget (reuse an old PC, a Raspberry Pi, a used switch — keep it under ₦/local budget of your choice; free software only); (3) five projects with acceptance criteria (AD domain with two users; DHCP scope + reservation; firewall rules lab; broken-and-fixed DNS; monitored service with logs); (4) the portfolio index page listing every artefact from six weeks.',
    tryOn:
      'The acceptance criteria line: every project must say what DONE looks like (“two users log in with group-based permissions” — testable). Plans with done-criteria get finished; wishes do not.',
    cards: [
      {
        kind: 'hook',
        body: 'The capstone is not a test — it is a plan. The document that turns six weeks of practice into a portfolio an employer can read in five minutes.',
      },
      {
        kind: 'list',
        title: 'The capstone brief',
        items: [
          'Diagram: current lab + next stage (second VM, pfSense or VLAN concept) — draw.io or paper.',
          'Budget: real prices, reused hardware welcome, free software only (VirtualBox, Ubuntu, pfSense, Samba).',
          'Five projects, each with a testable done-criterion.',
          'Portfolio index: home map (d4) → office design (d12) → lab log (d26) → security audit (d33) → this plan.',
        ],
      },
      {
        kind: 'definition',
        title: 'Lab architecture v2',
        body: 'Stage 2 adds the network layer to your machines: a pfSense VM as the firewall/router between two virtual networks, an AD-style domain with Samba or Windows trial, and a monitoring check (logs at minimum). This is d12’s office design, realised small — the diagram and the lab finally meet.',
      },
      {
        kind: 'definition',
        title: 'The five projects',
        items: [
          '1. Directory: two users, group-based permissions, testable logins.',
          '2. DHCP: scope + reservation + documented DORA test.',
          '3. Firewall: default-deny lab with three allow rules (and one expiring!).',
          '4. Break-fix: DNS broken and restored, fully logged.',
          '5. Monitoring-lite: a service checked with a script or log watch.',
          'Each is a future interview story with a done-criterion attached.',
        ],
      },
      {
        kind: 'story',
        title: 'The five-minute portfolio read',
        body: 'An interviewer set a timer: “five minutes, show me why you”. The candidate opened their index page — map, design, lab log, audit, capstone plan — and narrated. At minute four the interviewer closed the laptop and started onboarding talk. Employers do not read everything; they read INDEXES of real work.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full capstone plan (22): diagram, budget, five projects with done-criteria, portfolio index. Then rehearse the five-minute read with a mirror or recording (8).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'draw.io (app.diagrams.net) — the diagram tool for the capstone',
          'pfSense lab guides: docs.netgate.com',
          'r/homelab — the community’s project ideas: reddit.com/r/homelab',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Each capstone project needs a done-criterion because…',
        options: [
          'Testable definitions of done make plans finishable and stories tellable',
          'Employers require formal sign-off',
          'It makes the plan longer',
          'The course requires it',
        ],
        answer: 0,
        explanation: 'Plans with done-criteria get finished; wishes do not.',
        concept: 'The five projects',
      },
      {
        kind: 'truefalse',
        question: 'The capstone plan should use only free software and may reuse existing hardware.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Career change on a budget — the lab is nearly free.',
        concept: 'Budget & hardware',
      },
      {
        kind: 'scenario',
        question: 'An interviewer says “five minutes, show me why you”. The best opening: …',
        options: [
          'The portfolio index page — map, design, lab log, audit, capstone — narrated as a tour',
          'A slide deck of certificates',
          'A verbal summary of the courses taken',
          'Your resume read aloud',
        ],
        answer: 0,
        explanation: 'Employers read indexes of real work.',
        concept: 'Lab architecture v2',
      },
    ],
    share: {
      hook: 'The capstone is not a test. It is the plan — the portfolio’s flagship.',
      question: 'Which of the five projects will you build first?',
      posts: {
        reflective:
          'Day 39 of Uneek Academy’s IT & Network Infrastructure: the capstone — my home lab plan v2 with diagram, budget (reused hardware, all free software), five projects with testable done-criteria, and the portfolio index page. The five-minute-read story: employers read INDEXES of real work. My index: home map → office design → lab log → security audit → this plan.',
        direct:
          'Day 39 of Uneek Academy’s IT course: capstone day. A complete home lab plan — architecture, budget, five projects each with a done-criterion — plus the portfolio index tying six weeks together. The artefact folder is now a flagship document.',
        story:
          'An interviewer set a timer: “five minutes, show me why you”. The candidate opened their index page and narrated map, design, lab, audit, plan. At minute four the onboarding talk started. Day 39 of Uneek Academy’s IT infrastructure course. Employers read indexes of real work.',
      },
    },
  },
  {
    id: 'it-d40',
    month: 3,
    week: 6,
    day: 40,
    dayIndex: 40,
    type: 'interactive',
    title: 'Market Day: Interview Drills & the 30-Day Plan',
    duration: '30 min',
    summary:
      'The launch sequence: resume finalized, interviews rehearsed, and the next 30 days planned to the day.',
    concepts: ['The interview set', 'The 30-day plan', 'Momentum design'],
    exercise:
      'Three deliverables: (1) INTERVIEW SET — rehearse aloud: the six-beat story (90s), “tell me about yourself” with artefact headline (60s), three relay scenarios (2 min each), one subnetting sprint; (2) RESUME FINAL — the three artefact bullets plus a plain-language summary line; (3) THE 30-DAY PLAN — week by week: applications sent (target: 10+), study blocks (cert objectives), lab project 1 built, community posts. Dates on everything.',
    tryOn:
      'The momentum rule: the plan’s first item must be doable TODAY. A 30-day plan that starts tomorrow is a wish; one that starts in an hour is a launch.',
    cards: [
      {
        kind: 'hook',
        body: 'Market day: you are the product, the interview is the demo, and the 30-day plan is the launch sequence. All three run today.',
      },
      {
        kind: 'list',
        title: 'The interview set (rehearse aloud, in order)',
        items: [
          'The six-beat story — 90 seconds, calm, one memorable line.',
          '“Tell me about yourself” — artefact headline + course journey in 60 seconds.',
          'Three relay scenarios — the method out loud (d34 deck).',
          'One subnet sprint — six cards at two seconds each (d13).',
          'One question to ask THEM: “How does the team handle documentation?” — signal of a real tech.',
        ],
      },
      {
        kind: 'definition',
        title: 'The 30-day plan',
        body: 'Week 1: resume final + 10 applications + cert objectives printed. Week 2: lab project 1 (directory) + 10 more applications. Week 3: lab project 2 + study blocks + community post. Week 4: interview drills + review every application channel. Dates, targets, and one metric that counts: applications sent. Momentum beats perfection in job markets.',
      },
      {
        kind: 'definition',
        title: 'Momentum design',
        body: 'Behaviour design for a job search: make the first step tiny (apply to one role today), stack habits (drills after study blocks), and track visibly (a wall checklist). Motivation is weather; the plan is climate. The 30-day plan is designed to run on discipline and small wins.',
      },
      {
        kind: 'story',
        title: 'The plan on the wall',
        body: 'One learner put their 30-day plan on the wall with checkboxes — 20 applications, 4 lab projects, daily drills. The visible streak became its own engine; by day 22 they had an offer and kept ticking boxes for the pure satisfaction. The wall outperformed every motivational app.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full market day (25): the interview set rehearsed, resume final written, the 30-day plan dated. Post-it of the first action (do it within the hour) (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Job search channels: LinkedIn, Indeed, Glassdoor, and local boards — alerts on “help desk” / “IT support”',
          'Interview question banks: search “IT help desk interview questions” — rehearse with the relay deck',
          'Resume guides for career changers: r/ITCareerQuestions wiki',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The 30-day plan’s most important metric is…',
        options: [
          'Applications sent — momentum beats perfection in job markets',
          'Hours studied',
          'Certificate modules completed',
          'LinkedIn connections',
        ],
        answer: 0,
        explanation: 'The one number that compounds.',
        concept: 'The 30-day plan',
      },
      {
        kind: 'truefalse',
        question: 'The plan’s first action should be doable within the hour — a plan that starts tomorrow is a wish.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Momentum design — launch, not planning.',
        concept: 'Momentum design',
      },
      {
        kind: 'scenario',
        question: 'The interviewer asks “tell me about yourself”. The strongest shape: …',
        options: [
          'The artefact headline + the course journey in 60 seconds — concrete work first',
          'Your life story chronologically',
          'A list of every course you have taken',
          'Your salary expectations first',
        ],
        answer: 0,
        explanation: 'Concrete work first — the portfolio speaks through you.',
        concept: 'The interview set',
      },
    ],
    share: {
      hook: 'You are the product. The interview is the demo. The plan is the launch.',
      question: 'What is the first action on your 30-day plan — and is it done within the hour?',
      posts: {
        reflective:
          'Day 40 of Uneek Academy’s IT & Network Infrastructure: market day — the interview set rehearsed aloud (six-beat story, artefact headline, relay scenarios, subnet sprint), resume finalised, and a dated 30-day plan on the wall with checkboxes. The momentum rule: first action within the hour — and it is done. Applications sent is the only metric that compounds.',
        direct:
          'Day 40 of Uneek Academy’s IT course: launch day. Interview drills out loud, three artefact resume bullets, and a week-by-week 30-day plan with dates and targets. Momentum beats perfection. The wall checklist runs the campaign.',
        story:
          'One learner put their 30-day plan on the wall with checkboxes. Day 40 of Uneek Academy’s IT infrastructure course. The visible streak became its own engine — by day 22, an offer, and they kept ticking for the satisfaction. My plan goes on the wall tonight.',
      },
    },
  },
  {
    id: 'it-d41',
    month: 3,
    week: 6,
    day: 41,
    dayIndex: 41,
    type: 'interactive',
    title: 'Game Day: The IT Olympics',
    duration: '30 min',
    summary:
      'The grand finale: six events across six weeks of skills — speed subnetting, port recall, cable ID, ticket triage, the CLI race, and the interview answer.',
    concepts: ['Whole-course recall', 'Speed & poise', 'Celebration as rehearsal'],
    exercise:
      'THE OLYMPICS — six events, scores kept: (1) SPEED SUBNETTING — ten cards, two seconds each; (2) PORT & RECORD PARADE — twenty pairs both directions; (3) CABLE & LAYER ID — ten scenario cards, five seconds each; (4) TICKET TRIAGE — one relay card at full flow; (5) CLI RACE — five prompts, command only; (6) THE INTERVIEW — the six-beat story + one follow-up question from the listener. Podium at the end: your three strongest events, and the one to keep drilling.',
    tryOn:
      'The listener’s job in event 6: ask one SKEPTICAL follow-up (“are you sure DNS comes before TLS in your story?”). Answering gentle pressure at the podium is the real rehearsal — celebrate while staying sharp.',
    cards: [
      {
        kind: 'hook',
        body: 'Six weeks, six events. The IT Olympics is the course in one afternoon — speed, poise, and a podium for the skills you now own.',
      },
      {
        kind: 'list',
        title: 'The events & their courses',
        items: [
          'Speed subnetting (week 2) — /2x → block size, boundaries in two seconds.',
          'Port & record parade (weeks 2–3) — 22, 53, 80, 443, 25, 3306… and MX/CNAME/TXT.',
          'Cable & layer ID (weeks 1–2) — RJ45, CAT6, and the which-layer reflex.',
          'Ticket triage (weeks 3, 5) — first reply → isolation → fix → closing note.',
          'CLI race (week 4) — find, grep, du|sort|tail, man.',
          'The interview (weeks 3, 6) — the six-beat story with a skeptical follow-up.',
        ],
      },
      {
        kind: 'text',
        title: 'Why celebrate with pressure',
        body: 'The best game days pair joy with stakes — the memory system locks onto emotional peaks, and the podium moment is exactly the kind of scene you will recall in a real interview. Celebration is not the opposite of rehearsal; done right, it IS rehearsal with better lighting.',
      },
      {
        kind: 'story',
        title: 'The olympiad tradition',
        body: 'Study groups that ran this olympiad kept meeting monthly — the scores became their progress chart, and one group’s podium winner was also their first hired member. Games finished the course; the tradition kept the cohort alive. Start one with whoever watched you play today.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The full six events (24), the podium write-up — three strongest, one to drill (3), and the invitation: ask one person to join next month’s olympiad (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The event decks live in d13, d20, d27, d34 — reuse and extend them',
          'Bandit for the CLI event’s next levels: overthewire.org/wargames/bandit',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'The podium write-up should name…',
        options: [
          'Your three strongest events and the one to keep drilling',
          'Only your best event',
          'The total score',
          'The events you skipped',
        ],
        answer: 0,
        explanation: 'Honest self-assessment is the next study plan.',
        concept: 'Whole-course recall',
      },
      {
        kind: 'truefalse',
        question: 'A skeptical follow-up question from the listener makes the interview event MORE valuable.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Gentle pressure at the podium — the real rehearsal.',
        concept: 'Speed & poise',
      },
      {
        kind: 'scenario',
        question: 'The listener asks “are you sure DNS comes before TLS in your story?”. You…',
        options: [
          'Check the beat order calmly — DNS (1) before TLS (3) — and answer with the timeline as evidence',
          'Agree immediately to be agreeable',
          'Change the subject',
          'Insist without explanation',
        ],
        answer: 0,
        explanation: 'Poise with evidence — the olympiad’s final skill.',
        concept: 'Celebration as rehearsal',
      },
    ],
    share: {
      hook: 'Six weeks, six events — and a podium for the skills you now own.',
      question: 'What did the podium say about your strongest and next-drilled event?',
      posts: {
        reflective:
          'The IT Olympics — game day finale of Uneek Academy’s IT & Network Infrastructure: speed subnetting, the twenty-pair parade, cable & layer ID, ticket triage, the CLI race, and the six-beat story with a SKEPTICAL follow-up. Podium: strongest in the story and ticket triage; next-drilled: subnet boundaries under 3 seconds. Celebration is rehearsal with better lighting.',
        direct:
          'Day 41 of Uneek Academy’s IT course: the IT Olympics. Six events, six weeks of skills, one podium — and the olympiad tradition goes monthly. My scores are the progress chart now. Games finished the course; the cohort keeps it alive.',
        story:
          'Study groups that ran the IT Olympics kept meeting monthly — scores as progress charts. Day 41 of Uneek Academy’s IT infrastructure course. One group’s podium winner became their first hired member. I have invited two people to next month’s olympiad.',
      },
    },
  },
  {
    id: 'it-d42',
    month: 3,
    week: 6,
    day: 42,
    type: 'review',
    dayIndex: 42,
    title: 'Final Recap: From Cables to Cloud',
    duration: '30 min',
    summary:
      'The whole journey: layers, addresses, services, machines, security, cloud, career — and the artefact folder that proves it.',
    concepts: ['Course completion', 'The full map', 'The next chapter'],
    tryOn:
      'The final teach-back: explain the entire journey to one person in five minutes — layers to cloud, with the six-beat story somewhere inside. Then photograph your artefact folder and set the 30-day plan’s first check-in. The course ends; the campaign begins.',
    reviewTopics: [
      'Week 1 — the map: layers, TCP/IP, addressing',
      'Week 2 — the LAN: subnetting, Wi-Fi, switches',
      'Week 3 — the services: DNS, DHCP, NAT, TLS',
      'Week 4 — the machines: Linux, servers, virtualization',
      'Week 5 — run & secure: firewalls, VPNs, incidents',
      'Week 6 — the working pro: cloud, certs, the job',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Forty-two days ago, “IT infrastructure” was a phrase you wanted to be ready for. Now it is a map you carry — and a folder that proves it.',
      },
      {
        kind: 'list',
        title: 'The seven pillars (the whole course)',
        items: [
          'The map — seven layers, TCP/IP, packets and addresses (week 1).',
          'The LAN — subnets, shared air, names vs addresses (week 2).',
          'The services — DNS, DHCP, NAT, TLS; the six-beat story (week 3).',
          'The machines — Linux, roles, AD, VMs and containers (week 4).',
          'Run & secure — rulebooks, tunnels, incidents, audits (week 5).',
          'The cloud — same map, new landlord (week 6).',
          'The career — doors, artefacts, the campaign (week 6).',
        ],
      },
      {
        kind: 'text',
        title: 'Infrastructure, in one sentence',
        body: 'Agreed layers, numbered addresses, door-numbered services, machines in roles, defended borders — and the documented humans who keep it all running.',
      },
      {
        kind: 'definition',
        title: 'The next chapter',
        body: 'The course was the foundation; the 30-day plan is the campaign. Keep the weekly drills alive (one subnet sprint, one relay card, one Linux session), build lab project 1 this week, and let the artefact folder grow every month. The opportunity you are positioning for is now a matter of consistent steps — not of missing knowledge.',
      },
      {
        kind: 'story',
        title: 'The first email',
        body: 'One learner’s final teach-back was to their uncle, who had asked “what are you even studying?”. Five minutes later he replied with an email: “My company’s IT guy is retiring. Send me your folder.” The first interview came from a kitchen-table explanation. Tell someone — the campaign starts in conversations.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The five-minute teach-back (10), the artefact folder photographed + indexed (10), the 30-day plan’s first check-in scheduled (5), and one thank-you message to whoever supported the six weeks (5).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The standing shelf: cloudflare.com/learning · linuxjourney.com · subnetipv4.com · comptia.org · learn.microsoft.com',
          'Your voice in this course: the six-beat story, the relay, the teach-back — keep them warm',
          'Wherever your opportunity lives: the folder, the method, and the 30-day plan travel with you',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Infrastructure, in one sentence, is…',
        options: [
          'Agreed layers, numbered addresses, door-numbered services, machines in roles, defended borders — and documented humans',
          'The hardware and software that keep networks running',
          'Cloud, cables, and computers working together',
          'Everything behind the screen',
        ],
        answer: 0,
        explanation: 'The final sentence — the whole map.',
        concept: 'The full map',
      },
      {
        kind: 'truefalse',
        question: 'After this course, the priority is consistent weekly practice and the 30-day plan — not more theory.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The campaign begins where the course ends.',
        concept: 'The next chapter',
      },
      {
        kind: 'scenario',
        question: 'The final teach-back earns its value when…',
        options: [
          'You explain the journey to one real person in five minutes — the kitchen table is the test',
          'You review your notes silently',
          'You retake the quizzes',
          'You compare scores with other learners',
        ],
        answer: 0,
        explanation: 'The first email — campaigns start in conversations.',
        concept: 'Course completion',
      },
    ],
    share: {
      hook: 'From cables to cloud — the map is yours now.',
      question: 'Who will you tell the five-minute story to first?',
      posts: {
        reflective:
          'Final recap — Uneek Academy’s IT & Network Infrastructure: From Cables to Cloud. Forty-two days: seven layers to cloud landlord, subnetting sprints to incident relays, and an artefact folder that proves it — home map, office design, lab log, security audit, capstone plan. The 30-day plan is on the wall with a check-in scheduled. The opportunity I am positioning for is now a matter of consistent steps. Thank you, Uneek Academy.',
        direct:
          'Course complete: IT & Network Infrastructure at Uneek Academy. Six weeks — the map, the LAN, the services, the machines, security, cloud, and the career playbook. The artefact folder is ready and the 30-day campaign has started. From cables to cloud — done, and continuing.',
        story:
          'One learner’s final teach-back was to their uncle — five minutes at the kitchen table. He replied by email: “My company’s IT guy is retiring. Send me your folder.” Today I gave my own five-minute story. Day 42 of Uneek Academy’s IT infrastructure course. The campaign starts in conversations.',
      },
    },
  },
];
