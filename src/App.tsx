import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { Chapter, Lesson, Semester, Subject } from './types/curriculum';
import { useCurriculumStore } from './store/useCurriculumStore';
import { useAuthStore } from './store/useAuthStore';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { SemesterHub } from './components/SemesterHub';
import { SemesterPicker } from './components/SemesterPicker';
import { SubjectRoadmap } from './components/SubjectRoadmap';
import { GuestLanding } from './components/GuestLanding';
import { AuthModal, type AuthModalMode } from './components/AuthModal';
import { CommandPalette } from './components/CommandPalette';
import { AiSummarizerModal } from './components/AiSummarizerModal';
import { LessonReader } from './features/reader';
import { AdminStudio, QuickAddModal } from './features/admin';
import { LanguageProvider } from './i18n/LanguageContext';

type ViewMode = 'semesters' | 'hub' | 'subject' | 'reader' | 'admin';

interface SelectionState {
  semesterId: string;
  subjectId?: string;
  chapterId?: string;
  lessonId?: string;
}

const THEME_STORAGE_KEY = 'fpt_study_theme_v1';
const ADMIN_MODE_KEY = 'fpt_study_admin_v1';

function parseInitialRoute(defaultSemesterId: string): {
  viewMode: ViewMode;
  selection: SelectionState;
} {
  if (typeof window === 'undefined') {
    return { viewMode: 'semesters', selection: { semesterId: defaultSemesterId } };
  }
  const hash = window.location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);

  if (parts[0] === 'semesters') {
    return { viewMode: 'semesters', selection: { semesterId: defaultSemesterId } };
  }

  if (parts[0] === 'lesson' && parts.length >= 5) {
    return {
      viewMode: 'reader',
      selection: {
        semesterId: decodeURIComponent(parts[1]),
        subjectId: decodeURIComponent(parts[2]),
        chapterId: decodeURIComponent(parts[3]),
        lessonId: decodeURIComponent(parts[4])
      }
    };
  }

  if (parts[0] === 'admin') {
    return {
      viewMode: 'admin',
      selection: {
        semesterId: parts[1] ? decodeURIComponent(parts[1]) : defaultSemesterId
      }
    };
  }

  if (parts[0] === 'semester' && parts[1]) {
    return {
      viewMode: 'hub',
      selection: {
        semesterId: decodeURIComponent(parts[1])
      }
    };
  }

  if (parts[0] === 'subject' && parts.length >= 3) {
    return {
      viewMode: 'subject',
      selection: {
        semesterId: decodeURIComponent(parts[1]),
        subjectId: decodeURIComponent(parts[2])
      }
    };
  }

  return { viewMode: 'semesters', selection: { semesterId: defaultSemesterId } };
}

