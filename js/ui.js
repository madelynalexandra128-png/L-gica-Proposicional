window.GameUI = (() => {
  const app = document.getElementById("app");
  const backButton = document.getElementById("backButton");
  const saveIndicator = document.getElementById("saveIndicator");

  function setBackButton(visible, handler) {
    backButton.classList.toggle("hidden", !visible);
    backButton.onclick = visible ? handler : null;
  }

  function setSaveText(text) {
    saveIndicator.textContent = text;
  }

  function render(html) {
    app.innerHTML = html;
  }

  function button(label, className = "secondary-button", attrs = "") {
    return `<button class="${className}" type="button" ${attrs}>${label}</button>`;
  }

  function truthTable(table) {
    const headers = table.headers.map((header) => `<th scope="col">${header}</th>`).join("");
    const rows = table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
      .join("");
    return `<table class="truth-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  function hearts(lives) {
    return [0, 1, 2]
      .map((index) => `<span class="heart ${index >= lives ? "lost" : ""}" aria-hidden="true">♥</span>`)
      .join("");
  }

  function stat(label, value) {
    return `<div class="stat-row"><span>${label}</span><strong>${value}</strong></div>`;
  }

  function normalizeAnswer(value) {
    return value
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "")
      .replaceAll("!", "¬")
      .replaceAll("->", "→")
      .replaceAll("<->", "↔");
  }

  return {
    app,
    setBackButton,
    setSaveText,
    render,
    button,
    truthTable,
    hearts,
    stat,
    normalizeAnswer
  };
})();
