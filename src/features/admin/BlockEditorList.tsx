import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Bug,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Columns2,
  Copy,
  FileText,
  FolderOpen,
  HelpCircle,
  Image as ImageIcon,
  Info,
  type LucideIcon,
  Plus,
  RefreshCw,
  Search,
  Table2,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { useStudyLanguage } from '../../i18n/LanguageContext';
import type {
  CalloutTone,
  LessonBlock,
  StudyLanguage,
  StudyResourceExt,
  StudyResourceFile,
} from '../../types/curriculum';
import { HoldToDeleteButton } from './HoldToDeleteButton';
import { detectVideoSourceLabel, parseTimestampLines } from './QuickAddModal';

export type LessonBlockType = LessonBlock['type'];

function makeBlockId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function formatTimestampLines(
  list?: { time: string; label: string; labelEn?: string }[],
  targetLang: StudyLanguage = 'vi'
): string {
  if (!list || list.length === 0) return '';
  if (targetLang === 'en') {
    const hasAnyEn = list.some((item) => Boolean(item.labelEn?.trim()));
    if (!hasAnyEn) return '';
    return list.map((item) => `${item.time} - ${item.labelEn ?? ''}`).join('\n');
  }
  return list.map((item) => `${item.time} - ${item.label}`).join('\n');
}

function updateOptionalStringArray(
  baseLength: number,
  currentEn: string[] | undefined,
  targetIdx: number,
  nextVal: string
): string[] | undefined {
  const next = Array.from({ length: baseLength }, (_, idx) =>
    idx === targetIdx ? nextVal : (currentEn?.[idx] ?? '')
  );
  return next.some((entry) => entry.trim().length > 0) ? next : undefined;
}

function updateOptionalMatrix(
  rowCount: number,
  colCount: number,
  currentEn: string[][] | undefined,
  targetRow: number,
  targetCol: number,
  nextVal: string
): string[][] | undefined {
  const next = Array.from({ length: rowCount }, (_, rIdx) =>
    Array.from({ length: colCount }, (__, cIdx) =>
      rIdx === targetRow && cIdx === targetCol
        ? nextVal
        : (currentEn?.[rIdx]?.[cIdx] ?? '')
    )
  );
  const hasAny = next.some((row) =>
    row.some((cell) => cell.trim().length > 0)
  );
  return hasAny ? next : undefined;
}

export interface BlockTypeMeta {
  type: LessonBlockType;
  label: string;
  labelEn: string;
  group: 'content' | 'interactive';
  icon: LucideIcon;
}

export const BLOCK_TYPE_CATALOG: BlockTypeMeta[] = [
  {
    type: 'prose',
    label: 'Văn bản & Hướng dẫn',
    labelEn: 'Prose & Concept Guide',
    group: 'content',
    icon: FileText,
  },
  {
    type: 'callout',
    label: 'Hộp ghi chú / Quy tắc',
    labelEn: 'Callout / Golden Rules',
    group: 'content',
    icon: Info,
  },
  {
    type: 'table',
    label: 'Bảng đối chiếu',
    labelEn: 'Reference Table',
    group: 'content',
    icon: Table2,
  },
  {
    type: 'code_sandbox',
    label: 'Code mẫu & Live Preview',
    labelEn: 'Code Sandbox & Preview',
    group: 'content',
    icon: Code2,
  },
  {
    type: 'comparison',
    label: 'So sánh Sai / Đúng',
    labelEn: 'Wrong / Right Comparison',
    group: 'content',
    icon: Columns2,
  },
  {
    type: 'image',
    label: 'Hình minh họa / Sơ đồ',
    labelEn: 'Diagram / Illustration',
    group: 'content',
    icon: ImageIcon,
  },
  {
    type: 'resources',
    label: 'Tài liệu gốc (PDF / Slide / Word)',
    labelEn: 'Study Files (PDF / Slides / Docs)',
    group: 'content',
    icon: FolderOpen,
  },
  {
    type: 'video',
    label: 'Video bài giảng',
    labelEn: 'Lecture Video',
    group: 'interactive',
    icon: Video,
  },
  {
    type: 'quiz',
    label: 'Trắc nghiệm củng cố',
    labelEn: 'Checkpoint Quiz',
    group: 'interactive',
    icon: HelpCircle,
  },
  {
    type: 'checklist',
    label: 'Checklist tự chấm',
    labelEn: 'Self-Check Checklist',
    group: 'interactive',
    icon: CheckSquare,
  },
  {
    type: 'bug_hunt',
    label: 'Đấu trường săn lỗi',
    labelEn: 'Bug-Hunt Challenge',
    group: 'interactive',
    icon: Bug,
  },
];

export function createDefaultBlock(type: LessonBlockType): LessonBlock {
  switch (type) {
    case 'prose':
      return {
        id: makeBlockId('prose'),
        type: 'prose',
        heading: 'Khái niệm trọng tâm',
        body: 'Nhập nội dung bài học tại đây. Hỗ trợ **in đậm**, `inline code`, cú pháp song ngữ {{Tiếng Việt | English}}, và danh sách bắt đầu bằng `- `.',
      };
    case 'callout':
      return {
        id: makeBlockId('callout'),
        type: 'callout',
        tone: 'rules',
        title: 'Quy tắc cần ghi nhớ',
        items: ['Điểm lưu ý quan trọng thứ nhất', 'Điểm lưu ý quan trọng thứ hai'],
      };
    case 'table':
      return {
        id: makeBlockId('tbl'),
        type: 'table',
        heading: 'Bảng tổng hợp nhanh',
        headers: ['Thành phần', 'Ý nghĩa', 'Ví dụ'],
        rows: [
          ['Thẻ <header>', 'Phần đầu trang hoặc khu vực', '<header>Logo</header>'],
          ['Thẻ <main>', 'Nội dung chính duy nhất của trang', '<main>Bài viết</main>'],
        ],
      };
    case 'code_sandbox':
      return {
        id: makeBlockId('code'),
        type: 'code_sandbox',
        filename: 'index.html',
        description: 'Ví dụ minh họa trực quan',
        language: 'html',
        livePreview: true,
        code: '<!DOCTYPE html>\n<html lang="vi">\n<head>\n  <meta charset="UTF-8" />\n  <title>Demo</title>\n</head>\n<body>\n  <h1>Xin chào FPT Study Hub</h1>\n</body>\n</html>',
      };
    case 'comparison':
      return {
        id: makeBlockId('cmp'),
        type: 'comparison',
        heading: 'Đối chiếu cách viết thường gặp',
        leftTitle: 'Cách viết dễ gây lỗi',
        leftVariant: 'wrong',
        leftCode: '<div class="title">Tiêu đề chính</div>',
        leftPoints: ['Thiếu ngữ nghĩa HTML5 cho công cụ tìm kiếm và trình đọc màn hình'],
        rightTitle: 'Cách viết chuẩn ngữ nghĩa',
        rightVariant: 'right',
        rightCode: '<h1>Tiêu đề chính</h1>',
        rightPoints: ['Rõ cấp độ phân cấp nội dung và chuẩn SEO / Accessibility'],
      };
    case 'image':
      return {
        id: makeBlockId('img'),
        type: 'image',
        src: '',
        alt: 'Sơ đồ minh họa kiến thức bài học',
        aspectHint: 'diagram',
      };
    case 'video':
      return {
        id: makeBlockId('vid'),
        type: 'video',
        title: 'Video bài giảng chi tiết',
        url: '',
        duration: '12:00',
        authorNote: 'Xem kỹ phần demo thực hành và ghi chú lại các bước chính.',
        timestamps: [
          { time: '00:30', label: 'Giới thiệu vấn đề cốt lõi' },
          { time: '04:15', label: 'Thực hành viết mã trực tiếp' },
        ],
      };
    case 'quiz':
      return {
        id: makeBlockId('quiz'),
        type: 'quiz',
        title: 'Câu hỏi kiểm tra nhanh',
        questions: [
          {
            id: makeBlockId('q'),
            prompt: 'Nhập câu hỏi ôn tập tại đây?',
            options: ['Phương án A', 'Phương án B', 'Phương án C', 'Phương án D'],
            correctIndex: 0,
            explanation: 'Giải thích vì sao phương án được chọn là đáp án chính xác.',
          },
        ],
      };
    case 'checklist':
      return {
        id: makeBlockId('chk'),
        type: 'checklist',
        title: 'Danh sách tự rà soát trước khi qua bài mới',
        items: [
          {
            id: makeBlockId('item'),
            text: 'Đã hiểu rõ khái niệm và tự gõ lại được ví dụ mẫu',
            hint: 'Không chỉ đọc lướt mã nguồn có sẵn',
          },
        ],
      };
    case 'bug_hunt':
      return {
        id: makeBlockId('bug'),
        type: 'bug_hunt',
        title: 'Thử thách phát hiện lỗi sai trong code',
        description:
          'Đọc kỹ đoạn code bên dưới và tìm ra nguyên nhân gây lỗi trước khi mở đáp án.',
        buggyCode: '<h1>Tiêu đề trang</h2>',
        bugs: [
          {
            id: makeBlockId('b'),
            lineHint: 'Dòng 1',
            issue: 'Thẻ mở <h1> nhưng thẻ đóng lại là </h2>',
            fix: 'Đổi thẻ đóng thành </h1> để khớp hoàn toàn với thẻ mở.',
          },
        ],
      };
    case 'resources':
      return {
        id: makeBlockId('res'),
        type: 'resources',
        title: 'Tài liệu gốc từ Documents\\Study',
        titleEn: 'Original Study Files',
        description:
          'Mở trực tiếp giáo trình PDF, slide bài giảng hoặc tệp thực hành gốc trên máy.',
        descriptionEn:
          'Preview original PDFs, lecture slides, or local source files.',
        files: [],
      };
  }
}

export function cloneLessonBlock(block: LessonBlock): LessonBlock {
  const cloned = JSON.parse(JSON.stringify(block)) as LessonBlock;
  cloned.id = makeBlockId(block.type);
  if (cloned.type === 'quiz') {
    cloned.questions = cloned.questions.map((q) => ({ ...q, id: makeBlockId('q') }));
  } else if (cloned.type === 'checklist') {
    cloned.items = cloned.items.map((it) => ({ ...it, id: makeBlockId('item') }));
  } else if (cloned.type === 'bug_hunt') {
    cloned.bugs = cloned.bugs.map((b) => ({ ...b, id: makeBlockId('b') }));
  } else if (cloned.type === 'resources') {
    cloned.files = cloned.files.map((f) => ({ ...f, id: makeBlockId('res') }));
  }
  return cloned;
}

function summarizeBlock(
  block: LessonBlock,
  editLang: StudyLanguage,
  t: (vi: string, en: string) => string,
  bi: (viText?: string, enText?: string) => string
): string {
  const pick = (vi?: string, en?: string) =>
    editLang === 'en' ? en?.trim() || bi(vi, en) : vi?.trim() || bi(vi, en);

  switch (block.type) {
    case 'prose':
      return (
        pick(block.heading, block.headingEn) ||
        pick(block.body, block.bodyEn).slice(0, 56) ||
        t('Khối văn bản trống', 'Empty prose block')
      );
    case 'callout':
      return `${pick(block.title, block.titleEn) || t('Hộp ghi chú', 'Callout')} (${
        block.items.length
      } ${t('ý', 'items')})`;
    case 'table':
      return `${
        pick(block.heading, block.headingEn) || t('Bảng dữ liệu', 'Table')
      } (${block.headers.length} ${t('cột', 'cols')} × ${block.rows.length} ${t(
        'dòng',
        'rows'
      )})`;
    case 'code_sandbox':
      return `${block.filename} · ${block.language.toUpperCase()}${
        block.livePreview ? ' · Live Preview' : ''
      }`;
    case 'comparison':
      return (
        pick(block.heading, block.headingEn) ||
        `${pick(block.leftTitle, block.leftTitleEn)} ↔ ${pick(
          block.rightTitle,
          block.rightTitleEn
        )}`
      );
    case 'image':
      return (
        pick(block.alt, block.altEn) || t('Hình ảnh minh họa', 'Illustration')
      );
    case 'video':
      return (
        pick(block.title, block.titleEn) ||
        block.url ||
        t('Chưa gắn liên kết video', 'No video URL yet')
      );
    case 'quiz':
      return `${pick(block.title, block.titleEn)} (${
        block.questions.length
      } ${t('câu hỏi', 'questions')})`;
    case 'checklist':
      return `${pick(block.title, block.titleEn)} (${block.items.length} ${t(
        'mục',
        'items'
      )})`;
    case 'bug_hunt':
      return `${pick(block.title, block.titleEn)} (${block.bugs.length} ${t(
        'lỗi cần săn',
        'bugs'
      )})`;
    case 'resources':
      return `${
        pick(block.title, block.titleEn) ||
        t('Tài liệu gốc', 'Original Study Files')
      } (${block.files.length} ${t(
        'tệp',
        block.files.length === 1 ? 'file' : 'files'
      )})`;
  }
}

