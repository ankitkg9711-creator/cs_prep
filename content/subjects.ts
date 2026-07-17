// Derived export — keep the taxonomy as the single source of truth.
import type { Subject } from "./types";
import { allSubjects } from "./subject-categories";

export const subjects: Subject[] = allSubjects;

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}
