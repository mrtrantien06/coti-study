import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  SlidersHorizontal
} from 'lucide-react';
import type {
  CurriculumData,
  Lesson,
  Semester,
  StudentProgress,
  StudyResourceFile,
  Subject
} from '../types/curriculum';
import { useStudyLanguage } from '../i18n/LanguageContext';
import { cleanPlainSummary, cleanUiTitle } from '../i18n/bilingual';
import './surfaces.css';

export interface SubjectRoadmapProps {
  data: CurriculumData;
  semester: Semester;
  subject: Subject;
  progress: StudentProgress;
  onBackToSemester: () => void;
  onOpenLesson: (target: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  }) => void;
  onSelectRelatedSubject: (target: { semesterId: string; subjectId: string }) => void;
  onOpenAdminSubject: (target: { semesterId: string; subjectId: string }) => void;
}

const FPTU_COURSE_NEXT: Record<string, string[]> = {
  CSI106: ['OSG202', 'NWC204'],
  PRF192: ['PRO192', 'DBI202'],
  MAE101: ['MAD101', 'MAS291'],
  CEA201: ['OSG202'],
  PRO192: ['CSD201', 'LAB211', 'PRJ301'],
  MAD101: ['CSD201'],
  WED201C: ['PRJ301', 'FER202'],
  DBI202: ['PRJ301', 'PRN212'],
  OSG202: ['NWC204'],
  CSD201: ['PRJ301', 'SWE201c'],
  PRJ301: ['SWP391', 'PRN212'],
  SSG104: ['SWE201c'],
  JPD113: ['JPD123'],
  JPD123: ['JPD133']
};

function normalizeCourseCode(code: string): string {
  return code.trim().toUpperCase();
}

function stripLeadingChapterPrefix(title: string): string {
  const stripped = title.replace(/^(?:chương|ch\.?|chapter)\s*\d+\s*[:.\-–—·]\s*/iu, '').trim();
  return stripped || title;
}

interface LessonBreakdown {
  codeCount: number;
  videoCount: number;
  quizCount: number;
  docCount: number;
  docExts: string[];
}

function getLessonBreakdown(lesson: Lesson): LessonBreakdown {
  let codeCount = 0;
  let videoCount = 0;
  let quizCount = 0;
  const docPaths = new Set<string>();
  const docExts = new Set<string>();

  for (const blk of lesson.blocks) {
    if (blk.type === 'code_sandbox') codeCount += 1;
    if (blk.type === 'video') videoCount += 1;
    if (blk.type === 'quiz') quizCount += 1;
    if (blk.type === 'resources') {
      for (const file of blk.files) {
        docPaths.add(file.relativePath);
        if (file.ext) docExts.add(file.ext.toUpperCase());
      }
    }
  }

  return {
    codeCount,
    videoCount,
    quizCount,
    docCount: docPaths.size,
    docExts: Array.from(docExts)
  };
}

interface VaultEntry {
  file: StudyResourceFile;
  chapterId: string;
  lessonId: string;
  lessonTitle: string;
}

