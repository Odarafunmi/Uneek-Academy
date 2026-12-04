// Exports mentor personas from src/lib/mentor.ts into chat-backend/seed_personas.json
// Run: npx tsx scripts/export-chat-personas.ts
import { writeFileSync } from 'node:fs';
import { MENTORS, STANDARD_ASSISTANT, type MentorProfile } from '../src/lib/mentor';

function personaOf(m: MentorProfile) {
  return {
    id: m.id,
    subject: m.subject,
    also_for: m.alsoFor ?? [],
    name: m.name,
    title: m.title,
    emoji: m.emoji,
    accent: m.accent,
    tone: m.tone,
    blurb: m.blurb,
    greeting: m.greeting,
    suggested: m.suggested,
    system_prompt: m.systemPrompt,
    voice: m.voice,
    language: 'English (mirror the user\u2019s language when they write in another)',
  };
}

const out = {
  generated_from: 'src/lib/mentor.ts',
  tutors: [personaOf(STANDARD_ASSISTANT), ...MENTORS.map(personaOf)],
};
writeFileSync('chat-backend/seed_personas.json', JSON.stringify(out, null, 2));
console.log(`seeded ${out.tutors.length} personas`);
