import type { CourseConfig } from './types';

export const MONTH_ACCENTS = [
  { month: 1, name: 'Indigo', hex: '#4F46E5', text: 'white' as const },
  { month: 2, name: 'Violet', hex: '#8B5CF6', text: 'white' as const },
  { month: 3, name: 'Teal', hex: '#14B8A6', text: 'ink' as const },
  { month: 4, name: 'Sky', hex: '#0EA5E9', text: 'ink' as const },
  { month: 5, name: 'Orange', hex: '#FF7A45', text: 'ink' as const },
  { month: 6, name: 'Amber', hex: '#FFB020', text: 'ink' as const },
];

export const psychology: CourseConfig = {
  slug: 'psychology',
  title: 'Psychology: How People Think',
  tagline: 'Understand people. Read situations. Connect without pretending.',
  description:
    'A six-month daily program that takes a complete beginner to a confident, practical understanding of how people think, decide, and communicate — including how to read situations and reach guarded people with respect, not tricks.',
  level: 'Beginner to advanced',
  totalWeeks: 26,
  totalDays: 182,
  levelTitles: [
    { title: 'Observer', xp: 0 },
    { title: 'Analyst', xp: 500 },
    { title: 'Reader', xp: 1500 },
    { title: 'Strategist', xp: 3000 },
    { title: 'Expert', xp: 5000 },
  ],
  months: [
    {
      title: 'Foundations of the Mind',
      weeks: 4,
      topics:
        'What psychology is, brain basics, perception, attention, memory, how thoughts form, emotions vs. thoughts.',
      accent: '#4F46E5',
      accentText: 'white',
    },
    {
      title: 'Why People Think the Way They Do',
      weeks: 4,
      topics:
        'Cognitive biases, mental shortcuts, beliefs and worldview, upbringing and culture, habits and identity.',
      accent: '#8B5CF6',
      accentText: 'white',
    },
    {
      title: 'Personality and Reading People',
      weeks: 5,
      topics:
        'Personality models, temperament, motivation and needs, body language, tone, micro-expressions (with honest limits).',
      accent: '#14B8A6',
      accentText: 'ink',
    },
    {
      title: 'Communication and Connection',
      weeks: 4,
      topics:
        'Active listening, questioning, framing, rapport, empathy, finding someone’s mental framework through conversation.',
      accent: '#0EA5E9',
      accentText: 'ink',
    },
    {
      title: 'Influence and Difficult People',
      weeks: 5,
      topics:
        'Persuasion principles, resistance and defensiveness, approaching guarded people, handling conflict, emotional regulation, ethics of influence.',
      accent: '#FF7A45',
      accentText: 'ink',
    },
    {
      title: 'Mastery and Application',
      weeks: 4,
      topics:
        'Group psychology, decision-making, social dynamics, case studies, a capstone project, final assessment.',
      accent: '#FFB020',
      accentText: 'ink',
    },
  ],
  status: 'live',
  coverIllustration: 'brain',
  coverImage: '/images/course-psychology.jpg',
};

