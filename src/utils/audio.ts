// Procedural Web Audio API Lo-fi Chillhop Music Engine + Free Study Game Sound Effects
// 100% browser-synthesized: zero external files, zero copyright risk, instant playback.

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

// Lo-fi engine state
let musicPlaying = false;
let musicTimerId: number | null = null;
let musicMasterGain: GainNode | null = null;
let musicLowpass: BiquadFilterNode | null = null;
let vinylSource: AudioBufferSourceNode | null = null;
let vinylGain: GainNode | null = null;
let currentStep = 0; // 16 eighth-note/quarter-note steps across 4 bars

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function playTone(
  freq: number,
  duration: number,
  startOffset = 0,
  volume = 0.08,
  type: OscillatorType = 'triangle'
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// ---------- Lo-fi Chillhop Beat Scheduler (~74 BPM) ----------

// Nostalgic warm Rhodes progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

const BASS_NOTES = [87.31, 82.41, 73.42, 65.41]; // F2, E2, D2, C2

// Gentle chillhop melody droplets played sparsely for study calm
const MELODY_PATTERN: Record<number, number> = {
  2: 523.25, // C5
  5: 440.0,  // A4
  10: 493.88, // B4
  14: 392.0, // G4
  19: 440.0, // A4
  22: 349.23, // F4
  26: 392.0, // G4
  30: 329.63, // E4
};

function ensureMusicBus(ctx: AudioContext): { gain: GainNode; filter: BiquadFilterNode } {
  if (!musicMasterGain || !musicLowpass) {
    musicLowpass = ctx.createBiquadFilter();
    musicLowpass.type = 'lowpass';
    musicLowpass.frequency.setValueAtTime(1450, ctx.currentTime);
    musicLowpass.Q.setValueAtTime(0.7, ctx.currentTime);

    musicMasterGain = ctx.createGain();
    musicMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    musicLowpass.connect(musicMasterGain);
    musicMasterGain.connect(ctx.destination);
  }
  return { gain: musicMasterGain, filter: musicLowpass };
}

function startVinylBed(ctx: AudioContext, dest: AudioNode) {
  stopVinylBed();
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  // Sparse tiny dust pops for subtle vinyl warmth
  for (let i = 0; i < len; i++) {
    const r = Math.random();
    if (r > 0.9985) {
      data[i] = (Math.random() * 2 - 1) * 0.35;
    } else if (r > 0.995) {
      data[i] = (Math.random() * 2 - 1) * 0.08;
    } else {
      data[i] = (Math.random() * 2 - 1) * 0.01;
    }
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  const hp = ctx.createBiquadFilter();
  hp.type = 'bandpass';
  hp.frequency.setValueAtTime(2200, ctx.currentTime);
  hp.Q.setValueAtTime(0.9, ctx.currentTime);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.045, ctx.currentTime);

  src.connect(hp);
  hp.connect(g);
  g.connect(dest);
  src.start();

  vinylSource = src;
  vinylGain = g;
}

function stopVinylBed() {
  if (vinylSource) {
    try {
      vinylSource.stop();
    } catch {
      // Ignore already stopped
    }
    vinylSource.disconnect();
    vinylSource = null;
  }
  if (vinylGain) {
    vinylGain.disconnect();
    vinylGain = null;
  }
}

function scheduleKick(ctx: AudioContext, dest: AudioNode, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(118, time);
  osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);

  gain.gain.setValueAtTime(0.28, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + 0.26);
}

function scheduleSnare(ctx: AudioContext, dest: AudioNode, time: number) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1200, time);
  bp.Q.setValueAtTime(0.9, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.11, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);

  src.connect(bp);
  bp.connect(gain);
  gain.connect(dest);
  src.start(time);
  src.stop(time + 0.15);
}

function scheduleHat(ctx: AudioContext, dest: AudioNode, time: number, accent: boolean) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(5200, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(accent ? 0.045 : 0.025, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

  src.connect(hp);
  hp.connect(gain);
  gain.connect(dest);
  src.start(time);
  src.stop(time + 0.055);
}

function scheduleRhodesChord(ctx: AudioContext, dest: AudioNode, freqs: number[], time: number, dur: number) {
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    // Subtle detune for lush warm tape wobble
    const detune = (idx % 2 === 0 ? -4 : 4);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, time);
    osc.detune.setValueAtTime(detune, time);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(f * 2, time);
    osc2.detune.setValueAtTime(-detune, time);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.08, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.055, time + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(dest);

    osc.start(time + idx * 0.015);
    osc2.start(time + idx * 0.015);
    osc.stop(time + dur + 0.05);
    osc2.stop(time + dur + 0.05);
  });
}

function scheduleBass(ctx: AudioContext, dest: AudioNode, freq: number, time: number, dur: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, time);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.16, time + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.04);
}

function schedulePluck(ctx: AudioContext, dest: AudioNode, freq: number, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, time);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.048, time + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.72);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + 0.76);
}

const EIGHTH_NOTE_MS = 405; // ~74 BPM chillhop feel (1 beat = 810ms)

