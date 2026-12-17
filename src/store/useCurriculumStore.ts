import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  Chapter,
  CurriculumData,
  Lesson,
  LessonBlock,
  Semester,
  StudentProgress,
  Subject
} from '../types/curriculum';
import { createCleanCurriculumFromSeed, seedCurriculum } from '../data/seedCurriculum';

// v5: full multi-chapter 3-semester curriculum extracted from C:\Users\mainc\Documents\Study.
// Older keys held mock/summary data and must not shadow data/curriculum.json.
const CURRICULUM_STORAGE_KEY = 'fpt_study_curriculum_v5_full_study';
const LEGACY_CURRICULUM_KEYS = [
  'fpt_study_curriculum_v1',
  'fpt_study_curriculum_v2',
  'fpt_study_curriculum_v3_real',
  'fpt_study_curriculum_v4'
];

function purgeLegacyCurriculumCache(): void {
  try {
    for (const key of LEGACY_CURRICULUM_KEYS) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // ignore storage access issue
  }
}
const PROGRESS_STORAGE_KEY = 'fpt_study_progress_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  completedLessons: {},
  watchedVideos: {},
  checkedItems: {},
  quizScores: {}
};

interface SeedLookupMaps {
  semesters: Map<string, Semester>;
  subjects: Map<string, Subject>;
  chapters: Map<string, Chapter>;
  lessons: Map<string, Lesson>;
  blocks: Map<string, LessonBlock>;
}

const SEED_MAPS: SeedLookupMaps = (() => {
  const semesters = new Map<string, Semester>();
  const subjects = new Map<string, Subject>();
  const chapters = new Map<string, Chapter>();
  const lessons = new Map<string, Lesson>();
  const blocks = new Map<string, LessonBlock>();

  for (const sem of seedCurriculum.semesters) {
    semesters.set(sem.id, sem);
    for (const sub of sem.subjects) {
      subjects.set(sub.id, sub);
      for (const ch of sub.chapters) {
        chapters.set(ch.id, ch);
        for (const les of ch.lessons) {
          lessons.set(les.id, les);
          for (const blk of les.blocks) {
            blocks.set(blk.id, blk);
          }
        }
      }
    }
  }

  return { semesters, subjects, chapters, lessons, blocks };
})();

function isMissing(val: string | undefined): boolean {
  return val === undefined || val.trim().length === 0;
}

