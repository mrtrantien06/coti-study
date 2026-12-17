import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { seedCurriculum } from './src/data/seedCurriculum';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'curriculum.json');
const PRACTICE_DIR = path.resolve(process.cwd(), 'practice');

type CodeLanguage = 'html' | 'css' | 'javascript' | 'java' | 'sql' | 'c';

export type EditorId =
  | 'vscode'
  | 'antigravity'
  | 'intellij'
  | 'netbeans'
  | 'cursor'
  | 'pycharm'
  | 'explorer';

interface DetectedEditorRecord {
  id: EditorId;
  label: string;
  available: boolean;
  recommendedFor: CodeLanguage[];
  executablePath: string | null;
}

const LANGUAGE_EXTENSIONS: Record<string, string> = {
  html: '.html',
  css: '.css',
  javascript: '.js',
  java: '.java',
  sql: '.sql',
  c: '.c',
};

let cachedEditors: DetectedEditorRecord[] | null = null;

function findExistingPath(candidates: (string | null | undefined)[]): string | null {
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return candidate;
      }
    } catch {
      // ignore inaccessible path
    }
  }
  return null;
}

function scanWildcardDir(
  parentDir: string,
  dirPattern: RegExp,
  relativeExePaths: string[]
): string | null {
  try {
    if (!fs.existsSync(parentDir)) return null;
    const entries = fs
      .readdirSync(parentDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && dirPattern.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

    for (const dirName of entries) {
      for (const relExe of relativeExePaths) {
        const full = path.join(parentDir, dirName, relExe);
        if (fs.existsSync(full) && fs.statSync(full).isFile()) {
          return full;
        }
      }
    }
  } catch {
    // ignore scan errors
  }
  return null;
}

function findInSystemPath(binaryNames: string[]): string | null {
  const rawPath = process.env.PATH || process.env.Path || '';
  if (!rawPath) return null;
  const pathDirs = rawPath
    .split(path.delimiter)
    .map((segment) => segment.trim().replace(/^"+|"+$/g, ''))
    .filter(Boolean);

  for (const binName of binaryNames) {
    for (const dir of pathDirs) {
      const candidate = path.join(dir, binName);
      try {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return candidate;
        }
      } catch {
        // ignore inaccessible PATH entry
      }
    }
  }
  return null;
}

function detectInstalledEditors(): DetectedEditorRecord[] {
  if (cachedEditors) {
    return cachedEditors;
  }

  const localAppData =
    process.env.LOCALAPPDATA ||
    (process.env.USERPROFILE
      ? path.join(process.env.USERPROFILE, 'AppData', 'Local')
      : '');
  const programFiles = process.env.ProgramFiles || 'C:\\Program Files';
  const programFilesX86 =
    process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
  const winDir = process.env.WINDIR || 'C:\\Windows';

  // 1. VS Code
  const vscodeCmdFromPath = findInSystemPath(['Code.exe', 'code.exe', 'code.cmd']);
  const vscodeExeFromCmd =
    vscodeCmdFromPath && vscodeCmdFromPath.toLowerCase().endsWith('.cmd')
      ? path.resolve(path.dirname(vscodeCmdFromPath), '..', 'Code.exe')
      : null;
  const vscodePath = findExistingPath([
    localAppData
      ? path.join(localAppData, 'Programs', 'Microsoft VS Code', 'Code.exe')
      : null,
    path.join(programFiles, 'Microsoft VS Code', 'Code.exe'),
    path.join(programFilesX86, 'Microsoft VS Code', 'Code.exe'),
    vscodeExeFromCmd,
    vscodeCmdFromPath,
  ]);

  // 2. Antigravity
  const agyPath = findExistingPath([
    localAppData ? path.join(localAppData, 'agy', 'bin', 'agy.exe') : null,
    localAppData
      ? path.join(localAppData, 'Programs', 'Antigravity', 'Antigravity.exe')
      : null,
    findInSystemPath(['agy.exe', 'agy.cmd']),
  ]);

  // 3. IntelliJ IDEA
  const intellijPath = findExistingPath([
    scanWildcardDir(path.join(programFiles, 'JetBrains'), /^IntelliJ IDEA/i, [
      path.join('bin', 'idea64.exe'),
    ]),
    localAppData
      ? scanWildcardDir(path.join(localAppData, 'Programs'), /^IntelliJ IDEA/i, [
          path.join('bin', 'idea64.exe'),
        ])
      : null,
    findInSystemPath(['idea64.exe', 'idea.cmd']),
  ]);

  // 4. Apache NetBeans
  const netbeansPath = findExistingPath([
    scanWildcardDir(programFiles, /^(Apache\s+)?NetBeans/i, [
      path.join('netbeans', 'bin', 'netbeans64.exe'),
      path.join('bin', 'netbeans64.exe'),
    ]),
    scanWildcardDir(programFilesX86, /^(Apache\s+)?NetBeans/i, [
      path.join('netbeans', 'bin', 'netbeans64.exe'),
      path.join('bin', 'netbeans64.exe'),
    ]),
    findInSystemPath(['netbeans64.exe', 'netbeans.exe']),
  ]);

  // 5. Cursor
  const cursorCmdFromPath = findInSystemPath([
    'Cursor.exe',
    'cursor.exe',
    'cursor.cmd',
  ]);
  const cursorExeFromCmd =
    cursorCmdFromPath && cursorCmdFromPath.toLowerCase().endsWith('.cmd')
      ? path.resolve(
          path.dirname(cursorCmdFromPath),
          '..',
          '..',
          '..',
          'Cursor.exe'
        )
      : null;
  const cursorPath = findExistingPath([
    localAppData
      ? path.join(localAppData, 'Programs', 'cursor', 'Cursor.exe')
      : null,
    path.join(programFiles, 'cursor', 'Cursor.exe'),
    cursorExeFromCmd,
    cursorCmdFromPath,
  ]);

  // 6. PyCharm
  const pycharmPath = findExistingPath([
    scanWildcardDir(path.join(programFiles, 'JetBrains'), /^PyCharm/i, [
      path.join('bin', 'pycharm64.exe'),
    ]),
    localAppData
      ? scanWildcardDir(path.join(localAppData, 'Programs'), /^PyCharm/i, [
          path.join('bin', 'pycharm64.exe'),
        ])
      : null,
    findInSystemPath(['pycharm64.exe', 'pycharm.cmd']),
  ]);

  // 7. Windows Explorer
  const explorerPath = findExistingPath([
    path.join(winDir, 'explorer.exe'),
    'C:\\Windows\\explorer.exe',
  ]);

  cachedEditors = [
    {
      id: 'vscode',
      label: 'VS Code',
      available: Boolean(vscodePath),
      recommendedFor: ['html', 'css', 'javascript', 'sql', 'c'],
      executablePath: vscodePath,
    },
    {
      id: 'antigravity',
      label: 'Antigravity',
      available: Boolean(agyPath),
      recommendedFor: ['html', 'css', 'javascript', 'java', 'sql', 'c'],
      executablePath: agyPath,
    },
    {
      id: 'intellij',
      label: 'IntelliJ IDEA',
      available: Boolean(intellijPath),
      recommendedFor: ['java'],
      executablePath: intellijPath,
    },
    {
      id: 'netbeans',
      label: 'Apache NetBeans',
      available: Boolean(netbeansPath),
      recommendedFor: ['java'],
      executablePath: netbeansPath,
    },
    {
      id: 'cursor',
      label: 'Cursor',
      available: Boolean(cursorPath),
      recommendedFor: ['html', 'css', 'javascript'],
      executablePath: cursorPath,
    },
    {
      id: 'pycharm',
      label: 'PyCharm',
      available: Boolean(pycharmPath),
      recommendedFor: [],
      executablePath: pycharmPath,
    },
    {
      id: 'explorer',
      label: 'Mở thư mục bài tập',
      available: Boolean(explorerPath),
      recommendedFor: [],
      executablePath: explorerPath,
    },
  ];

  return cachedEditors;
}

