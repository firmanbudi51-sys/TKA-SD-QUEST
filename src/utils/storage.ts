import { GameModeId } from '../data/questions';

export interface StudentRankEntry {
  id: string;
  name: string;
  className?: string;
  mode: GameModeId;
  modeLabel: string;
  score: number; // 0 to 100
  correct: number;
  total: number;
  xpEarned: number;
  timeRemaining: number;
  timestamp: number;
}

export interface PlayerProgress {
  studentName: string;
  studentClass: string;
  tokenVerified: boolean;
  totalXp: number;
  bestStreak: number;
  sessionsCompleted: number;
  bestScoreByMode: Partial<Record<GameModeId, number>>;
  leaderboard: StudentRankEntry[];
  muted: boolean;
  musicEnabled: boolean;
  passageFontScale: number; // 0 = normal, 1 = large, 2 = xl
}

const STORAGE_KEY = 'tka_sd_quest_progress_v2';

export const DEFAULT_PROGRESS: PlayerProgress = {
  studentName: '',
  studentClass: '',
  tokenVerified: false,
  totalXp: 0,
  bestStreak: 0,
  sessionsCompleted: 0,
  bestScoreByMode: {},
  leaderboard: [],
  muted: false,
  musicEnabled: true,
  passageFontScale: 0,
};

export function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('tka_sd_quest_progress_v1');
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      studentClass: typeof parsed.studentClass === 'string' ? parsed.studentClass : '',
      tokenVerified: Boolean(parsed.tokenVerified),
      totalXp: typeof parsed.totalXp === 'number' ? parsed.totalXp : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      sessionsCompleted: typeof parsed.sessionsCompleted === 'number' ? parsed.sessionsCompleted : 0,
      bestScoreByMode:
        parsed.bestScoreByMode && typeof parsed.bestScoreByMode === 'object' ? parsed.bestScoreByMode : {},
      leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : [],
      muted: Boolean(parsed.muted),
      musicEnabled: parsed.musicEnabled !== undefined ? Boolean(parsed.musicEnabled) : true,
      passageFontScale:
        typeof parsed.passageFontScale === 'number' ? Math.max(0, Math.min(2, parsed.passageFontScale)) : 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode issues
  }
}

export function sortLeaderboard(entries: StudentRankEntry[]): StudentRankEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.timeRemaining !== a.timeRemaining) return b.timeRemaining - a.timeRemaining;
    if (b.xpEarned !== a.xpEarned) return b.xpEarned - a.xpEarned;
    return b.timestamp - a.timestamp;
  });
}

export function calculateScore100(correctCount: number, totalQuestions: number): number {
  if (totalQuestions <= 0) return 0;
  if (correctCount >= totalQuestions) return 100;
  return Math.round((correctCount / totalQuestions) * 100);
}

export function getLevelInfo(totalXp: number): {
  level: number;
  title: string;
  currentXp: number;
  nextLevelXp: number;
} {
  const perLevel = 150;
  const level = Math.floor(totalXp / perLevel) + 1;
  const currentXp = totalXp % perLevel;
  const titles = [
    'Penjelajah Pemula',
    'Pejuang Bilangan',
    'Sahabat Bacaan',
    'Detektif Logika',
    'Bintang Kelas',
    'Juara TKA SD',
  ];
  const title = titles[Math.min(level - 1, titles.length - 1)];
  return { level, title, currentXp, nextLevelXp: perLevel };
}
