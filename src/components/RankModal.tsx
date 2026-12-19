import { useState } from 'react';
import { Trophy, X, RotateCcw } from 'lucide-react';
import { GameModeId, MODE_CONFIGS } from '../data/questions';
import { StudentRankEntry, sortLeaderboard } from '../utils/storage';

interface RankModalProps {
  entries: StudentRankEntry[];
  onClose: () => void;
  onRequestReset: () => void;
}

type RankFilter = 'all' | GameModeId;

function formatTime(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function RankModal({ entries, onClose, onRequestReset }: RankModalProps) {
  const [filter, setFilter] = useState<RankFilter>('all');

  const filtered = sortLeaderboard(
    filter === 'all' ? entries : entries.filter((e) => e.mode === filter)
  );

  const tabs: { id: RankFilter; label: string }[] = [
    { id: 'all', label: 'Semua' },
    { id: 'math', label: MODE_CONFIGS.math.shortTitle },
    { id: 'indo', label: MODE_CONFIGS.indo.shortTitle },
    { id: 'mixed', label: MODE_CONFIGS.mixed.shortTitle },
    { id: 'quick', label: MODE_CONFIGS.quick.shortTitle },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Peringkat siswa"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[660px] max-h-[85vh] bg-white rounded-3xl border border-[#DCE5F2] p-5 sm:p-6 flex flex-col animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">Peringkat Siswa</h2>
              <p className="text-xs text-[#64748B]">
                Skor maksimal 100 poin · {entries.length} pengerjaan tercatat
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-9 h-9 rounded-xl hover:bg-[#F1F5F9] flex items-center justify-center text-[#64748B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode filter tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-xl mt-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-[#1D4ED8] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Rank table */}
        <div className="mt-4 overflow-y-auto flex-1">
          {filtered.length === 0 ? (
            <div className="py-12 px-4 text-center">
              <p className="text-sm font-semibold text-[#475569]">
                Belum ada peringkat siswa untuk mode ini.
              </p>
              <p className="text-xs text-[#64748B] mt-1">
                Selesaikan satu sesi latihan untuk langsung tercatat di papan peringkat.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0]">
              {filtered.map((entry, idx) => {
                const rank = idx + 1;
                const medalColor =
                  rank === 1
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : rank === 2
                      ? 'bg-[#CBD5E1] text-[#0F172A]'
                      : rank === 3
                        ? 'bg-[#FDBA74] text-[#7C2D12]'
                        : 'bg-[#F1F5F9] text-[#475569]';

                return (
                  <div key={entry.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums ${medalColor}`}
                      >
                        {rank}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[#0F172A] truncate">
                          {entry.name}
                          {entry.className && (
                            <span className="font-normal text-[#64748B] ml-1.5">· {entry.className}</span>
                          )}
                        </div>
                        <div className="text-xs text-[#64748B] tabular-nums">
                          {entry.modeLabel} <span aria-hidden="true">·</span> {entry.correct}/{entry.total} benar{' '}
                          <span aria-hidden="true">·</span> sisa {formatTime(entry.timeRemaining)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-display font-bold text-lg text-[#1D4ED8] leading-none tabular-nums">
                        {entry.score}
                      </div>
                      <div className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                        dari 100
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="pt-4 mt-2 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
          {entries.length > 0 ? (
            <button
              type="button"
              onClick={onRequestReset}
              className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Peringkat &amp; Data</span>
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-sm cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
