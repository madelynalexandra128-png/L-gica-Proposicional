(() => {
  let progress = ProgressStore.load();

  const routes = {
    menu,
    instructions,
    progress: progressScreen,
    credits,
    levels,
    exit
  };

  function init() {
    GameUI.setBackButton(false);
    menu();
  }

  function menu() {
    GameUI.setBackButton(false);
    GameUI.setSaveText(`Nivel desbloqueado: ${progress.unlockedLevel + 1}/${GameContent.levels.length}`);
    GameUI.render(`
      <section class="hero">
        <div class="hero-copy">
          <h2>Defiende el Castillo: Lógica Proposicional</h2>
          <p>Resuelve tablas de verdad para detener cada ataque. Avanza por niveles, recibe retroalimentación inmediata y guarda tu progreso automáticamente.</p>
          <div class="menu-grid">
            ${GameUI.button("Jugar", "primary-button", "data-route=\"levels\"")}
            ${GameUI.button("Instrucciones", "secondary-button", "data-route=\"instructions\"")}
            ${GameUI.button("Progreso", "secondary-button", "data-route=\"progress\"")}
            ${GameUI.button("Créditos", "secondary-button", "data-route=\"credits\"")}
            ${GameUI.button("Salir", "danger-button", "data-route=\"exit\"")}
          </div>
        </div>
        <img class="hero-art" src="img/castle.svg" alt="Castillo defendido por símbolos de lógica proposicional">
      </section>
    `);
    bindRoutes();
  }

  function instructions() {
    GameUI.setBackButton(true, menu);
    GameUI.render(`
      <section class="layout">
        <article class="panel">
          <h2>Instrucciones</h2>
          <ul>
            <li>Cada nivel comienza con una explicación breve y una tabla de verdad de ejemplo.</li>
            <li>El nivel contiene exactamente 10 ejercicios elegidos aleatoriamente.</li>
            <li>Empiezas cada nivel con 3 vidas. Cada error resta una vida.</li>
            <li>Si pierdes las 3 vidas, el nivel se reinicia con ejercicios diferentes.</li>
            <li>Al terminar, se muestra tu resumen y se desbloquea el siguiente nivel.</li>
          </ul>
        </article>
      </section>
    `);
  }

  function progressScreen() {
    GameUI.setBackButton(true, menu);
    const cards = GameContent.levels.map((level, index) => {
      const complete = progress.completed[index] ? "Completado" : index <= progress.unlockedLevel ? "Disponible" : "Bloqueado";
      const score = progress.bestScores[index] == null ? "Sin intento" : `${progress.bestScores[index]}%`;
      return `
        <div class="level-button">
          <strong>${index + 1}. ${level.title}</strong>
          <span>${complete}</span>
          <span>Mejor porcentaje: ${score}</span>
        </div>
      `;
    }).join("");

    GameUI.render(`
      <section class="layout">
        <article class="panel">
          <h2>Progreso</h2>
          <div class="level-list">${cards}</div>
          <div class="small-actions" style="margin-top:18px">
            ${GameUI.button("Reiniciar progreso", "danger-button", "id=\"resetProgress\"")}
          </div>
        </article>
      </section>
    `);
    document.getElementById("resetProgress").addEventListener("click", () => {
      progress = ProgressStore.reset();
      progressScreen();
    });
  }

  function credits() {
    GameUI.setBackButton(true, menu);
    GameUI.render(`
      <section class="layout">
        <article class="panel">
          <h2>Créditos</h2>
          <p><strong>Defiende el Castillo: Lógica Proposicional</strong> fue creado como videojuego educativo con HTML, CSS y JavaScript puro.</p>
          <p>Contenido: tablas de verdad, conectivos lógicos y ejercicios progresivos. Arte vectorial original incluido en el proyecto.</p>
        </article>
      </section>
    `);
  }

  function levels() {
    GameUI.setBackButton(true, menu);
    const levelButtons = GameContent.levels.map((level, index) => {
      const locked = index > progress.unlockedLevel;
      return `
        <button class="level-button ${locked ? "locked" : ""}" type="button" data-level="${index}" ${locked ? "disabled" : ""}>
          <strong>${index + 1}. ${level.title}</strong>
          <span>${level.summary}</span>
          <span>${locked ? "Bloqueado" : "Disponible"}</span>
        </button>
      `;
    }).join("");

    GameUI.render(`
      <section class="layout">
        <article class="panel">
          <h2>Selecciona un nivel</h2>
          <div class="level-list">${levelButtons}</div>
        </article>
      </section>
    `);

    document.querySelectorAll("[data-level]").forEach((button) => {
      button.addEventListener("click", () => intro(Number(button.dataset.level)));
    });
  }

  function intro(levelIndex) {
    const level = GameContent.levels[levelIndex];
    GameUI.setBackButton(true, levels);
    GameUI.render(`
      <section class="intro-grid">
        <article class="panel">
          <p class="eyebrow">Antes del nivel ${levelIndex + 1}</p>
          <h2>${level.title}</h2>
          ${level.explanation}
          ${level.tables.map(GameUI.truthTable).join("")}
          <div class="small-actions">
            ${GameUI.button("Comenzar defensa", "primary-button", "id=\"startLevel\"")}
          </div>
        </article>
        <aside class="panel">
          <h3>Reglas del nivel</h3>
          <p>10 ejercicios aleatorios. 3 vidas. Retroalimentación después de cada respuesta.</p>
          <p>Si las vidas llegan a cero, el nivel se reinicia con una nueva selección de ejercicios.</p>
        </aside>
      </section>
    `);
    document.getElementById("startLevel").addEventListener("click", () => {
      GameUI.setBackButton(true, levels);
      CastleGame.startLevel(levelIndex, summary);
    });
  }

  function summary(levelIndex, stats) {
    progress = ProgressStore.completeLevel(levelIndex, stats);
    GameUI.setSaveText("Progreso guardado");
    GameUI.setBackButton(true, levels);

    const nextLevel = levelIndex + 1;
    const nextAction = nextLevel < GameContent.levels.length
      ? GameUI.button("Siguiente nivel", "primary-button", `id="nextLevel"`)
      : GameUI.button("Volver al menú", "primary-button", `id="menuAfterFinal"`);

    GameUI.render(`
      <section class="summary-grid">
        <article class="panel">
          <p class="eyebrow">Nivel completado</p>
          <h2>${GameContent.levels[levelIndex].title}</h2>
          <div class="progress-bar" aria-label="Porcentaje final"><span style="--value:${stats.percentage}%"></span></div>
          <p class="result-number">${stats.percentage}%</p>
          <p>El siguiente nivel quedó desbloqueado automáticamente.</p>
          <div class="small-actions">
            ${nextAction}
            ${GameUI.button("Repetir nivel", "secondary-button", "id=\"retryLevel\"")}
            ${GameUI.button("Elegir nivel", "secondary-button", "id=\"chooseLevel\"")}
          </div>
        </article>
        <aside class="panel">
          <h3>Resumen</h3>
          ${GameUI.stat("Correctas", stats.correct)}
          ${GameUI.stat("Incorrectas", stats.incorrect)}
          ${GameUI.stat("Porcentaje", `${stats.percentage}%`)}
          ${GameUI.stat("Vidas restantes", stats.lives)}
        </aside>
      </section>
    `);

    const next = document.getElementById("nextLevel");
    if (next) next.addEventListener("click", () => intro(nextLevel));
    const menuAfterFinal = document.getElementById("menuAfterFinal");
    if (menuAfterFinal) menuAfterFinal.addEventListener("click", menu);
    document.getElementById("retryLevel").addEventListener("click", () => intro(levelIndex));
    document.getElementById("chooseLevel").addEventListener("click", levels);
  }

  function exit() {
    GameUI.setBackButton(true, menu);
    GameUI.render(`
      <section class="layout">
        <article class="panel">
          <h2>Partida pausada</h2>
          <p>Tu progreso queda guardado en este navegador. Puedes cerrar la pestaña o volver al menú cuando quieras.</p>
          <div class="small-actions">
            ${GameUI.button("Volver al menú", "primary-button", "data-route=\"menu\"")}
          </div>
        </article>
      </section>
    `);
    bindRoutes();
    window.close();
  }

  function bindRoutes() {
    document.querySelectorAll("[data-route]").forEach((button) => {
      button.addEventListener("click", () => routes[button.dataset.route]());
    });
  }

  init();
})();
