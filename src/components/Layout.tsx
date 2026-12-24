import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Award,
  BarChart3,
  BookOpen,
  BookOpenText,
  ClipboardCheck,
  Compass,
  Globe2,
  Home,
  Languages,
  Layers,
  Menu,
  MessageSquare,
  PenTool,
  RotateCcw,
  Settings,
  Sparkles,
  SquareKanban,
  Timer,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PwaUpdatePrompt } from './PwaUpdatePrompt';
import { StreakMiniFlame } from './StreakFlameEmblem';

interface NavSection {
  title: string;
  items: {
    to: string;
    label: string;
    icon: React.FC<{ size?: number }>;
    badge?: number | string;
    end?: boolean;
  }[];
}

export const Layout: React.FC = () => {
  const { state, dueCards, streakSummary, isOnline } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const hasActiveTimer = Boolean(state.activeTimerSnapshot);
  const hasActiveExam = Boolean(state.activeMockExam);

  const navSections: NavSection[] = [
    {
      title: 'Utama',
      items: [
        { to: '/', label: 'Beranda', icon: Home, end: true },
        { to: '/jalur', label: 'Jalur Belajar', icon: Compass },
        {
          to: '/fokus',
          label: 'Koto Focus (Timer)',
          icon: Timer,
          badge: hasActiveTimer ? 'ON' : undefined,
        },
        { to: '/ulasan', label: 'Pusat Ulasan', icon: RotateCcw, badge: dueCards.length },
        { to: '/liga', label: 'Study League', icon: Trophy },
      ],
    },
    {
      title: 'Membaca & JLPT',
      items: [
        { to: '/membaca', label: 'Reading Lab (L0–N4)', icon: BookOpenText },
        { to: '/latihan', label: 'Practice Center', icon: Sparkles },
        { to: '/jlpt', label: 'Persiapan JLPT N5/N4', icon: Award },
        {
          to: '/ujian',
          label: 'JLPT Mock Exam',
          icon: ClipboardCheck,
          badge: hasActiveExam ? 'AKTIF' : undefined,
        },
      ],
    },
    {
      title: 'Aksara & Kanji',
      items: [
        { to: '/hiragana', label: 'Hiragana (あ)', icon: BookOpen },
        { to: '/katakana', label: 'Katakana (ア)', icon: Languages },
        { to: '/kanji', label: 'Kanji Studio (100)', icon: SquareKanban },
        { to: '/menulis', label: 'Kana Writing Lab', icon: PenTool },
      ],
    },
    {
      title: 'Bahasa & Budaya',
      items: [
        { to: '/kosakata', label: 'Kosakata (260)', icon: Layers },
        { to: '/percakapan', label: 'Percakapan & Tata Bahasa', icon: MessageSquare },
        { to: '/budaya', label: 'Culture Academy', icon: Globe2 },
      ],
    },
    {
      title: 'Sistem',
      items: [
        { to: '/progres', label: 'Progres & Statistik', icon: BarChart3 },
        { to: '/pengaturan', label: 'Pengaturan & Data', icon: Settings },
      ],
    },
  ];

  const renderNavContent = (onSelect?: () => void) => (
    <nav className="sidebar-nav" aria-label="Navigasi utama KotoMichi">
      {navSections.map((section) => (
        <div key={section.title}>
          <div className="nav-section-title">{section.title}</div>
          <ul className="nav-list">
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    onClick={onSelect}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                    {typeof item.badge === 'number' && item.badge > 0 && (
                      <span className="nav-badge" aria-label={`${item.badge} ulasan jatuh tempo`}>
                        {item.badge > 99 ? '99+' : item.badge}
                      </span>
                    )}
                    {typeof item.badge === 'string' && (
                      <span
                        className="nav-badge"
                        style={{ background: item.badge === 'AKTIF' ? 'var(--accent-vermilion)' : 'var(--accent-matcha)' }}
                        aria-label={item.badge === 'AKTIF' ? 'Simulasi ujian sedang berjalan' : 'Sesi timer aktif'}
                      >
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      {/* Desktop Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-seal" aria-hidden="true">
            道
          </div>
          <div className="brand-text">
            <span className="brand-name">KotoMichi</span>
            <span className="brand-sub">ことみち · V2.2 JLPT</span>
          </div>
        </div>
        {renderNavContent()}
        <div className="sidebar-footer">
          <NavLink
            to="/fokus"
            className={`streak-nav-pill${streakSummary.currentStreak > 0 || streakSummary.todayQualified ? ' is-lit' : ''}`}
            title="Lihat target fokus & nyalakan streak"
          >
            <StreakMiniFlame
              active={streakSummary.currentStreak > 0 || streakSummary.todayFocusedSeconds > 0}
              size={16}
            />
            <span className="mono">{streakSummary.currentStreak} hari</span>
          </NavLink>
          <span className="mono">{isOnline ? 'Siap Offline' : 'Offline'}</span>
        </div>
      </aside>

      {/* Main Column */}
      <div className="main-wrapper">
        <PwaUpdatePrompt />

        {/* Mobile Sticky Header (Portrait + Compact Landscape Quick Nav) */}
        <header className="mobile-topbar">
          <NavLink to="/" className="row-wrap" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <div className="brand-seal" style={{ width: 28, height: 28, fontSize: '0.9rem' }} aria-hidden="true">
              道
            </div>
            <div className="brand-text">
              <span className="brand-name" style={{ fontSize: '0.92rem' }}>
                KotoMichi
              </span>
              <span className="brand-sub" style={{ fontSize: '0.68rem' }}>
                ことみち · V2.2
              </span>
            </div>
          </NavLink>

          {/* Compact Horizontal Quick Nav — Shown automatically in Smartphone Landscape */}
          <nav className="landscape-quick-nav" aria-label="Navigasi cepat mode landscape">
            <NavLink to="/" end className={({ isActive }) => `landscape-quick-link${isActive ? ' active' : ''}`}>
              Beranda
            </NavLink>
            <NavLink to="/membaca" className={({ isActive }) => `landscape-quick-link${isActive ? ' active' : ''}`}>
              Membaca
            </NavLink>
            <NavLink to="/latihan" className={({ isActive }) => `landscape-quick-link${isActive ? ' active' : ''}`}>
              Latihan
            </NavLink>
            <NavLink to="/jlpt" className={({ isActive }) => `landscape-quick-link${isActive ? ' active' : ''}`}>
              JLPT
            </NavLink>
            <NavLink to="/ujian" className={({ isActive }) => `landscape-quick-link${isActive ? ' active' : ''}`}>
              Ujian
            </NavLink>
            <NavLink to="/menulis" className={({ isActive }) => `landscape-quick-link${isActive ? ' active' : ''}`}>
              Tulis
            </NavLink>
          </nav>

          <div className="row" style={{ gap: 6, flexShrink: 0 }}>
            <NavLink
              to="/fokus"
              className={`streak-nav-pill${streakSummary.currentStreak > 0 || streakSummary.todayQualified ? ' is-lit' : ''}`}
              aria-label={`Streak saat ini ${streakSummary.currentStreak} hari`}
            >
              <StreakMiniFlame
                active={streakSummary.currentStreak > 0 || streakSummary.todayFocusedSeconds > 0}
                size={15}
              />
              <span className="mono">{streakSummary.currentStreak}h</span>
            </NavLink>

            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu lengkap"
              aria-expanded={drawerOpen}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </header>

        <main id="main-content" className="main-content">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (Portrait only — hidden in short landscape to maximize study height) */}
      <nav className="mobile-bottom-nav" aria-label="Navigasi cepat mobile">
        <div className="mobile-bottom-nav-inner">
          <NavLink to="/" end className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <Home size={20} aria-hidden="true" />
            <span>Beranda</span>
          </NavLink>
          <NavLink to="/membaca" className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <BookOpenText size={20} aria-hidden="true" />
            <span>Membaca</span>
          </NavLink>
          <NavLink to="/latihan" className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <Sparkles size={20} aria-hidden="true" />
            <span>Latihan</span>
          </NavLink>
          <NavLink to="/ujian" className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <ClipboardCheck size={20} aria-hidden="true" />
            {hasActiveExam && <span className="mobile-tab-dot" aria-hidden="true" />}
            <span>JLPT</span>
          </NavLink>
          <button
            type="button"
            className={`mobile-tab${drawerOpen ? ' active' : ''}`}
            onClick={() => setDrawerOpen(true)}
            aria-label="Menu modul lainnya"
          >
            <Menu size={20} aria-hidden="true" />
            <span>Lainnya</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
          <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu navigasi KotoMichi">
            <div className="sidebar-brand row-between">
              <div className="row-wrap">
                <div className="brand-seal" style={{ width: 30, height: 30, fontSize: '0.95rem' }} aria-hidden="true">
                  道
                </div>
                <span className="brand-name">Semua Modul</span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            {renderNavContent(() => setDrawerOpen(false))}
          </div>
        </>
      )}
    </div>
  );
};
