window.CastleGame = (() => {
  const exercisesPerLevel = 10;
  const livesPerLevel = 3;
  let state = null;

  function startLevel(levelIndex, onFinish) {
    const level = GameContent.levels[levelIndex];
    const questions = shuffle(GameContent.bank[level.id]).slice(0, exercisesPerLevel);
    state = {
      levelIndex,
      level,
      questions,
      current: 0,
      lives: livesPerLevel,
      correct: 0,
      incorrect: 0,
      locked: false,
      onFinish
    };
    renderQuestion();
  }

  function renderQuestion() {
    const question = getQuestion();
    const progress = Math.round((state.current / exercisesPerLevel) * 100);
    const visualTable = question.visualTable ? renderExerciseTable(question.visualTable, question.inputMode === "table") : "";
    const answerArea = question.inputMode === "table"
      ? `<div class="small-actions">${GameUI.button("Comprobar tabla", "primary-button", "id=\"submitTable\"")}</div>`
      : question.options.length
      ? `<div class="answers">${question.options.map((option) => `
          <button class="answer-button" type="button" data-answer="${escapeAttr(option)}">${option}</button>
        `).join("")}</div>`
      : `
        <input class="construction-input" id="constructedAnswer" type="text" autocomplete="off" placeholder="Escribe tu expresión lógica">
        <div class="small-actions">${GameUI.button("Responder", "primary-button", "id=\"submitConstructed\"")}</div>
      `;

    GameUI.render(`
      <section class="battlefield">
        <aside class="castle-status" aria-label="Estado del castillo">
          <div>
            <p class="eyebrow">Nivel ${state.levelIndex + 1}</p>
            <h2>${state.level.title}</h2>
          </div>
          <div>
            ${GameUI.stat("Ejercicio", `${state.current + 1}/${exercisesPerLevel}`)}
            ${GameUI.stat("Correctas", state.correct)}
            ${GameUI.stat("Incorrectas", state.incorrect)}
            <div class="hearts" aria-label="${state.lives} vidas restantes">${GameUI.hearts(state.lives)}</div>
          </div>
        </aside>
        <section class="panel question-card">
          <div class="progress-bar" aria-label="Progreso del nivel"><span style="--value:${progress}%"></span></div>
          <div class="question-meta">
            <span class="pill">${question.type}</span>
            <span class="pill">${state.level.theme}</span>
          </div>
          <p class="prompt">${question.prompt}</p>
          ${visualTable}
          ${answerArea}
          <div class="feedback" id="feedback">Elige una respuesta para defender el castillo.</div>
          <div class="small-actions">
            ${GameUI.button("Siguiente", "primary-button hidden", "id=\"nextQuestion\"")}
          </div>
        </section>
      </section>
    `);

    document.querySelectorAll("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => answerQuestion(button.dataset.answer));
    });

    const submit = document.getElementById("submitConstructed");
    const input = document.getElementById("constructedAnswer");
    const tableSubmit = document.getElementById("submitTable");
    if (submit && input) {
      submit.addEventListener("click", () => answerQuestion(input.value));
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") answerQuestion(input.value);
      });
      input.focus();
    }

    if (tableSubmit) {
      tableSubmit.addEventListener("click", () => {
        const tableValues = [...document.querySelectorAll(".table-answer-input")]
          .map((field) => field.value)
          .join(",");
        answerQuestion(tableValues);
      });
      const firstField = document.querySelector(".table-answer-input");
      if (firstField) firstField.focus();
    }

    document.getElementById("nextQuestion").addEventListener("click", next);
  }

  function answerQuestion(rawAnswer) {
    if (state.locked) return;
    const question = getQuestion();
    const normalized = GameUI.normalizeAnswer(rawAnswer);
    const accepted = question.accepted.map(GameUI.normalizeAnswer);
    const isCorrect = accepted.includes(normalized);
    state.locked = true;

    if (isCorrect) {
      state.correct += 1;
    } else {
      state.incorrect += 1;
      state.lives -= 1;
    }

    document.querySelectorAll("[data-answer]").forEach((button) => {
      const buttonCorrect = accepted.includes(GameUI.normalizeAnswer(button.dataset.answer));
      const buttonChosen = GameUI.normalizeAnswer(button.dataset.answer) === normalized;
      if (buttonCorrect) button.classList.add("correct");
      if (!isCorrect && buttonChosen) button.classList.add("incorrect");
      button.disabled = true;
    });

    const input = document.getElementById("constructedAnswer");
    const submit = document.getElementById("submitConstructed");
    const tableSubmit = document.getElementById("submitTable");
    if (input) input.disabled = true;
    if (submit) submit.disabled = true;
    if (tableSubmit) tableSubmit.disabled = true;
    document.querySelectorAll(".table-answer-input").forEach((field) => {
      field.disabled = true;
      field.classList.toggle("correct", isCorrect);
      field.classList.toggle("incorrect", !isCorrect);
    });

    const feedback = document.getElementById("feedback");
    feedback.className = `feedback ${isCorrect ? "good" : "bad"}`;
    feedback.innerHTML = `<strong>${isCorrect ? "Correcto." : "Incorrecto."}</strong> ${question.feedback}`;
    document.getElementById("nextQuestion").classList.remove("hidden");

    if (state.lives === 0) {
      document.getElementById("nextQuestion").textContent = "Reiniciar nivel";
    }
  }

  function next() {
    if (state.lives === 0) {
      startLevel(state.levelIndex, state.onFinish);
      return;
    }

    state.current += 1;
    state.locked = false;

    if (state.current >= exercisesPerLevel) {
      const stats = {
        correct: state.correct,
        incorrect: state.incorrect,
        percentage: Math.round((state.correct / exercisesPerLevel) * 100),
        lives: state.lives
      };
      state.onFinish(state.levelIndex, stats);
      return;
    }

    renderQuestion();
  }

  function getQuestion() {
    return state.questions[state.current];
  }

  function shuffle(items) {
    return [...items]
      .map((item) => ({ item, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ item }) => item);
  }

  function renderExerciseTable(table, editable = false) {
    const headers = table.headers.map((header) => `<th scope="col">${header}</th>`).join("");
    const rows = table.rows
      .map((row) => `
        <tr>
          ${row.map((cell, index) => {
            if (cell === "?" && editable) {
              return `<td class="missing-cell"><input class="table-answer-input" aria-label="Valor faltante ${index + 1}" maxlength="1" autocomplete="off" inputmode="text"></td>`;
            }
            return `<td class="${cell === "?" ? "missing-cell" : ""}">${cell}</td>`;
          }).join("")}
        </tr>
      `)
      .join("");
    return `<table class="truth-table exercise-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  function escapeAttr(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  }

  return { startLevel };
})();
