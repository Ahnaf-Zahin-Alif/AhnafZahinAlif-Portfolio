import { STUDIO_DATA } from "./data.js";
import { createSoundController } from "./sound.js";
import { initNavbar } from "./navbar.js";
import { createScrollEngine } from "./scroll-engine.js";
import { initLazyScenes } from "./lazy-scenes.js";
import { initConfigurator } from "./configurator.js";
import { initFaq } from "./faq.js";

function hydrateStaticSections() {
  document.getElementById("hero-role-tag").textContent = STUDIO_DATA.brand.roleTag;
  document.getElementById("hero-status-tag").textContent = STUDIO_DATA.brand.statusTag;
  document.getElementById("hero-headline").innerHTML =
    STUDIO_DATA.brand.headlineLines.join("<br />");
  document.getElementById("hero-summary").textContent = STUDIO_DATA.brand.summary;
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());

  document.getElementById("systems-pillars").innerHTML = STUDIO_DATA.pillars
    .map(
      (pillar, idx) => `
        <article class="pillar-card" data-pillar-idx="${idx}" data-active="${idx === 0}">
          <span class="mono-tag accent">${pillar.index} // CORE</span>
          <h3 class="pillar-title">${pillar.title}</h3>
          <p class="prose-muted">${pillar.copy}</p>
          <div class="pillar-metric mono-tag tabular-nums">
            <span>${pillar.metricLabel}</span>
            <strong class="accent">${pillar.metricValue}</strong>
          </div>
        </article>
      `
    )
    .join("");

  document.getElementById("systems-stack-strip").innerHTML = STUDIO_DATA.techStack
    .map((tech) => `<span class="stack-chip">${tech}</span>`)
    .join("");

  document.getElementById("ledger-grid").innerHTML = STUDIO_DATA.ledger
    .map(
      (entry) => `
        <article class="ledger-card">
          <div class="card-meta-row">
            <span class="mono-tag accent">${entry.badge}</span>
            <span class="mono-tag tabular-nums">${entry.period}</span>
          </div>
          <h3>${entry.title}</h3>
          <p class="prose-muted">${entry.detail}</p>
        </article>
      `
    )
    .join("");

  document.getElementById("locations-strip").innerHTML = STUDIO_DATA.locations
    .map(
      (loc) => `
        <div class="location-box">
          <div>
            <strong class="rail-item-title">${loc.city}</strong>
            <div class="mono-tag">${loc.zone} • ${loc.mode}</div>
          </div>
          <span class="mono-tag mono-tag--sage">${loc.status}</span>
        </div>
      `
    )
    .join("");

  document.getElementById("footer-links").innerHTML = STUDIO_DATA.socials
    .map(
      (link) =>
        `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} ↗</a>`
    )
    .join("");
}

function initWorkbenchShowcase(onSelectSound) {
  const featuredEl = document.getElementById("workbench-featured");
  const railEl = document.getElementById("workbench-rail");
  const activeNumEl = document.getElementById("workbench-active-num");
  const totalNumEl = document.getElementById("workbench-total-num");
  const projects = STUDIO_DATA.projects;

  totalNumEl.textContent = String(projects.length).padStart(2, "0");

  railEl.innerHTML = projects
    .map(
      (proj, idx) => `
        <button type="button" class="rail-item" data-proj-idx="${idx}" data-active="${idx === 0}">
          <span>
            <span class="mono-tag accent">${proj.index}</span>
            <strong class="rail-item-title">${proj.title}</strong>
          </span>
          <span class="mono-tag">${proj.badge}</span>
        </button>
      `
    )
    .join("");

  let activeIdx = 0;

  function selectProject(idx, fromScroll = false) {
    const safeIdx = Math.max(0, Math.min(projects.length - 1, idx));
    if (safeIdx === activeIdx && featuredEl.innerHTML !== "") return;
    activeIdx = safeIdx;
    const proj = projects[safeIdx];

    activeNumEl.textContent = proj.index;
    featuredEl.innerHTML = `
      <div>
        <div class="card-meta-row featured-head">
          <span class="mono-tag accent">${proj.index} // ${proj.badge}</span>
          <span class="mono-tag mono-tag--sage">${proj.metrics}</span>
        </div>
        <h3>${proj.title}</h3>
        <p class="prose-muted featured-copy">${proj.caption}</p>
      </div>
      <div>
        <div class="workbench-tags workbench-tags--spaced">
          ${proj.tags.map((t) => `<span class="stack-chip">${t}</span>`).join("")}
        </div>
        <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
          OPEN SOURCE REPOSITORY ↗
        </a>
      </div>
    `;

    railEl.querySelectorAll("[data-proj-idx]").forEach((btn) => {
      btn.dataset.active = String(Number(btn.dataset.projIdx) === safeIdx);
    });

    if (!fromScroll && onSelectSound) onSelectSound();
  }

  railEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-proj-idx]");
    if (!btn) return;
    selectProject(Number(btn.dataset.projIdx), false);
  });

  selectProject(0, true);
  return { selectProject, count: projects.length };
}

function bootstrap() {
  hydrateStaticSections();

  const sound = createSoundController(
    document.getElementById("sound-toggle"),
    document.getElementById("sound-label")
  );

  const navbar = initNavbar({
    stages: STUDIO_DATA.stages,
    onNavigate: () => sound.playClick(),
  });

  const workbench = initWorkbenchShowcase(() => sound.playClick());
  const pillarCards = Array.from(document.querySelectorAll("[data-pillar-idx]"));

  const engine = createScrollEngine({
    onFrame: ({ globalProgress, stageIndex, stageLabel, stageProgress }) => {
      navbar.update({ globalProgress, stageIndex, stageLabel });

      const sysP = stageProgress.get("02") ?? 0;
      const activePillar = Math.min(2, Math.floor(sysP * 3));
      pillarCards.forEach((card, idx) => {
        card.dataset.active = String(idx === activePillar);
      });
    },
    onWorkbenchStep: (p, lastIdx, setLastIdx) => {
      const idx = Math.min(workbench.count - 1, Math.floor(p * workbench.count));
      if (idx !== lastIdx) {
        setLastIdx(idx);
        workbench.selectProject(idx, true);
      }
    },
  });

  initLazyScenes({ getStageProgress: engine.getStageProgress });
  initConfigurator({
    booking: STUDIO_DATA.booking,
    email: STUDIO_DATA.brand.email,
    onInteract: () => sound.playStep(),
  });
  initFaq({
    items: STUDIO_DATA.faq,
    onToggle: () => sound.playClick(),
  });

  engine.start();
}

bootstrap();
