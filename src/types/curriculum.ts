export type SemesterStatus = 'completed' | 'break' | 'upcoming' | 'planned';
export type CalloutTone = 'info' | 'tip' | 'warning' | 'rules';
export type StudyLanguage = 'vi' | 'en';

export type LessonBlock =
  | {
      id: string;
      type: 'prose';
      heading?: string;
      headingEn?: string;
      body: string;
      bodyEn?: string;
    }
  | {
      id: string;
      type: 'callout';
      tone: CalloutTone;
      title: string;
      titleEn?: string;
      items: string[];
      itemsEn?: string[];
    }
  | {
      id: string;
      type: 'table';
      heading?: string;
      headingEn?: string;
      headers: string[];
      headersEn?: string[];
      rows: string[][];
      rowsEn?: string[][];
    }
  | {
      id: string;
      type: 'code_sandbox';
      filename: string;
      description?: string;
      descriptionEn?: string;
      language: 'html' | 'css' | 'javascript' | 'java' | 'sql' | 'c';
      code: string;
      livePreview?: boolean;
    }
  | {
      id: string;
      type: 'comparison';
      heading?: string;
      headingEn?: string;
      leftTitle: string;
      leftTitleEn?: string;
      leftVariant: 'wrong' | 'concept';
      leftCode?: string;
      leftPoints: string[];
      leftPointsEn?: string[];
      rightTitle: string;
      rightTitleEn?: string;
      rightVariant: 'right' | 'concept';
      rightCode?: string;
      rightPoints: string[];
      rightPointsEn?: string[];
    }
  | {
      id: string;
      type: 'image';
      src: string;
      alt: string;
      altEn?: string;
      aspectHint?: 'wide' | 'diagram';
    }
  | {
      id: string;
      type: 'video';
      title: string;
      titleEn?: string;
      url: string;
      duration?: string;
      authorNote?: string;
      authorNoteEn?: string;
      timestamps?: { time: string; label: string; labelEn?: string }[];
    }
  | {
      id: string;
      type: 'quiz';
      title: string;
      titleEn?: string;
      questions: {
        id: string;
        prompt: string;
        promptEn?: string;
        codeSnippet?: string;
        options: string[];
        optionsEn?: string[];
        correctIndex: number;
        explanation: string;
        explanationEn?: string;
      }[];
    }
  | {
      id: string;
      type: 'checklist';
      title: string;
      titleEn?: string;
      items: {
        id: string;
        text: string;
        textEn?: string;
        hint?: string;
        hintEn?: string;
      }[];
    }
  | {
      id: string;
      type: 'bug_hunt';
      title: string;
      titleEn?: string;
      description: string;
      descriptionEn?: string;
      buggyCode: string;
      bugs: {
        id: string;
        lineHint: string;
        lineHintEn?: string;
        issue: string;
        issueEn?: string;
        fix: string;
        fixEn?: string;
      }[];
    }
  | {
      id: string;
      type: 'resources';
      title: string;
      titleEn?: string;
      description?: string;
      descriptionEn?: string;
      files: StudyResourceFile[];
    };

export type StudyResourceExt = 'pdf' | 'docx' | 'pptx' | 'md' | 'code' | 'txt';

export interface StudyResourceFile {
  id: string;
  label: string;
  labelEn?: string;
  /** Path relative to C:\Users\mainc\Documents\Study, forward slashes. */
  relativePath: string;
  ext: StudyResourceExt;
  sizeLabel?: string;
}

export interface Lesson {
  id: string;
  code: string;
  codeEn?: string;
  title: string;
  titleEn?: string;
  summary: string;
  summaryEn?: string;
  estimatedMinutes: number;
  blocks: LessonBlock[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
  lessons: Lesson[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  nameEn?: string;
  credits: number;
  accentTag?: string;
  accentTagEn?: string;
  description: string;
  descriptionEn?: string;
  isSample?: boolean;
  chapters: Chapter[];
}

export interface Semester {
  id: string;
  number: number;
  name: string;
  nameEn?: string;
  status: SemesterStatus;
  termLabel: string;
  termLabelEn?: string;
  subjects: Subject[];
}

export interface StudentProgress {
  completedLessons: Record<string, boolean>;
  watchedVideos: Record<string, boolean>;
  checkedItems: Record<string, boolean>;
  quizScores: Record<string, { correct: number; total: number }>;
  lastVisited?: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  };
}

export interface CurriculumData {
  studentName: string;
  studentNameEn?: string;
  university: string;
  universityEn?: string;
  currentTransitionNote: string;
  currentTransitionNoteEn?: string;
  activeSemesterId: string;
  semesters: Semester[];
}

export type AuthProvider = 'local' | 'google';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  provider: AuthProvider;
  role: 'student' | 'admin';
  avatarInitials: string;
  major?: string;
  currentSemesterId?: string;
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthSession {
  token: string;
  user: UserAccount;
}
