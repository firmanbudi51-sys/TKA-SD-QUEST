import {
  BONUS_AQUARIUM_QUESTION,
  GameModeId,
  INDO_QUESTIONS,
  MATH_QUESTIONS,
  PASSAGES,
  Question,
  ReadingPassage,
} from './questions';
import {
  EDITION_2_INDO,
  EDITION_2_MATH,
  EDITION_3_INDO,
  EDITION_3_MATH,
  EXTRA_PASSAGES,
} from './extraEditions';

export type EditionKey = 'ed1' | 'ed2' | 'ed3';
export type EditionSelection = 'auto' | EditionKey;

export interface EditionMeta {
  id: EditionKey;
  shortLabel: string;
  title: string;
  math: Question[];
  indo: Question[];
}

// Unified lookup for all passages across every 2-day edition
export const ALL_PASSAGES: Record<string, ReadingPassage> = {
  ...PASSAGES,
  ...EXTRA_PASSAGES,
};

export const EDITIONS: Record<EditionKey, EditionMeta> = {
  ed1: {
    id: 'ed1',
    shortLabel: 'Edisi 1',
    title: 'Edisi 1 · Paket Utama PDF',
    math: MATH_QUESTIONS,
    indo: INDO_QUESTIONS,
  },
  ed2: {
    id: 'ed2',
    shortLabel: 'Edisi 2',
    title: 'Edisi 2 · Sains & Skala',
    math: EDITION_2_MATH,
    indo: EDITION_2_INDO,
  },
  ed3: {
    id: 'ed3',
    shortLabel: 'Edisi 3',
    title: 'Edisi 3 · Diskon & Alam',
    math: EDITION_3_MATH,
    indo: EDITION_3_INDO,
  },
};

export const EDITION_ORDER: EditionKey[] = ['ed1', 'ed2', 'ed3'];

// 2-day rotation anchored to WIB (UTC+7) midnight
const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
// Anchor on 2026-12-19 00:00 WIB so today starts cleanly on Edisi 2 (fresh update!) or cycle index 0
const EPOCH_ANCHOR_MS = Date.UTC(2026, 11, 17, 17, 0, 0); // 2026-12-18 00:00 WIB

export interface AutoEditionStatus {
  cycleNumber: number;
  activeEditionId: EditionKey;
  nextUpdateAtMs: number;
  msUntilNextUpdate: number;
  countdownText: string;
  dateRangeLabel: string;
}

function formatIdDate(ms: number): string {
  const d = new Date(ms + WIB_OFFSET_MS);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]}`;
}

export function getAutoEditionStatus(nowMs = Date.now()): AutoEditionStatus {
  const diff = Math.max(0, nowMs - EPOCH_ANCHOR_MS);
  const cycleIndex = Math.floor(diff / TWO_DAYS_MS);
  const activeEditionId = EDITION_ORDER[cycleIndex % EDITION_ORDER.length];
  const periodStartMs = EPOCH_ANCHOR_MS + cycleIndex * TWO_DAYS_MS;
  const nextUpdateAtMs = periodStartMs + TWO_DAYS_MS;
  const msUntilNextUpdate = Math.max(0, nextUpdateAtMs - nowMs);

  const totalHours = Math.floor(msUntilNextUpdate / (60 * 60 * 1000));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const mins = Math.floor((msUntilNextUpdate % (60 * 60 * 1000)) / (60 * 1000));

  const countdownText =
    days > 0
      ? `${days} hari ${hours} jam`
      : hours > 0
        ? `${hours} jam ${mins} mnt`
        : `${Math.max(1, mins)} menit`;

  const dateRangeLabel = `${formatIdDate(periodStartMs)}–${formatIdDate(nextUpdateAtMs - 1000)}`;

  return {
    cycleNumber: cycleIndex + 1,
    activeEditionId,
    nextUpdateAtMs,
    msUntilNextUpdate,
    countdownText,
    dateRangeLabel,
  };
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildEditionQuestionList(
  editionId: EditionKey,
  mode: GameModeId,
  includeAquariumBonus: boolean
): Question[] {
  const meta = EDITIONS[editionId];
  if (mode === 'math') {
    return includeAquariumBonus ? [...meta.math, BONUS_AQUARIUM_QUESTION] : [...meta.math];
  }
  if (mode === 'indo') {
    return [...meta.indo];
  }
  if (mode === 'mixed') {
    const base = [...meta.math, ...meta.indo];
    return includeAquariumBonus ? [...base, BONUS_AQUARIUM_QUESTION] : base;
  }
  // Quick mode: 3 Math (1 PGK + 2 PG) and 2 Indo (1 PGK + 1 PG) from active edition
  const mathPg = shuffle(meta.math.filter((q) => q.type === 'pg'));
  const mathPgk = shuffle(
    includeAquariumBonus
      ? [...meta.math.filter((q) => q.type === 'pgk'), BONUS_AQUARIUM_QUESTION]
      : meta.math.filter((q) => q.type === 'pgk')
  );
  const indoPg = shuffle(meta.indo.filter((q) => q.type === 'pg'));
  const indoPgk = shuffle(meta.indo.filter((q) => q.type === 'pgk'));

  return [mathPg[0], mathPgk[0], indoPg[0], mathPg[1], indoPgk[0]];
}
