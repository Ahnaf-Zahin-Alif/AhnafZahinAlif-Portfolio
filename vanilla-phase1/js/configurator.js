/**
 * Client-side interactive engagement booking & scope configurator.
 */
export function initConfigurator({ booking, email, onInteract }) {
  const tiersEl = document.getElementById("config-tiers");
  const addonsEl = document.getElementById("config-addons");
  const dateEl = document.getElementById("config-date");
  const locationEl = document.getElementById("config-location");
  const notesEl = document.getElementById("config-notes");

  const priceEl = document.getElementById("summary-price");
  const durationEl = document.getElementById("summary-duration");
  const regionEl = document.getElementById("summary-region");
  const badgeEl = document.getElementById("summary-window-badge");
  const breakdownEl = document.getElementById("summary-breakdown");
  const mailtoEl = document.getElementById("summary-mailto");
  const copyBtnEl = document.getElementById("summary-copy-btn");

  const state = {
    tierId: booking.tiers[0].id,
    addonIds: new Set(["scroll-ui"]),
    dateId: booking.startDates[0].id,
    regionId: booking.regions[0].id,
    notes: "",
  };

  function renderControls() {
    tiersEl.innerHTML = booking.tiers
      .map(
        (tier) => `
          <button
            type="button"
            class="select-tile"
            role="radio"
            aria-checked="${tier.id === state.tierId}"
            data-tier-id="${tier.id}"
          >
            <span class="select-tile-title">${tier.title}</span>
            <span class="select-tile-price">$${tier.priceUsd} • ${tier.weeks}W</span>
            <span class="prose-muted">${tier.summary}</span>
          </button>
        `
      )
      .join("");

    addonsEl.innerHTML = booking.addons
      .map(
        (addon) => `
          <button
            type="button"
            class="select-tile"
            aria-pressed="${state.addonIds.has(addon.id)}"
            data-addon-id="${addon.id}"
          >
            <span class="select-tile-title">${addon.title}</span>
            <span class="select-tile-price">+$${addon.priceUsd} (${addon.weeks}W)</span>
          </button>
        `
      )
      .join("");

    dateEl.innerHTML = booking.startDates
      .map((d) => `<option value="${d.id}">${d.label}</option>`)
      .join("");

    locationEl.innerHTML = booking.regions
      .map((r) => `<option value="${r.id}">${r.label}</option>`)
      .join("");
  }

  function buildBriefText(total, weeks, tier, chosenAddons, startDate, region) {
    return [
      `Track: ${tier.title} ($${tier.priceUsd})`,
      `Modules: ${chosenAddons.length ? chosenAddons.map((a) => a.title).join(", ") : "None"}`,
      `Start Window: ${startDate.label}`,
      `Region: ${region.label}`,
      `Estimated Quote: $${total} USD (~${weeks} weeks)`,
      `Constraints: ${state.notes || "N/A"}`,
    ].join("\n");
  }

  function renderSummary() {
    const tier = booking.tiers.find((t) => t.id === state.tierId) || booking.tiers[0];
    const chosenAddons = booking.addons.filter((a) => state.addonIds.has(a.id));
    const startDate = booking.startDates.find((d) => d.id === state.dateId) || booking.startDates[0];
    const region = booking.regions.find((r) => r.id === state.regionId) || booking.regions[0];

    const baseSum =
      tier.priceUsd + chosenAddons.reduce((sum, item) => sum + item.priceUsd, 0);
    const total = Math.round((baseSum * region.multiplier) / 10) * 10;
    const totalWeeks =
      tier.weeks + chosenAddons.reduce((sum, item) => sum + item.weeks, 0);

    priceEl.textContent = `$${total}`;
    durationEl.textContent = `${totalWeeks} ${totalWeeks === 1 ? "WEEK" : "WEEKS"}`;
    regionEl.textContent = region.label.split("(")[0].trim().toUpperCase();
    badgeEl.textContent = startDate.status;

    const lines = [
      `<li><span>${tier.title}</span><span>$${tier.priceUsd}</span></li>`,
      ...chosenAddons.map(
        (addon) => `<li><span>+ ${addon.title}</span><span>$${addon.priceUsd}</span></li>`
      ),
      `<li><span>Timezone Adjustment</span><span>×${region.multiplier.toFixed(2)}</span></li>`,
    ];
    breakdownEl.innerHTML = lines.join("");

    const brief = buildBriefText(total, totalWeeks, tier, chosenAddons, startDate, region);
    const subject = encodeURIComponent(`Scope Inquiry: ${tier.title} ($${total})`);
    const body = encodeURIComponent(brief);
    mailtoEl.href = `mailto:${email}?subject=${subject}&body=${body}`;
    return brief;
  }

  let currentBrief = "";

  tiersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tier-id]");
    if (!btn) return;
    state.tierId = btn.dataset.tierId;
    tiersEl.querySelectorAll("[data-tier-id]").forEach((el) => {
      el.setAttribute("aria-checked", String(el.dataset.tierId === state.tierId));
    });
    currentBrief = renderSummary();
    if (onInteract) onInteract();
  });

  addonsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-addon-id]");
    if (!btn) return;
    const id = btn.dataset.addonId;
    if (state.addonIds.has(id)) {
      state.addonIds.delete(id);
    } else {
      state.addonIds.add(id);
    }
    btn.setAttribute("aria-pressed", String(state.addonIds.has(id)));
    currentBrief = renderSummary();
    if (onInteract) onInteract();
  });

  dateEl.addEventListener("change", () => {
    state.dateId = dateEl.value;
    currentBrief = renderSummary();
    if (onInteract) onInteract();
  });

  locationEl.addEventListener("change", () => {
    state.regionId = locationEl.value;
    currentBrief = renderSummary();
    if (onInteract) onInteract();
  });

  notesEl.addEventListener("input", () => {
    state.notes = notesEl.value.trim();
    currentBrief = renderSummary();
  });

  copyBtnEl.addEventListener("click", async () => {
    if (onInteract) onInteract();
    try {
      await navigator.clipboard.writeText(currentBrief);
      copyBtnEl.textContent = "BRIEF COPIED ✓";
      setTimeout(() => {
        copyBtnEl.textContent = "COPY CONFIGURED BRIEF";
      }, 2000);
    } catch {
      copyBtnEl.textContent = "DISPATCH VIA EMAIL ABOVE";
    }
  });

  renderControls();
  currentBrief = renderSummary();
}
