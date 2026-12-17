import React, { useMemo } from 'react';
import {
  ArrowRight,
  Check,
  LayoutGrid,
  Plus,
  SlidersHorizontal
} from 'lucide-react';
import type { CurriculumData, Lesson, Semester, StudentProgress, Subject } from '../types/curriculum';
import { ClipPathTabs } from './ClipPathTabs';
import { useStudyLanguage } from '../i18n/LanguageContext';
import { cleanPlainSummary, cleanUiTitle } from '../i18n/bilingual';
import './surfaces.css';

export interface SemesterHubProps {
  data: CurriculumData;
  activeSemester: Semester | undefined;
  progress: StudentProgress;
  onSelectSemester: (semesterId: string) => void;
  onOpenLesson: (target: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  }) => void;
  onOpenAdminStudio: (target?: {
    semesterId: string;
    subjectId?: string;
  }) => void;
  onOpenSemesterPicker?: () => void;
  onOpenSubjectRoadmap?: (target: {
    semesterId: string;
    subjectId: string;
  }) => void;
}

function getLessonTags(lesson: Lesson, lang: 'vi' | 'en'): string {
  const parts: string[] = [];
  if (lesson.estimatedMinutes) {
    parts.push(`${lesson.estimatedMinutes}m`);
  }
  let hasCode = false;
  let hasVideo = false;
  let hasQuiz = false;
  const exts = new Set<string>();

  for (const blk of lesson.blocks) {
    if (blk.type === 'code_sandbox') hasCode = true;
    if (blk.type === 'video') hasVideo = true;
    if (blk.type === 'quiz') hasQuiz = true;
    if (blk.type === 'resources') {
      for (const f of blk.files) {
        if (f.ext) exts.add(f.ext.toUpperCase());
      }
    }
  }

  if (hasCode) parts.push('Code');
  if (hasVideo) parts.push('Video');
  if (hasQuiz) parts.push('Quiz');
  if (exts.size > 0) {
    parts.push(Array.from(exts).slice(0, 2).join('/'));
  } else if (parts.length === 0) {
    parts.push(lang === 'vi' ? 'Bài đọc' : 'Reading');
  }

  return parts.join(' · ');
}

function countSemesterSummary(semester: Semester | undefined) {
  if (!semester) return { subjects: 0, chapters: 0, lessons: 0, files: 0 };
  let chapters = 0;
  let lessons = 0;
  const files = new Set<string>();

  for (const sub of semester.subjects) {
    chapters += sub.chapters.length;
    for (const ch of sub.chapters) {
      lessons += ch.lessons.length;
      for (const les of ch.lessons) {
        for (const blk of les.blocks) {
          if (blk.type === 'resources') {
            for (const f of blk.files) files.add(f.relativePath);
          }
        }
      }
    }
  }

  return {
    subjects: semester.subjects.length,
    chapters,
    lessons,
    files: files.size
  };
}

