import React, { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';

const LearningPathPage = lazy(() =>
  import('./pages/LearningPathPage').then((m) => ({ default: m.LearningPathPage })),
);
const HiraganaPage = lazy(() =>
  import('./pages/HiraganaPage').then((m) => ({ default: m.HiraganaPage })),
);
const KatakanaPage = lazy(() =>
  import('./pages/KatakanaPage').then((m) => ({ default: m.KatakanaPage })),
);
const WritingLabPage = lazy(() =>
  import('./pages/WritingLabPage').then((m) => ({ default: m.WritingLabPage })),
);
const VocabularyPage = lazy(() =>
  import('./pages/VocabularyPage').then((m) => ({ default: m.VocabularyPage })),
);
const ConversationPage = lazy(() =>
  import('./pages/ConversationPage').then((m) => ({ default: m.ConversationPage })),
);
const CulturePage = lazy(() =>
  import('./pages/CulturePage').then((m) => ({ default: m.CulturePage })),
);
const ReviewCenterPage = lazy(() =>
  import('./pages/ReviewCenterPage').then((m) => ({ default: m.ReviewCenterPage })),
);
const FocusTimerPage = lazy(() =>
  import('./pages/FocusTimerPage').then((m) => ({ default: m.FocusTimerPage })),
);
const StudyLeaguePage = lazy(() =>
  import('./pages/StudyLeaguePage').then((m) => ({ default: m.StudyLeaguePage })),
);
const ProgressPage = lazy(() =>
  import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const KanjiPage = lazy(() =>
  import('./pages/KanjiPage').then((m) => ({ default: m.KanjiPage })),
);
const ReadingLabPage = lazy(() =>
  import('./pages/ReadingLabPage').then((m) => ({ default: m.ReadingLabPage })),
);
const PracticeCenterPage = lazy(() =>
  import('./pages/PracticeCenterPage').then((m) => ({ default: m.PracticeCenterPage })),
);
const JlptPrepPage = lazy(() =>
  import('./pages/JlptPrepPage').then((m) => ({ default: m.JlptPrepPage })),
);
const MockExamPage = lazy(() =>
  import('./pages/MockExamPage').then((m) => ({ default: m.MockExamPage })),
);

const PageLoader: React.FC = () => (
  <div className="surface" style={{ textAlign: 'center', padding: 36, color: 'var(--ink-secondary)' }}>
    Memuat modul pembelajaran...
  </div>
);

class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="surface stack-md" style={{ maxWidth: 520, margin: '48px auto', textAlign: 'center' }}>
          <h2>Halaman gagal dimuat</h2>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Terjadi kendala saat memuat modul (misalnya pembaruan cache PWA atau koneksi terputus).
          </p>
          <div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <RouteErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<DashboardPage />} />
                <Route path="jalur" element={<LearningPathPage />} />
                <Route path="fokus" element={<FocusTimerPage />} />
                <Route path="liga" element={<StudyLeaguePage />} />
                <Route path="hiragana" element={<HiraganaPage />} />
                <Route path="katakana" element={<KatakanaPage />} />
                <Route path="kanji" element={<KanjiPage />} />
                <Route path="menulis" element={<WritingLabPage />} />
                <Route path="membaca" element={<ReadingLabPage />} />
                <Route path="latihan" element={<PracticeCenterPage />} />
                <Route path="jlpt" element={<JlptPrepPage />} />
                <Route path="ujian" element={<MockExamPage />} />
                <Route path="kosakata" element={<VocabularyPage />} />
                <Route path="percakapan" element={<ConversationPage />} />
                <Route path="budaya" element={<CulturePage />} />
                <Route path="ulasan" element={<ReviewCenterPage />} />
                <Route path="progres" element={<ProgressPage />} />
                <Route path="pengaturan" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </HashRouter>
    </AppProvider>
  );
};

export default App;