function sanitizeSegment(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = path
    .basename(raw.trim())
    .replace(/\.\.+/g, '')
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '-')
    .replace(/^[.\s-]+|[.\s-]+$/g, '')
    .slice(0, 64);
  return cleaned || fallback;
}

function sanitizeFilename(raw: unknown, language: string): string {
  const extForLang = LANGUAGE_EXTENSIONS[language.toLowerCase()] || '.txt';
  const baseRaw =
    typeof raw === 'string' && raw.trim() ? path.basename(raw.trim()) : '';
  let cleaned = baseRaw
    .replace(/\.\.+/g, '')
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '-')
    .replace(/^[.\s]+|[.\s]+$/g, '')
    .slice(0, 96);

  if (!cleaned) {
    cleaned = language.toLowerCase() === 'java' ? `Main${extForLang}` : `practice${extForLang}`;
  }

  const currentExt = path.extname(cleaned);
  if (!currentExt) {
    cleaned = `${cleaned}${extForLang}`;
  }
  return cleaned;
}

function buildEditorSpawnArgs(
  editorId: EditorId,
  lessonDir: string,
  targetFile: string
): string[] {
  switch (editorId) {
    case 'vscode':
    case 'cursor':
      return [lessonDir, '-g', `${targetFile}:1:1`];
    case 'antigravity':
    case 'intellij':
    case 'pycharm':
      return [lessonDir, targetFile];
    case 'netbeans':
      return ['--open', targetFile];
    case 'explorer':
      return [`/select,${targetFile}`];
  }
}

function spawnEditorDetached(executablePath: string, args: string[]): void {
  const cleanEnv = { ...process.env };
  delete cleanEnv.ELECTRON_RUN_AS_NODE;

  const isCmdScript = /\.(cmd|bat)$/i.test(executablePath);
  if (!isCmdScript) {
    const child = spawn(executablePath, args, {
      detached: true,
      stdio: 'ignore',
      shell: false,
      env: cleanEnv,
    });
    child.on('error', () => {
      // prevent unhandled process crash on detached GUI launch failure
    });
    child.unref();
    return;
  }

  // Fallback for .cmd wrappers on Windows using ComSpec without shell-interpolating user input
  const comSpec = process.env.ComSpec || 'C:\\Windows\\System32\\cmd.exe';
  const child = spawn(comSpec, ['/d', '/c', executablePath, ...args], {
    detached: true,
    stdio: 'ignore',
    shell: false,
    windowsHide: true,
    env: cleanEnv,
  });
  child.on('error', () => {
    // ignore detached spawn errors
  });
  child.unref();
}

function ensureSeedFile(): string {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const initialJson = JSON.stringify(seedCurriculum, null, 2);
    writeJsonAtomically(initialJson);
    return initialJson;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    JSON.parse(raw);
    return raw;
  } catch {
    const fallbackJson = JSON.stringify(seedCurriculum, null, 2);
    writeJsonAtomically(fallbackJson);
    return fallbackJson;
  }
}

function writeJsonAtomically(formattedJson: string): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DATA_FILE}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tmpFile, formattedJson, 'utf-8');
    fs.renameSync(tmpFile, DATA_FILE);
  } catch {
    // Windows fallback if rename encounters transient file handle lock
    try {
      if (fs.existsSync(tmpFile)) {
        fs.unlinkSync(tmpFile);
      }
    } catch {
      // ignore cleanup error
    }
    fs.writeFileSync(DATA_FILE, formattedJson, 'utf-8');
  }
}

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer | string) => {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk, 'utf-8') : chunk);
    });
    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf-8'));
    });
    req.on('error', reject);
  });
}

function attachCurriculumMiddleware(middlewares: Connect.Server): void {
  middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: Connect.NextFunction) => {
    const urlPath = req.url?.split('?')[0];
    if (urlPath === '/favicon.ico') {
      res.statusCode = 204;
      res.end();
      return;
    }

    if (urlPath === '/api/editors') {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');

      if (req.method !== 'GET') {
        res.statusCode = 405;
        res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
        return;
      }

      const editors = detectInstalledEditors().map(
        ({ id, label, available, recommendedFor }) => ({
          id,
          label,
          available,
          recommendedFor,
        })
      );
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          ok: true,
          editors,
          practiceRoot: 'practice',
        })
      );
      return;
    }

    if (urlPath === '/api/open-in-editor') {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');

      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
        return;
      }

      try {
        const rawBody = await readRequestBody(req);
        const parsed = JSON.parse(rawBody) as {
          editorId?: string;
          subjectCode?: string;
          lessonCode?: string;
          filename?: string;
          language?: string;
          code?: string;
          dryRun?: boolean;
        };

        if (!parsed || typeof parsed !== 'object') {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: 'Dữ liệu yêu cầu không hợp lệ.' }));
          return;
        }

        const editorId = typeof parsed.editorId === 'string' ? parsed.editorId : '';
        const language = typeof parsed.language === 'string' ? parsed.language : 'html';
        const code = typeof parsed.code === 'string' ? parsed.code : null;

        if (code === null) {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: 'Thiếu nội dung mã nguồn cần mở.' }));
          return;
        }

        const editors = detectInstalledEditors();
        const targetEditor = editors.find((item) => item.id === editorId);
        if (
          !targetEditor ||
          !targetEditor.available ||
          !targetEditor.executablePath ||
          !fs.existsSync(targetEditor.executablePath)
        ) {
          res.statusCode = 404;
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Không tìm thấy phần mềm lập trình được chọn trên máy tính này.',
            })
          );
          return;
        }

        const safeSubject = sanitizeSegment(parsed.subjectCode, 'GENERAL');
        const safeLesson = sanitizeSegment(parsed.lessonCode, 'practice');
        const safeFilename = sanitizeFilename(parsed.filename, language);

        const lessonDir = path.resolve(PRACTICE_DIR, safeSubject, safeLesson);
        const targetFile = path.resolve(lessonDir, safeFilename);
        const relToPractice = path.relative(PRACTICE_DIR, targetFile);

        if (
          !relToPractice ||
          relToPractice.startsWith('..') ||
          path.isAbsolute(relToPractice)
        ) {
          res.statusCode = 400;
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Đường dẫn tệp bài tập vượt ngoài thư mục an toàn.',
            })
          );
          return;
        }

        fs.mkdirSync(lessonDir, { recursive: true });
        fs.writeFileSync(targetFile, code, 'utf-8');

        const relativePath = `practice/${relToPractice.split(path.sep).join('/')}`;
        const spawnArgs = buildEditorSpawnArgs(
          targetEditor.id,
          lessonDir,
          targetFile
        );

        if (parsed.dryRun === true) {
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              ok: true,
              dryRun: true,
              editorId: targetEditor.id,
              editorLabel: targetEditor.label,
              savedPath: targetFile,
              relativePath,
            })
          );
          return;
        }

        spawnEditorDetached(targetEditor.executablePath, spawnArgs);

        res.statusCode = 200;
        res.end(
          JSON.stringify({
            ok: true,
            editorId: targetEditor.id,
            editorLabel: targetEditor.label,
            savedPath: targetFile,
            relativePath,
          })
        );
      } catch (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: String(err) }));
      }
      return;
    }

    if (urlPath !== '/api/curriculum') {
      next();
      return;
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'GET') {
      try {
        const json = ensureSeedFile();
        res.statusCode = 200;
        res.end(json);
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ ok: false, error: String(err) }));
      }
      return;
    }

    if (req.method === 'PUT') {
      try {
        const rawBody = await readRequestBody(req);
        const parsed = JSON.parse(rawBody);
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.semesters)) {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: 'Payload thiếu danh sách semesters hợp lệ.' }));
          return;
        }
        const formatted = JSON.stringify(parsed, null, 2);
        writeJsonAtomically(formatted);
        res.statusCode = 200;
        res.end(JSON.stringify({ ok: true }));
      } catch (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: String(err) }));
      }
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
  });
}

