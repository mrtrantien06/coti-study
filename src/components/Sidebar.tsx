import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Compass, Route, SlidersHorizontal } from 'lucide-react';
import type { Semester, SemesterStatus, StudentProgress, StudyLanguage } from '../types/curriculum';
import { useStudyLanguage } from '../i18n/LanguageContext';
import { cleanUiTitle } from '../i18n/bilingual';

export interface SidebarProps {
  semester: Semester | undefined;
  activeLessonId?: string;
  activeSubjectId?: string;
  viewMode: 'semesters' | 'hub' | 'reader' | 'admin' | 'roadmap';
  progress: StudentProgress;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenHub: () => void;
  onOpenSemesterPicker: () => void;
  onOpenAdminStudio: () => void;
  onOpenSubjectRoadmap?: (target: {
    semesterId: string;
    subjectId: string;
  }) => void;
  onSelectLesson: (target: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  }) => void;
}

export function getStatusLabel(status: SemesterStatus, lang: StudyLanguage = 'vi'): string {
  switch (status) {
    case 'completed':
      return lang === 'en' ? 'Completed' : 'Đã hoàn thành';
    case 'break':
      return lang === 'en' ? 'Transition Break' : 'Nghỉ chuyển kỳ';
    case 'upcoming':
      return lang === 'en' ? 'Upcoming' : 'Sắp bước vào';
    case 'planned':
      return lang === 'en' ? 'Planned' : 'Kế hoạch';
  }
}

function buildAccordionDefaults(
  semester: Semester | undefined,
  activeSubjectId?: string
): Record<string, boolean> {
  if (!semester || semester.subjects.length === 0) return {};
  const targetExpandedId =
    activeSubjectId && semester.subjects.some((s) => s.id === activeSubjectId)
      ? activeSubjectId
      : semester.subjects[0].id;

  const map: Record<string, boolean> = {};
  for (const subject of semester.subjects) {
    map[subject.id] = subject.id !== targetExpandedId;
  }
  return map;
}

function stripLeadingChapterPrefix(title: string): string {
  const stripped = title.replace(/^(?:chương|ch\.?|chapter)\s*\d+\s*[:.\-–—·]\s*/iu, '').trim();
  return stripped || title;
}

