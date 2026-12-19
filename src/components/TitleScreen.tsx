import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  Play,
  Shuffle,
  Volume2,
  VolumeX,
  Zap,
  Award,
  Check,
  User,
  RotateCcw,
  Trophy,
  Lock,
  CheckCircle2,
  Music,
  CalendarClock,
} from 'lucide-react';
import { GameModeId, HERO_BG_IMAGE, MODE_CONFIGS } from '../data/questions';
import {
  AutoEditionStatus,
  EDITIONS,
  EDITION_ORDER,
  EditionSelection,
} from '../data/editions';
import { PlayerProgress, getLevelInfo } from '../utils/storage';
import { TitleLockup } from './TitleLockup';

interface TitleScreenProps {
  selectedMode: GameModeId;
  onSelectMode: (mode: GameModeId) => void;
  editionSelection: EditionSelection;
  onSelectEdition: (ed: EditionSelection) => void;
  autoStatus: AutoEditionStatus;
  includeAquariumBonus: boolean;
  onToggleAquariumBonus: () => void;
  onStart: () => void;
  progress: PlayerProgress;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onOpenNameModal: () => void;
  onOpenRankModal: () => void;
  onOpenResetModal: () => void;
}

const MODE_ORDER: GameModeId[] = ['math', 'indo', 'mixed', 'quick'];

function ModeIcon({ id }: { id: GameModeId }) {
  if (id === 'math') return <Calculator className="w-5 h-5" />;
  if (id === 'indo') return <BookOpen className="w-5 h-5" />;
  if (id === 'mixed') return <Shuffle className="w-5 h-5" />;
  return <Zap className="w-5 h-5" />;
}

