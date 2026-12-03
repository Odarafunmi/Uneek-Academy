import type { Lesson } from '../lib/types';
import { itInfraWeek1 } from './it-infra-week1';
import { itInfraWeek2 } from './it-infra-week2';
import { itInfraWeek3 } from './it-infra-week3';
import { itInfraWeek4 } from './it-infra-week4';
import { itInfraWeek5 } from './it-infra-week5';
import { itInfraWeek6 } from './it-infra-week6';

export const itInfrastructureLessons: Lesson[] = [
  ...itInfraWeek1,
  ...itInfraWeek2,
  ...itInfraWeek3,
  ...itInfraWeek4,
  ...itInfraWeek5,
  ...itInfraWeek6,
];

export const IT_INFRASTRUCTURE_TITLE = 'IT & Network Infrastructure: From Cables to Cloud';
