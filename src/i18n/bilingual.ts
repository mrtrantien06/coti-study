import type { StudyLanguage } from '../types/curriculum';

const VI_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/u;

const DUAL_TOKEN_RE = /\{\{\s*([^|{}]+?)\s*\|\s*([^|{}]+?)\s*\}\}/g;

/**
 * ~68 core FPT University CS / SE / IT bilingual glossary pairs [Vietnamese, English].
 * Ordered longest-first at initialization for deterministic phrase matching.
 */
const RAW_FPT_GLOSSARY: ReadonlyArray<readonly [string, string]> = [
  ['Cây đối tượng tài liệu', 'Document Object Model - DOM'],
  ['Mô hình đối tượng tài liệu', 'Document Object Model - DOM'],
  ['Lập trình hướng đối tượng', 'Object-Oriented Programming - OOP'],
  ['Cấu trúc dữ liệu và giải thuật', 'Data Structures & Algorithms'],
  ['Cấp phát bộ nhớ động', 'Dynamic Memory Allocation'],
  ['Duyệt theo chiều rộng', 'Breadth-First Search - BFS'],
  ['Duyệt theo chiều sâu', 'Depth-First Search - DFS'],
  ['Cây tìm kiếm nhị phân', 'Binary Search Tree'],
  ['Cây nhị phân cân bằng', 'Balanced Binary Tree'],
  ['Danh sách liên kết đơn', 'Singly Linked List'],
  ['Danh sách liên kết đôi', 'Doubly Linked List'],
  ['Danh sách liên kết vòng', 'Circular Linked List'],
  ['Danh sách liên kết', 'Linked List'],
  ['Đa hình lúc biên dịch', 'Compile-time Polymorphism'],
  ['Đa hình lúc chạy', 'Runtime Polymorphism'],
  ['Ghi đè phương thức', 'Method Overriding'],
  ['Nạp chồng phương thức', 'Method Overloading'],
  ['Cơ sở dữ liệu quan hệ', 'Relational Database'],
  ['Chuẩn hóa cơ sở dữ liệu', 'Database Normalization'],
  ['Chuẩn hóa dữ liệu', 'Database Normalization'],
  ['Giao dịch cơ sở dữ liệu', 'Database Transaction'],
  ['Độ phức tạp thời gian', 'Time Complexity'],
  ['Độ phức tạp không gian', 'Space Complexity'],
  ['Độ phức tạp thuật toán', 'Algorithmic Complexity'],
  ['Biến tùy chỉnh CSS', 'CSS Custom Properties'],
  ['Bố cục ngữ nghĩa', 'Semantic Layout'],
  ['Phần tử ngữ nghĩa', 'Semantic Elements'],
  ['Thẻ ngữ nghĩa', 'Semantic Tags'],
  ['Thiết kế đáp ứng', 'Responsive Design'],
  ['Trình đọc màn hình', 'Screen Reader'],
  ['Khả năng tiếp cận', 'Accessibility'],
  ['Mô hình hộp', 'Box Model'],
  ['Vòng lặp sự kiện', 'Event Loop'],
  ['Ủy quyền sự kiện', 'Event Delegation'],
  ['Hàm bất đồng bộ', 'Async Function'],
  ['Lập trình bất đồng bộ', 'Asynchronous Programming'],
  ['Tính đóng gói', 'Encapsulation'],
  ['Đóng gói dữ liệu', 'Data Encapsulation'],
  ['Tính kế thừa', 'Inheritance'],
  ['Tính trừu tượng', 'Abstraction'],
  ['Lớp trừu tượng', 'Abstract Class'],
  ['Đa hình', 'Polymorphism'],
  ['Hàm khởi tạo', 'Constructor'],
  ['Phạm vi truy cập', 'Access Modifier'],
  ['Xử lý ngoại lệ', 'Exception Handling'],
  ['Hàng đợi ưu tiên', 'Priority Queue'],
  ['Hàng đợi', 'Queue'],
  ['Ngăn xếp', 'Stack'],
  ['Cây nhị phân', 'Binary Tree'],
  ['Bảng băm', 'Hash Table'],
  ['Hàm băm', 'Hash Function'],
  ['Quy hoạch động', 'Dynamic Programming'],
  ['Chia để trị', 'Divide and Conquer'],
  ['Thuật toán tham lam', 'Greedy Algorithm'],
  ['Tìm kiếm nhị phân', 'Binary Search'],
  [' Tìm kiếm tuyến tính', 'Linear Search'],
  ['Sắp xếp nhanh', 'Quick Sort'],
  ['Sắp xếp trộn', 'Merge Sort'],
  ['Sắp xếp nổi bọt', 'Bubble Sort'],
  ['Đệ quy', 'Recursion'],
  ['Con trỏ', 'Pointer'],
  ['Tham chiếu', 'Reference'],
  ['Rò rỉ bộ nhớ', 'Memory Leak'],
  ['Tràn bộ đệm', 'Buffer Overflow'],
  ['Khóa chính', 'Primary Key'],
  ['Khóa ngoại', 'Foreign Key'],
  ['Cơ sở dữ liệu', 'Database'],
  ['Hệ điều hành', 'Operating System'],
  ['Luồng thực thi', 'Thread'],
  ['Khóa chết', 'Deadlock'],
  ['Bộ nhớ ảo', 'Virtual Memory'],
  ['Mạng máy tính', 'Computer Networking']
];

