import type { Lesson } from '../lib/types';
import { voiceoverAdvWeek1 } from './voiceover-adv-week1';
import { voiceoverAdvWeek2 } from './voiceover-adv-week2';
import { voiceoverAdvWeek3 } from './voiceover-adv-week3';
import { voiceoverAdvWeek4 } from './voiceover-adv-week4';
import { voiceoverAdvWeek5 } from './voiceover-adv-week5';
import { voiceoverAdvWeek6 } from './voiceover-adv-week6';

/** Voiceover II: Intermediate to Advanced — all six weeks (voa-d01–voa-d42). */
export const voiceoverAdvancedLessons: Lesson[] = [
  ...voiceoverAdvWeek1,
  ...voiceoverAdvWeek2,
  ...voiceoverAdvWeek3,
  ...voiceoverAdvWeek4,
  ...voiceoverAdvWeek5,
  ...voiceoverAdvWeek6,
];
