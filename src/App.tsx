import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import {
  BarChart2,
  BookOpen,
  Compass,
  Crown,
  Flame,
  Home,
  Layers,
  PenSquare,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';
import { CourseCategory, MainTab, SubView } from './types';
import { getLevelInfo, useLearningProgress } from './hooks/useLearningProgress';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HomeScreen } from './components/HomeScreen';
import { CoursesScreen } from './components/CoursesScreen';
import { FlashcardScreen } from './components/FlashcardScreen';
import { WritingScreen } from './components/WritingScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { JlptQuizScreen } from './components/JlptQuizScreen';
import { CultureScreen } from './components/CultureScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { OfflineIndicator } from './components/PWAInstallButton';

export default function App() {
  const {
    progress,
    toast,
    completeOnboarding,
    reopenOnboarding,
    awardXp,
    completeLesson,
    toggleMasteredWord,
    recordPracticedChar,
    recordJlptQuiz,
    setTargetJlpt,
    updateSettings,
    resetProgress,
    isLessonUnlocked,
    stats,
  } = useLearningProgress();

  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [courseCategory, setCourseCategory] = useState<CourseCategory>('hiragana');
  const [subView, setSubView] = useState<SubView>(null);

  // Native Android hardware/gesture Back Button handling inside Capacitor APK
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let listenerHandle: { remove: () => Promise<void> } | null = null;
    CapApp.addListener('backButton', () => {
      if (subView) {
        setSubView(null);
        return;
      }
      if (activeTab !== 'beranda') {
        setActiveTab('beranda');
        return;
      }
      CapApp.exitApp();
    }).then((handle) => {
      listenerHandle = handle;
    });

    return () => {
      listenerHandle?.remove();
    };
  }, [subView, activeTab]);

  if (!progress.hasCompletedOnboarding) {
    return (
      <>
        <WelcomeScreen onStart={completeOnboarding} />
        <OfflineIndicator />
      </>
    );
  }

  const { level, rankTitle } = getLevelInfo(progress.xp);

  const handleNavigateTab = (tab: MainTab, category?: CourseCategory) => {
    setSubView(null);
    setActiveTab(tab);
    if (category) {
      setCourseCategory(category);
    }
  };

  const handleOpenSubView = (view: SubView) => {
    setSubView(view);
  };

  const renderMainContent = () => {
    if (subView?.type === 'kosakata') {
      return (
        <FlashcardScreen
          progress={progress}
          onToggleMastered={toggleMasteredWord}
          onBack={() => setSubView(null)}
        />
      );
    }

    if (subView?.type === 'jlpt') {
      return (
        <JlptQuizScreen
          progress={progress}
          onFinishQuiz={recordJlptQuiz}
          onBack={() => setSubView(null)}
        />
      );
    }

    if (subView?.type === 'budaya') {
      return (
        <CultureScreen
          progress={progress}
          onAwardXp={awardXp}
          onBack={() => setSubView(null)}
        />
      );
    }

    switch (activeTab) {
      case 'beranda':
        return (
          <HomeScreen
            progress={progress}
            onNavigateTab={handleNavigateTab}
            onOpenSubView={handleOpenSubView}
          />
        );
      case 'kursus':
        return (
          <CoursesScreen
            activeCategory={courseCategory}
            onChangeCategory={setCourseCategory}
            progress={progress}
            isLessonUnlocked={isLessonUnlocked}
            onCompleteLesson={completeLesson}
            onBack={() => handleNavigateTab('beranda')}
            onOpenCulture={() => handleOpenSubView({ type: 'budaya' })}
          />
        );
      case 'latihan':
        return (
          <WritingScreen
            progress={progress}
            onRecordPracticed={recordPracticedChar}
            onOpenJlptQuiz={() => handleOpenSubView({ type: 'jlpt' })}
            onBack={() => handleNavigateTab('beranda')}
          />
        );
      case 'progres':
        return (
          <ProgressScreen
            progress={progress}
            stats={stats}
            onChangeTargetJlpt={setTargetJlpt}
            onOpenJlptPractice={() => handleOpenSubView({ type: 'jlpt' })}
            onBack={() => handleNavigateTab('beranda')}
          />
        );
      case 'profil':
        return (
          <ProfileScreen
            progress={progress}
            badges={stats.badges}
            onUpdateSettings={updateSettings}
            onReopenOnboarding={reopenOnboarding}
            onResetProgress={resetProgress}
          />
        );
    }
  };

  const bottomTabs: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'kursus', label: 'Kursus', icon: BookOpen },
    { id: 'latihan', label: 'Latihan', icon: PenSquare },
    { id: 'progres', label: 'Progres', icon: BarChart2 },
    { id: 'profil', label: 'Profil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1E2432] flex">
      {/* Desktop Left Navigation Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200/80 sticky top-0 h-screen p-5 justify-between">
        <div className="space-y-6">
          {/* Brand with APK Logo */}
          <button
            type="button"
            onClick={() => handleNavigateTab('beranda')}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <img
              src="/app-logo.png"
              alt="Logo Nihongo Master"
              className="w-10 h-10 rounded-xl shadow-sm shrink-0"
            />
            <div>
              <span className="block text-base font-extrabold tracking-tight leading-none">
                Nihongo <span className="text-[#DC2626]">Master</span>
              </span>
              <span className="font-jp text-[11px] font-semibold text-slate-400">
                日本語マスター
              </span>
            </div>
          </button>

          {/* Primary Navigation */}
          <nav className="space-y-1" aria-label="Navigasi Utama">
            {bottomTabs.map((item) => {
              const Icon = item.icon;
              const isActive = !subView && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-rose-50 text-[#DC2626]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#1E2432]'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-100 space-y-1">
              <button
                type="button"
                onClick={() => handleOpenSubView({ type: 'kosakata' })}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  subView?.type === 'kosakata'
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#1E2432]'
                }`}
              >
                <Layers className="w-5 h-5 shrink-0" />
                <span>Kosakata Harian</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenSubView({ type: 'jlpt' })}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  subView?.type === 'jlpt'
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#1E2432]'
                }`}
              >
                <Trophy className="w-5 h-5 shrink-0" />
                <span>Latihan JLPT</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenSubView({ type: 'budaya' })}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  subView?.type === 'budaya'
                    ? 'bg-rose-50 text-[#DC2626]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#1E2432]'
                }`}
              >
                <Compass className="w-5 h-5 shrink-0" />
                <span>Budaya Jepang</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Sidebar Gamification Summary */}
        <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50/70 border border-rose-100 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1 text-orange-600 tabular-nums">
              <Flame className="w-4 h-4 fill-orange-500" />
              {progress.streakDays} Hari
            </span>
            <span className="inline-flex items-center gap-1 text-amber-700 tabular-nums">
              <Crown className="w-4 h-4 fill-amber-400 text-amber-500" />
              Lv. {level}
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-600">
            {rankTitle} · {progress.xp} XP · Target {progress.targetJlpt}
          </p>
        </div>
      </aside>

      {/* Main Responsive Content Container */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-8 pt-safe">
        <div className="max-w-md md:max-w-2xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 lg:pt-6">
          {renderMainContent()}
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar matching Screen 2 */}
      <nav
        aria-label="Navigasi Bawah"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(15,23,42,0.05)] pb-safe"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 h-16 items-center">
          {bottomTabs.map((item) => {
            const Icon = item.icon;
            const isActive = !subView && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 h-full transition-colors cursor-pointer ${
                  isActive ? 'text-[#DC2626]' : 'text-[#64748B] hover:text-[#1E2432]'
                }`}
              >
                <Icon className="w-[22px] h-[22px]" />
                <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Gamification Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#1E2432] text-white px-4 py-2.5 rounded-full shadow-xl flex items-center gap-2 text-xs font-bold whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toast.message}</span>
          {toast.xp && (
            <span className="text-amber-300 font-extrabold tabular-nums">+{toast.xp} XP</span>
          )}
        </div>
      )}

      {/* Offline Awareness Banner */}
      <OfflineIndicator />
    </div>
  );
}