const AppShell: React.FC = () => {
  const {
    data,
    progress,
    syncState,
    updateData,
    setActiveSemester,
    appendBlockToLesson,
    appendBlocksToLesson,
    createLessonFromBlocks,
    resetToEmptyClean,
    restoreDefaultSeed,
    toggleLessonComplete,
    toggleVideoWatched,
    toggleChecklistItem,
    recordQuizScore,
    recordLastVisited
  } = useCurriculumStore();

  const {
    user,
    isAuthLoading,
    login,
    register,
    loginWithGoogle,
    logout
  } = useAuthStore();

  const [authModal, setAuthModal] = useState<{
    isOpen: boolean;
    mode: AuthModalMode;
  }>({
    isOpen: false,
    mode: 'login'
  });

  const initialRoute = useMemo(
    () => parseInitialRoute(data.activeSemesterId || data.semesters[0]?.id || 'sem-2'),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [viewMode, setViewMode] = useState<ViewMode>(initialRoute.viewMode);
  const [selection, setSelection] = useState<SelectionState>(initialRoute.selection);
  const [isGuestHome, setIsGuestHome] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const hash = window.location.hash.replace(/^#\/?/, '');
    return hash.length === 0 || hash === 'home';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(ADMIN_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const [quickAddState, setQuickAddState] = useState<{
    isOpen: boolean;
    initialTab: 'video' | 'quiz' | 'block';
    lessonId: string | null;
  }>({
    isOpen: false,
    initialTab: 'video',
    lessonId: null
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_MODE_KEY, String(isAdmin));
    } catch {
      // ignore
    }
  }, [isAdmin]);

  // Keep selected semester valid if semesters change
  const resolvedSemester = useMemo<Semester | undefined>(() => {
    return (
      data.semesters.find((s) => s.id === selection.semesterId) ??
      data.semesters.find((s) => s.id === data.activeSemesterId) ??
      data.semesters[0]
    );
  }, [data.activeSemesterId, data.semesters, selection.semesterId]);

  const resolvedContext = useMemo<{
    semester?: Semester;
    subject?: Subject;
    chapter?: Chapter;
    lesson?: Lesson;
  }>(() => {
    if (!resolvedSemester) return {};
    const subject = resolvedSemester.subjects.find((s) => s.id === selection.subjectId);
    if (!subject) return { semester: resolvedSemester };
    const chapter = subject.chapters.find((c) => c.id === selection.chapterId);
    if (!chapter) return { semester: resolvedSemester, subject };
    const lesson = chapter.lessons.find((l) => l.id === selection.lessonId);
    return { semester: resolvedSemester, subject, chapter, lesson };
  }, [resolvedSemester, selection.chapterId, selection.lessonId, selection.subjectId]);

  // Sync URL hash for seamless reload & browser clarity
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let nextHash = '';
    if (
      viewMode === 'reader' &&
      resolvedContext.semester &&
      resolvedContext.subject &&
      resolvedContext.chapter &&
      resolvedContext.lesson
    ) {
      nextHash = `#/lesson/${encodeURIComponent(resolvedContext.semester.id)}/${encodeURIComponent(
        resolvedContext.subject.id
      )}/${encodeURIComponent(resolvedContext.chapter.id)}/${encodeURIComponent(
        resolvedContext.lesson.id
      )}`;
    } else if (viewMode === 'subject' && resolvedContext.semester && resolvedContext.subject) {
      nextHash = `#/subject/${encodeURIComponent(resolvedContext.semester.id)}/${encodeURIComponent(
        resolvedContext.subject.id
      )}`;
    } else if (viewMode === 'admin') {
      nextHash = resolvedSemester
        ? `#/admin/${encodeURIComponent(resolvedSemester.id)}`
        : '#/admin';
    } else if (viewMode === 'semesters') {
      if (window.location.hash) {
        nextHash = '#/semesters';
      }
    } else if (resolvedSemester && (window.location.hash || viewMode === 'hub')) {
      nextHash = `#/semester/${encodeURIComponent(resolvedSemester.id)}`;
    }

    if (nextHash && window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [resolvedContext, resolvedSemester, viewMode]);

  // Global keyboard shortcut for Command Palette (Ctrl+K / Cmd+K / '/')
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
        return;
      }

      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target?.isContentEditable ||
          quickAddState.isOpen
        ) {
          return;
        }
        e.preventDefault();
        setIsCommandOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [quickAddState.isOpen]);

  const handleOpenSemesterPicker = useCallback(() => {
    setIsMobileMenuOpen(false);
    setViewMode('semesters');
    window.scrollTo({ top: 0 });
  }, []);

  const handleSelectSemester = useCallback(
    (semesterId: string) => {
      setSelection({ semesterId });
      setViewMode('hub');
      void setActiveSemester(semesterId);
      window.scrollTo({ top: 0 });
    },
    [setActiveSemester]
  );

  const handleOpenSubjectRoadmap = useCallback(
    (target: { semesterId: string; subjectId: string }) => {
      setSelection({
        semesterId: target.semesterId,
        subjectId: target.subjectId
      });
      setViewMode('subject');
      if (target.semesterId !== data.activeSemesterId) {
        void setActiveSemester(target.semesterId);
      }
      window.scrollTo({ top: 0 });
    },
    [data.activeSemesterId, setActiveSemester]
  );

  const handleOpenLesson = useCallback(
    (target: {
      semesterId: string;
      subjectId: string;
      chapterId: string;
      lessonId: string;
    }) => {
      setSelection(target);
      setViewMode('reader');
      recordLastVisited(target);
      if (target.semesterId !== data.activeSemesterId) {
        void setActiveSemester(target.semesterId);
      }
      window.scrollTo({ top: 0 });
    },
    [data.activeSemesterId, recordLastVisited, setActiveSemester]
  );

  const handleNavigateLessonWithinSubject = useCallback(
    (target: { chapterId: string; lessonId: string }) => {
      if (!resolvedContext.semester || !resolvedContext.subject) return;
      handleOpenLesson({
        semesterId: resolvedContext.semester.id,
        subjectId: resolvedContext.subject.id,
        chapterId: target.chapterId,
        lessonId: target.lessonId
      });
    },
    [handleOpenLesson, resolvedContext.semester, resolvedContext.subject]
  );

  const handleOpenAdminStudio = useCallback(
    (target?: {
      semesterId: string;
      subjectId?: string;
      chapterId?: string;
      lessonId?: string;
    }) => {
      setIsAdmin(true);
      if (target) {
        setSelection((prev) => ({
          semesterId: target.semesterId || prev.semesterId,
          subjectId: target.subjectId ?? prev.subjectId,
          chapterId: target.chapterId ?? prev.chapterId,
          lessonId: target.lessonId ?? prev.lessonId
        }));
      }
      setViewMode('admin');
      window.scrollTo({ top: 0 });
    },
    []
  );

  const handleToggleStudioView = useCallback(() => {
    if (viewMode === 'admin') {
      if (
        resolvedContext.semester &&
        resolvedContext.subject &&
        resolvedContext.chapter &&
        resolvedContext.lesson
      ) {
        setViewMode('reader');
      } else {
        setViewMode('hub');
      }
    } else {
      setIsAdmin(true);
      setViewMode('admin');
    }
    window.scrollTo({ top: 0 });
  }, [resolvedContext, viewMode]);

  const handleOpenQuickAdd = useCallback(
    (lessonId: string, defaultTab: 'video' | 'quiz' | 'block') => {
      setQuickAddState({
        isOpen: true,
        initialTab: defaultTab,
        lessonId
      });
    },
    []
  );

  const quickAddLesson = useMemo<Lesson | null>(() => {
    if (!quickAddState.lessonId) return null;
    for (const sem of data.semesters) {
      for (const sub of sem.subjects) {
        for (const ch of sub.chapters) {
          for (const les of ch.lessons) {
            if (les.id === quickAddState.lessonId) {
              return les;
            }
          }
        }
      }
    }
    return null;
  }, [data.semesters, quickAddState.lessonId]);

  const showReader =
    viewMode === 'reader' &&
    resolvedContext.semester &&
    resolvedContext.subject &&
    resolvedContext.chapter &&
    resolvedContext.lesson;

  if (isAuthLoading) {
    return (
      <div className="app-shell" aria-busy="true">
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink-muted)',
            fontSize: 14
          }}
        >
          FPT Study Hub...
        </div>
      </div>
    );
  }

  if (!user && isGuestHome) {
    return (
      <>
        <GuestLanding
          data={data}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
          onEnterStudyPicker={() => {
            setIsGuestHome(false);
            handleOpenSemesterPicker();
          }}
          onEnterSemester={(semesterId) => {
            setIsGuestHome(false);
            handleSelectSemester(semesterId);
          }}
          onEnterSubject={(semesterId, subjectId) => {
            setIsGuestHome(false);
            handleOpenSubjectRoadmap({ semesterId, subjectId });
          }}
        />
        <AuthModal
          isOpen={authModal.isOpen}
          initialMode={authModal.mode}
          semesters={data.semesters}
          onClose={() => setAuthModal((prev) => ({ ...prev, isOpen: false }))}
          onLogin={login}
          onRegister={register}
          onLoginWithGoogle={loginWithGoogle}
        />
      </>
    );
  }

  return (
    <div className="app-shell">
      <TopBar
        activeSemester={resolvedSemester}
        activeSubject={resolvedContext.subject}
        activeChapter={resolvedContext.chapter}
        activeLesson={resolvedContext.lesson}
        viewMode={viewMode}
        isAdmin={isAdmin}
        theme={theme}
        syncState={syncState}
        user={user}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        onGoHome={() => {
          setViewMode('hub');
          window.scrollTo({ top: 0 });
        }}
        onOpenSemesterPicker={handleOpenSemesterPicker}
        onGoSemester={handleSelectSemester}
        onOpenSubjectRoadmap={handleOpenSubjectRoadmap}
        onOpenSearch={() => setIsCommandOpen(true)}
        onOpenAiSummarizer={() => setIsAiModalOpen(true)}
        onToggleAdmin={() => setIsAdmin((prev) => !prev)}
        onToggleStudioView={handleToggleStudioView}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenGuestHome={() => {
          setIsGuestHome(true);
          window.scrollTo({ top: 0 });
        }}
        onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
        onLogout={() => {
          void logout();
          setIsGuestHome(true);
          setViewMode('semesters');
        }}
      />

      <div className="app-body">
        {viewMode !== 'admin' && viewMode !== 'semesters' ? (
          <Sidebar
            semester={resolvedSemester}
            activeLessonId={resolvedContext.lesson?.id}
            activeSubjectId={resolvedContext.subject?.id}
            viewMode={viewMode === 'subject' ? 'roadmap' : viewMode}
            progress={progress}
            isOpenMobile={isMobileMenuOpen}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
            onOpenHub={() => setViewMode('hub')}
            onOpenSemesterPicker={handleOpenSemesterPicker}
            onOpenAdminStudio={() =>
              handleOpenAdminStudio(
                resolvedSemester ? { semesterId: resolvedSemester.id } : undefined
              )
            }
            onOpenSubjectRoadmap={handleOpenSubjectRoadmap}
            onSelectLesson={handleOpenLesson}
          />
        ) : null}

        <main
          className={`app-main ${
            viewMode === 'admin' || viewMode === 'semesters' ? 'app-main--wide' : ''
          }`}
        >
          {viewMode === 'admin' ? (
            <AdminStudio
              data={data}
              selectedSemesterId={
                resolvedSemester?.id || data.activeSemesterId || data.semesters[0]?.id || ''
              }
              selectedSubjectId={selection.subjectId}
              selectedChapterId={selection.chapterId}
              selectedLessonId={selection.lessonId}
              onUpdateData={updateData}
              onResetToEmptyClean={resetToEmptyClean}
              onRestoreDefaultSeed={restoreDefaultSeed}
              onSelectTarget={(sel) => {
                setSelection(sel);
              }}
              onOpenLessonInReader={(sel) => {
                handleOpenLesson(sel);
              }}
            />
          ) : showReader &&
            resolvedContext.semester &&
            resolvedContext.subject &&
            resolvedContext.chapter &&
            resolvedContext.lesson ? (
            <LessonReader
              semester={resolvedContext.semester}
              subject={resolvedContext.subject}
              chapter={resolvedContext.chapter}
              lesson={resolvedContext.lesson}
              progress={progress}
              isAdmin={isAdmin}
              onToggleLessonComplete={toggleLessonComplete}
              onToggleVideoWatched={toggleVideoWatched}
              onToggleChecklistItem={toggleChecklistItem}
              onRecordQuizScore={recordQuizScore}
              onNavigateLesson={handleNavigateLessonWithinSubject}
              onBackToSubject={() => {
                setViewMode('hub');
                window.scrollTo({ top: 0 });
              }}
              onOpenQuickAdd={handleOpenQuickAdd}
              onOpenAiSummarizer={() => setIsAiModalOpen(true)}
              onAppendBlocks={appendBlocksToLesson}
            />
          ) : viewMode === 'subject' &&
            resolvedContext.semester &&
            resolvedContext.subject ? (
            <SubjectRoadmap
              data={data}
              semester={resolvedContext.semester}
              subject={resolvedContext.subject}
              progress={progress}
              onBackToSemester={() => handleSelectSemester(resolvedContext.semester!.id)}
              onOpenLesson={handleOpenLesson}
              onSelectRelatedSubject={handleOpenSubjectRoadmap}
              onOpenAdminSubject={(target) => handleOpenAdminStudio(target)}
            />
          ) : viewMode === 'semesters' ? (
            <SemesterPicker
              data={data}
              activeSemesterId={
                resolvedSemester?.id || data.activeSemesterId || data.semesters[0]?.id || ''
              }
              progress={progress}
              onSelectSemester={handleSelectSemester}
              onOpenLesson={handleOpenLesson}
              onOpenAdminStudio={handleOpenAdminStudio}
            />
          ) : (
            <SemesterHub
              data={data}
              activeSemester={resolvedSemester}
              progress={progress}
              onSelectSemester={handleSelectSemester}
              onOpenLesson={handleOpenLesson}
              onOpenAdminStudio={handleOpenAdminStudio}
              onOpenSemesterPicker={handleOpenSemesterPicker}
              onOpenSubjectRoadmap={handleOpenSubjectRoadmap}
            />
          )}
        </main>
      </div>

      <CommandPalette
        isOpen={isCommandOpen}
        data={data}
        theme={theme}
        isAdmin={isAdmin}
        onClose={() => setIsCommandOpen(false)}
        onSelectSemester={handleSelectSemester}
        onSelectLesson={handleOpenLesson}
        onOpenAdminStudio={handleOpenAdminStudio}
        onOpenSemesterPicker={handleOpenSemesterPicker}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onToggleAdmin={() => setIsAdmin((prev) => !prev)}
      />

      <QuickAddModal
        isOpen={quickAddState.isOpen}
        initialTab={quickAddState.initialTab}
        lesson={quickAddLesson}
        onClose={() =>
          setQuickAddState((prev) => ({
            ...prev,
            isOpen: false
          }))
        }
        onAppendBlock={appendBlockToLesson}
      />

      <AiSummarizerModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        data={data}
        activeSemester={resolvedContext.semester}
        activeSubject={resolvedContext.subject}
        activeChapter={resolvedContext.chapter}
        activeLesson={showReader ? resolvedContext.lesson : undefined}
        onAppendBlocks={appendBlocksToLesson}
        onCreateLesson={createLessonFromBlocks}
        onOpenCreatedLesson={handleOpenLesson}
      />

      {!user ? (
        <AuthModal
          isOpen={authModal.isOpen}
          initialMode={authModal.mode}
          semesters={data.semesters}
          onClose={() => setAuthModal((prev) => ({ ...prev, isOpen: false }))}
          onLogin={login}
          onRegister={register}
          onLoginWithGoogle={loginWithGoogle}
        />
      ) : null}
    </div>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <AppShell />
  </LanguageProvider>
);

export default App;
