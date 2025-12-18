/**
 * AI Pomodoro Timer
 * Lógica generada por IA: temporizador, modos, DOM, accesibilidad.
 */

console.log("App iniciada. Cargando lógica del temporizador...");

// Estado global
const state = {
  mode: 'pomodoro',
  durations: { pomodoro: 1500, short: 300, long: 900 }, // en segundos
  remainingSeconds: 1500,
  isRunning: false,
  intervalId: null,
  cycleCount: 0
};

// Elementos del DOM
const els = {
  body: document.body,
  tabs: document.querySelectorAll('.tab'),
  timerDisplay: document.getElementById('timer-display'),
  startBtn: document.getElementById('start-btn'),
  pauseBtn: document.getElementById('pause-btn'),
  skipBtn: document.getElementById('skip-btn'),
  cycleCount: document.getElementById('cycle-count'),
  resetCycleBtn: document.getElementById('reset-cycle-btn'),
  modeLabel: document.getElementById('mode-label'),
  bellAudio: document.getElementById('bell-audio'),
  panel: document.getElementById('panel-timer')
};

// Inicialización
function init() {
  // Eventos: tabs
  els.tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-mode');
      setMode(mode);
    });
    tab.addEventListener('keydown', (e) => {
      // Accesibilidad: navegación por flechas
      const currentIndex = Array.from(els.tabs).indexOf(tab);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = els.tabs[(currentIndex + 1) % els.tabs.length];
        next.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = els.tabs[(currentIndex - 1 + els.tabs.length) % els.tabs.length];
        prev.focus();
      }
    });
  });

  // Eventos: controles
  els.startBtn.addEventListener('click', startTimer);
  els.pauseBtn.addEventListener('click', pauseTimer);
  els.skipBtn.addEventListener('click', skipTimer);
  els.resetCycleBtn.addEventListener('click', () => {
    state.cycleCount = 0;
    render();
  });

  // Render inicial
  render();
}

// Cambio de modo
function setMode(mode) {
  // Reiniciar temporizador y estado
  state.mode = mode;
  state.remainingSeconds = state.durations[mode];
  state.isRunning = false;
  clearIntervalIfAny();

  // Actualizar atributos ARIA de tabs
  els.tabs.forEach(tab => {
    const isActive = tab.getAttribute('data-mode') === mode;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    if (isActive) {
      // Vincular el panel con el tab activo
      els.panel.setAttribute('aria-labelledby', tab.id);
    }
  });

  render();
}

// Iniciar temporizador
function startTimer() {
  if (state.isRunning) return;
  state.isRunning = true;

  // Evitar múltiples intervals
  clearIntervalIfAny();

  state.intervalId = setInterval(() => {
    if (state.remainingSeconds > 0) {
      state.remainingSeconds -= 1;
      render();
    } else {
      // Fin del temporizador
      clearIntervalIfAny();
      state.isRunning = false;
      playBell();
      // Incrementar ciclo solo si era un Pomodoro
      if (state.mode === 'pomodoro') incrementCycle();
      // No encadenar automáticamente: queda listo para reiniciar manualmente
      render();
    }
  }, 1000);

  render();
}

// Pausar temporizador
function pauseTimer() {
  if (!state.isRunning) return;
  state.isRunning = false;
  clearIntervalIfAny();
  render();
}

// Reiniciar temporizador del modo actual
function skipTimer() {
  state.remainingSeconds = state.durations[state.mode];
  state.isRunning = false;
  clearIntervalIfAny();
  render();
}

// Utilidades
function clearIntervalIfAny() {
  if (state.intervalId !== null) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  const mm = m.toString().padStart(2, '0');
  const ss = s.toString().padStart(2, '0');
  return `${mm}:${ss}`;
}

function incrementCycle() {
  state.cycleCount += 1;
}

// Audio campana
function playBell() {
  if (!els.bellAudio) return;
  // Intenta reproducir; algunos navegadores requieren interacción previa
  els.bellAudio.currentTime = 0;
  els.bellAudio.play().catch(() => {
    // Silenciosamente ignora si el autoplay está bloqueado
  });
}

// Render del DOM
function render() {
  // Fondo según modo
  els.body.setAttribute('data-mode', state.mode);

  // Etiqueta de modo
  const modeLabelMap = { pomodoro: 'Pomodoro', short: 'Short Break', long: 'Long Break' };
  els.modeLabel.textContent = modeLabelMap[state.mode];

  // Timer
  els.timerDisplay.textContent = formatTime(state.remainingSeconds);

  // Botones
  els.startBtn.disabled = state.isRunning;
  els.pauseBtn.disabled = !state.isRunning;

  // Ciclos
  els.cycleCount.textContent = `#${state.cycleCount}`;
}

// Iniciar
init();

// Exponer para debugging opcional (no necesario en producción)
// window.__pomodoroState = state;
