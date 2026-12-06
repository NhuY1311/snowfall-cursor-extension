(function () {
  'use strict';

  const STORAGE_KEY = 'snowExtConfig';

  const PRESETS = {
    winter: {
      colorMode: 'white', flakeShape: 'classic', ambientSnow: false,
      snowAccumulation: false, constellation: false, cursorForceMode: 'repel',
      spawnRate: 1.0, particleSize: 1.0, sparkleIntensity: 1.0, gravity: 0.035, wind: 0
    },
    christmas: {
      colorMode: 'gold', flakeShape: 'fern', ambientSnow: true,
      snowAccumulation: true, constellation: false, cursorForceMode: 'repel',
      spawnRate: 1.1, particleSize: 1.1, sparkleIntensity: 1.4, gravity: 0.03, wind: -0.06
    },
    magic: {
      colorMode: 'aurora', flakeShape: 'mixed', ambientSnow: true,
      snowAccumulation: false, constellation: true, cursorForceMode: 'magnet',
      spawnRate: 1.3, particleSize: 1.1, sparkleIntensity: 1.6, gravity: 0.025, wind: 0
    },
    blizzard: {
      colorMode: 'ice', flakeShape: 'classic', ambientSnow: true,
      snowAccumulation: true, constellation: false, cursorForceMode: 'repel',
      spawnRate: 1.6, particleSize: 1.0, sparkleIntensity: 1.1, gravity: 0.055, wind: 0.28
    },
    sakura: {
      colorMode: 'pink', flakeShape: 'emoji', customEmoji: '🌸 ✨', ambientSnow: true,
      snowAccumulation: false, constellation: false, cursorForceMode: 'repel',
      spawnRate: 0.9, particleSize: 1.2, sparkleIntensity: 1.1, gravity: 0.03, wind: 0.14
    },
    minimal: {
      colorMode: 'white', flakeShape: 'orb', ambientSnow: false,
      snowAccumulation: false, constellation: false, cursorForceMode: 'repel',
      spawnRate: 0.7, particleSize: 0.75, sparkleIntensity: 0.7, gravity: 0.02, wind: 0
    }
  };

  const DEFAULT_EXT_CONFIG = {
    cursorEnabled: true,
    petsEnabled: false,
    cursor: Object.assign({ lightMode: 'auto', scrollBreeze: true, holdCharge: true, clickBurst: true, cursorGlow: true }, PRESETS.winter),
    pets: {
      count: 3,
      species: ['penguin', 'fox', 'rabbit'],
      scale: 0.9,
      speed: 1.0,
      followCursor: true,
      showGround: true,
      showFootprints: true,
      reactOnClick: true
    }
  };

  let state = JSON.parse(JSON.stringify(DEFAULT_EXT_CONFIG));

  const cursorEnabledCheck = document.getElementById('cursorEnabledCheck');
  const petsEnabledCheck = document.getElementById('petsEnabledCheck');
  const ambientSnowCheck = document.getElementById('ambientSnowCheck');
  const snowAccumCheck = document.getElementById('snowAccumCheck');
  const constellationCheck = document.getElementById('constellationCheck');
  const magnetCheck = document.getElementById('magnetCheck');
  const petCountInput = document.getElementById('petCountInput');
  const petCountVal = document.getElementById('petCountVal');
  const resetBtn = document.getElementById('resetBtn');

  const presetBtns = document.querySelectorAll('[data-preset]');
  const colorBtns = document.querySelectorAll('[data-color]');
  const shapeBtns = document.querySelectorAll('[data-shape]');
  const lightBtns = document.querySelectorAll('[data-light]');
  const speciesBtns = document.querySelectorAll('[data-species]');

  function renderUI() {
    cursorEnabledCheck.checked = Boolean(state.cursorEnabled);
    petsEnabledCheck.checked = Boolean(state.petsEnabled);
    ambientSnowCheck.checked = Boolean(state.cursor.ambientSnow);
    snowAccumCheck.checked = Boolean(state.cursor.snowAccumulation);
    constellationCheck.checked = Boolean(state.cursor.constellation);
    magnetCheck.checked = state.cursor.cursorForceMode === 'magnet';
    petCountInput.value = String(state.pets.count || 3);
    petCountVal.textContent = String(state.pets.count || 3);

    colorBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-color') === state.cursor.colorMode));
    shapeBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-shape') === state.cursor.flakeShape));
    lightBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-light') === (state.cursor.lightMode || 'auto')));
    speciesBtns.forEach((b) => b.classList.toggle('active', (state.pets.species || []).includes(b.getAttribute('data-species'))));
  }

  function saveState() {
    renderUI();
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [STORAGE_KEY]: state });
    }
  }

  cursorEnabledCheck.addEventListener('change', () => {
    state.cursorEnabled = cursorEnabledCheck.checked;
    saveState();
  });

  petsEnabledCheck.addEventListener('change', () => {
    state.petsEnabled = petsEnabledCheck.checked;
    saveState();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-preset');
      if (!PRESETS[key]) return;
      presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
      Object.assign(state.cursor, PRESETS[key]);
      saveState();
    });
  });

  colorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      state.cursor.colorMode = btn.getAttribute('data-color');
      saveState();
    });
  });

  shapeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      state.cursor.flakeShape = btn.getAttribute('data-shape');
      saveState();
    });
  });

  lightBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cursor.lightMode = btn.getAttribute('data-light');
      saveState();
    });
  });

  [ambientSnowCheck, snowAccumCheck, constellationCheck, magnetCheck].forEach((el) => {
    el.addEventListener('change', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      state.cursor.ambientSnow = ambientSnowCheck.checked;
      state.cursor.snowAccumulation = snowAccumCheck.checked;
      state.cursor.constellation = constellationCheck.checked;
      state.cursor.cursorForceMode = magnetCheck.checked ? 'magnet' : 'repel';
      saveState();
    });
  });

  petCountInput.addEventListener('input', () => {
    state.pets.count = parseInt(petCountInput.value, 10);
    saveState();
  });

  speciesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sp = btn.getAttribute('data-species');
      const list = Array.isArray(state.pets.species) ? state.pets.species.slice() : ['penguin'];
      const idx = list.indexOf(sp);
      if (idx >= 0) {
        if (list.length <= 1) return;
        list.splice(idx, 1);
      } else {
        list.push(sp);
      }
      state.pets.species = list;
      saveState();
    });
  });

  resetBtn.addEventListener('click', () => {
    state = JSON.parse(JSON.stringify(DEFAULT_EXT_CONFIG));
    presetBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-preset') === 'winter'));
    saveState();
  });

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get([STORAGE_KEY], (res) => {
      if (res && res[STORAGE_KEY]) {
        const saved = res[STORAGE_KEY];
        state = {
          cursorEnabled: saved.cursorEnabled !== undefined ? saved.cursorEnabled : true,
          petsEnabled: saved.petsEnabled !== undefined ? saved.petsEnabled : false,
          cursor: Object.assign({}, DEFAULT_EXT_CONFIG.cursor, saved.cursor || {}),
          pets: Object.assign({}, DEFAULT_EXT_CONFIG.pets, saved.pets || {})
        };
      }
      renderUI();
    });
  } else {
    renderUI();
  }
})();
