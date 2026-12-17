import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  FolderOpen,
  TerminalSquare,
} from 'lucide-react';
import { useStudyLanguage } from '../../../i18n/LanguageContext';

export type SupportedCodeLanguage =
  | 'html'
  | 'css'
  | 'javascript'
  | 'java'
  | 'sql'
  | 'c';

export type IdeEditorId =
  | 'vscode'
  | 'antigravity'
  | 'intellij'
  | 'netbeans'
  | 'cursor'
  | 'pycharm'
  | 'explorer';

export interface DetectedIdeEditor {
  id: IdeEditorId;
  label: string;
  available: boolean;
  recommendedFor: SupportedCodeLanguage[];
}

interface EditorsApiPayload {
  ok: boolean;
  editors: DetectedIdeEditor[];
  practiceRoot: string;
  isFallback?: boolean;
}

export interface SavedPracticeFileInfo {
  editorId: string;
  editorLabel: string;
  relativePath: string;
  savedPath?: string;
  note?: string;
}

const PREF_BY_LANG_KEY = 'fpt_preferred_editor_by_lang_v1';
const PREF_GLOBAL_KEY = 'fpt_preferred_editor_v1';
const PREF_CHANGE_EVENT = 'fpt-ide-preference-updated';

const STATIC_FALLBACK_EDITORS: DetectedIdeEditor[] = [
  {
    id: 'vscode',
    label: 'VS Code',
    available: true,
    recommendedFor: ['html', 'css', 'javascript', 'sql', 'c'],
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    available: false,
    recommendedFor: ['html', 'css', 'javascript', 'java', 'sql', 'c'],
  },
  {
    id: 'intellij',
    label: 'IntelliJ IDEA',
    available: false,
    recommendedFor: ['java'],
  },
  {
    id: 'netbeans',
    label: 'Apache NetBeans',
    available: false,
    recommendedFor: ['java'],
  },
  {
    id: 'cursor',
    label: 'Cursor',
    available: false,
    recommendedFor: ['html', 'css', 'javascript'],
  },
  {
    id: 'pycharm',
    label: 'PyCharm',
    available: false,
    recommendedFor: [],
  },
  {
    id: 'explorer',
    label: 'File Explorer',
    available: false,
    recommendedFor: [],
  },
];

let cachedEditorsPromise: Promise<EditorsApiPayload> | null = null;
let cachedEditorsResolved: EditorsApiPayload | null = null;

export function fetchDetectedEditorsOnce(): Promise<EditorsApiPayload> {
  if (cachedEditorsResolved) {
    return Promise.resolve(cachedEditorsResolved);
  }
  if (cachedEditorsPromise) {
    return cachedEditorsPromise;
  }

  cachedEditorsPromise = fetch('/api/editors', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as EditorsApiPayload;
      if (!data || !Array.isArray(data.editors)) {
        throw new Error('Malformed editors payload');
      }
      cachedEditorsResolved = data;
      return data;
    })
    .catch(() => {
      const fallback: EditorsApiPayload = {
        ok: false,
        editors: STATIC_FALLBACK_EDITORS,
        practiceRoot: 'practice',
        isFallback: true,
      };
      cachedEditorsPromise = null;
      return fallback;
    });

  return cachedEditorsPromise;
}

function readPreferredEditorMap(): Partial<
  Record<SupportedCodeLanguage, IdeEditorId>
