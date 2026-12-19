import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  Info,
  Lightbulb,
  Music,
  Pause,
  RotateCcw,
  User,
  Volume2,
  VolumeX,
  XCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Question } from '../data/questions';
import { ALL_PASSAGES } from '../data/editions';
import { MathDiagram } from './MathDiagram';
import { PassagePanel } from './PassagePanel';
import { AnswerRecord } from './ResultsScreen';

interface PlayingScreenProps {
  modeTitle: string;
  editionLabel: string;
  isRetrySession: boolean;
  questions: Question[];
  currentIndex: number;
  records: AnswerRecord[];
  lives: number;
  maxLives: number;
  score: number;
  streak: number;
  timeRemaining: number;
  questionTimeLimit: number;
  timedOut: boolean;
  autoAdvanceIn: number | null;
  muted: boolean;
  musicEnabled: boolean;
  studentName: string;
  selectedPg: number | null;
  selectedPgk: (number | null)[];
  checked: boolean;
  lastAwardedXp: number | null;
  burstKey: number;
  hintsRemaining: number;
  hintRevealed: boolean;
  passageFontScale: number;
  onChangePassageFontScale: (next: number) => void;
  onPickPg: (idx: number) => void;
  onPickPgk: (rowIdx: number, labelIdx: number) => void;
  onUseHint: () => void;
  onResetCurrentSelection: () => void;
  onCheck: () => void;
  onNext: () => void;
  onPause: () => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onOpenNameModal: () => void;
  onOpenResetModal: () => void;
  onBackToMenu: () => void;
}

