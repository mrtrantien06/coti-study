import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  FileText,
  HardDrive,
  Home,
  LogOut,
  Menu,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  X
} from 'lucide-react';
import type { Chapter, Lesson, Semester, Subject, UserAccount } from '../types/curriculum';
import type { SyncState } from '../store/useCurriculumStore';
import type { AuthModalMode } from './AuthModal';
import { useStudyLanguage } from '../i18n/LanguageContext';
import { cleanUiTitle } from '../i18n/bilingual';

export interface TopBarProps {
  activeSemester?: Semester;
  activeSubject?: Subject;
  activeChapter?: Chapter;
  activeLesson?: Lesson;
  viewMode: 'semesters' | 'hub' | 'subject' | 'reader' | 'admin';
  isAdmin: boolean;
  theme: 'light' | 'dark';
  syncState: SyncState;
  user: UserAccount | null;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onGoHome: () => void;
  onOpenSemesterPicker: () => void;
  onGoSemester: (semesterId: string) => void;
  onOpenSubjectRoadmap?: (target: { semesterId: string; subjectId: string }) => void;
  onOpenSearch: () => void;
  onOpenAiSummarizer?: () => void;
  onToggleAdmin: () => void;
  onToggleStudioView: () => void;
  onToggleTheme: () => void;
  onOpenGuestHome?: () => void;
  onOpenAuth?: (mode: AuthModalMode) => void;
  onLogout: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSemester,
  activeSubject,
  viewMode,
  isAdmin,
  theme,
  syncState,
  user,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onGoHome,
  onOpenSemesterPicker,
  onGoSemester,
  onOpenSubjectRoadmap,
  onOpenSearch,
  onOpenAiSummarizer,
  onToggleAdmin,
  onToggleStudioView,
  onToggleTheme,
  onOpenGuestHome,
  onOpenAuth,
  onLogout
}) => {
  const { lang, setLang, t, bi } = useStudyLanguage();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isUserMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isUserMenuOpen]);

  const semesterLabel = activeSemester
    ? cleanUiTitle(bi(activeSemester.name, activeSemester.nameEn))
    : '';

  return (
    <header className="topbar">
      {/* Zone 1: Brand + Context Breadcrumb */}
      <div className="topbar-left">
        {viewMode !== 'admin' && viewMode !== 'semesters' ? (
          <button
            type="button"
            className="topbar-menu-btn"
            onClick={onToggleMobileMenu}
            aria-label={
              isMobileMenuOpen
                ? t('Đóng danh mục môn học', 'Close course sidebar')
                : t('Mở danh mục môn học', 'Open course sidebar')
            }
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X size={16} strokeWidth={1.75} />
            ) : (
              <Menu size={16} strokeWidth={1.75} />
            )}
          </button>
        ) : null}

        <button
          type="button"
          className="brand-btn"
          onClick={onOpenSemesterPicker}
          title={t('Về trang chọn học kỳ', 'Back to the semester picker')}
        >
          <span className="brand-mark">FPT</span>
          <span className="brand-title-text">Study Hub</span>
        </button>

        {!user && onOpenGuestHome ? (
          <button
            type="button"
            className="icon-btn topbar-home-btn"
            onClick={onOpenGuestHome}
            aria-label={t('Về Trang Home giới thiệu', 'Back to Guest Home')}
            title={t('Trang Home', 'Home')}
          >
            <Home size={14} strokeWidth={1.75} />
          </button>
        ) : null}

        <nav
          className="breadcrumbs"
          aria-label={t('Đường dẫn vị trí học liệu', 'Curriculum breadcrumbs')}
        >
          {activeSemester && viewMode !== 'semesters' ? (
            <>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <button
                type="button"
                className="breadcrumb-btn"
                onClick={() => onGoSemester(activeSemester.id)}
              >
                {semesterLabel}
              </button>
            </>
          ) : null}

          {viewMode === 'admin' ? (
            <>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <span className="breadcrumb-current">
                {t('Quản trị học liệu', 'Content Studio')}
              </span>
            </>
          ) : null}

          {viewMode === 'subject' && activeSubject ? (
            <>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <span className="breadcrumb-current breadcrumb-code">
                {activeSubject.code}
              </span>
            </>
          ) : null}

          {viewMode === 'reader' && activeSubject ? (
            <>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <button
                type="button"
                className="breadcrumb-btn breadcrumb-code"
                onClick={() => {
                  if (onOpenSubjectRoadmap && activeSemester) {
                    onOpenSubjectRoadmap({
                      semesterId: activeSemester.id,
                      subjectId: activeSubject.id
                    });
                  } else {
                    onGoHome();
                  }
                }}
                title={t('Mở lộ trình môn học', 'Open course roadmap')}
              >
                {activeSubject.code}
              </button>
            </>
          ) : null}
        </nav>

        <button
          type="button"
          className={`semester-picker-trigger ${
            viewMode === 'semesters' ? 'semester-picker-trigger--active' : ''
          }`}
          onClick={onOpenSemesterPicker}
          aria-pressed={viewMode === 'semesters'}
          title={t('Chọn học kỳ để học', 'Choose a semester to study')}
        >
          <span className="semester-picker-trigger-label">{t('Chọn kỳ', 'Semesters')}</span>
        </button>
      </div>

      {/* Zone 2: Sleek Spotlight Search Pill */}
      <div className="topbar-center">
        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          aria-label={t('Tìm kiếm học liệu nhanh (Ctrl+K)', 'Quick curriculum search (Ctrl+K)')}
        >
          <Search size={14} strokeWidth={1.75} className="search-trigger-icon" />
          <span className="search-trigger-label">
            {t('Tìm môn học, khái niệm...', 'Search courses, concepts...')}
          </span>
          <span className="kbd-chip">Ctrl K</span>
        </button>
      </div>

      {/* Zone 3: Language, AI Summary, Admin, Theme & Auth */}
      <div className="topbar-right">
        {syncState === 'saving' ? (
          <span className="sync-badge" aria-live="polite">
            <HardDrive size={13} strokeWidth={1.75} />
            <span>{t('Đang lưu...', 'Saving...')}</span>
          </span>
        ) : null}

        <div
          className="lang-switch"
          role="group"
          aria-label={t('Chọn ngôn ngữ học tập', 'Choose study language')}
        >
          <div className="lang-switch-inner">
            <div className="lang-switch-track">
              <button
                type="button"
                className="lang-switch-btn"
                aria-pressed={lang === 'vi'}
                onClick={() => setLang('vi')}
                title="Học Tiếng Việt (kèm Tiếng Anh)"
              >
                VI
              </button>
              <button
                type="button"
                className="lang-switch-btn"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                title="Study in English (with Vietnamese)"
              >
                EN
              </button>
            </div>

            <div
              className={`lang-switch-overlay ${
                lang === 'en' ? 'lang-switch-overlay--en' : 'lang-switch-overlay--vi'
              }`}
              aria-hidden="true"
            >
              <div className="lang-switch-track lang-switch-track--active">
                <span className="lang-switch-btn">VI</span>
                <span className="lang-switch-btn">EN</span>
              </div>
            </div>
          </div>
        </div>

        {onOpenAiSummarizer ? (
          <button
            type="button"
            className="ai-topbar-btn"
            onClick={onOpenAiSummarizer}
            aria-label={t('AI Tóm tắt & Bổ sung vào Web', 'AI Summarizer & Add to Web')}
            title={t('AI Tóm tắt & Bổ sung vào Web', 'AI Summarizer & Add to Web')}
          >
            <FileText size={13.5} strokeWidth={1.75} />
            <span className="ai-topbar-label">{t('Tóm tắt AI', 'AI Summary')}</span>
          </button>
        ) : null}

        <button
          type="button"
          className={`admin-pill-toggle ${isAdmin ? 'admin-pill-toggle--active' : ''}`}
          onClick={onToggleAdmin}
          aria-pressed={isAdmin}
          title={t(
            'Bật hoặc tắt quyền chỉnh sửa nhanh của Admin',
            'Toggle inline Admin authoring controls'
          )}
        >
          <span className="admin-dot" />
          <span className="admin-pill-label">{t('Admin', 'Admin')}</span>
        </button>

        {isAdmin || viewMode === 'admin' ? (
          <button
            type="button"
            className={`studio-switch-btn ${viewMode === 'admin' ? 'studio-switch-btn--active' : ''}`}
            onClick={onToggleStudioView}
            title={
              viewMode === 'admin'
                ? t('Mở không gian học', 'Open Study Workspace')
                : t('Quản trị học liệu', 'Open Content Studio')
            }
          >
            {viewMode === 'admin' ? (
              <>
                <BookOpen size={14} strokeWidth={1.75} />
                <span className="studio-switch-label">
                  {t('Không gian học', 'Workspace')}
                </span>
              </>
            ) : (
              <>
                <SlidersHorizontal size={14} strokeWidth={1.75} />
                <span className="studio-switch-label">
                  {t('Studio', 'Studio')}
                </span>
              </>
            )}
          </button>
        ) : null}

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === 'light'
              ? t('Bật giao diện tối', 'Switch to dark theme')
              : t('Bật giao diện sáng', 'Switch to light theme')
          }
          title={
            theme === 'light'
              ? t('Bật giao diện tối', 'Switch to dark theme')
              : t('Bật giao diện sáng', 'Switch to light theme')
          }
        >
          {theme === 'light' ? (
            <Moon size={15} strokeWidth={1.75} />
          ) : (
            <Sun size={15} strokeWidth={1.75} />
          )}
        </button>

        {user ? (
          <div className="user-menu-wrap" ref={userMenuRef}>
            <button
              type="button"
              className="user-pill-btn"
              onClick={() => setIsUserMenuOpen((prev) => !prev)}
              aria-expanded={isUserMenuOpen}
              aria-haspopup="menu"
              title={user.email}
            >
              <span className="user-avatar-chip">{user.avatarInitials}</span>
              <span className="user-pill-name">{user.name}</span>
              <ChevronDown size={13} strokeWidth={1.75} />
            </button>

            {isUserMenuOpen ? (
              <div className="user-dropdown animate-surface-enter" role="menu">
                <div className="user-dropdown-head">
                  <span className="user-avatar-chip user-avatar-chip--lg">
                    {user.avatarInitials}
                  </span>
                  <div className="user-dropdown-meta">
                    <div className="user-dropdown-name">{user.name}</div>
                    <div className="user-dropdown-email mono">{user.email}</div>
                    <span className="user-provider-badge mono">
                      {user.provider === 'google' ? 'Google' : 'Email'}
                    </span>
                  </div>
                </div>
                <div className="user-dropdown-divider" />
                <button
                  type="button"
                  role="menuitem"
                  className="user-logout-btn"
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    onLogout();
                  }}
                >
                  <LogOut size={14} strokeWidth={1.75} />
                  <span>{t('Đăng xuất', 'Sign out')}</span>
                </button>
              </div>
            ) : null}
          </div>
        ) : onOpenAuth ? (
          <button
            type="button"
            className="topbar-auth-btn"
            onClick={() => onOpenAuth('login')}
          >
            {t('Đăng nhập', 'Sign in')}
          </button>
        ) : null}
      </div>
    </header>
  );
};