function mergeSeedBlockEn(block: LessonBlock, seedBlock: LessonBlock | undefined): {
  block: LessonBlock;
  changed: boolean;
} {
  if (!seedBlock || block.type !== seedBlock.type) {
    return { block, changed: false };
  }

  let changed = false;

  switch (block.type) {
    case 'prose': {
      if (seedBlock.type !== 'prose') return { block, changed: false };
      const headingEn = isMissing(block.headingEn) && seedBlock.headingEn ? ((changed = true), seedBlock.headingEn) : block.headingEn;
      const bodyEn = isMissing(block.bodyEn) && seedBlock.bodyEn ? ((changed = true), seedBlock.bodyEn) : block.bodyEn;
      return changed ? { block: { ...block, headingEn, bodyEn }, changed } : { block, changed: false };
    }
    case 'callout': {
      if (seedBlock.type !== 'callout') return { block, changed: false };
      const titleEn = isMissing(block.titleEn) && seedBlock.titleEn ? ((changed = true), seedBlock.titleEn) : block.titleEn;
      const itemsEn =
        (!block.itemsEn || block.itemsEn.length === 0) &&
        seedBlock.itemsEn &&
        block.items.length === seedBlock.items.length
          ? ((changed = true), [...seedBlock.itemsEn])
          : block.itemsEn;
      return changed ? { block: { ...block, titleEn, itemsEn }, changed } : { block, changed: false };
    }
    case 'table': {
      if (seedBlock.type !== 'table') return { block, changed: false };
      const headingEn = isMissing(block.headingEn) && seedBlock.headingEn ? ((changed = true), seedBlock.headingEn) : block.headingEn;
      const headersEn =
        (!block.headersEn || block.headersEn.length === 0) &&
        seedBlock.headersEn &&
        block.headers.length === seedBlock.headers.length
          ? ((changed = true), [...seedBlock.headersEn])
          : block.headersEn;
      const rowsEn =
        (!block.rowsEn || block.rowsEn.length === 0) &&
        seedBlock.rowsEn &&
        block.rows.length === seedBlock.rows.length
          ? ((changed = true), seedBlock.rowsEn.map((r) => [...r]))
          : block.rowsEn;
      return changed
        ? { block: { ...block, headingEn, headersEn, rowsEn }, changed }
        : { block, changed: false };
    }
    case 'code_sandbox': {
      if (seedBlock.type !== 'code_sandbox') return { block, changed: false };
      const descriptionEn =
        isMissing(block.descriptionEn) && seedBlock.descriptionEn
          ? ((changed = true), seedBlock.descriptionEn)
          : block.descriptionEn;
      return changed ? { block: { ...block, descriptionEn }, changed } : { block, changed: false };
    }
    case 'comparison': {
      if (seedBlock.type !== 'comparison') return { block, changed: false };
      const headingEn = isMissing(block.headingEn) && seedBlock.headingEn ? ((changed = true), seedBlock.headingEn) : block.headingEn;
      const leftTitleEn = isMissing(block.leftTitleEn) && seedBlock.leftTitleEn ? ((changed = true), seedBlock.leftTitleEn) : block.leftTitleEn;
      const rightTitleEn = isMissing(block.rightTitleEn) && seedBlock.rightTitleEn ? ((changed = true), seedBlock.rightTitleEn) : block.rightTitleEn;
      const leftPointsEn =
        (!block.leftPointsEn || block.leftPointsEn.length === 0) &&
        seedBlock.leftPointsEn &&
        block.leftPoints.length === seedBlock.leftPoints.length
          ? ((changed = true), [...seedBlock.leftPointsEn])
          : block.leftPointsEn;
      const rightPointsEn =
        (!block.rightPointsEn || block.rightPointsEn.length === 0) &&
        seedBlock.rightPointsEn &&
        block.rightPoints.length === seedBlock.rightPoints.length
          ? ((changed = true), [...seedBlock.rightPointsEn])
          : block.rightPointsEn;
      return changed
        ? {
            block: { ...block, headingEn, leftTitleEn, leftPointsEn, rightTitleEn, rightPointsEn },
            changed
          }
        : { block, changed: false };
    }
    case 'image': {
      if (seedBlock.type !== 'image') return { block, changed: false };
      const altEn = isMissing(block.altEn) && seedBlock.altEn ? ((changed = true), seedBlock.altEn) : block.altEn;
      return changed ? { block: { ...block, altEn }, changed } : { block, changed: false };
    }
    case 'video': {
      if (seedBlock.type !== 'video') return { block, changed: false };
      const titleEn = isMissing(block.titleEn) && seedBlock.titleEn ? ((changed = true), seedBlock.titleEn) : block.titleEn;
      const authorNoteEn = isMissing(block.authorNoteEn) && seedBlock.authorNoteEn ? ((changed = true), seedBlock.authorNoteEn) : block.authorNoteEn;
      const timestamps = block.timestamps?.map((ts, idx) => {
        const seedTs = seedBlock.timestamps?.find((s) => s.time === ts.time) ?? seedBlock.timestamps?.[idx];
        if (isMissing(ts.labelEn) && seedTs?.labelEn) {
          changed = true;
          return { ...ts, labelEn: seedTs.labelEn };
        }
        return ts;
      });
      return changed
        ? { block: { ...block, titleEn, authorNoteEn, timestamps }, changed }
        : { block, changed: false };
    }
    case 'quiz': {
      if (seedBlock.type !== 'quiz') return { block, changed: false };
      const titleEn = isMissing(block.titleEn) && seedBlock.titleEn ? ((changed = true), seedBlock.titleEn) : block.titleEn;
      const questions = block.questions.map((q, idx) => {
        const seedQ = seedBlock.questions.find((sq) => sq.id === q.id) ?? seedBlock.questions[idx];
        if (!seedQ) return q;
        let qChanged = false;
        const promptEn = isMissing(q.promptEn) && seedQ.promptEn ? ((qChanged = true), seedQ.promptEn) : q.promptEn;
        const explanationEn = isMissing(q.explanationEn) && seedQ.explanationEn ? ((qChanged = true), seedQ.explanationEn) : q.explanationEn;
        const optionsEn =
          (!q.optionsEn || q.optionsEn.length === 0) &&
          seedQ.optionsEn &&
          q.options.length === seedQ.options.length
            ? ((qChanged = true), [...seedQ.optionsEn])
            : q.optionsEn;
        if (qChanged) {
          changed = true;
          return { ...q, promptEn, optionsEn, explanationEn };
        }
        return q;
      });
      return changed ? { block: { ...block, titleEn, questions }, changed } : { block, changed: false };
    }
    case 'checklist': {
      if (seedBlock.type !== 'checklist') return { block, changed: false };
      const titleEn = isMissing(block.titleEn) && seedBlock.titleEn ? ((changed = true), seedBlock.titleEn) : block.titleEn;
      const items = block.items.map((it, idx) => {
        const seedIt = seedBlock.items.find((si) => si.id === it.id) ?? seedBlock.items[idx];
        if (!seedIt) return it;
        let itChanged = false;
        const textEn = isMissing(it.textEn) && seedIt.textEn ? ((itChanged = true), seedIt.textEn) : it.textEn;
        const hintEn = isMissing(it.hintEn) && seedIt.hintEn ? ((itChanged = true), seedIt.hintEn) : it.hintEn;
        if (itChanged) {
          changed = true;
          return { ...it, textEn, hintEn };
        }
        return it;
      });
      return changed ? { block: { ...block, titleEn, items }, changed } : { block, changed: false };
    }
    case 'bug_hunt': {
      if (seedBlock.type !== 'bug_hunt') return { block, changed: false };
      const titleEn = isMissing(block.titleEn) && seedBlock.titleEn ? ((changed = true), seedBlock.titleEn) : block.titleEn;
      const descriptionEn = isMissing(block.descriptionEn) && seedBlock.descriptionEn ? ((changed = true), seedBlock.descriptionEn) : block.descriptionEn;
      const bugs = block.bugs.map((b, idx) => {
        const seedB = seedBlock.bugs.find((sb) => sb.id === b.id) ?? seedBlock.bugs[idx];
        if (!seedB) return b;
        let bChanged = false;
        const lineHintEn = isMissing(b.lineHintEn) && seedB.lineHintEn ? ((bChanged = true), seedB.lineHintEn) : b.lineHintEn;
        const issueEn = isMissing(b.issueEn) && seedB.issueEn ? ((bChanged = true), seedB.issueEn) : b.issueEn;
        const fixEn = isMissing(b.fixEn) && seedB.fixEn ? ((bChanged = true), seedB.fixEn) : b.fixEn;
        if (bChanged) {
          changed = true;
          return { ...b, lineHintEn, issueEn, fixEn };
        }
        return b;
      });
      return changed
        ? { block: { ...block, titleEn, descriptionEn, bugs }, changed }
        : { block, changed: false };
    }
    case 'resources': {
      if (seedBlock.type !== 'resources') return { block, changed: false };
      const titleEn = isMissing(block.titleEn) && seedBlock.titleEn ? ((changed = true), seedBlock.titleEn) : block.titleEn;
      const descriptionEn =
        isMissing(block.descriptionEn) && seedBlock.descriptionEn
          ? ((changed = true), seedBlock.descriptionEn)
          : block.descriptionEn;
      const files = block.files.map((file) => {
        const seedFile = seedBlock.files.find((sf) => sf.id === file.id);
        if (isMissing(file.labelEn) && seedFile?.labelEn) {
          changed = true;
          return { ...file, labelEn: seedFile.labelEn };
        }
        return file;
      });
      return changed
        ? { block: { ...block, titleEn, descriptionEn, files }, changed }
        : { block, changed: false };
    }
  }
}