export const Sidebar: React.FC<SidebarProps> = ({
  semester,
  activeLessonId,
  activeSubjectId,
  viewMode,
  progress,
  isOpenMobile,
  onCloseMobile,
  onOpenHub,
  onOpenSemesterPicker,
  onOpenAdminStudio,
  onOpenSubjectRoadmap,
  onSelectLesson
}) => {
  const { t, bi } = useStudyLanguage();
  const contextKey = `${semester?.id ?? ''}:${semester?.subjects.length ?? 0}:${activeSubjectId ?? ''}`;
  const prevContextKeyRef = useRef<string>(contextKey);

  const [collapsedSubjects, setCollapsedSubjects] = useState<Record<string, boolean>>(() =>
    buildAccordionDefaults(semester, activeSubjectId)
  );

  useEffect(() => {
    if (prevContextKeyRef.current !== contextKey) {
      prevContextKeyRef.current = contextKey;
      setCollapsedSubjects(buildAccordionDefaults(semester, activeSubjectId));
    }
  }, [activeSubjectId, contextKey, semester]);

  const toggleSubjectCollapse = (subjectId: string) => {
    setCollapsedSubjects((prev) => ({
      ...prev,
      [subjectId]: !prev[subjectId]
    }));
  };

  const semesterTitle = semester
    ? cleanUiTitle(bi(semester.name, semester.nameEn))
    : t('Danh mục học kỳ', 'Semester Directory');

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpenMobile ? 'sidebar-backdrop--open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={`sidebar ${isOpenMobile ? 'sidebar--open' : ''}`}
        aria-label={t('Cây thư mục môn học trong kỳ', 'Semester course outline')}
      >
        <div className="sidebar-header">
          <div className="sidebar-sem-row">
            <span className="sidebar-sem-title" title={semesterTitle}>
              {semesterTitle}
            </span>
            <button
              type="button"
              className="sidebar-switch-link"
              onClick={() => {
                onOpenSemesterPicker();
                onCloseMobile();
              }}
              title={t('Quay lại trang chọn học kỳ', 'Switch semester')}
            >
              {t('Đổi kỳ', 'Switch')}
            </button>
          </div>

          <button
            type="button"
            className={`sidebar-hub-btn ${viewMode === 'hub' ? 'sidebar-hub-btn--active' : ''}`}
            onClick={() => {
              onOpenHub();
              onCloseMobile();
            }}
          >
            <Compass size={14} strokeWidth={1.75} />
            <span>{t('Tổng quan kỳ', 'Overview')}</span>
          </button>
        </div>

        <div className="sidebar-tree">
          {!semester || semester.subjects.length === 0 ? (
            <div className="sidebar-empty">
              <p>
                {t('Học kỳ này chưa có môn học nào.', 'No courses in this semester yet.')}
              </p>
              <button
                type="button"
                className="sidebar-hub-btn"
                onClick={() => {
                  onOpenAdminStudio();
                  onCloseMobile();
                }}
              >
                <SlidersHorizontal size={14} strokeWidth={1.75} />
                <span>{t('Thêm môn học mới', 'Add New Course')}</span>
              </button>
            </div>
          ) : (
            semester.subjects.map((subject) => {
              const isCollapsed = Boolean(collapsedSubjects[subject.id]);
              const isSubjectActive =
                subject.id === activeSubjectId &&
                (viewMode === 'reader' || viewMode === 'roadmap');
              const allLessons = subject.chapters.flatMap((ch) => ch.lessons);
              const doneCount = allLessons.filter((l) => progress.completedLessons[l.id]).length;
              const subjectTitle = cleanUiTitle(bi(subject.name, subject.nameEn));

              return (
                <div
                  key={subject.id}
                  className={`tree-subject ${isSubjectActive ? 'tree-subject--active' : ''}`}
                >
                  <div className="tree-subject-head">
                    <button
                      type="button"
                      className="tree-subject-btn"
                      onClick={() => toggleSubjectCollapse(subject.id)}
                      aria-expanded={!isCollapsed}
                    >
                      <span className="tree-subject-chevron" aria-hidden="true">
                        {isCollapsed ? (
                          <ChevronRight size={13.5} strokeWidth={1.75} />
                        ) : (
                          <ChevronDown size={13.5} strokeWidth={1.75} />
                        )}
                      </span>
                      <span className="tree-subject-meta">
                        <span className="tree-subject-code-row">
                          <span className="subject-code-chip">{subject.code}</span>
                          {subject.isSample ? (
                            <span className="sample-tag">{t('Mẫu', 'Sample')}</span>
                          ) : null}
                          <span className="tree-subject-count tabular-nums">
                            {doneCount}/{allLessons.length}
                          </span>
                        </span>
                        <span className="tree-subject-name" title={subjectTitle}>
                          {subjectTitle}
                        </span>
                      </span>
                    </button>

                    {onOpenSubjectRoadmap ? (
                      <button
                        type="button"
                        className={`tree-roadmap-btn ${
                          viewMode === 'roadmap' && subject.id === activeSubjectId
                            ? 'tree-roadmap-btn--active'
                            : ''
                        }`}
                        onClick={() => {
                          onOpenSubjectRoadmap({
                            semesterId: semester.id,
                            subjectId: subject.id
                          });
                          onCloseMobile();
                        }}
                        title={t('Xem lộ trình môn', 'View Course Roadmap')}
                      >
                        <Route size={12} strokeWidth={1.75} />
                        <span>{t('Lộ trình', 'Roadmap')}</span>
                      </button>
                    ) : null}
                  </div>

                  {!isCollapsed && subject.chapters.length > 0 ? (
                    <div className="tree-chapters">
                      {subject.chapters.map((chapter) => {
                        const chapterTitle = stripLeadingChapterPrefix(
                          cleanUiTitle(bi(chapter.title, chapter.titleEn))
                        );
                        return (
                          <div key={chapter.id} className="tree-chapter-group">
                            <div className="tree-chapter-title" title={chapterTitle}>
                              {t('Chương', 'Ch.')} {chapter.number} · {chapterTitle}
                            </div>
                            <div className="tree-lessons">
                              {chapter.lessons.map((lesson) => {
                                const isLessonActive =
                                  viewMode === 'reader' && lesson.id === activeLessonId;
                                const isDone = Boolean(progress.completedLessons[lesson.id]);
                                const lessonTitle = cleanUiTitle(bi(lesson.title, lesson.titleEn));

                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    className={`tree-lesson-btn ${
                                      isLessonActive ? 'tree-lesson-btn--active' : ''
                                    }`}
                                    onClick={() => {
                                      onSelectLesson({
                                        semesterId: semester.id,
                                        subjectId: subject.id,
                                        chapterId: chapter.id,
                                        lessonId: lesson.id
                                      });
                                      onCloseMobile();
                                    }}
                                  >
                                    <span className="tree-lesson-label" title={lessonTitle}>
                                      {lessonTitle}
                                    </span>
                                    {isDone ? (
                                      <Check
                                        size={12}
                                        strokeWidth={2.25}
                                        className="tree-lesson-check"
                                        aria-label={t('Đã hoàn thành', 'Completed')}
                                      />
                                    ) : null}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
};
