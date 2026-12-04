// Exports every course's lesson content to chat-backend/data/course_content.json
// for RAG ingestion. Run: npx tsx scripts/export-course-content.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { allCourses } from '../src/lib/courses';
import { lessonsForCourse } from '../src/content/psychology';

interface Unit {
  course_id: string;
  lesson_title: string;
  text: string;
  source_url: string;
}

const units: Unit[] = [];
for (const c of allCourses) {
  for (const l of lessonsForCourse(c.slug)) {
    const parts: string[] = [];
    parts.push(`Course: ${c.title}`);
    parts.push(`Day ${l.dayIndex} — ${l.title}`);
    if (l.summary) parts.push(`Summary: ${l.summary}`);
    if (l.concepts?.length) parts.push(`Concepts: ${l.concepts.join(', ')}`);
    for (const card of l.cards ?? []) {
      const head = card.kind === 'list' ? card.title : card.title ?? card.kind;
      const body = card.body ?? (card.items ? card.items.join('; ') : '');
      if (head || body) parts.push(`${head ? head + ': ' : ''}${body ?? ''}`);
    }
    if (l.tryOn) parts.push(`Try-on: ${l.tryOn}`);
    if (l.exercise) parts.push(`Exercise: ${l.exercise}`);
    if (l.reviewTopics?.length) parts.push(`Review topics: ${l.reviewTopics.join(', ')}`);
    if (l.reflection) parts.push(`Reflection: ${l.reflection}`);
    units.push({
      course_id: c.slug,
      lesson_title: `Day ${l.dayIndex}: ${l.title}`,
      text: parts.join('\n'),
      source_url: `/app/courses/${c.slug}/day/${l.dayIndex}`,
    });
  }
}

mkdirSync('chat-backend/data', { recursive: true });
writeFileSync('chat-backend/data/course_content.json', JSON.stringify({ units }, null, 2));
console.log(`exported ${units.length} lesson units`);
