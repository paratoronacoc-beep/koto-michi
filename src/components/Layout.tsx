import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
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
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PwaUpdatePrompt } from './PwaUpdatePrompt';

interface NavSection {
  title: string;
  items: {
    to: string;
    label: string;
    icon: React.FC<{ size?: number }>;
    badge?: number;
    end?: boolean;
  }[];
}

export const Layout: React.FC = () => {
  const { dueCards, isOnline } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navSections: NavSection[] = [
    {
      title: 'Utama',
      items: [
        { to: '/', label: 'Beranda', icon: Home, end: true },
        { to: '/jalur', label: 'Jalur Belajar', icon: Compass },
        { to: '/ulasan', label: 'Pusat Ulasan', icon: RotateCcw, badge: dueCards.length },
      ],
    },
    {
      title: 'Aksara & Menulis',
      items: [
        { to: '/hiragana', label: 'Hiragana (あ)', icon: BookOpen },
        { to: '/katakana', label: 'Katakana (ア)', icon: Languages },
        { to: '/menulis', label: 'Kana Writing Lab', icon: PenTool },
      ],
    },
    {
      title: 'Bahasa & Budaya',
      items: [
        { to: '/kosakata', label: 'Kosakata Dasar', icon: Layers },
        { to: '/percakapan', label: 'Percakapan & Tata Bahasa', icon: MessageSquare },
        { to: '/budaya', label: 'Budaya & Kerja Jepang', icon: Globe2 },
      ],
    },
    {
      title: 'Sistem',
      items: [
        { to: '/progres', label: 'Progres & Analitik', icon: BarChart3 },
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
            <span className="brand-sub">ことみち · Bahasa Jepang</span>
          </div>
        </div>
        {renderNavContent()}
        <div className="sidebar-footer">
          <span>Local-First PWA</span>
          <span className="mono">{isOnline ? 'Siap Offline' : 'Offline'}</span>
        </div>
      </aside>

      {/* Main Column */}
      <div className="main-wrapper">
        <PwaUpdatePrompt />

        {/* Mobile Sticky Header */}
        <header className="mobile-topbar">
          <NavLink to="/" className="row-wrap" style={{ textDecoration: 'none' }}>
            <div className="brand-seal" style={{ width: 30, height: 30, fontSize: '0.95rem' }} aria-hidden="true">
              道
            </div>
            <div className="brand-text">
              <span className="brand-name" style={{ fontSize: '0.95rem' }}>
                KotoMichi
              </span>
              <span className="brand-sub" style={{ fontSize: '0.68rem' }}>
                ことみち
              </span>
            </div>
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
        </header>

        <main id="main-content" className="main-content">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Navigasi cepat mobile">
        <div className="mobile-bottom-nav-inner">
          <NavLink to="/" end className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <Home size={20} aria-hidden="true" />
            <span>Beranda</span>
          </NavLink>
          <NavLink to="/hiragana" className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <BookOpen size={20} aria-hidden="true" />
            <span>Kana</span>
          </NavLink>
          <NavLink to="/menulis" className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <PenTool size={20} aria-hidden="true" />
            <span>Tulis</span>
          </NavLink>
          <NavLink to="/ulasan" className={({ isActive }) => `mobile-tab${isActive ? ' active' : ''}`}>
            <RotateCcw size={20} aria-hidden="true" />
            {dueCards.length > 0 && <span className="mobile-tab-dot" aria-hidden="true" />}
            <span>Ulasan</span>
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