function formatTimer(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const PARTICLES = [
  { dx: '-58px', dy: '-44px', rot: '-25deg', color: '#F59E0B' },
  { dx: '-30px', dy: '-62px', rot: '20deg', color: '#10B981' },
  { dx: '0px', dy: '-70px', rot: '0deg', color: '#3B82F6' },
  { dx: '34px', dy: '-60px', rot: '30deg', color: '#F59E0B' },
  { dx: '60px', dy: '-40px', rot: '45deg', color: '#10B981' },
  { dx: '-44px', dy: '-14px', rot: '-35deg', color: '#3B82F6' },
  { dx: '46px', dy: '-16px', rot: '25deg', color: '#FBBF24' },
];

export function PlayingScreen({
  modeTitle,
  editionLabel,
  isRetrySession,
  questions,
  currentIndex,
  records,
  lives,
  maxLives,
  score,
  streak,
  timeRemaining,
  questionTimeLimit,
  timedOut,
  autoAdvanceIn,
  muted,
  musicEnabled,
  studentName,
  selectedPg,
  selectedPgk,
  checked,
  lastAwardedXp,
  burstKey,
  hintsRemaining,
  hintRevealed,
  passageFontScale,
  onChangePassageFontScale,
  onPickPg,
  onPickPgk,
  onUseHint,
  onResetCurrentSelection,
  onCheck,
  onNext,
  onPause,
  onToggleMute,
  onToggleMusic,
  onOpenNameModal,
  onOpenResetModal,
  onBackToMenu,
}: PlayingScreenProps) {
  const [mobilePassageOpen, setMobilePassageOpen] = useState(true);

  const item = questions[currentIndex];
  const passage = item.passageId ? ALL_PASSAGES[item.passageId] : null;
  const isLast = currentIndex === questions.length - 1;
  const timeUrgent = timeRemaining <= 20;
  const timeWarn = !timeUrgent && timeRemaining <= 60;
  const timerPct = Math.max(0, Math.min(100, (timeRemaining / questionTimeLimit) * 100));

  const canCheck =
    item.type === 'pg'
      ? selectedPg !== null
      : selectedPgk.length === item.rows.length && selectedPgk.every((v) => v !== null);

  const hasAnySelection =
    item.type === 'pg' ? selectedPg !== null : selectedPgk.some((v) => v !== null);

  const isCorrect =
    item.type === 'pg'
      ? selectedPg === item.answerIndex
      : item.answerIndices.every((ans, rIdx) => selectedPgk[rIdx] === ans);

  const pgkCorrectRows =
    item.type === 'pgk'
      ? item.answerIndices.reduce((acc, ans, rIdx) => acc + (selectedPgk[rIdx] === ans ? 1 : 0), 0)
      : 0;

  return (
    <div className="min-h-screen bg-[#F4F8FD] flex flex-col">
      {/* Slim world-matched HUD header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE5F2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Back to Menu + Mode title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToMenu}
              aria-label="Kembali ke menu"
              className="w-10 h-10 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#DCE5F2] flex items-center justify-center text-[#334155] hover:text-[#1D4ED8] transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 hidden sm:block">
              <div className="font-display font-bold text-[15px] text-[#0F172A] truncate">
                {isRetrySession ? 'Ulangi Soal Salah' : modeTitle}
                <span className="font-sans font-semibold text-xs text-[#64748B] ml-1.5">
                  · {editionLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Center/Right: Lives, Streak, Score, Timer, Pause, Mute */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            {/* Lives */}
            <div className="flex items-center gap-1.5" aria-label={`Nyawa ${lives} dari ${maxLives}`}>
              <Heart className="w-4 h-4 text-[#DC2626] fill-[#DC2626] shrink-0" />
              <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                {lives}/{maxLives}
              </span>
            </div>

            {/* Streak */}
            <div
              className={`flex items-center gap-1 ${
                streak >= 2 ? 'text-[#D97706]' : 'text-[#64748B]'
              }`}
              aria-label={`Streak ${streak}`}
            >
              <Flame className={`w-4 h-4 shrink-0 ${streak >= 2 ? 'fill-[#F59E0B]' : ''}`} />
              <span className="font-mono text-sm font-semibold tabular-nums">{streak}</span>
            </div>

            {/* Score /100 */}
            <div className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] tabular-nums">
              <span className="text-xs text-[#64748B] font-normal hidden md:inline">Poin</span>
              <span className="font-mono font-bold text-[#0F172A]">{score}/100</span>
            </div>

            {/* Per-question Countdown Timer */}
            <div
              className={`flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums ${
                timeUrgent ? 'text-[#DC2626]' : timeWarn ? 'text-[#D97706]' : 'text-[#0F172A]'
              }`}
              aria-label={`Sisa waktu soal ${formatTimer(timeRemaining)}`}
              title="Durasi per soal: 2 menit 30 detik"
            >
              <Clock
                className={`w-4 h-4 shrink-0 ${
                  timeUrgent ? 'text-[#DC2626]' : timeWarn ? 'text-[#D97706]' : 'text-[#64748B]'
                }`}
              />
              <span>{formatTimer(timeRemaining)}</span>
            </div>

            {/* Nama, Reset, Pause & Mute */}
            <div className="flex items-center gap-1.5 pl-2 border-l border-[#E2E8F0]">
              <button
                type="button"
                onClick={onOpenNameModal}
                aria-label="Atur nama siswa"
                className="h-9 px-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#DCE5F2] flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition-colors cursor-pointer whitespace-nowrap max-w-[130px]"
              >
                <User className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                <span className="truncate hidden md:inline">{studentName || 'Nama'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenResetModal}
                aria-label="Reset sesi atau data"
                className="h-9 px-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FEF2F2] border border-[#DCE5F2] hover:border-[#FCA5A5] flex items-center gap-1.5 text-xs font-bold text-[#334155] hover:text-[#DC2626] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden md:inline">Reset</span>
              </button>

              <button
                type="button"
                onClick={onPause}
                aria-label="Jeda permainan"
                className="w-9 h-9 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#DCE5F2] flex items-center justify-center text-[#334155] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                <Pause className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={musicEnabled ? 'Matikan musik lo-fi' : 'Nyalakan musik lo-fi'}
                aria-pressed={musicEnabled}
                title={musicEnabled ? 'Musik Lo-fi aktif' : 'Musik Lo-fi mati'}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  musicEnabled
                    ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]'
                    : 'bg-[#F8FAFC] border-[#DCE5F2] text-[#64748B] hover:text-[#334155]'
                }`}
              >
                <Music className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Nyalakan efek suara' : 'Matikan efek suara'}
                title={muted ? 'Efek suara mati' : 'Efek suara aktif'}
                className="w-9 h-9 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#DCE5F2] flex items-center justify-center text-[#334155] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4 text-[#64748B]" /> : <Volume2 className="w-4 h-4 text-[#1D4ED8]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Clean segmented progress track */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-2.5 flex items-center gap-1.5" aria-label="Progres soal">
          {questions.map((q, idx) => {
            const rec = records[idx];
            const active = idx === currentIndex;
            let barClass = 'bg-[#E2E8F0]';
            if (rec) {
              barClass = rec.correct ? 'bg-[#059669]' : 'bg-[#DC2626]';
            } else if (active) {
              barClass = 'bg-[#1D4ED8]';
            }
            return (
              <div
                key={q.id}
                className={`h-2 flex-1 rounded-full transition-colors duration-200 ${barClass}`}
                title={`Soal ${idx + 1}: ${q.element}`}
              />
            );
          })}
        </div>
      </header>

      {/* Main Playfield */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div
          className={
            passage
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
              : 'max-w-[820px] mx-auto'
          }
        >
          {/* Always-visible Reading Passage Column for Bahasa Indonesia */}
          {passage && (
            <section className="lg:col-span-5 lg:sticky lg:top-[96px]">
              {/* Mobile collapsible toggle */}
              <button
                type="button"
                onClick={() => setMobilePassageOpen((prev) => !prev)}
                className="lg:hidden w-full mb-3 flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-[#DCE5F2] text-sm font-bold text-[#1E3A8A] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Teks Bacaan: {passage.title}</span>
                </span>
                {mobilePassageOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div className={mobilePassageOpen ? 'block' : 'hidden lg:block'}>
                <PassagePanel
                  passage={passage}
                  fontScale={passageFontScale}
                  onChangeFontScale={onChangePassageFontScale}
                />
              </div>
            </section>
          )}

          {/* Question Deck */}
          <section
            key={item.id + '-' + currentIndex}
            className={`${passage ? 'lg:col-span-7' : ''} animate-pop-in`}
          >
            <div className={`relative bg-white rounded-3xl border border-[#DCE5F2] p-5 sm:p-7 ${checked && !isCorrect ? 'animate-shake' : ''}`}>
              {/* Subtle XP pop + particle burst on correct answer */}
              {checked && isCorrect && lastAwardedXp !== null && (
                <div
                  key={burstKey}
                  className="pointer-events-none absolute top-4 right-6 z-20 flex flex-col items-center"
                  aria-hidden="true"
                >
                  <div className="relative">
                    {PARTICLES.map((p, idx) => (
                      <span
                        key={idx}
                        className="absolute left-0 top-0 w-2.5 h-2.5 rounded-full animate-particle"
                        style={
                          {
                            backgroundColor: p.color,
                            '--dx': p.dx,
                            '--dy': p.dy,
                            '--rot': p.rot,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                  </div>
                  <div className="animate-xp-float font-display font-bold text-base text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-xl whitespace-nowrap">
                    +{lastAwardedXp} XP{streak >= 2 ? ` · Streak ${streak}×` : ''}
                  </div>
                </div>
              )}

              {/* Per-question visual timer bar */}
              <div className="mb-4 flex items-center gap-3">
                <div className="flex-1 h-2 rounded-full bg-[#E2E8F0] overflow-hidden" aria-hidden="true">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      timedOut || timeUrgent
                        ? 'bg-[#DC2626]'
                        : timeWarn
                          ? 'bg-[#F59E0B]'
                          : 'bg-[#1D4ED8]'
                    }`}
                    style={{ width: `${timedOut ? 0 : timerPct}%` }}
                  />
                </div>
                <span
                  className={`font-mono text-xs font-bold tabular-nums whitespace-nowrap ${
                    timedOut || timeUrgent
                      ? 'text-[#DC2626]'
                      : timeWarn
                        ? 'text-[#B45309]'
                        : 'text-[#475569]'
                  }`}
                >
                  {timedOut ? 'Waktu habis' : `${formatTimer(timeRemaining)} / 02:30`}
                </span>
              </div>

              {/* Clean unboxed question metadata */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] font-semibold text-[#475569]">
                <span className="text-[#1D4ED8]">{item.subject}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <span>{item.element}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <span>{item.type === 'pg' ? 'Pilihan Ganda' : 'PGK Kategori'}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <span className="font-mono text-[#0F172A] tabular-nums">
                  Soal {currentIndex + 1}/{questions.length}
                </span>
              </div>

              {/* Question Prompt */}
              <h1 className="font-display text-xl sm:text-[23px] font-bold text-[#0F172A] leading-snug mt-3">
                {item.prompt}
              </h1>

              {/* Optional SVG Visual Diagram for Math */}
              {item.diagram && (
                <div className="mt-5 flex justify-center sm:justify-start">
                  <MathDiagram id={item.diagram} />
                </div>
              )}

              {/* Revealed Hint Callout */}
              {hintRevealed && !checked && (
                <div className="mt-5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex items-start gap-3 animate-pop-in">
                  <Lightbulb className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#92400E]">Petunjuk (Hint)</div>
                    <p className="text-sm font-medium text-[#78350F] mt-0.5 leading-relaxed m-0">
                      {item.hint}
                    </p>
                  </div>
                </div>
              )}

              {/* Answer Controls */}
              <div className="mt-6">
                {item.type === 'pg' ? (
                  <div className="space-y-3" role="radiogroup" aria-label="Pilihan jawaban">
                    {item.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const isPicked = selectedPg === idx;
                      const isRightOption = checked && idx === item.answerIndex;
                      const isWrongPicked = checked && isPicked && idx !== item.answerIndex;

                      let btnStyle =
                        'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#60A5FA] text-[#0F172A]';
                      let badgeStyle = 'bg-[#F1F5F9] text-[#334155]';

                      if (!checked && isPicked) {
                        btnStyle = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1E3A8A]';
                        badgeStyle = 'bg-[#1D4ED8] text-white';
                      } else if (isRightOption) {
                        btnStyle = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                        badgeStyle = 'bg-[#059669] text-white';
                      } else if (isWrongPicked) {
                        btnStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                        badgeStyle = 'bg-[#DC2626] text-white';
                      } else if (checked) {
                        btnStyle = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] opacity-75';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          role="radio"
                          aria-checked={isPicked}
                          disabled={checked}
                          onClick={() => onPickPg(idx)}
                          className={`btn-tactile w-full min-h-[58px] px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                            >
                              {letter}
                            </span>
                            <span className="text-[15.5px] sm:text-base font-semibold leading-snug">
                              {opt}
                            </span>
                          </div>
                          {isRightOption && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] shrink-0 whitespace-nowrap">
                              <CheckCircle2 className="w-5 h-5" />
                              <span className="hidden sm:inline">Benar</span>
                            </span>
                          )}
                          {isWrongPicked && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] shrink-0 whitespace-nowrap">
                              <XCircle className="w-5 h-5" />
                              <span className="hidden sm:inline">Salah</span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-3" aria-label="Pernyataan kategori">
                    {item.rows.map((rowText, rIdx) => {
                      const pickedVal = selectedPgk[rIdx] ?? null;
                      const correctVal = item.answerIndices[rIdx];
                      const rowCorrect = checked && pickedVal === correctVal;
                      const rowWrong = checked && pickedVal !== correctVal;

                      return (
                        <div
                          key={rIdx}
                          className={`rounded-2xl border p-4 transition-colors ${
                            rowCorrect
                              ? 'bg-[#ECFDF5]/60 border-[#6EE7B7]'
                              : rowWrong
                                ? 'bg-[#FEF2F2]/70 border-[#FCA5A5]'
                                : 'bg-[#F8FAFC] border-[#E2E8F0]'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-[15px] sm:text-[15.5px] font-semibold text-[#0F172A] leading-snug flex-1 m-0">
                              <span className="font-mono text-[#64748B] mr-1.5">{rIdx + 1}.</span>
                              {rowText}
                            </p>

                            <div className="flex items-center gap-2 shrink-0">
                              {item.labels.map((label, lIdx) => {
                                const active = pickedVal === lIdx;
                                const isKeyLabel = checked && correctVal === lIdx;

                                let style =
                                  'bg-white hover:bg-[#EFF6FF] border-[#CBD5E1] text-[#334155]';
                                if (!checked && active) {
                                  style =
                                    lIdx === 0
                                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                      : 'bg-[#0F172A] border-[#0F172A] text-white';
                                } else if (checked && active && lIdx === correctVal) {
                                  style = 'bg-[#059669] border-[#059669] text-white';
                                } else if (checked && active && lIdx !== correctVal) {
                                  style = 'bg-[#DC2626] border-[#DC2626] text-white';
                                } else if (isKeyLabel) {
                                  style = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                                } else if (checked) {
                                  style = 'bg-white border-[#E2E8F0] text-[#94A3B8]';
                                }

                                return (
                                  <button
                                    key={label}
                                    type="button"
                                    disabled={checked}
                                    aria-pressed={active}
                                    onClick={() => onPickPgk(rIdx, lIdx)}
                                    className={`btn-tactile min-h-[44px] px-4 rounded-xl border-2 text-sm font-bold cursor-pointer disabled:cursor-default whitespace-nowrap ${style}`}
                                  >
                                    {label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {checked && (
                            <div
                              className={`mt-2.5 flex items-center gap-1.5 text-xs font-bold ${
                                rowCorrect ? 'text-[#047857]' : 'text-[#B91C1C]'
                              }`}
                            >
                              {rowCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                                  <span>Tepat: {item.labels[correctVal]}</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 shrink-0" />
                                  <span>Seharusnya: {item.labels[correctVal]}</span>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Instant Feedback & Pembahasan */}
              {checked && (
                <div
                  className={`mt-6 rounded-2xl border p-4 sm:p-5 animate-pop-in ${
                    isCorrect
                      ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                      : 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-6 h-6 text-[#DC2626] shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-display font-bold text-lg">
                          {timedOut
                            ? 'Waktu Habis! Jawaban Terkunci'
                            : isCorrect
                              ? 'Tepat Sekali!'
                              : 'Belum Tepat'}
                        </span>
                        {timedOut && (
                          <span className="text-xs font-bold text-[#991B1B]">
                            · Dianggap salah
                          </span>
                        )}
                        {!timedOut && item.type === 'pgk' && !isCorrect && (
                          <span className="text-xs font-semibold tabular-nums">
                            ({pgkCorrectRows}/{item.rows.length} pernyataan benar)
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium mt-1 leading-relaxed text-[#0F172A]">
                        {item.explanation}
                      </p>

                      {item.explanationSteps.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-black/10">
                          <div className="text-xs font-bold text-[#334155] mb-1.5">Pembahasan singkat:</div>
                          <ol className="list-decimal pl-5 space-y-1 text-sm text-[#1E293B] leading-relaxed m-0">
                            {item.explanationSteps.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Special Aquarium Correction Note */}
              {checked && item.aquariumNote && (
                <div className="mt-3.5 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex items-start gap-3 animate-pop-in">
                  <Info className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold text-[#1E3A8A] leading-relaxed m-0">
                    {item.aquariumNote}
                  </p>
                </div>
              )}

              {/* Bottom action controls */}
              <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                {!checked ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={onUseHint}
                        disabled={hintRevealed || hintsRemaining <= 0}
                        title="Gunakan petunjuk soal (maksimal 3 per paket)"
                        className={`btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 font-bold text-sm cursor-pointer disabled:cursor-default whitespace-nowrap tabular-nums ${
                          hintRevealed
                            ? 'bg-[#FFFBEB] border-[#FCD34D] text-[#92400E]'
                            : hintsRemaining > 0
                              ? 'bg-[#FFFBEB] hover:bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                        }`}
                      >
                        <Lightbulb className="w-4 h-4 shrink-0" />
                        <span>
                          {hintRevealed
                            ? `Hint dibuka (${hintsRemaining})`
                            : hintsRemaining > 0
                              ? `Hint (${hintsRemaining})`
                              : 'Hint habis (0)'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={onResetCurrentSelection}
                        disabled={!hasAnySelection}
                        className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#475569] font-semibold text-sm disabled:opacity-45 cursor-pointer disabled:cursor-default whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset Pilihan</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      {!canCheck && (
                        <span className="text-xs font-semibold text-[#64748B] hidden sm:inline">
                          {item.type === 'pg' ? 'Pilih satu jawaban' : 'Lengkapi semua pernyataan'}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={onCheck}
                        disabled={!canCheck}
                        className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-base border-b-4 border-[#1E3A8A] disabled:opacity-45 disabled:border-b-0 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                      >
                        <span>Periksa Jawaban</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                      {timedOut && autoAdvanceIn !== null ? (
                        <span className="text-[#DC2626] font-bold">
                          Otomatis lanjut dalam {autoAdvanceIn} detik...
                        </span>
                      ) : (
                        <>
                          Tekan <kbd className="font-mono px-1.5 py-0.5 rounded bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A]">Enter</kbd> untuk lanjut
                        </>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={onNext}
                      className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white font-display font-bold text-base border-b-4 border-[#065F46] cursor-pointer whitespace-nowrap"
                    >
                      <span>{isLast ? 'Lihat Hasil' : 'Soal Berikutnya'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
