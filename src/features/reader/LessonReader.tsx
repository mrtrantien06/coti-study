import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  Circle,
  Code2,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  FolderOpen,
  HelpCircle,
  Layers,
  ListChecks,
  Maximize2,
  Minimize2,
  Play,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Table2,
  Type,
  X,
} from 'lucide-react';
import type { Chapter, Lesson, LessonBlock } from '../../types/curriculum';
import { useStudyLanguage } from '../../i18n/LanguageContext';
import { cleanUiTitle } from '../../i18n/bilingual';
import type { LessonReaderProps } from './index';
import {
  ProseAndCalloutBlock,
  renderInlineText,
} from './blocks/ProseAndCalloutBlock';
import { CodeSandboxBlock } from './blocks/CodeSandboxBlock';
import { ComparisonBlock } from './blocks/ComparisonBlock';
import { VideoPlayerBlock } from './blocks/VideoPlayerBlock';
import { QuizAndPracticeBlock } from './blocks/QuizAndPracticeBlock';
import { DocumentVaultBlock } from './blocks/DocumentVaultBlock';
import './reader.css';

interface TocEntry {
  blockId: string;
  label: string;
  kind: LessonBlock['type'];
}

const VI_NAV_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/u;

const FILE_EXT_PAREN_RE = /^[A-Za-z0-9_./\\-]+\.[A-Za-z0-9]{1,6}$/;