interface VideoTimestampsEditorProps {
  blockId: string;
  editLang: StudyLanguage;
  timestamps?: { time: string; label: string; labelEn?: string }[];
  onChange: (
    next: { time: string; label: string; labelEn?: string }[] | undefined
  ) => void;
}

const VideoTimestampsEditor: React.FC<VideoTimestampsEditorProps> = ({
  blockId,
  editLang,
  timestamps,
  onChange,
}) => {
  const { t } = useStudyLanguage();
  const [raw, setRaw] = useState(() =>
    formatTimestampLines(timestamps, editLang)
  );

  useEffect(() => {
    setRaw(formatTimestampLines(timestamps, editLang));
    // Re-sync local textarea draft when switching block ID or authoring language tab
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blockId, editLang]);

  const parsedCount =
    raw.trim().length > 0
      ? parseTimestampLines(raw).length
      : editLang === 'en'
      ? timestamps?.filter((ts) => Boolean(ts.labelEn?.trim())).length ?? 0
      : timestamps?.length ?? 0;

  const viPlaceholderPreview = formatTimestampLines(timestamps, 'vi');

  return (
    <div className="adm-field">
      <div className="adm-label-row">
        <label htmlFor={`vid-ts-${blockId}`} className="adm-label">
          {editLang === 'en'
            ? t(
                'Mốc thời gian bài giảng — EN (VI) (mỗi dòng: 02:15 - English label)',
                'Lecture Timestamps — EN (VI) (each line: 02:15 - English label)'
              )
            : t(
                'Mốc thời gian bài giảng (mỗi dòng: 02:15 - Giải thích thẻ head)',
                'Lecture Timestamps — VI (EN) (each line: 02:15 - Topic label)'
              )}
        </label>
        <span className="adm-badge tabular-nums">
          <Clock size={12} strokeWidth={1.75} />
          <span>
            {parsedCount} {t('mốc', 'markers')}
          </span>
        </span>
      </div>
      <textarea
        id={`vid-ts-${blockId}`}
        rows={3}
        className="adm-textarea adm-input--mono"
        placeholder={
          editLang === 'en'
            ? viPlaceholderPreview ||
              '00:45 - Introduction & problem statement (Khởi động và đặt vấn đề)\n03:15 - Head tag & charset (Giải thích thẻ head và charset)'
            : '00:45 - Khởi động và đặt vấn đề (Introduction)\n03:15 - Giải thích thẻ head và charset (Head & Charset)'
        }
        value={raw}
        onChange={(e) => {
          const val = e.target.value;
          setRaw(val);

          if (editLang === 'en') {
            if (!val.trim()) {
              if (!timestamps || timestamps.length === 0) {
                onChange(undefined);
              } else {
                onChange(
                  timestamps.map(({ time, label }) => ({ time, label }))
                );
              }
              return;
            }
            const parsedEn = parseTimestampLines(val);
            if (!timestamps || timestamps.length === 0) {
              onChange(
                parsedEn.map((p) => ({
                  time: p.time,
                  label: p.label,
                  labelEn: p.label,
                }))
              );
              return;
            }
            const merged = timestamps.map((existing, idx) => {
              const matched =
                parsedEn.find((p) => p.time === existing.time)?.label ??
                parsedEn[idx]?.label;
              return matched
                ? { time: existing.time, label: existing.label, labelEn: matched }
                : { time: existing.time, label: existing.label };
            });
            if (parsedEn.length > timestamps.length) {
              for (let k = timestamps.length; k < parsedEn.length; k += 1) {
                merged.push({
                  time: parsedEn[k].time,
                  label: parsedEn[k].label,
                  labelEn: parsedEn[k].label,
                });
              }
            }
            onChange(merged);
            return;
          }

          const parsedVi = parseTimestampLines(val);
          if (parsedVi.length === 0) {
            onChange(undefined);
            return;
          }
          const mergedVi = parsedVi.map((item, idx) => {
            const preservedEn =
              timestamps?.find((prev) => prev.time === item.time)?.labelEn ??
              timestamps?.[idx]?.labelEn;
            return preservedEn
              ? { time: item.time, label: item.label, labelEn: preservedEn }
              : { time: item.time, label: item.label };
          });
          onChange(mergedVi);
        }}
      />
    </div>
  );
};

interface StudyTreeApiItem {
  relativePath: string;
  name: string;
  folder: string;
  ext: string;
  sizeBytes: number;
  sizeLabel: string;
}

function mapApiExtToResourceExt(ext: string): StudyResourceExt {
  const clean = ext.toLowerCase().replace(/^\./, '');
  if (clean === 'pdf') return 'pdf';
  if (clean === 'pptx' || clean === 'ppt') return 'pptx';
  if (clean === 'docx' || clean === 'doc') return 'docx';
  if (clean === 'md') return 'md';
  if (clean === 'txt') return 'txt';
  return 'code';
}

interface StudyVaultFilePickerProps {
  attachedPaths: Set<string>;
  onPick: (file: StudyResourceFile) => void;
}