export const FPT_CS_GLOSSARY: ReadonlyArray<readonly [string, string]> = [...RAW_FPT_GLOSSARY]
  .map(([vi, en]) => [vi.trim(), en.trim()] as const)
  .sort((a, b) => Math.max(b[0].length, b[1].length) - Math.max(a[0].length, a[1].length));

const VI_BOUNDARY_STOPWORDS = new Set([
  'là',
  'và',
  'hoặc',
  'hay',
  'với',
  'trong',
  'của',
  'cho',
  'về',
  'như',
  'dùng',
  'sử',
  'dụng',
  'học',
  'hiểu',
  'tạo',
  'có',
  'để',
  'khi',
  'nếu',
  'vì',
  'do',
  'bởi',
  'bằng',
  'qua',
  'từ',
  'trên',
  'dưới',
  'theo',
  'gồm',
  'các',
  'một',
  'những',
  'mỗi',
  'mọi',
  'ta',
  'bạn',
  'chúng',
  'cần',
  'phải',
  'nên',
  'được',
  'bị',
  'sẽ',
  'đang',
  'đã',
  'vừa',
  'rất'
]);

const EN_BOUNDARY_STOPWORDS = new Set([
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'with',
  'in',
  'on',
  'at',
  'by',
  'for',
  'from',
  'to',
  'into',
  'using',
  'use',
  'uses',
  'used',
  'via',
  'through',
  'about',
  'and',
  'or',
  'the',
  'a',
  'an',
  'this',
  'that',
  'these',
  'those',
  'each',
  'every',
  'when',
  'where',
  'while',
  'if',
  'how',
  'why'
]);

