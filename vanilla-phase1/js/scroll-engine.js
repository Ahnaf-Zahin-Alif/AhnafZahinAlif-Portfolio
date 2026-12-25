/**
 * Scroll-driven sticky stage engine with smooth spring/lerp interpolation.
 * Respects prefers-reduced-motion: reduce.
 */
export function createScrollEngine({ onFrame, onWorkbenchStep }) {
  const tracks = Array.from(document.querySelectorAll("[data-stage]"));
  const stagePctEls = new Map();

  document.querySelectorAll("[data-stage-pct]").forEach((el) => {
    stagePctEls.set(el.dataset.stagePct, el);
  });

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let targetGlobal = 0;
  let currentGlobal = 0;
  const stageProgress = new Map();
  let lastWorkbenchIdx = -1;
  let rafId = null;

  function clamp01(value) {
    return Math.max(0, Math.min(1, value));
  }

  function computeRawTargets() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    targetGlobal = clamp01(window.scrollY / maxScroll);

    const viewportH = window.innerHeight;
    let activeStage = tracks[0];

    for (const el of tracks) {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - viewportH);
      const rawStage = el.classList.contains("scroll-track")
        ? clamp01(-rect.top / scrollable)
        : clamp01((viewportH - rect.top) / (viewportH + el.offsetHeight));

      const id = el.dataset.stage;
      const prev = stageProgress.get(id) ?? rawStage;
      const next = mediaQuery.matches ? rawStage : prev + (rawStage - prev) * 0.16;
      stageProgress.set(id, next);

      el.style.setProperty("--p", next.toFixed(4));
      const pctNode = stagePctEls.get(id);
      if (pctNode) {
        pctNode.textContent = `${String(Math.round(next * 100)).padStart(2, "0")}%`;
      }

      if (rect.top <= viewportH * 0.42 && rect.bottom > viewportH * 0.2) {
        activeStage = el;
      }
    }

    return activeStage;
  }

  function tick() {
    const activeStage = computeRawTargets();
    currentGlobal = mediaQuery.matches
      ? targetGlobal
      : currentGlobal + (targetGlobal - currentGlobal) * 0.14;

    document.documentElement.style.setProperty("--global-progress", currentGlobal.toFixed(4));

    if (activeStage) {
      onFrame({
        globalProgress: currentGlobal,
        stageIndex: activeStage.dataset.stage || "01",
        stageLabel: activeStage.dataset.label || "IDENTITY",
        stageProgress,
      });
    }

    const workbenchP = stageProgress.get("03");
    if (typeof workbenchP === "number" && onWorkbenchStep) {
      onWorkbenchStep(workbenchP, lastWorkbenchIdx, (idx) => {
        lastWorkbenchIdx = idx;
      });
    }

    if (!mediaQuery.matches) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function start() {
    if (mediaQuery.matches) {
      tick();
      window.addEventListener("scroll", tick, { passive: true });
      return;
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function destroy() {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener("scroll", tick);
  }

  return { start, destroy, getStageProgress: (id) => stageProgress.get(id) ?? 0 };
}
