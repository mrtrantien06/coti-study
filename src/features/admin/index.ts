import type { CurriculumData, Lesson, LessonBlock } from '../../types/curriculum';

export interface AdminStudioProps {
  data: CurriculumData;
  selectedSemesterId: string;
  selectedSubjectId?: string;
  selectedChapterId?: string;
  selectedLessonId?: string;
  onUpdateData: (next: CurriculumData) => Promise<void> | void;
  onResetToEmptyClean: () => Promise<void> | void;
  onRestoreDefaultSeed: () => Promise<void> | void;
  onSelectTarget: (sel: {
    semesterId: string;
    subjectId?: string;
    chapterId?: string;
    lessonId?: string;
  }) => void;
  onOpenLessonInReader: (sel: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  }) => void;
}

export interface QuickAddModalProps {
  isOpen: boolean;
  initialTab: 'video' | 'quiz' | 'block';
  lesson: Lesson | null;
  onClose: () => void;
  onAppendBlock: (lessonId: string, block: LessonBlock) => Promise<void> | void;
}

export { AdminStudio } from './AdminStudio';
export { QuickAddModal } from './QuickAddModal';
