// Types for the DSSSB TGT Computer Science learning platform.
// Single source of truth for content, lesson blocks, and quizzes.

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Visibility = "published" | "draft" | "hidden";

// Internal editorial lifecycle metadata. Do not show these values to learners.
export type SubjectStatus =
  | "Active"
  | "Foundation ready"
  | "Planned"
  | "Content in progress";

export type ContentStatus = "available" | "coming-soon";

// -------------------------------------------------------------------
// Taxonomy
// -------------------------------------------------------------------

export interface SubjectCategory {
  id: string;
  name: string;
  description: string;
  subjects: Subject[];
}

export interface Subject {
  id: string;
  title: string;
  shortTitle?: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  status: SubjectStatus;
  categoryId: string;
}

export type InlineContent =
  | string
  | { type: "text"; text: string }
  | { type: "math"; latex: string }
  | { type: "bold"; children: InlineContent[] }
  | { type: "italic"; children: InlineContent[] }
  | { type: "code"; text: string }
  | { type: "highlight"; children: InlineContent[] }
  | { type: "lesson-link"; lessonId: string; children: InlineContent[] }
  | { type: "external-link"; href: string; children: InlineContent[] };

export type RichText = string | InlineContent[];

export interface Chapter {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  order: number;
  status: ContentStatus;
  estimatedMinutes?: number;
}

export interface Topic {
  id: string;
  chapterId: string;
  subjectId: string;
  title: string;
  order: number;
  status: ContentStatus;
}

// -------------------------------------------------------------------
// Canonical content references
// -------------------------------------------------------------------

export interface ContentReference {
  subjectId: string;
  contentType: "lesson" | "quiz" | "chapter" | "topic";
  id: string;
}

// -------------------------------------------------------------------
// Lesson block system
// -------------------------------------------------------------------

// Logic-circuit primitives
export type LogicGateKind =
  | "AND"
  | "OR"
  | "NOT"
  | "NAND"
  | "NOR"
  | "XOR"
  | "XNOR"
  | "BUFFER";

export interface LogicGateNode {
  id: string;
  kind: LogicGateKind;
  x: number;
  y: number;
  label?: string;
}
export interface LogicWire {
  from: string;
  to: string;
  toPort?: "a" | "b";
}
export interface LogicInput {
  id: string;
  label: string;
  x: number;
  y: number;
}
export interface LogicOutput {
  id: string;
  label: string;
  x: number;
  y: number;
}
export interface LogicCircuitData {
  width?: number;
  height?: number;
  title?: string;
  description?: string;
  inputs: LogicInput[];
  outputs: LogicOutput[];
  gates: LogicGateNode[];
  wires: LogicWire[];
}

// Karnaugh map
export interface KarnaughMapData {
  variables: string[]; // e.g. ["A","B","C","D"]
  // rows/cols each carry a Gray-coded label pattern like "00","01","11","10"
  rowLabels: string[];
  colLabels: string[];
  // Cells indexed by row then col; values 0 | 1 | "X" (don't care)
  cells: (0 | 1 | "X")[][];
  groups?: {
    label?: string;
    color?: string;
    pattern?: "solid" | "dashed" | "dotted";
    cells: { row: number; col: number }[];
  }[];
  caption?: string;
}

// Practice / MCQ options
export interface QuizOption {
  id: string;
  text: RichText;
}

