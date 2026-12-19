import { useState } from 'react';
import {
  BookOpen,
  Minus,
  Plus,
  Sprout,
  Zap,
  Umbrella,
  Wind,
  Leaf,
  Smile,
  Award,
  FileText,
} from 'lucide-react';
import { ReadingPassage } from '../data/questions';

interface PassagePanelProps {
  passage: ReadingPassage;
  fontScale: number; // 0, 1, 2
  onChangeFontScale: (next: number) => void;
}

const FONT_CLASSES = [
  'text-[15.5px] leading-[1.72]',
  'text-[17px] leading-[1.78]',
  'text-[18.5px] leading-[1.82]',
];

function PassageBannerArtwork({ passage }: { passage: ReadingPassage }) {
  switch (passage.id) {
    case 'hidroponik':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#DCFCE7] via-[#CCFBF1] to-[#DBEAFE] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#86EFAC] flex items-center justify-center text-[#059669] shadow-sm">
            <Sprout className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#065F46] leading-tight">Hidroponik Mini</div>
            <div className="text-xs font-semibold text-[#047857] mt-0.5">Teks Informasi · Edisi 2</div>
          </div>
        </div>
      );
    case 'hemat_listrik':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FEF3C7] via-[#FFEDD5] to-[#DBEAFE] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#FCD34D] flex items-center justify-center text-[#D97706] shadow-sm">
            <Zap className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#92400E] leading-tight">Hemat Listrik</div>
            <div className="text-xs font-semibold text-[#B45309] mt-0.5">Teks Informasi · Edisi 2</div>
          </div>
        </div>
      );
    case 'payung_kuning':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#E0F2FE] via-[#DBEAFE] to-[#FEF3C7] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#FDE68A] flex items-center justify-center text-[#D97706] shadow-sm">
            <Umbrella className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#1E3A8A] leading-tight">Payung Kuning</div>
            <div className="text-xs font-semibold text-[#1D4ED8] mt-0.5">Teks Fiksi · Edisi 2</div>
          </div>
        </div>
      );
    case 'layang_kakek':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FEE2E2] via-[#FFEDD5] to-[#DBEAFE] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#FECACA] flex items-center justify-center text-[#DC2626] shadow-sm">
            <Wind className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#991B1B] leading-tight">Layang-Layang</div>
            <div className="text-xs font-semibold text-[#B91C1C] mt-0.5">Teks Fiksi · Edisi 2</div>
          </div>
        </div>
      );
    case 'kompos_daun':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#DCFCE7] via-[#FEF3C7] to-[#D1FAE5] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#86EFAC] flex items-center justify-center text-[#15803D] shadow-sm">
            <Leaf className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#14532D] leading-tight">Kompos Daun</div>
            <div className="text-xs font-semibold text-[#166534] mt-0.5">Teks Informasi · Edisi 3</div>
          </div>
        </div>
      );
    case 'kesehatan_gigi':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#E0F2FE] via-[#ECFEFF] to-[#DCFCE7] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#7DD3FC] flex items-center justify-center text-[#0284C7] shadow-sm">
            <Smile className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#0C4A6E] leading-tight">Gigi Sehat</div>
            <div className="text-xs font-semibold text-[#0369A1] mt-0.5">Teks Informasi · Edisi 3</div>
          </div>
        </div>
      );
    case 'sepatu_lomba':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#EDE9FE] via-[#DBEAFE] to-[#FEF3C7] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#C4B5FD] flex items-center justify-center text-[#6D28D9] shadow-sm">
            <Award className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#4C1D95] leading-tight">Lintasan Lari</div>
            <div className="text-xs font-semibold text-[#5B21B6] mt-0.5">Teks Fiksi · Edisi 3</div>
          </div>
        </div>
      );
    case 'catatan_halte':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#DBEAFE] to-[#E0F2FE] flex items-center justify-center gap-4 px-6">
          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-[#CBD5E1] flex items-center justify-center text-[#1D4ED8] shadow-sm">
            <FileText className="w-9 h-9" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-lg text-[#0F172A] leading-tight">Catatan di Halte</div>
            <div className="text-xs font-semibold text-[#334155] mt-0.5">Teks Fiksi · Edisi 3</div>
          </div>
        </div>
      );
    default:
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#1E3A8A]">
          <BookOpen className="w-10 h-10 mb-2 opacity-70" />
          <span className="font-display font-semibold text-base">{passage.title}</span>
        </div>
      );
  }
}

export function PassagePanel({ passage, fontScale, onChangeFontScale }: PassagePanelProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="bg-white rounded-2xl border border-[#DCE5F2] overflow-hidden flex flex-col">
      {/* Story illustration with styled domain banner fallback for Editions 2 & 3 */}
      <div
        className={`relative w-full ${
          passage.image && !imgFailed ? 'aspect-[16/10]' : 'h-[126px]'
        } bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#DCFCE7] overflow-hidden shrink-0`}
      >
        {passage.image && !imgFailed ? (
          <img
            src={passage.image}
            alt={passage.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <PassageBannerArtwork passage={passage} />
        )}
      </div>

      {/* Passage content */}
      <div className="p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              {passage.category} <span aria-hidden="true" className="text-[#94A3B8] mx-1">·</span> {passage.label}
            </p>
            <h2 className="font-display text-xl font-bold text-[#0F172A] mt-0.5 leading-snug">
              {passage.title}
            </h2>
          </div>

          {/* Font size controls for kids */}
          <div className="flex items-center gap-1 bg-[#F1F5F9] rounded-lg p-1 shrink-0" role="group" aria-label="Ukuran huruf bacaan">
            <button
              type="button"
              onClick={() => onChangeFontScale(Math.max(0, fontScale - 1))}
              disabled={fontScale === 0}
              aria-label="Perkecil huruf bacaan"
              className="w-8 h-8 flex items-center justify-center rounded-md text-[#334155] hover:bg-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-xs font-bold text-[#0F172A] select-none">A</span>
            <button
              type="button"
              onClick={() => onChangeFontScale(Math.min(2, fontScale + 1))}
              disabled={fontScale === 2}
              aria-label="Perbesar huruf bacaan"
              className="w-8 h-8 flex items-center justify-center rounded-md text-[#334155] hover:bg-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className={`space-y-3.5 text-[#1E293B] ${FONT_CLASSES[fontScale] || FONT_CLASSES[0]}`}>
          {passage.paragraphs.map((para, idx) => (
            <p key={idx} className="m-0">
              {para}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