/* ------------------------------------------------------------------ */
/* Study Vault: read-only access to user's Documents\Study folder     */
/* ------------------------------------------------------------------ */

const STUDY_ROOT =
  process.env.FPT_STUDY_ROOT?.trim() || path.join(os.homedir(), 'Documents', 'Study');
const STUDY_SCAN_DIRS = ['Kỳ 1', 'Kỳ 2', 'Kỳ 3', 'JAVAKY2/DeVaTaiNguyen', 'HTML.CSS,JS'];
const STUDY_TREE_TTL_MS = 10_000;
const STUDY_TREE_MAX_FILES = 8000;
const STUDY_TREE_MAX_DEPTH = 14;

const STUDY_ALLOWED_EXTS = new Set([
  '.pdf',
  '.docx',
  '.doc',
  '.pptx',
  '.ppt',
  '.md',
  '.txt',
  '.c',
  '.java',
  '.asm',
  '.html',
  '.css',
  '.js',
  '.sql',
  '.py',
]);

const STUDY_BLOCKED_SEGMENT_PATTERNS: RegExp[] = [
  /^key\.(md|txt)$/i,
  /token/i,
  /\.env/i,
  /^(EOS_|Eos_|ClientPEA)/i,
  /^(node_modules|\.git|\.idea|\.venv|out|target|build|dist|Cong_Cu_Phu_Tro|ollama_stealth)$/i,
  /^~\$/,
];

const STUDY_TEXT_EXTS = new Set(['.md', '.txt', '.c', '.java', '.asm', '.py', '.sql', '.css', '.js']);
const STUDY_DOWNLOAD_EXTS = new Set(['.docx', '.doc', '.pptx', '.ppt']);

interface StudyTreeFile {
  relativePath: string;
  name: string;
  folder: string;
  ext: string;
  sizeBytes: number;
  sizeLabel: string;
}

let studyTreeCache: { at: number; files: StudyTreeFile[] } | null = null;

function isBlockedStudySegment(segment: string): boolean {
  return STUDY_BLOCKED_SEGMENT_PATTERNS.some((pattern) => pattern.test(segment));
}

function isInsideStudyRoot(absPath: string): boolean {
  const rel = path.relative(STUDY_ROOT, absPath);
  return Boolean(rel) && !rel.startsWith('..') && !path.isAbsolute(rel);
}

/**
 * Validates a path (relative to STUDY_ROOT, or absolute inside it) and returns
 * the normalized absolute + forward-slash relative path, or null when blocked.
 * Does not check existence.
 */
function isAllowedStudyPath(
  relOrAbs: unknown
): { absPath: string; relativePath: string } | null {
  if (typeof relOrAbs !== 'string') return null;
  const raw = relOrAbs.trim();
  if (!raw || raw.length > 1024 || raw.includes('\0')) return null;

  const rawSegments = raw.split(/[\\/]+/).filter(Boolean);
  if (rawSegments.some((segment) => segment === '..')) return null;

  const absPath = path.resolve(STUDY_ROOT, raw.replace(/\//g, path.sep));
  if (!isInsideStudyRoot(absPath)) return null;

  const segments = path.relative(STUDY_ROOT, absPath).split(path.sep).filter(Boolean);
  if (segments.length === 0) return null;
  // Reject alternate data streams / drive tricks inside segments
  if (segments.some((segment) => segment.includes(':'))) return null;
  if (segments.some(isBlockedStudySegment)) return null;

  const ext = path.extname(segments[segments.length - 1]).toLowerCase();
  if (!STUDY_ALLOWED_EXTS.has(ext)) return null;

  return { absPath, relativePath: segments.join('/') };
}

/** Finds the file on disk (tolerating NFC/NFD differences) and re-checks symlink targets. */
function locateStudyFile(absPath: string): string | null {
  const candidates = Array.from(
    new Set([absPath, absPath.normalize('NFC'), absPath.normalize('NFD')])
  );
  for (const candidate of candidates) {
    try {
      if (!fs.existsSync(candidate)) continue;
      const stat = fs.statSync(candidate);
      if (!stat.isFile()) continue;
      const real = fs.realpathSync(candidate);
      if (!isInsideStudyRoot(real)) return null;
      return candidate;
    } catch {
      // ignore inaccessible candidate
    }
  }
  return null;
}

function formatStudySize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function scanStudyTree(): StudyTreeFile[] {
  const files: StudyTreeFile[] = [];

  const walk = (absDir: string, depth: number) => {
    if (depth > STUDY_TREE_MAX_DEPTH || files.length >= STUDY_TREE_MAX_FILES) return;
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(absDir, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name, 'vi', { numeric: true }));

    for (const entry of entries) {
      if (files.length >= STUDY_TREE_MAX_FILES) return;
      if (isBlockedStudySegment(entry.name)) continue;
      const absEntry = path.join(absDir, entry.name);

      if (entry.isDirectory()) {
        walk(absEntry, depth + 1);
        continue;
      }
      if (!entry.isFile()) continue; // skip symlinks / junctions

      const allowed = isAllowedStudyPath(path.relative(STUDY_ROOT, absEntry));
      if (!allowed) continue;

      let sizeBytes = 0;
      try {
        sizeBytes = fs.statSync(absEntry).size;
      } catch {
        continue;
      }
      const slash = allowed.relativePath.lastIndexOf('/');
      files.push({
        relativePath: allowed.relativePath,
        name: entry.name,
        folder: slash >= 0 ? allowed.relativePath.slice(0, slash) : '',
        ext: path.extname(entry.name).slice(1).toLowerCase(),
        sizeBytes,
        sizeLabel: formatStudySize(sizeBytes),
      });
    }
  };

  for (const scanDir of STUDY_SCAN_DIRS) {
    const absDir = path.resolve(STUDY_ROOT, scanDir.replace(/\//g, path.sep));
    if (!isInsideStudyRoot(absDir)) continue;
    try {
      if (!fs.existsSync(absDir)) continue;
      const stat = fs.statSync(absDir);
      if (!stat.isDirectory()) continue;
    } catch {
      continue;
    }
    walk(absDir, 0);
  }
  return files;
}

function getStudyTree(forceRefresh: boolean): StudyTreeFile[] {
  const now = Date.now();
  if (!forceRefresh && studyTreeCache && now - studyTreeCache.at < STUDY_TREE_TTL_MS) {
    return studyTreeCache.files;
  }
  const files = scanStudyTree();
  studyTreeCache = { at: now, files };
  return files;
}

function studyContentType(ext: string): string {
  if (ext === '.pdf') return 'application/pdf';
  if (ext === '.html') return 'text/html; charset=utf-8';
  if (STUDY_TEXT_EXTS.has(ext)) return 'text/plain; charset=utf-8';
  return 'application/octet-stream';
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function serveStudyFile(req: IncomingMessage, res: ServerResponse, absPath: string): void {
  const ext = path.extname(absPath).toLowerCase();
  const stat = fs.statSync(absPath);
  const total = stat.size;
  const fileName = path.basename(absPath);
  const asciiName = fileName.replace(/[^\x20-\x7e]/g, '_').replace(/["\\]/g, '_');
  const disposition = STUDY_DOWNLOAD_EXTS.has(ext) ? 'attachment' : 'inline';

  res.setHeader('Content-Type', studyContentType(ext));
  res.setHeader(
    'Content-Disposition',
    `${disposition}; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(fileName)}`
  );
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'private, max-age=60');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (ext === '.html') {
    // Render the user's HTML exercises isolated from the app origin
    res.setHeader('Content-Security-Policy', 'sandbox allow-scripts');
  }

  let start = 0;
  let end = total - 1;
  const rangeHeader = req.headers.range;
  if (typeof rangeHeader === 'string' && total > 0) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (match && (match[1] || match[2])) {
      if (match[1]) {
        start = Number(match[1]);
        end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
      } else {
        const suffix = Number(match[2]);
        start = Math.max(total - suffix, 0);
      }
      if (start > end || start >= total) {
        res.statusCode = 416;
        res.setHeader('Content-Range', `bytes */${total}`);
        res.end();
        return;
      }
      res.statusCode = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
    } else {
      res.statusCode = 200;
    }
  } else {
    res.statusCode = 200;
  }

  res.setHeader('Content-Length', String(total === 0 ? 0 : end - start + 1));
  if (req.method === 'HEAD' || total === 0) {
    res.end();
    return;
  }
  const stream = fs.createReadStream(absPath, { start, end });
  stream.on('error', () => {
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  });
  stream.pipe(res);
}

function attachStudyVaultMiddleware(middlewares: Connect.Server): void {
  middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: Connect.NextFunction) => {
    const url = new URL(req.url || '/', 'http://localhost');
    const urlPath = url.pathname;

    if (urlPath === '/api/study-tree') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const files = getStudyTree(url.searchParams.get('refresh') === '1');
        sendJson(res, 200, { ok: true, root: STUDY_ROOT, totalFiles: files.length, files });
      } catch (err) {
        sendJson(res, 500, { ok: false, error: String(err) });
      }
      return;
    }

    if (urlPath === '/api/study-file') {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      const allowed = isAllowedStudyPath(url.searchParams.get('path'));
      if (!allowed) {
        sendJson(res, 403, { ok: false, error: 'Tệp này không được phép truy cập.' });
        return;
      }
      const located = locateStudyFile(allowed.absPath);
      if (!located) {
        sendJson(res, 404, { ok: false, error: 'Không tìm thấy tệp trong Documents\\Study.' });
        return;
      }
      try {
        serveStudyFile(req, res, located);
      } catch (err) {
        sendJson(res, 500, { ok: false, error: String(err) });
      }
      return;
    }

    if (urlPath === '/api/open-study-file') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const rawBody = await readRequestBody(req);
        const parsed = JSON.parse(rawBody || '{}') as {
          relativePath?: unknown;
          revealInFolder?: unknown;
          dryRun?: unknown;
        };
        const allowed = isAllowedStudyPath(parsed?.relativePath);
        if (!allowed) {
          sendJson(res, 403, { ok: false, error: 'Tệp này không được phép mở.' });
          return;
        }
        const located = locateStudyFile(allowed.absPath);
        if (!located) {
          sendJson(res, 404, { ok: false, error: 'Không tìm thấy tệp trong Documents\\Study.' });
          return;
        }
        const revealInFolder = parsed.revealInFolder === true;
        if (parsed.dryRun === true) {
          sendJson(res, 200, { ok: true, dryRun: true, absPath: located, revealInFolder });
          return;
        }
        const explorer = 'C:\\Windows\\explorer.exe';
        const child = spawn(explorer, revealInFolder ? [`/select,${located}`] : [located], {
          detached: true,
          stdio: 'ignore',
          shell: false,
        });
        child.on('error', () => {
          // ignore detached launch failure
        });
        child.unref();
        sendJson(res, 200, { ok: true, absPath: located, revealInFolder });
      } catch (err) {
        sendJson(res, 400, { ok: false, error: String(err) });
      }
      return;
    }

    next();
  });
}

