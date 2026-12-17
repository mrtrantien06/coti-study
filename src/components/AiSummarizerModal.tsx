import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookPlus,
  CheckCircle2,
  ClipboardPaste,
  Cpu,
  FileText,
  FolderOpen,
  HelpCircle,
  Layers,
  Loader2,
  PlusCircle,
  Search,
  Table2,
  Upload,
  X
} from 'lucide-react';
import type {
  Chapter,
  CurriculumData,
  Lesson,
  LessonBlock,
  Semester,
  Subject
} from '../types/curriculum';
import { useStudyLanguage } from '../i18n/LanguageContext';

type SourceTab = 'current' | 'study' | 'paste';
type AiProviderMode = 'auto' | 'instant' | 'ollama' | 'gemini';
type SaveDestinationMode = 'append' | 'create';

interface AiStatusResponse {
  ok: boolean;
  ollamaAvailable: boolean;
  ollamaModels: string[];
  defaultOllamaModel: string;
  envGeminiConfigured: boolean;
}

interface StudyTreeItem {
  relativePath: string;
  name: string;
  ext: string;
  sizeLabel: string;
}

export interface AiSummarizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: CurriculumData;
  activeSemester?: Semester;
  activeSubject?: Subject;
  activeChapter?: Chapter;
  activeLesson?: Lesson;
  onAppendBlocks: (lessonId: string, blocks: LessonBlock[]) => Promise<void>;
  onCreateLesson: (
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
  ) => Promise<string>;
  onOpenCreatedLesson: (target: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  }) => void;
}

const GEMINI_KEY_STORAGE = 'fpt_study_gemini_api_key_v1';
const EXTRACTABLE_EXTS = new Set([
  '.md',
  '.docx',
  '.pptx',
  '.txt',
  '.c',
  '.java',
  '.html',
  '.css',
  '.js',
  '.sql',
  '.py'
]);

