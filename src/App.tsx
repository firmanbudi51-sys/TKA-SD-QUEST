import { useCallback, useEffect, useRef, useState } from 'react';
import { Home, Play, RotateCcw } from 'lucide-react';
import {
  GameModeId,
  MAX_HINTS_PER_SESSION,
  MODE_CONFIGS,
  QUESTION_TIME_LIMIT_SECONDS,
  Question,
} from './data/questions';
import {
  EDITIONS,
  EditionSelection,
  buildEditionQuestionList,
  getAutoEditionStatus,
} from './data/editions';
import {
  playCorrect,
  playGameOver,
  playHint,
  playSelect,
  playStart,
  playTap,
  playTimerTick,
  playVictory,
  playWrong,
  setLofiDucked,
  startLofiMusic,
  stopLofiMusic,
} from './utils/audio';
import {
  DEFAULT_PROGRESS,
  PlayerProgress,
  StudentRankEntry,
  calculateScore100,
  loadProgress,
  saveProgress,
  sortLeaderboard,
} from './utils/storage';
import { TitleScreen } from './components/TitleScreen';
import { PlayingScreen } from './components/PlayingScreen';
import { AnswerRecord, EndReason, ResultsScreen } from './components/ResultsScreen';
import { NameModal } from './components/NameModal';
import { RankModal } from './components/RankModal';
import { ResetConfirmModal } from './components/ResetConfirmModal';

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'RESULTS';

