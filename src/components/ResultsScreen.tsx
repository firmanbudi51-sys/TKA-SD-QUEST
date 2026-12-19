import { RotateCcw, Home, Trophy, HeartCrack, Clock, CheckCircle2, Info, Zap, User, Award } from 'lucide-react';
import { AQUARIUM_CORRECTION_NOTE, ELEMENT_DISPLAY_ORDER, MODE_CONFIGS, GameModeId, Question } from '../data/questions';
import { StudentRankEntry, sortLeaderboard } from '../utils/storage';

export type EndReason = 'completed' | 'out_of_lives' | 'time_up';

export interface AnswerRecord {
  question: Question;
  correct: boolean;
  timedOut?: boolean;
  partialMatches?: number;
  totalRows?: number;
}

interface ResultsScreenProps {
  mode: GameModeId;
  editionLabel: string;
  endReason: EndReason;
  studentName: string;
  studentClass: string;
  score: number; // 0..100
  totalQuestions: number;
  xpEarned: number;
  bestStreakInSession: number;
  timeRemaining: number;
  records: AnswerRecord[];
  wrongQuestions: Question[];
  leaderboard: StudentRankEntry[];
  currentEntryId: string | null;
  isRetrySession: boolean;
  isNewBest: boolean;
  onRetryWrong: () => void;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
  onOpenNameModal: () => void;
  onOpenResetModal: () => void;
}

