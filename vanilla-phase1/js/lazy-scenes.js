/**
 * Lazy-loads placeholder canvas/WebGL scene scripts only when the user scrolls near each stage.
 */
const SCENE_IMPORTS = {
  hero: () => import("./scenes/hero-scene.js"),
  systems: () => import("./scenes/systems-scene.js"),
  workbench: () => import("./scenes/bench-scene.js"),
};

export function initLazyScenes({ getStageProgress }) {
  const loaded = new Map();
  const countEl = document.getElementById("lazy-loaded-count");
  const total = Object.keys(SCENE_IMPORTS).length;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateCount() {
    if (countEl) {
      countEl.textContent = `${loaded.size} / ${total}`;
    }
  }

  async function mountScene(name, sectionEl) {
    if (loaded.has(name) || !SCENE_IMPORTS[name]) return;
    loaded.set(name, null);

    try {
      const mod = await SCENE_IMPORTS[name]();
      const canvas = sectionEl.querySelector(`canvas[data-canvas="${name}"]`);
      if (!canvas) return;
      const instance = mod.mountScene(canvas, {
        getProgress: () => getStageProgress(sectionEl.dataset.stage),
        isReducedMotion: () => reducedMotion.matches,
      });
      loaded.set(name, instance);
      updateCount();
    } catch {
      // Fallback SVG remains cleanly visible underneath canvas if scene fails to load
    }
  }

  const targets = document.querySelectorAll("[data-scene]");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => mountScene(el.dataset.scene, el));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const name = entry.target.dataset.scene;
        mountScene(name, entry.target);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "450px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
  updateCount();
}