function formatReaderNavLabel(raw: string): string {
  if (!raw) return '';
  let out = cleanUiTitle(raw);

  out = out
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/`/g, '');

  if (VI_NAV_DIACRITIC_RE.test(out)) {
    out = out.replace(
      /\s+\(([A-Za-z][A-Za-z0-9\s\-/&,+':.\\]{2,})\)/g,
      (full, inner: string) => {
        if (FILE_EXT_PAREN_RE.test(inner.trim())) {
          return full;
        }
        return '';
      }
    );
  } else {
    out = out.replace(/\s+\(([^()\n]+)\)/g, (full, inner: string) => {
      return VI_NAV_DIACRITIC_RE.test(inner) ? '' : full;
    });
  }

  return out
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function formatTocEntryLabel(raw: string): string {
  return formatReaderNavLabel(raw).replace(/^\s*\d+[.)]\s+/, '').trim();
}

function formatChapterFooterLabel(raw: string): string {
  return formatReaderNavLabel(raw)
    .replace(/^(?:Chương|Chapter)\s*\d+\s*[:.-]\s*/i, '')
    .trim();
}

function buildTocEntries(
  blocks: LessonBlock[],
  bi: (viText: string | undefined, enText: string | undefined) => string,
  t: (vi: string, en: string) => string
): TocEntry[] {
  const entries: TocEntry[] = [];

  for (const block of blocks) {
    switch (block.type) {
      case 'prose': {
        const heading =
          block.heading || block.headingEn
            ? bi(block.heading, block.headingEn)
            : '';
        if (heading) {
          entries.push({
            blockId: block.id,
            label: formatTocEntryLabel(heading),
            kind: 'prose',
          });
        }
        break;
      }
      case 'callout':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(bi(block.title, block.titleEn)),
          kind: 'callout',
        });
        break;
      case 'table': {
        const heading =
          block.heading || block.headingEn
            ? bi(block.heading, block.headingEn)
            : '';
        if (heading) {
          entries.push({
            blockId: block.id,
            label: formatTocEntryLabel(heading),
            kind: 'table',
          });
        }
        break;
      }
      case 'code_sandbox':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(
            `${t('Mã nguồn', 'Source')}: ${block.filename}`
          ),
          kind: 'code_sandbox',
        });
        break;
      case 'comparison': {
        const heading =
          block.heading || block.headingEn
            ? bi(block.heading, block.headingEn)
            : '';
        const leftTitle = formatReaderNavLabel(
          bi(block.leftTitle, block.leftTitleEn)
        );
        const rightTitle = formatReaderNavLabel(
          bi(block.rightTitle, block.rightTitleEn)
        );
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(
            heading || `${leftTitle} / ${rightTitle}`
          ),
          kind: 'comparison',
        });
        break;
      }
      case 'video':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(bi(block.title, block.titleEn)),
          kind: 'video',
        });
        break;
      case 'quiz':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(bi(block.title, block.titleEn)),
          kind: 'quiz',
        });
        break;
      case 'checklist':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(bi(block.title, block.titleEn)),
          kind: 'checklist',
        });
        break;
      case 'bug_hunt':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(bi(block.title, block.titleEn)),
          kind: 'bug_hunt',
        });
        break;
      case 'resources':
        entries.push({
          blockId: block.id,
          label: formatTocEntryLabel(
            bi(block.title, block.titleEn) ||
              t('Tài liệu gốc', 'Original Study Files')
          ),
          kind: 'resources',
        });
        break;
      case 'image':
        break;
    }
  }

  return entries;
}

function renderTocKindIcon(kind: LessonBlock['type']) {
  switch (kind) {
    case 'video':
      return <Play size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'quiz':
      return <HelpCircle size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'code_sandbox':
      return <Code2 size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'checklist':
      return <ListChecks size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'bug_hunt':
      return <Bug size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'callout':
      return <ShieldCheck size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'comparison':
      return <Layers size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'table':
      return <Table2 size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    case 'resources':
      return <FolderOpen size={12.5} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <BookOpen size={12.5} strokeWidth={1.75} aria-hidden="true" />;
  }
}

interface AdminQuickAddToolbarProps {
  lessonId: string;
  position: 'top' | 'bottom';
  onOpenQuickAdd: (
    lessonId: string,
    defaultTab: 'video' | 'quiz' | 'block'
  ) => void;
}

function AdminQuickAddToolbar({
  lessonId,
  position,
  onOpenQuickAdd,
}: AdminQuickAddToolbarProps) {
  const { t } = useStudyLanguage();

  return (
    <div
      className={`lr-admin-bar${
        position === 'bottom' ? ' lr-admin-bar--bottom' : ''
      }`}
    >
      <span className="lr-admin-bar-label">
        <SlidersHorizontal size={14} strokeWidth={1.75} aria-hidden="true" />
        <span>
          {t('Chế độ biên tập nhanh học liệu', 'Quick Lesson Authoring')}
        </span>
      </span>
      <div className="lr-admin-bar-actions">
        <button
          type="button"
          className="lr-btn lr-btn--sm"
          onClick={() => onOpenQuickAdd(lessonId, 'video')}
        >
          <Plus size={13.5} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('Thêm video bài giảng', 'Add Lecture Video')}</span>
        </button>
        <button
          type="button"
          className="lr-btn lr-btn--sm"
          onClick={() => onOpenQuickAdd(lessonId, 'quiz')}
        >
          <Plus size={13.5} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('Thêm câu hỏi củng cố', 'Add Checkpoint Quiz')}</span>
        </button>
        <button
          type="button"
          className="lr-btn lr-btn--sm"
          onClick={() => onOpenQuickAdd(lessonId, 'block')}
        >
          <FilePlus2 size={13.5} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('Thêm khối nội dung', 'Add Content Block')}</span>
        </button>
      </div>
    </div>
  );
}

type FontScale = 'normal' | 'large';
type GlossMode = 'inline' | 'compact';

const FONT_SCALE_STORAGE_KEY = 'fpt-reader-font-scale';
const GLOSS_MODE_STORAGE_KEY = 'fpt_study_gloss_v2';

function readStoredFontScale(): FontScale {
  if (typeof window === 'undefined') return 'normal';
  try {
    return window.localStorage.getItem(FONT_SCALE_STORAGE_KEY) === 'large'
      ? 'large'
      : 'normal';
  } catch {
    return 'normal';
  }
}

function readStoredGlossMode(): GlossMode {
  if (typeof window === 'undefined') return 'compact';
  try {
    const raw = window.localStorage.getItem(GLOSS_MODE_STORAGE_KEY);
    return raw === 'inline' ? 'inline' : 'compact';
  } catch {
    return 'compact';
  }
}

export function LessonReader({
  semester,
  subject,
  chapter,
  lesson,
  progress,
  isAdmin,
  onToggleLessonComplete,
  onToggleVideoWatched,
  onToggleChecklistItem,
  onRecordQuizScore,
  onNavigateLesson,
  onBackToSubject,
  onOpenQuickAdd,
  onOpenAiSummarizer,
}: LessonReaderProps) {
  const { lang, t, bi } = useStudyLanguage();
  const [renderedLessonId, setRenderedLessonId] = useState(lesson.id);
  const [renderedLang, setRenderedLang] = useState(lang);
  const [transitionKind, setTransitionKind] = useState<
    'none' | 'lesson' | 'lang'
  >('none');
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [fontScale, setFontScale] = useState<FontScale>(readStoredFontScale);
  const [glossMode, setGlossMode] = useState<GlossMode>(readStoredGlossMode);
  const [activeBlockId, setActiveBlockId] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  if (lesson.id !== renderedLessonId) {
    setRenderedLessonId(lesson.id);
    setRenderedLang(lang);
    setTransitionKind('lesson');
    setLightboxImage(null);
  } else if (lang !== renderedLang) {
    setRenderedLang(lang);
    setTransitionKind('lang');
  }

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [lesson.id]);

  useEffect(() => {
    if (transitionKind === 'none') return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setTransitionKind('none');
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [transitionKind]);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FONT_SCALE_STORAGE_KEY, fontScale);
    } catch {
      // Ignore storage errors
    }
  }, [fontScale]);

  useEffect(() => {
    try {
      window.localStorage.setItem(GLOSS_MODE_STORAGE_KEY, glossMode);
    } catch {
      // Ignore storage errors
    }
  }, [glossMode]);

  const tocEntries = useMemo(
    () => buildTocEntries(lesson.blocks, bi, t),
    [lesson.blocks, bi, t]
  );

  // Compute sequential section index (01, 02, ...) for headed prose/table blocks
  const blockSectionIndex = useMemo(() => {
    const map = new Map<string, number>();
    let seq = 0;
    for (const block of lesson.blocks) {
      if (
        (block.type === 'prose' || block.type === 'table') &&
        (block.heading || block.headingEn)
      ) {
        seq += 1;
        map.set(block.id, seq);
      }
    }
    return map;
  }, [lesson.blocks]);

  // Track visible section in Outline TOC
  useEffect(() => {
    if (tocEntries.length === 0) {
      setActiveBlockId('');
      return;
    }
    setActiveBlockId(tocEntries[0].blockId);

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const rawId = entry.target.getAttribute('data-block-id');
            if (rawId) {
              setActiveBlockId(rawId);
              break;
            }
          }
        }
      },
      {
        rootMargin: '-90px 0px -62% 0px',
        threshold: 0.05,
      }
    );

    for (const item of tocEntries) {
      const el = document.getElementById(`block-${item.blockId}`);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [lesson.id, tocEntries]);

  const isLessonCompleted = Boolean(progress.completedLessons[lesson.id]);

  const isVideoWatched = (blockId: string): boolean => {
    return Boolean(
      progress.watchedVideos[`${lesson.id}:${blockId}`] ??
        progress.watchedVideos[blockId]
    );
  };

  const isChecklistItemChecked = (itemId: string): boolean => {
    return Boolean(
      progress.checkedItems[`${lesson.id}:${itemId}`] ??
        progress.checkedItems[itemId]
    );
  };

  const getQuizScore = (blockId: string) => {
    return (
      progress.quizScores[`${lesson.id}:${blockId}`] ??
      progress.quizScores[blockId]
    );
  };

  const lessonMetrics = useMemo(() => {
    let totalVideos = 0;
    let watchedVideos = 0;
    let totalQuizzes = 0;
    let completedQuizzes = 0;

    for (const block of lesson.blocks) {
      if (block.type === 'video') {
        totalVideos += 1;
        if (
          progress.watchedVideos[`${lesson.id}:${block.id}`] ??
          progress.watchedVideos[block.id]
        ) {
          watchedVideos += 1;
        }
      } else if (block.type === 'quiz') {
        totalQuizzes += 1;
        if (
          progress.quizScores[`${lesson.id}:${block.id}`] ??
          progress.quizScores[block.id]
        ) {
          completedQuizzes += 1;
        }
      }
    }

    return { totalVideos, watchedVideos, totalQuizzes, completedQuizzes };
  }, [lesson.blocks, lesson.id, progress.watchedVideos, progress.quizScores]);

  // Flatten lessons across all chapters in current subject for Prev / Next navigation
  const { prevEntry, nextEntry } = useMemo(() => {
    const flat: { chapter: Chapter; lesson: Lesson }[] = [];
    for (const ch of subject.chapters) {
      for (const ls of ch.lessons) {
        flat.push({ chapter: ch, lesson: ls });
      }
    }
    const idx = flat.findIndex((item) => item.lesson.id === lesson.id);
    return {
      prevEntry: idx > 0 ? flat[idx - 1] : null,
      nextEntry: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null,
    };
  }, [subject.chapters, lesson.id]);

  const handleJumpToBlock = (blockId: string) => {
    setActiveBlockId(blockId);
    const target = document.getElementById(`block-${blockId}`);
    if (!target) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const displayLessonCode =
    lang === 'en' && lesson.codeEn ? lesson.codeEn : lesson.code;

  const articleTransitionClass =
    transitionKind === 'lesson'
      ? ' lr-article--entering'
      : transitionKind === 'lang'
        ? ' lr-article--lang-entering'
        : '';

  return (
    <div
      className="lr-root"
      data-focus={isFocusMode ? 'true' : 'false'}
      data-font-scale={fontScale}
      data-gloss-mode={glossMode}
    >
      {/* Minimal Top Breadcrumb Line */}
      <div className="lr-topbar">
        <nav
          className="lr-crumb-trail"
          aria-label={t('Vị trí bài học', 'Lesson breadcrumb')}
        >
          <button
            type="button"
            className="lr-back-btn"
            onClick={onBackToSubject}
          >
            <ArrowLeft size={13.5} strokeWidth={1.75} aria-hidden="true" />
            <span>{formatReaderNavLabel(bi(semester.name, semester.nameEn))}</span>
          </button>
          <span className="lr-crumb-sep" aria-hidden="true">
            /
          </span>
          <span className="lr-crumb-code">{subject.code}</span>
          <span className="lr-crumb-sep" aria-hidden="true">
            /
          </span>
          <span>
            {t('Chương', 'Chapter')} {chapter.number}
          </span>
        </nav>

        {/* Compact inline utilities shown on <1140px or when Focus Mode hides the right rail */}
        <div
          className={`lr-topbar-actions${
            isFocusMode ? ' lr-topbar-actions--visible' : ''
          }`}
        >
          <button
            type="button"
            className={`lr-btn lr-btn--sm${fontScale === 'large' ? ' lr-btn--active-toggle' : ''}`}
            onClick={() =>
              setFontScale((prev) => (prev === 'normal' ? 'large' : 'normal'))
            }
            aria-pressed={fontScale === 'large'}
          >
            <Type size={13.5} strokeWidth={1.75} aria-hidden="true" />
            <span>
              {fontScale === 'large'
                ? t('Cỡ chữ: Lớn', 'Size: Large')
                : t('Cỡ chữ: Chuẩn', 'Size: Standard')}
            </span>
          </button>

          <button
            type="button"
            className={`lr-btn lr-btn--sm${glossMode === 'inline' ? ' lr-btn--active-toggle' : ''}`}
            onClick={() =>
              setGlossMode((prev) =>
                prev === 'compact' ? 'inline' : 'compact'
              )
            }
            aria-pressed={glossMode === 'inline'}
          >
            {glossMode === 'compact' ? (
              <EyeOff size={13.5} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye size={13.5} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>
              {glossMode === 'compact'
                ? t('Thuật ngữ EN: Ẩn gọn', 'EN Gloss: Compact')
                : t('Thuật ngữ EN: Hiện rõ', 'EN Gloss: Expanded')}
            </span>
          </button>

          {onOpenAiSummarizer ? (
            <button
              type="button"
              className="lr-btn lr-btn--sm"
              onClick={() => onOpenAiSummarizer(lesson)}
            >
              <FileText size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('Tóm tắt bài bằng AI', 'AI Summary')}</span>
            </button>
          ) : null}

          <button
            type="button"
            className={`lr-btn lr-btn--sm${isFocusMode ? ' lr-btn--active-toggle' : ''}`}
            onClick={() => setIsFocusMode((prev) => !prev)}
            aria-pressed={isFocusMode}
          >
            {isFocusMode ? (
              <Minimize2 size={13.5} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Maximize2 size={13.5} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>
              {isFocusMode
                ? t('Thoát tập trung', 'Exit Focus')
                : t('Chế độ tập trung', 'Focus Mode')}
            </span>
          </button>

          <button
            type="button"
            className={`lr-btn lr-btn--sm${
              isLessonCompleted ? ' lr-btn--success' : ' lr-btn--primary'
            }`}
            onClick={() => onToggleLessonComplete(lesson.id)}
            aria-pressed={isLessonCompleted}
          >
            {isLessonCompleted ? (
              <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Circle size={14} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>
              {isLessonCompleted
                ? t('Đã hoàn thành', 'Completed')
                : t('Đánh dấu hoàn thành', 'Mark Complete')}
            </span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Open-Canvas Layout */}
      <div className="lr-layout">
        <article className={`lr-article${articleTransitionClass}`}>
          <header className="lr-header lr-measure-prose">
            <h1 className="lr-title">
              {renderInlineText(bi(lesson.title, lesson.titleEn))}
            </h1>
            <p className="lr-summary">
              {renderInlineText(bi(lesson.summary, lesson.summaryEn))}
            </p>
            <div className="lr-meta-line tabular-nums">
              <span className="lr-meta-item lr-meta-item--code">
                {displayLessonCode}
              </span>
              <span className="lr-meta-item">
                {lesson.estimatedMinutes} {t('phút đọc', 'min read')}
              </span>
              {lessonMetrics.totalVideos > 0 ? (
                <span className="lr-meta-item">
                  {lessonMetrics.watchedVideos}/{lessonMetrics.totalVideos}{' '}
                  {t(
                    'video',
                    lessonMetrics.totalVideos === 1 ? 'video' : 'videos'
                  )}
                </span>
              ) : null}
              {lessonMetrics.totalQuizzes > 0 ? (
                <span className="lr-meta-item">
                  {lessonMetrics.completedQuizzes}/{lessonMetrics.totalQuizzes}{' '}
                  {t(
                    'câu hỏi',
                    lessonMetrics.totalQuizzes === 1 ? 'quiz' : 'quizzes'
                  )}
                </span>
              ) : null}
              {subject.isSample ? (
                <span className="lr-meta-item lr-meta-item--sample">
                  {t('Bài mẫu tham khảo', 'Sample lesson')}
                </span>
              ) : null}
            </div>
          </header>

          {isAdmin ? (
            <AdminQuickAddToolbar
              lessonId={lesson.id}
              position="top"
              onOpenQuickAdd={onOpenQuickAdd}
            />
          ) : null}

          {lesson.blocks.length === 0 ? (
            <div className="lr-empty-blocks lr-measure-prose">
              <h2 className="lr-section-heading">
                {t(
                  'Bài học này chưa có khối nội dung nào',
                  'This lesson has no content blocks yet'
                )}
              </h2>
              <p className="lr-prose-p" style={{ color: 'var(--ink-muted)' }}>
                {t(
                  'Bật chế độ Admin để thêm văn bản lý thuyết, khung chạy thử HTML, video bài giảng hoặc câu hỏi trắc nghiệm củng cố cho bài học.',
                  'Enable Admin mode to add theory prose, live HTML sandboxes, lecture videos, or checkpoint quizzes to this lesson.'
                )}
              </p>
              {isAdmin ? (
                <div className="lr-admin-bar-actions">
                  <button
                    type="button"
                    className="lr-btn lr-btn--primary"
                    onClick={() => onOpenQuickAdd(lesson.id, 'video')}
                  >
                    <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('Thêm video bài giảng', 'Add Lecture Video')}</span>
                  </button>
                  <button
                    type="button"
                    className="lr-btn"
                    onClick={() => onOpenQuickAdd(lesson.id, 'quiz')}
                  >
                    <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      {t('Thêm câu hỏi củng cố', 'Add Checkpoint Quiz')}
                    </span>
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="lr-blocks">
              {lesson.blocks.map((block) => {
                const sectionIdx = blockSectionIndex.get(block.id);
                return (
                  <div
                    key={block.id}
                    id={`block-${block.id}`}
                    data-block-id={block.id}
                    className="lr-block-anchor"
                  >
                    {block.type === 'prose' ||
                    block.type === 'callout' ||
                    block.type === 'table' ||
                    block.type === 'image' ? (
                      <ProseAndCalloutBlock
                        block={block}
                        stepNumber={sectionIdx}
                        onOpenLightbox={(img) => setLightboxImage(img)}
                      />
                    ) : null}

                    {block.type === 'code_sandbox' ? (
                      <CodeSandboxBlock
                        block={block}
                        subjectCode={subject.code}
                        lessonCode={lesson.code}
                      />
                    ) : null}

                    {block.type === 'comparison' ? (
                      <ComparisonBlock block={block} />
                    ) : null}

                    {block.type === 'video' ? (
                      <VideoPlayerBlock
                        block={block}
                        isWatched={isVideoWatched(block.id)}
                        onToggleWatched={() =>
                          onToggleVideoWatched(lesson.id, block.id)
                        }
                      />
                    ) : null}

                    {block.type === 'quiz' ||
                    block.type === 'checklist' ||
                    block.type === 'bug_hunt' ? (
                      <QuizAndPracticeBlock
                        lessonId={lesson.id}
                        subjectCode={subject.code}
                        lessonCode={lesson.code}
                        block={block}
                        savedQuizScore={
                          block.type === 'quiz'
                            ? getQuizScore(block.id)
                            : undefined
                        }
                        isChecklistItemChecked={isChecklistItemChecked}
                        onRecordQuizScore={onRecordQuizScore}
                        onToggleChecklistItem={onToggleChecklistItem}
                      />
                    ) : null}

                    {block.type === 'resources' ? (
                      <DocumentVaultBlock block={block} />
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}

          {isAdmin && lesson.blocks.length > 0 ? (
            <AdminQuickAddToolbar
              lessonId={lesson.id}
              position="bottom"
              onOpenQuickAdd={onOpenQuickAdd}
            />
          ) : null}

          {/* Lesson Completion & Prev / Next Navigation Footer */}
          <footer className="lr-footer">
            <div
              className={`lr-complete-banner${
                isLessonCompleted ? ' lr-complete-banner--done' : ''
              }`}
            >
              <div className="lr-complete-copy">
                <h2 className="lr-complete-heading">
                  {isLessonCompleted
                    ? t(
                        'Bạn đã hoàn thành bài học này',
                        'You have completed this lesson'
                      )
                    : t(
                        'Đã nắm vững kiến thức trọng tâm?',
                        'Mastered the core concepts?'
                      )}
                </h2>
                <p className="lr-complete-sub">
                  {isLessonCompleted
                    ? t(
                        'Tiến độ đã được lưu lại. Bạn có thể chuyển sang bài tiếp theo hoặc ôn lại bất cứ lúc nào.',
                        'Your progress is saved. Move on to the next lesson or review anytime.'
                      )
                    : t(
                        'Đánh dấu hoàn thành bài học để theo dõi tiến độ ôn tập trước kỳ học mới.',
                        'Mark this lesson complete to track your study progress ahead of the new semester.'
                      )}
                </p>
              </div>
              <button
                type="button"
                className={`lr-btn${
                  isLessonCompleted ? ' lr-btn--success' : ' lr-btn--primary'
                }`}
                onClick={() => onToggleLessonComplete(lesson.id)}
              >
                <CheckCircle2
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  {isLessonCompleted
                    ? t('Bỏ đánh dấu hoàn thành', 'Unmark Complete')
                    : t('Đánh dấu hoàn thành', 'Mark Complete')}
                </span>
              </button>
            </div>

            {prevEntry || nextEntry ? (
              <nav
                className="lr-nav-grid"
                aria-label={t(
                  'Điều hướng bài học trong môn',
                  'Subject lesson navigation'
                )}
              >
                {prevEntry ? (
                  <button
                    type="button"
                    className="lr-nav-card"
                    onClick={() =>
                      onNavigateLesson({
                        chapterId: prevEntry.chapter.id,
                        lessonId: prevEntry.lesson.id,
                      })
                    }
                  >
                    <span className="lr-nav-dir">
                      <ArrowLeft
                        size={13.5}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{t('Xem bài trước', 'Previous Lesson')}</span>
                    </span>
                    <span className="lr-nav-title">
                      {lang === 'en' && prevEntry.lesson.codeEn
                        ? prevEntry.lesson.codeEn
                        : prevEntry.lesson.code}{' '}
                      ·{' '}
                      {formatReaderNavLabel(
                        bi(prevEntry.lesson.title, prevEntry.lesson.titleEn)
                      )}
                    </span>
                    <span className="lr-nav-chap">
                      {t('Chương', 'Chapter')} {prevEntry.chapter.number}:{' '}
                      {formatChapterFooterLabel(
                        bi(prevEntry.chapter.title, prevEntry.chapter.titleEn)
                      )}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextEntry ? (
                  <button
                    type="button"
                    className="lr-nav-card lr-nav-card--next"
                    onClick={() =>
                      onNavigateLesson({
                        chapterId: nextEntry.chapter.id,
                        lessonId: nextEntry.lesson.id,
                      })
                    }
                  >
                    <span className="lr-nav-dir">
                      <span>{t('Học bài tiếp theo', 'Next Lesson')}</span>
                      <ArrowRight
                        size={13.5}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="lr-nav-title">
                      {lang === 'en' && nextEntry.lesson.codeEn
                        ? nextEntry.lesson.codeEn
                        : nextEntry.lesson.code}{' '}
                      ·{' '}
                      {formatReaderNavLabel(
                        bi(nextEntry.lesson.title, nextEntry.lesson.titleEn)
                      )}
                    </span>
                    <span className="lr-nav-chap">
                      {t('Chương', 'Chapter')} {nextEntry.chapter.number}:{' '}
                      {formatChapterFooterLabel(
                        bi(nextEntry.chapter.title, nextEntry.chapter.titleEn)
                      )}
                    </span>
                  </button>
                ) : null}
              </nav>
            ) : null}
          </footer>
        </article>

        {/* Quiet Sticky Right-Hand "Trên trang này & Công cụ" Rail (216px on >= 1140px) */}
        <aside
          className="lr-toc"
          aria-label={t('Trên trang này và công cụ', 'On this page and utilities')}
        >
          <div className="lr-toc-head">
            <span className="lr-toc-title">
              {t('Trên trang này', 'On this page')}
            </span>
          </div>

          {tocEntries.length > 0 ? (
            <ul className="lr-toc-list">
              {tocEntries.map((item) => {
                const isActive = activeBlockId === item.blockId;
                const isDoneVideo =
                  item.kind === 'video' && isVideoWatched(item.blockId);
                const isDoneQuiz =
                  item.kind === 'quiz' && Boolean(getQuizScore(item.blockId));

                return (
                  <li key={item.blockId}>
                    <button
                      type="button"
                      className={`lr-toc-btn${
                        isActive ? ' lr-toc-btn--active' : ''
                      }`}
                      onClick={() => handleJumpToBlock(item.blockId)}
                    >
                      <span className="lr-toc-btn-left">
                        {renderTocKindIcon(item.kind)}
                        <span className="lr-toc-label" title={item.label}>
                          {item.label}
                        </span>
                      </span>
                      {isDoneVideo || isDoneQuiz ? (
                        <CheckCircle2
                          size={12}
                          strokeWidth={1.85}
                          aria-hidden="true"
                          style={{ color: 'var(--success)', flexShrink: 0 }}
                        />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="lr-toc-empty">
              {t(
                'Chưa có đề mục trong bài học này.',
                'No sections in this lesson yet.'
              )}
            </p>
          )}

          {/* Subtle 1px divider + Quiet Study Utilities */}
          <div className="lr-rail-utilities">
            <button
              type="button"
              className="lr-rail-util-btn"
              onClick={() =>
                setFontScale((prev) =>
                  prev === 'normal' ? 'large' : 'normal'
                )
              }
              aria-pressed={fontScale === 'large'}
            >
              <Type size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {fontScale === 'large'
                  ? t('Cỡ chữ: Lớn', 'Font size: Large')
                  : t('Cỡ chữ: Chuẩn', 'Font size: Standard')}
              </span>
            </button>

            <button
              type="button"
              className="lr-rail-util-btn"
              onClick={() =>
                setGlossMode((prev) =>
                  prev === 'compact' ? 'inline' : 'compact'
                )
              }
              aria-pressed={glossMode === 'inline'}
            >
              {glossMode === 'compact' ? (
                <EyeOff size={13.5} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Eye size={13.5} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>
                {glossMode === 'compact'
                  ? t('Thuật ngữ EN: Ẩn gọn', 'EN Gloss: Compact')
                  : t('Thuật ngữ EN: Hiện rõ', 'EN Gloss: Expanded')}
              </span>
            </button>

            <button
              type="button"
              className="lr-rail-util-btn"
              onClick={() => setIsFocusMode((prev) => !prev)}
              aria-pressed={isFocusMode}
            >
              {isFocusMode ? (
                <Minimize2 size={13.5} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Maximize2 size={13.5} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{t('Chế độ tập trung', 'Focus mode')}</span>
            </button>

            {onOpenAiSummarizer ? (
              <button
                type="button"
                className="lr-rail-util-btn"
                onClick={() => onOpenAiSummarizer(lesson)}
              >
                <FileText size={13.5} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('Tóm tắt bài bằng AI', 'AI Summary')}</span>
              </button>
            ) : null}

            <button
              type="button"
              className={`lr-rail-complete-btn${
                isLessonCompleted ? ' lr-rail-complete-btn--done' : ''
              }`}
              onClick={() => onToggleLessonComplete(lesson.id)}
              aria-pressed={isLessonCompleted}
            >
              {isLessonCompleted ? (
                <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Circle size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>
                {isLessonCompleted
                  ? t('Đã hoàn thành', 'Completed')
                  : t('Đánh dấu hoàn thành', 'Mark Complete')}
              </span>
            </button>
          </div>
        </aside>
      </div>

      {/* Click-to-zoom Image Lightbox */}
      {lightboxImage ? (
        <div
          className="lr-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="lr-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lr-lightbox-top">
              <button
                type="button"
                className="lr-btn lr-btn--sm"
                onClick={() => setLightboxImage(null)}
              >
                <X size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('Đóng ảnh phóng to', 'Close Enlarged Image')}</span>
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="lr-lightbox-img"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