function escapeRegExp(raw: string): string {
  return raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function hasVietnameseDiacritics(value: string): boolean {
  return VI_DIACRITIC_RE.test(value);
}

function isLikelyVietnamese(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (VI_DIACRITIC_RE.test(trimmed)) return true;
  return /\b(ngan xep|hang doi|con tro|da hinh|ke thua|dong goi|de quy|mang|cay nhi phan)\b/i.test(
    trimmed
  );
}

function isLikelyAsciiEnglish(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || VI_DIACRITIC_RE.test(trimmed)) return false;
  if (!/[A-Za-z]{2,}/.test(trimmed)) return false;
  if (/[{};=<>`\\]/.test(trimmed)) return false;
  return /^[A-Za-z][A-Za-z0-9\s\-/&.+',:]*$/.test(trimmed);
}

/**
 * Replaces `{{viPart | enPart}}` with `viPart (enPart)` when `lang === 'vi'`
 * and `enPart (viPart)` when `lang === 'en'`.
 */
export function expandDualTokens(text: string, lang: StudyLanguage): string {
  if (!text || !text.includes('{{')) return text ?? '';
  return text.replace(DUAL_TOKEN_RE, (_match, viRaw: string, enRaw: string) => {
    const viPart = viRaw.trim();
    const enPart = enRaw.trim();
    if (!viPart || !enPart) return _match;
    return lang === 'vi' ? `${viPart} (${enPart})` : `${enPart} (${viPart})`;
  });
}

function extractTrailingViPhrase(prefix: string, enReference: string): { head: string; phrase: string } | null {
  const match = prefix.match(/^(.*?)([^\n.,;:!?()[\]—–]+)$/s);
  if (!match) return null;
  const [, beforeClause, clause] = match;
  const leadingSpaceMatch = clause.match(/^(\s*)(.*)$/s);
  const leadingSpace = leadingSpaceMatch ? leadingSpaceMatch[1] : '';
  const cleanClause = (leadingSpaceMatch ? leadingSpaceMatch[2] : clause).trimEnd();
  if (!cleanClause) return null;

  const tokens = cleanClause.split(/\s+/);
  const enWordCount = Math.max(1, enReference.trim().split(/[\s\-/]+/).filter(Boolean).length);

  // If the entire clause is short (<= 7 words) and contains no stopwords at start, treat the whole clause as the term.
  if (
    tokens.length <= 7 &&
    !VI_BOUNDARY_STOPWORDS.has(tokens[0].toLowerCase()) &&
    isLikelyVietnamese(cleanClause)
  ) {
    return {
      head: beforeClause + leadingSpace,
      phrase: cleanClause
    };
  }

  // Otherwise walk backwards from the parenthetical up to a stopword or word budget.
  const maxViWords = Math.min(7, Math.max(2, enWordCount * 2 + 2));
  const picked: string[] = [];
  for (let i = tokens.length - 1; i >= 0 && picked.length < maxViWords; i -= 1) {
    const tok = tokens[i];
    const lower = tok.toLowerCase();
    if (VI_BOUNDARY_STOPWORDS.has(lower)) {
      break;
    }
    picked.unshift(tok);
  }

  if (picked.length === 0) return null;
  const phrase = picked.join(' ');
  if (!isLikelyVietnamese(phrase)) return null;

  const remainingTokens = tokens.slice(0, tokens.length - picked.length);
  const rebuiltRemaining = remainingTokens.length > 0 ? `${remainingTokens.join(' ')} ` : '';
  return {
    head: beforeClause + leadingSpace + rebuiltRemaining,
    phrase
  };
}

function extractTrailingEnPhrase(prefix: string, viReference: string): { head: string; phrase: string } | null {
  const match = prefix.match(/^(.*?)([^\n.,;:!?()[\]—–]+)$/s);
  if (!match) return null;
  const [, beforeClause, clause] = match;
  // If the surrounding clause already has Vietnamese diacritics, the outer text is already Vietnamese; do not flip.
  if (VI_DIACRITIC_RE.test(clause)) return null;

  const leadingSpaceMatch = clause.match(/^(\s*)(.*)$/s);
  const leadingSpace = leadingSpaceMatch ? leadingSpaceMatch[1] : '';
  const cleanClause = (leadingSpaceMatch ? leadingSpaceMatch[2] : clause).trimEnd();
  if (!cleanClause) return null;

  const tokens = cleanClause.split(/\s+/);
  const viWordCount = Math.max(1, viReference.trim().split(/\s+/).filter(Boolean).length);

  if (
    tokens.length <= 6 &&
    !EN_BOUNDARY_STOPWORDS.has(tokens[0].toLowerCase()) &&
    isLikelyAsciiEnglish(cleanClause)
  ) {
    return {
      head: beforeClause + leadingSpace,
      phrase: cleanClause
    };
  }

  const maxEnWords = Math.min(6, Math.max(1, Math.ceil(viWordCount * 0.85) + 1));
  const picked: string[] = [];
  for (let i = tokens.length - 1; i >= 0 && picked.length < maxEnWords; i -= 1) {
    const tok = tokens[i];
    const lower = tok.toLowerCase();
    if (EN_BOUNDARY_STOPWORDS.has(lower)) {
      break;
    }
    picked.unshift(tok);
  }

  if (picked.length === 0) return null;
  const phrase = picked.join(' ');
  if (!isLikelyAsciiEnglish(phrase)) return null;

  const remainingTokens = tokens.slice(0, tokens.length - picked.length);
  const rebuiltRemaining = remainingTokens.length > 0 ? `${remainingTokens.join(' ')} ` : '';
  return {
    head: beforeClause + leadingSpace + rebuiltRemaining,
    phrase
  };
}

function annotateBareGlossaryTerms(text: string, lang: StudyLanguage): string {
  let working = text;
  const placeholders: string[] = [];

  for (const [viTerm, enTerm] of FPT_CS_GLOSSARY) {
    if (lang === 'en') {
      const viRe = new RegExp(
        `(^|[^\\p{L}\\p{N}_])(${escapeRegExp(viTerm)})(?=$|[^\\p{L}\\p{N}_])`,
        'iu'
      );
      if (viRe.test(working)) {
        working = working.replace(viRe, (_m, lead: string, matchedVi: string) => {
          const token = `@@BI_GLOSS_${placeholders.length}@@`;
          placeholders.push(`${enTerm} (${matchedVi})`);
          return `${lead}${token}`;
        });
        continue;
      }

      const enRe = new RegExp(
        `(^|[^\\p{L}\\p{N}_])(${escapeRegExp(enTerm)})(?=$|[^\\p{L}\\p{N}_])`,
        'iu'
      );
      if (enRe.test(working)) {
        working = working.replace(enRe, (_m, lead: string, matchedEn: string) => {
          const token = `@@BI_GLOSS_${placeholders.length}@@`;
          placeholders.push(`${matchedEn} (${viTerm})`);
          return `${lead}${token}`;
        });
      }
    } else {
      // lang === 'vi': enrich bare English technical terms into VI (EN)
      const enRe = new RegExp(
        `(^|[^\\p{L}\\p{N}_])(${escapeRegExp(enTerm)})(?=$|[^\\p{L}\\p{N}_])`,
        'iu'
      );
      if (enRe.test(working)) {
        working = working.replace(enRe, (_m, lead: string, matchedEn: string) => {
          const token = `@@BI_GLOSS_${placeholders.length}@@`;
          placeholders.push(`${viTerm} (${matchedEn})`);
          return `${lead}${token}`;
        });
      }
    }
  }

  if (placeholders.length === 0) return text;
  return working.replace(/@@BI_GLOSS_(\d+)@@/g, (_m, idx: string) => placeholders[Number(idx)] ?? '');
}

/**
 * For fallback single-field strings (e.g. user-typed Admin content lacking `*En`):
 * - Detects `<Outside> (<Inside>)` segments where one side contains Vietnamese diacritics
 *   (or common VI words) and the other side is ASCII English, and flips them to
 *   `<English> (<Vietnamese>)` when `lang === 'en'` (or `<Vietnamese> (<English>)` when `lang === 'vi'`).
 * - Checks the ~68-term FPT CS/IT glossary for bare terms if no parentheses exist yet.
 */
export function autoFlipParenthetical(text: string, lang: StudyLanguage): string {
  if (!text || !text.trim()) return text ?? '';

  if (!text.includes('(')) {
    return annotateBareGlossaryTerms(text, lang);
  }

  let result = text;
  const locked: string[] = [];

  // Pass 1: exact glossary pairs `<VI> (<EN>)` or `<EN> (<VI>)` anywhere in text
  for (const [viTerm, enTerm] of FPT_CS_GLOSSARY) {
    if (lang === 'en') {
      const pairRe = new RegExp(
        `(${escapeRegExp(viTerm)})\\s+\\((${escapeRegExp(enTerm)})\\)`,
        'giu'
      );
      result = result.replace(pairRe, (_m, matchedVi: string, matchedEn: string) => {
        const key = `@@BI_LOCK_${locked.length}@@`;
        locked.push(`${matchedEn.trim()} (${matchedVi.trim()})`);
        return key;
      });
    } else {
      const pairRe = new RegExp(
        `(${escapeRegExp(enTerm)})\\s+\\((${escapeRegExp(viTerm)})\\)`,
        'giu'
      );
      result = result.replace(pairRe, (_m, matchedEn: string, matchedVi: string) => {
        const key = `@@BI_LOCK_${locked.length}@@`;
        locked.push(`${matchedVi.trim()} (${matchedEn.trim()})`);
        return key;
      });
    }
  }

  // Pass 2: general `<Outside> (<Inside>)` scanner requiring whitespace before `(` so code calls like `main()` are untouched
  const parenRe = /\s+\(([^()\n]+)\)/g;
  let cursor = 0;
  let rebuilt = '';
  let match: RegExpExecArray | null;

  while ((match = parenRe.exec(result)) !== null) {
    const fullMatch = match[0];
    const inside = match[1].trim();
    const prefix = result.slice(cursor, match.index);

    if (lang === 'en' && isLikelyAsciiEnglish(inside)) {
      const extracted = extractTrailingViPhrase(prefix, inside);
      if (extracted) {
        rebuilt += `${extracted.head}${inside} (${extracted.phrase})`;
        cursor = match.index + fullMatch.length;
        continue;
      }
    } else if (lang === 'vi' && isLikelyVietnamese(inside)) {
      const extracted = extractTrailingEnPhrase(prefix, inside);
      if (extracted) {
        rebuilt += `${extracted.head}${inside} (${extracted.phrase})`;
        cursor = match.index + fullMatch.length;
        continue;
      }
    }

    rebuilt += prefix + fullMatch;
    cursor = match.index + fullMatch.length;
  }

  rebuilt += result.slice(cursor);

  if (locked.length > 0) {
    rebuilt = rebuilt.replace(/@@BI_LOCK_(\d+)@@/g, (_m, idx: string) => locked[Number(idx)] ?? '');
  }

  return rebuilt;
}

/**
 * Resolves a bilingual field pair (`viText`, `enText`) according to `lang`.
 */
export function bi(
  viText: string | undefined,
  enText: string | undefined,
  lang: StudyLanguage
): string {
  if (lang === 'vi') {
    if (viText !== undefined && viText.length > 0) {
      return autoFlipParenthetical(expandDualTokens(viText, 'vi'), 'vi');
    }
    if (enText !== undefined && enText.length > 0) {
      return autoFlipParenthetical(expandDualTokens(enText, 'vi'), 'vi');
    }
    return '';
  }

  if (enText !== undefined && enText.trim().length > 0) {
    return expandDualTokens(enText, 'en');
  }
  if (viText !== undefined && viText.length > 0) {
    return autoFlipParenthetical(expandDualTokens(viText, 'en'), 'en');
  }
  return '';
}

export function biArray(
  viArr: string[],
  enArr: string[] | undefined,
  lang: StudyLanguage
): string[] {
  if (!Array.isArray(viArr)) return [];
  const maxLen = Math.max(viArr.length, enArr ? enArr.length : 0);
  const out: string[] = [];
  for (let i = 0; i < maxLen; i += 1) {
    const v = viArr[i];
    const e = enArr?.[i];
    if (v === undefined && e === undefined) continue;
    out.push(bi(v, e, lang));
  }
  return out;
}

export function biMatrix(
  viRows: string[][],
  enRows: string[][] | undefined,
  lang: StudyLanguage
): string[][] {
  if (!Array.isArray(viRows)) return [];
  return viRows.map((row, rIdx) => biArray(row, enRows?.[rIdx], lang));
}

const FILE_EXT_IN_PAREN_RE =
  /\b[\w-]+\.(?:js|jsx|ts|tsx|mjs|cjs|html|htm|css|scss|json|md|pdf|pptx|ppt|docx|doc|xlsx|xls|csv|txt|c|cpp|h|hpp|java|class|jar|py|sql|xml|yml|yaml|sh|bat|ps1|exe|zip|png|jpg|jpeg|svg)\b/i;

const PRESERVE_PAREN_SYMBOL_RE = /[→←↔⇒⇔≠≤≥±×÷∀∃∈∉⊂⊆∪∩^=<>@#{};[\]\\|]/u;
const CJK_KANA_RE = /[\u3040-\u30ff\u3400-\u9fff]/u;

function unwrapInlineMarkdown(raw: string): string {
  return raw
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1');
}

function isStripEligibleEnglishGloss(inside: string): boolean {
  const trimmed = inside.trim();
  if (!trimmed) return false;
  if (hasVietnameseDiacritics(trimmed)) return false;
  if (CJK_KANA_RE.test(trimmed)) return false;
  if (PRESERVE_PAREN_SYMBOL_RE.test(trimmed)) return false;
  if (FILE_EXT_IN_PAREN_RE.test(trimmed)) return false;
  if (/&\s*\d/.test(trimmed)) return false;
  if (!/[A-Za-z]{3,}/.test(trimmed)) return false;
  return /^[A-Za-z0-9\s\-–—/&,+':.’‘"“”!?]+$/u.test(trimmed);
}

function cleanBilingualDisplayString(text: string): string {
  if (!text) return '';
  const unwrapped = unwrapInlineMarkdown(text);
  const surrounding = unwrapped.replace(/\s+\([^()\n]+\)/g, ' ').trim();
  const outerHasVi = hasVietnameseDiacritics(surrounding);
  const outerHasLatinWords = /[A-Za-z]{3,}/.test(surrounding);

  const stripped = unwrapped.replace(/\s+\(([^()\n]+)\)/g, (fullMatch, rawInside: string) => {
    const inside = rawInside.trim();
    if (!inside) return fullMatch;

    // (a) Surrounding text is Vietnamese and parenthetical is an English translation gloss
    if (outerHasVi && isStripEligibleEnglishGloss(inside)) {
      return '';
    }

    // (b) Surrounding text has no Vietnamese diacritics (English) and parenthetical is Vietnamese
    if (!outerHasVi && outerHasLatinWords && hasVietnameseDiacritics(inside)) {
      return '';
    }

    return fullMatch;
  });

  return stripped
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Unwraps raw inline markdown (`code`, **bold**, *italic*) and strips both
 * mid-string and trailing bilingual translation parentheticals while preserving
 * filenames (e.g. `mycode.js`), level ranges (`0 → N5`), and math/code tokens.
 */
export function cleanUiTitle(text: string): string {
  return cleanBilingualDisplayString(text);
}

/**
 * Cleans plain-text descriptions and summaries on cards, syllabus sheets, and ledgers
 * so no raw backticks, asterisks, bilingual gloss clutter, or stray punctuation spaces leak.
 */
export function cleanPlainSummary(text: string): string {
  return cleanBilingualDisplayString(text);
}
