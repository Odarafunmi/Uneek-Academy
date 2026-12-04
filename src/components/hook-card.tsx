'use client';

import { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Download, Copy, Check } from 'lucide-react';
import type { LessonShare } from '@/lib/types';

type Template = 'quote' | 'definition' | 'question';
type StyleMode = 'minimalist' | 'interactive';

/** Minimalist: clean text on a background — gradients and solids, user-selectable. */
const MINIMALIST_PRESETS = [
  {
    id: 'indigo-dusk',
    name: 'Indigo Dusk',
    bg: 'linear-gradient(135deg, #0F1226 0%, #4F46E5 55%, #8B5CF6 100%)',
    fg: '#FFFFFF',
    sub: 'rgba(255,255,255,0.72)',
  },
  {
    id: 'violet-haze',
    name: 'Violet Haze',
    bg: 'linear-gradient(135deg, #1D2147 0%, #7A73FF 100%)',
    fg: '#FFFFFF',
    sub: 'rgba(255,255,255,0.72)',
  },
  {
    id: 'deep-ocean',
    name: 'Deep Ocean',
    bg: 'linear-gradient(135deg, #0B0D1E 0%, #14B8A6 130%)',
    fg: '#FFFFFF',
    sub: 'rgba(255,255,255,0.72)',
  },
  {
    id: 'warm-sun',
    name: 'Warm Sun',
    bg: 'linear-gradient(135deg, #FFB020 0%, #FF7A45 100%)',
    fg: '#0F1226',
    sub: 'rgba(15,18,38,0.72)',
  },
  {
    id: 'mist',
    name: 'Mist',
    bg: '#F5F6FB',
    fg: '#0F1226',
    sub: '#5B6078',
  },
  {
    id: 'ink',
    name: 'Ink',
    bg: '#0F1226',
    fg: '#FFFFFF',
    sub: 'rgba(255,255,255,0.65)',
  },
];

/**
 * Interactive: photography with a rising overlay and text at the bottom.
 * Each photo illustrates a theme the card text is usually about; `keys` power
 * the wording matcher so the default photo aligns with what the card says.
 */
type Photo = {
  id: string;
  src: string;
  name: string;
  keys: string[];
  /** owning course slug — course-tailored card imagery */
  course?: string;
};