function cleanTitle(text: string, lang: 'vi' | 'en'): string {
  const trimmed = text.trim();
  if (lang !== 'vi') return trimmed;
  return trimmed.replace(/\s*\([A-Za-z0-9\s&/,.:+'-]{2,}\)\s*$/, '').trim() || trimmed;
}

function extractLessonPlainText(lesson: Lesson): string {
  const parts: string[] = [`# ${lesson.code} — ${lesson.title}`, lesson.summary];
  for (const blk of lesson.blocks) {
    if (blk.type === 'prose') {
      if (blk.heading) parts.push(`## ${blk.heading}`);
      parts.push(blk.body);
    } else if (blk.type === 'callout') {
      parts.push(`## ${blk.title}`);
      parts.push(...blk.items.map((item) => `- ${item}`));
    } else if (blk.type === 'table') {
      if (blk.heading) parts.push(`## ${blk.heading}`);
      parts.push(blk.headers.join(' | '));
      for (const row of blk.rows) parts.push(row.join(' | '));
    } else if (blk.type === 'comparison') {
      if (blk.heading) parts.push(`## ${blk.heading}`);
      parts.push(`${blk.leftTitle}: ${blk.leftPoints.join('; ')}`);
      parts.push(`${blk.rightTitle}: ${blk.rightPoints.join('; ')}`);
    } else if (blk.type === 'code_sandbox') {
      parts.push(`// ${blk.filename}${blk.description ? `: ${blk.description}` : ''}`);
      parts.push(blk.code.slice(0, 1200));
    }
  }
  return parts.filter(Boolean).join('\n\n').slice(0, 24000);
}

const fieldControlStyle: React.CSSProperties = {
  width: '100%',
  height: 34,
  padding: '0 10px',
  borderRadius: 6,
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg)',
  color: 'var(--ink)',
  fontSize: 13,
  fontFamily: 'inherit',
  outline: 'none'
};

export const AiSummarizerModal: React.FC<AiSummarizerModalProps> = ({
  isOpen,
  onClose,
  data,
  activeSemester,
  activeSubject,
  activeChapter,
  activeLesson,
  onAppendBlocks,
  onCreateLesson,
  onOpenCreatedLesson
}) => {
  const { lang, t, bi } = useStudyLanguage();

  const [sourceTab, setSourceTab] = useState<SourceTab>(activeLesson ? 'current' : 'study');
  const [sourceText, setSourceText] = useState('');
  const [sourceTitle, setSourceTitle] = useState('');

  const [studyFiles, setStudyFiles] = useState<StudyTreeItem[]>([]);
  const [studySearch, setStudySearch] = useState('');
  const [isLoadingTree, setIsLoadingTree] = useState(false);
  const [isExtractingFile, setIsExtractingFile] = useState(false);
  const [selectedStudyPath, setSelectedStudyPath] = useState('');

  const [aiStatus, setAiStatus] = useState<AiStatusResponse | null>(null);
  const [provider, setProvider] = useState<AiProviderMode>('auto');
  const [ollamaModel, setOllamaModel] = useState('');
  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    try {
      return window.localStorage.getItem(GEMINI_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  });
  const [includeTakeaways, setIncludeTakeaways] = useState(true);
  const [includeTable, setIncludeTable] = useState(true);
  const [includeQuiz, setIncludeQuiz] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [generated, setGenerated] = useState<{
    providerUsed: string;
    modelUsed: string;
    summaryTitle: string;
    summaryTitleEn: string;
    blocks: LessonBlock[];
  } | null>(null);

  const [destMode, setDestMode] = useState<SaveDestinationMode>(
    activeLesson ? 'append' : 'create'
  );
  const [targetSemesterId, setTargetSemesterId] = useState(
    activeSemester?.id || data.activeSemesterId || data.semesters[0]?.id || ''
  );
  const [targetSubjectId, setTargetSubjectId] = useState(activeSubject?.id || '');
  const [targetChapterId, setTargetChapterId] = useState(activeChapter?.id || '');
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    if (activeLesson) {
      setSourceTab('current');
      setSourceText(extractLessonPlainText(activeLesson));
      setSourceTitle(`${activeLesson.code} — ${cleanTitle(bi(activeLesson.title, activeLesson.titleEn), lang)}`);
      setDestMode('append');
    } else {
      setSourceTab('study');
      setDestMode('create');
    }

    const semId = activeSemester?.id || data.activeSemesterId || data.semesters[0]?.id || '';
    const sem = data.semesters.find((s) => s.id === semId) || data.semesters[0];
    const sub =
      sem?.subjects.find((s) => s.id === activeSubject?.id) || sem?.subjects[0];
    const ch =
      sub?.chapters.find((c) => c.id === activeChapter?.id) || sub?.chapters[0];
    setTargetSemesterId(sem?.id || '');
    setTargetSubjectId(sub?.id || '');
    setTargetChapterId(ch?.id || '');

    fetch('/api/ai/status')
      .then((r) => r.json())
      .then((json: AiStatusResponse) => {
        if (json?.ok) {
          setAiStatus(json);
          if (json.defaultOllamaModel) {
            setOllamaModel(json.defaultOllamaModel);
          }
        }
      })
      .catch(() => {
        // fallback cleanly
      });
  }, [isOpen, activeLesson, activeSemester, activeSubject, activeChapter, data, bi, lang]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || sourceTab !== 'study' || studyFiles.length > 0) return;
    setIsLoadingTree(true);
    fetch('/api/study-tree')
      .then((r) => r.json())
      .then((json: { ok?: boolean; files?: StudyTreeItem[] }) => {
        if (json?.ok && Array.isArray(json.files)) {
          const filtered = json.files.filter((f) =>
            EXTRACTABLE_EXTS.has((f.ext || '').toLowerCase())
          );
          setStudyFiles(filtered);
        }
      })
      .catch(() => {
        setErrorMsg(t('Không thể tải danh sách tệp từ Documents\\Study.', 'Unable to load files from Documents\\Study.'));
      })
      .finally(() => setIsLoadingTree(false));
  }, [isOpen, sourceTab, studyFiles.length, t]);

  const filteredStudyFiles = useMemo(() => {
    const q = studySearch.trim().toLowerCase();
    const list = q
      ? studyFiles.filter(
          (f) =>
            f.relativePath.toLowerCase().includes(q) ||
            f.name.toLowerCase().includes(q)
        )
      : studyFiles;
    return list.slice(0, 60);
  }, [studyFiles, studySearch]);

  const selectedSemester = useMemo(
    () => data.semesters.find((s) => s.id === targetSemesterId) || data.semesters[0],
    [data.semesters, targetSemesterId]
  );
  const selectedSubject = useMemo(
    () =>
      selectedSemester?.subjects.find((s) => s.id === targetSubjectId) ||
      selectedSemester?.subjects[0],
    [selectedSemester, targetSubjectId]
  );
  const selectedChapter = useMemo(
    () =>
      selectedSubject?.chapters.find((c) => c.id === targetChapterId) ||
      selectedSubject?.chapters[0],
    [selectedSubject, targetChapterId]
  );

  if (!isOpen) return null;

  const handleSelectStudyFile = async (file: StudyTreeItem) => {
    setSelectedStudyPath(file.relativePath);
    setErrorMsg('');
    setIsExtractingFile(true);
    try {
      const resp = await fetch('/api/ai/extract-study-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ relativePath: file.relativePath })
      });
      const json = (await resp.json()) as {
        ok?: boolean;
        text?: string;
        error?: string;
      };
      if (!resp.ok || !json.ok) {
        throw new Error(json.error || 'Extract failed');
      }
      setSourceText(json.text || '');
      setSourceTitle(file.name.replace(/\.[^.]+$/, ''));
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setIsExtractingFile(false);
    }
  };

  const handleUploadLocalFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setSourceText(text.slice(0, 24000));
    setSourceTitle(file.name.replace(/\.[^.]+$/, ''));
    setErrorMsg('');
  };

  const handleGenerate = async () => {
    if (sourceText.trim().length < 10) {
      setErrorMsg(
        t(
          'Vui lòng chọn tài liệu hoặc dán ít nhất 10 ký tự nội dung.',
          'Please select a document or paste at least 10 characters.'
        )
      );
      return;
    }
    if (!includeTakeaways && !includeTable && !includeQuiz) {
      setErrorMsg(
        t('Hãy chọn ít nhất 1 định dạng tóm tắt đầu ra.', 'Select at least 1 output block type.')
      );
      return;
    }

    setErrorMsg('');
    setIsGenerating(true);
    try {
      if (geminiApiKey.trim()) {
        try {
          window.localStorage.setItem(GEMINI_KEY_STORAGE, geminiApiKey.trim());
        } catch {
          // ignore
        }
      }
      const resp = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: sourceText,
          title: sourceTitle || activeLesson?.title || '',
          subjectCode: activeSubject?.code || selectedSubject?.code || '',
          provider,
          ollamaModel,
          geminiApiKey: geminiApiKey.trim() || undefined,
          includeTakeaways,
          includeTable,
          includeQuiz
        })
      });
      const json = (await resp.json()) as {
        ok?: boolean;
        error?: string;
        providerUsed?: string;
        modelUsed?: string;
        summaryTitle?: string;
        summaryTitleEn?: string;
        blocks?: LessonBlock[];
      };
      if (!resp.ok || !json.ok || !Array.isArray(json.blocks)) {
        throw new Error(json.error || 'Failed to generate summary');
      }
      setGenerated({
        providerUsed: json.providerUsed || 'instant',
        modelUsed: json.modelUsed || 'smart-heuristic-v1',
        summaryTitle: json.summaryTitle || sourceTitle || 'Tóm tắt nội dung',
        summaryTitleEn: json.summaryTitleEn || sourceTitle || 'Structured Summary',
        blocks: json.blocks
      });
      if (!newLessonTitle.trim()) {
        setNewLessonTitle(json.summaryTitle || sourceTitle || 'Bài học tóm tắt');
      }
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToWeb = async () => {
    if (!generated || generated.blocks.length === 0) return;
    setIsSaving(true);
    setErrorMsg('');
    try {
      if (destMode === 'append' && activeLesson) {
        await onAppendBlocks(activeLesson.id, generated.blocks);
        onClose();
        return;
      }

      if (!selectedSemester || !selectedSubject || !selectedChapter) {
        throw new Error(t('Chưa chọn Kỳ / Môn / Chương đích.', 'Please select target Semester / Subject / Chapter.'));
      }
      const finalTitle = newLessonTitle.trim() || generated.summaryTitle;
      const lessonCode = `${selectedSubject.code}-AI-${selectedChapter.lessons.length + 1}`;
      const newLessonId = await onCreateLesson(
        {
          semesterId: selectedSemester.id,
          subjectId: selectedSubject.id,
          chapterId: selectedChapter.id
        },
        {
          code: lessonCode,
          title: finalTitle,
          titleEn: generated.summaryTitleEn,
          summary: t(
            `Tóm tắt cấu trúc được tạo bằng ${generated.providerUsed} (${generated.modelUsed}).`,
            `Structured study summary generated via ${generated.providerUsed} (${generated.modelUsed}).`
          ),
          summaryEn: `Structured study summary generated via ${generated.providerUsed} (${generated.modelUsed}).`,
          estimatedMinutes: 8
        },
        generated.blocks
      );
      onClose();
      onOpenCreatedLesson({
        semesterId: selectedSemester.id,
        subjectId: selectedSubject.id,
        chapterId: selectedChapter.id,
        lessonId: newLessonId
      });
    } catch (err) {
      setErrorMsg(String(err));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'var(--backdrop)'
      }}
    >
      <div
        className="animate-surface-enter"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-modal-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 1020,
          maxHeight: '88vh',
          borderRadius: 10,
          border: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          boxShadow: 'var(--shadow-float)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '16px 22px',
            borderBottom: '1px solid var(--border)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 6,
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ink)',
                flexShrink: 0
              }}
            >
              <Layers size={16} strokeWidth={1.75} />
            </span>
            <div>
              <h2
                id="ai-modal-title"
                style={{
                  margin: 0,
                  fontSize: 16.5,
                  fontWeight: 650,
                  letterSpacing: '-0.015em',
                  color: 'var(--ink)'
                }}
              >
                {t('Tóm tắt tài liệu & Bổ sung bài học', 'Summarize Notes & Append to Syllabus')}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--ink-muted)' }}>
                {t(
                  'Chuyển tài liệu thành ý chính, bảng đối chiếu và câu hỏi củng cố.',
                  'Convert study notes into key takeaways, comparison tables, and checkpoint quizzes.'
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('Đóng cửa sổ', 'Close dialog')}
            style={{
              width: 30,
              height: 30,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 6,
              border: '1px solid var(--border)',
              backgroundColor: 'transparent',
              color: 'var(--ink-muted)',
              cursor: 'pointer'
            }}
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        {/* Two-Column Body */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            flex: 1,
            minHeight: 0,
            overflow: 'auto'
          }}
        >
          {/* LEFT PANE: Source + Engine */}
          <div
            style={{
              padding: 20,
              borderRight: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              minWidth: 0
            }}
          >
            {/* Source Tabs */}
            <div
              role="tablist"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 4,
                padding: 3,
                borderRadius: 6,
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)'
              }}
            >
              {(
                [
                  ['current', FileText, t('Bài đang mở', 'Current'), !activeLesson],
                  ['study', FolderOpen, t('Documents\\Study', 'Study Vault'), false],
                  ['paste', ClipboardPaste, t('Dán / Tải tệp', 'Paste / Upload'), false]
                ] as const
              ).map(([tabKey, IconComp, label, isDisabled]) => {
                const active = sourceTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    disabled={isDisabled}
                    onClick={() => {
                      setSourceTab(tabKey);
                      if (tabKey === 'current' && activeLesson) {
                        setSourceText(extractLessonPlainText(activeLesson));
                        setSourceTitle(
                          `${activeLesson.code} — ${cleanTitle(bi(activeLesson.title, activeLesson.titleEn), lang)}`
                        );
                      }
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      height: 30,
                      border: 'none',
                      borderRadius: 4,
                      fontSize: 12.5,
                      fontWeight: 550,
                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                      opacity: isDisabled ? 0.45 : 1,
                      backgroundColor: active ? 'var(--surface)' : 'transparent',
                      color: active ? 'var(--ink)' : 'var(--ink-muted)'
                    }}
                  >
                    <IconComp size={13.5} strokeWidth={1.75} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {sourceTab === 'study' ? (
              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 10px',
                    borderBottom: '1px solid var(--border)',
                    backgroundColor: 'var(--bg)'
                  }}
                >
                  <Search size={13.5} color="var(--ink-faint)" />
                  <input
                    type="text"
                    value={studySearch}
                    onChange={(e) => setStudySearch(e.target.value)}
                    placeholder={t('Tìm .md, .docx, .pptx, .java, .c...', 'Search .md, .docx, .pptx, .java, .c...')}
                    style={{
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      color: 'var(--ink)',
                      fontSize: 12.5,
                      width: '100%'
                    }}
                  />
                </div>

                <div style={{ maxHeight: 140, overflowY: 'auto' }}>
                  {isLoadingTree ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: 12,
                        fontSize: 12.5,
                        color: 'var(--ink-muted)'
                      }}
                    >
                      <Loader2 size={14} className="ai-spin" />
                      <span>{t('Đang quét Documents\\Study...', 'Scanning Documents\\Study...')}</span>
                    </div>
                  ) : filteredStudyFiles.length === 0 ? (
                    <div style={{ padding: 12, fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {t('Không tìm thấy tệp phù hợp.', 'No matching files found.')}
                    </div>
                  ) : (
                    filteredStudyFiles.map((file) => {
                      const selected = selectedStudyPath === file.relativePath;
                      return (
                        <button
                          key={file.relativePath}
                          type="button"
                          onClick={() => handleSelectStudyFile(file)}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 10,
                            padding: '7px 10px',
                            border: 'none',
                            borderBottom: '1px solid var(--border)',
                            backgroundColor: selected ? 'var(--bg-subtle)' : 'transparent',
                            textAlign: 'left',
                            cursor: 'pointer'
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 11.5,
                              color: selected ? 'var(--brand)' : 'var(--ink)',
                              fontWeight: selected ? 650 : 400,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {file.relativePath}
                          </span>
                          <span
                            className="tabular-nums"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 11,
                              color: 'var(--ink-faint)',
                              flexShrink: 0
                            }}
                          >
                            {file.sizeLabel}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ) : null}

            {sourceTab === 'paste' ? (
              <div>
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    height: 32,
                    padding: '0 12px',
                    borderRadius: 6,
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink)',
                    fontSize: 12.5,
                    fontWeight: 550,
                    cursor: 'pointer'
                  }}
                >
                  <Upload size={13.5} strokeWidth={1.75} />
                  <span>{t('Tải tệp lên (.txt, .md, .html, .java, .c, .sql)', 'Upload (.txt, .md, .html, .java, .c, .sql)')}</span>
                  <input
                    type="file"
                    accept=".txt,.md,.html,.css,.js,.java,.c,.sql,.py"
                    onChange={handleUploadLocalFile}
                    hidden
                  />
                </label>
              </div>
            ) : null}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                {t('Tiêu đề chủ đề', 'Topic Title')}
              </label>
              <input
                type="text"
                value={sourceTitle}
                onChange={(e) => setSourceTitle(e.target.value)}
                placeholder={t('Ví dụ: CSS Flexbox & Grid Layout', 'e.g. CSS Flexbox & Grid Layout')}
                style={fieldControlStyle}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ fontSize: 12, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                  {t('Nội dung nguồn', 'Source Content')}
                </label>
                <span
                  className="tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-faint)' }}
                >
                  {isExtractingFile
                    ? t('Đang trích xuất...', 'Extracting...')
                    : `${sourceText.length.toLocaleString()} ${t('ký tự', 'chars')}`}
                </span>
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder={t(
                  'Dán nội dung bài giảng, code hoặc chọn tệp ở trên...',
                  'Paste lecture notes, code, or pick a file above...'
                )}
                style={{
                  width: '100%',
                  minHeight: 130,
                  flex: 1,
                  padding: 10,
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 13,
                  lineHeight: 1.5,
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  outline: 'none'
                }}
              />
            </div>

            {/* Engine & Output Options */}
            <div
              style={{
                borderTop: '1px solid var(--border)',
                paddingTop: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 10
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 12,
                      fontWeight: 550,
                      color: 'var(--ink-secondary)'
                    }}
                  >
                    <Cpu size={12.5} strokeWidth={1.75} />
                    <span>{t('Bộ máy', 'Engine')}</span>
                  </label>
                  <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value as AiProviderMode)}
                    style={fieldControlStyle}
                  >
                    <option value="auto">{t('Tự động (Ollama / Tức thì)', 'Auto (Ollama / Instant)')}</option>
                    <option value="instant">{t('Tức thì (<0.1s)', 'Instant (<0.1s)')}</option>
                    <option value="ollama">
                      {aiStatus?.ollamaAvailable
                        ? t('Ollama Local (Online)', 'Ollama Local (Online)')
                        : t('Ollama Local (Offline)', 'Ollama Local (Offline)')}
                    </option>
                    <option value="gemini">Google Gemini API</option>
                  </select>
                </div>

                {(provider === 'ollama' || provider === 'auto') &&
                aiStatus?.ollamaAvailable &&
                aiStatus.ollamaModels.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <label style={{ fontSize: 12, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                      {t('Model Ollama', 'Ollama Model')}
                    </label>
                    <select
                      value={ollamaModel}
                      onChange={(e) => setOllamaModel(e.target.value)}
                      style={fieldControlStyle}
                    >
                      {aiStatus.ollamaModels.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : provider === 'gemini' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <label style={{ fontSize: 12, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                      Gemini API Key
                    </label>
                    <input
                      type="password"
                      value={geminiApiKey}
                      onChange={(e) => setGeminiApiKey(e.target.value)}
                      placeholder={
                        aiStatus?.envGeminiConfigured
                          ? t('Đã cấu hình trong env', 'Configured in env')
                          : 'AIza...'
                      }
                      style={fieldControlStyle}
                    />
                  </div>
                ) : null}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', fontSize: 12.5 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={includeTakeaways}
                    onChange={(e) => setIncludeTakeaways(e.target.checked)}
                  />
                  <span>{t('Ý chính', 'Key Takeaways')}</span>
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={includeTable}
                    onChange={(e) => setIncludeTable(e.target.checked)}
                  />
                  <span>{t('Bảng đối chiếu', 'Comparison Table')}</span>
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={includeQuiz}
                    onChange={(e) => setIncludeQuiz(e.target.checked)}
                  />
                  <span>{t('Trắc nghiệm', 'Quiz')}</span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating || isExtractingFile}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  height: 38,
                  borderRadius: 6,
                  border: '1px solid var(--accent)',
                  backgroundColor: 'var(--accent)',
                  color: 'var(--on-accent)',
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={15} className="ai-spin" />
                    <span>{t('Đang phân tích & tóm tắt...', 'Summarizing...')}</span>
                  </>
                ) : (
                  <>
                    <FileText size={15} strokeWidth={1.75} />
                    <span>{t('Tạo bản tóm tắt', 'Generate Summary')}</span>
                    <ArrowRight size={14} strokeWidth={1.75} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT PANE: Preview & Save */}
          <div
            style={{
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              minWidth: 0
            }}
          >
            {errorMsg ? (
              <div
                role="alert"
                style={{
                  padding: '8px 12px',
                  borderRadius: 6,
                  border: '1px solid var(--danger-border)',
                  backgroundColor: 'var(--danger-soft)',
                  color: 'var(--danger)',
                  fontSize: 12.5
                }}
              >
                {errorMsg}
              </div>
            ) : null}

            {!generated ? (
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '32px 20px',
                  color: 'var(--ink-muted)',
                  gap: 8
                }}
              >
                <FileText size={24} strokeWidth={1.5} color="var(--ink-faint)" />
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>
                  {t('Xem trước bản tóm tắt', 'Summary Preview')}
                </h3>
                <p style={{ margin: 0, fontSize: 13, maxWidth: 320, lineHeight: 1.5 }}>
                  {t(
                    'Chọn bài học, tệp Documents\\Study hoặc dán ghi chú rồi nhấn "Tạo bản tóm tắt".',
                    'Select a lesson, a Study Vault file, or paste notes, then click "Generate Summary".'
                  )}
                </p>
              </div>
            ) : (
              <>
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      color: 'var(--brand)',
                      fontWeight: 600
                    }}
                  >
                    {generated.providerUsed} · {generated.modelUsed}
                  </span>
                  <h3 style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 650, color: 'var(--ink)' }}>
                    {bi(generated.summaryTitle, generated.summaryTitleEn)}
                  </h3>
                </div>

                <div
                  style={{
                    flex: 1,
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14
                  }}
                >
                  {generated.blocks.map((blk) => {
                    if (blk.type === 'callout') {
                      return (
                        <div
                          key={blk.id}
                          style={{
                            borderTop: '1px solid var(--border)',
                            paddingTop: 10
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: 'var(--ink)',
                              marginBottom: 6
                            }}
                          >
                            <CheckCircle2 size={14} color="var(--brand)" />
                            <span>{bi(blk.title, blk.titleEn)}</span>
                          </div>
                          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                            {(bi(blk.items.join('\n'), blk.itemsEn?.join('\n')) || '')
                              .split('\n')
                              .filter(Boolean)
                              .map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                          </ul>
                        </div>
                      );
                    }
                    if (blk.type === 'table') {
                      return (
                        <div
                          key={blk.id}
                          style={{
                            borderTop: '1px solid var(--border)',
                            paddingTop: 10
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: 'var(--ink)',
                              marginBottom: 8
                            }}
                          >
                            <Table2 size={14} color="var(--brand)" />
                            <span>{bi(blk.heading || 'Bảng tổng hợp', blk.headingEn)}</span>
                          </div>
                          <div style={{ overflowX: 'auto' }}>
                            <table
                              style={{
                                width: '100%',
                                borderCollapse: 'collapse',
                                fontSize: 12.5
                              }}
                            >
                              <thead>
                                <tr>
                                  {blk.headers.map((h, i) => (
                                    <th
                                      key={i}
                                      style={{
                                        textAlign: 'left',
                                        padding: '6px 8px',
                                        borderBottom: '1px solid var(--border-strong)',
                                        fontWeight: 600,
                                        color: 'var(--ink)'
                                      }}
                                    >
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {blk.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        style={{
                                          padding: '6px 8px',
                                          borderBottom: '1px solid var(--border)',
                                          color: 'var(--ink-secondary)'
                                        }}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    }
                    if (blk.type === 'quiz') {
                      return (
                        <div
                          key={blk.id}
                          style={{
                            borderTop: '1px solid var(--border)',
                            paddingTop: 10
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: 'var(--ink)',
                              marginBottom: 8
                            }}
                          >
                            <HelpCircle size={14} color="var(--brand)" />
                            <span>{bi(blk.title, blk.titleEn)}</span>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {blk.questions.map((q, qIdx) => (
                              <div key={q.id} style={{ fontSize: 12.5 }}>
                                <p style={{ margin: 0, fontWeight: 550, color: 'var(--ink)' }}>
                                  {qIdx + 1}. {bi(q.prompt, q.promptEn)}
                                </p>
                                <p style={{ margin: '2px 0 0', color: 'var(--brand)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                                  {t('Đáp án:', 'Answer:')} {q.options[q.correctIndex]}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>

                {/* Save Destination */}
                <div
                  style={{
                    borderTop: '1px solid var(--border)',
                    paddingTop: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <button
                      type="button"
                      disabled={!activeLesson}
                      onClick={() => setDestMode('append')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        height: 34,
                        padding: '0 10px',
                        borderRadius: 6,
                        border: `1px solid ${destMode === 'append' ? 'var(--accent)' : 'var(--border)'}`,
                        backgroundColor: destMode === 'append' ? 'var(--bg-subtle)' : 'transparent',
                        color: 'var(--ink)',
                        fontSize: 12.5,
                        fontWeight: 550,
                        cursor: !activeLesson ? 'not-allowed' : 'pointer',
                        opacity: !activeLesson ? 0.45 : 1
                      }}
                    >
                      <PlusCircle size={14} strokeWidth={1.75} />
                      <span>{t('Chèn vào bài đang mở', 'Append to lesson')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDestMode('create')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        height: 34,
                        padding: '0 10px',
                        borderRadius: 6,
                        border: `1px solid ${destMode === 'create' ? 'var(--accent)' : 'var(--border)'}`,
                        backgroundColor: destMode === 'create' ? 'var(--bg-subtle)' : 'transparent',
                        color: 'var(--ink)',
                        fontSize: 12.5,
                        fontWeight: 550,
                        cursor: 'pointer'
                      }}
                    >
                      <BookPlus size={14} strokeWidth={1.75} />
                      <span>{t('Tạo bài học mới', 'Create new lesson')}</span>
                    </button>
                  </div>

                  {destMode === 'create' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <select
                        value={selectedSemester?.id || ''}
                        onChange={(e) => {
                          const sem = data.semesters.find((s) => s.id === e.target.value);
                          setTargetSemesterId(e.target.value);
                          const sub = sem?.subjects[0];
                          setTargetSubjectId(sub?.id || '');
                          setTargetChapterId(sub?.chapters[0]?.id || '');
                        }}
                        style={fieldControlStyle}
                      >
                        {data.semesters.map((s) => (
                          <option key={s.id} value={s.id}>
                            {cleanTitle(bi(s.name, s.nameEn), lang)}
                          </option>
                        ))}
                      </select>
                      <select
                        value={selectedSubject?.id || ''}
                        onChange={(e) => {
                          const sub = selectedSemester?.subjects.find((s) => s.id === e.target.value);
                          setTargetSubjectId(e.target.value);
                          setTargetChapterId(sub?.chapters[0]?.id || '');
                        }}
                        style={fieldControlStyle}
                      >
                        {(selectedSemester?.subjects || []).map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            {sub.code} — {cleanTitle(bi(sub.name, sub.nameEn), lang)}
                          </option>
                        ))}
                      </select>
                      <select
                        value={selectedChapter?.id || ''}
                        onChange={(e) => setTargetChapterId(e.target.value)}
                        style={fieldControlStyle}
                      >
                        {(selectedSubject?.chapters || []).map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            {t('Chương', 'Ch.')} {ch.number}: {cleanTitle(bi(ch.title, ch.titleEn), lang)}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={newLessonTitle}
                        onChange={(e) => setNewLessonTitle(e.target.value)}
                        placeholder={t('Tên bài học mới...', 'New lesson title...')}
                        style={fieldControlStyle}
                      />
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={handleSaveToWeb}
                    disabled={isSaving}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      height: 38,
                      borderRadius: 6,
                      border: '1px solid var(--accent)',
                      backgroundColor: 'var(--accent)',
                      color: 'var(--on-accent)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {isSaving ? (
                      <>
                        <Loader2 size={15} className="ai-spin" />
                        <span>{t('Đang lưu...', 'Saving...')}</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {destMode === 'append'
                            ? t('Bổ sung vào bài học', 'Append to Lesson')
                            : t('Tạo bài học & Mở ngay', 'Create Lesson & Open')}
                        </span>
                        <ArrowRight size={14} strokeWidth={1.75} />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
