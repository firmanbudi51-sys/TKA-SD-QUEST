import { useState } from 'react';
import { BookOpen, Minus, Plus } from 'lucide-react';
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

export function PassagePanel({ passage, fontScale, onChangeFontScale }: PassagePanelProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="bg-white rounded-2xl border border-[#DCE5F2] overflow-hidden flex flex-col">
      {/* Story illustration with Zero-Broken-Image fallback */}
      <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#DCFCE7] overflow-hidden shrink-0">
        {!imgFailed ? (
          <img
            src={passage.image}
            alt={passage.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#1E3A8A]">
            <BookOpen className="w-10 h-10 mb-2 opacity-70" />
            <span className="font-display font-semibold text-base">{passage.title}</span>
          </div>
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
