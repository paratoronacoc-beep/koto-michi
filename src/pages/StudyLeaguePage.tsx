import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Info,
  Shield,
  Timer,
  Trash2,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildLeagueRanking,
  computeFairLeagueMetrics,
  createLeagueShareCard,
  DAILY_LEADERBOARD_CAP_MINUTES,
  parseFriendLeagueCard,
  type LeaguePeriod,
} from '../services/league';
import { formatDurationId } from '../services/dateUtils';

const SEAL_OPTIONS = ['道', '学', '和', '心', '光', '志', '風', '空'];

type LeagueTab = 'personal' | 'daily' | 'weekly' | 'monthly' | 'friends';

export const StudyLeaguePage: React.FC = () => {
  const {
    state,
    streakSummary,
    updateLeagueProfile,
    addLeagueFriend,
    removeLeagueFriend,
    deleteLeagueProfile,
    setLastVisited,
  } = useApp();

  const [activeTab, setActiveTab] = useState<LeagueTab>('personal');
  const [nameInput, setNameInput] = useState(state.leagueProfile.displayName);
  const [sealInput, setSealInput] = useState(state.leagueProfile.avatarSeal);
  const [friendCode, setFriendCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'matcha' | 'vermilion'; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setLastVisited('/liga', 'Koto Study League');
  }, [setLastVisited]);

  const metrics = useMemo(
    () => computeFairLeagueMetrics(state.studySessions, state.settings.timeZone),
    [state.studySessions, state.settings.timeZone],
  );

  const lessonsCompletedCount =
    state.completedLessons.length +
    state.completedVocabUnits.length +
    Object.keys(state.completedCultureQuizzes).length;

  const currentPeriod: LeaguePeriod =
    activeTab === 'daily' ? 'daily' : activeTab === 'monthly' ? 'monthly' : 'weekly';

  const rankings = useMemo(
    () => buildLeagueRanking(state.leagueProfile, metrics, lessonsCompletedCount, currentPeriod),
    [state.leagueProfile, metrics, lessonsCompletedCount, currentPeriod],
  );

  const shareCardText = useMemo(
    () => createLeagueShareCard(state.leagueProfile, metrics, lessonsCompletedCount),
    [state.leagueProfile, metrics, lessonsCompletedCount],
  );

  const handleJoinLeague = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setFeedback({ kind: 'vermilion', text: 'Masukkan nama tampilan singkat (bukan alamat email).' });
      return;
    }
    if (cleaned.includes('@')) {
      setFeedback({
        kind: 'vermilion',
        text: 'Demi privasi, jangan gunakan alamat email sebagai nama tampilan.',
      });
      return;
    }
    updateLeagueProfile({
      optedIn: true,
      displayName: cleaned.slice(0, 32),
      avatarSeal: sealInput,
      joinedAt: state.leagueProfile.joinedAt ?? new Date().toISOString(),
    });
    setFeedback({
      kind: 'matcha',
      text: `Profil kompetisi "${cleaned}" aktif! Peringkat Anda kini dihitung dari sesi fokus yang terverifikasi.`,
    });
  };

  const handleCopyShareCard = async () => {
    try {
      await navigator.clipboard.writeText(shareCardText);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setFeedback({ kind: 'vermilion', text: 'Clipboard diblokir browser — salin teks langsung dari kotak kode.' });
    }
  };

  const handleImportFriend = () => {
    const res = parseFriendLeagueCard(friendCode.trim());
    if (!res.ok || !res.entry) {
      setFeedback({ kind: 'vermilion', text: res.error ?? 'Kode teman tidak valid.' });
      return;
    }
    addLeagueFriend(res.entry);
    setFriendCode('');
    setFeedback({
      kind: 'matcha',
      text: `Kartu belajar "${res.entry.displayName}" berhasil ditambahkan ke Peringkat Teman.`,
    });
  };

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">学習リーグ</span> · Kompetisi Sehat, Transparan &amp; Tanpa Data Fiktif
          </div>
          <h1>Koto Study League</h1>
          <p className="page-lead">
            Pantau peringkat belajar pribadi dan berkompetisi secara sehat bersama teman berdasarkan menit fokus nyata dari Koto Focus Timer — bersifat <em>opt-in</em> dengan perlindungan privasi penuh.
          </p>
        </div>

        <Link to="/fokus" className="btn btn-primary btn-sm">
          <Timer size={15} aria-hidden="true" />
          <span>Tambah Menit Fokus</span>
        </Link>
      </header>

      {/* Transparent Infrastructure Notice (Zero Fake Users Policy) */}
      <div className="callout amber">
        <Info size={19} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
        <div className="stack-sm" style={{ fontSize: '0.86rem' }}>
          <strong>Status Infrastruktur Liga: Mode Local-First &amp; Peer-Share (Tanpa Bot / Data Palsu)</strong>
          <span>
            Karena backend cloud (Firebase Auth &amp; Firestore) belum terhubung di lingkungan ini, Koto tidak menampilkan pengguna fiktif untuk mengisi papan peringkat. Anda tetap dapat menggunakan <strong>Peringkat Pribadi</strong> (Harian/Mingguan/Bulanan dengan batas wajar {DAILY_LEADERBOARD_CAP_MINUTES} menit/hari) serta <strong>Peringkat Teman</strong> melalui tukar kartu belajar JSON yang menjaga privasi. Aturan keamanan <code>firestore.rules</code> sudah siap untuk integrasi cloud opt-in di tahap selanjutnya.
          </span>
        </div>
      </div>

      {feedback && (
        <div className={`callout ${feedback.kind}`} role="status">
          <CheckCircle2
            size={18}
            color={feedback.kind === 'matcha' ? 'var(--accent-matcha)' : 'var(--accent-vermilion)'}
            aria-hidden="true"
          />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Opt-In Gate or Active League View */}
      {!state.leagueProfile.optedIn ? (
        <section className="surface stack-md" style={{ maxWidth: 660 }}>
          <div className="row-wrap">
            <Trophy size={22} color="var(--accent-indigo)" aria-hidden="true" />
            <h2>Bergabung ke Koto Study League (Opt-In)</h2>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
            Keikutsertaan sepenuhnya sukarela. Kami hanya meminta <strong>nama panggilan (display name)</strong> dan stempel identitas — tidak pernah meminta email, nama lengkap, atau ID akun.
          </p>

          <form onSubmit={handleJoinLeague} className="stack-md">
            <label className="field">
              <span className="field-label">Nama Tampilan (Display Name)</span>
              <input
                type="text"
                className="input"
                maxLength={32}
                placeholder="Contoh: Pembelajar Koto / Haru"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                required
              />
            </label>

            <div className="field">
              <span className="field-label">Pilih Stempel Identitas (Hanko Avatar)</span>
              <div className="row-wrap">
                {SEAL_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`btn btn-icon jp-kyokasho ${sealInput === s ? 'btn-vermilion' : 'btn-secondary'}`}
                    style={{ fontSize: '1.15rem' }}
                    onClick={() => setSealInput(s)}
                    aria-label={`Pilih stempel ${s}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="surface-subtle stack-sm" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              <strong>Aturan Kompetisi Sehat &amp; Privasi:</strong>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li>Hanya sesi fokus yang selesai dari Koto Focus Timer yang dihitung (waktu di tab latar belakang tidak dihitung).</li>
                <li>Maksimal <strong>{DAILY_LEADERBOARD_CAP_MINUTES} menit fokus per hari</strong> yang masuk skor peringkat; total waktu aktual Anda tetap ditampilkan terpisah.</li>
                <li>Anda dapat keluar (<em>opt-out</em>) atau menghapus profil kompetisi kapan saja.</li>
              </ul>
            </div>

            <div>
              <button id="btn-league-optin" type="submit" className="btn btn-primary">
                Aktifkan Profil Koto Study League
              </button>
            </div>
          </form>
        </section>
      ) : (
        <>
          {/* Period & View Tabs */}
          <div className="tabs" role="tablist" aria-label="Kategori Koto Study League">
            {([
              { id: 'personal' as LeagueTab, label: 'Peringkat Pribadi' },
              { id: 'daily' as LeagueTab, label: 'Harian (Daily)' },
              { id: 'weekly' as LeagueTab, label: 'Mingguan (Weekly)' },
              { id: 'monthly' as LeagueTab, label: 'Bulanan (Monthly)' },
              { id: 'friends' as LeagueTab, label: `Teman (${state.leagueProfile.friends.length})` },
            ]).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={`tab-btn${activeTab === t.id ? ' active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.id === 'friends' && <Users size={15} aria-hidden="true" />}
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {/* Fair Competition Metrics Strip (Actual vs Leaderboard Counted) */}
          <section className="metric-strip" aria-label="Ringkasan skor kompetisi sehat">
            <div className="metric-cell">
              <span className="metric-label">Hari Ini (Masuk Peringkat)</span>
              <span className="metric-value">
                {metrics.cappedDailyMinutes} / {DAILY_LEADERBOARD_CAP_MINUTES}m
              </span>
              <span className="metric-note">
                Waktu aktual: {metrics.actualDailyMinutes} menit
              </span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Minggu Ini (Terhitung)</span>
              <span className="metric-value" style={{ color: 'var(--accent-indigo)' }}>
                {formatDurationId(metrics.cappedWeeklyMinutes * 60)}
              </span>
              <span className="metric-note">
                Aktual: {formatDurationId(metrics.actualWeeklyMinutes * 60)}
              </span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Bulan Ini (Terhitung)</span>
              <span className="metric-value" style={{ color: 'var(--accent-matcha)' }}>
                {formatDurationId(metrics.cappedMonthlyMinutes * 60)}
              </span>
              <span className="metric-note">
                Aktual: {formatDurationId(metrics.actualMonthlyMinutes * 60)}
              </span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Sesi &amp; Pelajaran</span>
              <span className="metric-value">{metrics.completedSessions}</span>
              <span className="metric-note">
                {lessonsCompletedCount} materi selesai · Streak {streakSummary.currentStreak}h
              </span>
            </div>
          </section>

          <div className="editorial-split">
            {/* Main Leaderboard / Friends Area */}
            <section className="surface stack-md">
              {activeTab === 'friends' ? (
                <>
                  <div>
                    <h2>Peringkat Teman (Tukar Kartu Belajar Lokal)</h2>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      Bagikan kartu ringkasan Anda ke teman belajar, atau tempel kartu teman Anda untuk membandingkan konsistensi mingguan secara nyata tanpa server pihak ketiga.
                    </p>
                  </div>

                  <div className="surface-subtle stack-sm">
                    <div className="row-between">
                      <strong style={{ fontSize: '0.85rem' }}>Kartu Belajar Anda (Tanpa Email / ID)</strong>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyShareCard}>
                        <Copy size={14} aria-hidden="true" />
                        <span>{copiedCode ? 'Tersalin!' : 'Salin Kartu Saya'}</span>
                      </button>
                    </div>
                    <textarea
                      readOnly
                      rows={3}
                      className="input mono"
                      style={{ fontSize: '0.74rem', width: '100%', resize: 'none' }}
                      value={shareCardText}
                      aria-label="Kode JSON kartu belajar Anda"
                    />
                  </div>

                  <div className="stack-sm">
                    <label className="field">
                      <span className="field-label">Impor Kartu Belajar Teman</span>
                      <textarea
                        rows={3}
                        className="input mono"
                        style={{ fontSize: '0.78rem', width: '100%' }}
                        placeholder='Tempel JSON kartu dari Koto Study League teman Anda di sini...'
                        value={friendCode}
                        onChange={(e) => setFriendCode(e.target.value)}
                      />
                    </label>
                    <div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={!friendCode.trim()}
                        onClick={handleImportFriend}
                      >
                        <UserPlus size={15} aria-hidden="true" />
                        <span>Tambahkan ke Peringkat Teman</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap' }}>
                    <div>
                      <h2>
                        {activeTab === 'personal' && 'Peringkat Pribadi & Pencapaian'}
                        {activeTab === 'daily' && `Papan Peringkat Harian (${metrics.todayKey})`}
                        {activeTab === 'weekly' && 'Papan Peringkat Mingguan (Senin–Minggu)'}
                        {activeTab === 'monthly' && `Papan Peringkat Bulanan (${metrics.todayKey.slice(0, 7)})`}
                      </h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                        Diurutkan berdasarkan menit fokus terhitung (batas wajar {DAILY_LEADERBOARD_CAP_MINUTES}m/hari), diikuti jumlah pelajaran selesai.
                      </p>
                    </div>
                    <span className="tag tag-indigo">
                      {rankings.length} peserta nyata
                    </span>
                  </div>

                  <div className="stack-sm">
                    {rankings.map((p) => (
                      <div
                        key={p.id}
                        className="surface-subtle row-between"
                        style={{
                          background: p.isCurrentUser ? 'var(--accent-indigo-soft)' : 'var(--bg-subtle)',
                          borderColor: p.isCurrentUser ? 'var(--accent-indigo-border)' : 'var(--border-hairline)',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div className="row-wrap" style={{ gap: 12 }}>
                          <span
                            className="mono"
                            style={{
                              fontWeight: 800,
                              fontSize: '1.05rem',
                              minWidth: 26,
                              color: p.rank === 1 ? 'var(--accent-vermilion)' : 'var(--ink-muted)',
                            }}
                          >
                            #{p.rank}
                          </span>
                          <div className="brand-seal" style={{ width: 34, height: 34, fontSize: '1rem' }} aria-hidden="true">
                            {p.avatarSeal}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700 }}>
                              {p.displayName}{' '}
                              {p.isCurrentUser && <span className="tag tag-indigo" style={{ marginLeft: 4 }}>Anda</span>}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                              {p.completedSessions} sesi selesai · {p.lessonsCompleted} materi selesai
                            </div>
                          </div>
                        </div>

                        <div className="row-wrap">
                          <div style={{ textAlign: 'right' }}>
                            <div className="mono" style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--accent-indigo)' }}>
                              {formatDurationId(p.countedMinutes * 60)}
                            </div>
                            {p.actualMinutes !== undefined && p.actualMinutes !== p.countedMinutes && (
                              <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                                Aktual: {formatDurationId(p.actualMinutes * 60)}
                              </div>
                            )}
                          </div>
                          {!p.isCurrentUser && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => removeLeagueFriend(p.id)}
                              aria-label={`Hapus ${p.displayName} dari daftar teman`}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {state.leagueProfile.friends.length === 0 && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      Saat ini hanya data pribadi Anda yang tampil (nol data palsu). Buka tab <strong>Teman</strong> untuk mengimpor kartu belajar teman nyata.
                    </p>
                  )}
                </>
              )}
            </section>

            {/* Right Rail: Privacy & Profile Controls */}
            <aside className="surface stack-md">
              <div className="row-wrap">
                <Shield size={18} color="var(--accent-indigo)" aria-hidden="true" />
                <h3>Profil &amp; Privasi Liga</h3>
              </div>

              <div className="row-wrap" style={{ gap: 12 }}>
                <div className="brand-seal">{state.leagueProfile.avatarSeal}</div>
                <div>
                  <div style={{ fontWeight: 700 }}>{state.leagueProfile.displayName}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    Status: Aktif (Opt-In Lokal)
                  </div>
                </div>
              </div>

              <form onSubmit={handleJoinLeague} className="stack-sm">
                <label className="field">
                  <span className="field-label">Ubah Nama Tampilan</span>
                  <input
                    type="text"
                    className="input"
                    maxLength={32}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                  />
                </label>
                <div className="row-wrap">
                  {SEAL_OPTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`btn btn-sm jp-kyokasho ${sealInput === s ? 'btn-vermilion' : 'btn-secondary'}`}
                      onClick={() => setSealInput(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button type="submit" className="btn btn-secondary btn-sm">
                  Simpan Profil
                </button>
              </form>

              <hr className="divider" style={{ margin: '6px 0' }} />

              <div className="stack-sm">
                <button
                  id="btn-league-optout"
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    updateLeagueProfile({ optedIn: false });
                    setFeedback({ kind: 'matcha', text: 'Anda telah keluar (opt-out) dari Study League. Data belajar lokal tetap aman.' });
                  }}
                >
                  Keluar Sementara (Opt-Out)
                </button>

                {!confirmDelete ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--accent-vermilion)' }}
                    onClick={() => setConfirmDelete(true)}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Hapus Profil Kompetisi</span>
                  </button>
                ) : (
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-vermilion btn-sm"
                      onClick={() => {
                        deleteLeagueProfile();
                        setConfirmDelete(false);
                        setFeedback({ kind: 'matcha', text: 'Profil kompetisi dan daftar teman telah dihapus.' });
                      }}
                    >
                      Ya, Hapus Profil
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmDelete(false)}>
                      Batal
                    </button>
                  </div>
                )}
              </div>

              <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                Transparansi: Validasi lokal mencegah sesi duplikat &amp; membatasi skor harian maksimal 180 menit, namun integritas lintas-pengguna penuh tetap memerlukan validasi server/Firestore saat mode cloud diaktifkan.
              </p>
            </aside>
          </div>
        </>
      )}
    </div>
  );
};
