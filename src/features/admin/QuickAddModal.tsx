import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  Braces,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  HelpCircle,
  Info,
  Languages,
  Plus,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { useStudyLanguage } from '../../i18n/LanguageContext';
import type { CalloutTone, LessonBlock, StudyLanguage } from '../../types/curriculum';
import type { QuickAddModalProps } from './index';
import './admin.css';

type CodeLanguage = 'html' | 'css' | 'javascript' | 'java' | 'sql' | 'c';

export const DUAL_TERM_SNIPPET = '{{Thuật ngữ Việt | English Term}}';

interface DraftQuizQuestion {
  id: string;
  prompt: string;
  promptEn: string;
  codeSnippet: string;
  options: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  explanationEn: string;
}

function makeQuickId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function parseTimestampLines(raw: string): { time: string; label: string }[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(\d{1,2}:\d{2}(?::\d{2})?)\s*(?:[-–—:|]\s*|\s+)(.+)$/);
      if (match) {
        return { time: match[1].trim(), label: match[2].trim() };
      }
      const timeOnly = line.match(/^(\d{1,2}:\d{2}(?::\d{2})?)$/);
      if (timeOnly) {
        return { time: timeOnly[1].trim(), label: 'Mốc nội dung' };
      }
      return { time: '00:00', label: line };
    });
}

export function detectVideoSourceLabel(
  url: string,
  t?: (vi: string, en: string) => string
): string | null {
  const tr = t ?? ((vi: string) => vi);
  const trimmed = url.trim().toLowerCase();
  if (!trimmed) return null;
  if (trimmed.includes('youtube.com') || trimmed.includes('youtu.be')) {
    return tr('Đã nhận diện: YouTube', 'Detected: YouTube');
  }
  if (trimmed.includes('drive.google.com')) {
    return tr('Đã nhận diện: Google Drive', 'Detected: Google Drive');
  }
  if (/\.(mp4|webm|ogg)(\?.*)?$/.test(trimmed)) {
    return tr('Đã nhận diện: Tệp Video trực tiếp', 'Detected: Direct Video File');
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return tr('Liên kết video hợp lệ', 'Valid Video URL');
  }
  return null;
}

export function appendSnippetToText(existing: string, snippet = DUAL_TERM_SNIPPET): string {
  if (!existing) return snippet;
  const needsSpace = !/\s$/.test(existing);
  return `${existing}${needsSpace ? ' ' : ''}${snippet}`;
}

export interface BilingualAuthoringBarProps {
  editLang: StudyLanguage;
  onChangeEditLang: (next: StudyLanguage) => void;
  onInsertDualSnippet: () => void;
  snippetCopied: boolean;
  variant?: 'studio' | 'modal';
}

