/**
 * Accessible FAQ accordion rendered from js/data.js.
 */
export function initFaq({ items, onToggle }) {
  const listEl = document.getElementById("faq-list");
  if (!listEl) return;

  listEl.innerHTML = items
    .map(
      (item, idx) => `
        <article class="faq-item" data-open="${idx === 0 ? "true" : "false"}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${idx === 0 ? "true" : "false"}"
            aria-controls="faq-panel-${idx}"
            id="faq-btn-${idx}"
          >
            <span class="faq-q-wrap">
              <span class="mono-tag accent tabular-nums">${item.index}</span>
              <span class="faq-question">${item.question}</span>
            </span>
            <span class="faq-icon" aria-hidden="true">${idx === 0 ? "−" : "+"}</span>
          </button>
          <div
            class="faq-panel"
            id="faq-panel-${idx}"
            role="region"
            aria-labelledby="faq-btn-${idx}"
          >
            <p class="faq-answer">${item.answer}</p>
          </div>
        </article>
      `
    )
    .join("");

  listEl.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;

    const itemEl = trigger.closest(".faq-item");
    const isOpen = itemEl.dataset.open === "true";

    listEl.querySelectorAll(".faq-item").forEach((other) => {
      other.dataset.open = "false";
      other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      other.querySelector(".faq-icon").textContent = "+";
    });

    if (!isOpen) {
      itemEl.dataset.open = "true";
      trigger.setAttribute("aria-expanded", "true");
      itemEl.querySelector(".faq-icon").textContent = "−";
    }

    if (onToggle) onToggle();
  });
}