const PHOTOS: Photo[] = [
  {
    id: 'courage',
    src: '/images/card-courage.jpg',
    name: 'Speaking up',
    keys: ['courage', 'brave', 'speak up', 'first step', 'nervous', 'fear', 'quiet', 'hand', 'meeting', 'ask'],
  },
  {
    id: 'conversation',
    src: '/images/card-conversation.jpg',
    name: 'Real conversation',
    keys: ['conversation', 'talk', 'listen', 'say', 'words', 'question', 'pause', 'silence', 'friend', 'wrong', 'response'],
  },
  {
    id: 'reflection',
    src: '/images/card-reflection.jpg',
    name: 'Quiet reflection',
    keys: ['story', 'tell yourself', 'reflect', 'journal', 'yourself', 'think', 'mindset', 'belief', 'inner'],
  },
  {
    id: 'habits',
    src: '/images/card-habits.jpg',
    name: 'Daily habits',
    keys: ['habit', 'routine', 'practice', 'every day', 'daily', 'small', 'again', 'start', 'finish', 'discipline', 'show up'],
  },
  {
    id: 'learning',
    src: '/images/card-learning.jpg',
    name: 'Deep learning',
    keys: ['learn', 'study', 'book', 'curious', 'read', 'skill', 'grow', 'attention', 'focus', 'memory', 'smart', 'iq'],
  },
  {
    id: 'feelings',
    src: '/images/card-feelings.jpg',
    name: 'Sitting with feelings',
    keys: ['feel', 'emotion', 'mood', 'tired', 'battery', 'energy', 'rest', 'calm', 'anxious', 'sad', 'happy', 'safe', 'emotional'],
  },
  {
    id: 'voice',
    src: '/images/card-voice.jpg',
    name: 'In the booth',
    keys: ['voice', 'mic', 'microphone', 'booth', 'vocal', 'warm-up', 'warm up', 'breath', 'script', 'take', 'demo', 'character', 'narrat', 'voiceover', 'read', 'resonance', 'pitch', 'articulation', 'twister', 'plosive'],
  },
  {
    id: 'studio',
    src: '/images/card-studio.jpg',
    name: 'The studio session',
    keys: ['studio', 'edit', 'export', 'file', 'engineer', 'master', 'chain', 'noise', 'level', 'punch', 'pickup', 'audacity', 'spec', 'record', 'software', 'setup', 'wave'],
  },
  {
    id: 'network',
    src: '/images/card-network.jpg',
    name: 'Making connections',
    keys: ['network', 'connect', 'contact', 'outreach', 'pitch', 'client', 'referral', 'negotiat', 'meeting', 'event', 'introduct', 'community', 'stranger', 'rapport', 'circle', 'room', 'rate', 'contract', 'renewal', 'usage'],
  },
  {
    id: 'money',
    src: '/images/card-money.jpg',
    name: 'Money with intention',
    keys: ['money', 'budget', 'save', 'invest', 'price', 'fee', 'pay', 'cost', 'invoice', 'business', 'value', 'worth', 'finance', 'deal', 'quote', 'paid', 'buy', 'earning', 'income'],
  },
  {
    id: 'mind',
    src: '/images/card-mind.jpg',
    name: 'The quiet mind',
    keys: ['psychology', 'mental', 'brain', 'motive', 'attitude', 'perception', 'aware', 'identity', 'cognitive', 'wellbeing', 'self-', 'confidence', 'decision', 'belief', 'memory', 'focus'],
  },
  {
    id: 'stage',
    src: '/images/card-stage.jpg',
    name: 'Speaking to people',
    keys: ['speak', 'presentation', 'present', 'audience', 'stage', 'workshop', 'teach', 'training', 'seminar', 'lecture', 'class', 'speech', 'communicat', 'explain', 'share', 'public'],
  },
  {
    id: 'growth',
    src: '/images/card-growth.jpg',
    name: 'The road ahead',
    keys: ['journey', 'path', 'progress', 'month', 'week', 'plan', 'roadmap', 'goal', 'future', 'milestone', 'continue', 'ahead', 'next', 'develop', 'steady', 'improv', 'grow', 'practice', 'routine'],
  },
  {
    id: 'celebrate',
    src: '/images/card-celebrate.jpg',
    name: 'Milestone moment',
    keys: ['done', 'complete', 'finish', 'final', 'win', 'won', 'celebrat', 'olympic', 'medal', 'achievement', 'success', 'proud', 'capstone', 'graduat', 'shipped', 'passed'],
  },
  // ——— IT & Network Infrastructure (course-tailored) ———
  {
    id: 'it-cables',
    src: '/images/card-it-cables.jpg',
    name: 'Patch panel & cables',
    keys: ['cable', 'ethernet', 'patch', 'rj45', 'connector', 'fiber', 'fibre', 'wire', 'plug', 'cat6', 'cat5', 'twisted pair', 'punch', 'panel', 'crimp', 'straight-through', 'crossover', 'physical', 'media', 'strand', 'copper', 'utp', 'stp'],
    course: 'it-infrastructure',
  },
  {
    id: 'it-servers',
    src: '/images/card-it-servers.jpg',
    name: 'Servers & hardware',
    keys: ['server', 'rack', 'hardware', 'component', 'motherboard', 'cpu', 'ram', 'memory', 'storage', 'disk', 'drive', 'raid', 'backup', 'nas', 'boot', 'bios', 'form factor', 'spec', 'power', 'machine', 'upgrade', 'slot', 'memory', 'gb', 'ssd', 'hdd', 'virtuali', 'vm', 'container', 'hypervisor', 'proxmox', 'esxi', 'ubuntu', 'debian', 'linux'],
    course: 'it-infrastructure',
  },
  {
    id: 'it-desk',
    src: '/images/card-it-desk.jpg',
    name: 'Home lab & troubleshooting',
    keys: ['router', 'switch', 'access point', 'modem', 'wifi', 'wi-fi', 'wireless', 'terminal', 'command', 'cli', 'prompt', 'troubleshoot', 'ping', 'ipconfig', 'ifconfig', 'diagnose', 'home lab', 'homelab', 'ssh', 'laptop', 'desktop', 'monitor', 'keyboard', 'help desk', 'helpdesk', 'ticket', 'support', 'fix', 'repair', 'os', 'operating system', 'windows', 'macos', 'file', 'folder', 'desktop', 'cmd', 'powershell', 'bash', 'shell', 'script', 'automation', 'command line'],
    course: 'it-infrastructure',
  },
  {
    id: 'it-cloud',
    src: '/images/card-it-cloud.jpg',
    name: 'Cloud & data centre',
    keys: ['cloud', 'aws', 'azure', 'gcp', 'iaas', 'paas', 'saas', 'vpc', 'region', 'elastic', 'scale', 'hosting', 'provider', 'data centre', 'datacenter', 'server room', 'network', 'subnet', 'ip address', 'addressing', 'binary', 'dhcp', 'dns', 'packet', 'protocol', 'tcp', 'udp', 'port', 'routing', 'route', 'vlan', 'vpn', 'gateway', 'nat', 'encapsulation', 'osi', 'layer', 'bandwidth', 'latency', 'traffic', 'wireshark', 'capture', 'packet tracer'],
    course: 'it-infrastructure',
  },
  {
    id: 'it-security',
    src: '/images/card-it-security.jpg',
    name: 'Security & trust',
    keys: ['security', 'firewall', 'privacy', 'encrypt', 'lock', 'hacker', 'phishing', 'password', 'permission', 'acl', 'trust', 'threat', 'vulnerability', 'malware', 'virus', 'risk', 'safe', 'protect', 'cia', 'authentication', 'mfa', 'identity', 'access', 'incident', 'zero trust', 'social engineering', 'attack', 'breach', 'audit', 'rule', 'default-deny', 'allow', 'deny', 'filter'],
    course: 'it-infrastructure',
  },
  {
    id: 'it-capstone',
    src: '/images/card-it-capstone.jpg',
    name: 'Design & the road ahead',
    keys: ['topology', 'diagram', 'design', 'plan', 'office network', 'capstone', 'spec', 'blueprint', 'map', 'documentation', 'portfolio', 'interview', 'certification', 'cert', 'career', 'job', 'resume', 'checkpoint', 'exam', 'final', 'review', 'recap', 'olympiad', 'celebrat', 'graduat', 'achievement', 'done', 'complete', '90-day', 'roadmap', 'milestone', 'lab log', 'artefact', 'artifact', 'one-pager', 'budget', 'bill of materials'],
    course: 'it-infrastructure',
  },
  // ——— Networking: Connecting with Purpose (course-tailored) ———
  {
    id: 'net-cafe',
    src: '/images/card-net-cafe.jpg',
    name: 'Real conversation',
    keys: ['conversation', 'talk', 'coffee', 'chat', 'listen', 'question', 'friend', 'approach', 'small talk', 'warm', 'eye contact', 'smile', 'stranger', 'anxiety', 'spotlight', 'rejection', 'brave', 'courage', 'nervous', 'first step', 'quiet', 'introvert', 'shy', 'presence', 'rapport'],
    course: 'networking',
  },
  {
    id: 'net-event',
    src: '/images/card-net-event.jpg',
    name: 'The networking event',
    keys: ['event', 'mixer', 'room', 'group', 'community', 'circle', 'crowd', 'attend', 'gather', 'meet', 'opportunity', 'visibility', 'reputation', 'follow up', 'follow-up', 'outreach', 'pitch', 'client', 'professional', 'industry', 'career', 'job', 'work', 'colleague', 'mentor', 'sponsor', 'introduction', 'introduct'],
    course: 'networking',
  },
  {
    id: 'net-intro',
    src: '/images/card-net-intro.jpg',
    name: 'The warm introduction',
    keys: ['introduc', 'referral', 'connect', 'contact', 'handshake', 'trust', 'relationship', 'rapport', 'help', 'give', 'value', 'generous', 'reciprocity', 'ask', 'favor', 'favour', 'bridge', 'mention', 'recommend', 'vouch', 'contract', 'negotiat', 'rate', 'deal', 'renewal', 'usage', 'client', 'follow up'],
    course: 'networking',
  },
  // ——— Psychology (course-tailored) ———
  {
    id: 'psy-journal',
    src: '/images/card-psy-journal.jpg',
    name: 'Journaling the mind',
    keys: ['journal', 'write', 'reflect', 'memory', 'recall', 'forget', 'learn', 'study', 'attention', 'focus', 'encode', 'retrieve', 'note', 'habit', 'practice', 'daily', 'routine', 'growth', 'progress', 'week', 'streak'],
    course: 'psychology',
  },
  {
    id: 'psy-walk',
    src: '/images/card-psy-walk.jpg',
    name: 'The quiet walk',
    keys: ['rest', 'calm', 'emotion', 'feel', 'mood', 'tired', 'battery', 'energy', 'stress', 'anxious', 'sad', 'happy', 'wellbeing', 'self-', 'confidence', 'regulate', 'pause', 'break', 'breath', 'quiet', 'slow', 'settle'],
    course: 'psychology',
  },
  {
    id: 'psy-mind',
    src: '/images/card-psy-mind.jpg',
    name: 'The thinking mind',
    keys: ['psychology', 'mental', 'brain', 'cognitive', 'perception', 'aware', 'identity', 'motive', 'attitude', 'belief', 'bias', 'decision', 'think', 'mind', 'autopilot', 'automatic', 'conscious', 'pattern', 'behaviour', 'behavior', 'mindset', 'inner', 'intelligence', 'iq', 'smart'],
    course: 'psychology',
  },
  // ——— Communication (course-tailored) ———
  {
    id: 'com-group',
    src: '/images/card-com-group.jpg',
    name: 'Speaking to the room',
    keys: ['meeting', 'team', 'group', 'roundtable', 'workplace', 'office', 'colleague', 'explain', 'teach', 'training', 'workshop', 'seminar', 'class', 'presentation', 'slide', 'briefing', 'facilitat', 'whiteboard', 'jargon', 'concise', 'clarity', 'clear', 'simple', 'rambling', 'point', 'structure', 'agenda', 'update', 'email', 'write'],
    course: 'communication',
  },
  {
    id: 'com-listen',
    src: '/images/card-com-listen.jpg',
    name: 'The deep listen',
    keys: ['listen', 'active listening', 'empathy', 'conversation', 'talk', 'rapport', 'question', 'pause', 'silence', 'interrupt', 'feedback', 'respond', 'understand', 'attention', 'hearing', 'tone', 'nonverbal', 'body language', 'eye contact', 'conflict', 'difficult', 'assertive', 'say no', 'boundary', 'disagree', 'criticism', 'repair', 'misunderstand', 'feel', 'emotion'],
    course: 'communication',
  },
  {
    id: 'com-stage',
    src: '/images/card-com-stage.jpg',
    name: 'The bigger room',
    keys: ['stage', 'audience', 'keynote', 'speech', 'public speaking', 'present', 'spotlight', 'mic', 'microphone', 'podium', 'conference', 'storytelling', 'story', 'narrative', 'voice', 'projection', 'confidence', 'fear', 'anxiety', 'panic', 'improv', 'impromptu', 'camera', 'virtual', 'video call', 'presence', 'charisma', 'warm-up', 'warm up', 'breath'],
    course: 'communication',
  },
  // ——— Voiceover (course-tailored) ———
  {
    id: 'vo-mic',
    src: '/images/card-vo-mic.jpg',
    name: 'In the booth',
    keys: ['voice', 'mic', 'microphone', 'booth', 'vocal', 'warm-up', 'warm up', 'breath', 'breathing', 'diaphragm', 'resonance', 'pitch', 'tone', 'articulation', 'plosive', 'twister', 'tongue', 'read', 'script', 'voiceover', 'narrat', 'record', 'demo', 'character', 'announcer', 'conversational', 'natural', 'pace', 'whisper', 'energy', 'acting', 'audition', 'genre', 'ads', 'animation', 'audiobook', 'e-learning', 'dubbing'],
    course: 'voiceover',
  },
  {
    id: 'vo-engineer',
    src: '/images/card-vo-engineer.jpg',
    name: 'The studio chain',
    keys: ['studio', 'edit', 'editing', 'export', 'file', 'engineer', 'master', 'mix', 'chain', 'noise', 'level', 'gain', 'punch', 'compress', 'eq', 'audacity', 'daw', 'reaper', 'spec', 'sample rate', 'bit depth', 'wav', 'mp3', 'wave', 'waveform', 'acoustic', 'treatment', 'pop filter', 'shock', 'interface', 'headphone', 'monitor', 'usb', 'xlr', 'setup', 'home studio', 'remote', 'directed session', 'quality', 'denoise', 'room', 'clip', 'peak'],
    course: 'voiceover',
  },
  {
    id: 'vo-script',
    src: '/images/card-vo-script.jpg',
    name: 'The script & the read',
    keys: ['script', 'cold read', 'sight', 'mark', 'pacing', 'emphasis', 'word', 'copy', 'pronunciation', 'dialect', 'accent', 'story', 'chapter', 'pfh', 'direct', 'note', 'direction', 'slate', 'take', 'session', 'performance', 'emotion', 'dynamic', 'range', 'interpret', 'subtext', 'intention', 'beat', 'pause', 'comma', 'ellipsis'],
    course: 'voiceover',
  },
  // ——— Voiceover Advanced (course-tailored) ———
  {
    id: 'va-session',
    src: '/images/card-va-session.jpg',
    name: 'The professional session',
    keys: ['premium', 'professional', 'broadcast', 'radio', 'imaging', 'promo', 'trailer', 'game', 'localization', 'dub', 'series', 'studio session', 'directed session', 'client session', 'signature', 'brand', 'niche', 'masterclass', 'polish', 'refine', 'consistency', 'stamina', 'vocal health', 'maintenance', 'union', 'roster', 'agent', 'callback', 'booking', 'repeat'],
    course: 'voiceover-advanced',
  },
  {
    id: 'va-perform',
    src: '/images/card-va-perform.jpg',
    name: 'The performance edge',
    keys: ['perform', 'performance', 'character', 'emotion', 'dynamic', 'acting', 'audition', 'cold read', 'impression', 'video game', 'protagonist', 'animation', 'cartoon', 'documentary', 'medical', 'technical', 'pronunciation', 'range', 'improv', 'scene', 'partner', 'chemistry', 'direction', 'note', 'take', 'slate', 'callback', 'booked', 'win', 'growth', 'edge', 'craft'],
    course: 'voiceover-advanced',
  },
  {
    id: 'va-business',
    src: '/images/card-va-business.jpg',
    name: 'The voiceover business',
    keys: ['rate', 'quote', 'negotiat', 'contract', 'invoice', 'usage', 'buyout', 'royalty', 'union', 'agent', 'business', 'money', 'pricing', 'fee', 'pay', 'client', 'career', 'industry', 'market', 'deal', 'agreement', 'license', 'rights', 'term', 'booking', 'roster', 'revenue', 'income', 'tax', 'professional'],
    course: 'voiceover-advanced',
  },
  // ——— Finance (course-tailored) ———
  {
    id: 'fin-budget',
    src: '/images/card-fin-budget.jpg',
    name: 'The budget plan',
    keys: ['budget', 'budgeting', 'expense', 'spending', 'track', 'plan', 'planning', 'category', 'envelope', 'cash flow', 'paycheck', 'bill', 'subscription', 'cut', 'cost', 'income', 'allowance', 'save money', 'priorit', 'need', 'want', 'allocate', 'worksheet', 'monthly'],
    course: 'finance',
  },
  {
    id: 'fin-save',
    src: '/images/card-fin-save.jpg',
    name: 'Saving on purpose',
    keys: ['save', 'saving', 'savings', 'emergency fund', 'jar', 'goal', 'deposit', 'interest', 'compound', 'growth', 'habit', 'automatic', 'set aside', 'rainy day', 'fund', 'stash', 'accumulate', 'future', 'nest egg', 'bank', 'account', 'safety net', 'discipline'],
    course: 'finance',
  },
  {
    id: 'fin-review',
    src: '/images/card-fin-review.jpg',
    name: 'The money review',
    keys: ['review', 'audit', 'check', 'statement', 'reconcile', 'monthly', 'quarterly', 'net worth', 'dashboard', 'progress', 'goal tracking', 'reflect', 'adjust', 'report', 'overview', 'assessment', 'evaluate', 'debt', 'loan', 'credit', 'score', 'portfolio', 'retirement', 'invest', 'plan check', 'health check'],
    course: 'finance',
  },
];