const StudyVaultFilePicker: React.FC<StudyVaultFilePickerProps> = ({
  attachedPaths,
  onPick,
}) => {
  const { t } = useStudyLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<StudyTreeApiItem[] | null>(null);
  const [query, setQuery] = useState('');
  const [extFilter, setExtFilter] = useState<'all' | StudyResourceExt>('all');

  const fetchTree = async (refresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        refresh ? '/api/study-tree?refresh=1' : '/api/study-tree'
      );
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        ok?: boolean;
        files?: StudyTreeApiItem[];
        error?: string;
      };
      if (data.ok === false || !Array.isArray(data.files)) {
        throw new Error(data.error || 'Invalid /api/study-tree response');
      }
      setItems(data.files);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && items === null && !loading) {
      void fetchTree(false);
    }
  }, [isOpen, items, loading]);

  const filtered = useMemoFilter(items, query, extFilter);

  return (
    <div className="adm-vault-picker">
      <div className="adm-vault-picker-bar">
        <button
          type="button"
          className="adm-btn adm-btn--secondary adm-btn--sm"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <FolderOpen size={14} strokeWidth={1.75} />
          <span>
            {isOpen
              ? t(
                  'Ẩn bộ chọn kho Documents\\Study',
                  'Hide Documents\\Study Picker'
                )
              : t(
                  'Chọn từ kho Documents\\Study',
                  'Pick from Documents\\Study Vault'
                )}
          </span>
        </button>

        {isOpen && (
          <button
            type="button"
            className="adm-btn adm-btn--secondary adm-btn--sm"
            disabled={loading}
            onClick={() => void fetchTree(true)}
          >
            <RefreshCw size={13.5} strokeWidth={1.75} />
            <span>{t('Quét lại', 'Rescan')}</span>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="adm-vault-drawer">
          <div className="adm-vault-controls">
            <div className="adm-vault-search-wrap">
              <Search size={14} strokeWidth={1.75} className="adm-vault-search-icon" />
              <input
                type="text"
                className="adm-input adm-input--compact adm-vault-search-input"
                placeholder={t(
                  'Tìm theo tên tệp, môn học (vd: PRO192, Polymorphism, .pdf)...',
                  'Filter by filename, course (e.g. PRO192, Polymorphism, .pdf)...'
                )}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="adm-vault-ext-pills" role="group" aria-label={t('Lọc định dạng', 'Filter extension')}>
              {(['all', 'pdf', 'pptx', 'docx', 'md', 'code', 'txt'] as const).map(
                (kind) => (
                  <button
                    key={kind}
                    type="button"
                    className="adm-vault-pill"
                    data-active={extFilter === kind ? 'true' : 'false'}
                    onClick={() => setExtFilter(kind)}
                  >
                    {kind === 'all' ? t('Tất cả', 'All') : kind.toUpperCase()}
                  </button>
                )
              )}
            </div>
          </div>

          {loading && !items ? (
            <p className="adm-vault-msg">
              {t('Đang quét thư mục Documents\\Study...', 'Scanning Documents\\Study...')}
            </p>
          ) : error ? (
            <p className="adm-vault-msg adm-vault-msg--error">
              {t('Không tải được danh sách tệp', 'Failed to load study tree')}: {error}
            </p>
          ) : filtered.length === 0 ? (
            <p className="adm-vault-msg">
              {t('Không tìm thấy tệp phù hợp.', 'No matching files found.')}
            </p>
          ) : (
            <ul className="adm-vault-results">
              {filtered.slice(0, 80).map((item) => {
                const already = attachedPaths.has(item.relativePath);
                const mappedExt = mapApiExtToResourceExt(item.ext);
                return (
                  <li key={item.relativePath} className="adm-vault-result-row">
                    <button
                      type="button"
                      className="adm-vault-result-btn"
                      disabled={already}
                      onClick={() =>
                        onPick({
                          id: makeBlockId('res'),
                          label: item.name.replace(/\.[^.]+$/, ''),
                          relativePath: item.relativePath,
                          ext: mappedExt,
                          sizeLabel: item.sizeLabel || undefined,
                        })
                      }
                    >
                      <span className="adm-vault-ext">{mappedExt.toUpperCase()}</span>
                      <span className="adm-vault-result-meta">
                        <span className="adm-vault-result-name">{item.name}</span>
                        <span className="adm-vault-result-path">{item.relativePath}</span>
                      </span>
                      <span className="adm-vault-result-size tabular-nums">
                        {already ? t('Đã gắn', 'Added') : item.sizeLabel}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          {items && filtered.length > 80 && (
            <p className="adm-vault-msg">
              {t(
                `Đang hiển thị 80 / ${filtered.length} tệp — gõ thêm từ khóa để thu hẹp.`,
                `Showing 80 of ${filtered.length} files — type more to narrow down.`
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

function useMemoFilter(
  items: StudyTreeApiItem[] | null,
  query: string,
  extFilter: 'all' | StudyResourceExt
): StudyTreeApiItem[] {
  if (!items) return [];
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (extFilter !== 'all' && mapApiExtToResourceExt(item.ext) !== extFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.relativePath.toLowerCase().includes(q) ||
      item.folder.toLowerCase().includes(q)
    );
  });
}

export interface BlockEditorListProps {
  blocks: LessonBlock[];
  editLang?: StudyLanguage;
  onChangeBlocks: (nextBlocks: LessonBlock[]) => void;
}

export const BlockEditorList: React.FC<BlockEditorListProps> = ({
  blocks,
  editLang = 'vi',
  onChangeBlocks,
}) => {
  const { t, bi } = useStudyLanguage();
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});
  const isEnMode = editLang === 'en';

  const toggleCollapse = (blockId: string) => {
    setCollapsedMap((prev) => ({ ...prev, [blockId]: !prev[blockId] }));
  };

  const updateBlockAt = (index: number, nextBlock: LessonBlock) => {
    const copy = [...blocks];
    copy[index] = nextBlock;
    onChangeBlocks(copy);
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onChangeBlocks(copy);
  };

  const duplicateBlockAt = (index: number) => {
    const cloned = cloneLessonBlock(blocks[index]);
    const copy = [...blocks];
    copy.splice(index + 1, 0, cloned);
    onChangeBlocks(copy);
  };

  const deleteBlockAt = (index: number) => {
    onChangeBlocks(blocks.filter((_, idx) => idx !== index));
  };

  const appendNewBlock = (type: LessonBlockType) => {
    const created = createDefaultBlock(type);
    onChangeBlocks([...blocks, created]);
  };

  const handleImageFileUpload = (
    index: number,
    block: Extract<LessonBlock, { type: 'image' }>,
    file: File | undefined
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageErrorMap((prev) => ({ ...prev, [block.id]: false }));
        updateBlockAt(index, {
          ...block,
          src: reader.result,
          alt: block.alt.trim() || file.name.replace(/\.[^.]+$/, ''),
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const contentCatalog = BLOCK_TYPE_CATALOG.filter(
    (item) => item.group === 'content'
  );
  const interactiveCatalog = BLOCK_TYPE_CATALOG.filter(
    (item) => item.group === 'interactive'
  );

  return (
    <div className="adm-block-list-wrap">
      {blocks.length === 0 ? (
        <div className="adm-empty-state">
          <FileText size={24} strokeWidth={1.75} className="adm-empty-icon" />
          <h4 className="adm-empty-title">
            {t(
              'Bài học này chưa có khối nội dung nào',
              'This lesson has no content blocks yet'
            )}
          </h4>
          <p className="adm-empty-desc">
            {t(
              'Chọn một trong 11 định dạng học liệu bên dưới để bắt đầu biên soạn lý thuyết, tài liệu gốc PDF/Slide, video bài giảng hoặc câu hỏi trắc nghiệm củng cố.',
              'Pick one of the 11 block formats below to author theory notes, original PDF/Slide files, lecture videos, or interactive checkpoint quizzes.'
            )}
          </p>
        </div>
      ) : (
        <div className="adm-blocks-stack">
          {blocks.map((block, index) => {
            const meta =
              BLOCK_TYPE_CATALOG.find((m) => m.type === block.type) ??
              BLOCK_TYPE_CATALOG[0];
            const IconComp = meta.icon;
            const metaLabel = t(meta.label, meta.labelEn);
            const isCollapsed = Boolean(collapsedMap[block.id]);

            return (
              <article
                key={block.id}
                className="adm-block-card"
                data-block-type={block.type}
              >
                <header className="adm-block-header">
                  <button
                    type="button"
                    className="adm-block-toggle-btn"
                    onClick={() => toggleCollapse(block.id)}
                    aria-expanded={!isCollapsed}
                  >
                    <span className="adm-block-index tabular-nums">
                      #{index + 1}
                    </span>
                    <span className="adm-block-type-pill" data-group={meta.group}>
                      <IconComp size={13.5} strokeWidth={1.75} />
                      <span>{metaLabel}</span>
                    </span>
                    {isEnMode && <span className="adm-lang-tag">EN (VI)</span>}
                    <span className="adm-block-summary">
                      {summarizeBlock(block, editLang, t, bi)}
                    </span>
                  </button>

                  <div className="adm-block-actions">
                    <button
                      type="button"
                      className="adm-icon-btn adm-icon-btn--sm"
                      aria-label={t('Di chuyển khối lên trên', 'Move block up')}
                      title={t('Di chuyển lên', 'Move up')}
                      disabled={index === 0}
                      onClick={() => moveBlock(index, -1)}
                    >
                      <ArrowUp size={14} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="adm-icon-btn adm-icon-btn--sm"
                      aria-label={t(
                        'Di chuyển khối xuống dưới',
                        'Move block down'
                      )}
                      title={t('Di chuyển xuống', 'Move down')}
                      disabled={index === blocks.length - 1}
                      onClick={() => moveBlock(index, 1)}
                    >
                      <ArrowDown size={14} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="adm-icon-btn adm-icon-btn--sm"
                      aria-label={t(
                        'Nhân bản khối nội dung này',
                        'Duplicate this block'
                      )}
                      title={t('Nhân bản khối', 'Duplicate block')}
                      onClick={() => duplicateBlockAt(index)}
                    >
                      <Copy size={14} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="adm-icon-btn adm-icon-btn--sm"
                      aria-label={
                        isCollapsed
                          ? t('Mở rộng khối', 'Expand block')
                          : t('Thu gọn khối', 'Collapse block')
                      }
                      title={
                        isCollapsed
                          ? t('Mở rộng', 'Expand')
                          : t('Thu gọn', 'Collapse')
                      }
                      onClick={() => toggleCollapse(block.id)}
                    >
                      {isCollapsed ? (
                        <ChevronDown size={15} strokeWidth={1.75} />
                      ) : (
                        <ChevronUp size={15} strokeWidth={1.75} />
                      )}
                    </button>
                    <HoldToDeleteButton
                      size="sm"
                      label={t('Giữ để xóa', 'Hold to Delete')}
                      ariaLabel={t(
                        `Giữ để xóa khối ${metaLabel} số ${index + 1}`,
                        `Hold to delete ${metaLabel} block #${index + 1}`
                      )}
                      onConfirmDelete={() => deleteBlockAt(index)}
                    />
                  </div>
                </header>

                {!isCollapsed && (
                  <div className="adm-block-body">
                    {/* 1. PROSE BLOCK */}
                    {block.type === 'prose' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`prose-h-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Tiêu đề đoạn — EN (VI) (tùy chọn)',
                                    'Section Heading — EN (VI) (optional)'
                                  )
                                : t(
                                    'Tiêu đề đoạn (tùy chọn)',
                                    'Section Heading — VI (EN) (optional)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`prose-h-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode
                                ? block.heading ||
                                  'e.g. 1. Standard HTML5 Document Structure (Cấu trúc tài liệu chuẩn HTML5)'
                                : t(
                                    'VD: 1. Cấu trúc tài liệu chuẩn HTML5',
                                    'e.g. 1. Cấu trúc tài liệu chuẩn HTML5 (Standard HTML5 Structure)'
                                  )
                            }
                            value={
                              isEnMode
                                ? (block.headingEn ?? '')
                                : (block.heading ?? '')
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      headingEn: e.target.value || undefined,
                                    }
                                  : {
                                      ...block,
                                      heading: e.target.value || undefined,
                                    }
                              )
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`prose-b-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Nội dung văn bản — EN (VI)',
                                    'Prose Body — EN (VI)'
                                  )
                                : t(
                                    'Nội dung văn bản',
                                    'Prose Body — VI (EN)'
                                  )}
                            </label>
                            <span className="adm-hint-inline">
                              {t(
                                'Hỗ trợ {{VI | EN}}, `- ` danh sách, `code`, **in đậm**',
                                'Supports {{VI | EN}}, `- ` bullets, `code`, **bold**'
                              )}
                            </span>
                          </div>
                          <textarea
                            id={`prose-b-${block.id}`}
                            rows={5}
                            className="adm-textarea"
                            placeholder={
                              isEnMode
                                ? block.body ||
                                  'Write English prose with (dịch nghĩa Tiếng Việt) in parentheses...'
                                : t(
                                    'Nhập văn bản Tiếng Việt kèm (English term) hoặc {{Tiếng Việt | English}}...',
                                    'Write Vietnamese prose with (English term) or {{Tiếng Việt | English}}...'
                                  )
                            }
                            value={isEnMode ? (block.bodyEn ?? '') : block.body}
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      bodyEn: e.target.value || undefined,
                                    }
                                  : { ...block, body: e.target.value }
                              )
                            }
                          />
                        </div>
                      </div>
                    )}

                    {/* 2. CALLOUT BLOCK */}
                    {block.type === 'callout' && (
                      <div className="adm-field-stack">
                        <div className="adm-grid-2">
                          <div className="adm-field">
                            <label
                              htmlFor={`cal-tone-${block.id}`}
                              className="adm-label"
                            >
                              {t('Loại hộp ghi chú', 'Callout Tone')}
                            </label>
                            <select
                              id={`cal-tone-${block.id}`}
                              className="adm-select"
                              value={block.tone}
                              onChange={(e) =>
                                updateBlockAt(index, {
                                  ...block,
                                  tone: e.target.value as CalloutTone,
                                })
                              }
                            >
                              <option value="info">
                                {t(
                                  'Thông tin nền tảng (Info)',
                                  'Core Information (Info)'
                                )}
                              </option>
                              <option value="tip">
                                {t(
                                  'Mẹo thực hành nhanh (Tip)',
                                  'Practical Tip (Tip)'
                                )}
                              </option>
                              <option value="warning">
                                {t(
                                  'Cảnh báo lỗi sai (Warning)',
                                  'Common Pitfall (Warning)'
                                )}
                              </option>
                              <option value="rules">
                                {t(
                                  'Quy tắc vàng (Rules)',
                                  'Golden Rules (Rules)'
                                )}
                              </option>
                            </select>
                          </div>
                          <div className="adm-field">
                            <div className="adm-label-row">
                              <label
                                htmlFor={`cal-title-${block.id}`}
                                className="adm-label"
                              >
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
                              {isEnMode && (
                                <span className="adm-lang-tag">EN (VI)</span>
                              )}
                            </div>
                            <input
                              id={`cal-title-${block.id}`}
                              type="text"
                              className="adm-input"
                              placeholder={
                                isEnMode
                                  ? block.title ||
                                    'Key Rules to Remember (Quy tắc cần ghi nhớ)'
                                  : undefined
                              }
                              value={
                                isEnMode ? (block.titleEn ?? '') : block.title
                              }
                              onChange={(e) =>
                                updateBlockAt(
                                  index,
                                  isEnMode
                                    ? {
                                        ...block,
                                        titleEn: e.target.value || undefined,
                                      }
                                    : { ...block, title: e.target.value }
                                )
                              }
                            />
                          </div>
                        </div>

                        <div className="adm-field">
                          <span className="adm-label">
                            {isEnMode
                              ? t(
                                  'Danh sách các ý trong hộp ghi chú — EN (VI)',
                                  'Callout Bullet Items — EN (VI)'
                                )
                              : t(
                                  'Danh sách các ý trong hộp ghi chú',
                                  'Callout Bullet Items — VI (EN)'
                                )}
                          </span>
                          <div className="adm-list-rows">
                            {block.items.map((item, itemIdx) => (
                              <div
                                key={`${block.id}-item-${itemIdx}`}
                                className="adm-inline-row"
                              >
                                <span className="adm-row-num tabular-nums">
                                  {itemIdx + 1}.
                                </span>
                                <input
                                  type="text"
                                  className="adm-input"
                                  aria-label={t(
                                    `Ý ghi chú ${itemIdx + 1}`,
                                    `Callout item ${itemIdx + 1}`
                                  )}
                                  placeholder={
                                    isEnMode
                                      ? item ||
                                        'Enter English point (kèm dịch Tiếng Việt)...'
                                      : undefined
                                  }
                                  value={
                                    isEnMode
                                      ? (block.itemsEn?.[itemIdx] ?? '')
                                      : item
                                  }
                                  onChange={(e) => {
                                    if (isEnMode) {
                                      updateBlockAt(index, {
                                        ...block,
                                        itemsEn: updateOptionalStringArray(
                                          block.items.length,
                                          block.itemsEn,
                                          itemIdx,
                                          e.target.value
                                        ),
                                      });
                                    } else {
                                      const nextItems = [...block.items];
                                      nextItems[itemIdx] = e.target.value;
                                      updateBlockAt(index, {
                                        ...block,
                                        items: nextItems,
                                      });
                                    }
                                  }}
                                />
                                <button
                                  type="button"
                                  className="adm-icon-btn adm-icon-btn--sm"
                                  aria-label={t(
                                    `Xóa ý số ${itemIdx + 1}`,
                                    `Remove item #${itemIdx + 1}`
                                  )}
                                  disabled={block.items.length <= 1}
                                  onClick={() => {
                                    const nextItems = block.items.filter(
                                      (_, idx) => idx !== itemIdx
                                    );
                                    const nextItemsEn = block.itemsEn
                                      ? block.itemsEn.filter(
                                          (_, idx) => idx !== itemIdx
                                        )
                                      : undefined;
                                    updateBlockAt(index, {
                                      ...block,
                                      items: nextItems,
                                      itemsEn:
                                        nextItemsEn &&
                                        nextItemsEn.some(
                                          (s) => s.trim().length > 0
                                        )
                                          ? nextItemsEn
                                          : undefined,
                                    });
                                  }}
                                >
                                  <Trash2 size={13.5} strokeWidth={1.75} />
                                </button>
                              </div>
                            ))}
                          </div>
                          <button
                            type="button"
                            className="adm-btn adm-btn--secondary adm-btn--sm"
                            onClick={() =>
                              updateBlockAt(index, {
                                ...block,
                                items: [...block.items, ''],
                                ...(block.itemsEn
                                  ? { itemsEn: [...block.itemsEn, ''] }
                                  : {}),
                              })
                            }
                          >
                            <Plus size={14} strokeWidth={1.75} />
                            <span>
                              {t('Thêm dòng ghi chú', 'Add Callout Item')}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* 3. TABLE BLOCK */}
                    {block.type === 'table' && (
                      <div className="adm-field-stack">
                        <div className="adm-label-row">
                          <div className="adm-field adm-field--grow">
                            <div className="adm-label-row">
                              <label
                                htmlFor={`tbl-h-${block.id}`}
                                className="adm-label"
                              >
                                {isEnMode
                                  ? t(
                                      'Tiêu đề bảng — EN (VI) (tùy chọn)',
                                      'Table Heading — EN (VI) (optional)'
                                    )
                                  : t(
                                      'Tiêu đề bảng (tùy chọn)',
                                      'Table Heading — VI (EN) (optional)'
                                    )}
                              </label>
                              {isEnMode && (
                                <span className="adm-lang-tag">EN (VI)</span>
                              )}
                            </div>
                            <input
                              id={`tbl-h-${block.id}`}
                              type="text"
                              className="adm-input"
                              placeholder={
                                isEnMode
                                  ? block.heading ||
                                    'e.g. Text Formatting Tags Reference (Bảng tổng hợp các thẻ định dạng)'
                                  : t(
                                      'VD: Bảng tổng hợp các thẻ định dạng văn bản',
                                      'e.g. Bảng tổng hợp các thẻ định dạng (Text Formatting Tags)'
                                    )
                              }
                              value={
                                isEnMode
                                  ? (block.headingEn ?? '')
                                  : (block.heading ?? '')
                              }
                              onChange={(e) =>
                                updateBlockAt(
                                  index,
                                  isEnMode
                                    ? {
                                        ...block,
                                        headingEn: e.target.value || undefined,
                                      }
                                    : {
                                        ...block,
                                        heading: e.target.value || undefined,
                                      }
                                )
                              }
                            />
                          </div>
                        </div>

                        <div className="adm-table-toolbar">
                          <span className="adm-label tabular-nums">
                            {t('Cấu trúc bảng:', 'Table structure:')}{' '}
                            {block.headers.length} {t('cột', 'columns')} ×{' '}
                            {block.rows.length} {t('dòng', 'rows')}
                          </span>
                          <div className="adm-inline-actions">
                            <button
                              type="button"
                              className="adm-btn adm-btn--secondary adm-btn--sm"
                              onClick={() => {
                                const nextColNum = block.headers.length + 1;
                                updateBlockAt(index, {
                                  ...block,
                                  headers: [
                                    ...block.headers,
                                    `Cột ${nextColNum}`,
                                  ],
                                  ...(block.headersEn
                                    ? {
                                        headersEn: [
                                          ...block.headersEn,
                                          `Column ${nextColNum}`,
                                        ],
                                      }
                                    : {}),
                                  rows: block.rows.map((r) => [...r, '']),
                                  ...(block.rowsEn
                                    ? {
                                        rowsEn: block.rowsEn.map((r) => [
                                          ...r,
                                          '',
                                        ]),
                                      }
                                    : {}),
                                });
                              }}
                            >
                              <Plus size={13.5} strokeWidth={1.75} />
                              <span>{t('Thêm cột', 'Add Column')}</span>
                            </button>
                            <button
                              type="button"
                              className="adm-btn adm-btn--secondary adm-btn--sm"
                              onClick={() => {
                                const emptyRow = block.headers.map(() => '');
                                updateBlockAt(index, {
                                  ...block,
                                  rows: [...block.rows, emptyRow],
                                  ...(block.rowsEn
                                    ? { rowsEn: [...block.rowsEn, emptyRow] }
                                    : {}),
                                });
                              }}
                            >
                              <Plus size={13.5} strokeWidth={1.75} />
                              <span>{t('Thêm dòng', 'Add Row')}</span>
                            </button>
                          </div>
                        </div>

                        <div className="adm-table-scroll">
                          <table className="adm-edit-table">
                            <thead>
                              <tr>
                                {block.headers.map((header, colIdx) => (
                                  <th key={`${block.id}-col-${colIdx}`}>
                                    <div className="adm-th-cell">
                                      <input
                                        type="text"
                                        aria-label={t(
                                          `Tiêu đề cột ${colIdx + 1}`,
                                          `Column ${colIdx + 1} header`
                                        )}
                                        className="adm-input adm-input--compact adm-input--strong"
                                        placeholder={
                                          isEnMode
                                            ? header || `Column ${colIdx + 1}`
                                            : undefined
                                        }
                                        value={
                                          isEnMode
                                            ? (block.headersEn?.[colIdx] ?? '')
                                            : header
                                        }
                                        onChange={(e) => {
                                          if (isEnMode) {
                                            updateBlockAt(index, {
                                              ...block,
                                              headersEn:
                                                updateOptionalStringArray(
                                                  block.headers.length,
                                                  block.headersEn,
                                                  colIdx,
                                                  e.target.value
                                                ),
                                            });
                                          } else {
                                            const nextHeaders = [
                                              ...block.headers,
                                            ];
                                            nextHeaders[colIdx] = e.target.value;
                                            updateBlockAt(index, {
                                              ...block,
                                              headers: nextHeaders,
                                            });
                                          }
                                        }}
                                      />
                                      {block.headers.length > 1 && (
                                        <button
                                          type="button"
                                          className="adm-icon-btn adm-icon-btn--xs"
                                          title={t(
                                            `Xóa cột ${colIdx + 1}`,
                                            `Delete column ${colIdx + 1}`
                                          )}
                                          aria-label={t(
                                            `Xóa cột ${colIdx + 1}`,
                                            `Delete column ${colIdx + 1}`
                                          )}
                                          onClick={() => {
                                            const nextHeadersEn =
                                              block.headersEn?.filter(
                                                (_, idx) => idx !== colIdx
                                              );
                                            const nextRowsEn =
                                              block.rowsEn?.map((r) =>
                                                r.filter(
                                                  (_, idx) => idx !== colIdx
                                                )
                                              );
                                            updateBlockAt(index, {
                                              ...block,
                                              headers: block.headers.filter(
                                                (_, idx) => idx !== colIdx
                                              ),
                                              headersEn:
                                                nextHeadersEn &&
                                                nextHeadersEn.some(
                                                  (s) => s.trim().length > 0
                                                )
                                                  ? nextHeadersEn
                                                  : undefined,
                                              rows: block.rows.map((r) =>
                                                r.filter(
                                                  (_, idx) => idx !== colIdx
                                                )
                                              ),
                                              rowsEn:
                                                nextRowsEn &&
                                                nextRowsEn.some((r) =>
                                                  r.some(
                                                    (c) => c.trim().length > 0
                                                  )
                                                )
                                                  ? nextRowsEn
                                                  : undefined,
                                            });
                                          }}
                                        >
                                          <Trash2 size={12} strokeWidth={1.75} />
                                        </button>
                                      )}
                                    </div>
                                  </th>
                                ))}
                                <th
                                  className="adm-th-action"
                                  aria-label={t('Thao tác dòng', 'Row actions')}
                                />
                              </tr>
                            </thead>
                            <tbody>
                              {block.rows.map((row, rowIdx) => (
                                <tr key={`${block.id}-row-${rowIdx}`}>
                                  {block.headers.map((_, colIdx) => (
                                    <td
                                      key={`${block.id}-cell-${rowIdx}-${colIdx}`}
                                    >
                                      <input
                                        type="text"
                                        aria-label={t(
                                          `Ô dòng ${rowIdx + 1} cột ${colIdx + 1}`,
                                          `Row ${rowIdx + 1} column ${colIdx + 1}`
                                        )}
                                        className="adm-input adm-input--compact"
                                        placeholder={
                                          isEnMode
                                            ? row[colIdx] || undefined
                                            : undefined
                                        }
                                        value={
                                          isEnMode
                                            ? (block.rowsEn?.[rowIdx]?.[
                                                colIdx
                                              ] ?? '')
                                            : (row[colIdx] ?? '')
                                        }
                                        onChange={(e) => {
                                          if (isEnMode) {
                                            updateBlockAt(index, {
                                              ...block,
                                              rowsEn: updateOptionalMatrix(
                                                block.rows.length,
                                                block.headers.length,
                                                block.rowsEn,
                                                rowIdx,
                                                colIdx,
                                                e.target.value
                                              ),
                                            });
                                          } else {
                                            const nextRows = block.rows.map(
                                              (r, rIdx) => {
                                                if (rIdx !== rowIdx) return r;
                                                const padded =
                                                  block.headers.map(
                                                    (__, cI) => r[cI] ?? ''
                                                  );
                                                padded[colIdx] = e.target.value;
                                                return padded;
                                              }
                                            );
                                            updateBlockAt(index, {
                                              ...block,
                                              rows: nextRows,
                                            });
                                          }
                                        }}
                                      />
                                    </td>
                                  ))}
                                  <td className="adm-td-action">
                                    <button
                                      type="button"
                                      className="adm-icon-btn adm-icon-btn--xs"
                                      aria-label={t(
                                        `Xóa dòng ${rowIdx + 1}`,
                                        `Delete row ${rowIdx + 1}`
                                      )}
                                      disabled={block.rows.length <= 1}
                                      onClick={() => {
                                        const nextRowsEn = block.rowsEn?.filter(
                                          (_, idx) => idx !== rowIdx
                                        );
                                        updateBlockAt(index, {
                                          ...block,
                                          rows: block.rows.filter(
                                            (_, idx) => idx !== rowIdx
                                          ),
                                          rowsEn:
                                            nextRowsEn &&
                                            nextRowsEn.some((r) =>
                                              r.some((c) => c.trim().length > 0)
                                            )
                                              ? nextRowsEn
                                              : undefined,
                                        });
                                      }}
                                    >
                                      <Trash2 size={13} strokeWidth={1.75} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* 4. CODE SANDBOX BLOCK */}
                    {block.type === 'code_sandbox' && (
                      <div className="adm-field-stack">
                        <div className="adm-grid-3">
                          <div className="adm-field">
                            <label
                              htmlFor={`cs-file-${block.id}`}
                              className="adm-label"
                            >
                              {t('Tên tệp', 'Filename')}
                            </label>
                            <input
                              id={`cs-file-${block.id}`}
                              type="text"
                              className="adm-input adm-input--mono"
                              value={block.filename}
                              onChange={(e) =>
                                updateBlockAt(index, {
                                  ...block,
                                  filename: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div className="adm-field">
                            <label
                              htmlFor={`cs-lang-${block.id}`}
                              className="adm-label"
                            >
                              {t('Ngôn ngữ lập trình', 'Programming Language')}
                            </label>
                            <select
                              id={`cs-lang-${block.id}`}
                              className="adm-select"
                              value={block.language}
                              onChange={(e) =>
                                updateBlockAt(index, {
                                  ...block,
                                  language: e.target.value as Extract<
                                    LessonBlock,
                                    { type: 'code_sandbox' }
                                  >['language'],
                                })
                              }
                            >
                              <option value="html">HTML5</option>
                              <option value="css">CSS3</option>
                              <option value="javascript">JavaScript</option>
                              <option value="java">Java</option>
                              <option value="sql">SQL</option>
                              <option value="c">C</option>
                            </select>
                          </div>
                          <div className="adm-field adm-field--checkbox-align">
                            <label className="adm-checkbox-row">
                              <input
                                type="checkbox"
                                checked={Boolean(block.livePreview)}
                                onChange={(e) =>
                                  updateBlockAt(index, {
                                    ...block,
                                    livePreview: e.target.checked,
                                  })
                                }
                              />
                              <span>
                                {t(
                                  'Bật khung Live Preview',
                                  'Enable Live Preview'
                                )}
                              </span>
                            </label>
                          </div>
                        </div>

                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`cs-desc-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Mô tả đoạn code — EN (VI) (tùy chọn)',
                                    'Code Description — EN (VI) (optional)'
                                  )
                                : t(
                                    'Mô tả đoạn code (tùy chọn)',
                                    'Code Description — VI (EN) (optional)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`cs-desc-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode
                                ? block.description ||
                                  'Explain the purpose of this code snippet (kèm dịch Tiếng Việt)...'
                                : t(
                                    'Giải thích mục đích của đoạn mã mẫu...',
                                    'Explain the purpose of this code snippet...'
                                  )
                            }
                            value={
                              isEnMode
                                ? (block.descriptionEn ?? '')
                                : (block.description ?? '')
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      descriptionEn:
                                        e.target.value || undefined,
                                    }
                                  : {
                                      ...block,
                                      description: e.target.value || undefined,
                                    }
                              )
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <label
                            htmlFor={`cs-code-${block.id}`}
                            className="adm-label"
                          >
                            {t('Mã nguồn', 'Source Code')}
                          </label>
                          <textarea
                            id={`cs-code-${block.id}`}
                            rows={8}
                            className="adm-textarea adm-textarea--code"
                            value={block.code}
                            onChange={(e) =>
                              updateBlockAt(index, {
                                ...block,
                                code: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                    )}

                    {/* 5. COMPARISON BLOCK */}
                    {block.type === 'comparison' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`cmp-h-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Tiêu đề khối đối chiếu — EN (VI) (tùy chọn)',
                                    'Comparison Heading — EN (VI) (optional)'
                                  )
                                : t(
                                    'Tiêu đề khối đối chiếu (tùy chọn)',
                                    'Comparison Heading — VI (EN) (optional)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`cmp-h-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode ? block.heading || undefined : undefined
                            }
                            value={
                              isEnMode
                                ? (block.headingEn ?? '')
                                : (block.heading ?? '')
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      headingEn: e.target.value || undefined,
                                    }
                                  : {
                                      ...block,
                                      heading: e.target.value || undefined,
                                    }
                              )
                            }
                          />
                        </div>

                        <div className="adm-comparison-grid">
                          {/* Left Side */}
                          <div className="adm-subcard">
                            <div className="adm-grid-2">
                              <div className="adm-field">
                                <label
                                  htmlFor={`cmp-lt-${block.id}`}
                                  className="adm-label"
                                >
                                  {isEnMode
                                    ? t(
                                        'Tiêu đề cột trái — EN (VI)',
                                        'Left Card Title — EN (VI)'
                                      )
                                    : t(
                                        'Tiêu đề cột trái',
                                        'Left Card Title — VI (EN)'
                                      )}
                                </label>
                                <input
                                  id={`cmp-lt-${block.id}`}
                                  type="text"
                                  className="adm-input"
                                  placeholder={
                                    isEnMode ? block.leftTitle : undefined
                                  }
                                  value={
                                    isEnMode
                                      ? (block.leftTitleEn ?? '')
                                      : block.leftTitle
                                  }
                                  onChange={(e) =>
                                    updateBlockAt(
                                      index,
                                      isEnMode
                                        ? {
                                            ...block,
                                            leftTitleEn:
                                              e.target.value || undefined,
                                          }
                                        : {
                                            ...block,
                                            leftTitle: e.target.value,
                                          }
                                    )
                                  }
                                />
                              </div>
                              <div className="adm-field">
                                <label
                                  htmlFor={`cmp-lv-${block.id}`}
                                  className="adm-label"
                                >
                                  {t('Kiểu nhãn trái', 'Left Variant')}
                                </label>
                                <select
                                  id={`cmp-lv-${block.id}`}
                                  className="adm-select"
                                  value={block.leftVariant}
                                  onChange={(e) =>
                                    updateBlockAt(index, {
                                      ...block,
                                      leftVariant: e.target.value as
                                        | 'wrong'
                                        | 'concept',
                                    })
                                  }
                                >
                                  <option value="wrong">
                                    {t(
                                      'Cách làm sai (Wrong)',
                                      'Anti-Pattern (Wrong)'
                                    )}
                                  </option>
                                  <option value="concept">
                                    {t(
                                      'Khái niệm song song',
                                      'Parallel Concept'
                                    )}
                                  </option>
                                </select>
                              </div>
                            </div>

                            <div className="adm-field">
                              <label
                                htmlFor={`cmp-lc-${block.id}`}
                                className="adm-label"
                              >
                                {t(
                                  'Code minh họa cột trái (tùy chọn)',
                                  'Left Code Example (optional)'
                                )}
                              </label>
                              <textarea
                                id={`cmp-lc-${block.id}`}
                                rows={3}
                                className="adm-textarea adm-textarea--code"
                                value={block.leftCode ?? ''}
                                onChange={(e) =>
                                  updateBlockAt(index, {
                                    ...block,
                                    leftCode: e.target.value || undefined,
                                  })
                                }
                              />
                            </div>

                            <div className="adm-field">
                              <span className="adm-label">
                                {isEnMode
                                  ? t(
                                      'Các nhận xét cột trái — EN (VI)',
                                      'Left Bullet Points — EN (VI)'
                                    )
                                  : t(
                                      'Các nhận xét cột trái',
                                      'Left Bullet Points — VI (EN)'
                                    )}
                              </span>
                              <div className="adm-list-rows">
                                {block.leftPoints.map((pt, ptIdx) => (
                                  <div
                                    key={`${block.id}-lp-${ptIdx}`}
                                    className="adm-inline-row"
                                  >
                                    <input
                                      type="text"
                                      className="adm-input"
                                      aria-label={t(
                                        `Nhận xét trái ${ptIdx + 1}`,
                                        `Left point ${ptIdx + 1}`
                                      )}
                                      placeholder={isEnMode ? pt : undefined}
                                      value={
                                        isEnMode
                                          ? (block.leftPointsEn?.[ptIdx] ?? '')
                                          : pt
                                      }
                                      onChange={(e) => {
                                        if (isEnMode) {
                                          updateBlockAt(index, {
                                            ...block,
                                            leftPointsEn:
                                              updateOptionalStringArray(
                                                block.leftPoints.length,
                                                block.leftPointsEn,
                                                ptIdx,
                                                e.target.value
                                              ),
                                          });
                                        } else {
                                          const next = [...block.leftPoints];
                                          next[ptIdx] = e.target.value;
                                          updateBlockAt(index, {
                                            ...block,
                                            leftPoints: next,
                                          });
                                        }
                                      }}
                                    />
                                    <button
                                      type="button"
                                      className="adm-icon-btn adm-icon-btn--sm"
                                      aria-label={t(
                                        'Xóa dòng nhận xét trái',
                                        'Remove left point'
                                      )}
                                      disabled={block.leftPoints.length <= 1}
                                      onClick={() => {
                                        const nextEn =
                                          block.leftPointsEn?.filter(
                                            (_, idx) => idx !== ptIdx
                                          );
                                        updateBlockAt(index, {
                                          ...block,
                                          leftPoints: block.leftPoints.filter(
                                            (_, idx) => idx !== ptIdx
                                          ),
                                          leftPointsEn:
                                            nextEn &&
                                            nextEn.some(
                                              (s) => s.trim().length > 0
                                            )
                                              ? nextEn
                                              : undefined,
                                        });
                                      }}
                                    >
                                      <Trash2 size={13} strokeWidth={1.75} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                              <button
                                type="button"
                                className="adm-btn adm-btn--secondary adm-btn--sm"
                                onClick={() =>
                                  updateBlockAt(index, {
                                    ...block,
                                    leftPoints: [...block.leftPoints, ''],
                                    ...(block.leftPointsEn
                                      ? {
                                          leftPointsEn: [
                                            ...block.leftPointsEn,
                                            '',
                                          ],
                                        }
                                      : {}),
                                  })
                                }
                              >
                                <Plus size={13.5} strokeWidth={1.75} />
                                <span>
                                  {t('Thêm ý cột trái', 'Add Left Point')}
                                </span>
                              </button>
                            </div>
                          </div>

                          {/* Right Side */}
                          <div className="adm-subcard">
                            <div className="adm-grid-2">
                              <div className="adm-field">
                                <label
                                  htmlFor={`cmp-rt-${block.id}`}
                                  className="adm-label"
                                >
                                  {isEnMode
                                    ? t(
                                        'Tiêu đề cột phải — EN (VI)',
                                        'Right Card Title — EN (VI)'
                                      )
                                    : t(
                                        'Tiêu đề cột phải',
                                        'Right Card Title — VI (EN)'
                                      )}
                                </label>
                                <input
                                  id={`cmp-rt-${block.id}`}
                                  type="text"
                                  className="adm-input"
                                  placeholder={
                                    isEnMode ? block.rightTitle : undefined
                                  }
                                  value={
                                    isEnMode
                                      ? (block.rightTitleEn ?? '')
                                      : block.rightTitle
                                  }
                                  onChange={(e) =>
                                    updateBlockAt(
                                      index,
                                      isEnMode
                                        ? {
                                            ...block,
                                            rightTitleEn:
                                              e.target.value || undefined,
                                          }
                                        : {
                                            ...block,
                                            rightTitle: e.target.value,
                                          }
                                    )
                                  }
                                />
                              </div>
                              <div className="adm-field">
                                <label
                                  htmlFor={`cmp-rv-${block.id}`}
                                  className="adm-label"
                                >
                                  {t('Kiểu nhãn phải', 'Right Variant')}
                                </label>
                                <select
                                  id={`cmp-rv-${block.id}`}
                                  className="adm-select"
                                  value={block.rightVariant}
                                  onChange={(e) =>
                                    updateBlockAt(index, {
                                      ...block,
                                      rightVariant: e.target.value as
                                        | 'right'
                                        | 'concept',
                                    })
                                  }
                                >
                                  <option value="right">
                                    {t(
                                      'Cách làm đúng (Right)',
                                      'Best Practice (Right)'
                                    )}
                                  </option>
                                  <option value="concept">
                                    {t(
                                      'Khái niệm song song',
                                      'Parallel Concept'
                                    )}
                                  </option>
                                </select>
                              </div>
                            </div>

                            <div className="adm-field">
                              <label
                                htmlFor={`cmp-rc-${block.id}`}
                                className="adm-label"
                              >
                                {t(
                                  'Code minh họa cột phải (tùy chọn)',
                                  'Right Code Example (optional)'
                                )}
                              </label>
                              <textarea
                                id={`cmp-rc-${block.id}`}
                                rows={3}
                                className="adm-textarea adm-textarea--code"
                                value={block.rightCode ?? ''}
                                onChange={(e) =>
                                  updateBlockAt(index, {
                                    ...block,
                                    rightCode: e.target.value || undefined,
                                  })
                                }
                              />
                            </div>

                            <div className="adm-field">
                              <span className="adm-label">
                                {isEnMode
                                  ? t(
                                      'Các nhận xét cột phải — EN (VI)',
                                      'Right Bullet Points — EN (VI)'
                                    )
                                  : t(
                                      'Các nhận xét cột phải',
                                      'Right Bullet Points — VI (EN)'
                                    )}
                              </span>
                              <div className="adm-list-rows">
                                {block.rightPoints.map((pt, ptIdx) => (
                                  <div
                                    key={`${block.id}-rp-${ptIdx}`}
                                    className="adm-inline-row"
                                  >
                                    <input
                                      type="text"
                                      className="adm-input"
                                      aria-label={t(
                                        `Nhận xét phải ${ptIdx + 1}`,
                                        `Right point ${ptIdx + 1}`
                                      )}
                                      placeholder={isEnMode ? pt : undefined}
                                      value={
                                        isEnMode
                                          ? (block.rightPointsEn?.[ptIdx] ?? '')
                                          : pt
                                      }
                                      onChange={(e) => {
                                        if (isEnMode) {
                                          updateBlockAt(index, {
                                            ...block,
                                            rightPointsEn:
                                              updateOptionalStringArray(
                                                block.rightPoints.length,
                                                block.rightPointsEn,
                                                ptIdx,
                                                e.target.value
                                              ),
                                          });
                                        } else {
                                          const next = [...block.rightPoints];
                                          next[ptIdx] = e.target.value;
                                          updateBlockAt(index, {
                                            ...block,
                                            rightPoints: next,
                                          });
                                        }
                                      }}
                                    />
                                    <button
                                      type="button"
                                      className="adm-icon-btn adm-icon-btn--sm"
                                      aria-label={t(
                                        'Xóa dòng nhận xét phải',
                                        'Remove right point'
                                      )}
                                      disabled={block.rightPoints.length <= 1}
                                      onClick={() => {
                                        const nextEn =
                                          block.rightPointsEn?.filter(
                                            (_, idx) => idx !== ptIdx
                                          );
                                        updateBlockAt(index, {
                                          ...block,
                                          rightPoints: block.rightPoints.filter(
                                            (_, idx) => idx !== ptIdx
                                          ),
                                          rightPointsEn:
                                            nextEn &&
                                            nextEn.some(
                                              (s) => s.trim().length > 0
                                            )
                                              ? nextEn
                                              : undefined,
                                        });
                                      }}
                                    >
                                      <Trash2 size={13} strokeWidth={1.75} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                              <button
                                type="button"
                                className="adm-btn adm-btn--secondary adm-btn--sm"
                                onClick={() =>
                                  updateBlockAt(index, {
                                    ...block,
                                    rightPoints: [...block.rightPoints, ''],
                                    ...(block.rightPointsEn
                                      ? {
                                          rightPointsEn: [
                                            ...block.rightPointsEn,
                                            '',
                                          ],
                                        }
                                      : {}),
                                  })
                                }
                              >
                                <Plus size={13.5} strokeWidth={1.75} />
                                <span>
                                  {t('Thêm ý cột phải', 'Add Right Point')}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 6. IMAGE BLOCK */}
                    {block.type === 'image' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`img-src-${block.id}`}
                              className="adm-label"
                            >
                              {t(
                                'Đường dẫn ảnh (URL) hoặc tải tệp ảnh từ máy',
                                'Image URL or upload local image file'
                              )}
                            </label>
                            <label className="adm-upload-btn">
                              <Upload size={13.5} strokeWidth={1.75} />
                              <span>
                                {t('Tải ảnh từ máy', 'Upload Image')}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                className="adm-sr-only"
                                onChange={(e) =>
                                  handleImageFileUpload(
                                    index,
                                    block,
                                    e.target.files?.[0]
                                  )
                                }
                              />
                            </label>
                          </div>
                          <input
                            id={`img-src-${block.id}`}
                            type="text"
                            className="adm-input adm-input--mono"
                            placeholder={t(
                              'https://... hoặc chọn nút Tải ảnh từ máy ở góc phải',
                              'https://... or click Upload Image on the right'
                            )}
                            value={block.src}
                            onChange={(e) => {
                              setImageErrorMap((prev) => ({
                                ...prev,
                                [block.id]: false,
                              }));
                              updateBlockAt(index, {
                                ...block,
                                src: e.target.value,
                              });
                            }}
                          />
                        </div>

                        <div className="adm-grid-2">
                          <div className="adm-field">
                            <div className="adm-label-row">
                              <label
                                htmlFor={`img-alt-${block.id}`}
                                className="adm-label"
                              >
                                {isEnMode
                                  ? t(
                                      'Mô tả & chú thích ảnh (Alt) — EN (VI)',
                                      'Image Alt & Caption — EN (VI)'
                                    )
                                  : t(
                                      'Mô tả hình ảnh & chú thích (Alt)',
                                      'Image Alt & Caption — VI (EN)'
                                    )}
                              </label>
                              {isEnMode && (
                                <span className="adm-lang-tag">EN (VI)</span>
                              )}
                            </div>
                            <input
                              id={`img-alt-${block.id}`}
                              type="text"
                              className="adm-input"
                              placeholder={
                                isEnMode
                                  ? block.alt ||
                                    'e.g. HTML5 DOM Tree Diagram (Sơ đồ cây DOM)'
                                  : t(
                                      'VD: Sơ đồ cây DOM của trang HTML5',
                                      'e.g. Sơ đồ cây DOM (DOM Tree Diagram)'
                                    )
                              }
                              value={isEnMode ? (block.altEn ?? '') : block.alt}
                              onChange={(e) =>
                                updateBlockAt(
                                  index,
                                  isEnMode
                                    ? {
                                        ...block,
                                        altEn: e.target.value || undefined,
                                      }
                                    : { ...block, alt: e.target.value }
                                )
                              }
                            />
                          </div>
                          <div className="adm-field">
                            <label
                              htmlFor={`img-aspect-${block.id}`}
                              className="adm-label"
                            >
                              {t('Bố cục khung hình', 'Aspect Layout')}
                            </label>
                            <select
                              id={`img-aspect-${block.id}`}
                              className="adm-select"
                              value={block.aspectHint ?? 'diagram'}
                              onChange={(e) =>
                                updateBlockAt(index, {
                                  ...block,
                                  aspectHint: e.target.value as
                                    | 'wide'
                                    | 'diagram',
                                })
                              }
                            >
                              <option value="diagram">
                                {t(
                                  'Sơ đồ kỹ thuật (Diagram)',
                                  'Technical Diagram (Diagram)'
                                )}
                              </option>
                              <option value="wide">
                                {t(
                                  'Khung ảnh ngang rộng (Wide)',
                                  'Wide Frame (Wide)'
                                )}
                              </option>
                            </select>
                          </div>
                        </div>

                        {block.src.trim() && (
                          <div className="adm-image-preview-box">
                            {imageErrorMap[block.id] ? (
                              <div className="adm-alert adm-alert--warning">
                                <AlertTriangle size={15} strokeWidth={1.75} />
                                <span>
                                  {t(
                                    'Không tải được xem trước từ đường dẫn này. Hãy kiểm tra lại URL hoặc dùng nút Tải ảnh từ máy.',
                                    'Could not load image preview from this URL. Verify the link or use Upload Image.'
                                  )}
                                </span>
                              </div>
                            ) : (
                              <img
                                src={block.src}
                                alt={
                                  bi(block.alt, block.altEn) ||
                                  t('Xem trước hình minh họa', 'Image preview')
                                }
                                className="adm-image-preview"
                                onError={() =>
                                  setImageErrorMap((prev) => ({
                                    ...prev,
                                    [block.id]: true,
                                  }))
                                }
                              />
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 7. VIDEO BLOCK */}
                    {block.type === 'video' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`vid-url-${block.id}`}
                              className="adm-label"
                            >
                              {t(
                                'Đường dẫn Video (YouTube / MP4 / Google Drive)',
                                'Video URL (YouTube / MP4 / Google Drive)'
                              )}
                            </label>
                            {detectVideoSourceLabel(block.url, t) && (
                              <span className="adm-badge adm-badge--success">
                                <CheckCircle2 size={12} strokeWidth={1.75} />
                                <span>
                                  {detectVideoSourceLabel(block.url, t)}
                                </span>
                              </span>
                            )}
                          </div>
                          <input
                            id={`vid-url-${block.id}`}
                            type="text"
                            className="adm-input adm-input--mono"
                            placeholder="https://www.youtube.com/watch?v=..."
                            value={block.url}
                            onChange={(e) =>
                              updateBlockAt(index, {
                                ...block,
                                url: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className="adm-grid-2">
                          <div className="adm-field">
                            <div className="adm-label-row">
                              <label
                                htmlFor={`vid-title-${block.id}`}
                                className="adm-label"
                              >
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
                              {isEnMode && (
                                <span className="adm-lang-tag">EN (VI)</span>
                              )}
                            </div>
                            <input
                              id={`vid-title-${block.id}`}
                              type="text"
                              className="adm-input"
                              placeholder={isEnMode ? block.title : undefined}
                              value={
                                isEnMode ? (block.titleEn ?? '') : block.title
                              }
                              onChange={(e) =>
                                updateBlockAt(
                                  index,
                                  isEnMode
                                    ? {
                                        ...block,
                                        titleEn: e.target.value || undefined,
                                      }
                                    : { ...block, title: e.target.value }
                                )
                              }
                            />
                          </div>
                          <div className="adm-field">
                            <label
                              htmlFor={`vid-dur-${block.id}`}
                              className="adm-label"
                            >
                              {t(
                                'Thời lượng hiển thị (tùy chọn)',
                                'Display Duration (optional)'
                              )}
                            </label>
                            <input
                              id={`vid-dur-${block.id}`}
                              type="text"
                              className="adm-input adm-input--mono tabular-nums"
                              placeholder="15:20"
                              value={block.duration ?? ''}
                              onChange={(e) =>
                                updateBlockAt(index, {
                                  ...block,
                                  duration: e.target.value || undefined,
                                })
                              }
                            />
                          </div>
                        </div>

                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`vid-note-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Ghi chú giảng viên / người học — EN (VI) (tùy chọn)',
                                    'Author / Study Note — EN (VI) (optional)'
                                  )
                                : t(
                                    'Ghi chú của người học / giảng viên (tùy chọn)',
                                    'Author / Study Note — VI (EN) (optional)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`vid-note-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode
                                ? block.authorNote ||
                                  'Pay close attention to the hands-on demo...'
                                : t(
                                    'Lưu ý các đoạn demo thực tế quan trọng...',
                                    'Highlight key hands-on demo takeaways...'
                                  )
                            }
                            value={
                              isEnMode
                                ? (block.authorNoteEn ?? '')
                                : (block.authorNote ?? '')
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      authorNoteEn:
                                        e.target.value || undefined,
                                    }
                                  : {
                                      ...block,
                                      authorNote: e.target.value || undefined,
                                    }
                              )
                            }
                          />
                        </div>

                        <VideoTimestampsEditor
                          blockId={block.id}
                          editLang={editLang}
                          timestamps={block.timestamps}
                          onChange={(nextTimestamps) =>
                            updateBlockAt(index, {
                              ...block,
                              timestamps: nextTimestamps,
                            })
                          }
                        />
                      </div>
                    )}

                    {/* 8. QUIZ BLOCK */}
                    {block.type === 'quiz' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`qz-title-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Tiêu đề phần câu hỏi củng cố — EN (VI)',
                                    'Quiz Section Title — EN (VI)'
                                  )
                                : t(
                                    'Tiêu đề phần câu hỏi củng cố',
                                    'Quiz Section Title — VI (EN)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`qz-title-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={isEnMode ? block.title : undefined}
                            value={
                              isEnMode ? (block.titleEn ?? '') : block.title
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      titleEn: e.target.value || undefined,
                                    }
                                  : { ...block, title: e.target.value }
                              )
                            }
                          />
                        </div>

                        {block.questions.map((q, qIdx) => {
                          const paddedOptions =
                            q.options.length >= 4
                              ? q.options
                              : [
                                  ...q.options,
                                  ...Array.from(
                                    { length: 4 - q.options.length },
                                    () => ''
                                  ),
                                ];

                          return (
                            <div key={q.id} className="adm-subcard">
                              <div className="adm-subcard-head">
                                <span className="adm-subcard-title tabular-nums">
                                  {t(
                                    `Câu hỏi #${qIdx + 1}`,
                                    `Question #${qIdx + 1}`
                                  )}
                                </span>
                                <div className="adm-inline-actions">
                                  <button
                                    type="button"
                                    className="adm-icon-btn adm-icon-btn--xs"
                                    aria-label={t(
                                      'Đưa câu hỏi lên',
                                      'Move question up'
                                    )}
                                    disabled={qIdx === 0}
                                    onClick={() => {
                                      const nextQs = [...block.questions];
                                      const [moved] = nextQs.splice(qIdx, 1);
                                      nextQs.splice(qIdx - 1, 0, moved);
                                      updateBlockAt(index, {
                                        ...block,
                                        questions: nextQs,
                                      });
                                    }}
                                  >
                                    <ArrowUp size={13} strokeWidth={1.75} />
                                  </button>
                                  <button
                                    type="button"
                                    className="adm-icon-btn adm-icon-btn--xs"
                                    aria-label={t(
                                      'Đưa câu hỏi xuống',
                                      'Move question down'
                                    )}
                                    disabled={
                                      qIdx === block.questions.length - 1
                                    }
                                    onClick={() => {
                                      const nextQs = [...block.questions];
                                      const [moved] = nextQs.splice(qIdx, 1);
                                      nextQs.splice(qIdx + 1, 0, moved);
                                      updateBlockAt(index, {
                                        ...block,
                                        questions: nextQs,
                                      });
                                    }}
                                  >
                                    <ArrowDown size={13} strokeWidth={1.75} />
                                  </button>
                                  {block.questions.length > 1 && (
                                    <HoldToDeleteButton
                                      size="sm"
                                      label={t(
                                        'Giữ để xóa câu',
                                        'Hold to Delete'
                                      )}
                                      onConfirmDelete={() =>
                                        updateBlockAt(index, {
                                          ...block,
                                          questions: block.questions.filter(
                                            (_, idx) => idx !== qIdx
                                          ),
                                        })
                                      }
                                    />
                                  )}
                                </div>
                              </div>

                              <div className="adm-field">
                                <div className="adm-label-row">
                                  <label
                                    htmlFor={`qz-p-${q.id}`}
                                    className="adm-label"
                                  >
                                    {isEnMode
                                      ? t(
                                          'Nội dung câu hỏi — EN (VI)',
                                          'Question Prompt — EN (VI)'
                                        )
                                      : t(
                                          'Nội dung câu hỏi',
                                          'Question Prompt — VI (EN)'
                                        )}
                                  </label>
                                  {isEnMode && (
                                    <span className="adm-lang-tag">
                                      EN (VI)
                                    </span>
                                  )}
                                </div>
                                <textarea
                                  id={`qz-p-${q.id}`}
                                  rows={2}
                                  className="adm-textarea"
                                  placeholder={isEnMode ? q.prompt : undefined}
                                  value={
                                    isEnMode ? (q.promptEn ?? '') : q.prompt
                                  }
                                  onChange={(e) => {
                                    const nextQs = [...block.questions];
                                    nextQs[qIdx] = isEnMode
                                      ? {
                                          ...q,
                                          promptEn: e.target.value || undefined,
                                        }
                                      : { ...q, prompt: e.target.value };
                                    updateBlockAt(index, {
                                      ...block,
                                      questions: nextQs,
                                    });
                                  }}
                                />
                              </div>

                              <div className="adm-field">
                                <label
                                  htmlFor={`qz-code-${q.id}`}
                                  className="adm-label"
                                >
                                  {t(
                                    'Đoạn mã đính kèm câu hỏi (tùy chọn)',
                                    'Attached Code Snippet (optional)'
                                  )}
                                </label>
                                <input
                                  id={`qz-code-${q.id}`}
                                  type="text"
                                  className="adm-input adm-input--mono"
                                  placeholder="VD: int arr[5] = {1, 2, 3};"
                                  value={q.codeSnippet ?? ''}
                                  onChange={(e) => {
                                    const nextQs = [...block.questions];
                                    nextQs[qIdx] = {
                                      ...q,
                                      codeSnippet: e.target.value || undefined,
                                    };
                                    updateBlockAt(index, {
                                      ...block,
                                      questions: nextQs,
                                    });
                                  }}
                                />
                              </div>

                              <div className="adm-field">
                                <span className="adm-label">
                                  {isEnMode
                                    ? t(
                                        'Các phương án — EN (VI) (chọn nút tròn để đánh dấu đáp án đúng)',
                                        'Answer Options — EN (VI) (select radio for correct answer)'
                                      )
                                    : t(
                                        'Các phương án (chọn nút tròn để đánh dấu đáp án đúng)',
                                        'Answer Options — VI (EN) (select radio for correct answer)'
                                      )}
                                </span>
                                <div className="adm-quiz-options-grid">
                                  {paddedOptions.map((opt, optIdx) => {
                                    const letter = String.fromCharCode(
                                      65 + optIdx
                                    );
                                    const isCorrect = q.correctIndex === optIdx;
                                    return (
                                      <div
                                        key={`${q.id}-opt-${optIdx}`}
                                        className="adm-quiz-option-row"
                                        data-correct={
                                          isCorrect ? 'true' : 'false'
                                        }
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
                                            name={`correct-${block.id}-${q.id}`}
                                            checked={isCorrect}
                                            onChange={() => {
                                              const nextQs = [
                                                ...block.questions,
                                              ];
                                              nextQs[qIdx] = {
                                                ...q,
                                                options: paddedOptions,
                                                correctIndex: optIdx,
                                              };
                                              updateBlockAt(index, {
                                                ...block,
                                                questions: nextQs,
                                              });
                                            }}
                                          />
                                          <span className="adm-radio-letter">
                                            {letter}
                                          </span>
                                        </label>
                                        <input
                                          type="text"
                                          aria-label={t(
                                            `Câu ${qIdx + 1} phương án ${letter}`,
                                            `Question ${qIdx + 1} option ${letter}`
                                          )}
                                          className="adm-input"
                                          placeholder={
                                            isEnMode ? opt : undefined
                                          }
                                          value={
                                            isEnMode
                                              ? (q.optionsEn?.[optIdx] ?? '')
                                              : opt
                                          }
                                          onChange={(e) => {
                                            const nextQs = [...block.questions];
                                            if (isEnMode) {
                                              nextQs[qIdx] = {
                                                ...q,
                                                optionsEn:
                                                  updateOptionalStringArray(
                                                    paddedOptions.length,
                                                    q.optionsEn,
                                                    optIdx,
                                                    e.target.value
                                                  ),
                                              };
                                            } else {
                                              const nextOpts = [
                                                ...paddedOptions,
                                              ];
                                              nextOpts[optIdx] = e.target.value;
                                              nextQs[qIdx] = {
                                                ...q,
                                                options: nextOpts,
                                              };
                                            }
                                            updateBlockAt(index, {
                                              ...block,
                                              questions: nextQs,
                                            });
                                          }}
                                        />
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="adm-field">
                                <div className="adm-label-row">
                                  <label
                                    htmlFor={`qz-exp-${q.id}`}
                                    className="adm-label"
                                  >
                                    {isEnMode
                                      ? t(
                                          'Giải thích chi tiết đáp án — EN (VI)',
                                          'Answer Explanation — EN (VI)'
                                        )
                                      : t(
                                          'Giải thích chi tiết đáp án',
                                          'Answer Explanation — VI (EN)'
                                        )}
                                  </label>
                                  {isEnMode && (
                                    <span className="adm-lang-tag">
                                      EN (VI)
                                    </span>
                                  )}
                                </div>
                                <textarea
                                  id={`qz-exp-${q.id}`}
                                  rows={2}
                                  className="adm-textarea"
                                  placeholder={
                                    isEnMode ? q.explanation : undefined
                                  }
                                  value={
                                    isEnMode
                                      ? (q.explanationEn ?? '')
                                      : q.explanation
                                  }
                                  onChange={(e) => {
                                    const nextQs = [...block.questions];
                                    nextQs[qIdx] = isEnMode
                                      ? {
                                          ...q,
                                          explanationEn:
                                            e.target.value || undefined,
                                        }
                                      : {
                                          ...q,
                                          explanation: e.target.value,
                                        };
                                    updateBlockAt(index, {
                                      ...block,
                                      questions: nextQs,
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}

                        <button
                          type="button"
                          className="adm-btn adm-btn--secondary adm-btn--sm"
                          onClick={() =>
                            updateBlockAt(index, {
                              ...block,
                              questions: [
                                ...block.questions,
                                {
                                  id: makeBlockId('q'),
                                  prompt: '',
                                  options: ['', '', '', ''],
                                  correctIndex: 0,
                                  explanation: '',
                                },
                              ],
                            })
                          }
                        >
                          <Plus size={14} strokeWidth={1.75} />
                          <span>
                            {t(
                              'Thêm câu hỏi trắc nghiệm',
                              'Add Quiz Question'
                            )}
                          </span>
                        </button>
                      </div>
                    )}

                    {/* 9. CHECKLIST BLOCK */}
                    {block.type === 'checklist' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`chk-title-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Tiêu đề danh sách tự kiểm tra — EN (VI)',
                                    'Checklist Title — EN (VI)'
                                  )
                                : t(
                                    'Tiêu đề danh sách tự kiểm tra',
                                    'Checklist Title — VI (EN)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`chk-title-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={isEnMode ? block.title : undefined}
                            value={
                              isEnMode ? (block.titleEn ?? '') : block.title
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      titleEn: e.target.value || undefined,
                                    }
                                  : { ...block, title: e.target.value }
                              )
                            }
                          />
                        </div>

                        <div className="adm-list-rows">
                          {block.items.map((item, itemIdx) => (
                            <div
                              key={item.id}
                              className="adm-subcard adm-subcard--compact"
                            >
                              <div className="adm-checklist-edit-row">
                                <span className="adm-row-num tabular-nums">
                                  {itemIdx + 1}.
                                </span>
                                <div className="adm-checklist-inputs">
                                  <input
                                    type="text"
                                    className="adm-input"
                                    placeholder={
                                      isEnMode
                                        ? item.text ||
                                          'Checklist criterion — EN (VI)...'
                                        : t(
                                            'Tiêu chí cần hoàn thành...',
                                            'Criterion to complete...'
                                          )
                                    }
                                    aria-label={t(
                                      `Tiêu chí checklist ${itemIdx + 1}`,
                                      `Checklist criterion ${itemIdx + 1}`
                                    )}
                                    value={
                                      isEnMode ? (item.textEn ?? '') : item.text
                                    }
                                    onChange={(e) => {
                                      const nextItems = [...block.items];
                                      nextItems[itemIdx] = isEnMode
                                        ? {
                                            ...item,
                                            textEn: e.target.value || undefined,
                                          }
                                        : {
                                            ...item,
                                            text: e.target.value,
                                          };
                                      updateBlockAt(index, {
                                        ...block,
                                        items: nextItems,
                                      });
                                    }}
                                  />
                                  <input
                                    type="text"
                                    className="adm-input adm-input--compact"
                                    placeholder={
                                      isEnMode
                                        ? item.hint ||
                                          'Verification hint — EN (VI) (optional)'
                                        : t(
                                            'Gợi ý kiểm tra thêm (tùy chọn)',
                                            'Verification hint (optional)'
                                          )
                                    }
                                    aria-label={t(
                                      `Gợi ý checklist ${itemIdx + 1}`,
                                      `Checklist hint ${itemIdx + 1}`
                                    )}
                                    value={
                                      isEnMode
                                        ? (item.hintEn ?? '')
                                        : (item.hint ?? '')
                                    }
                                    onChange={(e) => {
                                      const nextItems = [...block.items];
                                      nextItems[itemIdx] = isEnMode
                                        ? {
                                            ...item,
                                            hintEn: e.target.value || undefined,
                                          }
                                        : {
                                            ...item,
                                            hint: e.target.value || undefined,
                                          };
                                      updateBlockAt(index, {
                                        ...block,
                                        items: nextItems,
                                      });
                                    }}
                                  />
                                </div>
                                <button
                                  type="button"
                                  className="adm-icon-btn adm-icon-btn--sm"
                                  aria-label={t(
                                    `Xóa mục checklist ${itemIdx + 1}`,
                                    `Remove checklist item ${itemIdx + 1}`
                                  )}
                                  disabled={block.items.length <= 1}
                                  onClick={() =>
                                    updateBlockAt(index, {
                                      ...block,
                                      items: block.items.filter(
                                        (_, idx) => idx !== itemIdx
                                      ),
                                    })
                                  }
                                >
                                  <Trash2 size={13.5} strokeWidth={1.75} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="adm-btn adm-btn--secondary adm-btn--sm"
                          onClick={() =>
                            updateBlockAt(index, {
                              ...block,
                              items: [
                                ...block.items,
                                { id: makeBlockId('item'), text: '' },
                              ],
                            })
                          }
                        >
                          <Plus size={14} strokeWidth={1.75} />
                          <span>
                            {t('Thêm tiêu chí tự chấm', 'Add Checklist Item')}
                          </span>
                        </button>
                      </div>
                    )}

                    {/* 10. BUG HUNT BLOCK */}
                    {block.type === 'bug_hunt' && (
                      <div className="adm-field-stack">
                        <div className="adm-grid-2">
                          <div className="adm-field">
                            <div className="adm-label-row">
                              <label
                                htmlFor={`bh-title-${block.id}`}
                                className="adm-label"
                              >
                                {isEnMode
                                  ? t(
                                      'Tiêu đề bài tập săn lỗi — EN (VI)',
                                      'Bug-Hunt Title — EN (VI)'
                                    )
                                  : t(
                                      'Tiêu đề bài tập săn lỗi',
                                      'Bug-Hunt Title — VI (EN)'
                                    )}
                              </label>
                              {isEnMode && (
                                <span className="adm-lang-tag">EN (VI)</span>
                              )}
                            </div>
                            <input
                              id={`bh-title-${block.id}`}
                              type="text"
                              className="adm-input"
                              placeholder={isEnMode ? block.title : undefined}
                              value={
                                isEnMode ? (block.titleEn ?? '') : block.title
                              }
                              onChange={(e) =>
                                updateBlockAt(
                                  index,
                                  isEnMode
                                    ? {
                                        ...block,
                                        titleEn: e.target.value || undefined,
                                      }
                                    : { ...block, title: e.target.value }
                                )
                              }
                            />
                          </div>
                          <div className="adm-field">
                            <div className="adm-label-row">
                              <label
                                htmlFor={`bh-desc-${block.id}`}
                                className="adm-label"
                              >
                                {isEnMode
                                  ? t(
                                      'Hướng dẫn nhiệm vụ — EN (VI)',
                                      'Task Instructions — EN (VI)'
                                    )
                                  : t(
                                      'Hướng dẫn nhiệm vụ',
                                      'Task Instructions — VI (EN)'
                                    )}
                              </label>
                              {isEnMode && (
                                <span className="adm-lang-tag">EN (VI)</span>
                              )}
                            </div>
                            <input
                              id={`bh-desc-${block.id}`}
                              type="text"
                              className="adm-input"
                              placeholder={
                                isEnMode ? block.description : undefined
                              }
                              value={
                                isEnMode
                                  ? (block.descriptionEn ?? '')
                                  : block.description
                              }
                              onChange={(e) =>
                                updateBlockAt(
                                  index,
                                  isEnMode
                                    ? {
                                        ...block,
                                        descriptionEn:
                                          e.target.value || undefined,
                                      }
                                    : {
                                        ...block,
                                        description: e.target.value,
                                      }
                                )
                              }
                            />
                          </div>
                        </div>

                        <div className="adm-field">
                          <label
                            htmlFor={`bh-code-${block.id}`}
                            className="adm-label"
                          >
                            {t(
                              'Đoạn mã chứa lỗi (Buggy Code)',
                              'Buggy Source Code'
                            )}
                          </label>
                          <textarea
                            id={`bh-code-${block.id}`}
                            rows={6}
                            className="adm-textarea adm-textarea--code"
                            value={block.buggyCode}
                            onChange={(e) =>
                              updateBlockAt(index, {
                                ...block,
                                buggyCode: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <span className="adm-label">
                            {isEnMode
                              ? t(
                                  'Danh sách lỗi sai và cách khắc phục — EN (VI)',
                                  'Bugs & Fixes — EN (VI)'
                                )
                              : t(
                                  'Danh sách lỗi sai và cách khắc phục',
                                  'Bugs & Fixes — VI (EN)'
                                )}
                          </span>
                          <div className="adm-list-rows">
                            {block.bugs.map((bug, bugIdx) => (
                              <div
                                key={bug.id}
                                className="adm-subcard adm-subcard--compact"
                              >
                                <div className="adm-subcard-head">
                                  <span className="adm-subcard-title tabular-nums">
                                    {t(
                                      `Điểm lỗi #${bugIdx + 1}`,
                                      `Bug #${bugIdx + 1}`
                                    )}
                                  </span>
                                  {block.bugs.length > 1 && (
                                    <button
                                      type="button"
                                      className="adm-btn-ghost adm-btn-ghost--danger"
                                      onClick={() =>
                                        updateBlockAt(index, {
                                          ...block,
                                          bugs: block.bugs.filter(
                                            (_, idx) => idx !== bugIdx
                                          ),
                                        })
                                      }
                                    >
                                      <Trash2 size={13} strokeWidth={1.75} />
                                      <span>
                                        {t('Xóa lỗi này', 'Remove Bug')}
                                      </span>
                                    </button>
                                  )}
                                </div>
                                <div className="adm-bug-grid">
                                  <div className="adm-field">
                                    <label
                                      htmlFor={`bh-line-${bug.id}`}
                                      className="adm-label"
                                    >
                                      {isEnMode
                                        ? t(
                                            'Vị trí dòng — EN (VI)',
                                            'Line Hint — EN (VI)'
                                          )
                                        : t('Vị trí dòng', 'Line Hint')}
                                    </label>
                                    <input
                                      id={`bh-line-${bug.id}`}
                                      type="text"
                                      className="adm-input adm-input--mono"
                                      placeholder={
                                        isEnMode
                                          ? bug.lineHint || 'Line 4'
                                          : 'Dòng 4'
                                      }
                                      value={
                                        isEnMode
                                          ? (bug.lineHintEn ?? '')
                                          : bug.lineHint
                                      }
                                      onChange={(e) => {
                                        const nextBugs = [...block.bugs];
                                        nextBugs[bugIdx] = isEnMode
                                          ? {
                                              ...bug,
                                              lineHintEn:
                                                e.target.value || undefined,
                                            }
                                          : {
                                              ...bug,
                                              lineHint: e.target.value,
                                            };
                                        updateBlockAt(index, {
                                          ...block,
                                          bugs: nextBugs,
                                        });
                                      }}
                                    />
                                  </div>
                                  <div className="adm-field">
                                    <label
                                      htmlFor={`bh-issue-${bug.id}`}
                                      className="adm-label"
                                    >
                                      {isEnMode
                                        ? t(
                                            'Nguyên nhân lỗi — EN (VI)',
                                            'Root Cause — EN (VI)'
                                          )
                                        : t(
                                            'Nguyên nhân lỗi',
                                            'Root Cause — VI (EN)'
                                          )}
                                    </label>
                                    <input
                                      id={`bh-issue-${bug.id}`}
                                      type="text"
                                      className="adm-input"
                                      placeholder={
                                        isEnMode
                                          ? bug.issue ||
                                            'Describe what is wrong...'
                                          : t(
                                              'Mô tả điều gì đang bị sai...',
                                              'Describe what is wrong...'
                                            )
                                      }
                                      value={
                                        isEnMode
                                          ? (bug.issueEn ?? '')
                                          : bug.issue
                                      }
                                      onChange={(e) => {
                                        const nextBugs = [...block.bugs];
                                        nextBugs[bugIdx] = isEnMode
                                          ? {
                                              ...bug,
                                              issueEn:
                                                e.target.value || undefined,
                                            }
                                          : {
                                              ...bug,
                                              issue: e.target.value,
                                            };
                                        updateBlockAt(index, {
                                          ...block,
                                          bugs: nextBugs,
                                        });
                                      }}
                                    />
                                  </div>
                                  <div className="adm-field">
                                    <label
                                      htmlFor={`bh-fix-${bug.id}`}
                                      className="adm-label"
                                    >
                                      {isEnMode
                                        ? t(
                                            'Cách sửa đúng — EN (VI)',
                                            'Recommended Fix — EN (VI)'
                                          )
                                        : t(
                                            'Cách sửa đúng',
                                            'Recommended Fix — VI (EN)'
                                          )}
                                    </label>
                                    <input
                                      id={`bh-fix-${bug.id}`}
                                      type="text"
                                      className="adm-input"
                                      placeholder={
                                        isEnMode
                                          ? bug.fix ||
                                            'Explain how to fix it properly...'
                                          : t(
                                              'Hướng dẫn sửa chuẩn...',
                                              'Explain how to fix it properly...'
                                            )
                                      }
                                      value={
                                        isEnMode ? (bug.fixEn ?? '') : bug.fix
                                      }
                                      onChange={(e) => {
                                        const nextBugs = [...block.bugs];
                                        nextBugs[bugIdx] = isEnMode
                                          ? {
                                              ...bug,
                                              fixEn:
                                                e.target.value || undefined,
                                            }
                                          : {
                                              ...bug,
                                              fix: e.target.value,
                                            };
                                        updateBlockAt(index, {
                                          ...block,
                                          bugs: nextBugs,
                                        });
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="adm-btn adm-btn--secondary adm-btn--sm"
                            onClick={() =>
                              updateBlockAt(index, {
                                ...block,
                                bugs: [
                                  ...block.bugs,
                                  {
                                    id: makeBlockId('b'),
                                    lineHint: `Dòng ${block.bugs.length + 1}`,
                                    issue: '',
                                    fix: '',
                                  },
                                ],
                              })
                            }
                          >
                            <Plus size={14} strokeWidth={1.75} />
                            <span>
                              {t('Thêm điểm lỗi cần săn', 'Add Bug Entry')}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* 11. RESOURCES (DOCUMENT VAULT) BLOCK */}
                    {block.type === 'resources' && (
                      <div className="adm-field-stack">
                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`res-title-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Tiêu đề khối tài liệu — EN (VI)',
                                    'Resources Block Title — EN (VI)'
                                  )
                                : t(
                                    'Tiêu đề khối tài liệu',
                                    'Resources Block Title — VI (EN)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`res-title-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={isEnMode ? block.title : undefined}
                            value={
                              isEnMode ? (block.titleEn ?? '') : block.title
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      titleEn: e.target.value || undefined,
                                    }
                                  : { ...block, title: e.target.value }
                              )
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <div className="adm-label-row">
                            <label
                              htmlFor={`res-desc-${block.id}`}
                              className="adm-label"
                            >
                              {isEnMode
                                ? t(
                                    'Mô tả ngắn — EN (VI) (tùy chọn)',
                                    'Short Description — EN (VI) (optional)'
                                  )
                                : t(
                                    'Mô tả ngắn (tùy chọn)',
                                    'Short Description — VI (EN) (optional)'
                                  )}
                            </label>
                            {isEnMode && (
                              <span className="adm-lang-tag">EN (VI)</span>
                            )}
                          </div>
                          <input
                            id={`res-desc-${block.id}`}
                            type="text"
                            className="adm-input"
                            placeholder={
                              isEnMode
                                ? block.description ||
                                  'Preview original PDFs, slides, or local files...'
                                : t(
                                    'Ghi chú hướng dẫn sử dụng các tệp đính kèm...',
                                    'Guidance for the attached study files...'
                                  )
                            }
                            value={
                              isEnMode
                                ? (block.descriptionEn ?? '')
                                : (block.description ?? '')
                            }
                            onChange={(e) =>
                              updateBlockAt(
                                index,
                                isEnMode
                                  ? {
                                      ...block,
                                      descriptionEn:
                                        e.target.value || undefined,
                                    }
                                  : {
                                      ...block,
                                      description: e.target.value || undefined,
                                    }
                              )
                            }
                          />
                        </div>

                        <StudyVaultFilePicker
                          attachedPaths={
                            new Set(block.files.map((f) => f.relativePath))
                          }
                          onPick={(picked) =>
                            updateBlockAt(index, {
                              ...block,
                              files: [...block.files, picked],
                            })
                          }
                        />

                        <div className="adm-list-rows">
                          {block.files.map((file, fileIdx) => (
                            <div
                              key={file.id}
                              className="adm-subcard adm-subcard--compact"
                            >
                              <div className="adm-subcard-head">
                                <span className="adm-subcard-title tabular-nums">
                                  {t('Tệp', 'File')} #{fileIdx + 1}
                                </span>
                                <button
                                  type="button"
                                  className="adm-icon-btn adm-icon-btn--sm"
                                  aria-label={t(
                                    `Xóa tệp ${fileIdx + 1}`,
                                    `Remove file ${fileIdx + 1}`
                                  )}
                                  onClick={() =>
                                    updateBlockAt(index, {
                                      ...block,
                                      files: block.files.filter(
                                        (_, idx) => idx !== fileIdx
                                      ),
                                    })
                                  }
                                >
                                  <Trash2 size={13.5} strokeWidth={1.75} />
                                </button>
                              </div>

                              <div className="adm-grid-2">
                                <div className="adm-field">
                                  <label className="adm-label">
                                    {isEnMode
                                      ? t('Tên hiển thị — EN (VI)', 'Display Label — EN (VI)')
                                      : t('Tên hiển thị', 'Display Label — VI (EN)')}
                                  </label>
                                  <input
                                    type="text"
                                    className="adm-input"
                                    placeholder={
                                      isEnMode
                                        ? file.label
                                        : t('Slide bài giảng...', 'Lecture slides...')
                                    }
                                    value={
                                      isEnMode ? (file.labelEn ?? '') : file.label
                                    }
                                    onChange={(e) => {
                                      const nextFiles = [...block.files];
                                      nextFiles[fileIdx] = isEnMode
                                        ? {
                                            ...file,
                                            labelEn: e.target.value || undefined,
                                          }
                                        : { ...file, label: e.target.value };
                                      updateBlockAt(index, {
                                        ...block,
                                        files: nextFiles,
                                      });
                                    }}
                                  />
                                </div>

                                <div className="adm-grid-2">
                                  <div className="adm-field">
                                    <label className="adm-label">
                                      {t('Định dạng', 'Format')}
                                    </label>
                                    <select
                                      className="adm-select"
                                      value={file.ext}
                                      onChange={(e) => {
                                        const nextFiles = [...block.files];
                                        nextFiles[fileIdx] = {
                                          ...file,
                                          ext: e.target.value as StudyResourceExt,
                                        };
                                        updateBlockAt(index, {
                                          ...block,
                                          files: nextFiles,
                                        });
                                      }}
                                    >
                                      <option value="pdf">PDF</option>
                                      <option value="pptx">PPTX</option>
                                      <option value="docx">DOCX</option>
                                      <option value="md">Markdown (.md)</option>
                                      <option value="code">Source Code</option>
                                      <option value="txt">Text (.txt)</option>
                                    </select>
                                  </div>

                                  <div className="adm-field">
                                    <label className="adm-label">
                                      {t('Dung lượng (tùy chọn)', 'Size (optional)')}
                                    </label>
                                    <input
                                      type="text"
                                      className="adm-input adm-input--mono tabular-nums"
                                      placeholder="1.4 MB"
                                      value={file.sizeLabel ?? ''}
                                      onChange={(e) => {
                                        const nextFiles = [...block.files];
                                        nextFiles[fileIdx] = {
                                          ...file,
                                          sizeLabel: e.target.value || undefined,
                                        };
                                        updateBlockAt(index, {
                                          ...block,
                                          files: nextFiles,
                                        });
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>

                              <div className="adm-field">
                                <label className="adm-label">
                                  {t(
                                    'Đường dẫn tương đối trong Documents\\Study',
                                    'Relative path inside Documents\\Study'
                                  )}
                                </label>
                                <input
                                  type="text"
                                  className="adm-input adm-input--mono"
                                  placeholder="Kỳ 2/(PRO192)/2_PRO192/resource/Polymorphism.pdf"
                                  value={file.relativePath}
                                  onChange={(e) => {
                                    const nextFiles = [...block.files];
                                    nextFiles[fileIdx] = {
                                      ...file,
                                      relativePath: e.target.value,
                                    };
                                    updateBlockAt(index, {
                                      ...block,
                                      files: nextFiles,
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="adm-btn adm-btn--secondary adm-btn--sm"
                          onClick={() =>
                            updateBlockAt(index, {
                              ...block,
                              files: [
                                ...block.files,
                                {
                                  id: makeBlockId('res'),
                                  label: '',
                                  relativePath: '',
                                  ext: 'pdf',
                                },
                              ],
                            })
                          }
                        >
                          <Plus size={14} strokeWidth={1.75} />
                          <span>
                            {t('Thêm tệp thủ công', 'Add File Manually')}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Block Picker Palette */}
      <section
        className="adm-palette"
        aria-label={t(
          'Bảng chọn thêm khối nội dung mới',
          'Add new content block palette'
        )}
      >
        <div className="adm-palette-head">
          <h4 className="adm-palette-title">
            {t(
              'Chèn khối học liệu mới vào cuối bài',
              'Append New Learning Block to Lesson'
            )}
          </h4>
          <span className="adm-palette-hint">
            {t(
              'Đủ 11 định dạng chuẩn cho giáo trình CNTT Đại học FPT',
              '11 structured formats tailored for FPT University CS/IT courses'
            )}
          </span>
        </div>

        <div className="adm-palette-group">
          <span className="adm-palette-group-label">
            {t(
              'Lý thuyết, Bảng biểu & Mã nguồn',
              'Theory, Tables & Code Sandboxes'
            )}
          </span>
          <div className="adm-palette-grid">
            {contentCatalog.map((item) => {
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.type}
                  type="button"
                  className="adm-palette-btn"
                  onClick={() => appendNewBlock(item.type)}
                >
                  <ItemIcon size={15} strokeWidth={1.75} />
                  <span>
                    {t(
                      `Thêm ${item.label.toLowerCase()}`,
                      `Add ${item.labelEn}`
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="adm-palette-group">
          <span className="adm-palette-group-label">
            {t(
              'Video bài giảng & Tương tác củng cố',
              'Lecture Videos & Interactive Practice'
            )}
          </span>
          <div className="adm-palette-grid">
            {interactiveCatalog.map((item) => {
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.type}
                  type="button"
                  className="adm-palette-btn adm-palette-btn--accent"
                  onClick={() => appendNewBlock(item.type)}
                >
                  <ItemIcon size={15} strokeWidth={1.75} />
                  <span>
                    {t(
                      `Thêm ${item.label.toLowerCase()}`,
                      `Add ${item.labelEn}`
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