/**
 * Non-destructive bilingual seed migration:
 * Populates missing `*En` fields on default seed records from `seedCurriculum`
 * while preserving 100% of custom user-added semesters, subjects, chapters, lessons, and blocks.
 */
export function migrateCurriculumWithSeedEn(loaded: CurriculumData): {
  data: CurriculumData;
  migrated: boolean;
} {
  let migrated = false;

  const studentNameEn =
    isMissing(loaded.studentNameEn) && seedCurriculum.studentNameEn
      ? ((migrated = true), seedCurriculum.studentNameEn)
      : loaded.studentNameEn;

  const universityEn =
    isMissing(loaded.universityEn) && seedCurriculum.universityEn
      ? ((migrated = true), seedCurriculum.universityEn)
      : loaded.universityEn;

  const currentTransitionNoteEn =
    isMissing(loaded.currentTransitionNoteEn) && seedCurriculum.currentTransitionNoteEn
      ? ((migrated = true), seedCurriculum.currentTransitionNoteEn)
      : loaded.currentTransitionNoteEn;

  const semesters = loaded.semesters.map((sem) => {
    const seedSem = SEED_MAPS.semesters.get(sem.id);
    let semChanged = false;
    const nameEn =
      isMissing(sem.nameEn) && seedSem?.nameEn ? ((semChanged = true), seedSem.nameEn) : sem.nameEn;
    const termLabelEn =
      isMissing(sem.termLabelEn) && seedSem?.termLabelEn
        ? ((semChanged = true), seedSem.termLabelEn)
        : sem.termLabelEn;

    const subjects = sem.subjects.map((sub) => {
      const seedSub = SEED_MAPS.subjects.get(sub.id);
      let subChanged = false;
      const subNameEn =
        isMissing(sub.nameEn) && seedSub?.nameEn ? ((subChanged = true), seedSub.nameEn) : sub.nameEn;
      const accentTagEn =
        isMissing(sub.accentTagEn) && seedSub?.accentTagEn
          ? ((subChanged = true), seedSub.accentTagEn)
          : sub.accentTagEn;
      const descriptionEn =
        isMissing(sub.descriptionEn) && seedSub?.descriptionEn
          ? ((subChanged = true), seedSub.descriptionEn)
          : sub.descriptionEn;

      const chapters = sub.chapters.map((ch) => {
        const seedCh = SEED_MAPS.chapters.get(ch.id);
        let chChanged = false;
        const chTitleEn =
          isMissing(ch.titleEn) && seedCh?.titleEn ? ((chChanged = true), seedCh.titleEn) : ch.titleEn;
        const chDescEn =
          isMissing(ch.descriptionEn) && seedCh?.descriptionEn
            ? ((chChanged = true), seedCh.descriptionEn)
            : ch.descriptionEn;

        const lessons = ch.lessons.map((les) => {
          const seedLes = SEED_MAPS.lessons.get(les.id);
          let lesChanged = false;
          const codeEn =
            isMissing(les.codeEn) && seedLes?.codeEn ? ((lesChanged = true), seedLes.codeEn) : les.codeEn;
          const titleEn =
            isMissing(les.titleEn) && seedLes?.titleEn
              ? ((lesChanged = true), seedLes.titleEn)
              : les.titleEn;
          const summaryEn =
            isMissing(les.summaryEn) && seedLes?.summaryEn
              ? ((lesChanged = true), seedLes.summaryEn)
              : les.summaryEn;

          const blocks = les.blocks.map((blk) => {
            const seedBlk = SEED_MAPS.blocks.get(blk.id);
            const mergedBlk = mergeSeedBlockEn(blk, seedBlk);
            if (mergedBlk.changed) {
              lesChanged = true;
            }
            return mergedBlk.block;
          });

          if (lesChanged) {
            chChanged = true;
            return { ...les, codeEn, titleEn, summaryEn, blocks };
          }
          return les;
        });

        if (chChanged) {
          subChanged = true;
          return { ...ch, titleEn: chTitleEn, descriptionEn: chDescEn, lessons };
        }
        return ch;
      });

      if (subChanged) {
        semChanged = true;
        return {
          ...sub,
          nameEn: subNameEn,
          accentTagEn,
          descriptionEn,
          chapters
        };
      }
      return sub;
    });

    if (semChanged) {
      migrated = true;
      return { ...sem, nameEn, termLabelEn, subjects };
    }
    return sem;
  });

  if (!migrated) {
    return { data: loaded, migrated: false };
  }

  return {
    data: {
      ...loaded,
      studentNameEn,
      universityEn,
      currentTransitionNoteEn,
      semesters
    },
    migrated: true
  };
}