/** Course-level imagery bias — keeps cards on-theme when the wording is generic. */
const COURSE_BIAS: Record<string, string[]> = {
  psychology: ['psy-journal', 'psy-walk', 'psy-mind'],
  communication: ['com-group', 'com-listen', 'com-stage'],
  networking: ['net-cafe', 'net-event', 'net-intro'],
  voiceover: ['vo-mic', 'vo-engineer', 'vo-script'],
  'voiceover-advanced': ['va-session', 'va-perform', 'va-business'],
  'it-infrastructure': ['it-cables', 'it-servers', 'it-desk', 'it-cloud', 'it-security', 'it-capstone'],
  finance: ['fin-budget', 'fin-save', 'fin-review'],
};

/**
 * Best-matching photo for the current card wording.
 * Courses with their own tailored images ALWAYS default within that set —
 * the downloaded excerpt stays on-theme for the course; the general pool
 * remains available for manual picks.
 */
function suggestPhotoId(text: string, concept?: string, course?: string): string {
  const hay = `${text} ${concept ?? ''}`.toLowerCase();
  const owned = PHOTOS.filter((p) => p.course === course);
  if (course && owned.length) {
    let best = owned[0];
    let bestScore = 0;
    for (const p of owned) {
      const score = p.keys.reduce((n, k) => n + (hay.includes(k) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    return best.id;
  }
  const bias = new Set(COURSE_BIAS[course ?? ''] ?? []);
  let best = 'reflection';
  let bestScore = 0;
  for (const p of PHOTOS) {
    let score = p.keys.reduce((n, k) => n + (hay.includes(k) ? 1 : 0), 0);
    if (bias.has(p.id)) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = p.id;
    }
  }
  return bestScore > 0 ? best : 'reflection';
}

const ACCENTS = ['#4F46E5', '#8B5CF6', '#14B8A6', '#0EA5E9', '#FF7A45', '#FFB020'];

/**
 * Hook Card (1080×1350) — the learner's "course completion card" excerpt.
 * Two design styles:
 *  - Minimalist: clean text on a selectable gradient/solid background
 *  - Interactive: photo background with a rising overlay, text on top
 * Fixed elements: accent bar, hook text, "Day N · Course" label, brand.
 */
export function HookCardEditor({
  share,
  dayLabel,
  defaultAccent = '#4F46E5',
  course,
  onShared,
}: {
  share: LessonShare;
  dayLabel: string;
  defaultAccent?: string;
  /** course slug — biases the default photo toward the course’s imagery */
  course?: string;
  onShared?: () => void;
}) {
  const [style, setStyle] = useState<StyleMode>('minimalist');
  const [presetId, setPresetId] = useState('indigo-dusk');
  const [photoId, setPhotoId] = useState('reflection');
  // once the user picks a photo by hand, stop auto-matching
  const [photoTouched, setPhotoTouched] = useState(false);
  const [template, setTemplate] = useState<Template>('quote');
  const [accent, setAccent] = useState(defaultAccent);
  const [text, setText] = useState(share.hook);
  const [scale, setScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  // preview display scale: fit the 1080px-wide card to whatever space is available
  const [previewScale, setPreviewScale] = useState(0.32);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth || 340;
      setPreviewScale(Math.min(0.38, Math.max(0.16, (w - 4) / 1080)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // keep the photo illustrating the card's wording — until the user overrides it
  useEffect(() => {
    if (photoTouched) return;
    setPhotoId(suggestPhotoId(text, share.concept, course));
  }, [text, template, share.concept, photoTouched, course]);

  const preset = MINIMALIST_PRESETS.find((p) => p.id === presetId) ?? MINIMALIST_PRESETS[0];
  const photo = PHOTOS.find((p) => p.id === photoId) ?? PHOTOS[0];
  // course-tailored set first; the general pool stays available below it
  const ownedPhotos = PHOTOS.filter((p) => p.course === course);
  const generalPhotos = PHOTOS.filter((p) => !p.course);
  const isInteractive = style === 'interactive';
  const fg = isInteractive ? '#FFFFFF' : preset.fg;
  const sub = isInteractive ? 'rgba(255,255,255,0.75)' : preset.sub;

  /**
   * Capture the card at a guaranteed 1080×1350.
   * The live preview node carries a `transform: scale(...)` to fit the screen —
   * html-to-image copies that transform into its clone, which shrank the card
   * inside the export frame. We capture from an off-screen, untransformed clone
   * instead, then re-encode through a canvas so the delivered PNG is exactly
   * 1080×1350 in every browser (devicePixelRatio quirks included).
   */
  const captureCard = async (): Promise<string> => {
    const source = cardRef.current;
    if (!source) return '';
    const W = 1080;
    const H = 1350;

    // Off-screen clone at natural size — no preview transform, no wrapper clipping.
    const holder = document.createElement('div');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = `position:fixed;left:-20000px;top:0;width:${W}px;height:${H}px;overflow:hidden;pointer-events:none;opacity:0;`;
    const clone = source.cloneNode(true) as HTMLElement;
    clone.style.transform = 'none';
    clone.style.transformOrigin = 'top left';
    clone.style.position = 'relative';
    clone.style.left = '0';
    clone.style.top = '0';
    clone.style.width = `${W}px`;
    clone.style.height = `${H}px`;
    holder.appendChild(clone);
    document.body.appendChild(holder);

    try {
      const raw = await toPng(clone, { width: W, height: H, pixelRatio: 1, cacheBust: true });

      // Enforce exact output dimensions regardless of what the capture returned.
      return await new Promise<string>((resolve) => {
        const img = new Image();
        img.onload = () => {
          if (img.naturalWidth === W && img.naturalHeight === H) {
            resolve(raw);
            return;
          }
          const canvas = document.createElement('canvas');
          canvas.width = W;
          canvas.height = H;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(raw);
            return;
          }
          ctx.fillStyle = '#0F1226';
          ctx.fillRect(0, 0, W, H);
          ctx.drawImage(img, 0, 0, W, H);
          resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => resolve(raw);
        img.src = raw;
      });
    } finally {
      document.body.removeChild(holder);
    }
  };

  const exportPng = async () => {
    if (!cardRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await captureCard();
      if (!dataUrl) return;
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `uneek-hook-${style}-${dayLabel.replace(/[^0-9a-z]+/gi, '-').toLowerCase()}.png`;
      a.click();
      onShared?.();
    } finally {
      setExporting(false);
    }
  };

  const copyImage = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await captureCard();
      if (!dataUrl) return;
      const blob = await (await fetch(dataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      setCopied(true);
      onShared?.();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard images unsupported in some browsers — export still works
      exportPng();
    }
  };

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      {/* Editor controls */}
      <div className="lg:w-64">
        <h4 className="t-label" style={{ color: 'var(--muted)' }}>
          Design style
        </h4>
        <div className="mt-2 flex gap-2">
          {(
            [
              ['minimalist', 'Minimalist'],
              ['interactive', 'Interactive'],
            ] as [StyleMode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setStyle(id)}
              className="flex-1 rounded-input border px-3 py-2.5 t-label tr-micro"
              style={{
                borderColor: style === id ? 'var(--primary)' : 'var(--line)',
                background: style === id ? 'var(--primary-tint)' : 'var(--bg)',
                color: style === id ? 'var(--primary)' : 'var(--text)',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {!isInteractive ? (
          <>
            <h4 className="t-label mt-6" style={{ color: 'var(--muted)' }}>
              Background
            </h4>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {MINIMALIST_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPresetId(p.id)}
                  aria-label={p.name}
                  title={p.name}
                  className="h-11 rounded-[10px] border tr-micro"
                  style={{
                    background: p.bg,
                    borderColor: presetId === p.id ? 'var(--primary)' : 'var(--line)',
                    boxShadow: presetId === p.id ? '0 0 0 2px var(--primary)' : 'none',
                  }}
                />
              ))}
            </div>
            <p className="t-label mt-2" style={{ color: 'var(--soft)' }}>
              {preset.name}
            </p>
          </>
        ) : (
          <>
            <h4 className="t-label mt-6" style={{ color: 'var(--muted)' }}>
              {ownedPhotos.length ? 'Photo — for this course' : 'Photo'}
            </h4>
            {ownedPhotos.length > 0 && (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {ownedPhotos.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setPhotoId(p.id);
                      setPhotoTouched(true);
                    }}
                    aria-label={p.name}
                    title={p.name}
                    className="h-11 overflow-hidden rounded-[10px] border tr-micro"
                    style={{
                      borderColor: photoId === p.id ? 'var(--primary)' : 'var(--line)',
                      boxShadow: photoId === p.id ? '0 0 0 2px var(--primary)' : 'none',
                    }}
                  >
                    <img src={p.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            {ownedPhotos.length > 0 && (
              <h4 className="t-label mt-4" style={{ color: 'var(--muted)' }}>
                General images
              </h4>
            )}
            <div className="mt-2 grid grid-cols-3 gap-2">
              {generalPhotos.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPhotoId(p.id);
                    setPhotoTouched(true);
                  }}
                  aria-label={p.name}
                  title={p.name}
                  className="h-11 overflow-hidden rounded-[10px] border tr-micro"
                  style={{
                    borderColor: photoId === p.id ? 'var(--primary)' : 'var(--line)',
                    boxShadow: photoId === p.id ? '0 0 0 2px var(--primary)' : 'none',
                  }}
                >
                  <img src={p.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="t-label" style={{ color: 'var(--soft)' }}>
                {photo.name} · text on the dark base
              </p>
              <button
                className="t-label tr-micro underline"
                style={{ color: 'var(--primary)' }}
                onClick={() => {
                  setPhotoTouched(false);
                  setPhotoId(suggestPhotoId(text, share.concept, course));
                }}
              >
                Match to wording
              </button>
            </div>
          </>
        )}

        <h4 className="t-label mt-6" style={{ color: 'var(--muted)' }}>
          Template
        </h4>
        <div className="mt-2 space-y-2">
          {(
            [
              ['quote', 'Big Quote'],
              ['definition', 'Concept + Definition'],
              ['question', 'Question Hook'],
            ] as [Template, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setTemplate(id);
                setText(
                  id === 'quote'
                    ? share.hook
                    : id === 'definition'
                      ? share.definition ?? share.hook
                      : share.question ?? share.hook,
                );
              }}
              className="flex w-full items-center justify-between rounded-input border px-4 py-2.5 t-label tr-micro"
              style={{
                borderColor: template === id ? 'var(--primary)' : 'var(--line)',
                background: template === id ? 'var(--primary-tint)' : 'var(--bg)',
                color: template === id ? 'var(--primary)' : 'var(--text)',
              }}
            >
              {label}
              {template === id && <Check size={14} />}
            </button>
          ))}
        </div>

        <h4 className="t-label mt-6" style={{ color: 'var(--muted)' }}>
          Accent bar
        </h4>
        <div className="mt-2 flex gap-2">
          {ACCENTS.map((c) => (
            <button
              key={c}
              onClick={() => setAccent(c)}
              aria-label={`Accent ${c}`}
              className="h-7 w-7 rounded-full tr-micro"
              style={{
                background: c,
                boxShadow: accent === c ? '0 0 0 2px var(--bg), 0 0 0 4px ' + c : 'none',
              }}
            />
          ))}
        </div>

        <h4 className="t-label mt-6" style={{ color: 'var(--muted)' }}>
          Text size
        </h4>
        <input
          type="range"
          min={0.8}
          max={1.15}
          step={0.05}
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
          className="mt-2 w-full accent-indigo"
          aria-label="Hook text size"
        />

        <div className="mt-6 flex gap-2">
          <button className="btn btn-primary" onClick={exportPng} disabled={exporting}>
            <Download size={15} /> {exporting ? 'Exporting…' : 'PNG'}
          </button>
          <button className="btn btn-ghost" onClick={copyImage}>
            {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Live preview — card is a true 1080×1350 node, scaled down to fit the screen */}
      <div className="flex min-w-0 flex-1 flex-col items-center gap-4">
        <div
          ref={wrapRef}
          className="w-full"
          style={{
            height: 1350 * previewScale,
            overflow: 'hidden',
            borderRadius: 8,
          }}
        >
          <div
            ref={cardRef}
            style={{
              width: 1080,
              height: 1350,
              transform: `scale(${previewScale})`,
              transformOrigin: 'top left',
              background: isInteractive ? '#0F1226' : preset.bg,
              color: fg,
              position: 'relative',
              padding: 96,
              boxSizing: 'border-box',
              fontFamily: 'Manrope, system-ui, sans-serif',
            }}
          >
            {/* Interactive: photo + rising overlay (text sits on the dark base) */}
            {isInteractive && (
              <>
                <img
                  src={photo.src}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(15,18,38,0.97) 0%, rgba(15,18,38,0.92) 26%, rgba(15,18,38,0.58) 46%, rgba(15,18,38,0.14) 72%, rgba(15,18,38,0.02) 90%)',
                  }}
                />
              </>
            )}

            {/* content — minimalist starts at top; interactive sits on the dark bottom base */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: isInteractive ? 'flex-end' : 'flex-start',
              }}
            >
              {/* accent bar — the one constant decoration */}
              <div
                style={{
                  width: 220,
                  height: 6,
                  background: accent,
                  marginBottom: isInteractive ? 36 : 0,
                }}
              />
              <div
                style={{
                  marginTop: isInteractive ? 0 : 110,
                  fontSize: (isInteractive ? 72 : 78) * scale,
                  lineHeight: 1.12,
                  fontWeight: template === 'quote' ? 300 : 400,
                  letterSpacing: '-0.025em',
                }}
              >
                {template === 'definition' && (
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 600,
                      color: accent,
                      marginBottom: 28,
                      letterSpacing: 0,
                    }}
                  >
                    {share.concept ?? 'Concept'}
                  </div>
                )}
                {template === 'question' && (
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 600,
                      color: accent,
                      marginBottom: 28,
                      letterSpacing: 0,
                    }}
                  >
                    Question
                  </div>
                )}
                {text}
              </div>

              {isInteractive ? (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginTop: 56,
                  }}
                >
                  <span
                    style={{
                      fontSize: 28,
                      color: sub,
                      fontFamily: 'Inter, system-ui, sans-serif',
                    }}
                  >
                    {dayLabel}
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 600, color: fg }}>
                    Uneek Academy
                  </span>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      bottom: -8,
                      fontSize: 28,
                      color: sub,
                      fontFamily: 'Inter, system-ui, sans-serif',
                    }}
                  >
                    {dayLabel}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      bottom: -8,
                      fontSize: 28,
                      fontWeight: 600,
                      color: fg,
                    }}
                  >
                    Uneek Academy
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
