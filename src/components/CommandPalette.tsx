import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  FileText,
  FolderKanban,
  Languages,
  Layers,
  Moon,
  Search,
  SlidersHorizontal,
  Sun
} from 'lucide-react';
import type { CurriculumData, LessonBlock } from '../types/curriculum';
import { bi as resolveBi } from '../i18n/bilingual';
import { useStudyLanguage } from '../i18n/LanguageContext';

export interface CommandPaletteProps {
  isOpen: boolean;
  data: CurriculumData;
  theme: 'light' | 'dark';
  isAdmin: boolean;
  onClose: () => void;
  onSelectSemester: (semesterId: string) => void;
  onSelectLesson: (target: {
    semesterId: string;
    subjectId: string;
    chapterId: string;
    lessonId: string;
  }) => void;
  onOpenAdminStudio: (target?: {
    semesterId: string;
    subjectId?: string;
  }) => void;
  onToggleTheme: () => void;
  onToggleAdmin: () => void;
  onOpenSemesterPicker?: () => void;
}

interface SearchEntry {
  id: string;
  kindLabel: string;
  title: string;
  altTitle: string;
  subtitle: string;
  keywords: string;
  icon: 'lesson' | 'subject' | 'semester' | 'admin' | 'theme' | 'language';
  run: () => void;
}

