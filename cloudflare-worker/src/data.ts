import personaJson from "../../chat-backend/seed_personas.json";
import courseJson from "../../chat-backend/data/course_content.json";
import type { CourseUnit, Persona } from "./types";

export const personaTutors = (personaJson as unknown as { tutors: Array<Persona & Record<string, unknown>> }).tutors;
export const courseUnits = (courseJson as unknown as { units?: CourseUnit[] }).units ??
  (Array.isArray(courseJson) ? courseJson as unknown as CourseUnit[] : []);

export const PERSONA_SEED_VERSION = "bundled-personas-v1";
export const COURSE_SEED_VERSION = "bundled-course-v1";
