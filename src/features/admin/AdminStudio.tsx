import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FolderPlus,
  HelpCircle,
  Layers,
  Plus,
  RotateCcw,
  Save,
  Upload,
  UserCheck,
  Video,
} from 'lucide-react';
import { useStudyLanguage } from '../../i18n/LanguageContext';
import type {
  Chapter,
  CurriculumData,
  Lesson,
  LessonBlock,
  Semester,
  SemesterStatus,
  StudyLanguage,
  Subject,
} from '../../types/curriculum';
import { BlockEditorList, createDefaultBlock } from './BlockEditorList';
import { HoldToDeleteButton } from './HoldToDeleteButton';
import {
  BilingualAuthoringBar,
  DUAL_TERM_SNIPPET,
  appendSnippetToText,
} from './QuickAddModal';
import type { AdminStudioProps } from './index';
import './admin.css';

function makeEntityId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function getSemesterStatusLabel(
  status: SemesterStatus,
  t: (vi: string, en: string) => string
): string {
  switch (status) {
    case 'completed':
      return t('Đã hoàn thành', 'Completed');
    case 'break':
      return t('Đang nghỉ chuyển kỳ', 'Term Break');
    case 'upcoming':
      return t('Sắp bước vào', 'Upcoming');
    case 'planned':
      return t('Dự kiến', 'Planned');
  }
}

function isValidImportedCurriculum(raw: unknown): raw is CurriculumData {
  if (!raw || typeof raw !== 'object') return false;
  const candidate = raw as Record<string, unknown>;
  if (typeof candidate.studentName !== 'string') return false;
  if (typeof candidate.university !== 'string') return false;
  if (!Array.isArray(candidate.semesters) || candidate.semesters.length === 0) {
    return false;
  }
  return candidate.semesters.every((sem) => {
    if (!sem || typeof sem !== 'object') return false;
    const s = sem as Record<string, unknown>;
    return (
      typeof s.id === 'string' &&
      typeof s.name === 'string' &&
      Array.isArray(s.subjects)
    );
  });
}

interface MiniLangSwitchProps {
  editLang: StudyLanguage;
  onChange: (next: StudyLanguage) => void;
  ariaLabel: string;
}

const MiniLangSwitch: React.FC<MiniLangSwitchProps> = ({
  editLang,
  onChange,
  ariaLabel,
}) => (
  <div className="adm-mini-lang-switch" role="group" aria-label={ariaLabel}>
    <button
      type="button"
      className="adm-mini-lang-btn"
      data-active={editLang === 'vi' ? 'true' : 'false'}
      aria-pressed={editLang === 'vi'}
      onClick={() => onChange('vi')}
    >
      VI (EN)
    </button>
    <button
      type="button"
      className="adm-mini-lang-btn"
      data-active={editLang === 'en' ? 'true' : 'false'}
      aria-pressed={editLang === 'en'}
      onClick={() => onChange('en')}
    >
      EN (VI)
    </button>
  </div>
);

