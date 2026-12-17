import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileCode2,
  FileText,
  FolderOpen,
  Loader2,
  MonitorUp,
  Presentation,
} from 'lucide-react';
import type {
  LessonBlock,
  StudyResourceExt,
  StudyResourceFile,
} from '../../../types/curriculum';
import { useStudyLanguage } from '../../../i18n/LanguageContext';
import { renderInlineText } from './ProseAndCalloutBlock';

type ResourcesBlockData = Extract<LessonBlock, { type: 'resources' }>;

interface DocumentVaultBlockProps {
  block: ResourcesBlockData;
}

type TextPreviewState =
  | { status: 'loading' }
  | { status: 'ready'; text: string; truncated: boolean }
  | { status: 'error'; message: string };

type OpenActionState = {
  kind: 'open' | 'reveal';
  status: 'pending' | 'ok' | 'error';
  message?: string;
};

const MAX_PREVIEW_CHARS = 160_000;

const KIND_LABEL: Record<StudyResourceExt, string> = {
  pdf: 'PDF',
  pptx: 'PPTX',
  docx: 'DOCX',
  md: 'MD',
  code: 'CODE',
  txt: 'TXT',
};

function studyFileUrl(relativePath: string): string {
  return `/api/study-file?path=${encodeURIComponent(relativePath)}`;
}

function isTextKind(ext: StudyResourceExt): boolean {
  return ext === 'md' || ext === 'txt' || ext === 'code';
}

function codeLanguageLabel(relativePath: string): string {
  const match = relativePath.match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toUpperCase() : 'CODE';
}

function renderKindIcon(ext: StudyResourceExt) {
  if (ext === 'pptx') {
    return <Presentation size={15} strokeWidth={1.75} aria-hidden="true" />;
  }
  if (ext === 'code') {
    return <FileCode2 size={15} strokeWidth={1.75} aria-hidden="true" />;
  }
  return <FileText size={15} strokeWidth={1.75} aria-hidden="true" />;
}

/* ---------- Minimal, safe Markdown renderer (React nodes only, no innerHTML) ---------- */

function renderMdInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('`')) {
      out.push(
        <code key={`${keyPrefix}-c${i}`} className="lr-docs-md-code">
          {token.slice(1, -1)}
        </code>
      );
    } else {
      out.push(<strong key={`${keyPrefix}-b${i}`}>{token.slice(2, -2)}</strong>);
    }
    last = match.index + token.length;
    i += 1;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderMarkdown(source: string): ReactNode[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const nodes: ReactNode[] = [];
  let idx = 0;
  let key = 0;

  while (idx < lines.length) {
    const line = lines[idx];

    if (/^\s*```/.test(line)) {
      const buf: string[] = [];
      idx += 1;
      while (idx < lines.length && !/^\s*```/.test(lines[idx])) {
        buf.push(lines[idx]);
        idx += 1;
      }
      idx += 1;
      nodes.push(
        <pre key={key++} className="lr-docs-md-pre">
          <code>{buf.join('\n')}</code>
        </pre>
      );
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = Math.min(heading[1].length + 2, 6);
      const Tag = `h${level}` as 'h3' | 'h4' | 'h5' | 'h6';
      nodes.push(
        <Tag key={key++} className="lr-docs-md-heading">
          {renderMdInline(heading[2], `h${key}`)}
        </Tag>
      );
      idx += 1;
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (idx < lines.length && /^\s*[-*+]\s+/.test(lines[idx])) {
        items.push(lines[idx].replace(/^\s*[-*+]\s+/, ''));
        idx += 1;
      }
      const listKey = key++;
      nodes.push(
        <ul key={listKey} className="lr-docs-md-list">
          {items.map((item, n) => (
            <li key={n}>{renderMdInline(item, `u${listKey}-${n}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (idx < lines.length && /^\s*\d+[.)]\s+/.test(lines[idx])) {
        items.push(lines[idx].replace(/^\s*\d+[.)]\s+/, ''));
        idx += 1;
      }
      const listKey = key++;
      nodes.push(
        <ol key={listKey} className="lr-docs-md-list">
          {items.map((item, n) => (
            <li key={n}>{renderMdInline(item, `o${listKey}-${n}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    if (/^\s*>/.test(line)) {
      const buf: string[] = [];
      while (idx < lines.length && /^\s*>/.test(lines[idx])) {
        buf.push(lines[idx].replace(/^\s*>\s?/, ''));
        idx += 1;
      }
      const quoteKey = key++;
      nodes.push(
        <blockquote key={quoteKey} className="lr-docs-md-quote">
          {renderMdInline(buf.join(' '), `q${quoteKey}`)}
        </blockquote>
      );
      continue;
    }

    if (/^\s*\|.*\|\s*$/.test(line)) {
      const buf: string[] = [];
      while (idx < lines.length && /^\s*\|.*\|\s*$/.test(lines[idx])) {
        buf.push(lines[idx]);
        idx += 1;
      }
      nodes.push(
        <pre key={key++} className="lr-docs-md-pre lr-docs-md-pre--table">
          <code>{buf.join('\n')}</code>
        </pre>
      );
      continue;
    }

    if (!line.trim()) {
      idx += 1;
      continue;
    }

    const para: string[] = [];
    while (
      idx < lines.length &&
      lines[idx].trim() &&
      !/^(#{1,6})\s+/.test(lines[idx]) &&
      !/^\s*```/.test(lines[idx]) &&
      !/^\s*[-*+]\s+/.test(lines[idx]) &&
      !/^\s*\d+[.)]\s+/.test(lines[idx]) &&
      !/^\s*>/.test(lines[idx]) &&
      !/^\s*\|.*\|\s*$/.test(lines[idx])
    ) {
      para.push(lines[idx].trim());
      idx += 1;
    }
    const paraKey = key++;
    nodes.push(
      <p key={paraKey} className="lr-docs-md-p">
        {renderMdInline(para.join(' '), `p${paraKey}`)}
      </p>
    );
  }

  return nodes;
}

/* ---------- File row ---------- */

interface DocumentFileRowProps {
  file: StudyResourceFile;
  defaultOpen: boolean;
}

function DocumentFileRow({ file, defaultOpen }: DocumentFileRowProps) {
  const { t, bi } = useStudyLanguage();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [textState, setTextState] = useState<TextPreviewState | null>(null);
  const [action, setAction] = useState<OpenActionState | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const label = bi(file.label, file.labelEn) || file.relativePath;
  const fileUrl = studyFileUrl(file.relativePath);
  const isPdf = file.ext === 'pdf';
  const isText = isTextKind(file.ext);
  const canPreview = isPdf || isText;
  const previewId = `lr-docs-preview-${file.id}`;

  useEffect(() => {
    return () => {
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
      }
      abortRef.current?.abort();
    };
  }, []);

  // Fetch text content on demand (first open only, cached afterwards)
  useEffect(() => {
    if (!isOpen || !isText) return;
    if (textState && textState.status !== 'error') return;

    const controller = new AbortController();
    abortRef.current = controller;
    setTextState({ status: 'loading' });

    fetch(fileUrl, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const raw = await res.text();
        const truncated = raw.length > MAX_PREVIEW_CHARS;
        setTextState({
          status: 'ready',
          text: truncated ? raw.slice(0, MAX_PREVIEW_CHARS) : raw,
          truncated,
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setTextState({
          status: 'error',
          message: err instanceof Error ? err.message : String(err),
        });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isText, fileUrl]);

  const runOpenAction = async (kind: 'open' | 'reveal') => {
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
    setAction({ kind, status: 'pending' });
    try {
      const res = await fetch('/api/open-study-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          kind === 'reveal'
            ? { relativePath: file.relativePath, revealInFolder: true }
            : { relativePath: file.relativePath }
        ),
      });
      let payload: { ok?: boolean; error?: string } = {};
      try {
        payload = (await res.json()) as { ok?: boolean; error?: string };
      } catch {
        // non-JSON response
      }
      if (!res.ok || payload.ok === false) {
        throw new Error(payload.error || `HTTP ${res.status}`);
      }
      setAction({ kind, status: 'ok' });
    } catch (err) {
      setAction({
        kind,
        status: 'error',
        message: err instanceof Error ? err.message : String(err),
      });
    }
    clearTimerRef.current = window.setTimeout(() => {
      setAction(null);
      clearTimerRef.current = null;
    }, 3200);
  };

  const statusText = (() => {
    if (!action) return '';
    if (action.status === 'pending') {
      return action.kind === 'reveal'
        ? t('Đang mở thư mục...', 'Opening folder...')
        : t('Đang mở tệp trên máy...', 'Opening file on desktop...');
    }
    if (action.status === 'ok') {
      return action.kind === 'reveal'
        ? t('Đã mở thư mục chứa tệp', 'Revealed file in Explorer')
        : t('Đã mở tệp bằng ứng dụng mặc định', 'Opened in default desktop app');
    }
    return `${t('Không mở được', 'Could not open')}: ${action.message ?? ''}`;
  })();

  const kindLabel =
    file.ext === 'code' ? codeLanguageLabel(file.relativePath) : KIND_LABEL[file.ext];

  return (
    <li className="lr-docs-item" data-open={isOpen ? 'true' : 'false'}>
      <div className="lr-docs-row">
        <span className="lr-docs-kind" data-kind={file.ext}>
          {renderKindIcon(file.ext)}
          <span className="lr-docs-kind-label">{kindLabel}</span>
        </span>

        <div className="lr-docs-meta">
          <span className="lr-docs-label">{renderInlineText(label)}</span>
          <span className="lr-docs-path" title={file.relativePath}>
            {file.relativePath}
          </span>
        </div>

        {file.sizeLabel ? (
          <span className="lr-docs-size tabular-nums">{file.sizeLabel}</span>
        ) : null}
      </div>

      <div className="lr-docs-actions">
        {canPreview ? (
          <button
            type="button"
            className={`lr-btn lr-btn--sm${isOpen ? ' lr-btn--active-toggle' : ''}`}
            aria-expanded={isOpen}
            aria-controls={previewId}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? (
              <EyeOff size={14} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye size={14} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>
              {isOpen
                ? t('Thu gọn khung xem', 'Collapse Viewer')
                : isPdf
                ? t('Xem PDF trực tiếp', 'Preview PDF Inline')
                : t('Xem nội dung tệp', 'Preview File Text')}
            </span>
          </button>
        ) : null}

        <button
          type="button"
          className="lr-btn lr-btn--sm"
          onClick={() => void runOpenAction('open')}
          disabled={action?.status === 'pending'}
        >
          <MonitorUp size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('Mở trên máy', 'Open Desktop File')}</span>
        </button>

        <button
          type="button"
          className="lr-btn lr-btn--sm"
          onClick={() => void runOpenAction('reveal')}
          disabled={action?.status === 'pending'}
        >
          <FolderOpen size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('Mở thư mục', 'Show in Folder')}</span>
        </button>

        {file.ext === 'pptx' || file.ext === 'docx' ? (
          <a className="lr-btn lr-btn--sm" href={fileUrl} download>
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('Tải xuống', 'Download')}</span>
          </a>
        ) : null}

        <span
          className="lr-docs-status"
          data-status={action?.status ?? 'idle'}
          role="status"
          aria-live="polite"
        >
          {action?.status === 'pending' ? (
            <Loader2
              size={13}
              strokeWidth={1.75}
              className="lr-docs-spin"
              aria-hidden="true"
            />
          ) : null}
          {action?.status === 'ok' ? (
            <CheckCircle2 size={13} strokeWidth={1.75} aria-hidden="true" />
          ) : null}
          {action?.status === 'error' ? (
            <AlertTriangle size={13} strokeWidth={1.75} aria-hidden="true" />
          ) : null}
          {statusText ? <span>{statusText}</span> : null}
        </span>
      </div>

      {isOpen && canPreview ? (
        <div className="lr-docs-preview" id={previewId}>
          <div className="lr-docs-preview-bar">
            <span className="lr-docs-preview-name">
              {renderInlineText(label)}
            </span>
            <div className="lr-docs-preview-tools">
              <a
                className="lr-btn lr-btn--sm"
                href={isPdf ? `${fileUrl}#view=FitH` : fileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('Mở tab mới', 'Open in New Tab')}</span>
              </a>
              <button
                type="button"
                className="lr-btn lr-btn--sm"
                onClick={() => setIsOpen(false)}
              >
                <EyeOff size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('Thu gọn khung xem', 'Collapse Viewer')}</span>
              </button>
            </div>
          </div>

          {isPdf ? (
            <iframe
              className="lr-docs-pdf-frame"
              src={`${fileUrl}#view=FitH`}
              title={`${t('Trình xem PDF', 'PDF viewer')}: ${label}`}
              loading="lazy"
            />
          ) : (
            <div className="lr-docs-text-frame" tabIndex={0}>
              {textState?.status === 'loading' || !textState ? (
                <div className="lr-docs-text-state">
                  <Loader2
                    size={16}
                    strokeWidth={1.75}
                    className="lr-docs-spin"
                    aria-hidden="true"
                  />
                  <span>{t('Đang tải nội dung tệp...', 'Loading file content...')}</span>
                </div>
              ) : null}

              {textState?.status === 'error' ? (
                <div className="lr-docs-text-state lr-docs-text-state--error">
                  <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {t('Không tải được nội dung', 'Could not load content')} (
                    {textState.message})
                  </span>
                </div>
              ) : null}

              {textState?.status === 'ready' ? (
                file.ext === 'md' ? (
                  <div className="lr-docs-md">{renderMarkdown(textState.text)}</div>
                ) : (
                  <pre className="lr-docs-code">
                    <code>{textState.text}</code>
                  </pre>
                )
              ) : null}

              {textState?.status === 'ready' && textState.truncated ? (
                <p className="lr-docs-truncated">
                  {t(
                    'Tệp quá dài, chỉ hiển thị phần đầu. Mở tab mới hoặc mở trên máy để xem toàn bộ.',
                    'File is long; only the beginning is shown. Open in a new tab or on desktop for the full file.'
                  )}
                </p>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </li>
  );
}

/* ---------- Block ---------- */

export function DocumentVaultBlock({ block }: DocumentVaultBlockProps) {
  const { t, bi } = useStudyLanguage();
  const title =
    bi(block.title, block.titleEn) ||
    t('Tài liệu gốc từ Documents\\Study', 'Original Study Files');
  const description =
    block.description || block.descriptionEn
      ? bi(block.description, block.descriptionEn)
      : '';

  const pdfCount = useMemo(
    () => block.files.filter((f) => f.ext === 'pdf').length,
    [block.files]
  );

  return (
    <section className="lr-docs-card lr-measure-wide">
      <header className="lr-docs-header">
        <span className="lr-docs-badge" aria-hidden="true">
          <FolderOpen size={15} strokeWidth={1.75} />
        </span>
        <div className="lr-docs-heading-group">
          <h3 className="lr-docs-title">{renderInlineText(title)}</h3>
          <span className="lr-docs-count tabular-nums">
            {block.files.length} {t('tệp', block.files.length === 1 ? 'file' : 'files')}
          </span>
        </div>
      </header>

      {description ? (
        <p className="lr-docs-desc">{renderInlineText(description)}</p>
      ) : null}

      {block.files.length === 0 ? (
        <p className="lr-docs-empty">
          {t(
            'Chưa gắn tệp học liệu nào cho khối này.',
            'No study files attached to this block yet.'
          )}
        </p>
      ) : (
        <ul className="lr-docs-list">
          {block.files.map((file) => (
            <DocumentFileRow
              key={file.id}
              file={file}
              defaultOpen={file.ext === 'pdf' && pdfCount === 1}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