export type LessonBlock =
  // Core prose
  | { type: "heading"; level: 2 | 3 | 4; text: string; id?: string }
  | { type: "paragraph"; text: RichText }
  | { type: "list"; style: "bullet" | "number"; items: RichText[] }
  | { type: "definition"; term: string; definition: RichText }
  | { type: "callout"; variant: "info" | "tip" | "warning" | "exam"; title?: string; text: RichText }
  | { type: "highlight"; text: RichText; title?: string }
  | { type: "keyPoints"; points: RichText[] }
  | { type: "summary"; points: RichText[]; title?: string }
  // Pedagogical
  | {
      type: "steps";
      title?: string;
      steps: { title?: string; text: RichText }[];
    }
  | {
      type: "comparison";
      title?: string;
      columns: string[]; // e.g. ["Feature","Stack","Queue"]
      rows: RichText[][];
    }
  | {
      type: "worked-example";
      title: string;
      problem: RichText;
      steps: { title?: string; text: RichText }[];
      finalAnswer?: RichText;
    }
  | {
      type: "common-mistakes";
      items: { mistake: RichText; correction: RichText }[];
    }
  | {
      type: "exam-pattern";
      exam: string;
      note: RichText;
      frequency?: "rare" | "occasional" | "frequent" | "very-frequent";
    }
  | {
      type: "practice-question";
      id: string;
      prompt: RichText;
      questionType?: "mcq";
      options: QuizOption[];
      correctAnswer: string | string[];
      explanation?: RichText;
      difficulty?: Difficulty;
    }
  | { type: "flashcards"; cards: { front: RichText; back: RichText }[]; title?: string }
  // Media & code
  | { type: "code"; language?: string; code: string; caption?: string }
  | { type: "image"; src: string; alt: string; caption?: string; width?: number; height?: number }
  // Math
  | { type: "math-inline"; latex: string }
  | { type: "math-block"; latex: string; label?: string }
  | { type: "formula"; latex: string; name: string; description?: RichText }
  // Tables
  | { type: "table"; headers: string[]; rows: RichText[][]; caption?: string; dense?: boolean }
  | {
      type: "truth-table";
      variables: string[];
      expressions: { label: string; latex: string }[];
      rows: (0 | 1)[][];
      caption?: string;
    }
  // Diagrams
  | { type: "mermaid"; definition: string; caption?: string }
  | { type: "logic-circuit"; data: LogicCircuitData }
  | { type: "karnaugh-map"; data: KarnaughMapData }
  // Domain-specific helpers (rendered as tables/steps under the hood but with
  // dedicated schemas so validators & future renderers can improve them.)
  | {
      type: "number-system-conversion";
      from: "binary" | "octal" | "decimal" | "hexadecimal";
      to: "binary" | "octal" | "decimal" | "hexadecimal";
      input: string;
      steps: RichText[];
      result: string;
    }
  | {
      type: "binary-arithmetic";
      operation: "add" | "subtract" | "multiply" | "divide";
      operands: string[]; // binary strings
      result: string;
      steps?: RichText[];
    };

// -------------------------------------------------------------------
// Lesson
// -------------------------------------------------------------------

export interface LessonMetadata {
  lastReviewedAt?: string;
  reviewedBy?: string;
  syllabusCodes?: string[];
  examRelevance?: string[];
}

export interface Lesson {
  id: string;
  subjectId: string;
  chapterId: string;
  topicId?: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  order: number;
  tags: string[];
  learningObjectives?: string[];
  blocks: LessonBlock[];

  // Optional cross-references
  quizId?: string; // primary quiz (kept for back-compat)
  quizRefs?: ContentReference[];
  prerequisites?: ContentReference[];
  relatedLessonRefs?: ContentReference[];

  // Optional explicit navigation overrides — normally derived automatically.
  prevLessonId?: string;
  nextLessonId?: string;

  visibility?: Visibility; // defaults to "published"
  metadata?: LessonMetadata;
}

// -------------------------------------------------------------------
// Quiz
// -------------------------------------------------------------------

export type QuestionType = "mcq";

export interface QuizQuestion {
  id: string;
  prompt: RichText;
  choices: RichText[];
  correctIndex: number;
  explanation: RichText;
  questionType?: QuestionType; // defaults to "mcq"
  difficulty?: Difficulty;
  tags?: string[];
  marks?: number;
  negativeMarks?: number;
  source?: string;
  exam?: string;
  year?: number;
  isPreviousYear?: boolean;
  verified?: boolean;
  syllabusCode?: string;
  relatedLessonRef?: ContentReference;
}

export interface Quiz {
  id: string;
  subjectId: string;
  chapterId?: string;
  topicId?: string;
  title: string;
  description: string;
  passPercentage: number; // 0–100
  timeLimitSeconds?: number;
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
  visibility?: Visibility; // defaults to "published"
  questions: QuizQuestion[];
}

// -------------------------------------------------------------------
// Progress (localStorage)
// -------------------------------------------------------------------

export interface LessonProgress {
  lessonId: string;
  completedAt: string;
  bookmarked?: boolean;
}
export interface QuizAttempt {
  quizId: string;
  attemptedAt: string;
  score: number;
  correctCount: number;
  totalCount: number;
  answers: Record<string, number>;
}
export interface ProgressState {
  version: 1;
  lessons: Record<string, LessonProgress>;
  quizzes: Record<string, QuizAttempt[]>;
  bookmarks: string[];
  lastVisited?: { lessonId: string; at: string };
}