/* ------------------------------------------------------------------ */
/* Auth Backend: data/users.json + scryptSync + session tokens        */
/* ------------------------------------------------------------------ */

const USERS_FILE = path.join(DATA_DIR, 'users.json');

interface StoredUser {
  id: string;
  name: string;
  email: string;
  provider: 'local' | 'google';
  role: 'student' | 'admin';
  avatarInitials: string;
  major?: string;
  currentSemesterId?: string;
  googleSub?: string;
  passwordSalt?: string;
  passwordHash?: string;
  createdAt: string;
  lastLoginAt: string;
}

interface UsersStoreData {
  users: StoredUser[];
  sessions: Record<string, { userId: string; createdAt: string }>;
}

function writeFileAtomically(targetPath: string, content: string): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${targetPath}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tmpFile, content, 'utf-8');
    fs.renameSync(tmpFile, targetPath);
  } catch {
    try {
      if (fs.existsSync(tmpFile)) {
        fs.unlinkSync(tmpFile);
      }
    } catch {
      // ignore cleanup error
    }
    fs.writeFileSync(targetPath, content, 'utf-8');
  }
}

function readUsersStore(): UsersStoreData {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const raw = fs.readFileSync(USERS_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<UsersStoreData>;
      if (parsed && Array.isArray(parsed.users)) {
        return {
          users: parsed.users,
          sessions:
            parsed.sessions && typeof parsed.sessions === 'object' ? parsed.sessions : {},
        };
      }
    }
  } catch {
    // fallback to clean store if corrupted
  }
  return { users: [], sessions: {} };
}

function saveUsersStore(store: UsersStoreData): void {
  writeFileAtomically(USERS_FILE, JSON.stringify(store, null, 2));
}

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password: string, salt: string, expectedHex: string): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function toPublicUser(u: StoredUser) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    provider: u.provider,
    role: u.role,
    avatarInitials: u.avatarInitials,
    major: u.major,
    currentSemesterId: u.currentSemesterId,
    createdAt: u.createdAt,
    lastLoginAt: u.lastLoginAt,
  };
}

