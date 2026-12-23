import { useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import { LECTURES, LECTURES_EN, OFFICIAL_QUESTION_BANK } from './data/courseIndex';
import type { AppView } from './types/course';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { HomeView } from './components/HomeView';
import { LectureReader } from './components/LectureReader';
import { LabsHubView } from './components/LabsHubView';
import { QuizView } from './components/QuizView';
import { GlossaryView } from './components/GlossaryView';
import { SearchModal } from './components/SearchModal';
import { PageTransition, ScrollProgressBar, SPRING_SNAPPY } from './components/MotionPrimitives';

const STORAGE_COMPLETED_KEY = 'cst303_completed_lectures_v1';
const STORAGE_MASTERED_KEY = 'ai_final_mastered_questions_v1';

interface RouteState {
  view: AppView;
  lectureId: string;
  sectionId?: string;
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') return { view: 'home', lectureId: LECTURES[0].id };
  if (raw === 'labs') return { view: 'labs', lectureId: LECTURES[0].id };
  if (raw === 'quiz') return { view: 'quiz', lectureId: LECTURES[0].id };
  if (raw === 'glossary') return { view: 'glossary', lectureId: LECTURES[0].id };
  if (raw.startsWith('lecture/')) {
    const [, id, sec] = raw.split('/');
    const matched = LECTURES.find((l) => l.id === id);
    if (matched) return { view: 'lecture', lectureId: matched.id, sectionId: sec || undefined };
  }
  return { view: 'home', lectureId: LECTURES[0].id };
}

function LanguageSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switch"
      dir="ltr"
      className="inline-flex items-center p-0.5 rounded-lg border border-[#324256] bg-[#111821] shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`relative px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'ar'
            ? 'text-[#0B0F14]'
            : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
        }`}
      >
        {lang === 'ar' && (
          <motion.span
            layoutId="lang-switch-pill"
            transition={SPRING_SNAPPY}
            className="absolute inset-0 rounded-md bg-[#F0A500]"
            aria-hidden="true"
          />
        )}
        <span className="relative z-10">عربي</span>
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`relative px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? 'text-[#0B0F14]'
            : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
        }`}
      >
        {lang === 'en' && (
          <motion.span
            layoutId="lang-switch-pill"
            transition={SPRING_SNAPPY}
            className="absolute inset-0 rounded-md bg-[#F0A500]"
            aria-hidden="true"
          />
        )}
        <span className="relative z-10">EN</span>
      </button>
    </div>
  );
}

function AppShell() {
  const { isEn } = useLanguage();
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [masteredQuestionIds, setMasteredQuestionIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MASTERED_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MASTERED_KEY, JSON.stringify(masteredQuestionIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredQuestionIds]);

  const navigate = (view: AppView, lectureId?: string, sectionId?: string) => {
    setMobileMenuOpen(false);
    if (view === 'lecture' && lectureId) {
      const hash = sectionId ? `#/lecture/${lectureId}/${sectionId}` : `#/lecture/${lectureId}`;
      window.location.hash = hash;
      setRoute({ view: 'lecture', lectureId, sectionId });
      return;
    }
    window.location.hash = view === 'home' ? '#/' : `#/${view}`;
    setRoute({ view, lectureId: lectureId ?? route.lectureId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleMasteredQuestion = (id: string) => {
    setMasteredQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeLecturesList = isEn ? LECTURES_EN : LECTURES;
  const activeLecIndex = activeLecturesList.findIndex((l) => l.id === route.lectureId);
  const activeLecture = activeLecIndex >= 0 ? activeLecturesList[activeLecIndex] : activeLecturesList[0];
  const prevLecture = activeLecIndex > 0 ? activeLecturesList[activeLecIndex - 1] : undefined;
  const nextLecture = activeLecIndex >= 0 && activeLecIndex < activeLecturesList.length - 1 ? activeLecturesList[activeLecIndex + 1] : undefined;

  const navItems: Array<{ view: AppView; label: string }> = isEn
    ? [
        { view: 'home', label: 'Lectures' },
        { view: 'labs', label: 'Labs' },
        { view: 'quiz', label: 'Question Bank' },
        { view: 'glossary', label: 'Glossary' },
      ]
    : [
        { view: 'home', label: 'المحاضرات' },
        { view: 'labs', label: 'المعامل' },
        { view: 'quiz', label: 'بنك الأسئلة' },
        { view: 'glossary', label: 'المصطلحات' },
      ];

  const routeKey = route.view === 'lecture' ? `lecture-${route.lectureId}` : route.view;
  const masteredValidCount = OFFICIAL_QUESTION_BANK.filter((q) => masteredQuestionIds.includes(q.id)).length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0B0F14] text-[#E6EDF3]">
        {/* Top Bar with global AR/EN switch */}
        <header className="sticky top-0 z-40 border-b border-[#222E3E] bg-[#0B0F14]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
            {/* Zone 1: Brand */}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-lg font-extrabold tracking-tight text-[#E6EDF3] hover:text-[#F0A500] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              dir="ltr"
            >
              AI FINAL
            </button>

            {/* Zone 2: Nav links */}
            <nav
              className="hidden md:flex items-center gap-7 text-sm font-medium"
              aria-label={isEn ? 'Primary navigation' : 'التنقل الرئيسي'}
            >
              {navItems.map((item) => {
                const isActive =
                  route.view === item.view || (item.view === 'home' && route.view === 'lecture');
                return (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => navigate(item.view)}
                    className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive ? 'text-[#E6EDF3]' : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={SPRING_SNAPPY}
                        className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#F0A500]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Global AR|EN Switch + Search + Mobile menu */}
            <div className="flex items-center gap-2 shrink-0">
              <LanguageSwitch />

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg border border-[#324256] bg-[#111821] text-xs font-medium text-[#E6EDF3] hover:border-[#F0A500] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label={isEn ? 'Search course' : 'ابحث في المادة'}
              >
                <Search className="w-3.5 h-3.5 text-[#9BA7B6]" />
                <span className="hidden sm:inline">{isEn ? 'Search' : 'ابحث'}</span>
              </motion.button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden p-2 rounded-lg border border-[#222E3E] text-[#9BA7B6] hover:text-[#E6EDF3] cursor-pointer"
                aria-label={
                  mobileMenuOpen
                    ? isEn ? 'Close menu' : 'إغلاق القائمة'
                    : isEn ? 'Open menu' : 'فتح القائمة'
                }
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <ScrollProgressBar />

          {/* Mobile Dropdown Nav */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden border-t border-[#222E3E] bg-[#111821]"
                aria-label={isEn ? 'Mobile navigation' : 'قائمة الجوال'}
              >
                <div className="px-4 py-3 flex flex-col gap-1">
                  {navItems.map((item) => {
                    const isActive =
                      route.view === item.view || (item.view === 'home' && route.view === 'lecture');
                    return (
                      <button
                        key={item.view}
                        type="button"
                        onClick={() => navigate(item.view)}
                        className={`py-2.5 px-3 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                          isEn ? 'text-left' : 'text-right'
                        } ${
                          isActive ? 'bg-[#161F2C] text-[#F0A500]' : 'text-[#9BA7B6] hover:text-[#E6EDF3]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <PageTransition routeKey={routeKey}>
              {route.view === 'home' && (
                <HomeView
                  completedIds={completedIds}
                  masteredQuestionCount={masteredValidCount}
                  totalOfficialQuestions={OFFICIAL_QUESTION_BANK.length}
                  onSelectLecture={(id, sec) => navigate('lecture', id, sec)}
                  onNavigate={(v) => navigate(v)}
                />
              )}

              {route.view === 'lecture' && (
                <LectureReader
                  lecture={activeLecture}
                  prevLecture={prevLecture}
                  nextLecture={nextLecture}
                  completed={completedIds.includes(activeLecture.id)}
                  targetSectionId={route.sectionId}
                  onToggleComplete={toggleComplete}
                  onSelectLecture={(id) => navigate('lecture', id)}
                  onBackHome={() => navigate('home')}
                />
              )}

              {route.view === 'labs' && <LabsHubView />}

              {route.view === 'quiz' && (
                <QuizView
                  masteredIds={masteredQuestionIds}
                  onToggleMastered={toggleMasteredQuestion}
                />
              )}

              {route.view === 'glossary' && (
                <GlossaryView onSelectLecture={(id) => navigate('lecture', id)} />
              )}
            </PageTransition>
          </AnimatePresence>
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-[#222E3E] bg-[#0B0F14] mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9BA7B6]">
            <div className={isEn ? 'text-center sm:text-left space-y-0.5' : 'text-center sm:text-right space-y-0.5'}>
              <p className="text-[#E6EDF3] font-medium">
                <span className="font-mono text-[#F0A500]" dir="ltr">AI FINAL</span>
                {' · '}
                {isEn ? 'By ' : 'إعداد: '}
                <span className="font-mono text-[#E6EDF3]" dir="ltr">ZEYAD ELTMSAH</span>
              </p>
            </div>
            <div className="flex items-center gap-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigate(item.view)}
                  className="hover:text-[#E6EDF3] cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </footer>

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigateLecture={(id, sec) => navigate('lecture', id, sec)}
          onNavigateGlossary={() => navigate('glossary')}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
