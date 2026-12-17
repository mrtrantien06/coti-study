import type {
  Semester,
  Subject,
  Chapter,
  Lesson,
  LessonBlock,
  StudentProgress,
} from '../../types/curriculum';

export interface LessonReaderProps {
  semester: Semester;
  subject: Subject;
  chapter: Chapter;
  lesson: Lesson;
  progress: StudentProgress;
  isAdmin: boolean;
  onToggleLessonComplete: (lessonId: string) => void;
  onToggleVideoWatched: (lessonId: string, blockId: string) => void;
  onToggleChecklistItem: (lessonId: string, itemId: string) => void;
  onRecordQuizScore: (lessonId: string, blockId: string, correct: number, total: number) => void;
  onNavigateLesson: (target: { chapterId: string; lessonId: string }) => void;
  onBackToSubject: () => void;
  onOpenQuickAdd: (lessonId: string, defaultTab: 'video' | 'quiz' | 'block') => void;
  onOpenAiSummarizer?: (lesson: Lesson) => void;
  onAppendBlocks?: (lessonId: string, blocks: LessonBlock[]) => Promise<void> | void;
}

export { LessonReader } from './LessonReader';
