export type SfxId =
  | 'click'
  | 'correct'
  | 'wrong'
  | 'harvest'
  | 'stamp'
  | 'ting'
  | 'jump'
  | 'beat'
  | 'fanfare'
  | 'pop'
  | 'footstep'
  | 'water'
  | 'stir'
  | 'door'

const tones = {
  click: { pitch: 540, seconds: 0.07, wave: 'triangle' as OscillatorType, gain: 0.12 },
  correct: { pitch: 880, seconds: 0.22, wave: 'sine' as OscillatorType, gain: 0.12 },
  wrong: { pitch: 350, seconds: 0.15, wave: 'triangle' as OscillatorType, gain: 0.12 },
  harvest: { pitch: 660, seconds: 0.25, wave: 'sine' as OscillatorType, gain: 0.12 },
  stamp: { pitch: 440, seconds: 0.11, wave: 'triangle' as OscillatorType, gain: 0.12 },
  ting: { pitch: 1046.5, seconds: 0.26, wave: 'sine' as OscillatorType, gain: 0.11 },
  jump: { pitch: 698.46, seconds: 0.16, wave: 'triangle' as OscillatorType, gain: 0.1 },
  beat: { pitch: 220, seconds: 0.1, wave: 'sine' as OscillatorType, gain: 0.12 },
  fanfare: { pitch: 987.77, seconds: 0.32, wave: 'sine' as OscillatorType, gain: 0.11 },
  pop: { pitch: 587.33, seconds: 0.08, wave: 'sine' as OscillatorType, gain: 0.09 },
  footstep: { pitch: 145, seconds: 0.055, wave: 'sine' as OscillatorType, gain: 0.045 },
  water: { pitch: 720, seconds: 0.14, wave: 'sine' as OscillatorType, gain: 0.085 },
  stir: { pitch: 280, seconds: 0.22, wave: 'triangle' as OscillatorType, gain: 0.075 },
  door: { pitch: 320, seconds: 0.11, wave: 'triangle' as OscillatorType, gain: 0.08 },
} satisfies Record<SfxId, { pitch: number; seconds: number; wave: OscillatorType; gain: number }>

let context: AudioContext | undefined

/** Non-finite settings are treated as silence. */
export function clampVolume(volume: number): number {
  return Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0
}

function connectSoftly(ctx: AudioContext, gainNode: GainNode): void {
  if (typeof ctx.createBiquadFilter === 'function') {
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1900
    gainNode.connect(filter)
    filter.connect(ctx.destination)
    return
  }
  gainNode.connect(ctx.destination)
}

function scheduleHarmonic(
  ctx: AudioContext,
  pitch: number,
  delay: number,
  seconds: number,
  level: number,
  wave: OscillatorType = 'sine',
): void {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  const start = ctx.currentTime + delay
  const end = start + seconds
  osc.type = wave
  osc.frequency.setValueAtTime(pitch, start)
  gain.gain.setValueAtTime(level, start)
  gain.gain.linearRampToValueAtTime(0, end)
  osc.connect(gain)
  connectSoftly(ctx, gain)
  osc.onended = () => gain.disconnect()
  osc.start(start)
  osc.stop(end)
}

/** Call from a user gesture to start or resume audio. */
export function playSfx(id: SfxId, settings: { muted: boolean; volume: number }): void {
  const volume = clampVolume(settings.volume)
  if (settings.muted || volume === 0 || typeof AudioContext === 'undefined') return
  if (context?.state !== 'running' && globalThis.navigator?.userActivation?.isActive === false) return

  if (!context || context.state === 'closed') {
    try {
      context = new AudioContext()
    } catch {
      return // Audio availability should not block the action that triggered it.
    }
  }
  if (context.state === 'suspended') void context.resume().catch(() => {})

  const { pitch, seconds, wave, gain: baseGain } = tones[id]
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const start = context.currentTime
  const end = start + seconds
  if ('type' in oscillator) oscillator.type = wave
  oscillator.frequency.setValueAtTime(pitch, start)
  if (id === 'footstep' && typeof oscillator.frequency.exponentialRampToValueAtTime === 'function') {
    oscillator.frequency.exponentialRampToValueAtTime(72, end)
  } else if (id === 'water' && typeof oscillator.frequency.exponentialRampToValueAtTime === 'function') {
    oscillator.frequency.exponentialRampToValueAtTime(1080, end)
  } else if (id === 'stir' && typeof oscillator.frequency.exponentialRampToValueAtTime === 'function') {
    oscillator.frequency.exponentialRampToValueAtTime(420, end)
  }
  gain.gain.setValueAtTime(baseGain * volume, start)
  gain.gain.linearRampToValueAtTime(0, end)
  oscillator.connect(gain)
  connectSoftly(context, gain)
  oscillator.onended = () => gain.disconnect()
  oscillator.start(start)
  oscillator.stop(end)

  // Warm natural secondary overtones for rich acoustic feedback (skipped on minimal test mocks).
  if (typeof context.createBiquadFilter === 'function') {
    if (id === 'harvest') {
      scheduleHarmonic(context, 880, 0.08, 0.2, 0.075 * volume)
      scheduleHarmonic(context, 1174.66, 0.16, 0.24, 0.06 * volume)
    } else if (id === 'water') {
      scheduleHarmonic(context, 920, 0.07, 0.12, 0.055 * volume)
    } else if (id === 'stir') {
      scheduleHarmonic(context, 340, 0.11, 0.18, 0.055 * volume, 'sine')
    } else if (id === 'fanfare') {
      scheduleHarmonic(context, 1318.5, 0.1, 0.28, 0.075 * volume)
      scheduleHarmonic(context, 1567.98, 0.2, 0.34, 0.065 * volume)
    }
  }
}
