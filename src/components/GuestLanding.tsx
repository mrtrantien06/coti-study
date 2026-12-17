import React, { useMemo, useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import type { CurriculumData, Subject } from '../types/curriculum';
import type { AuthModalMode } from './AuthModal';
import { ClipPathTabs } from './ClipPathTabs';
import { useStudyLanguage } from '../i18n/LanguageContext';
import { cleanPlainSummary, cleanUiTitle } from '../i18n/bilingual';
import './surfaces.css';

export interface GuestLandingProps {
  data: CurriculumData;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenAuth: (mode: AuthModalMode) => void;
  onEnterStudyPicker: () => void;
  onEnterSemester: (semesterId: string) => void;
  onEnterSubject: (semesterId: string, subjectId: string) => void;
}

function countSubjectLedgerMeta(subject: Subject) {
  const chapters = subject.chapters.length;
  let lessons = 0;
  const files = new Set<string>();

  for (const ch of subject.chapters) {
    lessons += ch.lessons.length;
    for (const les of ch.lessons) {
      for (const blk of les.blocks) {
        if (blk.type === 'resources') {
          for (const f of blk.files) {
            files.add(f.relativePath);
          }
        }
      }
    }
  }

  return { chapters, lessons, files: files.size };
}

const GoogleGMark: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

export const GuestLanding: React.FC<GuestLandingProps> = ({
  data,
  theme,
  onToggleTheme,
  onOpenAuth,
  onEnterStudyPicker,
  onEnterSemester,
  onEnterSubject
}) => {
  const { lang, setLang, t, bi } = useStudyLanguage();
  const [previewSemId, setPreviewSemId] = useState<string>(
    data.activeSemesterId || data.semesters[1]?.id || data.semesters[0]?.id || 'sem-2'
  );

  const previewSemester = useMemo(
    () => data.semesters.find((s) => s.id === previewSemId) ?? data.semesters[0],
    [data.semesters, previewSemId]
  );

  const tabItems = useMemo(
    () =>
      data.semesters.map((sem) => ({
        id: sem.id,
        label: cleanUiTitle(bi(sem.name, sem.nameEn)),
        badge: `${sem.subjects.length}`
      })),
    [bi, data.semesters]
  );

  const previewSemName = previewSemester
    ? cleanUiTitle(bi(previewSemester.name, previewSemester.nameEn))
    : '';
  const previewTermSummary = previewSemester
    ? cleanPlainSummary(bi(previewSemester.termLabel, previewSemester.termLabelEn))
    : '';

  return (
    <div className="gl-shell">
      {/* Frosted Warm Glass Header */}
      <header className="gl-header">
        <div className="gl-header-inner">
          <div className="gl-brand">
            <span className="brand-mark">FPT</span>
            <span className="gl-brand-name">Study Hub</span>
          </div>

          <div className="gl-header-actions">
            <div
              className="lang-switch"
              role="group"
              aria-label={t('Chọn ngôn ngữ học tập', 'Choose study language')}
            >
              <div className="lang-switch-inner">
                <div className="lang-switch-track">
                  <button
                    type="button"
                    className="lang-switch-btn"
                    aria-pressed={lang === 'vi'}
                    onClick={() => setLang('vi')}
                  >
                    VI
                  </button>
                  <button
                    type="button"
                    className="lang-switch-btn"
                    aria-pressed={lang === 'en'}
                    onClick={() => setLang('en')}
                  >
                    EN
                  </button>
                </div>

                <div
                  className={`lang-switch-overlay ${
                    lang === 'en' ? 'lang-switch-overlay--en' : 'lang-switch-overlay--vi'
                  }`}
                  aria-hidden="true"
                >
                  <div className="lang-switch-track lang-switch-track--active">
                    <span className="lang-switch-btn">VI</span>
                    <span className="lang-switch-btn">EN</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="sf-icon-btn"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light'
                  ? t('Bật giao diện tối', 'Switch to dark theme')
                  : t('Bật giao diện sáng', 'Switch to light theme')
              }
            >
              {theme === 'light' ? (
                <Moon size={15} strokeWidth={1.75} />
              ) : (
                <Sun size={15} strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              className="sf-btn-line sf-btn-sm gl-hide-xs"
              onClick={() => onOpenAuth('login')}
            >
              {t('Đăng nhập', 'Sign in')}
            </button>

            <button
              type="button"
              className="sf-btn-primary sf-btn-sm"
              onClick={onEnterStudyPicker}
            >
              {t('Vào học ngay', 'Start Studying')}
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero + Elevated Course Syllabus Sheet */}
      <main className="gl-main animate-workspace-enter">
        <section className="gl-hero">
          <div className="sf-eyebrow">
            <span className="sf-eyebrow-dot" aria-hidden="true" />
            <span>FPT UNIVERSITY · SOFTWARE ENGINEERING</span>
          </div>

          <h1 className="gl-title">
            {t(
              'Giáo trình & Tài liệu thực hành Kỹ thuật Phần mềm FPT.',
              'FPT Software Engineering Curriculum & Lab Ledger.'
            )}
          </h1>

          <p className="gl-lead">
            {t(
              'Hệ thống bài giảng, PDF/Slide từ Documents\\Study và bài tập Lab/PE từ Kỳ 1 đến Kỳ 3 — mở code một chạm sang VS Code hoặc IntelliJ.',
              'Structured lectures, Documents\\Study PDFs & slides, and Lab/PE drills from Term 1 to Term 3 — 1-click launch to VS Code or IntelliJ.'
            )}
          </p>

          <div className="gl-cta-row">
            <button
              type="button"
              className="sf-btn-primary sf-btn-lg"
              onClick={onEnterStudyPicker}
            >
              <span>{t('Chọn kỳ vào học', 'Choose Semester & Study')}</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              className="gl-google-btn"
              onClick={() => onOpenAuth('google')}
            >
              <GoogleGMark />
              <span>{t('Tiếp tục với Google', 'Continue with Google')}</span>
            </button>
          </div>
        </section>

        {/* Elevated Course Syllabus Sheet */}
        <section
          className="gl-syllabus-sheet"
          aria-label={t('Danh mục môn học theo kỳ', 'Course Syllabus Sheet')}
        >
          <div className="gl-sheet-head">
            <div className="gl-sheet-head-left">
              {tabItems.length > 0 && previewSemester ? (
                <ClipPathTabs
                  items={tabItems}
                  activeId={previewSemester.id}
                  onSelect={setPreviewSemId}
                  ariaLabel={t('Chọn học kỳ xem trước', 'Preview semester')}
                />
              ) : null}

              {previewTermSummary ? (
                <span className="gl-sheet-term">{previewTermSummary}</span>
              ) : null}
            </div>

            {previewSemester ? (
              <button
                type="button"
                className="sf-link-btn"
                onClick={() => onEnterSemester(previewSemester.id)}
              >
                <span>
                  {t(
                    `Mở toàn bộ ${previewSemName}`,
                    `Open full ${previewSemName}`
                  )}
                </span>
                <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            ) : null}
          </div>

          {previewSemester ? (
            <div className="gl-course-list">
              {previewSemester.subjects.map((sub) => {
                const meta = countSubjectLedgerMeta(sub);
                const title = cleanUiTitle(bi(sub.name, sub.nameEn));
                const desc = cleanPlainSummary(bi(sub.description, sub.descriptionEn));

                return (
                  <button
                    key={sub.id}
                    type="button"
                    className="gl-course-row"
                    onClick={() => onEnterSubject(previewSemester.id, sub.id)}
                  >
                    <span className="gl-course-code">{sub.code}</span>

                    <span className="gl-course-body">
                      <span className="gl-course-title">{title}</span>
                      {desc ? <span className="gl-course-desc">{desc}</span> : null}
                    </span>

                    <span className="gl-course-stats tabular-nums">
                      {t(
                        `${meta.chapters} chương · ${meta.lessons} bài · ${meta.files} tệp`,
                        `${meta.chapters} ch · ${meta.lessons} lessons · ${meta.files} files`
                      )}
                    </span>

                    <span className="gl-course-open">
                      <span className="gl-course-open-label">{t('Mở lộ trình', 'Open')}</span>
                      <ArrowRight size={14} strokeWidth={1.75} />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <footer className="gl-sheet-foot">
            <span>
              {t(
                'Đồng bộ trực tiếp với Documents\\Study · Mở code một chạm sang VS Code / IntelliJ',
                'Synced directly with Documents\\Study · 1-click code launch to VS Code / IntelliJ'
              )}
            </span>
          </footer>
        </section>
      </main>
    </div>
  );
};