function formatTime(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ResultsScreen({
  mode,
  editionLabel,
  endReason,
  studentName,
  studentClass,
  score,
  totalQuestions,
  xpEarned,
  bestStreakInSession,
  timeRemaining,
  records,
  wrongQuestions,
  leaderboard,
  currentEntryId,
  isRetrySession,
  isNewBest,
  onRetryWrong,
  onPlayAgain,
  onBackToMenu,
  onOpenNameModal,
  onOpenResetModal,
}: ResultsScreenProps) {
  const totalCorrect = records.filter((r) => r.correct).length;
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  // Group accuracy by element in canonical display order
  const elementMap = new Map<string, { correct: number; total: number }>();
  records.forEach((rec) => {
    const prev = elementMap.get(rec.question.element) || { correct: 0, total: 0 };
    elementMap.set(rec.question.element, {
      correct: prev.correct + (rec.correct ? 1 : 0),
      total: prev.total + 1,
    });
  });

  const sortedElements = Array.from(elementMap.entries()).sort((a, b) => {
    const ia = ELEMENT_DISPLAY_ORDER.indexOf(a[0]);
    const ib = ELEMENT_DISPLAY_ORDER.indexOf(b[0]);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const sortedRankAll = sortLeaderboard(leaderboard);
  const currentRankIndex = currentEntryId
    ? sortedRankAll.findIndex((e) => e.id === currentEntryId)
    : -1;
  const currentRank = currentRankIndex >= 0 ? currentRankIndex + 1 : null;

  const hasAquariumInSession = records.some(
    (r) => r.question.id === 'math-5' || r.question.id === 'math-bonus-akuarium'
  );

  const heading =
    endReason === 'completed'
      ? score === 100
        ? 'Nilai Sempurna 100!'
        : accuracy >= 80
          ? 'Hebat Sekali!'
          : 'Sesi Selesai!'
      : endReason === 'out_of_lives'
        ? 'Nyawa Habis'
        : 'Waktu Habis';

  const subtitle =
    endReason === 'completed'
      ? isRetrySession
        ? 'Mantap sudah mengulang soal yang sempat keliru.'
        : `Kamu menyelesaikan ${MODE_CONFIGS[mode].title}.`
      : endReason === 'out_of_lives'
        ? 'Jangan menyerah! Ulangi soal yang salah untuk memperkuat pemahamanmu.'
        : 'Waktu hitung mundur telah selesai. Yuk lihat ringkasan skor per elemen.';

  return (
    <div className="min-h-screen bg-[#F4F8FD] flex flex-col">
      {/* Consistent top-right Nama & Reset bar */}
      <header className="w-full max-w-[840px] mx-auto px-4 sm:px-8 pt-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onOpenNameModal}
          className="btn-tactile h-10 px-3.5 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] flex items-center gap-2 text-sm font-bold text-[#0F172A] cursor-pointer whitespace-nowrap max-w-[180px]"
        >
          <User className="w-4 h-4 text-[#1D4ED8] shrink-0" />
          <span className="truncate">{studentName || 'Nama'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenResetModal}
          className="btn-tactile h-10 px-3.5 rounded-xl bg-white hover:bg-[#FEF2F2] border border-[#CBD5E1] hover:border-[#FCA5A5] flex items-center gap-1.5 text-sm font-bold text-[#334155] hover:text-[#DC2626] cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span>Reset</span>
        </button>
      </header>

      <div className="flex-1 px-4 sm:px-8 py-6 flex items-start justify-center">
        <div className="w-full max-w-[840px] bg-white rounded-3xl border border-[#DCE5F2] p-6 sm:p-8 animate-pop-in">
          {/* Top outcome banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div className="flex items-start gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-white ${
                  endReason === 'completed'
                    ? 'bg-[#F59E0B]'
                    : endReason === 'out_of_lives'
                      ? 'bg-[#DC2626]'
                      : 'bg-[#1D4ED8]'
                }`}
              >
                {endReason === 'completed' ? (
                  <Trophy className="w-7 h-7" />
                ) : endReason === 'out_of_lives' ? (
                  <HeartCrack className="w-7 h-7" />
                ) : (
                  <Clock className="w-7 h-7" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-[#1D4ED8]">
                  {isRetrySession ? 'Ulangi Soal Salah' : MODE_CONFIGS[mode].title}
                  <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">·</span>
                  <span>{editionLabel}</span>
                  {studentName && (
                    <>
                      <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">·</span>
                      <span className="text-[#0F172A]">
                        {studentName}
                        {studentClass ? ` (${studentClass})` : ''}
                      </span>
                    </>
                  )}
                  {isNewBest && endReason === 'completed' && !isRetrySession && (
                    <>
                      <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">·</span>
                      <span className="text-[#059669]">Rekor Baru!</span>
                    </>
                  )}
                </p>
                <h1 className="font-display text-3xl font-bold text-[#0F172A] mt-0.5">{heading}</h1>
                <p className="text-sm text-[#475569] mt-1">{subtitle}</p>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <div className="text-xs font-semibold text-[#64748B]">Poin Hasil Pengerjaan</div>
              <div className="font-display text-4xl font-bold text-[#1D4ED8] tabular-nums leading-none mt-1">
                {score}
                <span className="text-xl text-[#64748B] font-semibold">/100</span>
              </div>
              <div className="text-xs font-semibold text-[#475569] mt-1 tabular-nums">
                {totalCorrect} dari {totalQuestions} jawaban benar
              </div>
            </div>
          </div>

          {/* Key metrics row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-6">
            <div className="bg-[#EFF6FF] rounded-2xl p-4 border border-[#BFDBFE]">
              <div className="text-xs font-semibold text-[#1E40AF] flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Rank Siswa
              </div>
              <div className="font-mono text-2xl font-bold text-[#1D4ED8] mt-1 tabular-nums">
                {currentRank ? `#${currentRank}` : '—'}
              </div>
              <div className="text-xs text-[#1E40AF] tabular-nums">
                {currentRank
                  ? `dari ${sortedRankAll.length} tercatat`
                  : isRetrySession
                    ? 'Sesi ulang'
                    : 'Belum tercatat'}
              </div>
            </div>

            <div className="bg-[#FFFBEB] rounded-2xl p-4 border border-[#FDE68A]">
              <div className="text-xs font-semibold text-[#92400E] flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> XP Didapat
              </div>
              <div className="font-mono text-2xl font-bold text-[#B45309] mt-1 tabular-nums">+{xpEarned}</div>
              <div className="text-xs text-[#92400E]">Bonus streak ikut masuk</div>
            </div>

            <div className="bg-[#ECFDF5] rounded-2xl p-4 border border-[#A7F3D0]">
              <div className="text-xs font-semibold text-[#065F46]">Streak Terbaik</div>
              <div className="font-mono text-2xl font-bold text-[#047857] mt-1 tabular-nums">
                {bestStreakInSession}×
              </div>
              <div className="text-xs text-[#065F46]">Beruntun benar</div>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0]">
              <div className="text-xs font-semibold text-[#64748B]">Sisa Waktu</div>
              <div className="font-mono text-2xl font-bold text-[#0F172A] mt-1 tabular-nums">
                {formatTime(timeRemaining)}
              </div>
              <div className="text-xs text-[#475569]">
                {records.some((r) => r.timedOut)
                  ? `${records.filter((r) => r.timedOut).length} soal habis waktu`
                  : 'Total waktu tersisa'}
              </div>
            </div>
          </div>

          {/* Score breakdown per element */}
          {sortedElements.length > 0 && (
            <div className="pt-2 pb-6">
              <h2 className="font-display text-lg font-bold text-[#0F172A] mb-3.5">
                Ringkasan Skor per Elemen
              </h2>
              <div className="space-y-3">
                {sortedElements.map(([element, stat]) => {
                  const pct = Math.round((stat.correct / stat.total) * 100);
                  const strong = pct >= 80;
                  const mid = pct >= 50 && pct < 80;
                  return (
                    <div key={element} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-[#1E293B]">{element}</span>
                        <span className="font-mono font-semibold text-[#334155] tabular-nums">
                          {stat.correct}/{stat.total} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-[#E2E8F0] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            strong ? 'bg-[#059669]' : mid ? 'bg-[#F59E0B]' : 'bg-[#DC2626]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Student Leaderboard / Rank Table */}
          {sortedRankAll.length > 0 && (
            <div className="pt-5 pb-6 border-t border-[#E2E8F0]">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Peringkat Siswa yang Mengerjakan
                </h2>
                <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                  Skala 0–100 poin
                </span>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-bold text-[#475569]">
                        <th className="py-2.5 px-3.5 w-14">Rank</th>
                        <th className="py-2.5 px-3.5">Nama Siswa</th>
                        <th className="py-2.5 px-3.5">Paket</th>
                        <th className="py-2.5 px-3.5 text-right">Benar</th>
                        <th className="py-2.5 px-3.5 text-right">Sisa Waktu</th>
                        <th className="py-2.5 px-3.5 text-right">Poin</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {sortedRankAll.slice(0, 10).map((entry, idx) => {
                        const rank = idx + 1;
                        const isCurrent = entry.id === currentEntryId;
                        return (
                          <tr
                            key={entry.id}
                            className={isCurrent ? 'bg-[#EFF6FF]' : 'bg-white'}
                          >
                            <td className="py-2.5 px-3.5 font-mono font-bold text-[#0F172A] tabular-nums">
                              #{rank}
                            </td>
                            <td className="py-2.5 px-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                              {entry.name}
                              {entry.className && (
                                <span className="font-normal text-[#64748B] ml-1">({entry.className})</span>
                              )}
                              {isCurrent && (
                                <span className="ml-2 text-xs font-bold text-[#1D4ED8]">Baru</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3.5 text-[#475569] whitespace-nowrap">
                              {entry.modeLabel}
                            </td>
                            <td className="py-2.5 px-3.5 text-right font-mono text-[#334155] tabular-nums">
                              {entry.correct}/{entry.total}
                            </td>
                            <td className="py-2.5 px-3.5 text-right font-mono text-[#475569] tabular-nums">
                              {formatTime(entry.timeRemaining)}
                            </td>
                            <td className="py-2.5 px-3.5 text-right font-mono font-bold text-[#1D4ED8] tabular-nums">
                              {entry.score}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Aquarium correction note */}
          {hasAquariumInSession && (
            <div className="mb-6 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
              <p className="text-sm text-[#1E3A8A] leading-relaxed m-0">
                {AQUARIUM_CORRECTION_NOTE}
              </p>
            </div>
          )}

          {wrongQuestions.length === 0 && endReason === 'completed' && (
            <div className="mb-6 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
              <p className="text-sm font-semibold text-[#065F46] m-0">
                Sempurna! Semua soal dijawab benar sehingga poin hasil pengerjaanmu mencapai 100/100.
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={onBackToMenu}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-semibold text-sm cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Menu</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {wrongQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={onRetryWrong}
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-display font-bold text-base border-b-4 border-[#B45309] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi {wrongQuestions.length} Soal Salah</span>
                </button>
              )}
              <button
                type="button"
                onClick={onPlayAgain}
                className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-base border-b-4 border-[#1E3A8A] cursor-pointer whitespace-nowrap"
              >
                <span>Main Lagi</span>
              </button>
            </div>
          </div>

          <p className="mt-5 text-center text-xs font-semibold text-[#64748B]">
            TKA SD Quest 2026/2027 <span aria-hidden="true" className="mx-1.5">·</span> Dibuat oleh{' '}
            <span className="text-[#0F172A]">Alghazali_pintarbelajar</span>
          </p>
        </div>
      </div>
    </div>
  );
}
