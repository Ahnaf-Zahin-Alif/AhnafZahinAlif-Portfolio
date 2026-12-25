/**
 * Floating dark-glass pill navbar:
 * - Folds on scroll down to show active depth & section label
 * - Unfolds on scroll up or hover with quick preview cards
 * - Drives SVG circular scroll-progress ring
 */
export function initNavbar({ stages, onNavigate }) {
  const navEl = document.getElementById("floating-nav");
  const depthIdxEl = document.getElementById("nav-depth-index");
  const depthLabelEl = document.getElementById("nav-depth-label");
  const depthPctEl = document.getElementById("nav-depth-pct");
  const ringEl = document.getElementById("nav-ring-progress");
  const gridEl = document.getElementById("nav-preview-grid");

  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  if (ringEl) {
    ringEl.style.strokeDasharray = `${circumference.toFixed(2)}`;
    ringEl.style.strokeDashoffset = `${circumference.toFixed(2)}`;
  }

  if (gridEl) {
    gridEl.innerHTML = stages
      .map(
        (stage) => `
          <a href="#${stage.id}" class="nav-preview-card" data-nav-stage="${stage.index}">
            <span class="idx">${stage.index} //</span>
            <strong class="title">${stage.label}</strong>
            <span class="meta">${stage.subtitle}</span>
          </a>
        `
      )
      .join("");

    gridEl.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        navEl.dataset.tray = "closed";
        if (onNavigate) onNavigate();
      });
    });
  }

  let lastScrollY = window.scrollY;
  let activeStageIndex = "01";

  function update({ globalProgress, stageIndex, stageLabel }) {
    const scrollY = window.scrollY;
    const delta = scrollY - lastScrollY;

    if (scrollY < 80) {
      navEl.dataset.state = "unfolded";
      navEl.dataset.tray = "closed";
    } else if (delta > 6) {
      navEl.dataset.state = "folded";
      navEl.dataset.tray = "closed";
    } else if (delta < -6) {
      navEl.dataset.state = "unfolded";
      navEl.dataset.tray = "open";
    }
    lastScrollY = scrollY;

    const pctText = `${String(Math.round(globalProgress * 100)).padStart(2, "0")}%`;
    if (depthIdxEl) depthIdxEl.textContent = stageIndex;
    if (depthLabelEl) depthLabelEl.textContent = stageLabel;
    if (depthPctEl) depthPctEl.textContent = pctText;

    if (ringEl) {
      const offset = circumference * (1 - Math.max(0, Math.min(1, globalProgress)));
      ringEl.style.strokeDashoffset = offset.toFixed(2);
    }

    if (stageIndex !== activeStageIndex && gridEl) {
      activeStageIndex = stageIndex;
      gridEl.querySelectorAll("[data-nav-stage]").forEach((card) => {
        card.dataset.active = String(card.dataset.navStage === stageIndex);
      });
    }
  }

  return { update };
}
