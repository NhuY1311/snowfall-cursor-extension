(function () {
  'use strict';

  const STORAGE_KEY = 'snowExtConfig';

  const DEFAULT_EXT_CONFIG = {
    cursorEnabled: true,
    petsEnabled: false,
    cursor: {
      colorMode: 'white',
      flakeShape: 'classic',
      lightMode: 'auto',
      spawnRate: 1.0,
      particleSize: 1.0,
      sparkleIntensity: 1.0,
      gravity: 0.035,
      wind: 0.0,
      naturalWind: true,
      ambientSnow: false,
      ambientDensity: 0.7,
      cursorForceMode: 'repel',
      repelStrength: 1.0,
      snowAccumulation: false,
      constellation: false,
      scrollBreeze: true,
      holdCharge: true,
      clickBurst: true,
      smoothCursor: false,
      cursorGlow: true
    },
    pets: {
      count: 3,
      species: ['penguin', 'fox', 'rabbit'],
      scale: 0.9,
      speed: 1.0,
      followCursor: true,
      showGround: true,
      showFootprints: true,
      reactOnClick: true,
      lightMode: 'auto'
    }
  };

  function mergeConfig(saved) {
    const src = saved && typeof saved === 'object' ? saved : {};
    return {
      cursorEnabled: src.cursorEnabled !== undefined ? Boolean(src.cursorEnabled) : DEFAULT_EXT_CONFIG.cursorEnabled,
      petsEnabled: src.petsEnabled !== undefined ? Boolean(src.petsEnabled) : DEFAULT_EXT_CONFIG.petsEnabled,
      cursor: Object.assign({}, DEFAULT_EXT_CONFIG.cursor, src.cursor || {}),
      pets: Object.assign({}, DEFAULT_EXT_CONFIG.pets, src.pets || {})
    };
  }

  function applyConfig(rawCfg) {
    const cfg = mergeConfig(rawCfg);

    if (window.SnowCursor) {
      if (cfg.cursorEnabled) {
        window.SnowCursor.init(Object.assign({}, cfg.cursor, { enabled: true }));
      } else {
        window.SnowCursor.destroy();
      }
    }

    if (window.SnowPets) {
      if (cfg.petsEnabled) {
        window.SnowPets.init(Object.assign({}, cfg.pets, {
          enabled: true,
          lightMode: cfg.cursor.lightMode || 'auto',
          zIndex: 999998
        }));
      } else {
        window.SnowPets.destroy();
      }
    }
  }

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get([STORAGE_KEY], (res) => {
      applyConfig(res ? res[STORAGE_KEY] : null);
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local' && changes[STORAGE_KEY]) {
        applyConfig(changes[STORAGE_KEY].newValue);
      }
    });
  } else {
    applyConfig(DEFAULT_EXT_CONFIG);
  }
})();