export const SubjectRoadmap: React.FC<SubjectRoadmapProps> = ({
  data,
  semester,
  subject,
  progress,
  onBackToSemester,
  onOpenLesson,
  onSelectRelatedSubject,
  onOpenAdminSubject
}) => {
  const { t, bi } = useStudyLanguage();

  const subjectLookupByCode = useMemo(() => {
    const map = new Map<
      string,
      { semesterId: string; subjectId: string; code: string; name: string }
    >();
    for (const sem of data.semesters) {
      for (const sub of sem.subjects) {
        map.set(normalizeCourseCode(sub.code), {
          semesterId: sem.id,
          subjectId: sub.id,
          code: sub.code,
          name: cleanUiTitle(bi(sub.name, sub.nameEn))
        });
      }
    }
    return map;
  }, [bi, data.semesters]);

  const dependencyChain = useMemo(() => {
    const currentKey = normalizeCourseCode(subject.code);
    const prereqCodes: string[] = [];

    for (const [source, targets] of Object.entries(FPTU_COURSE_NEXT)) {
      if (targets.some((tgt) => normalizeCourseCode(tgt) === currentKey)) {
        prereqCodes.push(source);
      }
    }

    const nextKeyMatch = Object.keys(FPTU_COURSE_NEXT).find(
      (k) => normalizeCourseCode(k) === currentKey
    );
    const nextCodes = nextKeyMatch ? FPTU_COURSE_NEXT[nextKeyMatch] : [];

    return {
      prerequisites: prereqCodes.map((code) => ({
        code,
        found: subjectLookupByCode.get(normalizeCourseCode(code))
      })),
      nextCourses: nextCodes.map((code) => ({
        code,
        found: subjectLookupByCode.get(normalizeCourseCode(code))
      }))
    };
  }, [subject.code, subjectLookupByCode]);

  const summary = useMemo(() => {
    let totalLessons = 0;
    let completedLessons = 0;
    let totalMinutes = 0;
    const vaultMap = new Map<string, VaultEntry>();

    let firstLessonTarget: { chapterId: string; lessonId: string } | null = null;
    let nextUncompletedTarget: { chapterId: string; lessonId: string } | null = null;

    for (const ch of subject.chapters) {
      for (const les of ch.lessons) {
        totalLessons += 1;
        totalMinutes += les.estimatedMinutes || 0;
        const isDone = Boolean(progress.completedLessons[les.id]);
        if (isDone) {
          completedLessons += 1;
        } else if (!nextUncompletedTarget) {
          nextUncompletedTarget = { chapterId: ch.id, lessonId: les.id };
        }
        if (!firstLessonTarget) {
          firstLessonTarget = { chapterId: ch.id, lessonId: les.id };
        }

        for (const blk of les.blocks) {
          if (blk.type === 'resources') {
            for (const file of blk.files) {
              if (!vaultMap.has(file.relativePath)) {
                vaultMap.set(file.relativePath, {
                  file,
                  chapterId: ch.id,
                  lessonId: les.id,
                  lessonTitle: cleanUiTitle(bi(les.title, les.titleEn))
                });
              }
            }
          }
        }
      }
    }

    const completionPct =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return {
      totalLessons,
      completedLessons,
      completionPct,
      totalMinutes,
      vaultEntries: Array.from(vaultMap.values()),
      firstLessonTarget,
      nextUncompletedTarget
    };
  }, [bi, progress.completedLessons, subject.chapters]);

  const primaryActionTarget = summary.nextUncompletedTarget ?? summary.firstLessonTarget;
  const hasStarted = summary.completedLessons > 0 && Boolean(summary.nextUncompletedTarget);
  const semesterName = cleanUiTitle(bi(semester.name, semester.nameEn));
  const subjectName = cleanUiTitle(bi(subject.name, subject.nameEn));
  const subjectDesc = cleanPlainSummary(bi(subject.description, subject.descriptionEn));

  return (
    <div className="sf-page sf-page--narrow animate-workspace-enter">
      {/* Top Navigation Row */}
      <div className="sr-topbar">
        <button
          type="button"
          className="sf-ghost-back"
          onClick={onBackToSemester}
        >
          <ArrowLeft size={14} strokeWidth={1.75} />
          <span>{semesterName}</span>
        </button>

        <button
          type="button"
          className="sf-btn-line sf-btn-sm"
          onClick={() =>
            onOpenAdminSubject({ semesterId: semester.id, subjectId: subject.id })
          }
        >
          <SlidersHorizontal size={13} strokeWidth={1.75} />
          <span>{t('Chỉnh sửa trong Studio', 'Edit in Studio')}</span>
        </button>
      </div>

      {/* Editorial Course Masthead */}
      <header className="sr-masthead">
        <div className="sr-meta-row tabular-nums">
          <span className="sf-code-pill">{subject.code}</span>
          <span>
            {t(
              `${subject.credits} tín chỉ · ${subject.chapters.length} chương · ${summary.totalMinutes} phút · ${summary.vaultEntries.length} tệp gốc`,
              `${subject.credits} credits · ${subject.chapters.length} ch · ${summary.totalMinutes} min · ${summary.vaultEntries.length} source files`
            )}
          </span>
        </div>

        <h1 className="sr-title">{subjectName}</h1>

        {subjectDesc ? <p className="sr-desc">{subjectDesc}</p> : null}

        {/* Course Dependency Trail */}
        {(dependencyChain.prerequisites.length > 0 ||
          dependencyChain.nextCourses.length > 0) && (
          <div className="sr-track">
            <span>{t('Mạch môn:', 'Track:')}</span>

            {dependencyChain.prerequisites.map((item, idx) => (
              <React.Fragment key={`pre-${item.code}`}>
                {idx > 0 ? <span>·</span> : null}
                {item.found ? (
                  <button
                    type="button"
                    className="sr-track-link"
                    onClick={() =>
                      onSelectRelatedSubject({
                        semesterId: item.found!.semesterId,
                        subjectId: item.found!.subjectId
                      })
                    }
                    title={item.found.name}
                  >
                    {item.found.code}
                  </button>
                ) : (
                  <span className="sr-track-code">{item.code}</span>
                )}
              </React.Fragment>
            ))}

            {dependencyChain.prerequisites.length > 0 ? (
              <ArrowRight size={13} strokeWidth={1.75} className="sr-track-arrow" />
            ) : null}

            <strong className="sr-track-current">{subject.code}</strong>

            {dependencyChain.nextCourses.length > 0 ? (
              <ArrowRight size={13} strokeWidth={1.75} className="sr-track-arrow" />
            ) : null}

            {dependencyChain.nextCourses.map((item, idx) => (
              <React.Fragment key={`next-${item.code}`}>
                {idx > 0 ? <span>·</span> : null}
                {item.found ? (
                  <button
                    type="button"
                    className="sr-track-link"
                    onClick={() =>
                      onSelectRelatedSubject({
                        semesterId: item.found!.semesterId,
                        subjectId: item.found!.subjectId
                      })
                    }
                    title={item.found.name}
                  >
                    {item.found.code}
                  </button>
                ) : (
                  <span className="sr-track-code">{item.code}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Primary CTA + Progress */}
        <div className="sr-cta-row">
          {primaryActionTarget ? (
            <button
              type="button"
              className="sf-btn-primary"
              onClick={() =>
                onOpenLesson({
                  semesterId: semester.id,
                  subjectId: subject.id,
                  chapterId: primaryActionTarget.chapterId,
                  lessonId: primaryActionTarget.lessonId
                })
              }
            >
              <span>
                {hasStarted
                  ? t('Tiếp tục bài kế tiếp', 'Continue Next Lesson')
                  : t('Bắt đầu học', 'Start Learning')}
              </span>
              <ArrowRight size={14} strokeWidth={1.75} />
            </button>
          ) : (
            <button
              type="button"
              className="sf-btn-primary"
              onClick={() =>
                onOpenAdminSubject({ semesterId: semester.id, subjectId: subject.id })
              }
            >
              <SlidersHorizontal size={14} strokeWidth={1.75} />
              <span>{t('Thêm chương & bài học', 'Add Chapters & Lessons')}</span>
            </button>
          )}

          <div className="sr-progress-wrap">
            <div
              className="sf-progress-track sr-progress-bar"
              role="progressbar"
              aria-valuenow={summary.completionPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="sf-progress-fill"
                data-complete={
                  summary.completionPct === 100 && summary.totalLessons > 0 ? 'true' : 'false'
                }
                style={{ width: `${summary.completionPct}%` }}
              />
            </div>
            <span className="sr-progress-text tabular-nums">
              {t(
                `${summary.completedLessons}/${summary.totalLessons} bài (${summary.completionPct}%)`,
                `${summary.completedLessons}/${summary.totalLessons} done (${summary.completionPct}%)`
              )}
            </span>
          </div>
        </div>
      </header>

      {/* Elevated Chapter & Lesson Syllabus Sheets */}
      {subject.chapters.length === 0 ? (
        <section className="sr-chapter-sheet">
          <p className="sr-chapter-empty">
            {t(
              'Chưa có chương nào. Mở Studio để thêm chương và bài học đầu tiên.',
              'No chapters yet. Open Content Studio to add chapters and lessons.'
            )}
          </p>
        </section>
      ) : (
        <section
          className="sr-chapters"
          aria-label={t('Danh sách chương và bài học', 'Chapters and lessons')}
        >
          {subject.chapters.map((chapter) => {
            const chNum = String(chapter.number).padStart(2, '0');
            const chTitle = stripLeadingChapterPrefix(
              cleanUiTitle(bi(chapter.title, chapter.titleEn))
            );
            const chDesc = cleanPlainSummary(
              bi(chapter.description, chapter.descriptionEn)
            );
            const chTotal = chapter.lessons.length;
            const chDone = chapter.lessons.filter(
              (l) => progress.completedLessons[l.id]
            ).length;

            return (
              <article key={chapter.id} className="sr-chapter-sheet">
                <div className="sr-chapter-head">
                  <div className="sr-chapter-copy">
                    <span className="sr-chapter-badge">
                      {t(`Chương ${chNum}`, `Chapter ${chNum}`)}
                    </span>
                    <h2 className="sr-chapter-title">{chTitle}</h2>
                    {chDesc ? <p className="sr-chapter-desc">{chDesc}</p> : null}
                  </div>

                  <span
                    className="sr-chapter-count tabular-nums"
                    data-complete={chTotal > 0 && chDone === chTotal ? 'true' : 'false'}
                  >
                    {t(`${chDone}/${chTotal} bài`, `${chDone}/${chTotal} lessons`)}
                  </span>
                </div>

                {chapter.lessons.length === 0 ? (
                  <p className="sr-chapter-empty">
                    {t('Chưa có bài học trong chương này.', 'No lessons in this chapter yet.')}
                  </p>
                ) : (
                  <div className="sr-lesson-list">
                    {chapter.lessons.map((lesson) => {
                      const isDone = Boolean(progress.completedLessons[lesson.id]);
                      const breakdown = getLessonBreakdown(lesson);
                      const lessonCode = bi(lesson.code, lesson.codeEn);
                      const lessonTitle = cleanUiTitle(bi(lesson.title, lesson.titleEn));
                      const lessonSummary = cleanPlainSummary(
                        bi(lesson.summary, lesson.summaryEn)
                      );

                      const metaParts: string[] = [
                        t(`${lesson.estimatedMinutes} phút`, `${lesson.estimatedMinutes} min`)
                      ];
                      if (breakdown.codeCount > 0) metaParts.push('Code');
                      if (breakdown.videoCount > 0) metaParts.push('Video');
                      if (breakdown.quizCount > 0) metaParts.push('Quiz');
                      if (breakdown.docCount > 0) {
                        metaParts.push(
                          breakdown.docExts.length > 0
                            ? breakdown.docExts.slice(0, 2).join('/')
                            : t('Tài liệu', 'Docs')
                        );
                      }

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          className="sr-lesson-row"
                          onClick={() =>
                            onOpenLesson({
                              semesterId: semester.id,
                              subjectId: subject.id,
                              chapterId: chapter.id,
                              lessonId: lesson.id
                            })
                          }
                        >
                          <span
                            className="sr-lesson-code"
                            data-done={isDone ? 'true' : 'false'}
                          >
                            {isDone ? <Check size={13} strokeWidth={2.2} /> : null}
                            <span>{lessonCode}</span>
                          </span>

                          <div className="sr-lesson-body">
                            <div className="sr-lesson-title">{lessonTitle}</div>
                            {lessonSummary ? (
                              <div className="sr-lesson-summary">{lessonSummary}</div>
                            ) : null}
                          </div>

                          <span className="sr-lesson-meta tabular-nums">
                            {metaParts.join(' · ')}
                          </span>

                          <span className="sr-lesson-action">
                            <span className="sr-lesson-action-label">
                              {isDone ? t('Ôn lại', 'Review') : t('Học', 'Study')}
                            </span>
                            <ArrowRight size={13.5} strokeWidth={1.75} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Attached Study Vault Source Files Sheet */}
      {summary.vaultEntries.length > 0 ? (
        <section
          className="sr-vault-sheet"
          aria-label={t('Kho tài liệu gốc đính kèm', 'Attached Study Vault Files')}
        >
          <div className="sr-vault-head">
            <h2 className="sr-vault-title">
              {t('Tài liệu gốc Documents\\Study', 'Documents\\Study Source Files')}
            </h2>
            <span className="sr-progress-text tabular-nums">
              {summary.vaultEntries.length} {t('tệp', 'files')}
            </span>
          </div>

          <div className="sr-lesson-list">
            {summary.vaultEntries.map(({ file, chapterId, lessonId, lessonTitle }) => (
              <button
                key={file.relativePath}
                type="button"
                className="sr-vault-row"
                onClick={() =>
                  onOpenLesson({
                    semesterId: semester.id,
                    subjectId: subject.id,
                    chapterId,
                    lessonId
                  })
                }
              >
                <span className="sr-vault-ext">{file.ext.toUpperCase()}</span>

                <div className="sr-vault-info">
                  <div className="sr-vault-label">
                    {cleanUiTitle(bi(file.label, file.labelEn))}
                  </div>
                  <div className="sr-vault-sub">
                    {file.relativePath} · {lessonTitle}
                  </div>
                </div>

                <span className="sr-vault-size tabular-nums">{file.sizeLabel || ''}</span>

                <ArrowRight size={13.5} strokeWidth={1.75} className="sr-track-arrow" />
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
};
