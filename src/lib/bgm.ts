import { clampVolume } from './audio'

/**
 * Gentle procedural background music for ECOCRAYON WORLD.
 * Synthesizes a soft, cheerful storybook pentatonic melody with Web Audio API
 * at a low, child-friendly volume (never overpowering SFX or voice).
 * Uses recursive `setTimeout` instead of `setInterval` so interval-only test
 * timers remain unaffected.
 */

// C major pentatonic lullaby/adventure motif (Hz): warm, playful, soothing.
const MELODY_NOTES: readonly (number | null)[] = [
  523.25, 659.25, 587.33, 523.25, 440.0, null, 392.0, null,
  440.0, 523.25, 587.33, 659.25, 587.33, null, null, null,
  659.25, 783.99, 659.25, 587.33, 523.25, null, 440.0, null,
  392.0, 440.0, 523.25, 587.33, 523.25, null, null, null,
]

const BASS_NOTES: readonly (number | null)[] = [
  261.63, null, null, null, 220.0, null, null, null,
  174.61, null, null, null, 196.0, null, null, null,
  261.63, null, null, null, 220.0, null, null, null,
  196.0, null, null, null, 261.63, null, null, null,
]

const STEP_MS = 340
/** Keep background music soft and gentle even at 100% slider volume. */
const MAX_BGM_GAIN = 0.042
const BGM_STORAGE_KEY = 'ecocrayon-bgm-enabled'

let ctx: AudioContext | null = null
let masterGain: GainNode | null = null
let timer: ReturnType<typeof setTimeout> | null = null
let stepIndex = 0
let playing = false
let ducked = false
let bgmEnabled = readStoredEnabled()
let currentSettings: { muted: boolean; volume: number } = { muted: false, volume: 0.8 }
const listeners = new Set<() => void>()

function readStoredEnabled(): boolean {
  try {
    const raw = globalThis.localStorage?.getItem(BGM_STORAGE_KEY)
    return raw === null ? true : raw !== '0'
  } catch {
    return true
  }
}

function notify(): void {
  for (const listener of listeners) listener()
}

export function isBgmEnabled(): boolean {
  return bgmEnabled
}

export function subscribeBgm(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function effectiveGain(): number {
  if (!bgmEnabled || currentSettings.muted) return 0
  const vol = clampVolume(currentSettings.volume)
  return vol * MAX_BGM_GAIN * (ducked ? 0.35 : 1)
}

function syncMasterGain(): void {
  if (!ctx || !masterGain) return
  const target = effectiveGain()
  try {
    masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08)
  } catch {
    masterGain.gain.value = target
  }
}

function playSoftNote(freq: number, duration: number, type: OscillatorType, weight: number): void {
  if (!ctx || !masterGain || ctx.state !== 'running') return
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, now)
  env.gain.setValueAtTime(0.0001, now)
  env.gain.linearRampToValueAtTime(weight, now + 0.03)
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  osc.connect(env)
  env.connect(masterGain)
  osc.onended = () => {
    try {
      osc.disconnect()
      env.disconnect()
    } catch {
      // Ignore already disconnected nodes.
    }
  }
  osc.start(now)
  osc.stop(now + duration + 0.03)
}

function scheduleStep(): void {
  if (!playing) return
  if (effectiveGain() > 0 && ctx && ctx.state === 'running') {
    const idx = stepIndex % MELODY_NOTES.length
    const melody = MELODY_NOTES[idx]
    const bass = BASS_NOTES[idx]
    if (melody != null) playSoftNote(melody, 0.42, 'triangle', 0.65)
    if (bass != null) playSoftNote(bass, 0.95, 'sine', 0.48)
    stepIndex = (stepIndex + 1) % MELODY_NOTES.length
  }
  timer = setTimeout(scheduleStep, STEP_MS)
}

/** Start gentle background music on a user gesture if allowed and unmuted. */
export function startBgm(settings: { muted: boolean; volume: number }): void {
  currentSettings = settings
  if (typeof AudioContext === 'undefined') return
  if (!bgmEnabled || settings.muted || clampVolume(settings.volume) === 0) {
    syncMasterGain()
    return
  }
  if (!ctx || ctx.state === 'closed') {
    try {
      ctx = new AudioContext()
      masterGain = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 1450
      masterGain.gain.value = effectiveGain()
      masterGain.connect(filter)
      filter.connect(ctx.destination)
    } catch {
      return
    }
  }
  if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
  syncMasterGain()
  if (!playing) {
    playing = true
    timer = setTimeout(scheduleStep, 180)
  }
}

export function updateBgmSettings(settings: { muted: boolean; volume: number }): void {
  currentSettings = settings
  syncMasterGain()
  if (bgmEnabled && !settings.muted && clampVolume(settings.volume) > 0 && ctx) {
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
    if (!playing) {
      playing = true
      timer = setTimeout(scheduleStep, 180)
    }
  }
}

export function setBgmEnabled(enabled: boolean, settings?: { muted: boolean; volume: number }): void {
  bgmEnabled = enabled
  try {
    globalThis.localStorage?.setItem(BGM_STORAGE_KEY, enabled ? '1' : '0')
  } catch {
    // Ignore storage errors in private mode.
  }
  if (settings) currentSettings = settings
  if (enabled) startBgm(currentSettings)
  else syncMasterGain()
  notify()
}

export function setBgmDucked(isDucked: boolean): void {
  ducked = isDucked
  syncMasterGain()
}

export function pauseBgm(): void {
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
  playing = false
  if (ctx && ctx.state === 'running') {
    void ctx.suspend().catch(() => {})
  }
}

export function stopBgmForTests(): void {
  pauseBgm()
  stepIndex = 0
  ducked = false
}