function extractBearerToken(req: IncomingMessage, url: URL): string | null {
  const auth = req.headers.authorization;
  if (typeof auth === 'string' && auth.toLowerCase().startsWith('bearer ')) {
    const token = auth.slice(7).trim();
    if (token) return token;
  }
  const qToken = url.searchParams.get('token');
  return qToken ? qToken.trim() : null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function attachAuthMiddleware(middlewares: Connect.Server): void {
  middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: Connect.NextFunction) => {
    const url = new URL(req.url || '/', 'http://localhost');
    const urlPath = url.pathname;

    if (!urlPath.startsWith('/api/auth/')) {
      next();
      return;
    }

    if (urlPath === '/api/auth/register') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const rawBody = await readRequestBody(req);
        const body = JSON.parse(rawBody || '{}') as Record<string, unknown>;
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const password = typeof body.password === 'string' ? body.password : '';
        const major = typeof body.major === 'string' ? body.major.trim() : undefined;
        const currentSemesterId =
          typeof body.currentSemesterId === 'string' ? body.currentSemesterId.trim() : undefined;

        if (!name || name.length < 2) {
          sendJson(res, 400, {
            ok: false,
            error: 'Vui lòng nhập họ tên (tối thiểu 2 ký tự) / Please enter your full name.',
          });
          return;
        }
        if (!EMAIL_RE.test(email)) {
          sendJson(res, 400, {
            ok: false,
            error: 'Email không hợp lệ / Invalid email address.',
          });
          return;
        }
        if (password.length < 6) {
          sendJson(res, 400, {
            ok: false,
            error: 'Mật khẩu cần tối thiểu 6 ký tự / Password must be at least 6 characters.',
          });
          return;
        }

        const store = readUsersStore();
        if (store.users.some((u) => u.email.toLowerCase() === email)) {
          sendJson(res, 409, {
            ok: false,
            error:
              'Email này đã được đăng ký. Vui lòng đăng nhập / This email is already registered.',
          });
          return;
        }

        const now = new Date().toISOString();
        const salt = crypto.randomBytes(16).toString('hex');
        const user: StoredUser = {
          id: `usr_${crypto.randomBytes(8).toString('hex')}`,
          name,
          email,
          provider: 'local',
          role: 'student',
          avatarInitials: computeInitials(name),
          major: major || 'Software Engineering (SE)',
          currentSemesterId: currentSemesterId || 'sem-2',
          passwordSalt: salt,
          passwordHash: hashPassword(password, salt),
          createdAt: now,
          lastLoginAt: now,
        };
        const token = crypto.randomBytes(24).toString('hex');
        store.users.push(user);
        store.sessions[token] = { userId: user.id, createdAt: now };
        saveUsersStore(store);

        sendJson(res, 201, { ok: true, token, user: toPublicUser(user) });
      } catch (err) {
        sendJson(res, 400, { ok: false, error: String(err) });
      }
      return;
    }

    if (urlPath === '/api/auth/login') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const rawBody = await readRequestBody(req);
        const body = JSON.parse(rawBody || '{}') as Record<string, unknown>;
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const password = typeof body.password === 'string' ? body.password : '';

        if (!EMAIL_RE.test(email) || !password) {
          sendJson(res, 400, {
            ok: false,
            error: 'Vui lòng nhập email và mật khẩu / Please enter email and password.',
          });
          return;
        }

        const store = readUsersStore();
        const user = store.users.find((u) => u.email.toLowerCase() === email);
        if (
          !user ||
          !user.passwordSalt ||
          !user.passwordHash ||
          !verifyPassword(password, user.passwordSalt, user.passwordHash)
        ) {
          sendJson(res, 401, {
            ok: false,
            error: 'Email hoặc mật khẩu không đúng / Invalid email or password.',
          });
          return;
        }

        const now = new Date().toISOString();
        user.lastLoginAt = now;
        const token = crypto.randomBytes(24).toString('hex');
        store.sessions[token] = { userId: user.id, createdAt: now };
        saveUsersStore(store);

        sendJson(res, 200, { ok: true, token, user: toPublicUser(user) });
      } catch (err) {
        sendJson(res, 400, { ok: false, error: String(err) });
      }
      return;
    }

    if (urlPath === '/api/auth/google') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const rawBody = await readRequestBody(req);
        const body = JSON.parse(rawBody || '{}') as Record<string, unknown>;
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const rawName = typeof body.name === 'string' ? body.name.trim() : '';
        const googleSub = typeof body.googleSub === 'string' ? body.googleSub.trim() : undefined;

        if (!EMAIL_RE.test(email)) {
          sendJson(res, 400, {
            ok: false,
            error: 'Email Google không hợp lệ / Invalid Google email.',
          });
          return;
        }

        const name = rawName || email.split('@')[0];
        const now = new Date().toISOString();
        const store = readUsersStore();
        let user = store.users.find((u) => u.email.toLowerCase() === email);

        if (user) {
          user.provider = 'google';
          user.lastLoginAt = now;
          if (rawName) {
            user.name = rawName;
            user.avatarInitials = computeInitials(rawName);
          }
          if (googleSub) user.googleSub = googleSub;
        } else {
          user = {
            id: `usr_${crypto.randomBytes(8).toString('hex')}`,
            name,
            email,
            provider: 'google',
            role: 'student',
            avatarInitials: computeInitials(name),
            major: 'Software Engineering (SE)',
            currentSemesterId: 'sem-2',
            googleSub: googleSub || `dev_google_${crypto.randomBytes(6).toString('hex')}`,
            createdAt: now,
            lastLoginAt: now,
          };
          store.users.push(user);
        }

        const token = crypto.randomBytes(24).toString('hex');
        store.sessions[token] = { userId: user.id, createdAt: now };
        saveUsersStore(store);

        sendJson(res, 200, { ok: true, token, user: toPublicUser(user) });
      } catch (err) {
        sendJson(res, 400, { ok: false, error: String(err) });
      }
      return;
    }

    if (urlPath === '/api/auth/me') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      const token = extractBearerToken(req, url);
      if (!token) {
        sendJson(res, 401, { ok: false, error: 'Chưa đăng nhập / Unauthenticated' });
        return;
      }
      const store = readUsersStore();
      const session = store.sessions[token];
      if (!session) {
        sendJson(res, 401, { ok: false, error: 'Phiên đăng nhập hết hạn / Session expired' });
        return;
      }
      const user = store.users.find((u) => u.id === session.userId);
      if (!user) {
        sendJson(res, 401, { ok: false, error: 'Tài khoản không tồn tại / User not found' });
        return;
      }
      sendJson(res, 200, { ok: true, user: toPublicUser(user) });
      return;
    }

    if (urlPath === '/api/auth/logout') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      const token = extractBearerToken(req, url);
      if (token) {
        const store = readUsersStore();
        if (store.sessions[token]) {
          delete store.sessions[token];
          saveUsersStore(store);
        }
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    next();
  });
}

interface AiStructuredSummaryPayload {
  summaryTitle?: string;
  summaryTitleEn?: string;
  takeaways?: {
    title?: string;
    titleEn?: string;
    items?: string[];
    itemsEn?: string[];
  };
  table?: {
    heading?: string;
    headingEn?: string;
    headers?: string[];
    headersEn?: string[];
    rows?: string[][];
    rowsEn?: string[][];
  };
  quiz?: {
    title?: string;
    titleEn?: string;
    questions?: Array<{
      prompt?: string;
      promptEn?: string;
      options?: string[];
      optionsEn?: string[];
      correctIndex?: number;
      explanation?: string;
      explanationEn?: string;
    }>;
  };
}

const PREFERRED_OLLAMA_MODELS = [
  'qwen3.5:4b',
  'ditidu-assistant:latest',
  'wed-qwen35-9b-text:latest',
];