export const SemesterHub: React.FC<SemesterHubProps> = ({
  data,
  activeSemester,
  progress,
  onSelectSemester,
  onOpenLesson,
  onOpenAdminStudio,
  onOpenSemesterPicker,
  onOpenSubjectRoadmap
}) => {
  const { lang, t, bi } = useStudyLanguage();

  const continueTarget = useMemo(() => {
    if (progress.lastVisited) {
      const sem = data.semesters.find((s) => s.id === progress.lastVisited?.semesterId);
      const sub = sem?.subjects.find((s) => s.id === progress.lastVisited?.subjectId);
      const ch = sub?.chapters.find((c) => c.id === progress.lastVisited?.chapterId);
      const les = ch?.lessons.find((l) => l.id === progress.lastVisited?.lessonId);
      if (sem && sub && ch && les) {
        return {
          semesterId: sem.id,
          subjectId: sub.id,
          chapterId: ch.id,
          lessonId: les.id,
          label: t(`Tiếp tục ${sub.code}`, `Continue ${sub.code}`)
        };
      }
    }

    if (activeSemester) {
      for (const sub of activeSemester.subjects) {
        if (sub.chapters[0]?.lessons[0]) {
          return {
            semesterId: activeSemester.id,
            subjectId: sub.id,
            chapterId: sub.chapters[0].id,
            lessonId: sub.chapters[0].lessons[0].id,
            label: t(`Bắt đầu ${sub.code}`, `Start ${sub.code}`)
          };
        }
      }
    }

    return null;
  }, [activeSemester, data.semesters, progress.lastVisited, t]);

  const tabItems = useMemo(
    () =>
      data.semesters.map((sem) => ({
        id: sem.id,
        label: cleanUiTitle(bi(sem.name, sem.nameEn)),
        badge: `${sem.subjects.length}`
      })),
    [bi, data.semesters]
  );

  const semSummary = useMemo(() => countSemesterSummary(activeSemester), [activeSemester]);
  const activeSemesterName = activeSemester
    ? cleanUiTitle(bi(activeSemester.name, activeSemester.nameEn))
    : '';
  const activeTermSummary = activeSemester
    ? cleanPlainSummary(bi(activeSemester.termLabel, activeSemester.termLabelEn))
    : '';

  return (
    <div className="sf-page animate-workspace-enter">
      {/* Clean Editorial Page Header */}
      <header className="sf-masthead">
        <div className="sf-masthead-top">
          <div className="sf-masthead-copy">
            <div className="sf-eyebrow">
              <span className="sf-eyebrow-dot" aria-hidden="true" />
              <span>{t('KHÔNG GIAN HỌC KỲ', 'SEMESTER WORKSPACE')}</span>
            </div>

            <h1 className="sf-page-title">
              {activeSemesterName || t('Tổng quan học kỳ', 'Semester Overview')}
            </h1>

            {activeSemester ? (
              <p className="sf-page-sub tabular-nums">
                {t(
                  `${semSummary.subjects} môn học · ${semSummary.chapters} chương · ${semSummary.lessons} bài · ${semSummary.files} tệp gốc`,
                  `${semSummary.subjects} courses · ${semSummary.chapters} chapters · ${semSummary.lessons} lessons · ${semSummary.files} source files`
                )}
                {activeTermSummary ? ` — ${activeTermSummary}` : ''}
              </p>
            ) : null}
          </div>

          <div className="sf-masthead-actions">
            {continueTarget ? (
              <button
                type="button"
                className="sf-btn-primary"
                onClick={() =>
                  onOpenLesson({
                    semesterId: continueTarget.semesterId,
                    subjectId: continueTarget.subjectId,
                    chapterId: continueTarget.chapterId,
                    lessonId: continueTarget.lessonId
                  })
                }
              >
                <span>{continueTarget.label}</span>
                <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            ) : null}

            {onOpenSemesterPicker ? (
              <button
                type="button"
                className="sf-btn-line"
                onClick={onOpenSemesterPicker}
              >
                <LayoutGrid size={14} strokeWidth={1.75} />
                <span>{t('Tất cả kỳ', 'All Terms')}</span>
              </button>
            ) : null}

            <button
              type="button"
              className="sf-btn-line"
              onClick={() =>
                onOpenAdminStudio(
                  activeSemester ? { semesterId: activeSemester.id } : undefined
                )
              }
            >
              <SlidersHorizontal size={14} strokeWidth={1.75} />
              <span>{t('Studio', 'Studio')}</span>
            </button>
          </div>
        </div>

        {tabItems.length > 0 && activeSemester ? (
          <div>
            <ClipPathTabs
              items={tabItems}
              activeId={activeSemester.id}
              onSelect={onSelectSemester}
              ariaLabel={t(
                'Chuyển đổi giữa các học kỳ FPT',
                'Switch between FPT semesters'
              )}
            />
          </div>
        ) : null}
      </header>

      {/* Active Semester Elevated Course Directory */}
      {activeSemester ? (
        activeSemester.subjects.length === 0 ? (
          <div className="sh-empty-sheet">
            <h2 className="sh-empty-title">
              {t(
                `Chưa có môn học nào trong ${activeSemesterName}`,
                `No courses yet in ${activeSemesterName}`
              )}
            </h2>
            <p className="sf-page-sub">
              {t(
                'Mở Studio để thêm môn học mới, tạo chương bài và gắn tài liệu.',
                'Open Content Studio to add courses, structure chapters, and attach materials.'
              )}
            </p>
            <button
              type="button"
              className="sf-btn-primary"
              onClick={() => onOpenAdminStudio({ semesterId: activeSemester.id })}
            >
              <Plus size={15} strokeWidth={1.75} />
              <span>{t('Tạo môn học đầu tiên', 'Create First Course')}</span>
            </button>
          </div>
        ) : (
          <section
            className="sh-course-list"
            aria-label={t(
              `Danh mục môn học ${activeSemesterName}`,
              `Course directory for ${activeSemesterName}`
            )}
          >
            {activeSemester.subjects.map((subject: Subject) => {
              const allLessons = subject.chapters.flatMap((ch) =>
                ch.lessons.map((les) => ({
                  chapterId: ch.id,
                  chapterNumber: ch.number,
                  lesson: les
                }))
              );
              const doneCount = allLessons.filter(
                ({ lesson }) => progress.completedLessons[lesson.id]
              ).length;
              const totalCount = allLessons.length;
              const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
              const courseTitle = cleanUiTitle(bi(subject.name, subject.nameEn));
              const courseDesc = cleanPlainSummary(
                bi(subject.description, subject.descriptionEn)
              );
              const firstEntry = allLessons[0];

              return (
                <article key={subject.id} className="sh-course-sheet">
                  {/* Left Metadata Rail */}
                  <div className="sh-course-info">
                    <div>
                      <span className="sf-code-pill">{subject.code}</span>
                    </div>

                    <h2 className="sh-course-title">
                      {onOpenSubjectRoadmap ? (
                        <button
                          type="button"
                          className="sh-course-title-btn"
                          onClick={() =>
                            onOpenSubjectRoadmap({
                              semesterId: activeSemester.id,
                              subjectId: subject.id
                            })
                          }
                        >
                          {courseTitle}
                        </button>
                      ) : (
                        courseTitle
                      )}
                    </h2>

                    {courseDesc ? <p className="sh-course-desc">{courseDesc}</p> : null}

                    <div className="sh-course-credits tabular-nums">
                      {t(
                        `${subject.credits} tín chỉ · ${subject.chapters.length} chương`,
                        `${subject.credits} credits · ${subject.chapters.length} ch`
                      )}
                    </div>

                    <div className="sh-progress-block">
                      <div className="sf-progress-track">
                        <div
                          className="sf-progress-fill"
                          data-complete={pct === 100 && totalCount > 0 ? 'true' : 'false'}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="sh-progress-label tabular-nums">
                        {t(`${doneCount}/${totalCount} bài`, `${doneCount}/${totalCount} lessons`)}
                      </span>
                    </div>

                    <div className="sh-course-cta">
                      {onOpenSubjectRoadmap ? (
                        <button
                          type="button"
                          className="sf-link-btn"
                          onClick={() =>
                            onOpenSubjectRoadmap({
                              semesterId: activeSemester.id,
                              subjectId: subject.id
                            })
                          }
                        >
                          <span>{t('Xem lộ trình môn', 'View syllabus')}</span>
                          <ArrowRight size={13.5} strokeWidth={1.75} />
                        </button>
                      ) : firstEntry ? (
                        <button
                          type="button"
                          className="sf-link-btn"
                          onClick={() =>
                            onOpenLesson({
                              semesterId: activeSemester.id,
                              subjectId: subject.id,
                              chapterId: firstEntry.chapterId,
                              lessonId: firstEntry.lesson.id
                            })
                          }
                        >
                          <span>{t('Mở bài đầu', 'Open first lesson')}</span>
                          <ArrowRight size={13.5} strokeWidth={1.75} />
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {/* Right Lesson Ledger Pane */}
                  <div className="sh-lesson-pane">
                    {allLessons.length === 0 ? (
                      <div className="sh-no-lessons">
                        <span>{t('Chưa có bài học nào.', 'No lessons added yet.')}</span>
                        <button
                          type="button"
                          className="sf-btn-line sf-btn-sm"
                          onClick={() =>
                            onOpenAdminStudio({
                              semesterId: activeSemester.id,
                              subjectId: subject.id
                            })
                          }
                        >
                          <Plus size={13} strokeWidth={1.75} />
                          <span>{t('Soạn bài', 'Author')}</span>
                        </button>
                      </div>
                    ) : (
                      allLessons.map(({ chapterId, lesson }, idx) => {
                        const isDone = Boolean(progress.completedLessons[lesson.id]);
                        const rowNum = String(idx + 1).padStart(2, '0');
                        const lessonTitle = cleanUiTitle(bi(lesson.title, lesson.titleEn));
                        const tags = getLessonTags(lesson, lang);

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            className="sh-lesson-row"
                            onClick={() =>
                              onOpenLesson({
                                semesterId: activeSemester.id,
                                subjectId: subject.id,
                                chapterId,
                                lessonId: lesson.id
                              })
                            }
                          >
                            <span
                              className="sh-lesson-idx tabular-nums"
                              data-done={isDone ? 'true' : 'false'}
                            >
                              {isDone ? <Check size={14} strokeWidth={2.2} /> : rowNum}
                            </span>

                            <span className="sh-lesson-title">{lessonTitle}</span>

                            <span className="sh-lesson-tags tabular-nums">{tags}</span>

                            <ArrowRight
                              size={13.5}
                              strokeWidth={1.75}
                              className="sh-lesson-arrow"
                            />
                          </button>
                        );
                      })
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )
      ) : null}
    </div>
  );
};
