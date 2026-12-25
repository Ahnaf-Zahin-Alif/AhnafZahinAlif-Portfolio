/**
 * Pure Web Audio API tactile UI sound feedback.
 * Starts muted and only initializes AudioContext after explicit user interaction.
 */
export function createSoundController(buttonEl, labelEl) {
  let enabled = false;
  let audioCtx = null;

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ensureContext() {
    if (!audioCtx && typeof window !== "undefined") {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) {
        audioCtx = new AudioCtor();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq = 440, duration = 0.055, gainPeak = 0.035) {
    if (!enabled || reducedMotion()) return;
    ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function updateUI() {
    buttonEl.setAttribute("aria-pressed", String(enabled));
    if (labelEl) {
      labelEl.textContent = enabled ? "SFX ON" : "SFX OFF";
    }
  }

  buttonEl.addEventListener("click", () => {
    enabled = !enabled;
    updateUI();
    if (enabled) {
      playTone(580, 0.07, 0.04);
    }
  });

  updateUI();

  return {
    playClick: () => playTone(380, 0.04, 0.025),
    playStep: () => playTone(520, 0.045, 0.02),
    isEnabled: () => enabled,
  };
}
