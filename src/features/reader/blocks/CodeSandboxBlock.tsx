import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Eye,
  EyeOff,
  Globe,
  Play,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import type { LessonBlock, StudyLanguage } from '../../../types/curriculum';
import { useStudyLanguage } from '../../../i18n/LanguageContext';
import {
  IdeSavedPathBar,
  OpenInIdeButton,
  type SavedPracticeFileInfo,
} from './OpenInIdeButton';
import { renderInlineText } from './ProseAndCalloutBlock';

type CodeSandboxBlockData = Extract<LessonBlock, { type: 'code_sandbox' }>;

const LANGUAGE_LABELS: Record<CodeSandboxBlockData['language'], string> = {
  html: 'HTML5',
  css: 'CSS3',
  javascript: 'JavaScript',
  java: 'Java',
  sql: 'SQL',
  c: 'C',
};

function buildPreviewSrcDoc(
  code: string,
  language: CodeSandboxBlockData['language'],
  lang: StudyLanguage
): string {
  const trimmed = code.trim();
  if (/<!doctype\s+html/i.test(trimmed) || /<html[\s>]/i.test(trimmed)) {
    return code;
  }

  if (language === 'css') {
    const demoText =
      lang === 'en' ? 'Live CSS Preview Box' : 'Khung xem thử CSS trực tiếp';
    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: system-ui, -apple-system, sans-serif; margin: 16px; color: #141413; background: #ffffff; }
  ${code}
</style>
</head>
<body>
  <div class="demo-box">${demoText}</div>
</body>
</html>`;
  }

  if (language === 'javascript') {
    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<style>
  body { font-family: ui-monospace, monospace; margin: 16px; font-size: 13px; color: #141413; background: #ffffff; }
  .log { padding: 6px 8px; border-bottom: 1px solid #e5e2da; }
</style>
</head>
<body>
  <div id="out"></div>
  <script>
    const out = document.getElementById('out');
    const origLog = console.log;
    console.log = (...args) => {
      origLog(...args);
      const row = document.createElement('div');
      row.className = 'log';
      row.textContent = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
      out.appendChild(row);
    };
    try {
      ${code}
    } catch (err) {
      console.log('Error:', err && err.message ? err.message : String(err));
    }
  </script>
</body>
</html>`;
  }

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body {
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    margin: 16px;
    line-height: 1.55;
    color: #141413;
    background: #ffffff;
  }
</style>
</head>
<body>
${code}
</body>
</html>`;
}

export interface CodeSandboxBlockProps {
  block: CodeSandboxBlockData;
  subjectCode?: string;
  lessonCode?: string;
}

export function CodeSandboxBlock({
  block,
  subjectCode,
  lessonCode,
}: CodeSandboxBlockProps) {
  const { lang, t, bi } = useStudyLanguage();

  const supportsPreview =
    Boolean(block.livePreview) || block.language === 'html';

  const [editableCode, setEditableCode] = useState(block.code);
  const [isPreviewOpen, setIsPreviewOpen] = useState(supportsPreview);
  const [runNonce, setRunNonce] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isSwappingCopy, setIsSwappingCopy] = useState(false);
  const [savedInfo, setSavedInfo] = useState<SavedPracticeFileInfo | null>(
    null
  );

  useEffect(() => {
    setEditableCode(block.code);
    setIsPreviewOpen(Boolean(block.livePreview) || block.language === 'html');
    setRunNonce(0);
    setSavedInfo(null);
  }, [block.id, block.code, block.livePreview, block.language]);

  const isModified = editableCode !== block.code;

  const lineCount = useMemo(() => {
    return Math.max(1, editableCode.split('\n').length);
  }, [editableCode]);

  const srcDoc = useMemo(() => {
    if (!supportsPreview) return '';
    return buildPreviewSrcDoc(editableCode, block.language, lang);
  }, [editableCode, block.language, supportsPreview, lang]);

  const descriptionText =
    block.description || block.descriptionEn
      ? bi(block.description, block.descriptionEn)
      : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(editableCode);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = editableCode;
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    }
    setIsSwappingCopy(true);
    window.setTimeout(() => {
      setCopied(true);
      setIsSwappingCopy(false);
    }, 70);
    window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  const handleRunLive = () => {
    setIsPreviewOpen(true);
    setRunNonce((n) => n + 1);
  };

  const handleReset = () => {
    setEditableCode(block.code);
    setRunNonce((n) => n + 1);
  };

  return (
    <section className="lr-sandbox lr-measure-wide">
      <div className="lr-sandbox-header">
        <div className="lr-sandbox-file">
          <Code2 size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="lr-sandbox-filename">{block.filename}</span>
          <span className="lr-sandbox-lang">
            {LANGUAGE_LABELS[block.language]}
          </span>
          {isModified ? (
            <span className="lr-sandbox-modified">
              {t('Đã sửa trực tiếp', 'Edited Live')}
            </span>
          ) : null}
        </div>

        <div className="lr-sandbox-actions">
          {isModified ? (
            <button
              type="button"
              className="lr-btn lr-btn--sm"
              onClick={handleReset}
            >
              <RotateCcw size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('Khôi phục mã gốc', 'Reset Original Code')}</span>
            </button>
          ) : null}

          {supportsPreview ? (
            <>
              <button
                type="button"
                className="lr-btn lr-btn--sm lr-btn--active-toggle"
                onClick={handleRunLive}
              >
                <Play size={13.5} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('Chạy thử trực tiếp', 'Run Live Preview')}</span>
              </button>
              <button
                type="button"
                className="lr-btn lr-btn--sm"
                onClick={() => setIsPreviewOpen((prev) => !prev)}
                aria-expanded={isPreviewOpen}
              >
                {isPreviewOpen ? (
                  <>
                    <EyeOff size={13.5} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('Ẩn khung xem', 'Hide Preview')}</span>
                  </>
                ) : (
                  <>
                    <Eye size={13.5} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('Mở khung xem', 'Show Preview')}</span>
                  </>
                )}
              </button>
            </>
          ) : null}

          <button
            type="button"
            className={`lr-btn lr-btn--sm${copied ? ' lr-btn--success' : ''}`}
            onClick={handleCopy}
          >
            <span
              className={`lr-btn-swap${
                isSwappingCopy ? ' lr-btn-swap--changing' : ''
              }`}
            >
              {copied ? (
                <>
                  <Check size={13.5} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('Đã chép mã', 'Copied Source')}</span>
                </>
              ) : (
                <>
                  <Copy size={13.5} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('Chép mã nguồn', 'Copy Source')}</span>
                </>
              )}
            </span>
          </button>

          <OpenInIdeButton
            filename={block.filename}
            language={block.language}
            code={editableCode}
            subjectCode={subjectCode}
            lessonCode={lessonCode}
            onSavedInfo={setSavedInfo}
          />
        </div>
      </div>

      <IdeSavedPathBar
        savedInfo={savedInfo}
        filename={block.filename}
        language={block.language}
        code={editableCode}
        subjectCode={subjectCode}
        lessonCode={lessonCode}
      />

      {descriptionText ? (
        <div className="lr-sandbox-desc">
          {renderInlineText(descriptionText)}
        </div>
      ) : null}

      <div
        className={`lr-sandbox-body${
          supportsPreview && isPreviewOpen ? ' lr-sandbox-body--split' : ''
        }`}
      >
        <div className="lr-code-pane">
          <div className="lr-code-editor-wrap">
            <div className="lr-code-gutter tabular-nums" aria-hidden="true">
              {Array.from({ length: lineCount }, (_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>
            <textarea
              className="lr-code-textarea"
              value={editableCode}
              onChange={(e) => setEditableCode(e.target.value)}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-label={t(
                `Trình sửa mã nguồn ${block.filename}`,
                `Source code editor for ${block.filename}`
              )}
            />
          </div>
          <div className="lr-code-footer-hint">
            <span>
              {supportsPreview
                ? t(
                    'Sửa mã nguồn trực tiếp để kiểm chứng kết quả ngay bên cạnh hoặc mở sang IDE',
                    'Edit code live to inspect the output side-by-side or open directly in your IDE'
                  )
                : t(
                    'Có thể sửa nhanh mã nguồn tại đây rồi bấm 1 chạm để mở thẳng vào phần mềm lập trình',
                    'Tweak the source code here, then open it in your IDE with one click'
                  )}
            </span>
            <span className="tabular-nums">
              {lineCount} {t('dòng', lineCount === 1 ? 'line' : 'lines')}
            </span>
          </div>
        </div>

        {supportsPreview && isPreviewOpen ? (
          <div className="lr-browser-pane">
            <div className="lr-browser-chrome">
              <div className="lr-browser-dots" aria-hidden="true">
                <span className="lr-browser-dot" />
                <span className="lr-browser-dot" />
                <span className="lr-browser-dot" />
              </div>
              <div
                className="lr-browser-url"
                title={`http://127.0.0.1:5500/${block.filename}`}
              >
                <Globe size={12.5} strokeWidth={1.75} aria-hidden="true" />
                <span>127.0.0.1:5500/{block.filename}</span>
              </div>
              <button
                type="button"
                className="lr-browser-reload"
                onClick={() => setRunNonce((n) => n + 1)}
                aria-label={t(
                  'Tải lại khung trình duyệt giả lập',
                  'Reload simulated browser preview'
                )}
                title={t('Tải lại khung chạy thử', 'Reload live preview')}
              >
                <RotateCw size={12.5} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <iframe
              key={`${block.id}-${runNonce}`}
              title={t(
                `Xem trực tiếp ${block.filename}`,
                `Live preview of ${block.filename}`
              )}
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              className="lr-sandbox-iframe"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
