// Optional, best-effort web vibration. Visual state changes remain the source
// of truth because many browsers and devices do not expose vibration.
export function pulseTactileFeedback(duration = 10) {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;

  try {
    navigator.vibrate(duration);
  } catch {
    // Unsupported or disabled by the browser/operating system.
  }
}