async function probeOllamaTags(timeoutMs = 2000): Promise<{
  available: boolean;
  models: string[];
  defaultModel: string;
}> {
  try {
    const resp = await fetch('http://127.0.0.1:11434/api/tags', {
      method: 'GET',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!resp.ok) {
      return { available: false, models: [], defaultModel: '' };
    }
    const json = (await resp.json()) as { models?: Array<{ name?: string }> };
    const models = Array.isArray(json.models)
      ? json.models.map((m) => (typeof m?.name === 'string' ? m.name : '')).filter(Boolean)
      : [];
    let defaultModel = models[0] || '';
    for (const preferred of PREFERRED_OLLAMA_MODELS) {
      if (models.includes(preferred)) {
        defaultModel = preferred;
        break;
      }
    }
    return { available: true, models, defaultModel };
  } catch {
    return { available: false, models: [], defaultModel: '' };
  }
}

function cleanExtractedText(raw: string, maxChars = 24000): string {
  const normalized = raw
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (normalized.length <= maxChars) return normalized;
  return `${normalized.slice(0, maxChars)}\n\n[... đã rút gọn ở 24,000 ký tự ...]`;
}

function extractStudyFilePlainText(absPath: string, relativePath: string): string {
  const ext = path.extname(absPath).toLowerCase();
  const plainTextExts = new Set([
    '.md', '.txt', '.c', '.cpp', '.h', '.java', '.asm', '.html', '.htm',
    '.css', '.js', '.ts', '.sql', '.py', '.json', '.xml', '.csv',
  ]);

  if (plainTextExts.has(ext)) {
    return cleanExtractedText(fs.readFileSync(absPath, 'utf8'));
  }

  if (ext === '.docx') {
    const psScript = [
      '$ErrorActionPreference = "Stop"',
      '[Console]::OutputEncoding = [System.Text.Encoding]::UTF8',
      'Add-Type -AssemblyName System.IO.Compression.FileSystem',
      '$zip = [System.IO.Compression.ZipFile]::OpenRead($env:STUDY_EXTRACT_FILE)',
      'try {',
      '  $entry = $zip.GetEntry("word/document.xml")',
      '  if (-not $entry) { exit 0 }',
      '  $reader = New-Object System.IO.StreamReader($entry.Open(), [System.Text.Encoding]::UTF8)',
      '  $xml = $reader.ReadToEnd()',
      '  $reader.Close()',
      '  $xml = $xml -replace "</w:p>", "`n"',
      '  $xml = $xml -replace "<w:tab[^>]*/>", " "',
      '  $xml = $xml -replace "<w:br[^>]*/>", "`n"',
      '  $text = [System.Text.RegularExpressions.Regex]::Replace($xml, "<[^>]+>", "")',
      '  $text = [System.Net.WebUtility]::HtmlDecode($text)',
      '  Write-Output $text',
      '} finally {',
      '  $zip.Dispose()',
      '}',
    ].join('; ');
    const out = execFileSync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', psScript],
      {
        env: { ...process.env, STUDY_EXTRACT_FILE: absPath },
        encoding: 'utf8',
        timeout: 15000,
        maxBuffer: 4 * 1024 * 1024,
      }
    );
    return cleanExtractedText(out || `[DOCX trống: ${relativePath}]`);
  }

  if (ext === '.pptx') {
    const psScript = [
      '$ErrorActionPreference = "Stop"',
      '[Console]::OutputEncoding = [System.Text.Encoding]::UTF8',
      'Add-Type -AssemblyName System.IO.Compression.FileSystem',
      '$zip = [System.IO.Compression.ZipFile]::OpenRead($env:STUDY_EXTRACT_FILE)',
      'try {',
      '  $slides = $zip.Entries | Where-Object { $_.FullName -match "^ppt/slides/slide(\\d+)\\.xml$" } | Sort-Object { [int]([regex]::Match($_.FullName, "slide(\\d+)\\.xml$").Groups[1].Value) }',
      '  $sb = New-Object System.Text.StringBuilder',
      '  foreach ($s in $slides) {',
      '    $num = [regex]::Match($s.FullName, "slide(\\d+)\\.xml$").Groups[1].Value',
      '    $reader = New-Object System.IO.StreamReader($s.Open(), [System.Text.Encoding]::UTF8)',
      '    $xml = $reader.ReadToEnd()',
      '    $reader.Close()',
      '    $xml = $xml -replace "</a:p>", "`n"',
      '    $text = [System.Text.RegularExpressions.Regex]::Replace($xml, "<[^>]+>", "")',
      '    $text = [System.Net.WebUtility]::HtmlDecode($text).Trim()',
      '    if ($text) { [void]$sb.AppendLine("[Slide $num]"); [void]$sb.AppendLine($text); [void]$sb.AppendLine("") }',
      '  }',
      '  Write-Output $sb.ToString()',
      '} finally {',
      '  $zip.Dispose()',
      '}',
    ].join('; ');
    const out = execFileSync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', psScript],
      {
        env: { ...process.env, STUDY_EXTRACT_FILE: absPath },
        encoding: 'utf8',
        timeout: 15000,
        maxBuffer: 4 * 1024 * 1024,
      }
    );
    return cleanExtractedText(out || `[PPTX trống: ${relativePath}]`);
  }

  if (ext === '.pdf') {
    const buf = fs.readFileSync(absPath);
    const latin = buf.toString('latin1');
    const chunks: string[] = [];
    const tjRegex = /\(([^()\\]{3,160})\)\s*Tj/g;
    let match: RegExpExecArray | null;
    while ((match = tjRegex.exec(latin)) !== null && chunks.length < 400) {
      const cleaned = match[1].replace(/[^\x20-\x7E\u00A0-\u024F]/g, ' ').trim();
      if (cleaned.length >= 3) chunks.push(cleaned);
    }
    if (chunks.length >= 5) {
      return cleanExtractedText(chunks.join(' '));
    }
    const stat = fs.statSync(absPath);
    return `Tài liệu PDF: ${path.basename(absPath)} (${formatStudySize(stat.size)})\nĐường dẫn: ${relativePath}\nGợi ý: PDF này dùng luồng nén hoặc ảnh quét; bạn có thể dán nội dung cần tóm tắt hoặc nhập chủ đề chính để AI tạo cấu trúc ôn tập.`;
  }

  return `Tệp: ${path.basename(absPath)} (${relativePath})`;
}

