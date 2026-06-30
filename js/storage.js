window.ProgressStore = (() => {
  const key = "defiendeCastilloLogica.progress.v1";
  const defaults = {
    unlockedLevel: 0,
    completed: {},
    bestScores: {}
  };

  function load() {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(key) || "{}") };
    } catch (error) {
      return { ...defaults };
    }
  }

  function save(progress) {
    localStorage.setItem(key, JSON.stringify(progress));
  }

  function reset() {
    save(defaults);
    return load();
  }

  function completeLevel(levelIndex, stats) {
    const progress = load();
    const currentBest = progress.bestScores[levelIndex] || 0;
    progress.completed[levelIndex] = true;
    progress.bestScores[levelIndex] = Math.max(currentBest, stats.percentage);
    progress.unlockedLevel = Math.max(progress.unlockedLevel, levelIndex + 1);
    save(progress);
    return progress;
  }

  return { load, save, reset, completeLevel };
})();
