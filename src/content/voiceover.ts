import type { Lesson } from '../lib/types';
import { voiceoverWeek1 } from './voiceover-week1';
import { voiceoverWeek2 } from './voiceover-week2';
import { voiceoverWeek3 } from './voiceover-week3';
import { voiceoverWeek4 } from './voiceover-week4';
import { voiceoverWeek5 } from './voiceover-week5';
import { voiceoverWeek6 } from './voiceover-week6';

/**
 * Voiceover: Make Your Voice Work — fully seeded (weeks 1–6, days 1–42).
 * 30-minute sessions on a 3+2+2 weekly rhythm: three lecture days, two
 * practice days, one game day, one recap day.
 */
export const voiceoverLessons: Lesson[] = [
  ...voiceoverWeek1,
  ...voiceoverWeek2,
  ...voiceoverWeek3,
  ...voiceoverWeek4,
  ...voiceoverWeek5,
  ...voiceoverWeek6,
];