> {
  try {
    const raw = window.localStorage.getItem(PREF_BY_LANG_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function readGlobalPreferredEditor(): IdeEditorId | null {
  try {
    const raw = window.localStorage.getItem(PREF_GLOBAL_KEY);
    return raw ? (raw as IdeEditorId) : null;
  } catch {
    return null;
  }
}

function savePreferredEditorForLanguage(
  language: SupportedCodeLanguage,
  editorId: IdeEditorId
): void {
  try {
    const current = readPreferredEditorMap();
    const updated = { ...current, [language]: editorId };
    window.localStorage.setItem(PREF_BY_LANG_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(PREF_CHANGE_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

function pickSmartDefaultEditor(
  editors: DetectedIdeEditor[],
  language: SupportedCodeLanguage
): DetectedIdeEditor {
  const codingEditors = editors.filter(
    (item) => item.id !== 'explorer' && item.available
  );

  const findAvailable = (id: IdeEditorId | null | undefined) =>
    id ? codingEditors.find((item) => item.id === id) : undefined;

  const byLang = readPreferredEditorMap();
  const savedForLang = findAvailable(byLang[language]);
  if (savedForLang) {
    return savedForLang;
  }

  const savedGlobal = findAvailable(readGlobalPreferredEditor());
  if (savedGlobal) {
    return savedGlobal;
  }

  if (language === 'java') {
    return (
      findAvailable('intellij') ||
      findAvailable('netbeans') ||
      findAvailable('vscode') ||
      findAvailable('antigravity') ||
      codingEditors[0] ||
      STATIC_FALLBACK_EDITORS[0]
    );
  }

  return (
    findAvailable('vscode') ||
    findAvailable('antigravity') ||
    codingEditors[0] ||
    STATIC_FALLBACK_EDITORS[0]
  );
}

function getFileExtension(
  filename: string,
  language: SupportedCodeLanguage
): string {
  const dotIdx = filename.lastIndexOf('.');
  if (dotIdx > 0 && dotIdx < filename.length - 1) {
    return filename.slice(dotIdx);
  }
  const map: Record<SupportedCodeLanguage, string> = {
    html: '.html',
    css: '.css',
    javascript: '.js',
    java: '.java',
    sql: '.sql',
    c: '.c',
  };
  return map[language] || '.txt';
}

function ensureFilenameWithExtension(
  filename: string,
  language: SupportedCodeLanguage
): string {
  const trimmed = filename.trim() || 'practice';
  if (trimmed.includes('.')) return trimmed;
  return `${trimmed}${getFileExtension(trimmed, language)}`;
}

function triggerBlobDownload(filename: string, code: string): void {
  const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyTextSafe(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }
}

function openInWebPlayground(
  language: SupportedCodeLanguage,
  filename: string,
  code: string,
  t: (vi: string, en: string) => string,
  subjectCode?: string
): Promise<string> {
  const titlePrefix = subjectCode ? `${subjectCode} · ` : '';

  if (language === 'html' || language === 'css' || language === 'javascript') {
    const cssBoxLabel = t(
      'Khung kiểm thử CSS trực tuyến',
      'Online CSS Test Box'
    );
    const payload =
      language === 'html'
        ? {
            title: `${titlePrefix}${filename}`,
            html: code,
            editors: '100',
          }
        : language === 'css'
          ? {
              title: `${titlePrefix}${filename}`,
              html: `<div class="demo-box">${cssBoxLabel}</div>`,
              css: code,
              editors: '110',
            }
          : {
              title: `${titlePrefix}${filename}`,
              js: code,
              editors: '001',
            };

    const form = document.createElement('form');
    form.action = 'https://codepen.io/pen/define';
    form.method = 'POST';
    form.target = '_blank';
    form.style.display = 'none';

    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'data';
    input.value = JSON.stringify(payload);

    form.appendChild(input);
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);

    return Promise.resolve(
      t(
        'Đã mở mã nguồn trực tiếp trên CodePen',
        'Opened source code directly in CodePen'
      )
    );
  }

  const slugMap: Record<'java' | 'c' | 'sql', string> = {
    java: 'java',
    c: 'c',
    sql: 'postgresql',
  };
  const targetUrl = `https://onecompiler.com/${slugMap[language]}`;

  return copyTextSafe(code).then(() => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    return t(
      'Đã chép mã nguồn và mở OneCompiler — nhấn Ctrl+V để chạy ngay',
      'Copied source code and opened OneCompiler — press Ctrl+V to run'
    );
  });
}

function getRecommendationBadge(
  editor: DetectedIdeEditor,
  language: SupportedCodeLanguage,
  t: (vi: string, en: string) => string
): string | null {
  if (!editor.recommendedFor.includes(language)) {
    return null;
  }
  if (language === 'java') {
    return t('Gợi ý cho Java', 'Recommended for Java');
  }
  if (language === 'html' || language === 'css' || language === 'javascript') {
    return t('Gợi ý cho Web', 'Recommended for Web');
  }
  if (language === 'c') {
    return t('Gợi ý cho C', 'Recommended for C');
  }
  if (language === 'sql') {
    return t('Gợi ý cho SQL', 'Recommended for SQL');
  }
  return null;
}

export interface OpenInIdeButtonProps {
  filename: string;
  language: SupportedCodeLanguage;
  code: string;
  subjectCode?: string;
  lessonCode?: string;
  onSavedInfo?: (info: SavedPracticeFileInfo) => void;
}

export function OpenInIdeButton({
  filename,
  language,
  code,
  subjectCode,
  lessonCode,
  onSavedInfo,
}: OpenInIdeButtonProps) {
  const { t } = useStudyLanguage();
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chevronBtnRef = useRef<HTMLButtonElement | null>(null);

  const [editors, setEditors] = useState<DetectedIdeEditor[]>(
    () => cachedEditorsResolved?.editors ?? STATIC_FALLBACK_EDITORS
  );
  const [isFallbackMode, setIsFallbackMode] = useState<boolean>(
    () => Boolean(cachedEditorsResolved?.isFallback)
  );
  const [prefVersion, setPrefVersion] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuAlign, setMenuAlign] = useState<'right' | 'left'>('right');
  const [isLaunching, setIsLaunching] = useState(false);
  const [recentOpenedLabel, setRecentOpenedLabel] = useState<string | null>(
    null
  );
  const [isSwappingLabel, setIsSwappingLabel] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchDetectedEditorsOnce().then((payload) => {
      if (cancelled) return;
      setEditors(payload.editors);
      setIsFallbackMode(Boolean(payload.isFallback));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handlePrefSync = () => setPrefVersion((v) => v + 1);
    window.addEventListener(PREF_CHANGE_EVENT, handlePrefSync);
    return () => window.removeEventListener(PREF_CHANGE_EVENT, handlePrefSync);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        chevronBtnRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const activeEditor = useMemo(
    () => pickSmartDefaultEditor(editors, language),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editors, language, prefVersion]
  );

  const availableDesktopEditors = useMemo(
    () => editors.filter((item) => item.id !== 'explorer' && item.available),
    [editors]
  );

  const isExplorerAvailable = useMemo(
    () =>
      !isFallbackMode &&
      editors.some((item) => item.id === 'explorer' && item.available),
    [editors, isFallbackMode]
  );

  const resolvedFilename = useMemo(
    () => ensureFilenameWithExtension(filename, language),
    [filename, language]
  );

  const fileExt = useMemo(
    () => getFileExtension(resolvedFilename, language),
    [resolvedFilename, language]
  );

  const playgroundName =
    language === 'html' || language === 'css' || language === 'javascript'
      ? 'CodePen'
      : 'OneCompiler';

  const triggerSuccessSwap = (nextLabel: string) => {
    setIsSwappingLabel(true);
    window.setTimeout(() => {
      setRecentOpenedLabel(nextLabel);
      setIsSwappingLabel(false);
    }, 65);
    window.setTimeout(() => {
      setRecentOpenedLabel((current) =>
        current === nextLabel ? null : current
      );
    }, 2600);
  };

  const launchViaBackend = async (
    targetEditorId: IdeEditorId,
    labelHint: string
  ) => {
    if (isLaunching) return;
    setIsLaunching(true);

    try {
      const response = await fetch('/api/open-in-editor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          editorId: targetEditorId,
          subjectCode,
          lessonCode,
          filename: resolvedFilename,
          language,
          code,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = (await response.json()) as {
        ok: boolean;
        editorId: string;
        editorLabel: string;
        savedPath?: string;
        relativePath: string;
      };

      if (!result.ok) {
        throw new Error('Launch rejected');
      }

      const confirmedLabel =
        targetEditorId === 'explorer'
          ? t('Thư mục bài tập', 'Practice Folder')
          : result.editorLabel;
      triggerSuccessSwap(confirmedLabel);

      onSavedInfo?.({
        editorId: result.editorId,
        editorLabel: confirmedLabel,
        relativePath: result.relativePath,
        savedPath: result.savedPath,
      });
    } catch {
      // Static build / offline fallback: cleanly download source file so student never loses edits
      triggerBlobDownload(resolvedFilename, code);
      triggerSuccessSwap(
        t(`Tệp ${resolvedFilename}`, `File ${resolvedFilename}`)
      );
      onSavedInfo?.({
        editorId: targetEditorId,
        editorLabel: labelHint,
        relativePath: resolvedFilename,
        note: t(
          `Đã tải tệp ${resolvedFilename} trực tiếp về máy tính để mở trong ${labelHint}.`,
          `Downloaded ${resolvedFilename} to your computer to open in ${labelHint}.`
        ),
      });
    } finally {
      setIsLaunching(false);
    }
  };

  const handlePrimaryLaunch = () => {
    setIsMenuOpen(false);
    void launchViaBackend(activeEditor.id, activeEditor.label);
  };

  const handlePickEditorFromMenu = (editor: DetectedIdeEditor) => {
    savePreferredEditorForLanguage(language, editor.id);
    setIsMenuOpen(false);
    void launchViaBackend(editor.id, editor.label);
  };

  const handleOpenContainingFolder = () => {
    setIsMenuOpen(false);
    void launchViaBackend(
      'explorer',
      t('Mở thư mục bài tập', 'Open Practice Folder')
    );
  };

  const handleDownloadSource = () => {
    setIsMenuOpen(false);
    triggerBlobDownload(resolvedFilename, code);
    triggerSuccessSwap(t(`Tệp ${fileExt}`, `File ${fileExt}`));
    onSavedInfo?.({
      editorId: 'download',
      editorLabel: t('Tải tệp mã nguồn', 'Download Source File'),
      relativePath: resolvedFilename,
      note: t(
        `Đã tải tệp mã nguồn ${resolvedFilename} (UTF-8) về máy.`,
        `Downloaded UTF-8 source file ${resolvedFilename}.`
      ),
    });
  };

  const handleOpenWebPlayground = async () => {
    setIsMenuOpen(false);
    const note = await openInWebPlayground(
      language,
      resolvedFilename,
      code,
      t,
      subjectCode
    );
    triggerSuccessSwap(playgroundName);
    onSavedInfo?.({
      editorId: 'playground',
      editorLabel: playgroundName,
      relativePath: resolvedFilename,
      note,
    });
  };

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => {
      const next = !prev;
      if (next && containerRef.current) {
        const triggerRect = containerRef.current.getBoundingClientRect();
        const cardEl = containerRef.current.closest(
          '.lr-sandbox, .lr-practice-card'
        );
        const minLeftBoundary = cardEl
          ? cardEl.getBoundingClientRect().left
          : 16;
        setMenuAlign(
          triggerRect.right - 304 < minLeftBoundary ? 'left' : 'right'
        );
      }
      return next;
    });
  };

  const hasConfirmedState = Boolean(recentOpenedLabel);

  return (
    <div className="lr-ide-launcher" ref={containerRef}>
      <div
        className={`lr-ide-split${
          hasConfirmedState ? ' lr-ide-split--success' : ''
        }`}
      >
        <button
          type="button"
          className="lr-ide-primary"
          onClick={handlePrimaryLaunch}
          disabled={isLaunching}
          title={t(
            `Lưu tệp ${resolvedFilename} và mở ngay trong ${activeEditor.label}`,
            `Save ${resolvedFilename} and open in ${activeEditor.label}`
          )}
        >
          <span
            className={`lr-btn-swap${
              isSwappingLabel ? ' lr-btn-swap--changing' : ''
            }`}
          >
            {recentOpenedLabel ? (
              <>
                <Check size={13.5} strokeWidth={1.9} aria-hidden="true" />
                <span>
                  {t(
                    `Đã mở trong ${recentOpenedLabel}`,
                    `Opened in ${recentOpenedLabel}`
                  )}
                </span>
              </>
            ) : (
              <>
                <TerminalSquare
                  size={13.5}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  {isLaunching
                    ? t(
                        `Đang mở ${activeEditor.label}...`,
                        `Opening ${activeEditor.label}...`
                      )
                    : t(
                        `Mở trong ${activeEditor.label}`,
                        `Open in ${activeEditor.label}`
                      )}
                </span>
              </>
            )}
          </span>
        </button>

        <button
          ref={chevronBtnRef}
          type="button"
          className="lr-ide-chevron"
          aria-label={t('Chọn phần mềm mở code', 'Choose IDE or code editor')}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={handleToggleMenu}
        >
          <ChevronDown
            size={13.5}
            strokeWidth={1.85}
            aria-hidden="true"
            className={`lr-ide-chevron-icon${
              isMenuOpen ? ' lr-ide-chevron-icon--open' : ''
            }`}
          />
        </button>
      </div>

      <div
        id={menuId}
        role="menu"
        aria-label={t(
          'Chọn phần mềm lập trình để mở mã nguồn',
          'Select an IDE or editor to open source code'
        )}
        data-open={isMenuOpen ? 'true' : 'false'}
        data-align={menuAlign}
        className="lr-ide-popover"
      >
        <div className="lr-ide-popover-group">
          <div className="lr-ide-popover-heading">
            {t('Mở trực tiếp trên máy tính', 'Open on Desktop')}
          </div>

          {availableDesktopEditors.map((editor) => {
            const isCurrent = editor.id === activeEditor.id;
            const badge = getRecommendationBadge(editor, language, t);

            return (
              <button
                key={editor.id}
                type="button"
                role="menuitem"
                className={`lr-ide-option${
                  isCurrent ? ' lr-ide-option--active' : ''
                }`}
                onClick={() => handlePickEditorFromMenu(editor)}
              >
                <span className="lr-ide-option-left">
                  <Code2
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="lr-ide-option-icon"
                  />
                  <span className="lr-ide-option-label">{editor.label}</span>
                  {badge ? (
                    <span className="lr-ide-option-tag">{badge}</span>
                  ) : null}
                </span>

                {isCurrent ? (
                  <Check
                    size={14}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="lr-ide-option-check"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="lr-ide-popover-divider" role="separator" />

        <div className="lr-ide-popover-group">
          {isExplorerAvailable ? (
            <button
              type="button"
              role="menuitem"
              className="lr-ide-option"
              onClick={handleOpenContainingFolder}
            >
              <span className="lr-ide-option-left">
                <FolderOpen
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="lr-ide-option-icon"
                />
                <span className="lr-ide-option-label">
                  {t('Mở thư mục chứa tệp', 'Open Containing Folder')}
                </span>
              </span>
            </button>
          ) : null}

          <button
            type="button"
            role="menuitem"
            className="lr-ide-option"
            onClick={handleDownloadSource}
          >
            <span className="lr-ide-option-left">
              <Download
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="lr-ide-option-icon"
              />
              <span className="lr-ide-option-label">
                {t(
                  `Tải tệp mã nguồn (${fileExt})`,
                  `Download Source File (${fileExt})`
                )}
              </span>
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            className="lr-ide-option"
            onClick={() => void handleOpenWebPlayground()}
          >
            <span className="lr-ide-option-left">
              <ExternalLink
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="lr-ide-option-icon"
              />
              <span className="lr-ide-option-label">
                {t('Mở trên Web Playground', 'Open in Web Playground')}
              </span>
              <span className="lr-ide-option-tag lr-ide-option-tag--neutral">
                {playgroundName}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export interface IdeSavedPathBarProps {
  savedInfo: SavedPracticeFileInfo | null;
  filename: string;
  language: SupportedCodeLanguage;
  code: string;
  subjectCode?: string;
  lessonCode?: string;
}

export function IdeSavedPathBar({
  savedInfo,
  filename,
  language,
  code,
  subjectCode,
  lessonCode,
}: IdeSavedPathBarProps) {
  const { t } = useStudyLanguage();
  const [openingFolder, setOpeningFolder] = useState(false);

  if (!savedInfo) {
    return null;
  }

  const handleOpenFolderQuick = async () => {
    if (openingFolder) return;
    setOpeningFolder(true);
    try {
      await fetch('/api/open-in-editor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          editorId: 'explorer',
          subjectCode,
          lessonCode,
          filename: ensureFilenameWithExtension(filename, language),
          language,
          code,
        }),
      });
    } catch {
      // ignore offline error
    } finally {
      setOpeningFolder(false);
    }
  };

  const isLocalWorkspaceSave =
    !savedInfo.note && savedInfo.relativePath.startsWith('practice/');

  return (
    <div className="lr-ide-saved-bar" role="status" aria-live="polite">
      <div className="lr-ide-saved-copy">
        <CheckCircle2
          size={14}
          strokeWidth={1.85}
          aria-hidden="true"
          className="lr-ide-saved-icon"
        />
        {savedInfo.note ? (
          <span>{savedInfo.note}</span>
        ) : (
          <span>
            {t('Đã lưu tại', 'Saved to')}{' '}
            <code className="lr-ide-saved-code">{savedInfo.relativePath}</code>
          </span>
        )}
      </div>

      {isLocalWorkspaceSave ? (
        <button
          type="button"
          className="lr-ide-folder-btn"
          onClick={() => void handleOpenFolderQuick()}
          disabled={openingFolder}
        >
          <FolderOpen size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('Mở thư mục', 'Open Folder')}</span>
        </button>
      ) : null}
    </div>
  );
}