function tickLofiStep() {
  if (!musicPlaying) return;
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;
  const { filter } = ensureMusicBus(ctx);

  const stepInLoop = currentStep % 32; // 4 bars × 8 eighth-notes
  const bar = Math.floor(stepInLoop / 8);
  const beatStep = stepInLoop % 8;
  // Subtle chillhop swing on off-beats
  const swingOffset = beatStep % 2 === 1 ? 0.045 : 0;
  const t = ctx.currentTime + 0.02 + swingOffset;

  // Chord & bass on downbeat of each bar (and warm soft re-strike on beat 3.5 occasionally)
  if (beatStep === 0) {
    scheduleRhodesChord(ctx, filter, CHORDS[bar], t, (EIGHTH_NOTE_MS * 8) / 1000);
    scheduleBass(ctx, filter, BASS_NOTES[bar], t, 1.45);
  }
  if (beatStep === 5) {
    scheduleBass(ctx, filter, BASS_NOTES[bar] * 1.5, t, 0.55); // subtle fifth bounce
  }

  // Lo-fi Kick pattern: beat 1, soft ghost on 2.5 or 3.5
  if (beatStep === 0 || (bar % 2 === 0 && beatStep === 5) || (bar % 2 === 1 && beatStep === 3)) {
    scheduleKick(ctx, filter, t);
  }

  // Dusty brushed snare on beats 2 & 4
  if (beatStep === 2 || beatStep === 6) {
    scheduleSnare(ctx, filter, t);
  }

  // Swung closed hi-hats on every eighth note
  scheduleHat(ctx, filter, t, beatStep % 2 === 0);

  // Sparse gentle melody pluck
  const mel = MELODY_PATTERN[stepInLoop];
  if (mel) {
    schedulePluck(ctx, filter, mel, t);
  }

  currentStep += 1;
}

export function startLofiMusic(ducked = false) {
  const ctx = getCtx();
  if (!ctx) return;
  const { gain, filter } = ensureMusicBus(ctx);

  const targetVol = ducked ? 0.22 : 0.44;
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(targetVol, ctx.currentTime, 0.25);

  if (musicPlaying) return;
  musicPlaying = true;
  currentStep = 0;
  startVinylBed(ctx, filter);
  tickLofiStep();
  musicTimerId = window.setInterval(tickLofiStep, EIGHTH_NOTE_MS);
}

export function setLofiDucked(ducked: boolean) {
  if (!musicPlaying || !audioCtx || !musicMasterGain) return;
  const targetVol = ducked ? 0.18 : 0.44;
  musicMasterGain.gain.cancelScheduledValues(audioCtx.currentTime);
  musicMasterGain.gain.setTargetAtTime(targetVol, audioCtx.currentTime, 0.22);
}

export function stopLofiMusic() {
  musicPlaying = false;
  if (musicTimerId !== null) {
    window.clearInterval(musicTimerId);
    musicTimerId = null;
  }
  stopVinylBed();
  if (audioCtx && musicMasterGain) {
    musicMasterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    musicMasterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.12);
  }
}

// ---------- Sound Effects (SFX) ----------

export function playTap(muted: boolean) {
  if (muted) return;
  playTone(520, 0.07, 0, 0.048, 'sine');
}

export function playSelect(muted: boolean) {
  if (muted) return;
  playTone(620, 0.065, 0, 0.045, 'triangle');
  playTone(930, 0.05, 0.015, 0.018, 'sine');
}

export function playCorrect(muted: boolean, streak: number) {
  if (muted) return;
  const boost = Math.min(streak - 1, 4) * 35;
  playTone(523.25 + boost, 0.16, 0, 0.085, 'triangle');
  playTone(659.25 + boost, 0.18, 0.075, 0.09, 'triangle');
  if (streak >= 2) {
    playTone(783.99 + boost, 0.26, 0.15, 0.095, 'sine');
    playTone(1046.5 + boost, 0.22, 0.22, 0.065, 'triangle');
  }
}

export function playWrong(muted: boolean) {
  if (muted) return;
  playTone(260, 0.16, 0, 0.07, 'sawtooth');
  playTone(207.65, 0.24, 0.11, 0.065, 'triangle');
}

export function playStart(muted: boolean) {
  if (muted) return;
  playTone(440, 0.12, 0, 0.065, 'triangle');
  playTone(554.37, 0.12, 0.07, 0.07, 'triangle');
  playTone(659.25, 0.22, 0.14, 0.08, 'triangle');
}

export function playVictory(muted: boolean) {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, i === notes.length - 1 ? 0.48 : 0.17, i * 0.095, 0.09, 'triangle');
  });
}

export function playGameOver(muted: boolean) {
  if (muted) return;
  const notes = [392, 349.23, 329.63, 261.63];
  notes.forEach((n, i) => {
    playTone(n, i === notes.length - 1 ? 0.36 : 0.15, i * 0.12, 0.065, 'triangle');
  });
}

export function playHint(muted: boolean) {
  if (muted) return;
  playTone(698.46, 0.12, 0, 0.068, 'sine');
  playTone(880, 0.18, 0.08, 0.068, 'triangle');
  playTone(1174.66, 0.2, 0.16, 0.042, 'sine');
}

export function playTimerTick(muted: boolean, urgent: boolean) {
  if (muted) return;
  playTone(urgent ? 880 : 660, 0.045, 0, urgent ? 0.055 : 0.032, 'sine');
}