export const BilingualAuthoringBar: React.FC<BilingualAuthoringBarProps> = ({
  editLang,
  onChangeEditLang,
  onInsertDualSnippet,
  snippetCopied,
  variant = 'studio',
}) => {
  const { t } = useStudyLanguage();
  const tabViLabel = t('Bản Tiếng Việt — VI (EN)', 'Bản Tiếng Việt — VI (EN)');
  const tabEnLabel = t('Bản Tiếng Anh — EN (VI)', 'Bản Tiếng Anh — EN (VI)');

  return (
    <div
      className={`adm-bilingual-box ${
        variant === 'modal' ? 'adm-bilingual-box--modal' : ''
      }`.trim()}
    >
      <div className="adm-bilingual-top">
        <div
          className="adm-lang-tabs"
          data-edit-lang={editLang}
          role="tablist"
          aria-label={t(
            'Chọn ngôn ngữ biên soạn học liệu',
            'Select authoring language edition'
          )}
        >
          <div className="adm-lang-tabs-grid">
            <button
              type="button"
              role="tab"
              aria-selected={editLang === 'vi'}
              className="adm-lang-tab-btn"
              onClick={() => onChangeEditLang('vi')}
            >
              <Languages size={14} strokeWidth={1.75} />
              <span>{tabViLabel}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={editLang === 'en'}
              className="adm-lang-tab-btn"
              onClick={() => onChangeEditLang('en')}
            >
              <Languages size={14} strokeWidth={1.75} />
              <span>{tabEnLabel}</span>
            </button>
          </div>

          <div className="adm-lang-tabs-overlay" aria-hidden="true">
            <div className="adm-lang-tabs-grid">
              <div className="adm-lang-tab-btn">
                <Languages size={14} strokeWidth={1.75} />
                <span>{tabViLabel}</span>
              </div>
              <div className="adm-lang-tab-btn">
                <Languages size={14} strokeWidth={1.75} />
                <span>{tabEnLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="adm-dual-helper">
        <p className="adm-dual-helper-text">
          <span>
            <strong>
              {t('Cú pháp tự đảo ngoặc:', 'Auto-flip syntax:')}{' '}
            </strong>
            <code className="adm-inline-code">{'{{Tiếng Việt | English}}'}</code>{' '}
            {t(
              '— gõ {{Danh sách liên kết | Linked List}} (hoặc Danh sách liên kết (Linked List)) ở Tab 1 tự động hiển thị VI (EN) và tự đảo sang Linked List (Danh sách liên kết) ở EN (VI); dùng Tab 2 khi cần soạn đoạn văn & câu hỏi Tiếng Anh riêng.',
              '— writing {{Danh sách liên kết | Linked List}} (or Danh sách liên kết (Linked List)) in Tab 1 automatically renders VI (EN) and flips to Linked List (Danh sách liên kết) in EN (VI); use Tab 2 to customize full English paragraphs & quiz questions.'
            )}
          </span>
        </p>

        <button
          type="button"
          className="adm-snippet-btn"
          data-copied={snippetCopied ? 'true' : 'false'}
          onClick={onInsertDualSnippet}
        >
          {snippetCopied ? (
            <Check size={13.5} strokeWidth={1.75} />
          ) : (
            <Braces size={13.5} strokeWidth={1.75} />
          )}
          <span>
            {snippetCopied
              ? t('Đã chèn {{VI | EN}}', 'Inserted {{VI | EN}}')
              : t('+ Chèn mẫu {{VI | EN}}', '+ Insert {{VI | EN}}')}
          </span>
        </button>
      </div>
    </div>
  );
};

function createEmptyDraftQuestion(): DraftQuizQuestion {
  return {
    id: makeQuickId('q'),
    prompt: '',
    promptEn: '',
    codeSnippet: '',
    options: ['', '', '', ''],
    optionsEn: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
    explanationEn: '',
  };
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({
  isOpen,
  initialTab,
  lesson,
  onClose,
  onAppendBlock,
}) => {
  const { t, bi } = useStudyLanguage();
  const headingId = useId();
  const [activeTab, setActiveTab] = useState<'video' | 'quiz' | 'block'>(initialTab);
  const [modalEditLang, setModalEditLang] = useState<StudyLanguage>('vi');
  const [snippetCopied, setSnippetCopied] = useState(false);
  const [entered, setEntered] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Video draft fields (VI + EN)
  const [videoUrl, setVideoUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoTitleEn, setVideoTitleEn] = useState('');
  const [videoDuration, setVideoDuration] = useState('');
  const [videoNote, setVideoNote] = useState('');
  const [videoNoteEn, setVideoNoteEn] = useState('');
  const [videoTimestampsRaw, setVideoTimestampsRaw] = useState('');
  const [videoTimestampsEnRaw, setVideoTimestampsEnRaw] = useState('');

  // Quiz draft fields (VI + EN)
  const [quizTitle, setQuizTitle] = useState('Câu hỏi củng cố kiến thức');
  const [quizTitleEn, setQuizTitleEn] = useState('');
  const [questions, setQuestions] = useState<DraftQuizQuestion[]>(() => [
    createEmptyDraftQuestion(),
  ]);

  // Block draft fields (VI + EN)
  const [blockKind, setBlockKind] = useState<'prose' | 'code_sandbox' | 'callout'>('prose');
  const [proseHeading, setProseHeading] = useState('');
  const [proseHeadingEn, setProseHeadingEn] = useState('');
  const [proseBody, setProseBody] = useState('');
  const [proseBodyEn, setProseBodyEn] = useState('');

  const [codeFilename, setCodeFilename] = useState('example.html');
  const [codeLanguage, setCodeLanguage] = useState<CodeLanguage>('html');
  const [codeDescription, setCodeDescription] = useState('');
  const [codeDescriptionEn, setCodeDescriptionEn] = useState('');
  const [codeLivePreview, setCodeLivePreview] = useState(true);
  const [codeContent, setCodeContent] = useState('');

  const [calloutTone, setCalloutTone] = useState<CalloutTone>('tip');
  const [calloutTitle, setCalloutTitle] = useState('');
  const [calloutTitleEn, setCalloutTitleEn] = useState('');
  const [calloutItemsRaw, setCalloutItemsRaw] = useState('');
  const [calloutItemsEnRaw, setCalloutItemsEnRaw] = useState('');

  const firstInputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const snippetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (snippetTimerRef.current !== null) {
        window.clearTimeout(snippetTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setModalEditLang('vi');
      setSnippetCopied(false);
      setErrorMessage(null);
      setEntered(false);
      const raf = window.requestAnimationFrame(() => {
        setEntered(true);
        firstInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
    setEntered(false);
    return undefined;
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !lesson) {
    return null;
  }

  const resetVideoForm = () => {
    setVideoUrl('');
    setVideoTitle('');
    setVideoTitleEn('');
    setVideoDuration('');
    setVideoNote('');
    setVideoNoteEn('');
    setVideoTimestampsRaw('');
    setVideoTimestampsEnRaw('');
  };

  const resetQuizForm = () => {
    setQuizTitle('Câu hỏi củng cố kiến thức');
    setQuizTitleEn('');
    setQuestions([createEmptyDraftQuestion()]);
  };

  const resetBlockForm = () => {
    setProseHeading('');
    setProseHeadingEn('');
    setProseBody('');
    setProseBodyEn('');
    setCodeFilename('example.html');
    setCodeLanguage('html');
    setCodeDescription('');
    setCodeDescriptionEn('');
    setCodeLivePreview(true);
    setCodeContent('');
    setCalloutTone('tip');
    setCalloutTitle('');
    setCalloutTitleEn('');
    setCalloutItemsRaw('');
    setCalloutItemsEnRaw('');
  };

  const handleInsertDualSnippet = () => {
    try {
      void navigator.clipboard?.writeText(DUAL_TERM_SNIPPET);
    } catch {
      // Clipboard API may be unavailable in headless contexts
    }

    if (activeTab === 'block') {
      if (blockKind === 'prose') {
        if (modalEditLang === 'en') {
          setProseBodyEn((prev) => appendSnippetToText(prev));
        } else {
          setProseBody((prev) => appendSnippetToText(prev));
        }
      } else if (blockKind === 'code_sandbox') {
        if (modalEditLang === 'en') {
          setCodeDescriptionEn((prev) => appendSnippetToText(prev));
        } else {
          setCodeDescription((prev) => appendSnippetToText(prev));
        }
      } else {
        if (modalEditLang === 'en') {
          setCalloutItemsEnRaw((prev) =>
            prev ? `${prev}\n${DUAL_TERM_SNIPPET}` : DUAL_TERM_SNIPPET
          );
        } else {
          setCalloutItemsRaw((prev) =>
            prev ? `${prev}\n${DUAL_TERM_SNIPPET}` : DUAL_TERM_SNIPPET
          );
        }
      }
    } else if (activeTab === 'video') {
      if (modalEditLang === 'en') {
        setVideoNoteEn((prev) => appendSnippetToText(prev));
      } else {
        setVideoNote((prev) => appendSnippetToText(prev));
      }
    } else if (activeTab === 'quiz') {
      setQuestions((prev) =>
        prev.map((item, idx) => {
          if (idx !== prev.length - 1) return item;
          return modalEditLang === 'en'
            ? { ...item, promptEn: appendSnippetToText(item.promptEn) }
            : { ...item, prompt: appendSnippetToText(item.prompt) };
        })
      );
    }

    setSnippetCopied(true);
    if (snippetTimerRef.current !== null) {
      window.clearTimeout(snippetTimerRef.current);
    }
    snippetTimerRef.current = window.setTimeout(() => {
      setSnippetCopied(false);
    }, 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    let nextBlock: LessonBlock | null = null;

    if (activeTab === 'video') {
      const cleanUrl = videoUrl.trim();
      if (!cleanUrl) {
        setErrorMessage(
          t(
            'Vui lòng nhập đường dẫn YouTube, Google Drive hoặc tệp MP4.',
            'Please enter a YouTube, Google Drive, or MP4 video URL.'
          )
        );
        return;
      }
      const cleanTitle =
        videoTitle.trim() ||
        videoTitleEn.trim() ||
        `Video bài giảng — ${lesson.title}`;
      const cleanTitleEn = videoTitleEn.trim();
      const cleanNote = videoNote.trim();
      const cleanNoteEn = videoNoteEn.trim();
      const parsedViTs = parseTimestampLines(videoTimestampsRaw);
      const parsedEnTs = parseTimestampLines(videoTimestampsEnRaw);

      let mergedTimestamps:
        | { time: string; label: string; labelEn?: string }[]
        | undefined;
      if (parsedViTs.length > 0) {
        mergedTimestamps = parsedViTs.map((item, idx) => {
          const matchedEn =
            parsedEnTs.find((en) => en.time === item.time)?.label ??
            parsedEnTs[idx]?.label;
          return matchedEn
            ? { time: item.time, label: item.label, labelEn: matchedEn }
            : { time: item.time, label: item.label };
        });
      } else if (parsedEnTs.length > 0) {
        mergedTimestamps = parsedEnTs.map((item) => ({
          time: item.time,
          label: item.label,
          labelEn: item.label,
        }));
      }

      nextBlock = {
        id: makeQuickId('vid'),
        type: 'video',
        title: cleanTitle,
        ...(cleanTitleEn ? { titleEn: cleanTitleEn } : {}),
        url: cleanUrl,
        ...(videoDuration.trim() ? { duration: videoDuration.trim() } : {}),
        ...(cleanNote ? { authorNote: cleanNote } : {}),
        ...(cleanNoteEn ? { authorNoteEn: cleanNoteEn } : {}),
        ...(mergedTimestamps && mergedTimestamps.length > 0
          ? { timestamps: mergedTimestamps }
          : {}),
      };
    } else if (activeTab === 'quiz') {
      const preparedQuestions: Extract<
        LessonBlock,
        { type: 'quiz' }
      >['questions'] = [];

      for (let i = 0; i < questions.length; i += 1) {
        const q = questions[i];
        const promptVi = q.prompt.trim();
        const promptEn = q.promptEn.trim();
        const finalPrompt = promptVi || promptEn;
        if (!finalPrompt) {
          setErrorMessage(
            t(
              `Vui lòng nhập nội dung cho câu hỏi số ${i + 1}.`,
              `Please enter the question prompt for Question #${i + 1}.`
            )
          );
          return;
        }

        const trimmedViOptions = q.options.map((opt) => opt.trim());
        const trimmedEnOptions = q.optionsEn.map((opt) => opt.trim());
        const viCount = trimmedViOptions.filter(Boolean).length;
        const enCount = trimmedEnOptions.filter(Boolean).length;

        if (viCount < 2 && enCount < 2) {
          setErrorMessage(
            t(
              `Câu hỏi số ${i + 1} cần ít nhất 2 phương án trả lời.`,
              `Question #${i + 1} requires at least 2 answer options.`
            )
          );
          return;
        }

        const finalOptions = trimmedViOptions.map(
          (opt, idx) =>
            opt ||
            trimmedEnOptions[idx] ||
            t(
              `Phương án ${String.fromCharCode(65 + idx)}`,
              `Option ${String.fromCharCode(65 + idx)}`
            )
        );
        const hasAnyEnOption = enCount > 0;
        const finalOptionsEn = hasAnyEnOption
          ? trimmedEnOptions.map((opt, idx) => opt || finalOptions[idx])
          : undefined;

        const safeCorrect =
          q.correctIndex >= 0 && q.correctIndex < finalOptions.length
            ? q.correctIndex
            : 0;

        const explanationVi = q.explanation.trim();
        const explanationEn = q.explanationEn.trim();

        preparedQuestions.push({
          id: q.id,
          prompt: finalPrompt,
          ...(promptEn ? { promptEn } : {}),
          ...(q.codeSnippet.trim() ? { codeSnippet: q.codeSnippet.trim() } : {}),
          options: finalOptions,
          ...(finalOptionsEn ? { optionsEn: finalOptionsEn } : {}),
          correctIndex: safeCorrect,
          explanation:
            explanationVi ||
            explanationEn ||
            'Đối chiếu lại phần lý thuyết trọng tâm trong bài học để ghi nhớ quy tắc này.',
          ...(explanationEn ? { explanationEn } : {}),
        });
      }

      const cleanQuizTitleEn = quizTitleEn.trim();
      nextBlock = {
        id: makeQuickId('quiz'),
        type: 'quiz',
        title:
          quizTitle.trim() ||
          cleanQuizTitleEn ||
          'Câu hỏi củng cố kiến thức',
        ...(cleanQuizTitleEn ? { titleEn: cleanQuizTitleEn } : {}),
        questions: preparedQuestions,
      };
    } else {
      if (blockKind === 'prose') {
        const cleanBodyVi = proseBody.trim();
        const cleanBodyEn = proseBodyEn.trim();
        const finalBody = cleanBodyVi || cleanBodyEn;
        if (!finalBody) {
          setErrorMessage(
            t(
              'Vui lòng nhập nội dung văn bản cho khối kiến thức.',
              'Please enter text content for this prose block.'
            )
          );
          return;
        }
        const cleanHeadingVi = proseHeading.trim();
        const cleanHeadingEn = proseHeadingEn.trim();
        nextBlock = {
          id: makeQuickId('prose'),
          type: 'prose',
          ...(cleanHeadingVi
            ? { heading: cleanHeadingVi }
            : cleanHeadingEn
            ? { heading: cleanHeadingEn }
            : {}),
          ...(cleanHeadingEn ? { headingEn: cleanHeadingEn } : {}),
          body: finalBody,
          ...(cleanBodyEn ? { bodyEn: cleanBodyEn } : {}),
        };
      } else if (blockKind === 'code_sandbox') {
        if (!codeContent.trim()) {
          setErrorMessage(
            t(
              'Vui lòng nhập mã nguồn cho khung Code mẫu.',
              'Please enter source code for the Code Sandbox block.'
            )
          );
          return;
        }
        const cleanDescVi = codeDescription.trim();
        const cleanDescEn = codeDescriptionEn.trim();
        nextBlock = {
          id: makeQuickId('code'),
          type: 'code_sandbox',
          filename:
            codeFilename.trim() ||
            `demo.${codeLanguage === 'javascript' ? 'js' : codeLanguage}`,
          ...(cleanDescVi
            ? { description: cleanDescVi }
            : cleanDescEn
            ? { description: cleanDescEn }
            : {}),
          ...(cleanDescEn ? { descriptionEn: cleanDescEn } : {}),
          language: codeLanguage,
          code: codeContent,
          livePreview: codeLivePreview,
        };
      } else {
        const viItems = calloutItemsRaw
          .split(/\r?\n/)
          .map((line) => line.replace(/^[-*]\s*/, '').trim())
          .filter(Boolean);
        const enItems = calloutItemsEnRaw
          .split(/\r?\n/)
          .map((line) => line.replace(/^[-*]\s*/, '').trim())
          .filter(Boolean);

        const cleanTitleVi = calloutTitle.trim();
        const cleanTitleEn = calloutTitleEn.trim();

        if (
          !cleanTitleVi &&
          !cleanTitleEn &&
          viItems.length === 0 &&
          enItems.length === 0
        ) {
          setErrorMessage(
            t(
              'Vui lòng nhập tiêu đề hoặc ít nhất một dòng ghi chú.',
              'Please enter a callout title or at least one bullet item.'
            )
          );
          return;
        }

        const finalTitle =
          cleanTitleVi || cleanTitleEn || 'Ghi chú quan trọng';
        const finalItems =
          viItems.length > 0
            ? viItems
            : enItems.length > 0
            ? enItems
            : [finalTitle];

        nextBlock = {
          id: makeQuickId('callout'),
          type: 'callout',
          tone: calloutTone,
          title: finalTitle,
          ...(cleanTitleEn ? { titleEn: cleanTitleEn } : {}),
          items: finalItems,
          ...(enItems.length > 0 ? { itemsEn: enItems } : {}),
        };
      }
    }

    try {
      setIsSaving(true);
      await onAppendBlock(lesson.id, nextBlock);
      resetVideoForm();
      resetQuizForm();
      resetBlockForm();
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? t(
              `Không thể lưu khối mới: ${err.message}`,
              `Failed to save new block: ${err.message}`
            )
          : t(
              'Không thể lưu khối mới. Vui lòng kiểm tra kết nối máy chủ nội bộ.',
              'Failed to save new block. Please check local server connection.'
            )
      );
    } finally {
      setIsSaving(false);
    }
  };

  const detectedSource = detectVideoSourceLabel(videoUrl, t);
  const activeTimestampsRaw =
    modalEditLang === 'en' ? videoTimestampsEnRaw : videoTimestampsRaw;
  const parsedTimestampsCount = parseTimestampLines(activeTimestampsRaw).length;
  const isEnMode = modalEditLang === 'en';

  const updateQuestion = (index: number, patch: Partial<DraftQuizQuestion>) => {
    setQuestions((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const updateQuestionOption = (
    qIndex: number,
    optIndex: number,
    val: string,
    targetLang: StudyLanguage
  ) => {
    setQuestions((prev) =>
      prev.map((item, idx) => {
        if (idx !== qIndex) return item;
        if (targetLang === 'en') {
          const nextOptsEn: [string, string, string, string] = [...item.optionsEn];
          nextOptsEn[optIndex] = val;
          return { ...item, optionsEn: nextOptsEn };
        }
        const nextOpts: [string, string, string, string] = [...item.options];
        nextOpts[optIndex] = val;
        return { ...item, options: nextOpts };
      })
    );
  };

  return (
    <div
      className="adm-modal-backdrop"
      data-entered={entered ? 'true' : 'false'}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="adm-modal-panel"
        data-entered={entered ? 'true' : 'false'}
      >
        <div className="adm-modal-header">
          <div className="adm-modal-title-wrap">
            <h2 id={headingId} className="adm-modal-title">
              {t(
                'Bổ sung nội dung vào bài đang học',
                'Append Content to Active Lesson'
              )}
            </h2>
            <p className="adm-modal-subtitle">
              {t('Đích đến:', 'Target:')}{' '}
              <span className="adm-inline-code">
                {bi(lesson.code, lesson.codeEn)}
              </span>{' '}
              · {bi(lesson.title, lesson.titleEn)}
            </p>
          </div>
          <button
            type="button"
            className="adm-icon-btn"
            aria-label={t('Đóng cửa sổ thêm nhanh', 'Close quick-add dialog')}
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div
          className="adm-modal-tabs"
          role="tablist"
          aria-label={t('Chọn loại học liệu cần thêm', 'Select block type to add')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'video'}
            data-active={activeTab === 'video' ? 'true' : 'false'}
            className="adm-modal-tab"
            onClick={() => {
              setActiveTab('video');
              setErrorMessage(null);
            }}
          >
            <Video size={15} strokeWidth={1.75} />
            <span>{t('Thêm video', 'Add Video')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            data-active={activeTab === 'quiz' ? 'true' : 'false'}
            className="adm-modal-tab"
            onClick={() => {
              setActiveTab('quiz');
              setErrorMessage(null);
            }}
          >
            <HelpCircle size={15} strokeWidth={1.75} />
            <span>{t('Thêm câu hỏi', 'Add Quiz')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'block'}
            data-active={activeTab === 'block' ? 'true' : 'false'}
            className="adm-modal-tab"
            onClick={() => {
              setActiveTab('block');
              setErrorMessage(null);
            }}
          >
            <FileText size={15} strokeWidth={1.75} />
            <span>{t('Văn bản & Code', 'Prose & Code')}</span>
          </button>
        </div>

        <form className="adm-modal-form" onSubmit={handleSubmit}>
          <div className="adm-modal-body">
            <BilingualAuthoringBar
              variant="modal"
              editLang={modalEditLang}
              onChangeEditLang={setModalEditLang}
              onInsertDualSnippet={handleInsertDualSnippet}
              snippetCopied={snippetCopied}
            />

            {errorMessage && (
              <div className="adm-alert adm-alert--danger" role="alert">
                <AlertCircle size={16} strokeWidth={1.75} />
                <span>{errorMessage}</span>
              </div>
            )}

            {activeTab === 'video' && (
              <div className="adm-field-stack">
                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="qa-video-url" className="adm-label">
                      {t(
                        'Đường dẫn video (YouTube, MP4, Google Drive)',
                        'Video URL (YouTube, MP4, Google Drive)'
                      )}
                    </label>
                    {detectedSource && (
                      <span className="adm-badge adm-badge--success">
                        <CheckCircle2 size={12} strokeWidth={1.75} />
                        <span>{detectedSource}</span>
                      </span>
                    )}
                  </div>
                  <input
                    ref={(el) => {
                      firstInputRef.current = el;
                    }}
                    id="qa-video-url"
                    type="url"
                    required
                    className="adm-input adm-input--mono"
                    placeholder="https://www.youtube.com/watch?v=UB1O30fR-EE"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                  />
                </div>

                <div className="adm-grid-2">
                  <div className="adm-field">
                    <div className="adm-label-row">
                      <label htmlFor="qa-video-title" className="adm-label">
                        {isEnMode
                          ? t(
                              'Tiêu đề video — EN (VI)',
                              'Lecture Video Title — EN (VI)'
                            )
                          : t(
                              'Tiêu đề video bài giảng',
                              'Lecture Video Title — VI (EN)'
                            )}
                      </label>
                      {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                    </div>
                    <input
                      id="qa-video-title"
                      type="text"
                      className="adm-input"
                      placeholder={
                        isEnMode
                          ? videoTitle ||
                            `e.g. Hands-on Walkthrough (Thực hành) — ${
                              lesson.titleEn || lesson.title
                            }`
                          : t(
                              `VD: Thực hành ${lesson.title}`,
                              `e.g. Thực hành (Hands-on) ${lesson.title}`
                            )
                      }
                      value={isEnMode ? videoTitleEn : videoTitle}
                      onChange={(e) =>
                        isEnMode
                          ? setVideoTitleEn(e.target.value)
                          : setVideoTitle(e.target.value)
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label htmlFor="qa-video-duration" className="adm-label">
                      {t('Thời lượng (tùy chọn)', 'Duration (optional)')}
                    </label>
                    <input
                      id="qa-video-duration"
                      type="text"
                      className="adm-input adm-input--mono tabular-nums"
                      placeholder="14:30"
                      value={videoDuration}
                      onChange={(e) => setVideoDuration(e.target.value)}
                    />
                  </div>
                </div>

                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="qa-video-timestamps" className="adm-label">
                      {isEnMode
                        ? t(
                            'Mốc thời gian Tiếng Anh — EN (VI) (mỗi dòng: 02:15 - Label)',
                            'Timestamps — EN (VI) (each line: 02:15 - Label)'
                          )
                        : t(
                            'Danh sách mốc thời gian (mỗi dòng: 02:15 - Nội dung)',
                            'Timestamps — VI (EN) (each line: 02:15 - Label)'
                          )}
                    </label>
                    {parsedTimestampsCount > 0 && (
                      <span className="adm-badge tabular-nums">
                        <Clock size={12} strokeWidth={1.75} />
                        <span>
                          {parsedTimestampsCount} {t('mốc', 'markers')}
                        </span>
                      </span>
                    )}
                  </div>
                  <textarea
                    id="qa-video-timestamps"
                    rows={3}
                    className="adm-textarea adm-input--mono"
                    placeholder={
                      isEnMode
                        ? videoTimestampsRaw ||
                          '00:45 - Overview (Giới thiệu tổng quan)\n03:20 - Head & meta tags (Giải thích thẻ head và meta)'
                        : '00:45 - Giới thiệu tổng quan (Overview)\n03:20 - Giải thích thẻ head và meta (Head & meta tags)'
                    }
                    value={isEnMode ? videoTimestampsEnRaw : videoTimestampsRaw}
                    onChange={(e) =>
                      isEnMode
                        ? setVideoTimestampsEnRaw(e.target.value)
                        : setVideoTimestampsRaw(e.target.value)
                    }
                  />
                </div>

                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="qa-video-note" className="adm-label">
                      {isEnMode
                        ? t(
                            'Ghi chú ôn tập — EN (VI) (tùy chọn)',
                            'Study Note — EN (VI) (optional)'
                          )
                        : t(
                            'Ghi chú ôn tập kèm video (tùy chọn)',
                            'Study Note — VI (EN) (optional)'
                          )}
                    </label>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </div>
                  <input
                    id="qa-video-note"
                    type="text"
                    className="adm-input"
                    placeholder={
                      isEnMode
                        ? videoNote ||
                          'e.g. Focus on the unclosed tag debugging demo (lỗi quên đóng thẻ) at 05:00'
                        : t(
                            'VD: Chú ý đoạn giải thích lỗi quên đóng thẻ ở phút thứ 5',
                            'e.g. Chú ý lỗi quên đóng thẻ (unclosed tag) ở phút thứ 5'
                          )
                    }
                    value={isEnMode ? videoNoteEn : videoNote}
                    onChange={(e) =>
                      isEnMode
                        ? setVideoNoteEn(e.target.value)
                        : setVideoNote(e.target.value)
                    }
                  />
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="adm-field-stack">
                <div className="adm-field">
                  <div className="adm-label-row">
                    <label htmlFor="qa-quiz-title" className="adm-label">
                      {isEnMode
                        ? t(
                            'Tiêu đề nhóm trắc nghiệm — EN (VI)',
                            'Quiz Section Title — EN (VI)'
                          )
                        : t(
                            'Tiêu đề nhóm câu hỏi trắc nghiệm',
                            'Quiz Section Title — VI (EN)'
                          )}
                    </label>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                  </div>
                  <input
                    id="qa-quiz-title"
                    type="text"
                    className="adm-input"
                    placeholder={
                      isEnMode
                        ? quizTitle || 'Knowledge Checkpoint (Câu hỏi củng cố kiến thức)'
                        : 'Câu hỏi củng cố kiến thức'
                    }
                    value={isEnMode ? quizTitleEn : quizTitle}
                    onChange={(e) =>
                      isEnMode
                        ? setQuizTitleEn(e.target.value)
                        : setQuizTitle(e.target.value)
                    }
                  />
                </div>

                {questions.map((q, qIdx) => (
                  <div key={q.id} className="adm-subcard">
                    <div className="adm-subcard-head">
                      <span className="adm-subcard-title tabular-nums">
                        {t(`Câu hỏi #${qIdx + 1}`, `Question #${qIdx + 1}`)}
                      </span>
                      {questions.length > 1 && (
                        <button
                          type="button"
                          className="adm-btn-ghost adm-btn-ghost--danger"
                          onClick={() =>
                            setQuestions((prev) =>
                              prev.filter((_, idx) => idx !== qIdx)
                            )
                          }
                        >
                          <Trash2 size={13} strokeWidth={1.75} />
                          <span>{t('Bỏ câu này', 'Remove Question')}</span>
                        </button>
                      )}
                    </div>

                    <div className="adm-field">
                      <div className="adm-label-row">
                        <label htmlFor={`qa-q-prompt-${q.id}`} className="adm-label">
                          {isEnMode
                            ? t(
                                'Nội dung câu hỏi — EN (VI)',
                                'Question Prompt — EN (VI)'
                              )
                            : t('Nội dung câu hỏi', 'Question Prompt — VI (EN)')}
                        </label>
                        {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                      </div>
                      <textarea
                        ref={(el) => {
                          if (qIdx === 0) firstInputRef.current = el;
                        }}
                        id={`qa-q-prompt-${q.id}`}
                        rows={2}
                        className="adm-textarea"
                        placeholder={
                          isEnMode
                            ? q.prompt ||
                              'Enter English question with (dịch nghĩa Tiếng Việt)...'
                            : t(
                                'Nhập câu hỏi kiểm tra kiến thức vừa học...',
                                'Enter Vietnamese question with (English terms)...'
                              )
                        }
                        value={isEnMode ? q.promptEn : q.prompt}
                        onChange={(e) =>
                          updateQuestion(
                            qIdx,
                            isEnMode
                              ? { promptEn: e.target.value }
                              : { prompt: e.target.value }
                          )
                        }
                      />
                    </div>

                    <div className="adm-field">
                      <label htmlFor={`qa-q-code-${q.id}`} className="adm-label">
                        {t(
                          'Đoạn code đính kèm (tùy chọn)',
                          'Attached Code Snippet (optional)'
                        )}
                      </label>
                      <input
                        id={`qa-q-code-${q.id}`}
                        type="text"
                        className="adm-input adm-input--mono"
                        placeholder='VD: <meta charset="UTF-8">'
                        value={q.codeSnippet}
                        onChange={(e) =>
                          updateQuestion(qIdx, { codeSnippet: e.target.value })
                        }
                      />
                    </div>

                    <div className="adm-field">
                      <span className="adm-label">
                        {isEnMode
                          ? t(
                              '4 phương án trả lời — EN (VI) (chọn nút tròn ở đáp án đúng)',
                              '4 Answer Options — EN (VI) (select radio for correct option)'
                            )
                          : t(
                              '4 phương án trả lời (chọn nút tròn ở đáp án đúng)',
                              '4 Answer Options — VI (EN) (select radio for correct option)'
                            )}
                      </span>
                      <div className="adm-quiz-options-grid">
                        {(isEnMode ? q.optionsEn : q.options).map((opt, optIdx) => {
                          const letter = String.fromCharCode(65 + optIdx);
                          const isCorrect = q.correctIndex === optIdx;
                          return (
                            <div
                              key={letter}
                              className="adm-quiz-option-row"
                              data-correct={isCorrect ? 'true' : 'false'}
                            >
                              <label
                                className="adm-radio-pill"
                                title={t(
                                  `Đặt ${letter} làm đáp án đúng`,
                                  `Mark ${letter} as correct answer`
                                )}
                              >
                                <input
                                  type="radio"
                                  name={`qa-correct-${q.id}`}
                                  checked={isCorrect}
                                  onChange={() =>
                                    updateQuestion(qIdx, { correctIndex: optIdx })
                                  }
                                />
                                <span className="adm-radio-letter">{letter}</span>
                              </label>
                              <input
                                type="text"
                                aria-label={t(
                                  `Đáp án ${letter}`,
                                  `Answer option ${letter}`
                                )}
                                className="adm-input"
                                placeholder={
                                  isEnMode
                                    ? q.options[optIdx] || `Option ${letter}...`
                                    : t(
                                        `Nhập phương án ${letter}...`,
                                        `Enter option ${letter}...`
                                      )
                                }
                                value={opt}
                                onChange={(e) =>
                                  updateQuestionOption(
                                    qIdx,
                                    optIdx,
                                    e.target.value,
                                    modalEditLang
                                  )
                                }
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="adm-field">
                      <div className="adm-label-row">
                        <label htmlFor={`qa-q-exp-${q.id}`} className="adm-label">
                          {isEnMode
                            ? t(
                                'Giải thích đáp án đúng — EN (VI)',
                                'Answer Explanation — EN (VI)'
                              )
                            : t(
                                'Giải thích đáp án đúng',
                                'Answer Explanation — VI (EN)'
                              )}
                        </label>
                        {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                      </div>
                      <textarea
                        id={`qa-q-exp-${q.id}`}
                        rows={2}
                        className="adm-textarea"
                        placeholder={
                          isEnMode
                            ? q.explanation ||
                              'Explain why the selected answer is correct...'
                            : t(
                                'Giải thích ngắn gọn lý do đáp án được chọn là chính xác...',
                                'Briefly explain why the selected option is correct...'
                              )
                        }
                        value={isEnMode ? q.explanationEn : q.explanation}
                        onChange={(e) =>
                          updateQuestion(
                            qIdx,
                            isEnMode
                              ? { explanationEn: e.target.value }
                              : { explanation: e.target.value }
                          )
                        }
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="adm-btn adm-btn--secondary adm-btn--sm"
                  onClick={() =>
                    setQuestions((prev) => [...prev, createEmptyDraftQuestion()])
                  }
                >
                  <Plus size={14} strokeWidth={1.75} />
                  <span>
                    {t(
                      'Thêm câu hỏi tiếp theo vào nhóm',
                      'Add Another Question to Quiz'
                    )}
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'block' && (
              <div className="adm-field-stack">
                <div
                  className="adm-segmented"
                  role="group"
                  aria-label={t('Loại khối nội dung', 'Content block kind')}
                >
                  <button
                    type="button"
                    className="adm-segmented-btn"
                    data-active={blockKind === 'prose' ? 'true' : 'false'}
                    onClick={() => setBlockKind('prose')}
                  >
                    <FileText size={14} strokeWidth={1.75} />
                    <span>{t('Đoạn văn bản', 'Prose Block')}</span>
                  </button>
                  <button
                    type="button"
                    className="adm-segmented-btn"
                    data-active={blockKind === 'code_sandbox' ? 'true' : 'false'}
                    onClick={() => setBlockKind('code_sandbox')}
                  >
                    <Code2 size={14} strokeWidth={1.75} />
                    <span>{t('Khung Code mẫu', 'Code Sandbox')}</span>
                  </button>
                  <button
                    type="button"
                    className="adm-segmented-btn"
                    data-active={blockKind === 'callout' ? 'true' : 'false'}
                    onClick={() => setBlockKind('callout')}
                  >
                    <Info size={14} strokeWidth={1.75} />
                    <span>{t('Hộp ghi chú', 'Callout Box')}</span>
                  </button>
                </div>

                {blockKind === 'prose' && (
                  <>
                    <div className="adm-field">
                      <div className="adm-label-row">
                        <label htmlFor="qa-prose-heading" className="adm-label">
                          {isEnMode
                            ? t(
                                'Tiêu đề mục — EN (VI) (tùy chọn)',
                                'Section Heading — EN (VI) (optional)'
                              )
                            : t(
                                'Tiêu đề mục (tùy chọn)',
                                'Section Heading — VI (EN) (optional)'
                              )}
                        </label>
                        {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                      </div>
                      <input
                        id="qa-prose-heading"
                        type="text"
                        className="adm-input"
                        placeholder={
                          isEnMode
                            ? proseHeading ||
                              'e.g. How CSS Box Model Works (Nguyên lý hoạt động của Box Model)'
                            : t(
                                'VD: Nguyên lý hoạt động của Box Model',
                                'e.g. Nguyên lý hoạt động của Mô hình hộp (CSS Box Model)'
                              )
                        }
                        value={isEnMode ? proseHeadingEn : proseHeading}
                        onChange={(e) =>
                          isEnMode
                            ? setProseHeadingEn(e.target.value)
                            : setProseHeading(e.target.value)
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <div className="adm-label-row">
                        <label htmlFor="qa-prose-body" className="adm-label">
                          {isEnMode
                            ? t(
                                'Nội dung bài viết — EN (VI) (hỗ trợ **in đậm**, `code`, `- `)',
                                'Prose Content — EN (VI) (supports **bold**, `code`, `- `)'
                              )
                            : t(
                                'Nội dung bài viết (hỗ trợ **in đậm**, `code`, danh sách `- `)',
                                'Prose Content — VI (EN) (supports **bold**, `code`, `- `)'
                              )}
                        </label>
                        {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                      </div>
                      <textarea
                        ref={(el) => {
                          firstInputRef.current = el;
                        }}
                        id="qa-prose-body"
                        rows={6}
                        className="adm-textarea"
                        placeholder={
                          isEnMode
                            ? proseBody ||
                              'Write English explanation with (dịch nghĩa Tiếng Việt) in parentheses...'
                            : t(
                                'Nhập nội dung kiến thức cần ghi chú (hỗ trợ {{Tiếng Việt | English}})...',
                                'Write Vietnamese content with {{Tiếng Việt | English}} or (English terms)...'
                              )
                        }
                        value={isEnMode ? proseBodyEn : proseBody}
                        onChange={(e) =>
                          isEnMode
                            ? setProseBodyEn(e.target.value)
                            : setProseBody(e.target.value)
                        }
                      />
                    </div>
                  </>
                )}

                {blockKind === 'code_sandbox' && (
                  <>
                    <div className="adm-grid-2">
                      <div className="adm-field">
                        <label htmlFor="qa-code-filename" className="adm-label">
                          {t('Tên tệp mã nguồn', 'Source Filename')}
                        </label>
                        <input
                          id="qa-code-filename"
                          type="text"
                          className="adm-input adm-input--mono"
                          placeholder="index.html"
                          value={codeFilename}
                          onChange={(e) => setCodeFilename(e.target.value)}
                        />
                      </div>
                      <div className="adm-field">
                        <label htmlFor="qa-code-lang" className="adm-label">
                          {t('Ngôn ngữ', 'Language')}
                        </label>
                        <select
                          id="qa-code-lang"
                          className="adm-select"
                          value={codeLanguage}
                          onChange={(e) => {
                            const nextLang = e.target.value as CodeLanguage;
                            setCodeLanguage(nextLang);
                            if (nextLang !== 'html') {
                              setCodeLivePreview(false);
                            }
                          }}
                        >
                          <option value="html">HTML5</option>
                          <option value="css">CSS3</option>
                          <option value="javascript">JavaScript</option>
                          <option value="java">Java (OOP / CSD)</option>
                          <option value="sql">SQL (DBI202)</option>
                          <option value="c">C (PRF192)</option>
                        </select>
                      </div>
                    </div>

                    <div className="adm-field">
                      <div className="adm-label-row">
                        <label htmlFor="qa-code-desc" className="adm-label">
                          {isEnMode
                            ? t(
                                'Mô tả ngắn — EN (VI) (tùy chọn)',
                                'Code Description — EN (VI) (optional)'
                              )
                            : t(
                                'Mô tả ngắn (tùy chọn)',
                                'Code Description — VI (EN) (optional)'
                              )}
                        </label>
                        {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                      </div>
                      <input
                        id="qa-code-desc"
                        type="text"
                        className="adm-input"
                        placeholder={
                          isEnMode
                            ? codeDescription ||
                              'e.g. Demonstrates basic Flexbox layout (bố cục Flexbox cơ bản)'
                            : t(
                                'VD: Minh họa bố cục Flexbox cơ bản',
                                'e.g. Minh họa bố cục linh hoạt (Flexbox Layout)'
                              )
                        }
                        value={isEnMode ? codeDescriptionEn : codeDescription}
                        onChange={(e) =>
                          isEnMode
                            ? setCodeDescriptionEn(e.target.value)
                            : setCodeDescription(e.target.value)
                        }
                      />
                    </div>

                    <label className="adm-checkbox-row">
                      <input
                        type="checkbox"
                        checked={codeLivePreview}
                        onChange={(e) => setCodeLivePreview(e.target.checked)}
                      />
                      <span>
                        {t(
                          'Cho phép chạy thử Live Browser Preview ngay trong bài học',
                          'Enable interactive Live Browser Preview inside lesson'
                        )}
                      </span>
                    </label>

                    <div className="adm-field">
                      <label htmlFor="qa-code-body" className="adm-label">
                        {t('Mã nguồn', 'Source Code')}
                      </label>
                      <textarea
                        id="qa-code-body"
                        rows={7}
                        className="adm-textarea adm-textarea--code"
                        placeholder="<!DOCTYPE html>..."
                        value={codeContent}
                        onChange={(e) => setCodeContent(e.target.value)}
                      />
                    </div>
                  </>
                )}

                {blockKind === 'callout' && (
                  <>
                    <div className="adm-grid-2">
                      <div className="adm-field">
                        <label htmlFor="qa-callout-tone" className="adm-label">
                          {t('Sắc thái hộp ghi chú', 'Callout Tone')}
                        </label>
                        <select
                          id="qa-callout-tone"
                          className="adm-select"
                          value={calloutTone}
                          onChange={(e) =>
                            setCalloutTone(e.target.value as CalloutTone)
                          }
                        >
                          <option value="tip">
                            {t('Mẹo học nhanh (Tip)', 'Practical Tip (Mẹo học nhanh)')}
                          </option>
                          <option value="info">
                            {t(
                              'Thông tin nền tảng (Info)',
                              'Core Information (Thông tin nền tảng)'
                            )}
                          </option>
                          <option value="rules">
                            {t(
                              'Quy tắc vàng cần nhớ (Rules)',
                              'Golden Rules (Quy tắc vàng)'
                            )}
                          </option>
                          <option value="warning">
                            {t(
                              'Cảnh báo lỗi hay gặp (Warning)',
                              'Common Pitfall Warning (Cảnh báo lỗi)'
                            )}
                          </option>
                        </select>
                      </div>
                      <div className="adm-field">
                        <div className="adm-label-row">
                          <label htmlFor="qa-callout-title" className="adm-label">
                            {isEnMode
                              ? t(
                                  'Tiêu đề hộp ghi chú — EN (VI)',
                                  'Callout Title — EN (VI)'
                                )
                              : t(
                                  'Tiêu đề hộp ghi chú',
                                  'Callout Title — VI (EN)'
                                )}
                          </label>
                          {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                        </div>
                        <input
                          id="qa-callout-title"
                          type="text"
                          className="adm-input"
                          placeholder={
                            isEnMode
                              ? calloutTitle ||
                                'e.g. 3 Submission Checkpoints (3 lưu ý khi nộp bài)'
                              : t(
                                  'VD: 3 lưu ý khi nộp bài thực hành',
                                  'e.g. 3 lưu ý khi nộp bài thực hành (Lab Submission)'
                                )
                          }
                          value={isEnMode ? calloutTitleEn : calloutTitle}
                          onChange={(e) =>
                            isEnMode
                              ? setCalloutTitleEn(e.target.value)
                              : setCalloutTitle(e.target.value)
                          }
                        />
                      </div>
                    </div>
                    <div className="adm-field">
                      <div className="adm-label-row">
                        <label htmlFor="qa-callout-items" className="adm-label">
                          {isEnMode
                            ? t(
                                'Các ý chính — EN (VI) (mỗi dòng một ý)',
                                'Bullet Points — EN (VI) (one item per line)'
                              )
                            : t(
                                'Các ý chính (mỗi dòng một ý)',
                                'Bullet Points — VI (EN) (one item per line)'
                              )}
                        </label>
                        {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                      </div>
                      <textarea
                        id="qa-callout-items"
                        rows={4}
                        className="adm-textarea"
                        placeholder={
                          isEnMode
                            ? calloutItemsRaw ||
                              'Always declare <!DOCTYPE html> on line 1 (Luôn khai báo ở dòng đầu)\nVerify closing tags before running (Kiểm tra thẻ đóng)'
                            : 'Luôn khai báo <!DOCTYPE html> ở dòng đầu tiên\nKiểm tra thẻ đóng (closing tags) trước khi chạy'
                        }
                        value={isEnMode ? calloutItemsEnRaw : calloutItemsRaw}
                        onChange={(e) =>
                          isEnMode
                            ? setCalloutItemsEnRaw(e.target.value)
                            : setCalloutItemsRaw(e.target.value)
                        }
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="adm-modal-footer">
            <button
              type="button"
              className="adm-btn adm-btn--secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              {t('Hủy bỏ', 'Cancel')}
            </button>
            <button
              type="submit"
              className="adm-btn adm-btn--primary"
              disabled={isSaving}
            >
              <Plus size={16} strokeWidth={1.75} />
              <span>
                {isSaving
                  ? t('Đang lưu vào bài học...', 'Saving to lesson...')
                  : activeTab === 'video'
                  ? t('Thêm video vào bài học', 'Add Video to Lesson')
                  : activeTab === 'quiz'
                  ? t('Thêm câu hỏi vào bài học', 'Add Quiz to Lesson')
                  : t('Thêm khối nội dung', 'Add Content Block')}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