export const AdminStudio: React.FC<AdminStudioProps> = ({
  data,
  selectedSemesterId,
  selectedSubjectId,
  selectedChapterId,
  selectedLessonId,
  onUpdateData,
  onResetToEmptyClean,
  onRestoreDefaultSeed,
  onSelectTarget,
  onOpenLessonInReader,
}) => {
  const { t, bi } = useStudyLanguage();
  const [draftData, setDraftData] = useState<CurriculumData>(data);
  const [editLang, setEditLang] = useState<StudyLanguage>('vi');
  const [snippetCopied, setSnippetCopied] = useState(false);
  const [syncStatus, setSyncStatus] = useState<
    'saved' | 'dirty' | 'saving' | 'error'
  >('saved');
  const [bannerNotice, setBannerNotice] = useState<{
    tone: 'success' | 'danger';
    message: string;
  } | null>(null);
  const [showSubjectForm, setShowSubjectForm] = useState(true);

  const latestDraftRef = useRef<CurriculumData>(data);
  const lastCommittedRef = useRef<CurriculumData | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const snippetTimerRef = useRef<number | null>(null);
  const isDirtyRef = useRef(false);
  const onUpdateRef = useRef(onUpdateData);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isEnMode = editLang === 'en';

  useEffect(() => {
    onUpdateRef.current = onUpdateData;
  }, [onUpdateData]);

  const clearPendingTimer = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }, []);

  const commitImmediate = useCallback(
    (next: CurriculumData) => {
      clearPendingTimer();
      latestDraftRef.current = next;
      lastCommittedRef.current = next;
      isDirtyRef.current = false;
      setDraftData(next);
      setSyncStatus('saving');
      Promise.resolve(onUpdateRef.current(next))
        .then(() => {
          setSyncStatus('saved');
        })
        .catch(() => {
          setSyncStatus('error');
        });
    },
    [clearPendingTimer]
  );

  const stageTextChange = useCallback(
    (next: CurriculumData) => {
      latestDraftRef.current = next;
      isDirtyRef.current = true;
      setDraftData(next);
      setSyncStatus('dirty');
      clearPendingTimer();
      debounceTimerRef.current = window.setTimeout(() => {
        debounceTimerRef.current = null;
        commitImmediate(latestDraftRef.current);
      }, 200);
    },
    [clearPendingTimer, commitImmediate]
  );

  const flushIfDirty = useCallback(() => {
    if (isDirtyRef.current) {
      commitImmediate(latestDraftRef.current);
    }
  }, [commitImmediate]);

  useEffect(() => {
    if (data !== lastCommittedRef.current && !isDirtyRef.current) {
      latestDraftRef.current = data;
      setDraftData(data);
    }
  }, [data]);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      if (snippetTimerRef.current !== null) {
        window.clearTimeout(snippetTimerRef.current);
        snippetTimerRef.current = null;
      }
      if (isDirtyRef.current) {
        onUpdateRef.current(latestDraftRef.current);
        isDirtyRef.current = false;
      }
    };
  }, []);

  // Resolve current hierarchy targets with resilient fallbacks
  const currentSemester: Semester | null = useMemo(() => {
    if (draftData.semesters.length === 0) return null;
    return (
      draftData.semesters.find((s) => s.id === selectedSemesterId) ??
      draftData.semesters.find((s) => s.id === draftData.activeSemesterId) ??
      draftData.semesters[0]
    );
  }, [draftData.activeSemesterId, draftData.semesters, selectedSemesterId]);

  const currentSubject: Subject | null = useMemo(() => {
    if (!currentSemester || currentSemester.subjects.length === 0) return null;
    return (
      currentSemester.subjects.find((sub) => sub.id === selectedSubjectId) ??
      currentSemester.subjects[0]
    );
  }, [currentSemester, selectedSubjectId]);

  const currentChapter: Chapter | null = useMemo(() => {
    if (!currentSubject || currentSubject.chapters.length === 0) return null;
    return (
      currentSubject.chapters.find((ch) => ch.id === selectedChapterId) ??
      currentSubject.chapters[0]
    );
  }, [currentSubject, selectedChapterId]);

  const currentLesson: Lesson | null = useMemo(() => {
    if (!currentChapter || currentChapter.lessons.length === 0) return null;
    return (
      currentChapter.lessons.find((les) => les.id === selectedLessonId) ??
      currentChapter.lessons[0]
    );
  }, [currentChapter, selectedLessonId]);

  // Aggregate metrics for top studio header
  const stats = useMemo(() => {
    let subjects = 0;
    let lessons = 0;
    let videos = 0;
    let quizzes = 0;
    let sampleSubjects = 0;

    for (const sem of draftData.semesters) {
      subjects += sem.subjects.length;
      for (const sub of sem.subjects) {
        if (sub.isSample) sampleSubjects += 1;
        for (const ch of sub.chapters) {
          lessons += ch.lessons.length;
          for (const les of ch.lessons) {
            for (const blk of les.blocks) {
              if (blk.type === 'video') videos += 1;
              if (blk.type === 'quiz') quizzes += blk.questions.length;
            }
          }
        }
      }
    }
    return {
      semesters: draftData.semesters.length,
      subjects,
      lessons,
      videos,
      quizzes,
      sampleSubjects,
    };
  }, [draftData.semesters]);

  // Tree update helpers
  const mapSemester = (
    semesterId: string,
    updater: (sem: Semester) => Semester
  ): CurriculumData => ({
    ...latestDraftRef.current,
    semesters: latestDraftRef.current.semesters.map((s) =>
      s.id === semesterId ? updater(s) : s
    ),
  });

  const mapSubject = (
    semesterId: string,
    subjectId: string,
    updater: (sub: Subject) => Subject
  ): CurriculumData =>
    mapSemester(semesterId, (sem) => ({
      ...sem,
      subjects: sem.subjects.map((sub) =>
        sub.id === subjectId ? updater(sub) : sub
      ),
    }));

  const mapChapter = (
    semesterId: string,
    subjectId: string,
    chapterId: string,
    updater: (ch: Chapter) => Chapter
  ): CurriculumData =>
    mapSubject(semesterId, subjectId, (sub) => ({
      ...sub,
      chapters: sub.chapters.map((ch) =>
        ch.id === chapterId ? updater(ch) : ch
      ),
    }));

  const mapLesson = (
    semesterId: string,
    subjectId: string,
    chapterId: string,
    lessonId: string,
    updater: (les: Lesson) => Lesson
  ): CurriculumData =>
    mapChapter(semesterId, subjectId, chapterId, (ch) => ({
      ...ch,
      lessons: ch.lessons.map((les) =>
        les.id === lessonId ? updater(les) : les
      ),
    }));

  // Zone 1 Actions — Student & Semester CRUD
  const handleAddSemester = () => {
    const maxNum = draftData.semesters.reduce(
      (acc, s) => (s.number > acc ? s.number : acc),
      0
    );
    const nextNum = Math.min(maxNum + 1, 9);
    const newId = makeEntityId(`sem-${nextNum}`);
    const created: Semester = {
      id: newId,
      number: nextNum,
      name: `Kỳ ${nextNum}`,
      nameEn: `Semester ${nextNum} (Kỳ ${nextNum})`,
      status: 'planned',
      termLabel: `Học kỳ ${nextNum} · Dự kiến`,
      termLabelEn: `Semester ${nextNum} · Planned (Dự kiến)`,
      subjects: [],
    };
    const nextData: CurriculumData = {
      ...latestDraftRef.current,
      semesters: [...latestDraftRef.current.semesters, created],
    };
    commitImmediate(nextData);
    onSelectTarget({ semesterId: newId });
  };

  const handleDeleteSemester = (semesterId: string) => {
    if (draftData.semesters.length <= 1) return;
    const remaining = latestDraftRef.current.semesters.filter(
      (s) => s.id !== semesterId
    );
    const fallbackSem = remaining[0];
    const nextActive =
      latestDraftRef.current.activeSemesterId === semesterId
        ? fallbackSem.id
        : latestDraftRef.current.activeSemesterId;
    commitImmediate({
      ...latestDraftRef.current,
      activeSemesterId: nextActive,
      semesters: remaining,
    });
    const firstSub = fallbackSem.subjects[0];
    const firstCh = firstSub?.chapters[0];
    const firstLes = firstCh?.lessons[0];
    onSelectTarget({
      semesterId: fallbackSem.id,
      subjectId: firstSub?.id,
      chapterId: firstCh?.id,
      lessonId: firstLes?.id,
    });
  };

  // Zone 2 Actions — Subject, Chapter, Lesson CRUD
  const handleAddSubject = () => {
    if (!currentSemester) return;
    const subId = makeEntityId('sub');
    const chId = makeEntityId('ch');
    const lesId = makeEntityId('les');
    const newSubject: Subject = {
      id: subId,
      code: `SUB${currentSemester.number}0${currentSemester.subjects.length + 1}`,
      name: 'Môn học mới',
      credits: 3,
      accentTag: 'Chuyên ngành',
      description:
        'Mô tả tóm tắt mục tiêu và nội dung trọng tâm của môn học.',
      chapters: [
        {
          id: chId,
          number: 1,
          title: 'Chương 1: Tổng quan & Nền tảng',
          lessons: [
            {
              id: lesId,
              code: 'Bài 1.1',
              title: 'Bài mở đầu môn học',
              summary:
                'Ghi chú khái niệm cốt lõi, video bài giảng và câu hỏi tự kiểm tra.',
              estimatedMinutes: 20,
              blocks: [createDefaultBlock('prose')],
            },
          ],
        },
      ],
    };
    const nextData = mapSemester(currentSemester.id, (sem) => ({
      ...sem,
      subjects: [...sem.subjects, newSubject],
    }));
    commitImmediate(nextData);
    setShowSubjectForm(true);
    onSelectTarget({
      semesterId: currentSemester.id,
      subjectId: subId,
      chapterId: chId,
      lessonId: lesId,
    });
  };

  const handleDeleteSubject = (subjectId: string) => {
    if (!currentSemester) return;
    const remaining = currentSemester.subjects.filter((s) => s.id !== subjectId);
    const nextData = mapSemester(currentSemester.id, (sem) => ({
      ...sem,
      subjects: remaining,
    }));
    commitImmediate(nextData);
    const nextSub = remaining[0];
    const nextCh = nextSub?.chapters[0];
    const nextLes = nextCh?.lessons[0];
    onSelectTarget({
      semesterId: currentSemester.id,
      subjectId: nextSub?.id,
      chapterId: nextCh?.id,
      lessonId: nextLes?.id,
    });
  };

  const handleAddChapter = () => {
    if (!currentSemester || !currentSubject) return;
    const nextNum = currentSubject.chapters.length + 1;
    const chId = makeEntityId('ch');
    const lesId = makeEntityId('les');
    const newChapter: Chapter = {
      id: chId,
      number: nextNum,
      title: `Chương ${nextNum}: Chủ đề mới`,
      lessons: [
        {
          id: lesId,
          code: `Bài ${nextNum}.1`,
          title: 'Bài học mới',
          summary: 'Tóm tắt trọng tâm bài học.',
          estimatedMinutes: 15,
          blocks: [createDefaultBlock('prose')],
        },
      ],
    };
    const nextData = mapSubject(currentSemester.id, currentSubject.id, (sub) => ({
      ...sub,
      chapters: [...sub.chapters, newChapter],
    }));
    commitImmediate(nextData);
    onSelectTarget({
      semesterId: currentSemester.id,
      subjectId: currentSubject.id,
      chapterId: chId,
      lessonId: lesId,
    });
  };

  const handleMoveChapter = (chapterIndex: number, direction: -1 | 1) => {
    if (!currentSemester || !currentSubject) return;
    const target = chapterIndex + direction;
    if (target < 0 || target >= currentSubject.chapters.length) return;
    const reordered = [...currentSubject.chapters];
    const [moved] = reordered.splice(chapterIndex, 1);
    reordered.splice(target, 0, moved);
    const renumbered = reordered.map((ch, idx) => ({ ...ch, number: idx + 1 }));
    const nextData = mapSubject(currentSemester.id, currentSubject.id, (sub) => ({
      ...sub,
      chapters: renumbered,
    }));
    commitImmediate(nextData);
  };

  const handleDeleteChapter = (chapterId: string) => {
    if (!currentSemester || !currentSubject) return;
    const remaining = currentSubject.chapters
      .filter((ch) => ch.id !== chapterId)
      .map((ch, idx) => ({ ...ch, number: idx + 1 }));
    const nextData = mapSubject(currentSemester.id, currentSubject.id, (sub) => ({
      ...sub,
      chapters: remaining,
    }));
    commitImmediate(nextData);
    const nextCh = remaining[0];
    const nextLes = nextCh?.lessons[0];
    onSelectTarget({
      semesterId: currentSemester.id,
      subjectId: currentSubject.id,
      chapterId: nextCh?.id,
      lessonId: nextLes?.id,
    });
  };

  const handleAddLesson = (chapter: Chapter) => {
    if (!currentSemester || !currentSubject) return;
    const nextIdx = chapter.lessons.length + 1;
    const lesId = makeEntityId('les');
    const newLesson: Lesson = {
      id: lesId,
      code: `Bài ${chapter.number}.${nextIdx}`,
      title: 'Tiêu đề bài học mới',
      summary: 'Tóm tắt kiến thức cốt lõi cần nắm vững.',
      estimatedMinutes: 20,
      blocks: [createDefaultBlock('prose')],
    };
    const nextData = mapChapter(
      currentSemester.id,
      currentSubject.id,
      chapter.id,
      (ch) => ({
        ...ch,
        lessons: [...ch.lessons, newLesson],
      })
    );
    commitImmediate(nextData);
    onSelectTarget({
      semesterId: currentSemester.id,
      subjectId: currentSubject.id,
      chapterId: chapter.id,
      lessonId: lesId,
    });
  };

  const handleMoveLesson = (
    chapter: Chapter,
    lessonIndex: number,
    direction: -1 | 1
  ) => {
    if (!currentSemester || !currentSubject) return;
    const target = lessonIndex + direction;
    if (target < 0 || target >= chapter.lessons.length) return;
    const copy = [...chapter.lessons];
    const [moved] = copy.splice(lessonIndex, 1);
    copy.splice(target, 0, moved);
    const nextData = mapChapter(
      currentSemester.id,
      currentSubject.id,
      chapter.id,
      (ch) => ({ ...ch, lessons: copy })
    );
    commitImmediate(nextData);
  };

  const handleDeleteLesson = (chapter: Chapter, lessonId: string) => {
    if (!currentSemester || !currentSubject) return;
    const remaining = chapter.lessons.filter((l) => l.id !== lessonId);
    const nextData = mapChapter(
      currentSemester.id,
      currentSubject.id,
      chapter.id,
      (ch) => ({ ...ch, lessons: remaining })
    );
    commitImmediate(nextData);
    onSelectTarget({
      semesterId: currentSemester.id,
      subjectId: currentSubject.id,
      chapterId: chapter.id,
      lessonId: remaining[0]?.id,
    });
  };

  // Zone 3 Actions — Lesson blocks & 1-Click Dual-Term Snippet
  const handleChangeBlocks = (nextBlocks: LessonBlock[]) => {
    if (!currentSemester || !currentSubject || !currentChapter || !currentLesson) {
      return;
    }
    const nextData = mapLesson(
      currentSemester.id,
      currentSubject.id,
      currentChapter.id,
      currentLesson.id,
      (les) => ({ ...les, blocks: nextBlocks })
    );
    stageTextChange(nextData);
  };

  const handleQuickAppendInStudio = (type: 'video' | 'quiz') => {
    if (!currentSemester || !currentSubject || !currentChapter || !currentLesson) {
      return;
    }
    const created = createDefaultBlock(type);
    const nextData = mapLesson(
      currentSemester.id,
      currentSubject.id,
      currentChapter.id,
      currentLesson.id,
      (les) => ({ ...les, blocks: [...les.blocks, created] })
    );
    commitImmediate(nextData);
  };

  const handleInsertDualSnippet = () => {
    try {
      void navigator.clipboard?.writeText(DUAL_TERM_SNIPPET);
    } catch {
      // Clipboard API may be blocked in headless environments
    }

    if (currentSemester && currentSubject && currentChapter && currentLesson) {
      let lastProseIdx = -1;
      for (let i = currentLesson.blocks.length - 1; i >= 0; i -= 1) {
        if (currentLesson.blocks[i].type === 'prose') {
          lastProseIdx = i;
          break;
        }
      }

      if (lastProseIdx >= 0) {
        const nextBlocks = currentLesson.blocks.map((blk, idx) => {
          if (idx !== lastProseIdx || blk.type !== 'prose') return blk;
          return isEnMode
            ? { ...blk, bodyEn: appendSnippetToText(blk.bodyEn ?? '') }
            : { ...blk, body: appendSnippetToText(blk.body) };
        });
        handleChangeBlocks(nextBlocks);
      } else {
        const nextData = mapLesson(
          currentSemester.id,
          currentSubject.id,
          currentChapter.id,
          currentLesson.id,
          (les) =>
            isEnMode
              ? {
                  ...les,
                  summaryEn: appendSnippetToText(les.summaryEn ?? ''),
                }
              : {
                  ...les,
                  summary: appendSnippetToText(les.summary),
                }
        );
        stageTextChange(nextData);
      }
    }

    setSnippetCopied(true);
    if (snippetTimerRef.current !== null) {
      window.clearTimeout(snippetTimerRef.current);
    }
    snippetTimerRef.current = window.setTimeout(() => {
      setSnippetCopied(false);
    }, 1800);
  };

  // JSON Export / Import & Sample Cleanup
  const handleExportJson = () => {
    flushIfDirty();
    const payload = JSON.stringify(latestDraftRef.current, null, 2);
    const blob = new Blob([payload], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'fpt-study-hub-backup.json';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setBannerNotice({
      tone: 'success',
      message: t(
        'Đã xuất tệp sao lưu fpt-study-hub-backup.json về máy.',
        'Exported backup file fpt-study-hub-backup.json to your device.'
      ),
    });
  };

  const handleImportJsonFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result ?? ''));
        if (!isValidImportedCurriculum(parsed)) {
          setBannerNotice({
            tone: 'danger',
            message: t(
              'Tệp JSON không đúng cấu trúc học liệu FPT Study Hub (thiếu thông tin sinh viên hoặc danh sách học kỳ).',
              'Invalid FPT Study Hub JSON format (missing student info or semesters array).'
            ),
          });
          return;
        }
        const normalized: CurriculumData = {
          studentName: parsed.studentName,
          ...(typeof parsed.studentNameEn === 'string'
            ? { studentNameEn: parsed.studentNameEn }
            : {}),
          university: parsed.university,
          ...(typeof parsed.universityEn === 'string'
            ? { universityEn: parsed.universityEn }
            : {}),
          currentTransitionNote: parsed.currentTransitionNote ?? '',
          ...(typeof parsed.currentTransitionNoteEn === 'string'
            ? { currentTransitionNoteEn: parsed.currentTransitionNoteEn }
            : {}),
          activeSemesterId: parsed.activeSemesterId || parsed.semesters[0].id,
          semesters: parsed.semesters,
        };
        commitImmediate(normalized);
        const firstSem = normalized.semesters[0];
        const firstSub = firstSem?.subjects[0];
        const firstCh = firstSub?.chapters[0];
        const firstLes = firstCh?.lessons[0];
        if (firstSem) {
          onSelectTarget({
            semesterId: firstSem.id,
            subjectId: firstSub?.id,
            chapterId: firstCh?.id,
            lessonId: firstLes?.id,
          });
        }
        setBannerNotice({
          tone: 'success',
          message: t(
            `Đã nhập thành công ${normalized.semesters.length} học kỳ từ tệp JSON.`,
            `Successfully imported ${normalized.semesters.length} semesters from JSON.`
          ),
        });
      } catch {
        setBannerNotice({
          tone: 'danger',
          message: t(
            'Không thể đọc tệp JSON. Hãy kiểm tra cú pháp tệp sao lưu và thử lại.',
            'Failed to parse JSON file. Check backup file syntax and try again.'
          ),
        });
      } finally {
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleRemoveSampleSubjects = () => {
    const cleaned: CurriculumData = {
      ...latestDraftRef.current,
      semesters: latestDraftRef.current.semesters.map((sem) => ({
        ...sem,
        subjects: sem.subjects.filter((sub) => !sub.isSample),
      })),
    };
    commitImmediate(cleaned);
    setBannerNotice({
      tone: 'success',
      message: t(
        'Đã gỡ các bài mẫu tham khảo khỏi chương trình học.',
        'Removed sample reference courses from your curriculum.'
      ),
    });
  };

  return (
    <div
      className="adm-studio animate-workspace-enter"
      onBlurCapture={flushIfDirty}
    >
      {/* Top Studio Header & Backup Toolbar */}
      <header className="adm-topbar-panel">
        <div className="adm-topbar-info">
          <div className="adm-topbar-title-row">
            <h1 className="adm-studio-title">
              {t(
                'Quản trị học liệu & Khung chương trình',
                'Curriculum & Bilingual Content Studio'
              )}
            </h1>
            <span
              className="adm-sync-pill"
              data-status={syncStatus}
              aria-live="polite"
            >
              <span className="adm-sync-dot" />
              <span>
                {syncStatus === 'saving'
                  ? t('Đang lưu vào đĩa...', 'Saving to disk...')
                  : syncStatus === 'dirty'
                  ? t('Đang biên tập...', 'Editing...')
                  : syncStatus === 'error'
                  ? t('Lỗi lưu dữ liệu', 'Save error')
                  : t('Đã đồng bộ tự động', 'Auto-synced')}
              </span>
            </span>
          </div>
          <p className="adm-studio-metrics tabular-nums">
            {stats.semesters} {t('học kỳ', 'semesters')} · {stats.subjects}{' '}
            {t('môn học', 'subjects')} · {stats.lessons}{' '}
            {t('bài học', 'lessons')} · {stats.videos}{' '}
            {t('video bài giảng', 'lecture videos')} · {stats.quizzes}{' '}
            {t('câu hỏi ôn tập', 'quiz questions')}
          </p>
        </div>

        <div className="adm-topbar-controls">
          <button
            type="button"
            className="adm-btn adm-btn--primary adm-btn--sm"
            onClick={() => {
              commitImmediate(latestDraftRef.current);
              setBannerNotice({
                tone: 'success',
                message: t(
                  'Đã lưu toàn bộ thay đổi học liệu vào ổ đĩa.',
                  'Saved all curriculum changes to local disk.'
                ),
              });
            }}
          >
            <Save size={14.5} strokeWidth={1.75} />
            <span>{t('Lưu thay đổi', 'Save Changes')}</span>
          </button>

          <button
            type="button"
            className="adm-btn adm-btn--secondary adm-btn--sm"
            onClick={handleExportJson}
          >
            <Download size={14.5} strokeWidth={1.75} />
            <span>{t('Xuất dữ liệu JSON', 'Export JSON')}</span>
          </button>

          <label className="adm-btn adm-btn--secondary adm-btn--sm adm-file-label">
            <Upload size={14.5} strokeWidth={1.75} />
            <span>{t('Nhập dữ liệu JSON', 'Import JSON')}</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="adm-sr-only"
              onChange={(e) => handleImportJsonFile(e.target.files?.[0])}
            />
          </label>

          {stats.sampleSubjects > 0 && (
            <HoldToDeleteButton
              size="sm"
              label={t('Xóa bài mẫu tham khảo', 'Remove Sample Course')}
              ariaLabel={t(
                'Giữ để xóa bài mẫu tham khảo WED201c',
                'Hold to remove WED201c sample course'
              )}
              onConfirmDelete={handleRemoveSampleSubjects}
            />
          )}

          <HoldToDeleteButton
            size="sm"
            label={t('Làm trống học liệu', 'Reset Clean Curriculum')}
            ariaLabel={t(
              'Giữ để đặt lại học liệu về trạng thái trống sạch',
              'Hold to reset curriculum to an empty clean state'
            )}
            onConfirmDelete={() => {
              clearPendingTimer();
              isDirtyRef.current = false;
              Promise.resolve(onResetToEmptyClean()).then(() => {
                setBannerNotice({
                  tone: 'success',
                  message: t(
                    'Đã đặt lại khung chương trình sạch không chứa bài mẫu.',
                    'Reset curriculum to an empty clean state without sample courses.'
                  ),
                });
              });
            }}
          />

          <button
            type="button"
            className="adm-btn adm-btn--secondary adm-btn--sm"
            onClick={() => {
              clearPendingTimer();
              isDirtyRef.current = false;
              Promise.resolve(onRestoreDefaultSeed()).then(() => {
                setBannerNotice({
                  tone: 'success',
                  message: t(
                    'Đã khôi phục dữ liệu mẫu mặc định Đại học FPT.',
                    'Restored default FPT University bilingual curriculum seed.'
                  ),
                });
              });
            }}
          >
            <RotateCcw size={14.5} strokeWidth={1.75} />
            <span>{t('Khôi phục dữ liệu mẫu', 'Restore Sample Data')}</span>
          </button>
        </div>
      </header>

      {bannerNotice && (
        <div
          className={`adm-alert ${
            bannerNotice.tone === 'danger'
              ? 'adm-alert--danger'
              : 'adm-alert--success'
          }`}
          role="status"
        >
          {bannerNotice.tone === 'danger' ? (
            <AlertCircle size={16} strokeWidth={1.75} />
          ) : (
            <CheckCircle2 size={16} strokeWidth={1.75} />
          )}
          <span className="adm-alert-text">{bannerNotice.message}</span>
          <button
            type="button"
            className="adm-btn-ghost"
            onClick={() => setBannerNotice(null)}
          >
            {t('Ẩn thông báo', 'Dismiss')}
          </button>
        </div>
      )}

      {/* 3-Zone Operate Workspace */}
      <div className="adm-zones-grid">
        {/* =======================================================
            ZONE 1: HỌC KỲ & THÔNG TIN SINH VIÊN
            ======================================================= */}
        <section
          className="adm-zone-panel"
          aria-labelledby="adm-zone1-heading"
        >
          <div className="adm-zone-section">
            <div className="adm-zone-head">
              <h2 id="adm-zone1-heading" className="adm-zone-title">
                <UserCheck size={16} strokeWidth={1.75} />
                <span>{t('Hồ sơ sinh viên', 'Student Profile')}</span>
              </h2>
              <MiniLangSwitch
                editLang={editLang}
                onChange={setEditLang}
                ariaLabel={t(
                  'Ngôn ngữ biên soạn hồ sơ & học kỳ',
                  'Profile & semester authoring language'
                )}
              />
            </div>

            <div className="adm-field-stack">
              <div className="adm-field">
                <div className="adm-label-row">
                  <label htmlFor="adm-student-name" className="adm-label">
                    {isEnMode
                      ? t(
                          'Họ tên / Biệt danh — EN (VI)',
                          'Student Name / Alias — EN (VI)'
                        )
                      : t(
                          'Họ tên / Biệt danh học tập',
                          'Student Name / Alias — VI (EN)'
                        )}
                  </label>
                  {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                </div>
                <input
                  id="adm-student-name"
                  type="text"
                  className="adm-input"
                  placeholder={isEnMode ? draftData.studentName : undefined}
                  value={
                    isEnMode
                      ? (draftData.studentNameEn ?? '')
                      : draftData.studentName
                  }
                  onChange={(e) =>
                    stageTextChange(
                      isEnMode
                        ? {
                            ...latestDraftRef.current,
                            studentNameEn: e.target.value || undefined,
                          }
                        : {
                            ...latestDraftRef.current,
                            studentName: e.target.value,
                          }
                    )
                  }
                />
              </div>

              <div className="adm-field">
                <div className="adm-label-row">
                  <label htmlFor="adm-university" className="adm-label">
                    {isEnMode
                      ? t('Trường đào tạo — EN (VI)', 'University — EN (VI)')
                      : t('Trường đào tạo', 'University — VI (EN)')}
                  </label>
                  {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                </div>
                <input
                  id="adm-university"
                  type="text"
                  className="adm-input"
                  placeholder={isEnMode ? draftData.university : undefined}
                  value={
                    isEnMode
                      ? (draftData.universityEn ?? '')
                      : draftData.university
                  }
                  onChange={(e) =>
                    stageTextChange(
                      isEnMode
                        ? {
                            ...latestDraftRef.current,
                            universityEn: e.target.value || undefined,
                          }
                        : {
                            ...latestDraftRef.current,
                            university: e.target.value,
                          }
                    )
                  }
                />
              </div>

              <div className="adm-field">
                <div className="adm-label-row">
                  <label htmlFor="adm-transition-note" className="adm-label">
                    {isEnMode
                      ? t(
                          'Ghi chú chuyển kỳ — EN (VI)',
                          'Term Transition Note — EN (VI)'
                        )
                      : t(
                          'Ghi chú chuyển kỳ hiện tại',
                          'Current Term Transition Note — VI (EN)'
                        )}
                  </label>
                  {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                </div>
                <textarea
                  id="adm-transition-note"
                  rows={2}
                  className="adm-textarea"
                  placeholder={
                    isEnMode
                      ? draftData.currentTransitionNote ||
                        'e.g. On break transitioning from Semester 2 to Semester 3'
                      : t(
                          'VD: Đang nghỉ chuyển Kỳ 2 sang Kỳ 3',
                          'e.g. Đang nghỉ chuyển Kỳ 2 sang Kỳ 3 (Term Break)'
                        )
                  }
                  value={
                    isEnMode
                      ? (draftData.currentTransitionNoteEn ?? '')
                      : draftData.currentTransitionNote
                  }
                  onChange={(e) =>
                    stageTextChange(
                      isEnMode
                        ? {
                            ...latestDraftRef.current,
                            currentTransitionNoteEn:
                              e.target.value || undefined,
                          }
                        : {
                            ...latestDraftRef.current,
                            currentTransitionNote: e.target.value,
                          }
                    )
                  }
                />
              </div>
            </div>
          </div>

          <div className="adm-zone-divider" />

          <div className="adm-zone-section">
            <div className="adm-zone-head">
              <h2 className="adm-zone-title">
                <Layers size={16} strokeWidth={1.75} />
                <span>
                  {t('Học kỳ (Kỳ 1 – Kỳ 9)', 'Semesters (Sem 1 – Sem 9)')}
                </span>
              </h2>
              <button
                type="button"
                className="adm-btn adm-btn--secondary adm-btn--xs"
                onClick={handleAddSemester}
              >
                <Plus size={13.5} strokeWidth={1.75} />
                <span>{t('Thêm học kỳ', 'Add Semester')}</span>
              </button>
            </div>

            <div className="adm-sem-list" role="list">
              {draftData.semesters.map((sem) => {
                const isSelected = sem.id === currentSemester?.id;
                const isDefaultActive = sem.id === draftData.activeSemesterId;
                return (
                  <button
                    key={sem.id}
                    type="button"
                    className="adm-sem-item"
                    data-selected={isSelected ? 'true' : 'false'}
                    onClick={() => {
                      flushIfDirty();
                      const sub = sem.subjects[0];
                      const ch = sub?.chapters[0];
                      const les = ch?.lessons[0];
                      onSelectTarget({
                        semesterId: sem.id,
                        subjectId: sub?.id,
                        chapterId: ch?.id,
                        lessonId: les?.id,
                      });
                    }}
                  >
                    <div className="adm-sem-item-top">
                      <span className="adm-sem-name">
                        {bi(sem.name, sem.nameEn)}
                      </span>
                      <span className={`status-pill status-pill--${sem.status}`}>
                        {getSemesterStatusLabel(sem.status, t)}
                      </span>
                    </div>
                    <div className="adm-sem-item-meta">
                      <span className="tabular-nums">
                        {sem.subjects.length} {t('môn học', 'subjects')}
                      </span>
                      {isDefaultActive && (
                        <span className="adm-active-tag">
                          {t('Kỳ trọng tâm', 'Active Term')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {currentSemester && (
              <div className="adm-subcard adm-sem-editor">
                <div className="adm-subcard-head">
                  <span className="adm-subcard-title">
                    {t(
                      `Thiết lập ${currentSemester.name}`,
                      `Configure ${bi(
                        currentSemester.name,
                        currentSemester.nameEn
                      )}`
                    )}
                  </span>
                  {currentSemester.id !== draftData.activeSemesterId ? (
                    <button
                      type="button"
                      className="adm-btn adm-btn--secondary adm-btn--xs"
                      onClick={() =>
                        commitImmediate({
                          ...latestDraftRef.current,
                          activeSemesterId: currentSemester.id,
                        })
                      }
                    >
                      <CheckCircle2 size={13} strokeWidth={1.75} />
                      <span>{t('Đặt làm kỳ hiện tại', 'Set Active Term')}</span>
                    </button>
                  ) : (
                    <span className="adm-badge adm-badge--success">
                      {t('Đang là kỳ hiện tại', 'Current Active Term')}
                    </span>
                  )}
                </div>

                <div className="adm-grid-2">
                  <div className="adm-field">
                    <div className="adm-label-row">
                      <label htmlFor="adm-sem-name" className="adm-label">
                        {isEnMode
                          ? t('Tên học kỳ — EN (VI)', 'Semester Name — EN (VI)')
                          : t('Tên học kỳ', 'Semester Name — VI (EN)')}
                      </label>
                      {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                    </div>
                    <input
                      id="adm-sem-name"
                      type="text"
                      className="adm-input"
                      placeholder={isEnMode ? currentSemester.name : undefined}
                      value={
                        isEnMode
                          ? (currentSemester.nameEn ?? '')
                          : currentSemester.name
                      }
                      onChange={(e) =>
                        stageTextChange(
                          mapSemester(currentSemester.id, (s) =>
                            isEnMode
                              ? { ...s, nameEn: e.target.value || undefined }
                              : { ...s, name: e.target.value }
                          )
                        )
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label htmlFor="adm-sem-num" className="adm-label">
                      {t('Số thứ tự', 'Order #')}
                    </label>
                    <input
                      id="adm-sem-num"
                      type="number"
                      min={1}
                      max={9}
                      className="adm-input tabular-nums"
                      value={currentSemester.number}
                      onChange={(e) =>
                        stageTextChange(
                          mapSemester(currentSemester.id, (s) => ({
                            ...s,
                            number: Math.max(1, Number(e.target.value) || 1),
                          }))
                        )
                      }
                    />
                  </div>
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-sem-status" className="adm-label">
                    {t('Trạng thái học kỳ', 'Semester Status')}
                  </label>
                  <select
                    id="adm-sem-status"
                    className="adm-select"
                    value={currentSemester.status}
                    onChange={(e) =>
                      commitImmediate(
                        mapSemester(currentSemester.id, (s) => ({
                          ...s,
                          status: e.target.value as SemesterStatus,
                        }))
                      )
                    }
                  >
                    <option value="completed">
                      {t(
                        'Đã hoàn thành (Completed)',
                        'Completed (Đã hoàn thành)'
                      )}
                    </option>
                    <option value="break">
                      {t(
                        'Đang nghỉ chuyển kỳ (Break)',
                        'Term Break (Đang nghỉ chuyển kỳ)'
                      )}
                    </option>
                    <option value="upcoming">
                      {t(
                        'Sắp bước vào (Upcoming)',
                        'Upcoming (Sắp bước vào)'
                      )}
                    </option>
                    <option value="planned">
                      {t('Dự kiến (Planned)', 'Planned (Dự kiến)')}
                    </option>
                  </select>
                </div>

                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="adm-sem-label" className="adm-label">
                      {isEnMode
                        ? t(
                            'Nhãn mô tả thời gian — EN (VI)',
                            'Timeline Label — EN (VI)'
                          )
                        : t(
                            'Nhãn mô tả thời gian',
                            'Timeline Label — VI (EN)'
                          )}
                    </label>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </div>
                  <input
                    id="adm-sem-label"
                    type="text"
                    className="adm-input"
                    placeholder={
                      isEnMode
                        ? currentSemester.termLabel
                        : t(
                            'VD: Đã hoàn thành · Đang nghỉ chuyển lên Kỳ 3',
                            'e.g. Completed · Transitioning to Semester 3'
                          )
                    }
                    value={
                      isEnMode
                        ? (currentSemester.termLabelEn ?? '')
                        : currentSemester.termLabel
                    }
                    onChange={(e) =>
                      stageTextChange(
                        mapSemester(currentSemester.id, (s) =>
                          isEnMode
                            ? {
                                ...s,
                                termLabelEn: e.target.value || undefined,
                              }
                            : {
                                ...s,
                                termLabel: e.target.value,
                              }
                        )
                      )
                    }
                  />
                </div>

                <div className="adm-end-row">
                  <HoldToDeleteButton
                    size="sm"
                    label={t('Giữ để xóa học kỳ', 'Hold to Delete Semester')}
                    disabled={draftData.semesters.length <= 1}
                    onConfirmDelete={() =>
                      handleDeleteSemester(currentSemester.id)
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* =======================================================
            ZONE 2: MÔN HỌC, CHƯƠNG & BÀI HỌC
            ======================================================= */}
        <section
          className="adm-zone-panel"
          aria-labelledby="adm-zone2-heading"
        >
          <div className="adm-zone-section">
            <div className="adm-zone-head">
              <h2 id="adm-zone2-heading" className="adm-zone-title">
                <FolderPlus size={16} strokeWidth={1.75} />
                <span>
                  {t('Môn học', 'Subjects')}{' '}
                  {currentSemester
                    ? `(${bi(currentSemester.name, currentSemester.nameEn)})`
                    : ''}
                </span>
              </h2>
              <button
                type="button"
                className="adm-btn adm-btn--primary adm-btn--xs"
                disabled={!currentSemester}
                onClick={handleAddSubject}
              >
                <Plus size={13.5} strokeWidth={1.75} />
                <span>{t('Thêm môn học', 'Add Subject')}</span>
              </button>
            </div>

            {!currentSemester || currentSemester.subjects.length === 0 ? (
              <div className="adm-empty-state adm-empty-state--compact">
                <p className="adm-empty-desc">
                  {t(
                    'Học kỳ này chưa có môn học nào. Hãy thêm môn đầu tiên (VD: CSD201, DBI202, LAB211).',
                    'No subjects in this semester yet. Add your first course (e.g. CSD201, DBI202, LAB211).'
                  )}
                </p>
                {currentSemester && (
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--sm"
                    onClick={handleAddSubject}
                  >
                    <Plus size={14} strokeWidth={1.75} />
                    <span>
                      {t('Thêm môn học đầu tiên', 'Add First Subject')}
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="adm-subject-list">
                  {currentSemester.subjects.map((sub) => {
                    const isSelected = sub.id === currentSubject?.id;
                    const lessonTotal = sub.chapters.reduce(
                      (sum, c) => sum + c.lessons.length,
                      0
                    );
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        className="adm-subject-item"
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => {
                          flushIfDirty();
                          const ch = sub.chapters[0];
                          const les = ch?.lessons[0];
                          onSelectTarget({
                            semesterId: currentSemester.id,
                            subjectId: sub.id,
                            chapterId: ch?.id,
                            lessonId: les?.id,
                          });
                        }}
                      >
                        <div className="adm-subject-item-top">
                          <span className="subject-code-chip">{sub.code}</span>
                          {sub.isSample && (
                            <span className="sample-tag">
                              {t('Bài mẫu', 'Sample')}
                            </span>
                          )}
                          <span className="adm-credits-text tabular-nums">
                            {sub.credits} {t('tín chỉ', 'credits')} ·{' '}
                            {lessonTotal} {t('bài', 'lessons')}
                          </span>
                        </div>
                        <span className="adm-subject-item-name">
                          {bi(sub.name, sub.nameEn)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {currentSubject && (
                  <div className="adm-subcard">
                    <div className="adm-subcard-head">
                      <button
                        type="button"
                        className="adm-collapse-trigger"
                        onClick={() => setShowSubjectForm((v) => !v)}
                        aria-expanded={showSubjectForm}
                      >
                        <span className="adm-subcard-title">
                          {t(
                            `Thông tin môn ${currentSubject.code}`,
                            `Subject Details — ${currentSubject.code}`
                          )}
                        </span>
                        {showSubjectForm ? (
                          <ChevronUp size={15} strokeWidth={1.75} />
                        ) : (
                          <ChevronDown size={15} strokeWidth={1.75} />
                        )}
                      </button>
                    </div>

                    {showSubjectForm && (
                      <div className="adm-field-stack">
                        <div className="adm-between-row">
                          <span className="adm-hint-inline">
                            {t(
                              'Ngôn ngữ trường môn học & chương:',
                              'Subject & chapter field language:'
                            )}
                          </span>
                          <MiniLangSwitch
                            editLang={editLang}
                            onChange={setEditLang}
                            ariaLabel={t(
                              'Chọn ngôn ngữ biên soạn môn học và chương',
                              'Select subject and chapter authoring language'
                            )}
                          />
                        </div>

                        <div className="adm-grid-2">
                          <div className="adm-field">
                            <label
                              htmlFor="adm-sub-code"
                              className="adm-label"
                            >
                              {t('Mã môn học', 'Subject Code')}
                            </label>
                            <input
                              id="adm-sub-code"
                              type="text"
                              className="adm-input adm-input--mono"
                              placeholder="WED201c"
                              value={currentSubject.code}
                              onChange={(e) =>
                                stageTextChange(
                                  mapSubject(
                                    currentSemester.id,
                                    currentSubject.id,
                                    (sub) => ({ ...sub, code: e.target.value })
                                  )
                                )
                              }
                            />
                          </div>
                          <div className="adm-field">
                            <label
                              htmlFor="adm-sub-credits"
                              className="adm-label"
                            >
                              {t('Số tín chỉ', 'Credits')}
                            </label>
                            <input
                              id="adm-sub-credits"
                              type="number"
                              min={0}
                              max={15}
                              className="adm-input tabular-nums"
                              value={currentSubject.credits}
                              onChange={(e) =>
                                stageTextChange(
                                  mapSubject(
                                    currentSemester.id,
                                    currentSubject.id,
                                    (sub) => ({
                                      ...sub,
                                      credits: Math.max(
                                        0,
                                        Number(e.target.value) || 0
                                      ),
                                    })
                                  )
                                )
                              }
                            />
                          </div>
                        </div>

                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor="adm-sub-name"
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Tên môn học — EN (VI)',
                                    'Subject Name — EN (VI)'
                                  )
                                : t('Tên môn học', 'Subject Name — VI (EN)')}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id="adm-sub-name"
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode ? currentSubject.name : undefined
                            }
                            value={
                              isEnMode
                                ? (currentSubject.nameEn ?? '')
                                : currentSubject.name
                            }
                            onChange={(e) =>
                              stageTextChange(
                                mapSubject(
                                  currentSemester.id,
                                  currentSubject.id,
                                  (sub) =>
                                    isEnMode
                                      ? {
                                          ...sub,
                                          nameEn: e.target.value || undefined,
                                        }
                                      : { ...sub, name: e.target.value }
                                )
                              )
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label htmlFor="adm-sub-tag" className="adm-label">
                              {isEnMode
                                ? t(
                                    'Nhãn nhóm kiến thức — EN (VI)',
                                    'Domain Tag — EN (VI)'
                                  )
                                : t(
                                    'Nhãn nhóm kiến thức',
                                    'Domain Tag — VI (EN)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id="adm-sub-tag"
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode
                                ? currentSubject.accentTag ||
                                  'e.g. Web Design, Data Structures & Algorithms'
                                : t(
                                    'VD: Web Design, Thuật toán, Cơ sở dữ liệu',
                                    'e.g. Web Design, Algorithms, Database Systems'
                                  )
                            }
                            value={
                              isEnMode
                                ? (currentSubject.accentTagEn ?? '')
                                : (currentSubject.accentTag ?? '')
                            }
                            onChange={(e) =>
                              stageTextChange(
                                mapSubject(
                                  currentSemester.id,
                                  currentSubject.id,
                                  (sub) =>
                                    isEnMode
                                      ? {
                                          ...sub,
                                          accentTagEn:
                                            e.target.value || undefined,
                                        }
                                      : {
                                          ...sub,
                                          accentTag:
                                            e.target.value || undefined,
                                        }
                                )
                              )
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor="adm-sub-desc"
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Mô tả tóm tắt môn học — EN (VI)',
                                    'Subject Summary — EN (VI)'
                                  )
                                : t(
                                    'Mô tả tóm tắt môn học',
                                    'Subject Summary — VI (EN)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <textarea
                            id="adm-sub-desc"
                            rows={2}
                            className="adm-textarea"
                            placeholder={
                              isEnMode ? currentSubject.description : undefined
                            }
                            value={
                              isEnMode
                                ? (currentSubject.descriptionEn ?? '')
                                : currentSubject.description
                            }
                            onChange={(e) =>
                              stageTextChange(
                                mapSubject(
                                  currentSemester.id,
                                  currentSubject.id,
                                  (sub) =>
                                    isEnMode
                                      ? {
                                          ...sub,
                                          descriptionEn:
                                            e.target.value || undefined,
                                        }
                                      : {
                                          ...sub,
                                          description: e.target.value,
                                        }
                                )
                              )
                            }
                          />
                        </div>

                        <div className="adm-between-row">
                          <label className="adm-checkbox-row">
                            <input
                              type="checkbox"
                              checked={Boolean(currentSubject.isSample)}
                              onChange={(e) =>
                                commitImmediate(
                                  mapSubject(
                                    currentSemester.id,
                                    currentSubject.id,
                                    (sub) => ({
                                      ...sub,
                                      isSample: e.target.checked || undefined,
                                    })
                                  )
                                )
                              }
                            />
                            <span>
                              {t('Môn mẫu tham khảo', 'Sample Reference Course')}
                            </span>
                          </label>

                          <HoldToDeleteButton
                            size="sm"
                            label={t('Giữ để xóa môn', 'Hold to Delete Subject')}
                            onConfirmDelete={() =>
                              handleDeleteSubject(currentSubject.id)
                            }
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {currentSemester && currentSubject && (
            <>
              <div className="adm-zone-divider" />

              <div className="adm-zone-section">
                <div className="adm-zone-head">
                  <h3 className="adm-zone-title">
                    <span>
                      {t('Chương & Bài học', 'Chapters & Lessons')}
                    </span>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </h3>
                  <button
                    type="button"
                    className="adm-btn adm-btn--secondary adm-btn--xs"
                    onClick={handleAddChapter}
                  >
                    <Plus size={13.5} strokeWidth={1.75} />
                    <span>{t('Thêm chương mới', 'Add Chapter')}</span>
                  </button>
                </div>

                {currentSubject.chapters.length === 0 ? (
                  <div className="adm-empty-state adm-empty-state--compact">
                    <p className="adm-empty-desc">
                      {t(
                        `Môn ${currentSubject.code} chưa có chương nào.`,
                        `${currentSubject.code} has no chapters yet.`
                      )}
                    </p>
                    <button
                      type="button"
                      className="adm-btn adm-btn--primary adm-btn--sm"
                      onClick={handleAddChapter}
                    >
                      <Plus size={14} strokeWidth={1.75} />
                      <span>
                        {t('Tạo chương đầu tiên', 'Create First Chapter')}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="adm-chapters-stack">
                    {currentSubject.chapters.map((ch, chIdx) => {
                      const isActiveChapter = ch.id === currentChapter?.id;
                      return (
                        <div
                          key={ch.id}
                          className="adm-chapter-card"
                          data-active={isActiveChapter ? 'true' : 'false'}
                        >
                          <div className="adm-chapter-head">
                            <span className="adm-chapter-num tabular-nums">
                              Ch.{ch.number}
                            </span>
                            <input
                              type="text"
                              aria-label={
                                isEnMode
                                  ? t(
                                      `Tiêu đề chương ${ch.number} — EN (VI)`,
                                      `Chapter ${ch.number} title — EN (VI)`
                                    )
                                  : t(
                                      `Tiêu đề chương ${ch.number}`,
                                      `Chapter ${ch.number} title — VI (EN)`
                                    )
                              }
                              className="adm-input adm-input--compact adm-input--strong"
                              placeholder={isEnMode ? ch.title : undefined}
                              value={isEnMode ? (ch.titleEn ?? '') : ch.title}
                              onFocus={() => {
                                if (!isActiveChapter) {
                                  onSelectTarget({
                                    semesterId: currentSemester.id,
                                    subjectId: currentSubject.id,
                                    chapterId: ch.id,
                                    lessonId: ch.lessons[0]?.id,
                                  });
                                }
                              }}
                              onChange={(e) =>
                                stageTextChange(
                                  mapChapter(
                                    currentSemester.id,
                                    currentSubject.id,
                                    ch.id,
                                    (c) =>
                                      isEnMode
                                        ? {
                                            ...c,
                                            titleEn:
                                              e.target.value || undefined,
                                          }
                                        : { ...c, title: e.target.value }
                                  )
                                )
                              }
                            />
                            <div className="adm-inline-actions">
                              <button
                                type="button"
                                className="adm-icon-btn adm-icon-btn--xs"
                                aria-label={t(
                                  'Đưa chương lên',
                                  'Move chapter up'
                                )}
                                disabled={chIdx === 0}
                                onClick={() => handleMoveChapter(chIdx, -1)}
                              >
                                <ArrowUp size={12.5} strokeWidth={1.75} />
                              </button>
                              <button
                                type="button"
                                className="adm-icon-btn adm-icon-btn--xs"
                                aria-label={t(
                                  'Đưa chương xuống',
                                  'Move chapter down'
                                )}
                                disabled={
                                  chIdx === currentSubject.chapters.length - 1
                                }
                                onClick={() => handleMoveChapter(chIdx, 1)}
                              >
                                <ArrowDown size={12.5} strokeWidth={1.75} />
                              </button>
                            </div>
                          </div>

                          <div className="adm-lessons-list">
                            {ch.lessons.map((les, lesIdx) => {
                              const isSelectedLesson =
                                les.id === currentLesson?.id;
                              const videoCount = les.blocks.filter(
                                (b) => b.type === 'video'
                              ).length;
                              const quizCount = les.blocks.filter(
                                (b) => b.type === 'quiz'
                              ).length;

                              return (
                                <div
                                  key={les.id}
                                  className="adm-lesson-row"
                                  data-selected={
                                    isSelectedLesson ? 'true' : 'false'
                                  }
                                >
                                  <button
                                    type="button"
                                    className="adm-lesson-select-btn"
                                    onClick={() => {
                                      flushIfDirty();
                                      onSelectTarget({
                                        semesterId: currentSemester.id,
                                        subjectId: currentSubject.id,
                                        chapterId: ch.id,
                                        lessonId: les.id,
                                      });
                                    }}
                                  >
                                    <span className="adm-lesson-code">
                                      {bi(les.code, les.codeEn)}
                                    </span>
                                    <span className="adm-lesson-title">
                                      {bi(les.title, les.titleEn)}
                                    </span>
                                    <span className="adm-lesson-counts tabular-nums">
                                      {les.blocks.length}{' '}
                                      {t('khối', 'blocks')}
                                      {videoCount > 0
                                        ? ` · ${videoCount} vid`
                                        : ''}
                                      {quizCount > 0
                                        ? ` · ${quizCount} quiz`
                                        : ''}
                                    </span>
                                  </button>

                                  <div className="adm-lesson-row-tools">
                                    <button
                                      type="button"
                                      className="adm-icon-btn adm-icon-btn--xs"
                                      title={t('Đưa bài lên', 'Move lesson up')}
                                      aria-label={t(
                                        `Đưa ${les.code} lên`,
                                        `Move ${les.code} up`
                                      )}
                                      disabled={lesIdx === 0}
                                      onClick={() =>
                                        handleMoveLesson(ch, lesIdx, -1)
                                      }
                                    >
                                      <ArrowUp size={12} strokeWidth={1.75} />
                                    </button>
                                    <button
                                      type="button"
                                      className="adm-icon-btn adm-icon-btn--xs"
                                      title={t(
                                        'Đưa bài xuống',
                                        'Move lesson down'
                                      )}
                                      aria-label={t(
                                        `Đưa ${les.code} xuống`,
                                        `Move ${les.code} down`
                                      )}
                                      disabled={lesIdx === ch.lessons.length - 1}
                                      onClick={() =>
                                        handleMoveLesson(ch, lesIdx, 1)
                                      }
                                    >
                                      <ArrowDown size={12} strokeWidth={1.75} />
                                    </button>
                                    <button
                                      type="button"
                                      className="adm-icon-btn adm-icon-btn--xs adm-icon-btn--accent"
                                      title={t('Mở trang học', 'Open in Reader')}
                                      aria-label={t(
                                        `Mở trang học cho ${les.title}`,
                                        `Open ${les.title} in Reader`
                                      )}
                                      onClick={() => {
                                        flushIfDirty();
                                        onOpenLessonInReader({
                                          semesterId: currentSemester.id,
                                          subjectId: currentSubject.id,
                                          chapterId: ch.id,
                                          lessonId: les.id,
                                        });
                                      }}
                                    >
                                      <BookOpen size={12.5} strokeWidth={1.75} />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="adm-chapter-foot">
                            <button
                              type="button"
                              className="adm-btn adm-btn--secondary adm-btn--xs"
                              onClick={() => handleAddLesson(ch)}
                            >
                              <Plus size={13} strokeWidth={1.75} />
                              <span>{t('Thêm bài học', 'Add Lesson')}</span>
                            </button>
                            <HoldToDeleteButton
                              size="sm"
                              label={t(
                                'Giữ để xóa chương',
                                'Hold to Delete Chapter'
                              )}
                              onConfirmDelete={() => handleDeleteChapter(ch.id)}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </section>

        {/* =======================================================
            ZONE 3: TRÌNH BIÊN SOẠN KHỐI BÀI HỌC SONG NGỮ
            ======================================================= */}
        <section
          className="adm-zone-panel adm-zone-panel--editor"
          aria-labelledby="adm-zone3-heading"
        >
          {!currentSemester ||
          !currentSubject ||
          !currentChapter ||
          !currentLesson ? (
            <div className="adm-empty-state">
              <BookOpen
                size={26}
                strokeWidth={1.75}
                className="adm-empty-icon"
              />
              <h2 id="adm-zone3-heading" className="adm-empty-title">
                {t(
                  'Chọn hoặc tạo một bài học để bắt đầu biên soạn',
                  'Select or create a lesson to start authoring'
                )}
              </h2>
              <p className="adm-empty-desc">
                {t(
                  'Hãy chọn môn học và bài học ở cột bên trái để thêm nội dung bài giảng, khung chạy thử code HTML5, video YouTube/MP4 và câu hỏi trắc nghiệm củng cố.',
                  'Pick a subject and lesson on the left to author bilingual theory notes, interactive code sandboxes, lecture videos, and checkpoint quizzes.'
                )}
              </p>
              {currentSemester && !currentSubject && (
                <button
                  type="button"
                  className="adm-btn adm-btn--primary"
                  onClick={handleAddSubject}
                >
                  <Plus size={15} strokeWidth={1.75} />
                  <span>
                    {t(
                      'Tạo môn học & bài học đầu tiên',
                      'Create First Subject & Lesson'
                    )}
                  </span>
                </button>
              )}
              {currentSemester && currentSubject && !currentChapter && (
                <button
                  type="button"
                  className="adm-btn adm-btn--primary"
                  onClick={handleAddChapter}
                >
                  <Plus size={15} strokeWidth={1.75} />
                  <span>
                    {t(
                      'Tạo chương & bài học đầu tiên',
                      'Create First Chapter & Lesson'
                    )}
                  </span>
                </button>
              )}
              {currentSemester &&
                currentSubject &&
                currentChapter &&
                !currentLesson && (
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary"
                    onClick={() => handleAddLesson(currentChapter)}
                  >
                    <Plus size={15} strokeWidth={1.75} />
                    <span>
                      {t(
                        `Thêm bài học vào ${currentChapter.title}`,
                        `Add Lesson to ${bi(
                          currentChapter.title,
                          currentChapter.titleEn
                        )}`
                      )}
                    </span>
                  </button>
                )}
            </div>
          ) : (
            <div className="adm-editor-shell">
              {/* Bilingual Editing Language Tab Bar + 1-Click {{VI | EN}} Helper */}
              <BilingualAuthoringBar
                variant="studio"
                editLang={editLang}
                onChangeEditLang={setEditLang}
                onInsertDualSnippet={handleInsertDualSnippet}
                snippetCopied={snippetCopied}
              />

              <div className="adm-lesson-meta-card">
                <div className="adm-lesson-meta-top">
                  <div className="adm-lesson-trail">
                    <span className="subject-code-chip">
                      {currentSubject.code}
                    </span>
                    <span className="adm-trail-text">
                      {bi(currentSemester.name, currentSemester.nameEn)} ·{' '}
                      {t(
                        `Chương ${currentChapter.number}`,
                        `Chapter ${currentChapter.number}`
                      )}
                    </span>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </div>

                  <div className="adm-lesson-header-actions">
                    <button
                      type="button"
                      className="adm-btn adm-btn--secondary adm-btn--sm"
                      onClick={() => handleQuickAppendInStudio('video')}
                    >
                      <Video size={14.5} strokeWidth={1.75} />
                      <span>{t('Thêm video', 'Add Video')}</span>
                    </button>
                    <button
                      type="button"
                      className="adm-btn adm-btn--secondary adm-btn--sm"
                      onClick={() => handleQuickAppendInStudio('quiz')}
                    >
                      <HelpCircle size={14.5} strokeWidth={1.75} />
                      <span>{t('Thêm câu hỏi', 'Add Quiz')}</span>
                    </button>
                    <button
                      type="button"
                      className="adm-btn adm-btn--primary adm-btn--sm"
                      onClick={() => {
                        flushIfDirty();
                        onOpenLessonInReader({
                          semesterId: currentSemester.id,
                          subjectId: currentSubject.id,
                          chapterId: currentChapter.id,
                          lessonId: currentLesson.id,
                        });
                      }}
                    >
                      <BookOpen size={14.5} strokeWidth={1.75} />
                      <span>{t('Mở trang học', 'Open in Reader')}</span>
                    </button>
                    <HoldToDeleteButton
                      size="sm"
                      label={t('Giữ để xóa bài', 'Hold to Delete Lesson')}
                      onConfirmDelete={() =>
                        handleDeleteLesson(currentChapter, currentLesson.id)
                      }
                    />
                  </div>
                </div>

                <h2 id="adm-zone3-heading" className="adm-editor-heading">
                  {t('Biên soạn:', 'Authoring:')}{' '}
                  {bi(currentLesson.code, currentLesson.codeEn)} —{' '}
                  {bi(currentLesson.title, currentLesson.titleEn)}
                </h2>

                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="adm-les-title" className="adm-label">
                      {isEnMode
                        ? t(
                            'Tiêu đề bài học — EN (VI)',
                            'Lesson Title — EN (VI)'
                          )
                        : t('Tiêu đề bài học', 'Lesson Title — VI (EN)')}
                    </label>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </div>
                  <input
                    id="adm-les-title"
                    type="text"
                    className="adm-input"
                    placeholder={
                      isEnMode
                        ? currentLesson.title ||
                          'e.g. Linked List Fundamentals (Cấu trúc Danh sách liên kết)'
                        : undefined
                    }
                    value={
                      isEnMode
                        ? (currentLesson.titleEn ?? '')
                        : currentLesson.title
                    }
                    onChange={(e) =>
                      stageTextChange(
                        mapLesson(
                          currentSemester.id,
                          currentSubject.id,
                          currentChapter.id,
                          currentLesson.id,
                          (les) =>
                            isEnMode
                              ? {
                                  ...les,
                                  titleEn: e.target.value || undefined,
                                }
                              : { ...les, title: e.target.value }
                        )
                      )
                    }
                  />
                </div>

                <div className="adm-lesson-meta-grid">
                  <div className="adm-field">
                    <div className="adm-label-row">
                      <label htmlFor="adm-les-code" className="adm-label">
                        {isEnMode
                          ? t(
                              'Mã bài học — EN (VI) (tùy chọn)',
                              'Lesson Code — EN (VI) (optional)'
                            )
                          : t('Mã bài học', 'Lesson Code')}
                      </label>
                      {isEnMode && (
                        <span className="adm-lang-tag">EN (VI)</span>
                      )}
                    </div>
                    <input
                      id="adm-les-code"
                      type="text"
                      className="adm-input adm-input--mono"
                      placeholder={
                        isEnMode ? currentLesson.code || 'Lesson 1.1' : 'Bài 1.1'
                      }
                      value={
                        isEnMode
                          ? (currentLesson.codeEn ?? '')
                          : currentLesson.code
                      }
                      onChange={(e) =>
                        stageTextChange(
                          mapLesson(
                            currentSemester.id,
                            currentSubject.id,
                            currentChapter.id,
                            currentLesson.id,
                            (les) =>
                              isEnMode
                                ? {
                                    ...les,
                                    codeEn: e.target.value || undefined,
                                  }
                                : { ...les, code: e.target.value }
                          )
                        )
                      }
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="adm-les-mins" className="adm-label">
                      {t(
                        'Thời lượng học (phút)',
                        'Estimated Study Time (minutes)'
                      )}
                    </label>
                    <input
                      id="adm-les-mins"
                      type="number"
                      min={1}
                      max={240}
                      className="adm-input tabular-nums"
                      value={currentLesson.estimatedMinutes}
                      onChange={(e) =>
                        stageTextChange(
                          mapLesson(
                            currentSemester.id,
                            currentSubject.id,
                            currentChapter.id,
                            currentLesson.id,
                            (les) => ({
                              ...les,
                              estimatedMinutes: Math.max(
                                1,
                                Number(e.target.value) || 1
                              ),
                            })
                          )
                        )
                      }
                    />
                  </div>
                </div>

                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="adm-les-summary" className="adm-label">
                      {isEnMode
                        ? t(
                            'Tóm tắt trọng tâm bài học — EN (VI)',
                            'Lesson Summary — EN (VI)'
                          )
                        : t(
                            'Tóm tắt trọng tâm bài học',
                            'Lesson Summary — VI (EN)'
                          )}
                    </label>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </div>
                  <textarea
                    id="adm-les-summary"
                    rows={2}
                    className="adm-textarea"
                    placeholder={
                      isEnMode
                        ? currentLesson.summary ||
                          'Summarize key takeaways in English (with Vietnamese glosses)...'
                        : undefined
                    }
                    value={
                      isEnMode
                        ? (currentLesson.summaryEn ?? '')
                        : currentLesson.summary
                    }
                    onChange={(e) =>
                      stageTextChange(
                        mapLesson(
                          currentSemester.id,
                          currentSubject.id,
                          currentChapter.id,
                          currentLesson.id,
                          (les) =>
                            isEnMode
                              ? {
                                  ...les,
                                  summaryEn: e.target.value || undefined,
                                }
                              : { ...les, summary: e.target.value }
                        )
                      )
                    }
                  />
                </div>
              </div>

              <BlockEditorList
                blocks={currentLesson.blocks}
                editLang={editLang}
                onChangeBlocks={handleChangeBlocks}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