export const moreCourses: CourseConfig[] = [
  {
    slug: 'communication',
    title: 'Communication: Say It So It Lands',
    tagline: 'Clarity, presence, and words that work in real rooms — built for quiet people.',
    description:
      'A daily program on speaking clearly, listening deeply, and handling hard conversations — with exact words to borrow, tiny brave actions every day, and a rhythm designed for timid speakers. Same weekly engine as Psychology: five learn days, one review, one rest.',
    level: 'Beginner to intermediate',
    totalWeeks: 16,
    totalDays: 112,
    levelTitles: [
      { title: 'Beginner', xp: 0 },
      { title: 'Speaker', xp: 600 },
      { title: 'Connector', xp: 1800 },
      { title: 'Communicator', xp: 3600 },
    ],
    months: [
      {
        title: 'Foundations of Clear Speech',
        weeks: 4,
        topics:
          'Speaking anxiety and the spotlight effect, the 3-second pause, clarity and structure (What–So What–Now What), micro-bravery scripts for timid speakers, message vs. reception in writing.',
        accent: '#14B8A6',
        accentText: 'ink',
      },
      {
        title: 'Listening and Rapport',
        weeks: 4,
        topics:
          'Active listening that people can feel, questions that open doors, small talk without panic, remembering names, reading rooms, warmth without performance.',
        accent: '#0EA5E9',
        accentText: 'ink',
      },
      {
        title: 'Difficult Conversations',
        weeks: 4,
        topics:
          'Saying no without guilt, boundaries with exact sentences, handling criticism, disagreeing kindly, repair after conflict, staying calm when it is personal.',
        accent: '#FF7A45',
        accentText: 'ink',
      },
      {
        title: 'Presence and Influence',
        weeks: 4,
        topics:
          'Storytelling that lands, speaking to groups without shrinking, persuasion with integrity, interviews and pitches, a capstone: the conversation you have been avoiding.',
        accent: '#FFB020',
        accentText: 'ink',
      },
    ],
    status: 'live',
    coverIllustration: 'speech',
    coverImage: '/images/course-communication.jpg',
  },
  {
    slug: 'networking',
    title: 'Networking: The Psychology of Connection',
    tagline:
      'Walk into any room, start real conversations, and build a web of relationships that compounds — without pretending to be someone you are not.',
    description:
      'An eight-week daily program on the psychology of networking: how connection actually works, how to start and deepen relationships, how to manage them over time, and how to work — and run — any room. Built for quiet people and busy people: tiny brave actions every day, exact words to borrow, and a capstone network map with a 30-day plan. By the end you can start conversations with strangers, follow up within 72 hours, maintain your circles without overwhelm, ask for and give help well, and navigate or host any room with calm — a predictable, demonstrable mastery you can see on paper.',
    level: 'Beginner to advanced',
    totalWeeks: 8,
    totalDays: 56,
    levelTitles: [
      { title: 'Newcomer', xp: 0 },
      { title: 'Greeter', xp: 350 },
      { title: 'Connector', xp: 900 },
      { title: 'Convener', xp: 1800 },
      { title: 'Networker', xp: 3200 },
    ],
    months: [
      {
        title: 'Why Connection Works',
        weeks: 2,
        topics:
          'The science of belonging and why networking feels fake, warmth and competence, vulnerability as the doorway, weak ties and small talk, the spotlight effect, the introvert advantage, remembering names.',
        accent: '#F25C54',
        accentText: 'white',
      },
      {
        title: 'How to Network',
        weeks: 2,
        topics:
          'The three-question ladder, listening people can feel, speaking so others lean in, graceful exits, the 72-hour follow-up, informational interviews, asking without flinching, give-first reciprocity, digital networking without cringe.',
        accent: '#0EA5E9',
        accentText: 'white',
      },
      {
        title: 'Relationship & Room Management',
        weeks: 2,
        topics:
          "Dunbar's layers and a maintenance budget, presence in a phone world, bids and turning toward, maintenance calendars, repair and renegotiation, reading a room in 60 seconds, working a room as an introvert, hosting and brokering introductions.",
        accent: '#14B8A6',
        accentText: 'white',
      },
      {
        title: 'Mastery and Your Network',
        weeks: 2,
        topics:
          'Status and the room’s hidden ladder, speaking up for yourself, handling takers and difficult rooms, cross-cultural rooms, the network audit, your personal board of advisors, generosity systems, the capstone: network map and 30-day plan.',
        accent: '#FFB020',
        accentText: 'white',
      },
    ],
    status: 'live',
    coverIllustration: 'network',
    coverImage: '/images/course-networking.jpg',
  },
  {
    slug: 'voiceover',
    title: 'Voiceover: Make Your Voice Work',
    tagline:
      'Ads, characters, narration and the working life behind them — thirty focused minutes a day to a real demo and a working practice.',
    description:
      'A six-week daily program for aspiring voiceover artists, in 30-minute sessions: every week has three lecture days, two practice days in the booth, one game day, and one recap. You will cover commercials and promo reads, character and role-play voice acting for animation and games, audiobook and e-learning narration, mic technique and home-studio craft with open-source tools, auditions and demo production, and the business of getting paid. By the end you will have recorded an ad, characters, and narration; produced a mini-demo; run three real auditions; and left with a 30-day plan — a demonstrable, predictable outcome you can hear on playback.',
    level: 'Beginner to intermediate',
    totalWeeks: 6,
    totalDays: 42,
    levelTitles: [
      { title: 'Fresh Voice', xp: 0 },
      { title: 'Reader', xp: 250 },
      { title: 'Voice Actor', xp: 700 },
      { title: 'Performer', xp: 1500 },
      { title: 'Working Voice', xp: 2600 },
    ],
    months: [
      {
        title: 'Your Instrument',
        weeks: 2,
        topics:
          'What voiceover really is and the acting core, breath support, warm-ups and vocal health, diction and resonance, cold reads, mic technique, home studio on a budget, recording and editing with open-source tools.',
        accent: '#8B5CF6',
        accentText: 'white',
      },
      {
        title: 'The Genres',
        weeks: 2,
        topics:
          'Commercial reads decoded — hard sell, soft sell, conversational; pacing, emphasis and timing; energy and presence; character voice building; animation and games acting; audiobooks and long-form narration.',
        accent: '#FF7A45',
        accentText: 'white',
      },
      {
        title: 'The Working Voice',
        weeks: 2,
        topics:
          'Taking direction and fast adjustments, auditions done well, demo reels that book, rates and usage, client care and vocal longevity, the 30-day plan, and the capstone: mini-demo plus audition pack.',
        accent: '#0EA5E9',
        accentText: 'white',
      },
    ],
    status: 'live',
    coverIllustration: 'mic',
    coverImage: '/images/course-voiceover.jpg',
  },
  {
    slug: 'voiceover-advanced',
    title: 'Voiceover II: Intermediate to Advanced',
    tagline:
      'Design voices, master the paid genres, run pro sessions, and price the work — six focused weeks for the voice that is ready to work.',
    description:
      'The six-week continuation for voiceover artists who completed the foundation (or equivalent practice), in the same 30-minute daily rhythm: three lecture days, two booth-practice days, one game day, and one recap each week. You will master resonance and read architecture; design original characters with matrices, anchors, and dialects learned responsibly; work the paid genres — promo and trailer, e-learning and corporate, brand storytelling; sustain audiobook, documentary, and game sessions at professional standard; process files to spec with the mastering chain; direct yourself through solo sessions and pickups; and price, contract, and market the work — rates and usage, AI voice rights, renewals, and the repeat-client engine. By the end you will hold a pro demo, a rate card, a usage calendar, and the business habits of a working artist.',
    level: 'Intermediate to advanced',
    totalWeeks: 6,
    totalDays: 42,
    levelTitles: [
      { title: 'Working Voice', xp: 0 },
      { title: 'Versatile Voice', xp: 250 },
      { title: 'Character Actor', xp: 700 },
      { title: 'Session Pro', xp: 1500 },
      { title: 'Working Artist', xp: 2600 },
    ],
    months: [
      {
        title: 'Range & Design',
        weeks: 2,
        topics:
          'Resonance and placement mastery, read architecture (subtext, phrasing, emphasis), dynamics and the emotional palette; character design from archetypes and breaks, the voice matrix, anchors and families, accents and dialects learned sound-by-sound with responsibility.',
        accent: '#12B886',
        accentText: 'white',
      },
      {
        title: 'Genre Mastery',
        weeks: 2,
        topics:
          'Promo and trailer architecture, e-learning and corporate registers, brand storytelling and long-form commercials, brief fidelity and direction marathons; audiobook mastery at series scale, game sessions and performance capture, documentary styles and the observer’s ethic, full-cast ensemble work.',
        accent: '#FFB020',
        accentText: 'white',
      },
      {
        title: 'The Working Artist',
        weeks: 2,
        topics:
          'The mastering chain (EQ, compression, polish), pickups and punch-ins, self-direction and solo quality gates, diagnostic rescue; rates and value, usage clauses and AI voice rights, the repeat-client engine; capstone pro demo, rate card, usage calendar, and market day.',
        accent: '#F25C54',
        accentText: 'white',
      },
    ],
    status: 'live',
    coverIllustration: 'mic',
    coverImage: '/images/course-voiceover-advanced.jpg',
  },
  {
    slug: 'it-infrastructure',
    title: 'IT & Network Infrastructure: Zero to IT-Ready',
    tagline:
      'From “what is a network?” to job-ready — networks, servers, security, cloud, and automation, learned by doing, thirty minutes a day.',
    description:
      'A practical, career-oriented ten-week course that takes absolute beginners and career-changers to IT-ready — help desk, IT support, and junior network and infrastructure roles. No prior networking knowledge assumed, and no OSI-first textbook tour: you start with what a network IS and build up. In the house rhythm of 30-minute daily sessions (three lectures, two practice days, one game day, one recap each week), you will learn computer parts and how the internet physically works; IPv4 addressing and subnetting by hand; DNS, DHCP and TLS through the story of one web request; Linux, servers, RAID, backups and a documented virtual lab; firewalls, the CIA triad and the help-desk craft; Windows Server, Active Directory and Group Policy; cloud fundamentals (AWS/Azure, shared responsibility, cost discipline); PowerShell, Bash and Python for real IT tasks; and you will finish with a capstone small-office network — diagram, IP plan, security plan and one-pager — defended like a real project. Every lesson carries open references and a daily hands-on try-on; checkpoints at weeks 3, 6, 8 and 10 measure readiness. Weeks 1–6 are the Core (IT Foundations Ready); weeks 7–10 the Extension (IT-Ready).',
    level: 'Zero-knowledge to job-ready',
    totalWeeks: 10,
    totalDays: 70,
    levelTitles: [
      { title: 'Plugged In', xp: 0 },
      { title: 'IT Explorer', xp: 350 },
      { title: 'Help-Desk Ready', xp: 1100 },
      { title: 'Network Builder', xp: 2400 },
      { title: 'IT-Ready', xp: 4200 },
    ],
    months: [
      {
        title: 'IT Foundations',
        weeks: 2,
        topics:
          'What a network IS and why it matters (no OSI-first tour); what is inside a computer — parts, specs, form factors; how the internet physically works — cables, routers, ISPs; Windows, macOS, Linux, files and the command line; the language of IT jobs — roles, salary bands, certifications; your first hands-on lab and the portfolio habit.',
        accent: '#4F46E5',
        accentText: 'white',
      },
      {
        title: 'Networks & Addressing',
        weeks: 2,
        topics:
          'IP addresses, MAC addresses and ports; switches, routers and Wi-Fi; IPv4 addressing and subnetting by hand; DNS, DHCP and TLS through the story of one web request; packet flows, ARP and routing basics; a four-department IP plan; the OSI and TCP/IP models taught LAST as the vocabulary of everything you have already met; Checkpoint 1.',
        accent: '#0EA5E9',
        accentText: 'white',
      },
      {
        title: 'Systems, Security & the Desk',
        weeks: 2,
        topics:
          'Linux CLI, administration and SSH; servers and their roles; VMs vs containers; RAID, storage and the 3-2-1 backup ritual; the security mindset, the CIA triad, firewalls and ACLs; network troubleshooting commands and the troubleshooting tree; the help-desk craft — tickets, empathy and escalation; the IT Foundations Ready recap and Core Final.',
        accent: '#14B8A6',
        accentText: 'white',
      },
      {
        title: 'Windows Server & Cloud',
        weeks: 2,
        topics:
          'Windows Server installation and roles; Active Directory and Group Policy; shared folders, NTFS permissions and the help-desk script; a mini-domain lab; cloud concepts (IaaS/PaaS/SaaS, deployment models); AWS and Azure core services; shared responsibility, cloud security and cost literacy; Checkpoint 2 with the free-tier lab.',
        accent: '#8B5CF6',
        accentText: 'white',
      },
      {
        title: 'Automation & Capstone',
        weeks: 2,
        topics:
          'PowerShell pipelines and cmdlets; Bash scripting basics; Python for IT tasks; the comment-predict-explain reading protocol; two real scripts (reachability, users-from-CSV); the capstone small-office network — topology, IP plan, security and redundancy — defended; interview preparation, the certification roadmap and the 90-day plan; the cumulative drill, the Final Checkpoint and the IT Olympics.',
        accent: '#FF7A45',
        accentText: 'white',
      },
    ],
    status: 'live',
    coverIllustration: 'server',
    coverImage: '/images/course-it-infrastructure.jpg',
  },
  {
    slug: 'finance',
    title: 'Personal Finance: Money With Intention',
    tagline: 'Build calm, durable money habits one small lesson a day.',
    description:
      'Budgeting, saving, investing basics, and the psychology of spending — practical, jargon-free, and paced for real life.',
    level: 'Beginner',
    totalWeeks: 12,
    totalDays: 84,
    levelTitles: [
      { title: 'Starter', xp: 0 },
      { title: 'Planner', xp: 500 },
      { title: 'Builder', xp: 1500 },
    ],
    months: [
      {
        title: 'Money Basics',
        weeks: 4,
        topics: 'Cash flow, habits, goals, simple investing.',
        accent: '#FFB020',
        accentText: 'ink',
      },
    ],
    status: 'coming_soon',
    coverIllustration: 'coins',
    coverImage: '/images/course-finance.jpg',
  },
];

export const allCourses: CourseConfig[] = [psychology, ...moreCourses];

export function getCourse(slug: string): CourseConfig | undefined {
  return allCourses.find((c) => c.slug === slug);
}

export function monthForWeek(course: CourseConfig, week: number): number {
  let start = 1;
  for (let i = 0; i < course.months.length; i++) {
    const m = course.months[i];
    if (week >= start && week < start + m.weeks) return i + 1;
    start += m.weeks;
  }
  return 1;
}

export function accentForMonth(month: number) {
  return MONTH_ACCENTS[(month - 1) % MONTH_ACCENTS.length];
}