function buildInstantStructuredSummary(
  text: string,
  titleHint: string,
  subjectCode: string,
  options: { includeTakeaways: boolean; includeTable: boolean; includeQuiz: boolean }
) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const headings: string[] = [];
  const bullets: string[] = [];
  const pairs: Array<{ term: string; detail: string }> = [];

  for (const line of lines) {
    const mdHeading = line.match(/^#{1,4}\s+(.+)$/);
    if (mdHeading) {
      headings.push(mdHeading[1].replace(/[*_`]/g, '').trim());
      continue;
    }
    const slideHeading = line.match(/^\[Slide\s+\d+\]\s*(.*)$/i);
    if (slideHeading && slideHeading[1]) {
      headings.push(slideHeading[1].trim());
      continue;
    }
    const bulletMatch = line.match(/^(?:[-*•+]|\d+[.)])\s+(.+)$/);
    const cleanLine = (bulletMatch ? bulletMatch[1] : line).replace(/[*_`]/g, '').trim();

    const pairMatch = cleanLine.match(/^([^:–—]{2,48})\s*[:–—]\s*(.{6,200})$/);
    if (pairMatch) {
      pairs.push({ term: pairMatch[1].trim(), detail: pairMatch[2].trim() });
    }
    if (bulletMatch && cleanLine.length >= 10 && cleanLine.length <= 220) {
      bullets.push(cleanLine);
    }
  }

  const baseTitle = titleHint.trim() || headings[0] || (subjectCode ? `${subjectCode} — Tóm tắt trọng tâm` : 'Tóm tắt trọng tâm bài học');
  const summaryTitle = `Tóm tắt: ${baseTitle}`;
  const summaryTitleEn = `Summary: ${baseTitle}`;

  const takeawayItems: string[] = [];
  for (const b of bullets) {
    if (takeawayItems.length >= 5) break;
    if (!takeawayItems.includes(b)) takeawayItems.push(b);
  }
  for (const p of pairs) {
    if (takeawayItems.length >= 5) break;
    const item = `${p.term}: ${p.detail}`;
    if (!takeawayItems.includes(item)) takeawayItems.push(item);
  }
  if (takeawayItems.length < 3) {
    const sentences = text
      .replace(/[#*_`]/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 24 && s.length <= 200);
    for (const s of sentences) {
      if (takeawayItems.length >= 4) break;
      if (!takeawayItems.includes(s)) takeawayItems.push(s);
    }
  }
  if (takeawayItems.length === 0) {
    takeawayItems.push(`Nắm vững khái niệm cốt lõi và cấu trúc của ${baseTitle}.`);
    takeawayItems.push('Liên hệ ví dụ thực tế và kiểm tra lại các điểm dễ nhầm lẫn.');
    takeawayItems.push('Thực hành lại qua câu hỏi trắc nghiệm củng cố bên dưới.');
  }

  const tableRows: string[][] = [];
  for (const p of pairs.slice(0, 5)) {
    tableRows.push([p.term, p.detail, 'Trọng tâm']);
  }
  if (tableRows.length < 3) {
    for (let i = 0; i < Math.min(4, takeawayItems.length); i++) {
      if (tableRows.length >= 4) break;
      const conceptLabel = headings[i] || `Ý chính ${i + 1}`;
      tableRows.push([conceptLabel, takeawayItems[i], 'Cần nhớ']);
    }
  }

  const quizQuestions: Array<{
    id: string;
    prompt: string;
    promptEn: string;
    options: string[];
    optionsEn: string[];
    correctIndex: number;
    explanation: string;
    explanationEn: string;
  }> = [];

  const ts = Date.now();
  const firstConcept = pairs[0] || { term: baseTitle, detail: takeawayItems[0] };
  const secondConcept = pairs[1] || { term: headings[1] || 'Ý trọng tâm', detail: takeawayItems[1] || takeawayItems[0] };

  quizQuestions.push({
    id: `ai-q-${ts}-1`,
    prompt: `Điểm cốt lõi nào mô tả đúng nhất về "${firstConcept.term}" trong tài liệu vừa tóm tắt?`,
    promptEn: `Which statement best describes "${firstConcept.term}" from the summarized material?`,
    options: [
      firstConcept.detail,
      'Chỉ là ghi chú phụ không ảnh hưởng tới luồng xử lý chính.',
      'Luôn bỏ qua bước kiểm tra đầu vào và cấu trúc dữ liệu.',
      'Không liên quan đến mục tiêu ôn tập của bài học này.',
    ],
    optionsEn: [
      firstConcept.detail,
      'A minor footnote with no impact on the main workflow.',
      'Always skips input validation and core structure.',
      'Unrelated to the learning objectives of this lesson.',
    ],
    correctIndex: 0,
    explanation: `Theo phần tóm tắt trọng tâm: ${firstConcept.term} — ${firstConcept.detail}`,
    explanationEn: `Based on the key takeaways: ${firstConcept.term} — ${firstConcept.detail}`,
  });

  if (takeawayItems.length >= 2) {
    quizQuestions.push({
      id: `ai-q-${ts}-2`,
      prompt: `Khi ôn tập "${secondConcept.term}", nhận định nào sau đây là chính xác?`,
      promptEn: `When reviewing "${secondConcept.term}", which of the following statements is accurate?`,
      options: [
        'Không cần đối chiếu với bảng tổng hợp khái niệm.',
        secondConcept.detail,
        'Chỉ áp dụng được khi tắt toàn bộ kiểm tra lỗi.',
        'Trái ngược hoàn toàn với nội dung bài học.',
      ],
      optionsEn: [
        'No need to cross-check with the concept summary table.',
        secondConcept.detail,
        'Only applies when all error checks are disabled.',
        'Completely contradicts the lesson material.',
      ],
      correctIndex: 1,
      explanation: `Đáp án đúng bám sát nội dung đã trích xuất: ${secondConcept.detail}`,
      explanationEn: `The correct answer directly matches the extracted concept: ${secondConcept.detail}`,
    });
  }

  const blocks: Array<Record<string, unknown>> = [];
  if (options.includeTakeaways) {
    blocks.push({
      id: `ai-callout-${ts}`,
      type: 'callout',
      tone: 'tip',
      title: `Ý chính cần nhớ — ${baseTitle}`,
      titleEn: `Key Takeaways — ${baseTitle}`,
      items: takeawayItems,
      itemsEn: takeawayItems,
    });
  }
  if (options.includeTable) {
    blocks.push({
      id: `ai-table-${ts}`,
      type: 'table',
      heading: `Bảng đối chiếu trực quan — ${baseTitle}`,
      headingEn: `Visual Summary Table — ${baseTitle}`,
      headers: ['Khái niệm / Mục', 'Nội dung cốt lõi', 'Mức độ'],
      headersEn: ['Concept / Topic', 'Core Detail', 'Priority'],
      rows: tableRows,
      rowsEn: tableRows,
    });
  }
  if (options.includeQuiz) {
    blocks.push({
      id: `ai-quiz-${ts}`,
      type: 'quiz',
      title: `Kiểm tra nhanh — ${baseTitle}`,
      titleEn: `Quick Checkpoint — ${baseTitle}`,
      questions: quizQuestions,
    });
  }

  return { summaryTitle, summaryTitleEn, blocks };
}

function normalizeAiPayloadToBlocks(
  payload: AiStructuredSummaryPayload,
  fallback: ReturnType<typeof buildInstantStructuredSummary>,
  options: { includeTakeaways: boolean; includeTable: boolean; includeQuiz: boolean }
) {
  const ts = Date.now();
  const summaryTitle =
    typeof payload.summaryTitle === 'string' && payload.summaryTitle.trim()
      ? payload.summaryTitle.trim()
      : fallback.summaryTitle;
  const summaryTitleEn =
    typeof payload.summaryTitleEn === 'string' && payload.summaryTitleEn.trim()
      ? payload.summaryTitleEn.trim()
      : fallback.summaryTitleEn;

  const blocks: Array<Record<string, unknown>> = [];

  if (options.includeTakeaways) {
    const items = Array.isArray(payload.takeaways?.items)
      ? payload.takeaways.items.filter((x): x is string => typeof x === 'string' && x.trim().length > 0).slice(0, 6)
      : [];
    const itemsEn = Array.isArray(payload.takeaways?.itemsEn)
      ? payload.takeaways.itemsEn.filter((x): x is string => typeof x === 'string' && x.trim().length > 0).slice(0, 6)
      : [];
    if (items.length > 0) {
      blocks.push({
        id: `ai-callout-${ts}`,
        type: 'callout',
        tone: 'tip',
        title: (payload.takeaways?.title || '').trim() || 'Ý chính cần nhớ (AI)',
        titleEn: (payload.takeaways?.titleEn || '').trim() || 'Key Takeaways (AI)',
        items,
        itemsEn: itemsEn.length === items.length ? itemsEn : items,
      });
    } else {
      const fb = fallback.blocks.find((b) => b.type === 'callout');
      if (fb) blocks.push(fb);
    }
  }

  if (options.includeTable) {
    const headers = Array.isArray(payload.table?.headers)
      ? payload.table.headers.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
      : [];
    const rows = Array.isArray(payload.table?.rows)
      ? payload.table.rows.filter(
          (r): r is string[] => Array.isArray(r) && r.length >= 2 && r.every((c) => typeof c === 'string')
        )
      : [];
    if (headers.length >= 2 && rows.length >= 1) {
      const headersEn =
        Array.isArray(payload.table?.headersEn) && payload.table.headersEn.length === headers.length
          ? payload.table.headersEn
          : headers;
      const rowsEn =
        Array.isArray(payload.table?.rowsEn) && payload.table.rowsEn.length === rows.length
          ? payload.table.rowsEn
          : rows;
      blocks.push({
        id: `ai-table-${ts}`,
        type: 'table',
        heading: (payload.table?.heading || '').trim() || 'Bảng đối chiếu trực quan (AI)',
        headingEn: (payload.table?.headingEn || '').trim() || 'Visual Summary Table (AI)',
        headers,
        headersEn,
        rows: rows.slice(0, 7),
        rowsEn: rowsEn.slice(0, 7),
      });
    } else {
      const fb = fallback.blocks.find((b) => b.type === 'table');
      if (fb) blocks.push(fb);
    }
  }

  if (options.includeQuiz) {
    const rawQs = Array.isArray(payload.quiz?.questions) ? payload.quiz.questions : [];
    const validQs = rawQs
      .filter(
        (q) =>
          typeof q?.prompt === 'string' &&
          q.prompt.trim().length > 0 &&
          Array.isArray(q.options) &&
          q.options.length >= 2
      )
      .slice(0, 3)
      .map((q, idx) => {
        const opts = q.options!.map((o) => String(o));
        const optsEn =
          Array.isArray(q.optionsEn) && q.optionsEn.length === opts.length
            ? q.optionsEn.map((o) => String(o))
            : opts;
        const maxIdx = opts.length - 1;
        const correctIndex =
          typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex <= maxIdx
            ? q.correctIndex
            : 0;
        return {
          id: `ai-q-${ts}-${idx + 1}`,
          prompt: q.prompt!.trim(),
          promptEn: (q.promptEn || '').trim() || q.prompt!.trim(),
          options: opts,
          optionsEn: optsEn,
          correctIndex,
          explanation: (q.explanation || '').trim() || `Đáp án đúng: ${opts[correctIndex]}`,
          explanationEn: (q.explanationEn || '').trim() || `Correct answer: ${optsEn[correctIndex]}`,
        };
      });

    if (validQs.length > 0) {
      blocks.push({
        id: `ai-quiz-${ts}`,
        type: 'quiz',
        title: (payload.quiz?.title || '').trim() || 'Trắc nghiệm củng cố (AI)',
        titleEn: (payload.quiz?.titleEn || '').trim() || 'Quick Checkpoint (AI)',
        questions: validQs,
      });
    } else {
      const fb = fallback.blocks.find((b) => b.type === 'quiz');
      if (fb) blocks.push(fb);
    }
  }

  return { summaryTitle, summaryTitleEn, blocks };
}

function attachAiSummarizerMiddleware(middlewares: Connect.Server): void {
  middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: Connect.NextFunction) => {
    const url = new URL(req.url || '/', 'http://localhost');
    const urlPath = url.pathname;
    if (!urlPath.startsWith('/api/ai/')) {
      next();
      return;
    }

    if (urlPath === '/api/ai/status') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      const ollama = await probeOllamaTags(2000);
      sendJson(res, 200, {
        ok: true,
        ollamaAvailable: ollama.available,
        ollamaModels: ollama.models,
        defaultOllamaModel: ollama.defaultModel,
        envGeminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()),
      });
      return;
    }

    if (urlPath === '/api/ai/extract-study-text') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const rawBody = await readRequestBody(req);
        const parsed = JSON.parse(rawBody || '{}') as { relativePath?: unknown };
        const allowed = isAllowedStudyPath(parsed?.relativePath);
        if (!allowed) {
          sendJson(res, 403, { ok: false, error: 'Tệp này không được phép truy cập.' });
          return;
        }
        const located = locateStudyFile(allowed.absPath);
        if (!located) {
          sendJson(res, 404, { ok: false, error: 'Không tìm thấy tệp trong Documents\\Study.' });
          return;
        }
        const text = extractStudyFilePlainText(located, allowed.relativePath);
        sendJson(res, 200, {
          ok: true,
          relativePath: allowed.relativePath,
          extractedLength: text.length,
          text,
        });
      } catch (err) {
        sendJson(res, 500, { ok: false, error: String(err) });
      }
      return;
    }

    if (urlPath === '/api/ai/summarize') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
        return;
      }
      try {
        const rawBody = await readRequestBody(req);
        const parsed = JSON.parse(rawBody || '{}') as {
          text?: unknown;
          title?: unknown;
          subjectCode?: unknown;
          provider?: unknown;
          ollamaModel?: unknown;
          geminiApiKey?: unknown;
          includeTakeaways?: unknown;
          includeTable?: unknown;
          includeQuiz?: unknown;
        };

        const rawText = typeof parsed.text === 'string' ? parsed.text.trim() : '';
        if (rawText.length < 10) {
          sendJson(res, 400, { ok: false, error: 'Vui lòng cung cấp ít nhất 10 ký tự nội dung để tóm tắt.' });
          return;
        }

        const titleHint = typeof parsed.title === 'string' ? parsed.title.trim() : '';
        const subjectCode = typeof parsed.subjectCode === 'string' ? parsed.subjectCode.trim() : '';
        const providerPref =
          parsed.provider === 'ollama' || parsed.provider === 'gemini' || parsed.provider === 'instant'
            ? parsed.provider
            : 'auto';
        const includeTakeaways = parsed.includeTakeaways !== false;
        const includeTable = parsed.includeTable !== false;
        const includeQuiz = parsed.includeQuiz !== false;

        const fallback = buildInstantStructuredSummary(rawText, titleHint, subjectCode, {
          includeTakeaways,
          includeTable,
          includeQuiz,
        });

        if (providerPref === 'instant') {
          sendJson(res, 200, {
            ok: true,
            providerUsed: 'instant',
            modelUsed: 'smart-heuristic-v1',
            ...fallback,
          });
          return;
        }

        const promptInput = rawText.slice(0, 18000);
        const systemPrompt = [
          'You are an expert FPT University study assistant.',
          'Return ONLY valid JSON matching this schema:',
          '{',
          '  "summaryTitle": "Vietnamese concise title",',
          '  "summaryTitleEn": "English concise title",',
          '  "takeaways": { "title": "VI", "titleEn": "EN", "items": ["VI bullet 1", "..."], "itemsEn": ["EN bullet 1", "..."] },',
          '  "table": { "heading": "VI", "headingEn": "EN", "headers": ["Col1","Col2","Col3"], "headersEn": ["Col1","Col2","Col3"], "rows": [["...","...","..."]], "rowsEn": [["...","...","..."]] },',
          '  "quiz": { "title": "VI", "titleEn": "EN", "questions": [{ "prompt": "VI", "promptEn": "EN", "options": ["A","B","C","D"], "optionsEn": ["A","B","C","D"], "correctIndex": 0, "explanation": "VI", "explanationEn": "EN" }] }',
          '}',
          'Keep takeaways 3-5 items, table 3-5 rows, quiz 2-3 questions. Ensure bilingual Vietnamese + English fields.',
        ].join('\n');

        const userPrompt = `Subject: ${subjectCode || 'General'}\nTitle: ${titleHint || 'Study Note'}\n\nContent:\n${promptInput}`;

        const geminiKey =
          (typeof parsed.geminiApiKey === 'string' && parsed.geminiApiKey.trim()) ||
          (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) ||
          '';

        if (providerPref === 'gemini' && geminiKey) {
          try {
            const gemResp = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
                  generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
                }),
                signal: AbortSignal.timeout(30000),
              }
            );
            if (gemResp.ok) {
              const gemData = (await gemResp.json()) as {
                candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
              };
              const textOut = gemData.candidates?.[0]?.content?.parts?.[0]?.text || '';
              const parsedJson = JSON.parse(textOut) as AiStructuredSummaryPayload;
              const normalized = normalizeAiPayloadToBlocks(parsedJson, fallback, {
                includeTakeaways,
                includeTable,
                includeQuiz,
              });
              sendJson(res, 200, {
                ok: true,
                providerUsed: 'gemini',
                modelUsed: 'gemini-2.5-flash',
                ...normalized,
              });
              return;
            }
          } catch {
            // Fall through to instant heuristic fallback
          }
        }

        if (providerPref === 'ollama' || providerPref === 'auto') {
          const ollama = await probeOllamaTags(1500);
          if (ollama.available) {
            const chosenModel =
              (typeof parsed.ollamaModel === 'string' && parsed.ollamaModel.trim()) ||
              ollama.defaultModel ||
              'qwen3.5:4b';
            try {
              const olResp = await fetch('http://127.0.0.1:11434/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  model: chosenModel,
                  stream: false,
                  think: false,
                  format: 'json',
                  options: { temperature: 0.2, num_predict: 1800 },
                  messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt },
                  ],
                }),
                signal: AbortSignal.timeout(35000),
              });
              if (olResp.ok) {
                const olData = (await olResp.json()) as { message?: { content?: string } };
                const content = olData.message?.content || '';
                const parsedJson = JSON.parse(content) as AiStructuredSummaryPayload;
                const normalized = normalizeAiPayloadToBlocks(parsedJson, fallback, {
                  includeTakeaways,
                  includeTable,
                  includeQuiz,
                });
                sendJson(res, 200, {
                  ok: true,
                  providerUsed: 'ollama',
                  modelUsed: chosenModel,
                  ...normalized,
                });
                return;
              }
            } catch {
              // Fall through to instant heuristic fallback
            }
          }
        }

        sendJson(res, 200, {
          ok: true,
          providerUsed: 'instant',
          modelUsed: 'smart-heuristic-v1',
          ...fallback,
        });
      } catch (err) {
        sendJson(res, 400, { ok: false, error: String(err) });
      }
      return;
    }

    next();
  });
}

function curriculumPersistencePlugin(): Plugin {
  return {
    name: 'fpt-curriculum-persistence-api',
    configureServer(server) {
      ensureSeedFile();
      detectInstalledEditors();
      attachAuthMiddleware(server.middlewares);
      attachStudyVaultMiddleware(server.middlewares);
      attachAiSummarizerMiddleware(server.middlewares);
      attachCurriculumMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      ensureSeedFile();
      detectInstalledEditors();
      attachAuthMiddleware(server.middlewares);
      attachStudyVaultMiddleware(server.middlewares);
      attachAiSummarizerMiddleware(server.middlewares);
      attachCurriculumMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), curriculumPersistencePlugin()],
  server: {
    port: 5180,
    host: true,
  },
});
