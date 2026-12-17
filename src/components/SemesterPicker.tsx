import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  FolderOpen,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal
} from 'lucide-react';
import type { CurriculumData, Semester, StudentProgress, Subject } from '../types/curriculum';
import { getStatusLabel } from './Sidebar';
import { useStudyLanguage } from '../i18n/LanguageContext';
import { cleanPlainSummary, cleanUiTitle } from '../i18n/bilingual';
import './surfaces.css';

export interface StudyVaultFile {
  relativePath: string;
  name: string;
  folder: string;
  ext: string;
  sizeBytes: number;
  sizeLabel: string;
}

export interface SemesterPickerProps {
  data: CurriculumData;
  activeSemesterId: string;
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
}

function getSemesterMetrics(semester: Semester, progress: StudentProgress) {
  let lessons = 0;
  let completed = 0;
  for (const sub of semester.subjects) {
    for (const ch of sub.chapters) {
      for (const les of ch.lessons) {
        lessons += 1;
        if (progress.completedLessons[les.id]) {
          completed += 1;
        }
      }
    }
  }
  return {
    subjects: semester.subjects.length,
    lessons,
    completed
  };
}

function groupVaultFilesBySemester(files: StudyVaultFile[]) {
  const groups: Record<'ky1' | 'ky2' | 'ky3' | 'other', StudyVaultFile[]> = {
    ky1: [],
    ky2: [],
    ky3: [],
    other: []
  };

  for (const file of files) {
    const p = file.relativePath;
    if (p.startsWith('Kỳ 1/')) {
      groups.ky1.push(file);
    } else if (p.startsWith('Kỳ 2/') || p.startsWith('JAVAKY2/') || p.startsWith('HTML.CSS,JS/')) {
      groups.ky2.push(file);
    } else if (p.startsWith('Kỳ 3/')) {
      groups.ky3.push(file);
    } else {
      groups.other.push(file);
    }
  }

  return groups;
}