function foldDiacritics(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildSearchCorpus(parts: Array<string | undefined>): string {
  const joined = parts.filter(Boolean).join(' ').toLowerCase();
  return `${joined} ${foldDiacritics(joined)}`;
}

function collectBlockKeywords(blocks: LessonBlock[]): string {
  const chunks: Array<string | undefined> = [];
  for (const blk of blocks) {
    switch (blk.type) {
      case 'prose':
        chunks.push(blk.heading, blk.headingEn, blk.body, blk.bodyEn);
        break;
      case 'callout':
        chunks.push(blk.title, blk.titleEn, ...blk.items, ...(blk.itemsEn ?? []));
        break;
      case 'table':
        chunks.push(blk.heading, blk.headingEn, ...blk.headers, ...(blk.headersEn ?? []));
        break;
      case 'code_sandbox':
        chunks.push(blk.filename, blk.description, blk.descriptionEn);
        break;
      case 'comparison':
        chunks.push(
          blk.heading,
          blk.headingEn,
          blk.leftTitle,
          blk.leftTitleEn,
          blk.rightTitle,
          blk.rightTitleEn
        );
        break;
      case 'image':
        chunks.push(blk.alt, blk.altEn);
        break;
      case 'video':
        chunks.push(blk.title, blk.titleEn, blk.authorNote, blk.authorNoteEn);
        break;
      case 'quiz':
        chunks.push(
          blk.title,
          blk.titleEn,
          ...blk.questions.flatMap((q) => [q.prompt, q.promptEn])
        );
        break;
      case 'checklist':
        chunks.push(
          blk.title,
          blk.titleEn,
          ...blk.items.flatMap((it) => [it.text, it.textEn])
        );
        break;
      case 'bug_hunt':
        chunks.push(blk.title, blk.titleEn, blk.description, blk.descriptionEn);
        break;
      case 'resources':
        chunks.push(
          blk.title,
          blk.titleEn,
          blk.description,
          blk.descriptionEn,
          ...blk.files.flatMap((f) => [f.label, f.labelEn, f.relativePath])
        );
        break;
    }
  }
  return chunks.filter(Boolean).join(' ');
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  data,
  theme,
  isAdmin,
  onClose,
  onSelectSemester,
  onSelectLesson,
  onOpenAdminStudio,
  onToggleTheme,
  onToggleAdmin,
  onOpenSemesterPicker
}) => {
  const { lang, toggleLang, t, bi } = useStudyLanguage();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const entries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [];

    for (const sem of data.semesters) {
      const semNameCurrent = bi(sem.name, sem.nameEn);
      const semLabelCurrent = bi(sem.termLabel, sem.termLabelEn);
      const semVi = `${resolveBi(sem.name, sem.nameEn, 'vi')} — ${resolveBi(sem.termLabel, sem.termLabelEn, 'vi')}`;
      const semEn = `${resolveBi(sem.name, sem.nameEn, 'en')} — ${resolveBi(sem.termLabel, sem.termLabelEn, 'en')}`;

      list.push({
        id: `sem-${sem.id}`,
        kindLabel: t('Học kỳ', 'Semester'),
        title: `${semNameCurrent} — ${semLabelCurrent}`,
        altTitle: lang === 'vi' ? semEn : semVi,
        subtitle: t(
          `${sem.subjects.length} môn học`,
          `${sem.subjects.length} ${sem.subjects.length === 1 ? 'course' : 'courses'}`
        ),
        keywords: buildSearchCorpus([
          sem.name,
          sem.nameEn,
          sem.termLabel,
          sem.termLabelEn,
          semVi,
          semEn,
          `ky ${sem.number}`,
          `semester ${sem.number}`
        ]),
        icon: 'semester',
        run: () => {
          onSelectSemester(sem.id);
          onClose();
        }
      });

      for (const sub of sem.subjects) {
        const firstChapter = sub.chapters[0];
        const firstLesson = firstChapter?.lessons[0];
        const subNameVi = resolveBi(sub.name, sub.nameEn, 'vi');
        const subNameEn = resolveBi(sub.name, sub.nameEn, 'en');
        const subDescVi = resolveBi(sub.description, sub.descriptionEn, 'vi');
        const subDescEn = resolveBi(sub.description, sub.descriptionEn, 'en');

        list.push({
          id: `sub-${sub.id}`,
          kindLabel: sub.code,
          title: `${sub.code} — ${bi(sub.name, sub.nameEn)}`,
          altTitle: `${sub.code} — ${lang === 'vi' ? subNameEn : subNameVi}`,
          subtitle: t(
            `${semNameCurrent} • ${sub.chapters.length} chương`,
            `${semNameCurrent} • ${sub.chapters.length} ${
              sub.chapters.length === 1 ? 'chapter' : 'chapters'
            }`
          ),
          keywords: buildSearchCorpus([
            sub.code,
            sub.name,
            sub.nameEn,
            subNameVi,
            subNameEn,
            sub.accentTag,
            sub.accentTagEn,
            sub.description,
            sub.descriptionEn,
            subDescVi,
            subDescEn,
            sem.name,
            sem.nameEn
          ]),
          icon: 'subject',
          run: () => {
            if (firstChapter && firstLesson) {
              onSelectLesson({
                semesterId: sem.id,
                subjectId: sub.id,
                chapterId: firstChapter.id,
                lessonId: firstLesson.id
              });
            } else {
              onSelectSemester(sem.id);
            }
            onClose();
          }
        });

        for (const ch of sub.chapters) {
          const chTitleCurrent = bi(ch.title, ch.titleEn);
          const chTitleVi = resolveBi(ch.title, ch.titleEn, 'vi');
          const chTitleEn = resolveBi(ch.title, ch.titleEn, 'en');

          for (const les of ch.lessons) {
            const lesTitleCurrent = bi(les.title, les.titleEn);
            const lesTitleVi = resolveBi(les.title, les.titleEn, 'vi');
            const lesTitleEn = resolveBi(les.title, les.titleEn, 'en');
            const lesSummaryVi = resolveBi(les.summary, les.summaryEn, 'vi');
            const lesSummaryEn = resolveBi(les.summary, les.summaryEn, 'en');

            list.push({
              id: `les-${les.id}`,
              kindLabel: bi(les.code, les.codeEn),
              title: lesTitleCurrent,
              altTitle: lang === 'vi' ? lesTitleEn : lesTitleVi,
              subtitle: `${semNameCurrent} • ${sub.code} • ${t('Chương', 'Chapter')} ${
                ch.number
              }: ${chTitleCurrent}`,
              keywords: buildSearchCorpus([
                les.code,
                les.codeEn,
                les.title,
                les.titleEn,
                lesTitleVi,
                lesTitleEn,
                les.summary,
                les.summaryEn,
                lesSummaryVi,
                lesSummaryEn,
                sub.code,
                sub.name,
                sub.nameEn,
                ch.title,
                ch.titleEn,
                chTitleVi,
                chTitleEn,
                collectBlockKeywords(les.blocks)
              ]),
              icon: 'lesson',
              run: () => {
                onSelectLesson({
                  semesterId: sem.id,
                  subjectId: sub.id,
                  chapterId: ch.id,
                  lessonId: les.id
                });
                onClose();
              }
            });
          }
        }
      }
    }

    if (onOpenSemesterPicker) {
      list.push({
        id: 'act-semester-picker',
        kindLabel: t('Lệnh', 'Action'),
        title: t('Mở trang Chọn học kỳ', 'Open the Semester Picker'),
        altTitle: lang === 'vi' ? 'Open the Semester Picker' : 'Mở trang Chọn học kỳ',
        subtitle: t(
          'Xem Kỳ 1, Kỳ 2, Kỳ 3 và kho tài liệu Documents\\Study',
          'See Semester 1, 2, 3 and the Documents\\Study file vault'
        ),
        keywords: buildSearchCorpus([
          'chon ky chon hoc ky semester picker semesters home trang chu documents study tai lieu'
        ]),
        icon: 'semester',
        run: () => {
          onOpenSemesterPicker();
          onClose();
        }
      });
    }

    list.push({
      id: 'act-toggle-language',
      kindLabel: t('Ngôn ngữ', 'Language'),
      title:
        lang === 'vi'
          ? 'Chuyển sang học Tiếng Anh — EN (VI)'
          : 'Switch to Vietnamese Study Mode — VI (EN)',
      altTitle:
        lang === 'vi'
          ? 'Switch to English Study Mode EN (VI)'
          : 'Chuyển sang học Tiếng Việt VI (EN)',
      subtitle: t(
        'Đổi ngôn ngữ chính sang Tiếng Anh kèm dịch nghĩa Tiếng Việt trong ngoặc',
        'Switch primary prose to Vietnamese with English technical terms in parentheses'
      ),
      keywords: buildSearchCorpus([
        'language ngon ngu tieng anh tieng viet english vietnamese bilingual song ngu vi en'
      ]),
      icon: 'language',
      run: () => {
        toggleLang();
        onClose();
      }
    });

    list.push({
      id: 'act-admin-studio',
      kindLabel: t('Lệnh', 'Action'),
      title: t(
        'Mở Quản trị học liệu (Admin Content Studio)',
        'Open Content Studio (Quản trị học liệu)'
      ),
      altTitle: 'Admin Content Studio Quản trị học liệu',
      subtitle: t(
        'Thêm môn học, chương, bài đọc song ngữ, video bài giảng và câu hỏi trắc nghiệm',
        'Author bilingual courses, chapters, lessons, lecture videos, and checkpoint quizzes'
      ),
      keywords: buildSearchCorpus([
        'admin studio content quan tri hoc lieu them video quiz mon hoc course'
      ]),
      icon: 'admin',
      run: () => {
        onOpenAdminStudio();
        onClose();
      }
    });

    list.push({
      id: 'act-toggle-admin',
      kindLabel: t('Lệnh', 'Action'),
      title: isAdmin
        ? t('Tắt Chế độ Admin', 'Disable Admin Mode')
        : t('Bật Chế độ Admin', 'Enable Admin Mode'),
      altTitle: 'Toggle Admin Mode Chế độ Admin',
      subtitle: t(
        'Hiển thị thanh thêm nhanh video và câu hỏi ngay trong bài đọc',
        'Show quick-add lecture video and checkpoint quiz controls inside lessons'
      ),
      keywords: buildSearchCorpus(['che do admin mode quyen admin bat tat enable disable']),
      icon: 'admin',
      run: () => {
        onToggleAdmin();
        onClose();
      }
    });

    list.push({
      id: 'act-toggle-theme',
      kindLabel: t('Giao diện', 'Theme'),
      title:
        theme === 'light'
          ? t('Chuyển sang giao diện Tối', 'Switch to Dark Theme')
          : t('Chuyển sang giao diện Sáng', 'Switch to Light Theme'),
      altTitle: 'Switch Dark Light Theme Giao diện sáng tối',
      subtitle: t(
        'Đổi bảng màu nền giấy ấm / nền tối dịu mắt',
        'Toggle between warm editorial paper and low-glare dark mode'
      ),
      keywords: buildSearchCorpus(['theme dark light giao dien sang toi']),
      icon: 'theme',
      run: () => {
        onToggleTheme();
        onClose();
      }
    });

    return list;
  }, [
    bi,
    data.semesters,
    isAdmin,
    lang,
    onClose,
    onOpenAdminStudio,
    onOpenSemesterPicker,
    onSelectLesson,
    onSelectSemester,
    onToggleAdmin,
    onToggleTheme,
    t,
    theme,
    toggleLang
  ]);

  const filtered = useMemo(() => {
    const rawQ = query.trim().toLowerCase();
    if (!rawQ) return entries.slice(0, 18);
    const foldedQ = foldDiacritics(rawQ);
    const terms = rawQ.split(/\s+/).filter(Boolean);
    const foldedTerms = foldedQ.split(/\s+/).filter(Boolean);

    const matched = entries
      .map((entry, idx) => {
        const kindLower = entry.kindLabel.toLowerCase();
        const titleLower = entry.title.toLowerCase();
        const altTitleLower = entry.altTitle.toLowerCase();
        const titleFolded = foldDiacritics(entry.title);
        const altTitleFolded = foldDiacritics(entry.altTitle);
        const subLower = entry.subtitle.toLowerCase();

        const matchesAll = terms.every((term, tIdx) => {
          const fTerm = foldedTerms[tIdx] ?? term;
          return (
            kindLower.includes(term) ||
            titleLower.includes(term) ||
            altTitleLower.includes(term) ||
            titleFolded.includes(fTerm) ||
            altTitleFolded.includes(fTerm) ||
            subLower.includes(term) ||
            entry.keywords.includes(term) ||
            entry.keywords.includes(fTerm)
          );
        });

        if (!matchesAll) return null;

        let score = 15;
        if (kindLower === rawQ) {
          score = 100;
        } else if (kindLower.startsWith(rawQ)) {
          score = 88;
        } else if (
          titleLower.startsWith(rawQ) ||
          altTitleLower.startsWith(rawQ) ||
          titleFolded.startsWith(foldedQ) ||
          altTitleFolded.startsWith(foldedQ)
        ) {
          score = 78;
        } else if (kindLower.includes(rawQ)) {
          score = 64;
        } else if (
          titleLower.includes(rawQ) ||
          altTitleLower.includes(rawQ) ||
          titleFolded.includes(foldedQ) ||
          altTitleFolded.includes(foldedQ)
        ) {
          score = 56;
        } else if (subLower.includes(rawQ)) {
          score = 32;
        }

        return { entry, score, idx };
      })
      .filter((item): item is { entry: SearchEntry; score: number; idx: number } => item !== null);

    matched.sort((a, b) => b.score - a.score || a.idx - b.idx);
    return matched.map((item) => item.entry);
  }, [entries, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      // Immediate focus on open (0ms animation per Emil Rule #1)
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const el = itemRefs.current[activeIndex];
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[activeIndex];
      if (target) {
        target.run();
      }
    }
  };

  const renderIcon = (icon: SearchEntry['icon']) => {
    switch (icon) {
      case 'lesson':
        return <FileText size={16} strokeWidth={1.75} />;
      case 'subject':
        return <BookOpen size={16} strokeWidth={1.75} />;
      case 'semester':
        return <Layers size={16} strokeWidth={1.75} />;
      case 'language':
        return <Languages size={16} strokeWidth={1.75} />;
      case 'admin':
        return <SlidersHorizontal size={16} strokeWidth={1.75} />;
      case 'theme':
        return theme === 'light' ? (
          <Moon size={16} strokeWidth={1.75} />
        ) : (
          <Sun size={16} strokeWidth={1.75} />
        );
      default:
        return <FolderKanban size={16} strokeWidth={1.75} />;
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t('Tìm kiếm nhanh học liệu', 'Quick curriculum search')}
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-input-row">
          <Search size={18} strokeWidth={1.75} color="var(--ink-muted)" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              'Tìm mã môn (WED201c, CSD201), thuật ngữ Việt / Anh (Đa hình, Linked List)...',
              'Search course code (WED201c, CSD201), EN / VI terms (Polymorphism, Đa hình)...'
            )}
            aria-label={t('Từ khóa tìm kiếm', 'Search query')}
          />
          <button
            type="button"
            className="kbd-chip"
            onClick={onClose}
            aria-label={t('Đóng hộp tìm kiếm', 'Close search dialog')}
          >
            Esc
          </button>
        </div>

        <div
          className="cmd-results"
          role="listbox"
          aria-label={t('Kết quả tìm kiếm', 'Search results')}
        >
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              {t(
                `Không tìm thấy học kỳ, môn học hoặc bài giảng khớp với “${query}”.`,
                `No semesters, courses, or lessons matched “${query}”.`
              )}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`cmd-item ${isSelected ? 'cmd-item--selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => item.run()}
                >
                  <div className="cmd-item-left">
                    {renderIcon(item.icon)}
                    <div className="cmd-item-texts">
                      <span className="cmd-item-title">{item.title}</span>
                      <span className="cmd-item-sub">{item.subtitle}</span>
                    </div>
                  </div>
                  <span className="cmd-item-kind">{item.kindLabel}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <div className="cmd-footer-keys">
            <span>{t('Di chuyển: ↑ ↓', 'Navigate: ↑ ↓')}</span>
            <span>{t('Mở mục: Enter', 'Open: Enter')}</span>
          </div>
          <span className="tabular-nums">
            {t(
              `${filtered.length} mục`,
              `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}`
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
