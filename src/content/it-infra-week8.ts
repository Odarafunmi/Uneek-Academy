import type { Lesson } from '../lib/types';

/**
 * IT & Network Infrastructure: Zero to IT-Ready — Week 8 (fully seeded).
 * Extension track: cloud fundamentals. Week ends with Checkpoint 2.
 */
export const itInfraWeek8: Lesson[] = [
  {
    id: 'it-d50',
    month: 4,
    week: 8,
    day: 50,
    dayIndex: 50,
    type: 'video',
    video: {
      youtubeId: 'juBzac2dZ_I',
      title: 'What is Cloud Computing? Explained Simply (2025)',
      by: 'Cloud fundamentals',
      note: 'The whole cloud landscape in plain words — the same machines you know, rented by the minute.',
    },
    title: 'Cloud Concepts: IaaS, PaaS, SaaS & the Deployment Models',
    duration: '30 min',
    summary:
      'By the end you can name the three ways to rent cloud computing and the four deployment models — and say why the cloud is not magic.',
    concepts: ['IaaS/PaaS/SaaS', 'Public/private/hybrid', 'Why cloud at all'],
    reflection:
      'The cloud is “someone else’s computers” — so what does it take OFF your job, and what does it put ON? Two lines.',
    tryOn:
      'The three-rents test: name one real product for each of IaaS, PaaS, SaaS (e.g. a cloud VM, a managed database, Gmail) and say who patches the OS in each. The patching answer IS the model.',
    cards: [
      {
        kind: 'hook',
        body: 'The cloud is not a place in the sky — it is the same servers, networks, and disks you have studied, run at enormous scale and rented by the minute.',
      },
      {
        kind: 'text',
        title: 'The three rents (IaaS / PaaS / SaaS)',
        body: 'IAAS — rent the machines (VMs, networks, storage: EC2, Azure VMs); you manage OS upward. PAAS — rent the platform (managed databases, app hosting); you manage only code. SAAS — rent the software (Gmail, Microsoft 365); you manage nothing but data and access. Same building, three lease lengths — and the lease decides who patches what.',
      },
      {
        kind: 'definition',
        title: 'Deployment models (whose building?)',
        body: 'PUBLIC — everyone shares the provider’s datacentres (the everyday cloud). PRIVATE — one organisation’s dedicated infrastructure (on-premises or hosted). HYBRID — the two joined, workloads moving where they fit (very common in real companies). COMMUNITY — shared by a sector (rare; know the name). Most interview heat is on hybrid: why companies keep some things at home.',
      },
      {
        kind: 'definition',
        title: 'Why cloud at all',
        body: 'The economics: no upfront hardware, capacity in minutes, pay for what you use, and someone else owns the failing disks. The trade: recurring cost, shared responsibility (Friday), and the skills shift — less rack work, more configuration. For companies the math is compelling; for your career, cloud vocabulary is now assumed in most job ads.',
      },
      {
        kind: 'list',
        title: 'The cloud vocabulary deck',
        items: [
          'IaaS — machines; PaaS — platforms; SaaS — software. Who patches = which lease.',
          'Public / private / hybrid — whose building; hybrid is the everyday answer.',
          'Elasticity — grow and shrink on demand; the cloud’s real superpower.',
          'Regions & availability zones — geography as resilience (tomorrow).',
          'The billing meter — pay per use, and it never stops (remember it!).',
        ],
      },
      {
        kind: 'story',
        title: 'The four-figure surprise',
        body: 'A learner’s lab script spun up cloud resources and kept running — the bill arrived at four figures. It became their best interview story: “I learned the meter with my own money. Now I set billing alarms first.” Cloud fluency includes the bill.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the cloud overview (7), the three-rents test with products named (8), hybrid explained to a mirror (6), the four-figure story told as a lesson (5), reflection (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer — “Designing the Cloud” (Network+ N10-009 1.3): professormesser.com',
          'Cloudflare Learning Center — what is cloud computing: cloudflare.com/learning',
          'AWS/Azure/GCP free tiers — the pricing pages teach the meter: aws.amazon.com/free, azure.microsoft.com/free, cloud.google.com/free',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'A managed database where you only write code — the OS is patched by the provider. That is…',
        options: ['PaaS — platform as a service', 'IaaS', 'SaaS', 'On-premises'],
        answer: 0,
        explanation: 'The lease length decides who patches what.',
        concept: 'IaaS/PaaS/SaaS',
      },
      {
        kind: 'truefalse',
        question: 'A hybrid deployment joins private infrastructure with public cloud — very common in real companies.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The everyday answer to “why keep some things at home?”.',
        concept: 'Public/private/hybrid',
      },
      {
        kind: 'scenario',
        question: 'Someone says “the cloud is just other people’s computers”. The mature reply adds…',
        options: [
          'Elasticity, the meter, and shared responsibility — the same machines, different economics and duties',
          'That it is more secure always',
          'That it is free',
          'That on-premises is obsolete',
        ],
        answer: 0,
        explanation: 'Same machines — different economics and duties.',
        concept: 'Why cloud at all',
      },
    ],
    share: {
      hook: 'The same machines, rented by the minute.',
      question: 'What does the cloud take off the IT job — and put on it?',
      posts: {
        reflective:
          'Day 50 of Uneek Academy’s Zero to IT-Ready (Extension): cloud concepts — IaaS/PaaS/SaaS as three lease lengths, public/private/hybrid as whose-building, and the meter that never stops. The three-rents test named real products for each. The four-figure story: cloud fluency includes the bill. Billing alarms first. The outcome is concrete — name the three ways to rent cloud computing and the four deployment models — and say why the cloud is not magic. Names matter: IaaS/PaaS/SaaS, Public/private/hybrid, Why cloud at all are working words now, not just definitions. What does the cloud take off the IT job — and put on it?',
        direct:
          'Cloud week begins (Uneek Academy): IaaS, PaaS, SaaS — who patches what decides the model. Public, private, hybrid — hybrid is the real-world answer. And the meter: pay per use, never stops. The same computers, new economics. Today’s task, if you are following along: The three-rents test: name one real product for each of IaaS, PaaS, SaaS (e.g. Names matter: IaaS/PaaS/SaaS, Public/private/hybrid, Why cloud at all are working words now, not just definitions. If you remember one line: The same machines, rented by the minute. What does the cloud take off the IT job — and put on it?',
        story:
          'A learner’s lab script kept running after the experiment — the cloud bill hit four figures. Day 50 of Uneek Academy’s Zero to IT-Ready course. It became their best interview story: “I learned the meter with my own money.” Billing alarms first. The outcome is concrete — name the three ways to rent cloud computing and the four deployment models — and say why the cloud is not magic. Today’s hands-on: The three-rents test: name one real product for each of IaaS, PaaS, SaaS (e.g. What does the cloud take off the IT job — and put on it?',
      },
    },
  },
  {
    id: 'it-d51',
    month: 4,
    week: 8,
    day: 51,
    dayIndex: 51,
    type: 'video',
    video: {
      youtubeId: 'HuHJZDefmCc',
      title: 'Cloud Overview — complete cloud computing introduction (AWS, Azure, GCP)',
      by: 'Version IT · cloud fundamentals',
      note: 'The big three providers side by side — core services mapped onto everything you already know.',
    },
    title: 'AWS & Azure Fundamentals',
    duration: '30 min',
    summary:
      'By the end you can name the core services of AWS and Azure and map them onto the machines, disks, and networks from earlier weeks.',
    concepts: ['AWS core services', 'Azure core services', 'The mapping'],
    reflection:
      'Which provider would you start learning — and why? One line. (There is no wrong answer; there are only unexamined ones.)',
    tryOn:
      'The mapping drill aloud: “my VM is EC2 / Azure VM; my disk is EBS / Azure Disk; my subnets are a VPC / VNET; my firewall rules are security groups”. Six mappings — the translation that makes job ads readable.',
    cards: [
      {
        kind: 'hook',
        body: 'Two marketplaces, one trade: everything in AWS and Azure is the equipment you already know, renamed and rented.',
      },
      {
        kind: 'text',
        title: 'AWS core services (the first shelf)',
        body: 'EC2 — virtual machines. S3 — object storage (files and backups at scale). VPC — the virtual network (your subnets and routes). IAM — identities and permissions (the cloud’s Active Directory). RDS — managed databases. Route 53 — DNS. The names are quirky; the roles are your weeks 2–5.',
      },
      {
        kind: 'definition',
        title: 'Azure core services (Microsoft’s cloud)',
        body: 'Virtual Machines — compute. Blob Storage — object storage. Virtual Network (VNet) — networking. Entra ID (formerly Azure AD) — identity, the cloud’s domain controller. Azure SQL — managed databases. Azure DNS. Azure’s familiarity for Windows shops made it the natural extension of the domain you built last week.',
      },
      {
        kind: 'definition',
        title: 'The mapping (why it clicks fast)',
        body: 'Subnets and routes → VPC/VNet. Firewall rules → security groups / NSGs. VMs → EC2 / Azure VMs. DNS → Route 53 / Azure DNS. Directory → IAM / Entra ID. Backups → snapshots and object storage. Nothing is truly new — the vocabulary is. Candidates who map services to fundamentals answer cloud questions like mechanics naming parts.',
      },
      {
        kind: 'story',
        title: 'The interview that was a mapping test',
        body: '“What is a security group?” the interviewer asked. The candidate smiled: “a firewall rule, in cloud clothes — allow/deny by port, attached to the instance.” Follow-up: “and IAM?” — “the cloud’s directory: who may do what.” Two questions, two mappings. The vocabulary game had prepared both.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the provider overview (7), the six mappings from memory (8), AWS-shelf vs Azure-shelf matched (7), provider choice reasoned aloud (5), reflection (3).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AWS free tier & docs: aws.amazon.com/free — the console IS the course',
          'Microsoft Learn — Azure fundamentals path (free): learn.microsoft.com — search “az-900”',
          'John Savill’s AZ-900 study cram: youtube.com — search “John Savill AZ-900 study cram”',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'AWS S3 is best described as…',
        options: [
          'Object storage — files and backups at scale',
          'Virtual machines',
          'The DNS service',
          'The identity service',
        ],
        answer: 0,
        explanation: 'The shelves: EC2 compute, S3 storage, VPC network, IAM identity.',
        concept: 'AWS core services',
      },
      {
        kind: 'truefalse',
        question: 'A cloud security group is essentially a firewall rule attached to a compute instance.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Firewall rules, in cloud clothes.',
        concept: 'The mapping',
      },
      {
        kind: 'scenario',
        question: 'A Windows-shop company extends its on-prem domain to the cloud. The natural identity service: …',
        options: [
          'Entra ID (Azure AD) — the cloud’s domain controller, joined to what you built in week 7',
          'S3',
          'Route 53',
          'EC2',
        ],
        answer: 0,
        explanation: 'Azure’s familiarity — last week’s domain, extended.',
        concept: 'Azure core services',
      },
    ],
    share: {
      hook: 'Two marketplaces, one trade — renamed and rented.',
      question: 'What is your six-mapping version of the cloud?',
      posts: {
        reflective:
          'Day 51 of Uneek Academy’s Zero to IT-Ready: AWS and Azure fundamentals — EC2/S3/VPC/IAM and VMs/Blob/VNet/Entra ID, all mapped onto my weeks 2–5 machines. The mapping drill made job ads readable: a security group is a firewall rule in cloud clothes. The interview-that-was-a-mapping-test: two questions, two mappings. Today’s hands-on: The mapping drill aloud: “my VM is EC2 / Azure VM; my disk is EBS /. Today’s working words: AWS core services, Azure core services, The mapping — used, not just defined. The short version: Two marketplaces, one trade — renamed and rented. What is your six-mapping version of the cloud?',
        direct:
          'Day 51 of Uneek Academy’s IT course: the big two clouds, in fundamentals. AWS’s shelf (EC2, S3, VPC, IAM) and Azure’s (VMs, Blob, VNet, Entra ID) — renamed versions of the equipment I already know. The mapping is the skill. What I can now do after today: name the core services of AWS and Azure and map them onto the machines, disks, and networks from earlier weeks. Today’s working words: AWS core services, Azure core services, The mapping — used, not just defined. The short version: Two marketplaces, one trade — renamed and rented. What is your six-mapping version of the cloud?',
        story:
          '“What is a security group?” — “A firewall rule, in cloud clothes.” Day 51 of Uneek Academy’s Zero to IT-Ready course. “And IAM?” — “The cloud’s directory.” Two questions, two mappings. The vocabulary game had prepared both. The outcome is concrete — name the core services of AWS and Azure and map them onto the machines, disks, and networks from earlier weeks. My try-on: The mapping drill aloud: “my VM is EC2 / Azure VM; my disk is EBS /. The short version: Two marketplaces, one trade — renamed and rented. What is your six-mapping version of the cloud?',
      },
    },
  },
  {
    id: 'it-d52',
    month: 4,
    week: 8,
    day: 52,
    dayIndex: 52,
    type: 'video',
    video: {
      youtubeId: 'tuTbVNryHy0',
      title: 'AWS Security Tutorial: IAM, Permissions & Shared Responsibility Model',
      by: 'Cloud security fundamentals',
      note: 'The line that defines cloud security work — who secures what — with the IAM tools that enforce it.',
    },
    title: 'Cloud Networking, Shared Responsibility & Security',
    duration: '30 min',
    summary:
      'By the end you can draw the shared responsibility line and name the security controls a cloud beginner must configure.',
    concepts: ['Shared responsibility', 'Cloud networking', 'IAM & least privilege'],
    reflection:
      'In the shared responsibility model, what is ALWAYS the customer’s job — even in SaaS? One line. (It is the answer to most cloud breaches.)',
    tryOn:
      'The responsibility split aloud, three service models: for IaaS, PaaS, and SaaS, say what the provider secures and what you secure. Then the breach check: name one way EACH model fails when the customer forgets their half.',
    cards: [
      {
        kind: 'hook',
        body: 'Cloud security has one defining question: who secures what? Today’s line explains most breaches in the headlines — and most interview answers.',
      },
      {
        kind: 'text',
        title: 'Shared responsibility (the line)',
        body: 'The provider secures the BUILDING — hardware, hypervisor, network, physical security (“security OF the cloud”). You secure WHAT YOU PUT IN IT — data, access, configuration, guest OS patches where applicable (“security IN the cloud”). The split shifts with the model: IaaS = you patch the OS; SaaS = you manage access and data. Most cloud breaches are customer-side misconfiguration — open storage buckets, over-permissive IAM. The line is where your job lives.',
      },
      {
        kind: 'definition',
        title: 'Cloud networking (the familiar bones)',
        body: 'A VPC/VNet is your subnet plan (week 3) in the cloud: address ranges, subnets, route tables, internet gateways, NAT gateways (the border trick, managed). Security groups and NSGs are the firewall rules (week 6). Peering and VPNs connect clouds to offices (week 4’s tunnels). Design the cloud network like a small office — because that is what it is.',
      },
      {
        kind: 'definition',
        title: 'IAM & least privilege',
        body: 'IAM is the cloud’s directory (day 51’s mapping): users, groups, roles, policies. The security habit: LEAST PRIVILEGE — grant the minimum, prefer roles over long-lived keys, enable MFA everywhere, never commit credentials to code. The five “nevers” of cloud credentials (sharing keys, hard-coding secrets, admin-for-everyone) are the phishing-tells of the cloud world.',
      },
      {
        kind: 'list',
        title: 'The cloud security checklist (beginner’s set)',
        items: [
          'MFA on the root/admin account — before anything else.',
          'Least privilege IAM — roles, groups, minimal policies.',
          'Security groups default-deny — the week-6 posture, migrated.',
          'Billing alarm on — the four-figure story’s prevention.',
          'Storage buckets private by default — the headline breach of the decade.',
        ],
      },
      {
        kind: 'story',
        title: 'The open bucket',
        body: 'A company’s S3 bucket held customer backups — misconfigured “public read”. It was found by a scanner within days of creation. No hack: just an unchecked box. The shared responsibility line had the customer’s name written on that failure. Cloud security is mostly configuration — and configuration is mostly your job.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Set 30 minutes: watch the IAM & responsibility guide (7), the split spoken ×3 service models (7), cloud networking mapped to your office design (6), the five-nevers from memory (6), reflection (4).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Professor Messer — “Zero Trust” (Security+ SY0-701 1.2): professormesser.com',
          'AWS shared responsibility model page: aws.amazon.com — search “shared responsibility model”',
          'Jeremy’s IT Lab — “Virtualization & Cloud | Day 54”: youtube.com',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'In the shared responsibility model, the CUSTOMER always owns…',
        options: [
          'Their data, access control, and configuration — even in SaaS',
          'Physical datacentre security',
          'Hypervisor patching',
          'Hardware disposal',
        ],
        answer: 0,
        explanation: 'Security IN the cloud — where most breaches happen.',
        concept: 'Shared responsibility',
      },
      {
        kind: 'truefalse',
        question: 'A VPC is essentially your subnet plan — address ranges, subnets, routes — in cloud form.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Week 3’s plan, migrated.',
        concept: 'Cloud networking',
      },
      {
        kind: 'scenario',
        question: 'A storage bucket of customer backups is “public read”. The failure line: …',
        options: [
          'The customer’s side of shared responsibility — configuration, not hacking',
          'The provider’s hardware',
          'The network backbone',
          'A zero-day exploit',
        ],
        answer: 0,
        explanation: 'The open bucket — the headline breach of the decade.',
        concept: 'Shared responsibility',
      },
    ],
    share: {
      hook: 'One question defines cloud security: who secures what?',
      question: 'Where would YOU draw the line — and can you defend it in one breath?',
      posts: {
        reflective:
          'Day 52 of Uneek Academy’s Zero to IT-Ready: the shared responsibility line (OF the cloud vs IN the cloud), cloud networking as my office plan migrated (VPC = subnets, SGs = firewall rules), and IAM with least privilege + the five nevers. The open-bucket story: most cloud breaches are unchecked boxes. The line has the customer’s name on configuration. Names matter: Shared responsibility, Cloud networking, IAM & least privilege are working words now, not just definitions. The short version: One question defines cloud security: who secures what?. Where would YOU draw the line — and can you defend it in one breath?',
        direct:
          'Day 52 of Uneek Academy’s IT course: cloud security. The shared responsibility model — provider secures the building, you secure what you put in it. IAM least privilege, default-deny security groups, MFA on root, billing alarms on. The line is where the job lives. Do this today: The responsibility split aloud, three service models: for IaaS, PaaS, and SaaS, say what the provider secures and what you secure. Today’s working words: Shared responsibility, Cloud networking, IAM & least privilege — used, not just defined. Where would YOU draw the line — and can you defend it in one breath?',
        story:
          'A company’s S3 bucket of backups was “public read”. Found by a scanner in days. Day 52 of Uneek Academy’s Zero to IT-Ready course. No hack — an unchecked box. Cloud security is mostly configuration, and configuration is mostly your job. The outcome is concrete — draw the shared responsibility line and name the security controls a cloud beginner must configure. The drill I ran: The responsibility split aloud, three service models: for IaaS, PaaS, and SaaS, say what the provider secures and what you secure. Where would YOU draw the line — and can you defend it in one breath?',
      },
    },
  },
  {
    id: 'it-d53',
    month: 4,
    week: 8,
    day: 53,
    dayIndex: 53,
    type: 'interactive',
    title: 'Practice: Cloud-Service Matching & Cost Drills',
    duration: '30 min',
    summary:
      'The cloud vocabulary under drill: services matched to jobs, responsibility splits scored, and bills read like stories.',
    concepts: ['Service matching', 'Responsibility splits', 'Cost literacy'],
    exercise:
      'Three drill sets: (1) SERVICE MATCHING — twenty cards: “host a website”, “store backups”, “join the office domain”, “hand out names”… matched to EC2/S3/Entra ID/Route 53 and their Azure twins; (2) RESPONSIBILITY SPLITS — five scenarios scored on “provider or you?” with one-line justifications; (3) BILL READING — two sample bills read: what grew, which service, what alarm would have caught it.',
    tryOn:
      'The cost sentence: every service card gets its price shape said aloud (“per hour”, “per GB stored”, “per request”). Pricing literacy is what separates lab users from cloud professionals.',
    cards: [
      {
        kind: 'hook',
        body: 'Cloud fluency is three reflexes: naming the service, splitting the responsibility, and reading the meter. Today drills all three.',
      },
      {
        kind: 'list',
        title: 'The matching deck (the everyday twenty)',
        items: [
          'Host a website → EC2 / Azure VM (+ security group on 443).',
          'Store backups → S3 / Blob Storage (private!).',
          'Hand out names → Route 53 / Azure DNS.',
          'Manage who may do what → IAM / Entra ID.',
          'A managed database → RDS / Azure SQL.',
          'Join the office domain → VPN + Entra Connect — the hybrid bridge.',
        ],
      },
      {
        kind: 'definition',
        title: 'Bill reading (the meter’s stories)',
        body: 'A cloud bill tells stories: compute that ran all weekend, storage that quietly grew, data transfer nobody watched. Reading bills = spotting the story and asking “was that intended?”. The alarm habit (billing alerts at a threshold) turns the four-figure surprise into a four-cent notification.',
      },
      {
        kind: 'story',
        title: 'The weekend VM',
        body: 'A junior left a test VM running over a long weekend — $90 of “was that intended?”. The fix was culture, not technology: their team started a Friday checklist — stop test resources, check the meter. Cost literacy is a team sport, and the checklist is its ritual.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Full drill session (22): twenty service matches, five responsibility splits, two bills read with alarms designed. Price shapes spoken (5), scores logged (3). Checkpoint tomorrow — the deck is the study sheet.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AWS & Azure pricing calculators (free to explore): calculator.aws.com, azure.microsoft.com/pricing/calculator',
          'The provider mapping sheet from d51 — the deck’s source',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: '“Store seven years of backups, cheaply, safely.” The service shape: …',
        options: [
          'Object storage (S3/Blob) — private bucket, lifecycle rules, cents per GB',
          'A running VM with a big disk',
          'Route 53',
          'A managed database',
        ],
        answer: 0,
        explanation: 'Service + price shape — the matching deck’s full answer.',
        concept: 'Service matching',
      },
      {
        kind: 'truefalse',
        question: 'A billing alarm converts the four-figure surprise into a small early notification.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'The alarm habit — prevention in cents.',
        concept: 'Cost literacy',
      },
      {
        kind: 'scenario',
        question: 'The weekend VM cost $90. The sustainable fix: …',
        options: [
          'Culture — a Friday checklist to stop test resources and check the meter',
          'A bigger budget',
          'Slower VMs',
          'Ignoring small bills',
        ],
        answer: 0,
        explanation: 'Cost literacy is a team sport.',
        concept: 'Cost literacy',
      },
    ],
    share: {
      hook: 'Name the service, split the responsibility, read the meter.',
      question: 'Which drill set exposed the most gaps before the checkpoint?',
      posts: {
        reflective:
          'Day 53 of Uneek Academy’s Zero to IT-Ready: cloud drills — service matching (AWS and Azure twins), responsibility splits scored, and bills read like stories. The weekend-VM story: $90 of “was that intended?”. Price shapes now spoken aloud per card. Checkpoint tomorrow — deck ready. Today’s territory, mapped: The cloud vocabulary under drill: services matched to jobs, responsibility splits scored, and bills read like stories. The drill I ran: The cost sentence: every service card gets its price shape said aloud (“per hour”, “per GB stored”, “per request”). Which drill set exposed the most gaps before the checkpoint?',
        direct:
          'Day 53 of Uneek Academy’s IT course: practice day — cloud-service matching, shared-responsibility scenarios, and cost literacy (bills as stories, alarms as habits). Cloud Checkpoint 2 tomorrow. The ground covered today: The cloud vocabulary under drill: services matched to jobs, responsibility splits scored, and bills read like stories. Do this today: The cost sentence: every service card gets its price shape said aloud (“per hour”, “per GB stored”, “per request”). Names matter: Service matching, Responsibility splits, Cost literacy are working words now, not just definitions. Which drill set exposed the most gaps before the checkpoint?',
        story:
          'A junior left a test VM running over a long weekend — $90 of surprise. Day 53 of Uneek Academy’s Zero to IT-Ready course. The fix was a Friday checklist, not technology. Cost literacy is a team sport. The ground covered today: The cloud vocabulary under drill: services matched to jobs, responsibility splits scored, and bills read like stories. Today’s hands-on: The cost sentence: every service card gets its price shape said aloud (“per hour”, “per GB stored”, “per request”). The short version: Name the service, split the responsibility, read the meter. Which drill set exposed the most gaps before the checkpoint?',
      },
    },
  },
  {
    id: 'it-d54',
    month: 4,
    week: 8,
    day: 54,
    dayIndex: 54,
    type: 'interactive',
    title: 'Checkpoint 2: Cloud Fundamentals — Quiz and Free-Tier Lab',
    duration: '30 min',
    summary:
      'Second scored checkpoint: cloud concepts quiz plus the free-tier server lab — launched, secured, served, and shut down.',
    concepts: ['Checkpoint assessment', 'Free-tier practice', 'Secure and shut down'],
    exercise:
      'THE CHECKPOINT (scored, two parts): (1) QUIZ — the six questions below plus five flashcards from your cloud weak spots; 70% for the badge, retries allowed. (2) LAB: create a free-tier account (AWS or Azure), launch the SMALLEST instance, set a security group (allow only your IP on 22/443), serve a simple page, enable MFA on your account and a billing alarm — then SHUT EVERYTHING DOWN. WHAT YOU SHOULD SEE: the page served from a public IP, MFA on, an alarm configured, and the console showing zero running resources at the end. HINT: the “shut it down” checklist is part of the deliverable — write it BEFORE you launch.',
    tryOn:
      'The cost-warning ritual: before the lab, write down the expected cost (“free tier, ~$0 if shut down”) and the alarm threshold. Professionals plan the bill before the build.',
    cards: [
      {
        kind: 'hook',
        body: 'Checkpoint 2: your first real cloud account — built, secured, and torn down like a professional. The meter runs; so do you.',
      },
      {
        kind: 'text',
        title: 'How Checkpoint 2 works',
        body: 'Scored quiz (six questions + your flashcards) and the free-tier lab above. 70% for the badge; below it, the result maps your weak topics and offers a retry — never blocking. This checkpoint closes the cloud week; the capstone in week 10 assumes today’s console comfort.',
      },
      {
        kind: 'definition',
        title: 'Free-tier safety (the checklist)',
        body: 'Free tiers are real accounts with real meters. The checklist: smallest instance sizes only; billing alarm FIRST; MFA on root; everything tagged “training”; and a written SHUT-DOWN list (instance, storage, IP, snapshot) executed at the end. Treat the console like a workshop: clean as you go. The four-figure story looms as always — the checklist is its exorcism.',
      },
      {
        kind: 'story',
        title: 'The clean exit',
        body: 'A learner’s checkpoint lab ended with a screenshot most people never take: the console showing zero running resources and the alarm still armed. “That screenshot got me my first cloud interview,” they said — “it proved discipline, not just clicking.” Clean exits are rare, and rare things impress.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'Run the checkpoint (22): quiz, flashcards, the free-tier lab with the written shut-down list. Score and logs filed (3), the clean-exit screenshot saved (3), one paragraph on weak topics (2).',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'AWS / Azure free tier pages — the labs’ ground: aws.amazon.com/free, azure.microsoft.com/free',
          'Your shut-down checklist — it becomes the capstone’s runbook seed (week 10)',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Before launching a free-tier lab resource, the FIRST safety step is…',
        options: [
          'Set a billing alarm — the meter never stops',
          'Choose the biggest instance',
          'Share the account with the team',
          'Disable MFA for speed',
        ],
        answer: 0,
        explanation: 'The checklist’s first line.',
        concept: 'Secure and shut down',
      },
      {
        kind: 'truefalse',
        question: 'Checkpoint 2’s lab deliverables include a written shut-down list executed at the end.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Clean as you go — the professional ritual.',
        concept: 'Free-tier practice',
      },
      {
        kind: 'scenario',
        question: 'Your security group currently allows 0.0.0.0/0 on port 22. The secure adjustment: …',
        options: [
          'Allow only your IP on 22 — default-deny, week-6 posture, migrated',
          'Open 443 to everyone to compensate',
          'Leave it — free tier is safe',
          'Delete the instance immediately without logging',
        ],
        answer: 0,
        explanation: 'The posture travels with you.',
        concept: 'Secure and shut down',
      },
      {
        kind: 'mcq',
        question: 'The shared responsibility model says the customer’s constant duty is…',
        options: [
          'Data, access, and configuration — their half of the line',
          'Physical security of the datacentre',
          'Hypervisor patching',
          'Hardware inventory',
        ],
        answer: 0,
        explanation: 'Checkpoint-relevant — the line is the cloud’s core question.',
        concept: 'Checkpoint assessment',
      },
      {
        kind: 'truefalse',
        question: 'MFA on the cloud root account is a “first hour” control, not a later refinement.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Before anything else — the checklist’s opening move.',
        concept: 'Secure and shut down',
      },
      {
        kind: 'scenario',
        question: 'Checkpoint score below 70% on cloud networking. The method says…',
        options: [
          'Drill the VPC/VNet mapping and the office-plan migration for two days, retry',
          'Skip to the automation week',
          'Drop the cloud topic entirely',
          'Memorise the quiz answers',
        ],
        answer: 0,
        explanation: 'The map of what to revisit — checkpoints are direction.',
        concept: 'Checkpoint assessment',
      },
    ],
    share: {
      hook: 'Your first real cloud account — built, secured, torn down like a pro.',
      question: 'What did the clean-exit screenshot prove to you?',
      posts: {
        reflective:
          'Checkpoint 2 at Uneek Academy’s Zero to IT-Ready: cloud quiz + the free-tier lab — smallest instance, security group narrowed to my IP, page served, MFA on, billing alarm armed, and the clean-exit screenshot showing zero running resources. The shut-down checklist was written BEFORE the build. The clean-exit story: discipline, not just clicking. The ground covered today: Second scored checkpoint: cloud concepts quiz plus the free-tier server lab — launched, secured, served, and shut down. Names matter: Checkpoint assessment, Free-tier practice, Secure and shut down are working words now, not just definitions. What did the clean-exit screenshot prove to you?',
        direct:
          'Cloud Checkpoint 2 done (Uneek Academy): quiz plus my first real cloud lab — launched, secured (MFA, narrowed security group, billing alarm), served a page, and shut everything down with a written checklist. Free, safe, and portfolio-logged. Today’s territory, mapped: Second scored checkpoint: cloud concepts quiz plus the free-tier server lab — launched, secured, served, and shut down. The day’s vocabulary, now mine to use: Checkpoint assessment, Free-tier practice, Secure and shut down. If you remember one line: Your first real cloud account — built, secured, torn down like a pro. What did the clean-exit screenshot prove to you?',
        story:
          'A learner’s checkpoint ended with a rare screenshot: zero running resources, alarm still armed. Day 54 of Uneek Academy’s Zero to IT-Ready course. “It proved discipline, not just clicking.” Mine exists as of today. Today’s hands-on: The cost-warning ritual: before the lab, write down the expected cost (“free tier, ~$0 if shut down”) and the alarm threshold. Names matter: Checkpoint assessment, Free-tier practice, Secure and shut down are working words now, not just definitions. If you remember one line: Your first real cloud account — built, secured, torn down like a pro. What did the clean-exit screenshot prove to you?',
      },
    },
  },
  {
    id: 'it-d55',
    month: 4,
    week: 8,
    day: 55,
    dayIndex: 55,
    type: 'interactive',
    title: 'Game Day: Cloud Jeopardy & Bill Detective',
    duration: '30 min',
    summary:
      'Cloud week at game speed: service categories on the board, mystery bills, and responsibility-line debates.',
    concepts: ['Cloud recall', 'Cost detective work', 'The line, defended'],
    exercise:
      'Three games: (1) CLOUD JEOPARDY — categories (Compute, Storage, Network, Identity, The Line) with point values; answers in question form, teams or solo; (2) BILL DETECTIVE — three mystery bills: name the runaway resource in three questions; (3) LINE DEBATE — 60-second rounds: “whose fault?” — provider or customer? — argued both ways.',
    tryOn:
      'Debate rule: argue the side you disagree with at least once. The shared responsibility line has nuance — nuance is what senior answers sound like.',
    cards: [
      {
        kind: 'hook',
        body: 'Jeopardy boards, mystery meters, and responsibility debates: cloud week closes at game speed — where vocabulary becomes fluency.',
      },
      {
        kind: 'list',
        title: 'Bill detective deck (sample mysteries)',
        items: [
          '“$300 this month, was $30” → a NAT gateway’s data processing, or a forgotten instance.',
          '“Storage doubled overnight” → backup snapshots accumulating unpruned.',
          '“Biggest line: data transfer out” → traffic leaving the cloud — the meter’s quietest story.',
          'Each mystery solved in three questions: what changed? which service? what alarm?',
        ],
      },
      {
        kind: 'text',
        title: 'Why game the cloud',
        body: 'Cloud interviews are vocabulary and judgement in combination — and both survive games better than lectures. Jeopardy forces recall in question form; the detectives train the “was that intended?” instinct; the debates install the line’s nuance. By the final round, “who patches the OS in PaaS?” is a reflex, not a recital.',
      },
      {
        kind: 'story',
        title: 'The game night with a bill',
        body: 'A study group’s bill-detective round used a REAL member’s surprise invoice as the mystery. The group found the forgotten resource in four questions; the member saved the next month’s repeat. Then the debrief became a blog post. Play, it turns out, pays.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'All three games, full rounds (22), your own one mystery bill invented and swapped (5), scores logged (3). The Jeopardy board joins the week-10 olympiad.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'The cloud deck from d50–d53 — the board’s source',
          'Pricing calculators as a toy: calculator.aws.com, azure.microsoft.com/pricing/calculator',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Jeopardy: “This service is the cloud’s directory — who may do what.” Answer: …',
        options: ['What is IAM / Entra ID?', 'What is S3?', 'What is EC2?', 'What is Route 53?'],
        answer: 0,
        explanation: 'In question form — the game’s rule.',
        concept: 'Cloud recall',
      },
      {
        kind: 'truefalse',
        question: 'The debate rule: argue the side you disagree with at least once.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Nuance lives on the other side of slogans.',
        concept: 'The line, defended',
      },
      {
        kind: 'scenario',
        question: 'Mystery bill: “data transfer out” is the biggest line. The detective’s first question: …',
        options: [
          'What traffic is LEAVING the cloud — and was that intended?',
          'Which instance type is newest?',
          'Is the free tier active?',
          'Who created the account?',
        ],
        answer: 0,
        explanation: 'The meter’s quietest story — read backwards.',
        concept: 'Cost detective work',
      },
    ],
    share: {
      hook: 'Vocabulary becomes fluency at game speed.',
      question: 'Which round of the cloud games will stick with you longest?',
      posts: {
        reflective:
          'Game day, week 8 of Uneek Academy’s Zero to IT-Ready: Cloud Jeopardy (answers in question form), bill detective (three mysteries, three questions each), and responsibility-line debates argued both ways. The real-bill mystery round: play pays. “Who patches in PaaS?” is a reflex now. Today’s territory, mapped: Cloud week at game speed: service categories on the board, mystery bills, and responsibility-line debates. Today’s hands-on: Debate rule: argue the side you disagree with at least once. Names matter: Cloud recall, Cost detective work, The line, defended are working words now, not just definitions. Which round of the cloud games will stick with you longest?',
        direct:
          'Day 55 of Uneek Academy’s IT course: cloud game day. Jeopardy boards, mystery bills, and shared-responsibility debates. Cloud fluency = naming the service, splitting the line, reading the meter — all three at speed. The ground covered today: Cloud week at game speed: service categories on the board, mystery bills, and responsibility-line debates. Today’s task, if you are following along: Debate rule: argue the side you disagree with at least once. The day’s vocabulary, now mine to use: Cloud recall, Cost detective work, The line, defended. Which round of the cloud games will stick with you longest?',
        story:
          'A study group’s bill-detective round used a member’s real surprise invoice. Four questions found the forgotten resource. Day 55 of Uneek Academy’s Zero to IT-Ready course. The debrief became a blog post. Play, it turns out, pays. The ground covered today: Cloud week at game speed: service categories on the board, mystery bills, and responsibility-line debates. My try-on: Debate rule: argue the side you disagree with at least once. Names matter: Cloud recall, Cost detective work, The line, defended are working words now, not just definitions. Which round of the cloud games will stick with you longest?',
      },
    },
  },
  {
    id: 'it-d56',
    month: 4,
    week: 8,
    day: 56,
    dayIndex: 56,
    type: 'review',
    title: 'Week 8 Recap: The Cloud, Named and Metered',
    duration: '30 min',
    summary:
      'Five ideas: the three rents, the big two providers, the shared responsibility line, cost literacy, and Checkpoint 2. The cloud is no longer a buzzword.',
    concepts: ['Week 8 synthesis'],
    tryOn:
      'Teach-back: explain the shared responsibility model to someone non-technical — using a rented apartment analogy. Two minutes. Then file the clean-exit screenshot.',
    reviewTopics: [
      'IaaS/PaaS/SaaS & deployment models',
      'AWS & Azure core services',
      'Shared responsibility & cloud security',
      'Cost literacy & the meter',
      'Checkpoint 2: quiz + free-tier lab',
    ],
    cards: [
      {
        kind: 'hook',
        body: 'Eight weeks: parts, networks, domains — and now the cloud, which is all three, renamed and rented. Buzzword status: revoked.',
      },
      {
        kind: 'list',
        title: 'This week’s five concepts',
        items: [
          'The three rents — who patches what (d50)',
          'The big two — services mapped to fundamentals (d51)',
          'The line — provider vs customer (d52)',
          'The meter — bills as stories, alarms as habits (d53)',
          'Checkpoint 2 — built, secured, shut down (d54)',
        ],
      },
      {
        kind: 'text',
        title: 'Cloud in one sentence',
        body: 'The same machines, renamed and rented — with one defining line down the middle of every responsibility.',
      },
      {
        kind: 'practice',
        title: 'Practice task',
        body: 'The apartment-analogy teach-back, portfolio filing, and your one confusing thing — week 9 speaks the languages of automation.',
      },
      {
        kind: 'list',
        title: 'References & open resources',
        items: [
          'Your cloud artefacts — the checklist, the clean exit, the checkpoint score',
          'Microsoft Learn AZ-900 & AWS Cloud Practitioner paths — the depth shelves from here',
        ],
      },
    ],
    questions: [
      {
        kind: 'mcq',
        question: 'Cloud, in one sentence, is…',
        options: [
          'The same machines, renamed and rented — with one defining line down the middle of responsibility',
          'Computing resources delivered over the internet on demand',
          'Someone else’s computers, with a meter attached',
          'AWS, Azure, and Google Cloud’s shared datacentres',
        ],
        answer: 0,
        explanation: 'The week’s thesis.',
        concept: 'Week 8 synthesis',
      },
      {
        kind: 'truefalse',
        question: 'Your free-tier lab and clean-exit screenshot form portfolio evidence of cloud discipline.',
        options: ['True', 'False'],
        answer: 0,
        explanation: 'Discipline, not just clicking.',
        concept: 'Week 8 synthesis',
      },
      {
        kind: 'scenario',
        question: 'A friend asks “is the cloud secure?”. The mature answer: …',
        options: [
          'Secure as the shared responsibility line is drawn — provider secures the building; you secure your half',
          'Yes, always',
          'No, never',
          'Only if you pay more',
        ],
        answer: 0,
        explanation: 'The line is the answer — and the nuance sounds senior.',
        concept: 'Week 8 synthesis',
      },
    ],
    share: {
      hook: 'Buzzword status: revoked.',
      question: 'What is your one confusing thing heading into automation week?',
      posts: {
        reflective:
          'Week 8 recap (Uneek Academy’s Zero to IT-Ready, Extension): the three rents, AWS and Azure mapped to my fundamentals, the shared responsibility line, cost literacy, and Checkpoint 2 — built, secured, shut down. The apartment-analogy teach-back landed. “The same machines, renamed and rented.” The cloud is named and metered. The ground covered today: Five ideas: the three rents, the big two providers, the shared responsibility line, cost literacy, and Checkpoint 2. The day’s vocabulary, now mine to use: Week 8 synthesis. If you remember one line: Buzzword status: revoked. What is your one confusing thing heading into automation week?',
        direct:
          'Week 8 done (Zero to IT-Ready): cloud fundamentals — models, providers, the responsibility line, the meter, and a real free-tier lab with a clean exit. Week 9: PowerShell, Bash, and Python — the languages that run it all. What today covered, in one line: Five ideas: the three rents, the big two providers, the shared responsibility line, cost literacy, and Checkpoint 2. Do this today: Teach-back: explain the shared responsibility model to someone non-technical — using a rented apartment analogy. Today’s working words: Week 8 synthesis — used, not just defined. What is your one confusing thing heading into automation week?',
        story:
          'Explained the shared responsibility model to my cousin with a rented-apartment analogy. Week 8 of Uneek Academy’s Zero to IT-Ready course. She got it: the landlord secures the building; you lock your door. The cloud is no longer a buzzword. The ground covered today: Five ideas: the three rents, the big two providers, the shared responsibility line, cost literacy, and Checkpoint 2. Today’s hands-on: Teach-back: explain the shared responsibility model to someone non-technical — using a rented apartment analogy. The day’s vocabulary, now mine to use: Week 8 synthesis. What is your one confusing thing heading into automation week?',
      },
    },
  },
];