const AUTO_ADVANCE_SECONDS = 3;

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [selectedMode, setSelectedMode] = useState<GameModeId>('math');
  const [editionSelection, setEditionSelection] = useState<EditionSelection>('auto');
  const [autoStatus, setAutoStatus] = useState(() => getAutoEditionStatus());
  const [includeAquariumBonus, setIncludeAquariumBonus] = useState(true);

  const activeEditionId = editionSelection === 'auto' ? autoStatus.activeEditionId : editionSelection;
  const activeEditionLabel = EDITIONS[activeEditionId].shortLabel;

  const [showNameModal, setShowNameModal] = useState(false);
  const [startAfterAuth, setStartAfterAuth] = useState(false);
  const [showRankModal, setShowRankModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [wrongQuestions, setWrongQuestions] = useState<Question[]>([]);
  const [isRetrySession, setIsRetrySession] = useState(false);

  const [lives, setLives] = useState(4);
  const [maxLives, setMaxLives] = useState(4);
  const [xpEarned, setXpEarned] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreakInSession, setBestStreakInSession] = useState(0);

  // Per-question countdown (2 menit 30 detik = 150 detik)
  const [timeRemaining, setTimeRemaining] = useState(QUESTION_TIME_LIMIT_SECONDS);
  const [totalTimeSaved, setTotalTimeSaved] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const [autoAdvanceIn, setAutoAdvanceIn] = useState<number | null>(null);

  const [selectedPg, setSelectedPg] = useState<number | null>(null);
  const [selectedPgk, setSelectedPgk] = useState<(number | null)[]>([]);
  const [checked, setChecked] = useState(false);
  const [lastAwardedXp, setLastAwardedXp] = useState<number | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [hintsRemaining, setHintsRemaining] = useState(MAX_HINTS_PER_SESSION);
  const [hintRevealed, setHintRevealed] = useState(false);

  const [endReason, setEndReason] = useState<EndReason>('completed');
  const [isNewBest, setIsNewBest] = useState(false);
  const [currentEntryId, setCurrentEntryId] = useState<string | null>(null);

  // Normalized 0..100 exam score (100 when all answers are right)
  const correctCount = records.filter((r) => r.correct).length;
  const liveScore100 = calculateScore100(correctCount, questions.length);

  // Sync progress to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Keep 2-day auto-update edition status & countdown fresh every minute
  useEffect(() => {
    const id = window.setInterval(() => {
      setAutoStatus(getAutoEditionStatus());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const isModalOpen = showNameModal || showRankModal || showResetModal;

  const finishSession = useCallback(
    (reason: EndReason, finalTimeSavedValue?: number) => {
      const savedTotal = finalTimeSavedValue ?? totalTimeSaved;
      setEndReason(reason);
      setAutoAdvanceIn(null);
      setPhase('RESULTS');

      if (reason === 'completed') {
        playVictory(progress.muted);
      } else {
        playGameOver(progress.muted);
      }

      const finalCorrect = records.filter((r) => r.correct).length;
      const finalScore100 = calculateScore100(finalCorrect, questions.length);
      const prevModeBest = progress.bestScoreByMode[selectedMode] ?? -1;
      const beatBest = reason === 'completed' && !isRetrySession && finalScore100 > prevModeBest;
      setIsNewBest(beatBest);

      // Record student rank entry when not a retry subset and at least 1 question was answered
      const shouldRecordRank = !isRetrySession && records.length > 0;
      const entryId = shouldRecordRank
        ? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
        : null;
      setCurrentEntryId(entryId);

      setProgress((prev) => {
        let nextLeaderboard = prev.leaderboard;
        if (entryId) {
          const newEntry: StudentRankEntry = {
            id: entryId,
            name: prev.studentName.trim() || 'Siswa',
            className: prev.studentClass.trim() || undefined,
            mode: selectedMode,
            modeLabel: MODE_CONFIGS[selectedMode].shortTitle,
            score: finalScore100,
            correct: finalCorrect,
            total: questions.length,
            xpEarned,
            timeRemaining: savedTotal,
            timestamp: Date.now(),
          };
          nextLeaderboard = sortLeaderboard([...prev.leaderboard, newEntry]).slice(0, 25);
        }

        return {
          ...prev,
          totalXp: prev.totalXp + xpEarned,
          bestStreak: Math.max(prev.bestStreak, bestStreakInSession),
          sessionsCompleted: reason === 'completed' ? prev.sessionsCompleted + 1 : prev.sessionsCompleted,
          bestScoreByMode: beatBest
            ? { ...prev.bestScoreByMode, [selectedMode]: finalScore100 }
            : prev.bestScoreByMode,
          leaderboard: nextLeaderboard,
        };
      });
    },
    [
      bestStreakInSession,
      isRetrySession,
      progress.bestScoreByMode,
      progress.muted,
      questions.length,
      records,
      selectedMode,
      totalTimeSaved,
      xpEarned,
    ]
  );

  // Triggered when the 02:30 per-question timer expires while unanswered
  const handleQuestionTimeout = useCallback(() => {
    if (checked) return;
    const item = questions[currentIndex];
    if (!item) return;

    setChecked(true);
    setTimedOut(true);
    setAutoAdvanceIn(AUTO_ADVANCE_SECONDS);
    setStreak(0);
    setLastAwardedXp(null);
    setLives((prev) => Math.max(0, prev - 1));
    setWrongQuestions((prev) => [...prev, item]);
    setRecords((prev) => [
      ...prev,
      {
        question: item,
        correct: false,
        timedOut: true,
        partialMatches: item.type === 'pgk' ? 0 : undefined,
        totalRows: item.type === 'pgk' ? item.rows.length : undefined,
      },
    ]);
    playWrong(progress.muted);
  }, [checked, currentIndex, progress.muted, questions]);

  const timeoutRef = useRef(handleQuestionTimeout);
  useEffect(() => {
    timeoutRef.current = handleQuestionTimeout;
  }, [handleQuestionTimeout]);

  // Manage Lo-fi Chillhop background music lifecycle cleanly
  useEffect(() => {
    if (progress.musicEnabled && phase === 'PLAYING' && !isModalOpen) {
      startLofiMusic(false);
      setLofiDucked(false);
    } else if (progress.musicEnabled && (phase === 'PAUSED' || (phase === 'PLAYING' && isModalOpen))) {
      setLofiDucked(true);
    } else {
      stopLofiMusic();
    }
  }, [progress.musicEnabled, phase, isModalOpen]);

  // Clean up music on unmount
  useEffect(() => {
    return () => {
      stopLofiMusic();
    };
  }, []);

  // Per-question countdown interval (active while PLAYING, unanswered, no modal)
  useEffect(() => {
    if (phase !== 'PLAYING' || checked || isModalOpen) return;
    const id = window.setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          // Schedule timeout handler outside the state updater
          window.setTimeout(() => timeoutRef.current(), 0);
          return 0;
        }
        const next = prev - 1;
        if (next <= 10) {
          playTimerTick(progress.muted, next <= 5);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, checked, isModalOpen, currentIndex, progress.muted]);

  const handleNext = useCallback(() => {
    if (!checked) return;
    setAutoAdvanceIn(null);
    if (lives <= 0) {
      finishSession('out_of_lives', totalTimeSaved);
      return;
    }
    const nextIdx = currentIndex + 1;
    if (nextIdx >= questions.length) {
      finishSession('completed', totalTimeSaved);
      return;
    }
    playTap(progress.muted);
    const nextQ = questions[nextIdx];
    setCurrentIndex(nextIdx);
    setSelectedPg(null);
    setSelectedPgk(nextQ.type === 'pgk' ? new Array(nextQ.rows.length).fill(null) : []);
    setChecked(false);
    setTimedOut(false);
    setHintRevealed(false);
    setTimeRemaining(QUESTION_TIME_LIMIT_SECONDS);
    setLastAwardedXp(null);
  }, [checked, currentIndex, finishSession, lives, progress.muted, questions, totalTimeSaved]);

  const nextRef = useRef(handleNext);
  useEffect(() => {
    nextRef.current = handleNext;
  }, [handleNext]);

  // Auto-advance countdown after a question times out
  useEffect(() => {
    if (phase !== 'PLAYING' || !timedOut || autoAdvanceIn === null || isModalOpen) return;
    const id = window.setTimeout(() => {
      if (autoAdvanceIn <= 1) {
        nextRef.current();
      } else {
        setAutoAdvanceIn((prev) => (prev === null ? null : prev - 1));
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [phase, timedOut, autoAdvanceIn, isModalOpen]);

  const initSession = useCallback((list: Question[], mode: GameModeId, retry: boolean) => {
    const cfg = MODE_CONFIGS[mode];
    const sessionLives = retry ? Math.max(3, Math.min(5, list.length)) : cfg.lives;

    setQuestions(list);
    setCurrentIndex(0);
    setRecords([]);
    setWrongQuestions([]);
    setIsRetrySession(retry);
    setLives(sessionLives);
    setMaxLives(sessionLives);
    setXpEarned(0);
    setStreak(0);
    setBestStreakInSession(0);
    setTimeRemaining(QUESTION_TIME_LIMIT_SECONDS);
    setTotalTimeSaved(0);
    setTimedOut(false);
    setAutoAdvanceIn(null);
    setSelectedPg(null);
    setSelectedPgk(list[0]?.type === 'pgk' ? new Array(list[0].rows.length).fill(null) : []);
    setChecked(false);
    setHintsRemaining(MAX_HINTS_PER_SESSION);
    setHintRevealed(false);
    setLastAwardedXp(null);
    setIsNewBest(false);
    setCurrentEntryId(null);
    setPhase('PLAYING');
  }, []);

  const startSessionNow = useCallback(() => {
    playStart(progress.muted);
    const list = buildEditionQuestionList(activeEditionId, selectedMode, includeAquariumBonus);
    initSession(list, selectedMode, false);
  }, [activeEditionId, includeAquariumBonus, initSession, progress.muted, selectedMode]);

  const handleStartGame = useCallback(() => {
    if (!progress.studentName.trim() || !progress.tokenVerified) {
      playTap(progress.muted);
      setStartAfterAuth(true);
      setShowNameModal(true);
      return;
    }
    startSessionNow();
  }, [progress.muted, progress.studentName, progress.tokenVerified, startSessionNow]);

  const handleRetryWrong = useCallback(() => {
    if (wrongQuestions.length === 0) return;
    if (!progress.studentName.trim() || !progress.tokenVerified) {
      playTap(progress.muted);
      setStartAfterAuth(true);
      setShowNameModal(true);
      return;
    }
    playStart(progress.muted);
    initSession([...wrongQuestions], selectedMode, true);
  }, [initSession, progress.muted, progress.studentName, progress.tokenVerified, selectedMode, wrongQuestions]);

  const handleToggleMute = useCallback(() => {
    setProgress((prev) => ({ ...prev, muted: !prev.muted }));
  }, []);

  const handleToggleMusic = useCallback(() => {
    const nextEnabled = !progress.musicEnabled;
    if (nextEnabled) {
      startLofiMusic(phase !== 'PLAYING');
    } else {
      stopLofiMusic();
    }
    setProgress((prev) => ({ ...prev, musicEnabled: nextEnabled }));
  }, [phase, progress.musicEnabled]);

  const handleChangeFontScale = useCallback((next: number) => {
    setProgress((prev) => ({ ...prev, passageFontScale: next }));
  }, []);

  const handleSaveName = useCallback(
    (name: string, className: string, verified: boolean) => {
      playTap(progress.muted);
      setProgress((prev) => ({
        ...prev,
        studentName: name,
        studentClass: className,
        tokenVerified: prev.tokenVerified || verified,
        leaderboard: currentEntryId
          ? prev.leaderboard.map((e) =>
              e.id === currentEntryId ? { ...e, name, className: className || undefined } : e
            )
          : prev.leaderboard,
      }));
      const shouldLaunch = startAfterAuth;
      setStartAfterAuth(false);
      setShowNameModal(false);
      if (shouldLaunch) {
        startSessionNow();
      }
    },
    [currentEntryId, progress.muted, startAfterAuth, startSessionNow]
  );

  const handleResetAllData = useCallback(() => {
    playTap(progress.muted);
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      muted: prev.muted,
      musicEnabled: prev.musicEnabled,
      passageFontScale: prev.passageFontScale,
    }));
    setCurrentEntryId(null);
    setAutoAdvanceIn(null);
    setShowResetModal(false);
    setShowRankModal(false);
    setPhase('TITLE_MENU');
  }, [progress.muted]);

  const handleRestartCurrentSession = useCallback(() => {
    setShowResetModal(false);
    startSessionNow();
  }, [startSessionNow]);

  const handlePickPg = useCallback(
    (idx: number) => {
      if (checked) return;
      playSelect(progress.muted);
      setSelectedPg(idx);
    },
    [checked, progress.muted]
  );

  const handlePickPgk = useCallback(
    (rowIdx: number, labelIdx: number) => {
      if (checked) return;
      playSelect(progress.muted);
      setSelectedPgk((prev) => {
        const next = [...prev];
        next[rowIdx] = labelIdx;
        return next;
      });
    },
    [checked, progress.muted]
  );

  const handleUseHint = useCallback(() => {
    if (checked || hintRevealed || hintsRemaining <= 0) return;
    playHint(progress.muted);
    setHintsRemaining((prev) => Math.max(0, prev - 1));
    setHintRevealed(true);
  }, [checked, hintRevealed, hintsRemaining, progress.muted]);

  const handleResetCurrentSelection = useCallback(() => {
    if (checked) return;
    playTap(progress.muted);
    const current = questions[currentIndex];
    setSelectedPg(null);
    setSelectedPgk(current?.type === 'pgk' ? new Array(current.rows.length).fill(null) : []);
  }, [checked, currentIndex, progress.muted, questions]);

  const handleCheck = useCallback(() => {
    if (checked) return;
    const item = questions[currentIndex];
    if (!item) return;

    if (item.type === 'pg' && selectedPg === null) return;
    if (item.type === 'pgk' && (selectedPgk.length !== item.rows.length || selectedPgk.some((v) => v === null))) {
      return;
    }

    const correct =
      item.type === 'pg'
        ? selectedPg === item.answerIndex
        : item.answerIndices.every((ans, idx) => selectedPgk[idx] === ans);

    const partialMatches =
      item.type === 'pgk'
        ? item.answerIndices.reduce((sum, ans, idx) => sum + (selectedPgk[idx] === ans ? 1 : 0), 0)
        : undefined;

    setChecked(true);
    setTimedOut(false);
    setAutoAdvanceIn(null);
    // Accumulate remaining seconds saved on this question for ranking tie-breaker
    setTotalTimeSaved((prev) => prev + timeRemaining);
    setRecords((prev) => [
      ...prev,
      {
        question: item,
        correct,
        timedOut: false,
        partialMatches,
        totalRows: item.type === 'pgk' ? item.rows.length : undefined,
      },
    ]);

    if (correct) {
      const nextStreak = streak + 1;
      const bonus = nextStreak > 1 ? Math.min((nextStreak - 1) * 2, 10) : 0;
      const gainedXp = 15 + bonus * 2;
      setStreak(nextStreak);
      setBestStreakInSession((prev) => Math.max(prev, nextStreak));
      setXpEarned((prev) => prev + gainedXp);
      setLastAwardedXp(gainedXp);
      setBurstKey((prev) => prev + 1);
      playCorrect(progress.muted, nextStreak);
    } else {
      setStreak(0);
      setLastAwardedXp(null);
      setLives((prev) => Math.max(0, prev - 1));
      setWrongQuestions((prev) => [...prev, item]);
      playWrong(progress.muted);
    }
  }, [checked, currentIndex, progress.muted, questions, selectedPg, selectedPgk, streak, timeRemaining]);

  const handleBackToMenu = useCallback(() => {
    playTap(progress.muted);
    setAutoAdvanceIn(null);
    setPhase('TITLE_MENU');
  }, [progress.muted]);

  // Global keyboard shortcuts (disabled when typing in modals)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape') {
        if (showNameModal) {
          setStartAfterAuth(false);
          setShowNameModal(false);
          return;
        }
        if (showRankModal) {
          setShowRankModal(false);
          return;
        }
        if (showResetModal) {
          setShowResetModal(false);
          return;
        }
      }

      if (isModalOpen) return;

      const key = e.key.toLowerCase();

      if (key === 'm') {
        handleToggleMute();
        return;
      }

      if (phase === 'TITLE_MENU') {
        if (e.key === 'Enter' || e.key === ' ') {
          if (target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleStartGame();
        }
        return;
      }

      if (phase === 'PAUSED') {
        if (e.key === 'Escape' || key === 'p' || e.key === 'Enter') {
          e.preventDefault();
          playTap(progress.muted);
          setPhase('PLAYING');
        }
        return;
      }

      if (phase === 'PLAYING') {
        if (e.key === 'Escape' || key === 'p') {
          e.preventDefault();
          playTap(progress.muted);
          setPhase('PAUSED');
          return;
        }

        const item = questions[currentIndex];
        if (!item) return;

        if (key === 'h' && !checked) {
          e.preventDefault();
          handleUseHint();
          return;
        }

        if (!checked && item.type === 'pg') {
          const map: Record<string, number> = {
            a: 0, '1': 0,
            b: 1, '2': 1,
            c: 2, '3': 2,
            d: 3, '4': 3,
          };
          if (key in map && map[key] < item.options.length) {
            e.preventDefault();
            handlePickPg(map[key]);
            return;
          }
        }

        if (e.key === 'Enter') {
          if (target?.tagName === 'BUTTON' && !checked) return;
          e.preventDefault();
          if (checked) {
            handleNext();
          } else {
            handleCheck();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    checked,
    currentIndex,
    handleCheck,
    handleNext,
    handlePickPg,
    handleStartGame,
    handleToggleMute,
    handleUseHint,
    isModalOpen,
    phase,
    progress.muted,
    questions,
    showNameModal,
    showRankModal,
    showResetModal,
  ]);

  return (
    <>
      {phase === 'TITLE_MENU' && (
        <TitleScreen
          selectedMode={selectedMode}
          onSelectMode={(m) => {
            playSelect(progress.muted);
            setSelectedMode(m);
          }}
          editionSelection={editionSelection}
          onSelectEdition={(ed) => {
            playSelect(progress.muted);
            setEditionSelection(ed);
          }}
          autoStatus={autoStatus}
          includeAquariumBonus={includeAquariumBonus}
          onToggleAquariumBonus={() => {
            playTap(progress.muted);
            setIncludeAquariumBonus((prev) => !prev);
          }}
          onStart={handleStartGame}
          progress={progress}
          onToggleMute={handleToggleMute}
          onToggleMusic={handleToggleMusic}
          onOpenNameModal={() => {
            playTap(progress.muted);
            setShowNameModal(true);
          }}
          onOpenRankModal={() => {
            playTap(progress.muted);
            setShowRankModal(true);
          }}
          onOpenResetModal={() => {
            playTap(progress.muted);
            setShowResetModal(true);
          }}
        />
      )}

      {phase === 'RESULTS' && (
        <ResultsScreen
          mode={selectedMode}
          editionLabel={activeEditionLabel}
          endReason={endReason}
          studentName={progress.studentName}
          studentClass={progress.studentClass}
          score={liveScore100}
          totalQuestions={questions.length}
          xpEarned={xpEarned}
          bestStreakInSession={bestStreakInSession}
          timeRemaining={totalTimeSaved}
          records={records}
          wrongQuestions={wrongQuestions}
          leaderboard={progress.leaderboard}
          currentEntryId={currentEntryId}
          isRetrySession={isRetrySession}
          isNewBest={isNewBest}
          onRetryWrong={handleRetryWrong}
          onPlayAgain={handleStartGame}
          onBackToMenu={handleBackToMenu}
          onOpenNameModal={() => {
            playTap(progress.muted);
            setShowNameModal(true);
          }}
          onOpenResetModal={() => {
            playTap(progress.muted);
            setShowResetModal(true);
          }}
        />
      )}

      {(phase === 'PLAYING' || phase === 'PAUSED') && (
        <PlayingScreen
          modeTitle={MODE_CONFIGS[selectedMode].title}
          editionLabel={activeEditionLabel}
          isRetrySession={isRetrySession}
          questions={questions}
          currentIndex={currentIndex}
          records={records}
          lives={lives}
          maxLives={maxLives}
          score={liveScore100}
          streak={streak}
          timeRemaining={timeRemaining}
          questionTimeLimit={QUESTION_TIME_LIMIT_SECONDS}
          timedOut={timedOut}
          autoAdvanceIn={autoAdvanceIn}
          muted={progress.muted}
          musicEnabled={progress.musicEnabled}
          studentName={progress.studentName}
          selectedPg={selectedPg}
          selectedPgk={selectedPgk}
          checked={checked}
          lastAwardedXp={lastAwardedXp}
          burstKey={burstKey}
          hintsRemaining={hintsRemaining}
          hintRevealed={hintRevealed}
          passageFontScale={progress.passageFontScale}
          onChangePassageFontScale={handleChangeFontScale}
          onPickPg={handlePickPg}
          onPickPgk={handlePickPgk}
          onUseHint={handleUseHint}
          onResetCurrentSelection={handleResetCurrentSelection}
          onCheck={handleCheck}
          onNext={handleNext}
          onPause={() => {
            playTap(progress.muted);
            setPhase('PAUSED');
          }}
          onToggleMute={handleToggleMute}
          onToggleMusic={handleToggleMusic}
          onOpenNameModal={() => {
            playTap(progress.muted);
            setShowNameModal(true);
          }}
          onOpenResetModal={() => {
            playTap(progress.muted);
            setShowResetModal(true);
          }}
          onBackToMenu={() => {
            playTap(progress.muted);
            setPhase('PAUSED');
          }}
        />
      )}

      {/* Pause Modal */}
      {phase === 'PAUSED' && (
        <div
          className="fixed inset-0 z-40 bg-[#0F172A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Permainan dijeda"
        >
          <div className="w-full max-w-[380px] bg-white rounded-3xl border border-[#DCE5F2] p-6 animate-pop-in text-center">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">Permainan Dijeda</h2>
            <p className="text-sm text-[#475569] mt-1.5 tabular-nums">
              Soal {currentIndex + 1}/{questions.length} <span aria-hidden="true" className="mx-1">·</span> Poin{' '}
              {liveScore100}/100 <span aria-hidden="true" className="mx-1">·</span> Nyawa {lives}/{maxLives}
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playTap(progress.muted);
                  setPhase('PLAYING');
                }}
                className="btn-tactile w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-base border-b-4 border-[#1E3A8A] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Lanjutkan</span>
              </button>

              <button
                type="button"
                onClick={startSessionNow}
                className="btn-tactile w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Sesi dari Awal</span>
              </button>

              <button
                type="button"
                onClick={handleBackToMenu}
                className="btn-tactile w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#334155] font-semibold text-sm cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Kembali ke Menu</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Name, Rank, and Reset Modals */}
      {showNameModal && (
        <NameModal
          initialName={progress.studentName}
          initialClass={progress.studentClass}
          tokenVerified={progress.tokenVerified}
          startAfterSave={startAfterAuth}
          onSave={handleSaveName}
          onClose={() => {
            setStartAfterAuth(false);
            setShowNameModal(false);
          }}
        />
      )}

      {showRankModal && (
        <RankModal
          entries={progress.leaderboard}
          onClose={() => setShowRankModal(false)}
          onRequestReset={() => setShowResetModal(true)}
        />
      )}

      {showResetModal && (
        <ResetConfirmModal
          inGame={phase === 'PLAYING' || phase === 'PAUSED'}
          onRestartSession={handleRestartCurrentSession}
          onResetAllData={handleResetAllData}
          onClose={() => setShowResetModal(false)}
        />
      )}
    </>
  );
}