function readLocalCurriculum(): CurriculumData {
  purgeLegacyCurriculumCache();
  try {
    const raw = window.localStorage.getItem(CURRICULUM_STORAGE_KEY);
    if (!raw) return seedCurriculum;
    const parsed = JSON.parse(raw) as CurriculumData;
    if (parsed && Array.isArray(parsed.semesters)) {
      const { data, migrated } = migrateCurriculumWithSeedEn(parsed);
      if (migrated) {
        writeLocalCurriculum(data);
      }
      return data;
    }
  } catch {
    // ignore storage parse issue
  }
  return seedCurriculum;
}

function writeLocalCurriculum(data: CurriculumData): void {
  try {
    window.localStorage.setItem(CURRICULUM_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota error
  }
}

function readLocalProgress(): StudentProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedLessons: parsed.completedLessons ?? {},
      watchedVideos: parsed.watchedVideos ?? {},
      checkedItems: parsed.checkedItems ?? {},
      quizScores: parsed.quizScores ?? {},
      lastVisited: parsed.lastVisited
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function writeLocalProgress(progress: StudentProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota error
  }
}

export type SyncState = 'idle' | 'saving' | 'saved' | 'local';

export function useCurriculumStore() {
  const [data, setData] = useState<CurriculumData>(() => readLocalCurriculum());
  const [progress, setProgress] = useState<StudentProgress>(() => readLocalProgress());
  const [isHydrated, setIsHydrated] = useState<boolean>(false);
  const [syncState, setSyncState] = useState<SyncState>('idle');
  const dataRef = useRef<CurriculumData>(data);
  dataRef.current = data;

  const persistToApi = useCallback(async (nextData: CurriculumData) => {
    setSyncState('saving');
    writeLocalCurriculum(nextData);
    try {
      const response = await fetch('/api/curriculum', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextData)
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setSyncState('saved');
    } catch {
      setSyncState('local');
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadFromApi() {
      try {
        const res = await fetch('/api/curriculum', { cache: 'no-store' });
        if (res.ok) {
          const remote = (await res.json()) as CurriculumData;
          if (!cancelled && remote && Array.isArray(remote.semesters)) {
            const { data: upgraded, migrated } = migrateCurriculumWithSeedEn(remote);
            setData(upgraded);
            dataRef.current = upgraded;
            writeLocalCurriculum(upgraded);
            if (migrated) {
              await persistToApi(upgraded);
            } else {
              setSyncState('saved');
            }
            setIsHydrated(true);
            return;
          }
        } else if (res.status === 404) {
          const fallback = readLocalCurriculum();
          if (!cancelled) {
            setData(fallback);
            dataRef.current = fallback;
            await persistToApi(fallback);
            setIsHydrated(true);
            return;
          }
        }
      } catch {
        if (!cancelled) {
          setSyncState('local');
        }
      }
      if (!cancelled) {
        setIsHydrated(true);
      }
    }
    void loadFromApi();
    return () => {
      cancelled = true;
    };
  }, [persistToApi]);

  const updateData = useCallback(
    async (nextData: CurriculumData) => {
      setData(nextData);
      dataRef.current = nextData;
      await persistToApi(nextData);
    },
    [persistToApi]
  );

  const setActiveSemester = useCallback(
    async (semesterId: string) => {
      const current = dataRef.current;
      if (current.activeSemesterId === semesterId) return;
      const next: CurriculumData = {
        ...current,
        activeSemesterId: semesterId
      };
      await updateData(next);
    },
    [updateData]
  );

  const appendBlockToLesson = useCallback(
    async (lessonId: string, block: LessonBlock) => {
      const current = dataRef.current;
      const next: CurriculumData = {
        ...current,
        semesters: current.semesters.map((sem) => ({
          ...sem,
          subjects: sem.subjects.map((sub) => ({
            ...sub,
            chapters: sub.chapters.map((ch) => ({
              ...ch,
              lessons: ch.lessons.map((les) =>
                les.id === lessonId
                  ? { ...les, blocks: [...les.blocks, block] }
                  : les
              )
            }))
          }))
        }))
      };
      await updateData(next);
    },
    [updateData]
  );

  const appendBlocksToLesson = useCallback(
    async (lessonId: string, newBlocks: LessonBlock[]) => {
      if (newBlocks.length === 0) return;
      const current = dataRef.current;
      const next: CurriculumData = {
        ...current,
        semesters: current.semesters.map((sem) => ({
          ...sem,
          subjects: sem.subjects.map((sub) => ({
            ...sub,
            chapters: sub.chapters.map((ch) => ({
              ...ch,
              lessons: ch.lessons.map((les) =>
                les.id === lessonId
                  ? { ...les, blocks: [...les.blocks, ...newBlocks] }
                  : les
              )
            }))
          }))
        }))
      };
      await updateData(next);
    },
    [updateData]
  );

  const createLessonFromBlocks = useCallback(
    async (
      target: { semesterId: string; subjectId: string; chapterId: string },
      lessonMeta: {
        code: string;
        title: string;
        titleEn?: string;
        summary: string;
        summaryEn?: string;
        estimatedMinutes: number;
      },
      blocks: LessonBlock[]
    ): Promise<string> => {
      const lessonId = `les-ai-${Date.now()}`;
      const newLesson: Lesson = {
        id: lessonId,
        code: lessonMeta.code,
        title: lessonMeta.title,
        titleEn: lessonMeta.titleEn,
        summary: lessonMeta.summary,
        summaryEn: lessonMeta.summaryEn,
        estimatedMinutes: lessonMeta.estimatedMinutes,
        blocks
      };
      const current = dataRef.current;
      const next: CurriculumData = {
        ...current,
        semesters: current.semesters.map((sem) =>
          sem.id === target.semesterId
            ? {
                ...sem,
                subjects: sem.subjects.map((sub) =>
                  sub.id === target.subjectId
                    ? {
                        ...sub,
                        chapters: sub.chapters.map((ch) =>
                          ch.id === target.chapterId
                            ? { ...ch, lessons: [...ch.lessons, newLesson] }
                            : ch
                        )
                      }
                    : sub
                )
              }
            : sem
        )
      };
      await updateData(next);
      return lessonId;
    },
    [updateData]
  );

  const resetToEmptyClean = useCallback(async () => {
    const cleaned = createCleanCurriculumFromSeed(dataRef.current);
    await updateData(cleaned);
  }, [updateData]);

  const restoreDefaultSeed = useCallback(async () => {
    const freshSeed: CurriculumData = JSON.parse(JSON.stringify(seedCurriculum));
    await updateData(freshSeed);
  }, [updateData]);

  const updateProgress = useCallback((updater: (prev: StudentProgress) => StudentProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      writeLocalProgress(next);
      return next;
    });
  }, []);

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      updateProgress((prev) => ({
        ...prev,
        completedLessons: {
          ...prev.completedLessons,
          [lessonId]: !prev.completedLessons[lessonId]
        }
      }));
    },
    [updateProgress]
  );

  const toggleVideoWatched = useCallback(
    (lessonId: string, blockId: string) => {
      const compositeKey = `${lessonId}:${blockId}`;
      updateProgress((prev) => {
        const nextVal = !(prev.watchedVideos[compositeKey] || prev.watchedVideos[blockId]);
        return {
          ...prev,
          watchedVideos: {
            ...prev.watchedVideos,
            [compositeKey]: nextVal,
            [blockId]: nextVal
          }
        };
      });
    },
    [updateProgress]
  );

  const toggleChecklistItem = useCallback(
    (lessonId: string, itemId: string) => {
      const compositeKey = `${lessonId}:${itemId}`;
      updateProgress((prev) => {
        const nextVal = !(prev.checkedItems[compositeKey] || prev.checkedItems[itemId]);
        return {
          ...prev,
          checkedItems: {
            ...prev.checkedItems,
            [compositeKey]: nextVal,
            [itemId]: nextVal
          }
        };
      });
    },
    [updateProgress]
  );

  const recordQuizScore = useCallback(
    (lessonId: string, blockId: string, correct: number, total: number) => {
      const compositeKey = `${lessonId}:${blockId}`;
      updateProgress((prev) => ({
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [compositeKey]: { correct, total },
          [blockId]: { correct, total }
        }
      }));
    },
    [updateProgress]
  );

  const recordLastVisited = useCallback(
    (target: { semesterId: string; subjectId: string; chapterId: string; lessonId: string }) => {
      updateProgress((prev) => {
        if (
          prev.lastVisited?.semesterId === target.semesterId &&
          prev.lastVisited?.subjectId === target.subjectId &&
          prev.lastVisited?.chapterId === target.chapterId &&
          prev.lastVisited?.lessonId === target.lessonId
        ) {
          return prev;
        }
        return {
          ...prev,
          lastVisited: target
        };
      });
    },
    [updateProgress]
  );

  return {
    data,
    progress,
    isHydrated,
    syncState,
    updateData,
    setActiveSemester,
    appendBlockToLesson,
    appendBlocksToLesson,
    createLessonFromBlocks,
    resetToEmptyClean,
    restoreDefaultSeed,
    toggleLessonComplete,
    toggleVideoWatched,
    toggleChecklistItem,
    recordQuizScore,
    recordLastVisited
  };
}
