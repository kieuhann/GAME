/**
 * Safe Web Speech API helper for interactive storytelling, English vocabulary,
 * and Veggie Music narration. Gracefully no-ops when unsupported or muted.
 */
export function speakText(
  text: string,
  lang: 'vi-VN' | 'en-US',
  settings: { muted: boolean; volume: number },
  rate = 0.94,
): boolean {
  if (settings.muted || settings.volume <= 0) return false
  const synth = globalThis.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false
  try {
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = rate
    utterance.pitch = lang === 'vi-VN' ? 1.08 : 1.04
    utterance.volume = Math.min(1, Math.max(0.1, settings.volume))
    synth.speak(utterance)
    return true
  } catch {
    return false
  }
}

export function stopSpeech(): void {
  try {
    globalThis.speechSynthesis?.cancel()
  } catch {
    // Ignore unavailable speech synthesis.
  }
}