export const SemesterPicker: React.FC<SemesterPickerProps> = ({
  data,
  activeSemesterId,
  progress,
  onSelectSemester,
  onOpenLesson,
  onOpenAdminStudio
}) => {
  const { lang, t, bi } = useStudyLanguage();

  const [vaultFiles, setVaultFiles] = useState<StudyVaultFile[]>([]);
  const [vaultStatus, setVaultStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [vaultRefreshing, setVaultRefreshing] = useState(false);
  const [isBrowserOpen, setIsBrowserOpen] = useState(false);
  const [vaultGroupFilter, setVaultGroupFilter] = useState<'all' | 'ky1' | 'ky2' | 'ky3'>('all');
  const [vaultSearch, setVaultSearch] = useState('');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const loadStudyTree = useCallback(async (refresh = false) => {
    if (refresh) {
      setVaultRefreshing(true);
    } else {
      setVaultStatus('loading');
    }
    try {
      const res = await fetch(refresh ? '/api/study-tree?refresh=1' : '/api/study-tree', {
        cache: 'no-store'
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as {
        ok?: boolean;
        files?: StudyVaultFile[];
      };
      if (json.ok && Array.isArray(json.files)) {
        setVaultFiles(json.files);
        setVaultStatus('ready');
      } else {
        setVaultStatus('error');
      }
    } catch {
      setVaultStatus('error');
    } finally {
      setVaultRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadStudyTree(false);
  }, [loadStudyTree]);

  const handleOpenSubjectRow = useCallback(
    (semester: Semester, subject: Subject) => {
      const firstChapter = subject.chapters[0];
      const firstLesson = firstChapter?.lessons[0];
      if (firstChapter && firstLesson) {
        onOpenLesson({
          semesterId: semester.id,
          subjectId: subject.id,
          chapterId: firstChapter.id,
          lessonId: firstLesson.id
        });
        return;
      }
      onSelectSemester(semester.id);
    },
    [onOpenLesson, onSelectSemester]
  );

  const handleOpenStudyFile = useCallback(
    async (relativePath: string, revealInFolder = false) => {
      try {
        const res = await fetch('/api/open-study-file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ relativePath, revealInFolder })
        });
        const json = (await res.json()) as { ok?: boolean; error?: string };
        if (!res.ok || !json.ok) {
          setActionNotice(json.error || t('Không thể mở tệp.', 'Unable to open file.'));
          return;
        }
        setActionNotice(
          revealInFolder
            ? t(`Đã mở thư mục chứa ${relativePath}`, `Opened folder for ${relativePath}`)
            : t(`Đã mở tệp ${relativePath}`, `Opened ${relativePath}`)
        );
      } catch {
        setActionNotice(t('Không kết nối được máy chủ tài liệu.', 'Study Vault API unavailable.'));
      }
    },
    [t]
  );

  const continueTarget = useMemo(() => {
    if (!progress.lastVisited) return null;
    const sem = data.semesters.find((s) => s.id === progress.lastVisited?.semesterId);
    const sub = sem?.subjects.find((s) => s.id === progress.lastVisited?.subjectId);
    const ch = sub?.chapters.find((c) => c.id === progress.lastVisited?.chapterId);
    const les = ch?.lessons.find((l) => l.id === progress.lastVisited?.lessonId);
    if (!sem || !sub || !ch || !les) return null;
    return { semester: sem, subject: sub, chapter: ch, lesson: les };
  }, [data.semesters, progress.lastVisited]);

  const groupedVault = useMemo(() => groupVaultFilesBySemester(vaultFiles), [vaultFiles]);

  const filteredVaultFiles = useMemo(() => {
    const base = vaultGroupFilter === 'all' ? vaultFiles : groupedVault[vaultGroupFilter];
    const q = vaultSearch.trim().toLowerCase();
    if (!q) return base.slice(0, 80);
    return base
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.relativePath.toLowerCase().includes(q)
      )
      .slice(0, 80);
  }, [groupedVault, vaultFiles, vaultGroupFilter, vaultSearch]);

  const vaultCountLabel =
    vaultStatus === 'loading'
      ? t('Đang quét...', 'Scanning...')
      : vaultStatus === 'error'
        ? t('API ngoại tuyến', 'Offline')
        : t(
            `${vaultFiles.length.toLocaleString()} tệp`,
            `${vaultFiles.length.toLocaleString()} files`
          );

  return (
    <div className="sf-page animate-workspace-enter">
      {/* Editorial Masthead */}
      <header className="sf-masthead">
        <div className="sf-masthead-top">
          <div className="sf-masthead-copy">
            <div className="sf-eyebrow">
              <span className="sf-eyebrow-dot" aria-hidden="true" />
              <span>{t('LỘ TRÌNH HỌC KỲ FPT', 'FPT CURRICULUM LEDGER')}</span>
            </div>
            <h1 className="sf-page-title">{t('Chọn học kỳ', 'Select Semester')}</h1>
          </div>

          <div className="sf-masthead-actions">
            <button
              type="button"
              className="sp-vault-toggle"
              aria-expanded={isBrowserOpen}
              onClick={() => setIsBrowserOpen((prev) => !prev)}
            >
              <FolderOpen size={14} strokeWidth={1.75} />
              <span className="tabular-nums">Documents\Study · {vaultCountLabel}</span>
              {isBrowserOpen ? (
                <ChevronUp size={14} strokeWidth={1.75} />
              ) : (
                <ChevronDown size={14} strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              className="sf-btn-line sf-btn-sm"
              onClick={() => onOpenAdminStudio({ semesterId: activeSemesterId })}
            >
              <SlidersHorizontal size={14} strokeWidth={1.75} />
              <span>{t('Studio', 'Studio')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Resume Strip */}
      {continueTarget ? (
        <div className="sp-resume-sheet">
          <div className="sp-resume-copy">
            <span className="sp-resume-badge">{t('Đang học dở', 'Resume')}</span>
            <span className="sp-resume-text">
              {cleanUiTitle(bi(continueTarget.semester.name, continueTarget.semester.nameEn))} ·{' '}
              <strong className="sp-resume-code">{continueTarget.subject.code}</strong> —{' '}
              {cleanUiTitle(bi(continueTarget.lesson.title, continueTarget.lesson.titleEn))}
            </span>
          </div>

          <button
            type="button"
            className="sf-btn-primary sf-btn-sm"
            onClick={() =>
              onOpenLesson({
                semesterId: continueTarget.semester.id,
                subjectId: continueTarget.subject.id,
                chapterId: continueTarget.chapter.id,
                lessonId: continueTarget.lesson.id
              })
            }
          >
            <span>{t('Học tiếp', 'Continue')}</span>
            <ArrowRight size={13.5} strokeWidth={1.75} />
          </button>
        </div>
      ) : null}

      {/* 3-Column Elevated Semester Sheets */}
      <section
        className="sp-grid"
        aria-label={t('Danh sách các học kỳ FPT', 'FPT Semester Index')}
      >
        {data.semesters.map((semester) => {
          const metrics = getSemesterMetrics(semester, progress);
          const isCurrent = semester.id === activeSemesterId;
          const semName = cleanUiTitle(bi(semester.name, semester.nameEn));
          const termFocus = cleanPlainSummary(bi(semester.termLabel, semester.termLabelEn));
          const semNum = String(semester.number).padStart(2, '0');

          return (
            <article
              key={semester.id}
              className="sp-card"
              data-current={isCurrent ? 'true' : 'false'}
            >
              <div className="sp-card-body">
                <div className="sp-card-top">
                  <span className="sp-card-num tabular-nums">{semNum}</span>
                  <span className="sp-status-pill">
                    <span
                      className="sp-status-dot"
                      data-status={semester.status}
                      aria-hidden="true"
                    />
                    <span>{getStatusLabel(semester.status, lang)}</span>
                  </span>
                </div>

                <h2 className="sp-card-title">{semName}</h2>
                <p className="sp-card-term" title={termFocus}>
                  {termFocus}
                </p>

                {semester.subjects.length > 0 ? (
                  <div className="sp-course-rows">
                    {semester.subjects.map((subject) => (
                      <button
                        key={subject.id}
                        type="button"
                        className="sp-course-row"
                        onClick={() => handleOpenSubjectRow(semester, subject)}
                      >
                        <span className="sp-course-code">{subject.code}</span>
                        <span className="sp-course-name">
                          {cleanUiTitle(bi(subject.name, subject.nameEn))}
                        </span>
                        <ArrowRight size={13} strokeWidth={1.75} className="sp-course-arrow" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="sp-empty-note">
                    {t('Chưa có môn học nào.', 'No courses added yet.')}
                  </p>
                )}
              </div>

              <div className="sp-card-foot">
                <span className="sp-card-metrics tabular-nums">
                  {t(
                    `${metrics.subjects} môn · ${metrics.completed}/${metrics.lessons} bài`,
                    `${metrics.subjects} courses · ${metrics.completed}/${metrics.lessons} done`
                  )}
                </span>

                <button
                  type="button"
                  className={
                    isCurrent ? 'sf-btn-primary sf-btn-sm' : 'sf-btn-line sf-btn-sm'
                  }
                  onClick={() => onSelectSemester(semester.id)}
                >
                  <span>{t(`Mở ${semName}`, `Open ${semName}`)}</span>
                  <ArrowRight size={13.5} strokeWidth={1.75} />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Collapsible Documents\Study Vault Sheet */}
      <section className="sp-vault-section">
        <div className="sp-vault-bar">
          <button
            type="button"
            className="sp-vault-trigger"
            aria-expanded={isBrowserOpen}
            onClick={() => setIsBrowserOpen((prev) => !prev)}
          >
            {isBrowserOpen ? (
              <ChevronUp size={15} strokeWidth={1.75} />
            ) : (
              <ChevronDown size={15} strokeWidth={1.75} />
            )}
            <span>
              {t('Duyệt tệp gốc Documents\\Study', 'Browse Documents\\Study Files')}
            </span>
            <span className="sp-vault-count tabular-nums">({vaultCountLabel})</span>
          </button>

          <div className="sp-vault-actions">
            {isBrowserOpen ? (
              <button
                type="button"
                className="sf-btn-line sf-btn-sm"
                disabled={vaultRefreshing}
                onClick={() => void loadStudyTree(true)}
              >
                <RefreshCw
                  size={13}
                  strokeWidth={1.75}
                  className={vaultRefreshing ? 'spin-icon' : ''}
                />
                <span>{t('Quét lại', 'Rescan')}</span>
              </button>
            ) : null}

            <button
              type="button"
              className="sf-btn-line sf-btn-sm"
              onClick={() => onOpenAdminStudio({ semesterId: activeSemesterId })}
            >
              <Plus size={13} strokeWidth={1.75} />
              <span>{t('Thêm kỳ / môn học', 'Add Term / Course')}</span>
            </button>
          </div>
        </div>

        {actionNotice ? (
          <div role="status" className="sp-vault-notice">
            {actionNotice}
          </div>
        ) : null}

        {isBrowserOpen ? (
          <div className="sp-vault-body">
            <div className="sp-vault-filters-row">
              <div className="sp-filter-group">
                {(
                  [
                    ['all', t('Tất cả', 'All'), vaultFiles.length],
                    ['ky1', t('Kỳ 1', 'Term 1'), groupedVault.ky1.length],
                    ['ky2', t('Kỳ 2', 'Term 2'), groupedVault.ky2.length],
                    ['ky3', t('Kỳ 3', 'Term 3'), groupedVault.ky3.length]
                  ] as const
                ).map(([key, label, count]) => (
                  <button
                    key={key}
                    type="button"
                    className="sp-filter-chip"
                    data-active={vaultGroupFilter === key ? 'true' : 'false'}
                    onClick={() => setVaultGroupFilter(key)}
                  >
                    {label} ({count})
                  </button>
                ))}
              </div>

              <div className="sp-search-input-wrap">
                <Search size={13.5} strokeWidth={1.75} className="sp-search-icon" />
                <input
                  type="search"
                  className="sp-search-input"
                  value={vaultSearch}
                  onChange={(e) => setVaultSearch(e.target.value)}
                  placeholder={t('Tìm PDF, PPTX, DOCX...', 'Search PDF, PPTX, DOCX...')}
                />
              </div>
            </div>

            {filteredVaultFiles.length === 0 ? (
              <p className="sp-empty-note">
                {t('Không tìm thấy tệp phù hợp.', 'No matching study files found.')}
              </p>
            ) : (
              <div className="sp-file-table">
                {filteredVaultFiles.map((file) => {
                  const isPdf = file.ext === 'pdf';
                  const fileUrl = `/api/study-file?path=${encodeURIComponent(file.relativePath)}`;
                  return (
                    <div key={file.relativePath} className="sp-file-row">
                      <div className="sp-file-main">
                        <span className="sp-file-ext">{file.ext.toUpperCase()}</span>
                        <span className="sp-file-name" title={file.relativePath}>
                          {file.name}
                        </span>
                        <span className="sp-file-path">{file.relativePath}</span>
                      </div>

                      <div className="sp-file-btns">
                        <span className="sp-file-size tabular-nums">{file.sizeLabel}</span>
                        {isPdf ? (
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sp-mini-btn"
                          >
                            <ExternalLink size={12} strokeWidth={1.75} />
                            <span>PDF</span>
                          </a>
                        ) : null}
                        <button
                          type="button"
                          className="sp-mini-btn"
                          onClick={() => void handleOpenStudyFile(file.relativePath, false)}
                        >
                          <FileText size={12} strokeWidth={1.75} />
                          <span>{t('Mở', 'Open')}</span>
                        </button>
                        <button
                          type="button"
                          className="sp-mini-btn"
                          onClick={() => void handleOpenStudyFile(file.relativePath, true)}
                          title={t('Hiển thị trong thư mục', 'Show in Folder')}
                        >
                          <FolderOpen size={12} strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}
      </section>
    </div>
  );
};