export function TitleScreen({
  selectedMode,
  onSelectMode,
  editionSelection,
  onSelectEdition,
  autoStatus,
  includeAquariumBonus,
  onToggleAquariumBonus,
  onStart,
  progress,
  onToggleMute,
  onToggleMusic,
  onOpenNameModal,
  onOpenRankModal,
  onOpenResetModal,
}: TitleScreenProps) {
  const [bgFailed, setBgFailed] = useState(false);
  const levelInfo = getLevelInfo(progress.totalXp);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#EAF4FF] flex flex-col">
      {/* Full-viewport illustrated world backdrop */}
      {!bgFailed ? (
        <img
          src={HERO_BG_IMAGE}
          alt="Halaman sekolah cerah dengan penggaris kayu, buku catatan, tanaman obat, dan burung gereja"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="fixed inset-0 w-full h-full object-cover object-right-bottom pointer-events-none select-none"
        />
      ) : (
        <div className="fixed inset-0 bg-gradient-to-br from-[#DBEAFE] via-[#F4F8FD] to-[#DCFCE7] pointer-events-none" />
      )}

      {/* Calm atmospheric scrim on left side so lockup and buttons have crisp contrast */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(244,248,253,0.92) 0%, rgba(244,248,253,0.82) 44%, rgba(244,248,253,0.18) 78%, rgba(244,248,253,0.04) 100%)',
        }}
      />

      {/* Top bar with player rank left and Nama, Reset, Rank, Mute controls right */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-10 pt-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] tabular-nums">
          <Award className="w-4 h-4 text-[#D97706] shrink-0" />
          <span>Level {levelInfo.level} · {levelInfo.title}</span>
          <span aria-hidden="true" className="text-[#94A3B8]">·</span>
          <span className="text-[#0F172A] font-mono">{progress.totalXp} XP</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenNameModal}
            className="btn-tactile h-10 px-3.5 rounded-xl bg-white/95 hover:bg-white border border-[#CBD5E1] flex items-center gap-2 text-sm font-bold text-[#0F172A] cursor-pointer shadow-sm whitespace-nowrap max-w-[180px]"
          >
            <User className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span className="truncate">{progress.studentName || 'Nama'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenResetModal}
            className="btn-tactile h-10 px-3.5 rounded-xl bg-white/95 hover:bg-[#FEF2F2] border border-[#CBD5E1] hover:border-[#FCA5A5] flex items-center gap-1.5 text-sm font-bold text-[#334155] hover:text-[#DC2626] cursor-pointer shadow-sm whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onOpenRankModal}
            aria-label="Lihat peringkat siswa"
            className="btn-tactile h-10 px-3.5 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] flex items-center gap-1.5 text-sm font-bold text-[#92400E] cursor-pointer shadow-sm whitespace-nowrap"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Rank</span>
            {progress.leaderboard.length > 0 && (
              <span className="font-mono text-xs tabular-nums">({progress.leaderboard.length})</span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={progress.musicEnabled ? 'Matikan musik lo-fi' : 'Nyalakan musik lo-fi'}
            aria-pressed={progress.musicEnabled}
            title={progress.musicEnabled ? 'Musik Lo-fi aktif' : 'Musik Lo-fi mati'}
            className={`btn-tactile h-10 px-3 rounded-xl border flex items-center gap-1.5 text-xs font-bold cursor-pointer shadow-sm whitespace-nowrap ${
              progress.musicEnabled
                ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]'
                : 'bg-white/95 border-[#CBD5E1] text-[#64748B]'
            }`}
          >
            <Music className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">Lo-fi</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={progress.muted ? 'Nyalakan efek suara' : 'Matikan efek suara'}
            title={progress.muted ? 'Efek suara mati' : 'Efek suara aktif'}
            className="w-10 h-10 rounded-xl bg-white/95 hover:bg-white border border-[#CBD5E1] flex items-center justify-center text-[#0F172A] btn-tactile cursor-pointer shadow-sm"
          >
            {progress.muted ? <VolumeX className="w-4 h-4 text-[#64748B]" /> : <Volume2 className="w-4 h-4 text-[#1D4ED8]" />}
          </button>
        </div>
      </div>

      {/* Main focal title & mode selection stage */}
      <main className="relative z-10 flex-1 flex items-center px-5 sm:px-10 py-8 sm:py-10">
        <div className="w-full max-w-[680px] animate-pop-in">
          <TitleLockup />

          <p className="mt-3 text-[16px] sm:text-[17px] leading-relaxed text-[#1E293B] max-w-[560px] font-medium">
            Latihan seru soal <span className="font-bold text-[#0F172A]">Pilihan Ganda</span> dan{' '}
            <span className="font-bold text-[#0F172A]">PGK Kategori</span> dengan{' '}
            <span className="font-bold text-[#0F172A]">pembaruan soal baru otomatis setiap 2 hari</span>.
          </p>

          {/* 2-Day Rotating Edition Strip */}
          <div className="mt-4 flex flex-col gap-2">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/85 border border-[#DCE5F2] rounded-xl w-fit">
              <button
                type="button"
                onClick={() => onSelectEdition('auto')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  editionSelection === 'auto'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Otomatis (2 Hari)
              </button>
              {EDITION_ORDER.map((edKey) => (
                <button
                  key={edKey}
                  type="button"
                  onClick={() => onSelectEdition(edKey)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    editionSelection === edKey
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {EDITIONS[edKey].shortLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#334155] tabular-nums">
              <CalendarClock className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
              <span>
                Aktif:{' '}
                <strong className="text-[#0F172A]">
                  {EDITIONS[editionSelection === 'auto' ? autoStatus.activeEditionId : editionSelection].title}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#94A3B8]">·</span>
              <span>Update berikutnya dalam {autoStatus.countdownText}</span>
            </div>
          </div>

          {/* 4 Game Modes */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Pilih mode bermain">
            {MODE_ORDER.map((id) => {
              const cfg = MODE_CONFIGS[id];
              const isSelected = selectedMode === id;
              const best = progress.bestScoreByMode[id];
              const extraQ =
                includeAquariumBonus && (id === 'math' || id === 'mixed')
                  ? id === 'math'
                    ? '11 soal'
                    : '21 soal'
                  : cfg.questionCountLabel;

              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectMode(id)}
                  className={`btn-tactile text-left rounded-2xl p-4 cursor-pointer flex items-start gap-3.5 border-2 ${
                    isSelected
                      ? 'bg-white border-[#1D4ED8] shadow-[0_6px_0_0_#1E40AF1A]'
                      : 'bg-white/90 hover:bg-white border-[#DCE5F2] hover:border-[#93C5FD]'
                  }`}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: cfg.accentHex }}
                  >
                    <ModeIcon id={id} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-[17px] text-[#0F172A] truncate">
                        {cfg.title}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#1D4ED8] shrink-0" strokeWidth={3} />
                      )}
                    </div>
                    <p className="text-[12.5px] font-semibold text-[#475569] mt-0.5 tabular-nums">
                      {extraQ} <span aria-hidden="true" className="mx-0.5">·</span> 02:30/soal{' '}
                      <span aria-hidden="true" className="mx-0.5">·</span> {cfg.lives} nyawa
                    </p>
                    <p className="text-[12.5px] text-[#64748B] mt-1 leading-snug">
                      {cfg.subtitle}
                      {typeof best === 'number' && (
                        <span className="block text-[#059669] font-semibold mt-0.5 tabular-nums">
                          Rekor terbaik: {best}/100
                        </span>
                      )}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Optional Bonus Aquarium Question toggle */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={includeAquariumBonus}
              onClick={onToggleAquariumBonus}
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1E293B] hover:text-[#1D4ED8] cursor-pointer py-2 transition-colors"
            >
              <span
                className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                  includeAquariumBonus ? 'bg-[#059669]' : 'bg-[#CBD5E1]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    includeAquariumBonus ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </span>
              <span>Sertakan Bonus PGK Akuarium (catatan koreksi PDF)</span>
            </button>
          </div>

          {/* Primary Start CTA */}
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="btn-tactile inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-xl border-b-4 border-[#1E3A8A] cursor-pointer whitespace-nowrap"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Mulai Bermain</span>
            </button>

            {progress.studentName.trim() && progress.tokenVerified ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065F46]">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span>Siap: {progress.studentName}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569]">
                <Lock className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>Isi nama &amp; token untuk mulai</span>
              </span>
            )}
          </div>

          {/* Single flat control hint line */}
          <p className="mt-4 text-xs sm:text-[13px] font-semibold text-[#475569] tracking-tight">
            A–D / 1–4 Pilih jawaban <span aria-hidden="true" className="mx-1.5">·</span> H Hint (3/paket){' '}
            <span aria-hidden="true" className="mx-1.5">·</span> Enter Periksa / Lanjut{' '}
            <span aria-hidden="true" className="mx-1.5">·</span> Esc Jeda <span aria-hidden="true" className="mx-1.5">·</span> M Suara
          </p>

          <p className="mt-2.5 text-xs font-semibold text-[#64748B]">
            Dibuat oleh <span className="text-[#0F172A]">Alghazali_pintarbelajar</span>
          </p>
        </div>
      </main>
    </div>
  );
}
