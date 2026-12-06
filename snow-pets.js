/**
 * SnowPets - Hệ thống các con vật mùa đông đi dạo và tương tác ở cạnh dưới màn hình
 * Hoạt động độc lập (Zero dependencies), tự động đồng bộ cùng SnowCursor nếu có.
 */
(function (global) {
  'use strict';

  const ALL_SPECIES = ['penguin', 'fox', 'rabbit', 'reindeer', 'cat', 'bear'];

  const DEFAULT_OPTIONS = {
    enabled: true,
    zIndex: 999998,
    count: 3,
    species: ['penguin', 'fox', 'rabbit'],
    scale: 1.0,
    speed: 1.0,
    followCursor: true,
    reactOnClick: true,
    showGround: true,
    showFootprints: true,
    lightMode: 'auto', /* 'auto' | 'dark' | 'light' */
    excludeSelector: '#controlPanel, .no-snow-demo',
    pauseOnHidden: true,
    respectReducedMotion: true
  };

  function parseCssColor(str) {
    if (!str) return null;
    const m = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    return {
      r: Number(m[1]),
      g: Number(m[2]),
      b: Number(m[3]),
      a: m[4] === undefined ? 1 : Number(m[4])
    };
  }

  function colorLuminance(rgb) {
    return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  }

  class SnowPetsManager {
    constructor(userOptions = {}) {
      this.options = Object.assign({}, DEFAULT_OPTIONS, userOptions);
      if (Array.isArray(userOptions.species)) {
        this.options.species = userOptions.species.slice();
      }

      this.pets = [];
      this.footprints = [];
      this.puffs = [];
      this.bubbles = [];

      this.dpr = 1;
      this.width = 0;
      this.height = 0;
      this.stripHeight = 165;
      this.groundOffset = 10;
      this.isLightSurface = false;

      this.pointer = {
        x: -9999,
        y: -9999,
        vx: 0,
        active: false,
        lastMoveTime: 0
      };

      this.perf = {
        reducedMotion: false
      };

      this.rafId = null;
      this.lastTime = 0;
      this.elapsedSec = 0;
      this.bgCheckTimer = 0;

      this._onPointerMove = this._onPointerMove.bind(this);
      this._onPointerDown = this._onPointerDown.bind(this);
      this._onPointerLeave = this._onPointerLeave.bind(this);
      this._onResize = this._onResize.bind(this);
      this._onVisibilityChange = this._onVisibilityChange.bind(this);
      this._onMotionChange = this._onMotionChange.bind(this);
      this._loop = this._loop.bind(this);

      this._initWatchers();
      this._initCanvas();
      this._syncPetsCount(true);
      this._bindEvents();
      this.start();
    }

    _initWatchers() {
      if (global.matchMedia) {
        this.motionQuery = global.matchMedia('(prefers-reduced-motion: reduce)');
        this.perf.reducedMotion = Boolean(this.motionQuery.matches);
        if (this.motionQuery.addEventListener) {
          this.motionQuery.addEventListener('change', this._onMotionChange);
        }
      }
    }

    _onMotionChange(e) {
      this.perf.reducedMotion = Boolean(e.matches);
      if (this._isDisabled() && this.ctx) {
        this.ctx.clearRect(0, 0, this.width, this.stripHeight);
      }
    }

    _isDisabled() {
      return !this.options.enabled || (this.options.respectReducedMotion && this.perf.reducedMotion);
    }

    _initCanvas() {
      this.canvas = document.createElement('canvas');
      this.canvas.id = 'snow-pets-canvas';
      Object.assign(this.canvas.style, {
        position: 'fixed',
        left: '0',
        bottom: '0',
        width: '100vw',
        height: this.stripHeight + 'px',
        pointerEvents: 'none',
        zIndex: String(this.options.zIndex),
        userSelect: 'none'
      });

      this.ctx = this.canvas.getContext('2d', { alpha: true });

      const attach = () => {
        if (document.body && this.canvas.parentNode !== document.body) {
          document.body.appendChild(this.canvas);
        }
        this._onResize();
        this._detectLightSurface();
      };

      if (document.body) {
        attach();
      } else {
        window.addEventListener('DOMContentLoaded', attach, { once: true });
      }
    }

    _detectLightSurface() {
      if (this.options.lightMode === 'light') {
        this.isLightSurface = true;
        return;
      }
      if (this.options.lightMode === 'dark') {
        this.isLightSurface = false;
        return;
      }
      const target = document.body || document.documentElement;
      if (!target) {
        this.isLightSurface = false;
        return;
      }
      const cs = window.getComputedStyle(target);
      const bg = parseCssColor(cs.backgroundColor);
      if (bg && bg.a > 0.25) {
        this.isLightSurface = colorLuminance(bg) > 0.58;
      } else if (cs.backgroundImage && cs.backgroundImage !== 'none') {
        const fg = parseCssColor(cs.color);
        this.isLightSurface = fg ? colorLuminance(fg) < 0.45 : false;
      } else {
        const fg = parseCssColor(cs.color);
        this.isLightSurface = fg ? colorLuminance(fg) < 0.45 : false;
      }
    }

    _bindEvents() {
      window.addEventListener('pointermove', this._onPointerMove, { passive: true });
      window.addEventListener('pointerdown', this._onPointerDown, { passive: true });
      document.addEventListener('mouseleave', this._onPointerLeave, { passive: true });
      window.addEventListener('resize', this._onResize, { passive: true });
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }

    _onVisibilityChange() {
      if (!this.options.pauseOnHidden) return;
      if (document.hidden) {
        this.stop();
      } else {
        this.lastTime = 0;
        this.start();
      }
    }

    _onResize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth || 1200;
      this.height = window.innerHeight || 720;
      this.stripHeight = Math.round(160 * Math.max(0.9, Math.min(1.5, this.options.scale)));
      this.canvas.style.height = this.stripHeight + 'px';
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.stripHeight * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      for (let i = 0; i < this.pets.length; i++) {
        this.pets[i].x = Math.max(36, Math.min(this.width - 36, this.pets[i].x));
      }
    }

    _isExcludedTarget(target) {
      const sel = String(this.options.excludeSelector || '').trim();
      if (!sel || !target || !target.closest) return false;
      try {
        return Boolean(target.closest(sel));
      } catch (_) {
        return false;
      }
    }

    _onPointerMove(e) {
      const prevX = this.pointer.x;
      this.pointer.x = e.clientX;
      this.pointer.y = e.clientY;
      this.pointer.vx = prevX > -9000 ? (e.clientX - prevX) : 0;
      this.pointer.active = !this._isExcludedTarget(e.target);
      this.pointer.lastMoveTime = performance.now();
    }

    _onPointerLeave() {
      this.pointer.active = false;
      this.pointer.x = -9999;
      this.pointer.y = -9999;
    }

    _onPointerDown(e) {
      if (this._isDisabled() || !this.options.reactOnClick) return;
      if (this._isExcludedTarget(e.target)) return;

      const groundY = this.height - this.groundOffset;
      const localY = e.clientY;
      if (localY < groundY - 120 * this.options.scale) return;

      let hitAny = false;
      for (let i = this.pets.length - 1; i >= 0; i--) {
        const pet = this.pets[i];
        const petHeight = 52 * this.options.scale * pet.sizeFactor;
        const petWidth = 44 * this.options.scale * pet.sizeFactor;
        const dx = Math.abs(e.clientX - pet.x);
        const dy = groundY - petHeight * 0.48 - localY;
        if (dx <= petWidth * 0.72 && Math.abs(dy) <= petHeight * 0.78) {
          this._excitePet(pet, true);
          hitAny = true;
          break;
        }
      }

      if (!hitAny && localY > groundY - 70) {
        /* Gọi thú gần nhất tò mò chạy tới chỗ vừa click */
        let nearest = null;
        let minDist = 260;
        for (let i = 0; i < this.pets.length; i++) {
          const d = Math.abs(this.pets[i].x - e.clientX);
          if (d < minDist) {
            minDist = d;
            nearest = this.pets[i];
          }
        }
        if (nearest) {
          nearest.targetX = Math.max(40, Math.min(this.width - 40, e.clientX));
          nearest.state = 'walk';
          nearest.stateTimer = 2.4;
          nearest.speedBoost = 1.65;
          this._spawnBubble(nearest, '❓', 1.1);
        }
      }
    }

    _excitePet(pet, withBurst) {
      pet.vy = -5.2 - Math.random() * 1.4;
      pet.jumpY = -0.1;
      pet.state = 'jump';
      pet.stateTimer = 1.1;
      pet.happyTimer = 1.8;
      this._spawnBubble(pet, Math.random() < 0.65 ? '💖' : '✨', 1.4);
      this._spawnPuffs(pet.x, 7, 1.4);

      if (withBurst && global.SnowCursor && global.SnowCursor.instance) {
        const groundY = this.height - this.groundOffset;
        global.SnowCursor.burst(pet.x, groundY - 26 * this.options.scale, 16, 0.85);
      }
    }

    _getAllowedSpecies() {
      const list = Array.isArray(this.options.species)
        ? this.options.species.filter((s) => ALL_SPECIES.includes(s))
        : [];
      return list.length > 0 ? list : ['penguin', 'fox', 'rabbit'];
    }

    _createPet(species, xPos) {
      const baseSpeeds = {
        penguin: 0.72,
        fox: 1.18,
        rabbit: 1.05,
        reindeer: 1.12,
        cat: 0.96,
        bear: 0.64
      };
      const sizeFactors = {
        penguin: 0.95,
        fox: 1.02,
        rabbit: 0.88,
        reindeer: 1.12,
        cat: 0.92,
        bear: 1.14
      };
      const dir = Math.random() < 0.5 ? 1 : -1;
      return {
        species,
        x: xPos !== undefined ? xPos : 60 + Math.random() * Math.max(200, (this.width || 1000) - 120),
        dir,
        baseSpeed: baseSpeeds[species] || 0.9,
        sizeFactor: sizeFactors[species] || 1.0,
        speedBoost: 1.0,
        state: 'walk',
        stateTimer: 2.5 + Math.random() * 4.5,
        walkPhase: Math.random() * Math.PI * 2,
        stepAcc: 0,
        jumpY: 0,
        vy: 0,
        blinkTimer: 1.5 + Math.random() * 3.5,
        isBlinking: false,
        lookUp: 0,
        targetX: null,
        happyTimer: 0,
        wavePhase: 0,
        sleepTimer: 0
      };
    }

    _syncPetsCount(initial) {
      if (!this.options.enabled) {
        this.pets.length = 0;
        return;
      }
      const allowed = this._getAllowedSpecies();
      const targetCount = Math.max(0, Math.min(12, Math.round(this.options.count)));

      /* Đổi loài những con không còn trong danh sách được chọn */
      for (let i = 0; i < this.pets.length; i++) {
        if (!allowed.includes(this.pets[i].species)) {
          const nextSpecies = allowed[i % allowed.length];
          const oldX = this.pets[i].x;
          this.pets[i] = this._createPet(nextSpecies, oldX);
        }
      }

      while (this.pets.length < targetCount) {
        const idx = this.pets.length;
        const species = allowed[idx % allowed.length];
        const spreadX = initial
          ? ((this.width || 1100) * ((idx + 1) / (targetCount + 1))) + (Math.random() - 0.5) * 60
          : (Math.random() < 0.5 ? 25 : Math.max(40, this.width - 25));
        const pet = this._createPet(species, Math.max(36, Math.min((this.width || 1100) - 36, spreadX)));
        if (!initial) {
          pet.dir = pet.x < this.width * 0.5 ? 1 : -1;
          this._spawnPuffs(pet.x, 5, 1.0);
        }
        this.pets.push(pet);
      }

      if (this.pets.length > targetCount) {
        this.pets.length = targetCount;
      }
    }

    _spawnBubble(pet, text, duration = 1.2) {
      this.bubbles.push({
        x: pet.x,
        yOffset: 62 * this.options.scale * pet.sizeFactor,
        text,
        life: 0,
        maxLife: duration,
        vy: -0.35
      });
    }

    _spawnPuffs(x, count = 4, power = 1.0) {
      for (let i = 0; i < count; i++) {
        this.puffs.push({
          x: x + (Math.random() - 0.5) * 18,
          y: -2 - Math.random() * 6,
          vx: (Math.random() - 0.5) * 1.4 * power,
          vy: -(0.5 + Math.random() * 1.3) * power,
          size: (2.2 + Math.random() * 2.8) * this.options.scale,
          life: 0,
          maxLife: 24 + Math.random() * 18
        });
      }
    }

    _spawnFootprint(x, species) {
      if (!this.options.showFootprints) return;
      if (this.footprints.length > 90) this.footprints.shift();
      this.footprints.push({
        x,
        y: (Math.random() - 0.5) * 3,
        size: (species === 'bear' || species === 'reindeer' ? 4.2 : 3.0) * this.options.scale,
        life: 0,
        maxLife: 190
      });
    }

    gatherCenter() {
      const center = this.width * 0.45;
      const spread = Math.min(260, this.width * 0.35);
      for (let i = 0; i < this.pets.length; i++) {
        const pet = this.pets[i];
        const offset = (i - (this.pets.length - 1) * 0.5) * (spread / Math.max(1, this.pets.length));
        pet.targetX = Math.max(45, Math.min(this.width - 45, center + offset));
        pet.state = 'walk';
        pet.stateTimer = 3.2;
        pet.speedBoost = 1.7;
        this._spawnBubble(pet, '❄️', 1.1);
      }
    }

    jumpAll() {
      for (let i = 0; i < this.pets.length; i++) {
        this._excitePet(this.pets[i], i % 2 === 0);
      }
    }

    _updatePet(pet, dt, dtSec) {
      const scale = this.options.scale * pet.sizeFactor;
      const margin = 34 * scale;
      const maxX = Math.max(margin + 20, this.width - margin);
      const minX = margin;

      /* Nháy mắt tự nhiên */
      pet.blinkTimer -= dtSec;
      if (pet.blinkTimer <= 0) {
        if (!pet.isBlinking) {
          pet.isBlinking = true;
          pet.blinkTimer = 0.13;
        } else {
          pet.isBlinking = false;
          pet.blinkTimer = 2.0 + Math.random() * 4.0;
        }
      }

      if (pet.happyTimer > 0) pet.happyTimer = Math.max(0, pet.happyTimer - dtSec);

      /* Tương tác gần con trỏ chuột */
      const groundY = this.height - this.groundOffset;
      const distX = this.pointer.x - pet.x;
      const distY = groundY - 26 * scale - this.pointer.y;
      const distToMouse = Math.hypot(distX, distY);
      const mouseNear = this.pointer.active && distToMouse < 155;

      if (mouseNear) {
        pet.lookUp = Math.min(1, pet.lookUp + 0.12 * dt);
        if (this.options.followCursor && Math.abs(distX) > 26 && pet.state !== 'sleep' && pet.state !== 'jump') {
          pet.dir = distX > 0 ? 1 : -1;
          pet.state = 'walk';
          pet.targetX = Math.max(minX, Math.min(maxX, this.pointer.x));
          pet.speedBoost = Math.abs(distX) > 75 ? 1.35 : 0.95;
        }
        /* Giật mình nhẹ nếu quẹt chuột thật nhanh sát đầu thú */
        if (distToMouse < 42 && Math.abs(this.pointer.vx) > 28 && pet.jumpY === 0) {
          pet.vy = -4.2;
          pet.jumpY = -0.1;
          pet.state = 'jump';
          pet.dir = distX > 0 ? -1 : 1;
          pet.speedBoost = 1.65;
          this._spawnBubble(pet, '❗', 0.9);
          this._spawnPuffs(pet.x, 4, 1.1);
        }
      } else {
        pet.lookUp = Math.max(0, pet.lookUp - 0.08 * dt);
        pet.speedBoost += (1.0 - pet.speedBoost) * 0.05 * dt;
      }

      /* Trọng lực khi nhảy */
      if (pet.jumpY < 0 || pet.vy < 0) {
        pet.vy += 0.34 * dt;
        pet.jumpY += pet.vy * dt;
        if (pet.jumpY >= 0) {
          pet.jumpY = 0;
          pet.vy = 0;
          this._spawnPuffs(pet.x, 4, 0.9);
          if (pet.state === 'jump') {
            pet.state = 'walk';
            pet.stateTimer = 2.0 + Math.random() * 3.0;
          }
        }
      }

      /* Máy trạng thái hành vi */
      pet.stateTimer -= dtSec;
      if (pet.stateTimer <= 0 && pet.jumpY === 0) {
        const roll = Math.random();
        if (pet.state === 'walk' || pet.state === 'slide') {
          if (pet.species === 'penguin' && roll < 0.25) {
            pet.state = 'slide';
            pet.stateTimer = 1.6 + Math.random() * 1.1;
            this._spawnPuffs(pet.x, 5, 1.0);
          } else if (roll < 0.45) {
            pet.state = 'sit';
            pet.stateTimer = 2.0 + Math.random() * 2.8;
          } else if ((pet.species === 'fox' || pet.species === 'cat') && roll < 0.58) {
            pet.state = 'sleep';
            pet.stateTimer = 3.5 + Math.random() * 3.5;
            pet.sleepTimer = 0;
          } else {
            if (Math.random() < 0.35) pet.dir *= -1;
            pet.state = 'walk';
            pet.stateTimer = 3.0 + Math.random() * 4.5;
          }
        } else {
          pet.state = 'walk';
          if (Math.random() < 0.5) pet.dir *= -1;
          pet.stateTimer = 3.2 + Math.random() * 4.8;
        }
      }

      /* Di chuyển ngang */
      const speedMul = this.options.speed * pet.speedBoost;
      if (pet.state === 'walk' || pet.state === 'jump') {
        const moveStep = pet.baseSpeed * speedMul * dt;
        pet.x += pet.dir * moveStep;
        pet.walkPhase += 0.14 * speedMul * dt;
        pet.stepAcc += moveStep;

        if (pet.stepAcc >= 22 * scale) {
          pet.stepAcc = 0;
          if (pet.jumpY === 0) {
            this._spawnFootprint(pet.x, pet.species);
            if (pet.species === 'rabbit') {
              this._spawnPuffs(pet.x, 2, 0.5);
            }
          }
        }
      } else if (pet.state === 'slide') {
        const slideStep = pet.baseSpeed * 2.1 * speedMul * dt;
        pet.x += pet.dir * slideStep;
        pet.stepAcc += slideStep;
        if (pet.stepAcc >= 14) {
          pet.stepAcc = 0;
          this._spawnPuffs(pet.x - pet.dir * 12, 2, 0.7);
        }
      } else if (pet.state === 'sleep') {
        pet.sleepTimer += dtSec;
        if (pet.sleepTimer >= 1.2) {
          pet.sleepTimer = 0;
          this._spawnBubble(pet, '💤', 1.3);
        }
      } else if (pet.state === 'sit') {
        pet.wavePhase += 0.08 * dt;
      }

      /* Tới điểm mục tiêu */
      if (pet.targetX !== null) {
        const diff = pet.targetX - pet.x;
        if (Math.abs(diff) < 16) {
          pet.targetX = null;
          pet.speedBoost = 1.0;
          if (mouseNear && this.options.followCursor) {
            pet.state = 'sit';
            pet.stateTimer = 1.4;
          }
        } else {
          pet.dir = diff > 0 ? 1 : -1;
        }
      }

      /* Đổi chiều mượt ở 2 mép màn hình */
      if (pet.x <= minX) {
        pet.x = minX;
        pet.dir = 1;
        pet.targetX = null;
      } else if (pet.x >= maxX) {
        pet.x = maxX;
        pet.dir = -1;
        pet.targetX = null;
      }
    }

    _drawGround(ctx) {
      if (!this.options.showGround) return;
      const yBottom = this.stripHeight;
      const snowTop = yBottom - 16;

      ctx.save();
      const grad = ctx.createLinearGradient(0, snowTop - 10, 0, yBottom);
      if (this.isLightSurface) {
        grad.addColorStop(0, 'rgba(186, 230, 253, 0)');
        grad.addColorStop(0.55, 'rgba(186, 230, 253, 0.28)');
        grad.addColorStop(1, 'rgba(148, 197, 238, 0.5)');
      } else {
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.55, 'rgba(240, 249, 255, 0.16)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.34)');
      }

      ctx.beginPath();
      ctx.moveTo(0, yBottom);
      ctx.lineTo(0, snowTop + 4);
      const step = 64;
      for (let x = 0; x <= this.width + step; x += step) {
        const mound = Math.sin(x * 0.015) * 3.2 + Math.cos(x * 0.007) * 2.2;
        ctx.lineTo(x, snowTop + mound);
      }
      ctx.lineTo(this.width, yBottom);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }

    _drawFootprints(ctx, groundY, dt) {
      for (let i = this.footprints.length - 1; i >= 0; i--) {
        const f = this.footprints[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          this.footprints.splice(i, 1);
          continue;
        }
        const alpha = (1 - f.life / f.maxLife) * (this.isLightSurface ? 0.35 : 0.42);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.isLightSurface ? '#648dae' : '#ffffff';
        ctx.beginPath();
        ctx.ellipse(f.x, groundY + 1 + f.y, f.size, f.size * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    _drawPuffs(ctx, groundY, dt) {
      for (let i = this.puffs.length - 1; i >= 0; i--) {
        const p = this.puffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.045 * dt;
        const alpha = (1 - p.life / p.maxLife) * 0.85;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.isLightSurface ? '#7aa4c7' : '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, groundY + p.y, p.size * (1 - p.life / p.maxLife * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    _drawBubbles(ctx, groundY, dtSec) {
      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        const b = this.bubbles[i];
        b.life += dtSec;
        if (b.life >= b.maxLife) {
          this.bubbles.splice(i, 1);
          continue;
        }
        const progress = b.life / b.maxLife;
        const y = groundY - b.yOffset - progress * 24;
        const alpha = progress < 0.2 ? progress / 0.2 : 1 - Math.pow((progress - 0.2) / 0.8, 1.5);
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.font = `${Math.round(16 * Math.max(0.85, this.options.scale))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.text, b.x, y);
        ctx.restore();
      }
    }

    _roundRect(ctx, x, y, w, h, r) {
      const radius = Math.min(r, Math.abs(w) * 0.5, Math.abs(h) * 0.5);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    }

    _drawPet(ctx, pet, groundY) {
      const scale = this.options.scale * pet.sizeFactor;
      const strokeOutline = this.isLightSurface ? 'rgba(51, 65, 85, 0.55)' : 'rgba(148, 163, 184, 0.32)';

      let hopOffset = 0;
      if (pet.species === 'rabbit' && pet.state === 'walk' && pet.jumpY === 0) {
        hopOffset = -Math.abs(Math.sin(pet.walkPhase)) * 12;
      }
      const totalY = groundY + pet.jumpY + hopOffset * scale;

      /* Bóng đổ dưới chân trên mặt tuyết */
      const shadowScale = Math.max(0.45, 1 + (pet.jumpY + hopOffset) / 65);
      ctx.save();
      ctx.fillStyle = this.isLightSurface ? 'rgba(51, 65, 85, 0.18)' : 'rgba(2, 6, 23, 0.34)';
      ctx.beginPath();
      ctx.ellipse(pet.x, groundY + 1.5, 16 * scale * shadowScale, 4.2 * scale * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(pet.x, totalY);
      ctx.scale(pet.dir * scale, scale);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const w = pet.state === 'walk' ? Math.sin(pet.walkPhase) : 0;
      const w2 = pet.state === 'walk' ? Math.cos(pet.walkPhase) : 0;
      const bob = pet.state === 'walk' ? Math.abs(Math.sin(pet.walkPhase)) * -2.2 : 0;
      const isSitting = pet.state === 'sit';
      const isSleeping = pet.state === 'sleep';

      ctx.translate(0, bob);

      if (pet.species === 'penguin') {
        this._drawPenguin(ctx, pet, w, isSitting, strokeOutline);
      } else if (pet.species === 'fox') {
        this._drawFox(ctx, pet, w, w2, isSitting, isSleeping, strokeOutline);
      } else if (pet.species === 'rabbit') {
        this._drawRabbit(ctx, pet, w, isSitting, strokeOutline);
      } else if (pet.species === 'reindeer') {
        this._drawReindeer(ctx, pet, w, isSitting, strokeOutline);
      } else if (pet.species === 'cat') {
        this._drawCat(ctx, pet, w, isSitting, isSleeping, strokeOutline);
      } else if (pet.species === 'bear') {
        this._drawBear(ctx, pet, w, isSitting, strokeOutline);
      }

      ctx.restore();
    }

    _drawEye(ctx, x, y, r, isBlinking, isSleeping, lookUp) {
      if (isBlinking || isSleeping) {
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.arc(x, y + 0.5, r * 1.05, 0.15, Math.PI - 0.15);
        ctx.stroke();
        return;
      }
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(x, y - lookUp * 1.1, r, 0, Math.PI * 2);
      ctx.fill();
      /* Điểm sáng lấp lánh trong mắt */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x + r * 0.3, y - r * 0.35 - lookUp * 1.1, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
    }

    _drawPenguin(ctx, pet, w, isSitting, outline) {
      const isSliding = pet.state === 'slide';
      ctx.save();
      if (isSliding) {
        ctx.translate(0, -10);
        ctx.rotate(Math.PI * 0.46);
      } else if (pet.state === 'walk') {
        ctx.rotate(w * 0.08);
      }

      /* Chân cam lạch bạch */
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(-5 + w * 4, -2, 5.2, 2.6, 0, 0, Math.PI * 2);
      ctx.ellipse(5 - w * 4, -2, 5.2, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();

      /* Thân chim cánh cụt mũm mĩm */
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, -19, 14.5, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Bụng trắng */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(2, -17.5, 10, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();

      /* Cánh vẫy */
      ctx.fillStyle = '#0f172a';
      ctx.save();
      ctx.translate(-9, -20);
      ctx.rotate(-0.2 + w * 0.35);
      ctx.beginPath();
      ctx.ellipse(0, 5, 3.8, 8.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      /* Khăn len đỏ ấm áp */
      ctx.fillStyle = '#ef4444';
      this._roundRect(ctx, -11, -26, 22, 5.2, 2.6);
      ctx.fill();
      /* Đuôi khăn bay nhẹ */
      ctx.save();
      ctx.translate(-9, -23);
      ctx.rotate(0.25 + Math.sin(this.elapsedSec * 5 + pet.x * 0.05) * 0.2);
      this._roundRect(ctx, -7, 0, 7.5, 4.2, 2);
      ctx.fill();
      ctx.restore();

      /* Đầu & mặt */
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, -33, 11.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(3.2, -32, 7.5, 7.8, 0, 0, Math.PI * 2);
      ctx.fill();

      /* Má hồng & mắt & mỏ */
      ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
      ctx.beginPath();
      ctx.ellipse(1.5, -29.5, 2.6, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();

      this._drawEye(ctx, 5.8, -34, 2.0, pet.isBlinking, false, pet.lookUp);

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(9.5, -32.2);
      ctx.lineTo(15.2, -30.5);
      ctx.lineTo(9.5, -28.6);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    _drawFox(ctx, pet, w, w2, isSitting, isSleeping, outline) {
      if (isSleeping) {
        /* Cáo tuyết cuộn tròn ngủ */
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, -10, 17, 10.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        /* Đuôi xù quấn quanh */
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.ellipse(-6, -8, 12, 6.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.arc(-15, -7, 4, 0, Math.PI * 2);
        ctx.fill();

        /* Đầu gác lên đuôi */
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(8, -14, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        /* Tai */
        ctx.beginPath();
        ctx.moveTo(3, -21);
        ctx.lineTo(5, -29);
        ctx.lineTo(10, -22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        this._drawEye(ctx, 11, -14.5, 1.8, true, true, 0);
        return;
      }

      const wag = Math.sin(this.elapsedSec * 5.2 + pet.x * 0.04) * 0.25;

      /* Đuôi xù phía sau */
      ctx.save();
      ctx.translate(-14, isSitting ? -10 : -15);
      ctx.rotate(-0.4 + wag);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(-9, 0, 11, 5.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.ellipse(-16, -0.5, 4.5, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      /* 4 chân */
      ctx.strokeStyle = outline;
      ctx.fillStyle = '#f8fafc';
      ctx.lineWidth = 1.3;
      const legOffset = isSitting ? 0 : w * 5;
      const legOffsets = [-10 + legOffset, -5 - legOffset, 6 - legOffset, 11 + legOffset];
      for (let i = 0; i < 4; i++) {
        this._roundRect(ctx, legOffsets[i] - 2.3, -11, 4.6, 11, 2.2);
        ctx.fill();
        ctx.stroke();
      }

      /* Thân cáo trắng tuyết */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, isSitting ? -15 : -16, 15, isSitting ? 11.5 : 9.5, isSitting ? -0.35 : 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Khăn xanh băng */
      ctx.fillStyle = '#38bdf8';
      this._roundRect(ctx, 4, -24, 12, 4.5, 2.2);
      ctx.fill();

      /* Đầu cáo */
      ctx.save();
      ctx.translate(10, -28 - pet.lookUp * 1.5);
      ctx.rotate(-pet.lookUp * 0.14);

      /* Tai sau + tai trước */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(-4, -17);
      ctx.lineTo(2, -9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(4, -17);
      ctx.lineTo(8, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f9a8d4';
      ctx.beginPath();
      ctx.moveTo(1.5, -8);
      ctx.lineTo(4, -14.2);
      ctx.lineTo(6.2, -7.5);
      ctx.closePath();
      ctx.fill();

      /* Khuôn mặt nhọn dễ thương */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(1.5, 0, 10.5, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(9, 1.5, 5.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();

      /* Má hồng, mắt & mũi đen */
      ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
      ctx.beginPath();
      ctx.ellipse(2, 3, 2.5, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();

      this._drawEye(ctx, 5, -1.5, 1.9, pet.isBlinking, false, pet.lookUp);

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(13.5, 1, 2.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawRabbit(ctx, pet, w, isSitting, outline) {
      const earBounce = isSitting ? Math.sin(this.elapsedSec * 4) * 0.08 : w * 0.22;

      /* Đuôi bông tròn */
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-11, -10, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Chân nhỏ */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(-4 - w * 3, -2.5, 5.5, 2.8, 0, 0, Math.PI * 2);
      ctx.ellipse(6 + w * 3, -2.5, 5.5, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Thân tròn */
      ctx.beginPath();
      ctx.ellipse(0, -13, 11.5, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Đầu */
      ctx.save();
      ctx.translate(4, -25 - pet.lookUp * 1.2);
      ctx.rotate(-pet.lookUp * 0.12);

      /* 2 tai dài */
      for (let i = 0; i < 2; i++) {
        ctx.save();
        ctx.translate(i === 0 ? -3 : 2, -7);
        ctx.rotate((i === 0 ? -0.25 : 0.05) - earBounce);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(0, -8, 3.4, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fbcfe8';
        ctx.beginPath();
        ctx.ellipse(0, -8, 1.7, 6.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 9.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(244, 114, 182, 0.5)';
      ctx.beginPath();
      ctx.ellipse(1.5, 3, 2.4, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();

      this._drawEye(ctx, 4.2, -1.2, 1.85, pet.isBlinking, false, pet.lookUp);

      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(8.8, 1.2, 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawReindeer(ctx, pet, w, isSitting, outline) {
      /* Đuôi ngắn */
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(-14, -18, 4, 3, -0.4, 0, Math.PI * 2);
      ctx.fill();

      /* 4 chân với móng guốc */
      const legOffset = isSitting ? 0 : w * 5.5;
      const legs = [-10 + legOffset, -5 - legOffset, 6 - legOffset, 11 + legOffset];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#b47b52';
        this._roundRect(ctx, legs[i] - 2.2, -14, 4.4, 14, 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#451a03';
        ctx.fillRect(legs[i] - 2.2, -3, 4.4, 3);
      }

      /* Thân tuần lộc */
      ctx.fillStyle = '#b47b52';
      ctx.beginPath();
      ctx.ellipse(0, -18, 15, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Bụng kem */
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.ellipse(1, -15, 9.5, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      /* Vòng cổ xanh & chuông vàng */
      ctx.fillStyle = '#22c55e';
      this._roundRect(ctx, 5, -26, 11, 4.2, 2);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(14, -21.5, 2.7, 0, Math.PI * 2);
      ctx.fill();

      /* Đầu tuần lộc */
      ctx.save();
      ctx.translate(10, -31 - pet.lookUp * 1.4);
      ctx.rotate(-pet.lookUp * 0.14);

      /* Gạc nâu */
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.4;
      for (let a = -1; a <= 1; a += 2) {
        ctx.beginPath();
        ctx.moveTo(a * 2, -8);
        ctx.lineTo(a * 4 - 2, -20);
        ctx.moveTo(a * 3 - 1, -14);
        ctx.lineTo(a * 7, -18);
        ctx.moveTo(a * 3 - 1, -16);
        ctx.lineTo(a * 0.5, -21);
        ctx.stroke();
      }

      ctx.fillStyle = '#b47b52';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(1, 0, 9.5, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Mõm kem + mũi đỏ Rudolph phát sáng */
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(8.5, 2, 5.2, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();

      this._drawEye(ctx, 4.5, -1.8, 1.9, pet.isBlinking, false, pet.lookUp);

      const noseGlow = 0.7 + 0.3 * Math.sin(this.elapsedSec * 5);
      ctx.fillStyle = `rgba(244, 63, 94, ${noseGlow})`;
      ctx.shadowColor = '#f43f5e';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(13.5, 1.2, 3.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
    }

    _drawCat(ctx, pet, w, isSitting, isSleeping, outline) {
      if (isSleeping) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, -9, 15, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(8, -13, 8.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(3, -19);
        ctx.lineTo(5, -25);
        ctx.lineTo(9, -20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        this._drawEye(ctx, 10.5, -13, 1.8, true, true, 0);
        return;
      }

      /* Đuôi cong chữ S vẫy mềm mại */
      const tailWave = Math.sin(this.elapsedSec * 3.8 + pet.x * 0.05) * 4;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(-11, -13);
      ctx.bezierCurveTo(-22, -14, -22, -28 + tailWave, -15, -30 + tailWave);
      ctx.stroke();
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      /* Chân mèo */
      const legOffset = isSitting ? 0 : w * 4.5;
      const legs = [-8 + legOffset, -3 - legOffset, 5 - legOffset, 9 + legOffset];
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.3;
      for (let i = 0; i < 4; i++) {
        this._roundRect(ctx, legs[i] - 2, -10, 4, 10, 2);
        ctx.fill();
        ctx.stroke();
      }

      /* Thân mèo */
      ctx.beginPath();
      ctx.ellipse(0, isSitting ? -13 : -14, 12.5, isSitting ? 10 : 8.5, isSitting ? -0.35 : 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Vòng cổ hồng + chuông */
      ctx.fillStyle = '#f472b6';
      this._roundRect(ctx, 3, -21, 10, 3.6, 1.8);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(11.5, -17, 2.2, 0, Math.PI * 2);
      ctx.fill();

      /* Đầu mèo */
      ctx.save();
      ctx.translate(8, -25 - pet.lookUp * 1.3);
      ctx.rotate(-pet.lookUp * 0.12);

      /* Tai mèo tam giác */
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 2; i++) {
        const ox = i === 0 ? -5 : 2;
        ctx.beginPath();
        ctx.moveTo(ox, -5);
        ctx.lineTo(ox + 2.5, -13);
        ctx.lineTo(ox + 5.5, -5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.ellipse(1, 0, 9.5, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Ria mép */
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(8, 1);
      ctx.lineTo(13, 0);
      ctx.moveTo(8, 2.5);
      ctx.lineTo(13, 3.5);
      ctx.stroke();

      this._drawEye(ctx, 4.8, -1.2, 1.9, pet.isBlinking, false, pet.lookUp);

      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(8.5, 1.2, 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawBear(ctx, pet, w, isSitting, outline) {
      /* Đuôi bông nhỏ */
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-15, -14, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* 4 chân mũm mĩm */
      const legOffset = isSitting ? 0 : w * 4.5;
      const legs = [-10 + legOffset, -4 - legOffset, 5 - legOffset, 11 + legOffset];
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 4; i++) {
        this._roundRect(ctx, legs[i] - 3, -11, 6, 11, 2.8);
        ctx.fill();
        ctx.stroke();
      }

      /* Thân gấu Bắc Cực */
      ctx.beginPath();
      ctx.ellipse(0, -18, 16, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Khăn quàng xanh da trời */
      ctx.fillStyle = '#0ea5e9';
      this._roundRect(ctx, 4, -27, 13, 4.8, 2.4);
      ctx.fill();

      /* Đầu gấu tròn */
      ctx.save();
      ctx.translate(10, -31 - pet.lookUp * 1.2);
      ctx.rotate(-pet.lookUp * 0.12);

      /* Tai tròn */
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4, -8, 3.6, 0, Math.PI * 2);
      ctx.arc(4, -8, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(1, 0, 10.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      /* Mõm sáng */
      ctx.fillStyle = '#f0f9ff';
      ctx.beginPath();
      ctx.ellipse(8.2, 2.2, 4.5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(244, 114, 182, 0.42)';
      ctx.beginPath();
      ctx.ellipse(2.5, 2.8, 2.4, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();

      this._drawEye(ctx, 5, -1.6, 1.9, pet.isBlinking, false, pet.lookUp);

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(11.8, 1.2, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _loop(timestamp) {
      if (!this.lastTime) this.lastTime = timestamp;
      const frameMs = timestamp - this.lastTime;
      const dt = Math.min(frameMs / 16.6667, 2.5);
      const dtSec = Math.min(frameMs / 1000, 0.05);
      this.lastTime = timestamp;
      this.elapsedSec += dtSec;

      if (this.options.lightMode === 'auto') {
        this.bgCheckTimer += frameMs;
        if (this.bgCheckTimer > 900) {
          this.bgCheckTimer = 0;
          this._detectLightSurface();
        }
      }

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.stripHeight);

      if (this._isDisabled()) {
        this.rafId = window.requestAnimationFrame(this._loop);
        return;
      }

      const groundY = this.stripHeight - this.groundOffset;

      this._drawGround(ctx);
      this._drawFootprints(ctx, groundY, dt);

      for (let i = 0; i < this.pets.length; i++) {
        this._updatePet(this.pets[i], dt, dtSec);
      }

      /* Sắp xếp theo size nhẹ để con nhỏ ở trước/sau tự nhiên */
      for (let i = 0; i < this.pets.length; i++) {
        this._drawPet(ctx, this.pets[i], groundY);
      }

      this._drawPuffs(ctx, groundY, dt);
      this._drawBubbles(ctx, groundY, dtSec);

      this.rafId = window.requestAnimationFrame(this._loop);
    }

    start() {
      if (!this.rafId) {
        this.lastTime = 0;
        this.rafId = window.requestAnimationFrame(this._loop);
      }
    }

    stop() {
      if (this.rafId) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    updateOptions(partial = {}) {
      const prevSpecies = JSON.stringify(this.options.species);
      const prevCount = this.options.count;
      const prevEnabled = this.options.enabled;
      const prevScale = this.options.scale;

      Object.assign(this.options, partial);
      if (Array.isArray(partial.species)) {
        this.options.species = partial.species.slice();
      }

      if (partial.lightMode !== undefined) {
        this._detectLightSurface();
      }

      if (partial.scale !== undefined && partial.scale !== prevScale) {
        this._onResize();
      }

      if (partial.zIndex !== undefined && this.canvas) {
        this.canvas.style.zIndex = String(this.options.zIndex);
      }

      const needSync =
        partial.enabled !== prevEnabled ||
        partial.count !== prevCount ||
        JSON.stringify(this.options.species) !== prevSpecies;

      if (needSync) {
        this._syncPetsCount(false);
      }

      if (this._isDisabled() && this.ctx) {
        this.ctx.clearRect(0, 0, this.width, this.stripHeight);
      }
    }

    destroy() {
      this.stop();
      window.removeEventListener('pointermove', this._onPointerMove);
      window.removeEventListener('pointerdown', this._onPointerDown);
      document.removeEventListener('mouseleave', this._onPointerLeave);
      window.removeEventListener('resize', this._onResize);
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
      if (this.motionQuery && this.motionQuery.removeEventListener) {
        this.motionQuery.removeEventListener('change', this._onMotionChange);
      }
      if (this.canvas && this.canvas.parentNode) {
        this.canvas.parentNode.removeChild(this.canvas);
      }
      this.pets.length = 0;
      this.footprints.length = 0;
      this.puffs.length = 0;
      this.bubbles.length = 0;
    }
  }

  let defaultInstance = null;
  let pendingOptions = {};

  const SnowPets = {
    SPECIES: ALL_SPECIES,
    DEFAULTS: DEFAULT_OPTIONS,
    init(options = {}) {
      const merged = Object.assign({}, pendingOptions, options);
      pendingOptions = {};
      if (defaultInstance) {
        defaultInstance.updateOptions(merged);
        return defaultInstance;
      }
      defaultInstance = new SnowPetsManager(merged);
      return defaultInstance;
    },
    get instance() {
      return defaultInstance;
    },
    update(options = {}) {
      if (defaultInstance) {
        defaultInstance.updateOptions(options);
      } else {
        Object.assign(pendingOptions, options);
      }
    },
    gather() {
      if (defaultInstance) defaultInstance.gatherCenter();
    },
    jumpAll() {
      if (defaultInstance) defaultInstance.jumpAll();
    },
    refreshTheme() {
      if (defaultInstance) defaultInstance._detectLightSurface();
    },
    destroy() {
      if (defaultInstance) {
        defaultInstance.destroy();
        defaultInstance = null;
      }
    }
  };

  global.SnowPets = SnowPets;

  const currentScript = document.currentScript;
  const isManual = (currentScript && currentScript.getAttribute('data-manual') === 'true') || global.__SNOW_MANUAL_INIT__ === true;
  if (!isManual) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => SnowPets.init(), { once: true });
    } else {
      SnowPets.init();
    }
  }
})(window);
