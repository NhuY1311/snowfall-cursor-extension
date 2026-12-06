/**
 * SnowCursor v2.5 - Hiệu ứng hạt tuyết lấp lánh tương tác theo chuột
 * Zero dependencies. Nhúng trực tiếp: <script src="snow-cursor.js"></script>
 */
(function (global) {
  'use strict';

  function initSnowCursorLib(win) {
    'use strict';

    const doc = win.document;

    const COLOR_PALETTES = {
      white: [
        { core: '#ffffff', main: '#ffffff', glow: '#dceeff', lightShadow: '#648dae' },
        { core: '#ffffff', main: '#f4f9ff', glow: '#bae6fd', lightShadow: '#5b86a8' }
      ],
      ice: [
        { core: '#ffffff', main: '#7dd3fc', glow: '#0ea5e9', lightShadow: '#0369a1' },
        { core: '#f0f9ff', main: '#38bdf8', glow: '#0284c7', lightShadow: '#075985' },
        { core: '#ffffff', main: '#bae6fd', glow: '#38bdf8', lightShadow: '#0284c7' }
      ],
      gold: [
        { core: '#ffffff', main: '#fde047', glow: '#f59e0b', lightShadow: '#b45309' },
        { core: '#fffbeb', main: '#facc15', glow: '#d97706', lightShadow: '#92400e' },
        { core: '#ffffff', main: '#fef08a', glow: '#eab308', lightShadow: '#a16207' }
      ],
      pink: [
        { core: '#ffffff', main: '#f9a8d4', glow: '#ec4899', lightShadow: '#be185d' },
        { core: '#fdf2f8', main: '#f472b6', glow: '#db2777', lightShadow: '#9d174d' },
        { core: '#ffffff', main: '#fbcfe8', glow: '#f43f5e', lightShadow: '#be123c' }
      ],
      violet: [
        { core: '#ffffff', main: '#c4b5fd', glow: '#8b5cf6', lightShadow: '#6d28d9' },
        { core: '#f5f3ff', main: '#a78bfa', glow: '#7c3aed', lightShadow: '#5b21b6' },
        { core: '#ffffff', main: '#e9d5ff', glow: '#a855f7', lightShadow: '#7e22ce' }
      ],
      mint: [
        { core: '#ffffff', main: '#6ee7b7', glow: '#10b981', lightShadow: '#047857' },
        { core: '#ecfdf5', main: '#5eead4', glow: '#14b8a6', lightShadow: '#0f766e' },
        { core: '#ffffff', main: '#a7f3d0', glow: '#059669', lightShadow: '#065f46' }
      ],
      rainbow: [
        { core: '#ffffff', main: '#7dd3fc', glow: '#0ea5e9', lightShadow: '#0369a1' },
        { core: '#ffffff', main: '#f9a8d4', glow: '#ec4899', lightShadow: '#be185d' },
        { core: '#ffffff', main: '#fde047', glow: '#f59e0b', lightShadow: '#b45309' },
        { core: '#ffffff', main: '#c4b5fd', glow: '#8b5cf6', lightShadow: '#6d28d9' },
        { core: '#ffffff', main: '#6ee7b7', glow: '#10b981', lightShadow: '#047857' },
        { core: '#ffffff', main: '#fda4af', glow: '#f43f5e', lightShadow: '#be123c' }
      ],
      aurora: [
        { core: '#ffffff', main: '#f0f9ff', glow: '#bae6fd', lightShadow: '#4b7ca1' },
        { core: '#ffffff', main: '#a5f3fc', glow: '#06b6d4', lightShadow: '#0e7490' },
        { core: '#ffffff', main: '#6ee7b7', glow: '#10b981', lightShadow: '#047857' },
        { core: '#ffffff', main: '#7dd3fc', glow: '#0284c7', lightShadow: '#0369a1' },
        { core: '#ffffff', main: '#c4b5fd', glow: '#8b5cf6', lightShadow: '#6d28d9' },
        { core: '#ffffff', main: '#f9a8d4', glow: '#ec4899', lightShadow: '#be185d' },
        { core: '#ffffff', main: '#c4b5fd', glow: '#8b5cf6', lightShadow: '#6d28d9' },
        { core: '#ffffff', main: '#bae6fd', glow: '#38bdf8', lightShadow: '#0284c7' }
      ]
    };

    const FLAKE_TYPES = ['classic', 'fern', 'star', 'diamond', 'flower', 'heart'];

    const PRESETS = {
      winter: {
        colorMode: 'white',
        flakeShape: 'classic',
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
        constellation: false,
        snowAccumulation: false,
        scrollBreeze: true,
        clickBurst: true,
        holdCharge: true,
        cursorGlow: true,
        smoothCursor: false
      },
      christmas: {
        colorMode: 'gold',
        flakeShape: 'fern',
        spawnRate: 1.1,
        particleSize: 1.1,
        sparkleIntensity: 1.4,
        gravity: 0.03,
        wind: -0.06,
        naturalWind: true,
        ambientSnow: true,
        ambientDensity: 0.8,
        cursorForceMode: 'repel',
        repelStrength: 1.0,
        constellation: false,
        snowAccumulation: true,
        scrollBreeze: true,
        clickBurst: true,
        holdCharge: true,
        cursorGlow: true,
        smoothCursor: true
      },
      magic: {
        colorMode: 'aurora',
        flakeShape: 'mixed',
        spawnRate: 1.3,
        particleSize: 1.1,
        sparkleIntensity: 1.6,
        gravity: 0.025,
        wind: 0.0,
        naturalWind: false,
        ambientSnow: true,
        ambientDensity: 0.55,
        cursorForceMode: 'magnet',
        repelStrength: 1.2,
        constellation: true,
        snowAccumulation: false,
        scrollBreeze: true,
        clickBurst: true,
        holdCharge: true,
        cursorGlow: true,
        smoothCursor: true
      },
      blizzard: {
        colorMode: 'ice',
        flakeShape: 'classic',
        spawnRate: 1.6,
        particleSize: 1.0,
        sparkleIntensity: 1.1,
        gravity: 0.055,
        wind: 0.28,
        naturalWind: true,
        ambientSnow: true,
        ambientDensity: 1.4,
        cursorForceMode: 'repel',
        repelStrength: 1.3,
        constellation: false,
        snowAccumulation: true,
        scrollBreeze: true,
        clickBurst: true,
        holdCharge: true,
        cursorGlow: true,
        smoothCursor: false
      },
      sakura: {
        colorMode: 'pink',
        flakeShape: 'emoji',
        customEmoji: '🌸 ✨',
        spawnRate: 0.9,
        particleSize: 1.2,
        sparkleIntensity: 1.1,
        gravity: 0.03,
        wind: 0.14,
        naturalWind: true,
        ambientSnow: true,
        ambientDensity: 0.75,
        cursorForceMode: 'repel',
        repelStrength: 1.1,
        constellation: false,
        snowAccumulation: false,
        scrollBreeze: true,
        clickBurst: true,
        holdCharge: true,
        cursorGlow: true,
        smoothCursor: true
      },
      minimal: {
        colorMode: 'white',
        flakeShape: 'orb',
        spawnRate: 0.7,
        particleSize: 0.75,
        sparkleIntensity: 0.7,
        gravity: 0.02,
        wind: 0.0,
        naturalWind: false,
        ambientSnow: false,
        ambientDensity: 0.4,
        cursorForceMode: 'repel',
        repelStrength: 0.8,
        constellation: false,
        snowAccumulation: false,
        scrollBreeze: true,
        clickBurst: true,
        holdCharge: false,
        cursorGlow: true,
        smoothCursor: false
      }
    };

    const DEFAULT_OPTIONS = {
      enabled: true,
      zIndex: 999999,
      maxParticles: 380,
      spawnRate: 1.0,
      particleSize: 1.0,
      sparkleIntensity: 1.0,
      gravity: 0.035,
      wind: 0.0,
      naturalWind: true,
      colorMode: 'white',
      customColor: '#67e8f9',
      lightMode: 'auto', /* 'auto' | 'dark' | 'light' */
      flakeShape: 'classic',
      customEmoji: '❄️',
      customImage: '',
      ambientSnow: false,
      ambientDensity: 0.8,
      cursorForceMode: 'repel', /* 'repel' | 'magnet' | 'off' */
      repelStrength: 1.0,
      constellation: false,
      snowAccumulation: false,
      scrollBreeze: true,
      clickBurst: true,
      holdCharge: true,
      cursorGlow: true,
      smoothCursor: false,
      idleSparkle: true,
      container: null,
      excludeSelector: '',
      pauseOnHidden: true,
      respectReducedMotion: true,
      autoThrottle: true
    };

    function hexToRgb(hex) {
      const clean = String(hex || '#ffffff').replace('#', '').trim();
      const full = clean.length === 3
        ? clean.split('').map((c) => c + c).join('')
        : clean.padEnd(6, 'f').slice(0, 6);
      const num = parseInt(full, 16);
      if (Number.isNaN(num)) return { r: 255, g: 255, b: 255 };
      return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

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

    function rgbaStr(rgb, alpha) {
      return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
    }

    function mixRgb(a, b, t) {
      return {
        r: Math.round(a.r + (b.r - a.r) * t),
        g: Math.round(a.g + (b.g - a.g) * t),
        b: Math.round(a.b + (b.b - a.b) * t)
      };
    }

    function splitEmojis(raw) {
      const text = String(raw || '❄️').trim();
      if (!text) return ['❄️'];
      const cleaned = text.replace(/\s+/g, '');
      if (!cleaned) return ['❄️'];
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
        const list = Array.from(seg.segment(cleaned), (s) => s.segment).filter(Boolean);
        return list.length ? list.slice(0, 8) : ['❄️'];
      }
      const list = Array.from(cleaned);
      return list.length ? list.slice(0, 8) : ['❄️'];
    }

    class SnowCursorEffect {
      constructor(userOptions = {}) {
        this.options = Object.assign({}, DEFAULT_OPTIONS, userOptions);
        this.particles = [];
        this.ambientParticles = [];
        this.rings = [];
        this.spriteSets = [];
        this.emojiSprites = [];
        this.paletteShades = [];
        this.loadedCustomImage = null;
        this.customImageUrl = '';
        this.isLightSurface = false;
        this.useLighterBlend = true;
        this.dpr = 1;
        this.width = 0;
        this.height = 0;
        this.containerEl = null;
        this.resizeObserver = null;

        /* Bãi tuyết đọng dọc đáy màn hình */
        this.snowColWidth = 8;
        this.snowHeights = new Float32Array(0);
        this.snowMaxHeight = 28;

        this.pointer = {
          x: -9999,
          y: -9999,
          prevX: -9999,
          prevY: -9999,
          vx: 0,
          vy: 0,
          active: false,
          suppressed: false,
          lastMoveTime: 0
        };

        this.smooth = {
          x: -9999,
          y: -9999,
          scale: 1,
          ready: false
        };

        this.charge = {
          active: false,
          startTime: 0,
          x: 0,
          y: 0,
          ratio: 0,
          sparkAcc: 0
        };

        this.perf = {
          slowFrames: 0,
          throttleFactor: 1.0,
          reducedMotion: false
        };

        this.auroraPhase = 0;
        this.scrollGustY = 0;
        this.lastScrollY = win.scrollY || 0;
        this.rafId = null;
        this.lastTime = 0;
        this.elapsedSec = 0;
        this.idleAccumulator = 0;
        this.bgCheckTimer = 0;

        this._onPointerMove = this._onPointerMove.bind(this);
        this._onPointerDown = this._onPointerDown.bind(this);
        this._onPointerUp = this._onPointerUp.bind(this);
        this._onPointerLeave = this._onPointerLeave.bind(this);
        this._onTouchMove = this._onTouchMove.bind(this);
        this._onResize = this._onResize.bind(this);
        this._onScroll = this._onScroll.bind(this);
        this._onWheel = this._onWheel.bind(this);
        this._onVisibilityChange = this._onVisibilityChange.bind(this);
        this._onMotionChange = this._onMotionChange.bind(this);
        this._loop = this._loop.bind(this);

        this._initEnvironmentWatchers();
        this._initCanvas();
        this._loadCustomImageIfNeeded();
        this._buildSprites();
        this._syncAmbientPool();
        this._bindEvents();
        this.start();
      }

      _initEnvironmentWatchers() {
        if (win.matchMedia) {
          this.motionQuery = win.matchMedia('(prefers-reduced-motion: reduce)');
          this.perf.reducedMotion = Boolean(this.motionQuery.matches);
          if (this.motionQuery.addEventListener) {
            this.motionQuery.addEventListener('change', this._onMotionChange);
          }
        }
        const isSmallViewport = (win.innerWidth || 1200) < 768;
        if (this.options.autoThrottle && isSmallViewport) {
          this.perf.throttleFactor = 0.72;
        }
      }

      _onMotionChange(e) {
        this.perf.reducedMotion = Boolean(e.matches);
        if (this._isMotionDisabled() && this.ctx) {
          this._clearAllParticles();
        }
      }

      _isMotionDisabled() {
        return !this.options.enabled || (this.options.respectReducedMotion && this.perf.reducedMotion);
      }

      _resolveContainer() {
        const c = this.options.container;
        if (!c) return null;
        if (typeof c === 'string') {
          try {
            return doc.querySelector(c);
          } catch (_) {
            return null;
          }
        }
        return c && c.nodeType === 1 ? c : null;
      }

      _initCanvas() {
        this.containerEl = this._resolveContainer();
        this.canvas = doc.createElement('canvas');
        this.canvas.id = 'snow-cursor-canvas';
        this._applyCanvasContainerLayout();
        this.ctx = this.canvas.getContext('2d', { alpha: true });

        const attach = () => {
          const parent = this.containerEl || doc.body;
          if (parent && this.canvas.parentNode !== parent) {
            parent.appendChild(this.canvas);
          }
          this._onResize();
          this._detectLightSurface();
          this._buildSprites();
        };

        if (doc.body) {
          attach();
        } else {
          win.addEventListener('DOMContentLoaded', attach, { once: true });
        }
      }

      _applyCanvasContainerLayout() {
        if (this.containerEl) {
          const style = win.getComputedStyle(this.containerEl);
          if (style.position === 'static') {
            this.containerEl.style.position = 'relative';
          }
          Object.assign(this.canvas.style, {
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: String(this.options.zIndex),
            userSelect: 'none'
          });
          if (win.ResizeObserver && !this.resizeObserver) {
            this.resizeObserver = new win.ResizeObserver(this._onResize);
            this.resizeObserver.observe(this.containerEl);
          }
        } else {
          Object.assign(this.canvas.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: String(this.options.zIndex),
            userSelect: 'none'
          });
        }
      }

      _detectLightSurface() {
        const prev = this.isLightSurface;
        if (this.options.lightMode === 'light') {
          this.isLightSurface = true;
          return prev !== this.isLightSurface;
        }
        if (this.options.lightMode === 'dark') {
          this.isLightSurface = false;
          return prev !== this.isLightSurface;
        }

        const target = this.containerEl || doc.body || doc.documentElement;
        if (!target) {
          this.isLightSurface = false;
          return prev !== this.isLightSurface;
        }

        const cs = win.getComputedStyle(target);
        const bg = parseCssColor(cs.backgroundColor);
        let detected = false;

        if (bg && bg.a > 0.25) {
          detected = colorLuminance(bg) > 0.58;
        } else if (cs.backgroundImage && cs.backgroundImage !== 'none') {
          const fg = parseCssColor(cs.color);
          detected = fg ? colorLuminance(fg) < 0.45 : false;
        } else if (doc.documentElement && target !== doc.documentElement) {
          const rootCs = win.getComputedStyle(doc.documentElement);
          const rootBg = parseCssColor(rootCs.backgroundColor);
          if (rootBg && rootBg.a > 0.25) {
            detected = colorLuminance(rootBg) > 0.58;
          } else {
            const fg = parseCssColor(cs.color);
            detected = fg ? colorLuminance(fg) < 0.45 : false;
          }
        }

        this.isLightSurface = detected;
        return prev !== this.isLightSurface;
      }

      _resolvePaletteShades() {
        const mode = this.options.colorMode;
        const lightBg = this.isLightSurface;

        if (mode === 'custom') {
          const base = hexToRgb(this.options.customColor);
          const white = { r: 255, g: 255, b: 255 };
          const dark = { r: 30, g: 41, b: 59 };
          const lum = colorLuminance(base);
          this.useLighterBlend = !lightBg && lum > 0.22;

          const lightTint = mixRgb(base, white, 0.42);
          const coreTint = lum > 0.25 ? white : mixRgb(base, white, 0.72);
          const lightShadow = mixRgb(base, dark, 0.52);

          return [
            { core: coreTint, main: base, glow: base, lightShadow },
            { core: coreTint, main: lightTint, glow: base, lightShadow }
          ];
        }

        this.useLighterBlend = !lightBg;
        const preset = COLOR_PALETTES[mode] || COLOR_PALETTES.white;
        return preset.map((item) => ({
          core: hexToRgb(item.core),
          main: hexToRgb(item.main),
          glow: hexToRgb(item.glow),
          lightShadow: hexToRgb(item.lightShadow || '#475569')
        }));
      }

      _loadCustomImageIfNeeded() {
        const url = String(this.options.customImage || '').trim();
        if (this.options.flakeShape !== 'image' || !url) {
          return;
        }
        if (url === this.customImageUrl && this.loadedCustomImage) {
          return;
        }
        this.customImageUrl = url;
        this.loadedCustomImage = null;

        const img = new win.Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (this.customImageUrl === url) {
            this.loadedCustomImage = img;
            this._buildSprites();
          }
        };
        img.onerror = () => {
          const retry = new win.Image();
          retry.onload = () => {
            if (this.customImageUrl === url) {
              this.loadedCustomImage = retry;
              this._buildSprites();
            }
          };
          retry.src = url;
        };
        img.src = url;
      }

      _buildSprites() {
        this._detectLightSurface();
        const shades = this._resolvePaletteShades();
        this.paletteShades = shades;
        const shapeOpt = this.options.flakeShape;
        const shapesToBuild = shapeOpt === 'mixed'
          ? FLAKE_TYPES
          : (FLAKE_TYPES.includes(shapeOpt) ? [shapeOpt] : ['classic']);

        this.spriteSets = shades.map((shade) => {
          const set = {
            orb: this._buildOrbSprite(shade),
            glint: this._buildGlintSprite(shade),
            shimmer: this._buildShimmerSprite(shade),
            flakes: {}
          };

          shapesToBuild.forEach((shapeName) => {
            set.flakes[shapeName] = this._buildFlakeSprite(shapeName, shade);
          });

          return set;
        });

        this.emojiSprites = [];
        if (shapeOpt === 'emoji') {
          const emojis = splitEmojis(this.options.customEmoji);
          const shade = shades[0];
          this.emojiSprites = emojis.map((ch) => this._buildEmojiSprite(ch, shade));
        }

        this.customImageSprite = null;
        if (shapeOpt === 'image' && this.loadedCustomImage) {
          this.customImageSprite = this._buildCustomImageSprite(this.loadedCustomImage, shades[0]);
        }
      }

      _createSprite(size, drawFn) {
        const off = doc.createElement('canvas');
        off.width = size;
        off.height = size;
        const octx = off.getContext('2d');
        drawFn(octx, size / 2);
        return off;
      }

      _buildOrbSprite(shade) {
        const lightBg = this.isLightSurface;
        return this._createSprite(64, (ctx, c) => {
          if (lightBg) {
            const ring = ctx.createRadialGradient(c, c, 0, c, c, c);
            ring.addColorStop(0.0, rgbaStr(shade.core, 0.98));
            ring.addColorStop(0.28, rgbaStr(shade.main, 0.92));
            ring.addColorStop(0.54, rgbaStr(shade.lightShadow, 0.36));
            ring.addColorStop(0.84, rgbaStr(shade.lightShadow, 0.1));
            ring.addColorStop(1.0, rgbaStr(shade.lightShadow, 0));
            ctx.fillStyle = ring;
            ctx.fillRect(0, 0, c * 2, c * 2);
            return;
          }
          const g = ctx.createRadialGradient(c, c, 0, c, c, c);
          g.addColorStop(0.0, rgbaStr(shade.core, 1));
          g.addColorStop(0.24, rgbaStr(shade.main, 0.94));
          g.addColorStop(0.54, rgbaStr(shade.main, 0.44));
          g.addColorStop(0.82, rgbaStr(shade.glow, 0.14));
          g.addColorStop(1.0, rgbaStr(shade.glow, 0));
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, c * 2, c * 2);
        });
      }

      _buildShimmerSprite(shade) {
        const lightBg = this.isLightSurface;
        return this._createSprite(32, (ctx, c) => {
          const g = ctx.createRadialGradient(c, c, 0, c, c, c);
          g.addColorStop(0.0, rgbaStr(shade.core, 1));
          g.addColorStop(0.36, rgbaStr(shade.main, 0.92));
          g.addColorStop(0.7, rgbaStr(lightBg ? shade.lightShadow : shade.glow, lightBg ? 0.42 : 0.28));
          g.addColorStop(1.0, rgbaStr(shade.glow, 0));
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, c * 2, c * 2);
        });
      }

      _buildGlintSprite(shade) {
        const lightBg = this.isLightSurface;
        return this._createSprite(96, (ctx, c) => {
          const glow = ctx.createRadialGradient(c, c, 0, c, c, c * 0.58);
          glow.addColorStop(0.0, rgbaStr(shade.core, 0.95));
          glow.addColorStop(0.38, rgbaStr(lightBg ? shade.lightShadow : shade.main, lightBg ? 0.42 : 0.52));
          glow.addColorStop(1.0, rgbaStr(shade.glow, 0));
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(c, c, c * 0.58, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.translate(c, c);
          if (lightBg) {
            ctx.shadowColor = rgbaStr(shade.lightShadow, 0.72);
            ctx.shadowBlur = 5;
          }
          for (let i = 0; i < 2; i++) {
            ctx.beginPath();
            ctx.moveTo(0, -c * 0.94);
            ctx.quadraticCurveTo(c * 0.06, -c * 0.06, c * 0.94, 0);
            ctx.quadraticCurveTo(c * 0.06, c * 0.06, 0, c * 0.94);
            ctx.quadraticCurveTo(-c * 0.06, c * 0.06, -c * 0.94, 0);
            ctx.quadraticCurveTo(-c * 0.06, -c * 0.06, 0, -c * 0.94);
            ctx.closePath();
            ctx.fillStyle = i === 0
              ? rgbaStr(shade.main, 0.98)
              : rgbaStr(lightBg ? shade.lightShadow : shade.glow, 0.72);
            ctx.fill();
            ctx.rotate(Math.PI / 4);
            ctx.scale(0.46, 0.46);
          }

          ctx.beginPath();
          ctx.arc(0, 0, c * 0.15, 0, Math.PI * 2);
          ctx.fillStyle = rgbaStr(shade.core, 1);
          ctx.fill();
          ctx.restore();
        });
      }

      _buildEmojiSprite(ch, shade) {
        const lightBg = this.isLightSurface;
        return this._createSprite(104, (ctx, c) => {
          const halo = ctx.createRadialGradient(c, c, 0, c, c, c * 0.78);
          halo.addColorStop(0.0, rgbaStr(shade.main, 0.25));
          halo.addColorStop(1.0, rgbaStr(shade.glow, 0));
          ctx.fillStyle = halo;
          ctx.fillRect(0, 0, c * 2, c * 2);

          ctx.save();
          ctx.font = '56px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = rgbaStr(lightBg ? shade.lightShadow : shade.glow, 0.45);
          ctx.shadowBlur = 6;
          ctx.fillText(ch, c, c + 2);
          ctx.restore();
        });
      }

      _buildCustomImageSprite(img, shade) {
        const lightBg = this.isLightSurface;
        return this._createSprite(104, (ctx, c) => {
          const maxDim = 76;
          const iw = img.naturalWidth || img.width || maxDim;
          const ih = img.naturalHeight || img.height || maxDim;
          const ratio = Math.min(maxDim / iw, maxDim / ih);
          const dw = iw * ratio;
          const dh = ih * ratio;

          ctx.save();
          ctx.shadowColor = rgbaStr(lightBg ? shade.lightShadow : shade.glow, 0.45);
          ctx.shadowBlur = 6;
          ctx.drawImage(img, c - dw * 0.5, c - dh * 0.5, dw, dh);
          ctx.restore();
        });
      }

      _buildFlakeSprite(shapeName, shade) {
        const lightBg = this.isLightSurface;
        return this._createSprite(104, (ctx, c) => {
          const halo = ctx.createRadialGradient(c, c, 0, c, c, c * 0.88);
          if (lightBg) {
            halo.addColorStop(0.0, rgbaStr(shade.lightShadow, 0.22));
            halo.addColorStop(0.55, rgbaStr(shade.lightShadow, 0.08));
            halo.addColorStop(1.0, rgbaStr(shade.lightShadow, 0));
          } else {
            halo.addColorStop(0.0, rgbaStr(shade.main, 0.38));
            halo.addColorStop(0.55, rgbaStr(shade.glow, 0.14));
            halo.addColorStop(1.0, rgbaStr(shade.glow, 0));
          }
          ctx.fillStyle = halo;
          ctx.fillRect(0, 0, c * 2, c * 2);

          ctx.save();
          ctx.translate(c, c);

          const strokePrimary = lightBg && colorLuminance(shade.main) > 0.82
            ? rgbaStr(mixRgb(shade.main, shade.lightShadow, 0.28), 0.98)
            : rgbaStr(shade.main, 0.98);

          ctx.strokeStyle = strokePrimary;
          ctx.fillStyle = strokePrimary;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.shadowColor = lightBg ? rgbaStr(shade.lightShadow, 0.85) : rgbaStr(shade.glow, 0.95);
          ctx.shadowBlur = lightBg ? 6 : 7;

          const r = c * 0.74;

          if (shapeName === 'classic') {
            for (let i = 0; i < 6; i++) {
              ctx.lineWidth = 3.0;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(0, -r);
              ctx.stroke();

              ctx.lineWidth = 2.2;
              const b1 = -r * 0.58;
              const s1 = r * 0.28;
              ctx.beginPath();
              ctx.moveTo(-s1 * 0.82, b1 - s1 * 0.58);
              ctx.lineTo(0, b1);
              ctx.lineTo(s1 * 0.82, b1 - s1 * 0.58);
              ctx.stroke();

              ctx.lineWidth = 1.8;
              const b2 = -r * 0.32;
              const s2 = r * 0.18;
              ctx.beginPath();
              ctx.moveTo(-s2 * 0.82, b2 - s2 * 0.58);
              ctx.lineTo(0, b2);
              ctx.lineTo(s2 * 0.82, b2 - s2 * 0.58);
              ctx.stroke();

              ctx.rotate(Math.PI / 3);
            }
            ctx.fillStyle = rgbaStr(shade.core, 1);
            ctx.beginPath();
            ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
            ctx.fill();
          } else if (shapeName === 'fern') {
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const ang = (Math.PI / 3) * i - Math.PI / 2;
              const hx = Math.cos(ang) * (r * 0.28);
              const hy = Math.sin(ang) * (r * 0.28);
              if (i === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.stroke();

            for (let i = 0; i < 6; i++) {
              ctx.lineWidth = 2.8;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(0, -r * 1.02);
              ctx.stroke();

              for (let k = 1; k <= 3; k++) {
                const pos = -r * (0.28 + k * 0.21);
                const span = r * (0.34 - k * 0.06);
                ctx.lineWidth = 2.0 - k * 0.2;
                ctx.beginPath();
                ctx.moveTo(-span * 0.8, pos - span * 0.52);
                ctx.lineTo(0, pos);
                ctx.lineTo(span * 0.8, pos - span * 0.52);
                ctx.stroke();
              }

              ctx.fillStyle = rgbaStr(shade.core, 0.95);
              ctx.beginPath();
              ctx.arc(0, -r * 1.02, 2.1, 0, Math.PI * 2);
              ctx.fill();

              ctx.rotate(Math.PI / 3);
            }

            ctx.fillStyle = rgbaStr(shade.core, 1);
            ctx.beginPath();
            ctx.arc(0, 0, 4.0, 0, Math.PI * 2);
            ctx.fill();
          } else if (shapeName === 'star') {
            for (let layer = 0; layer < 2; layer++) {
              const outer = layer === 0 ? r * 1.04 : r * 0.68;
              const inner = layer === 0 ? r * 0.22 : r * 0.16;
              ctx.beginPath();
              for (let i = 0; i < 8; i++) {
                const aOuter = (Math.PI / 2) * i - Math.PI / 2;
                const aInner = aOuter + Math.PI / 4;
                if (i === 0) ctx.moveTo(Math.cos(aOuter) * outer, Math.sin(aOuter) * outer);
                else ctx.lineTo(Math.cos(aOuter) * outer, Math.sin(aOuter) * outer);
                ctx.lineTo(Math.cos(aInner) * inner, Math.sin(aInner) * inner);
              }
              ctx.closePath();
              ctx.fillStyle = layer === 0 ? strokePrimary : rgbaStr(shade.core, 0.94);
              ctx.fill();
              if (lightBg && layer === 0) {
                ctx.lineWidth = 1.4;
                ctx.stroke();
              }
              ctx.rotate(Math.PI / 4);
            }
            ctx.fillStyle = rgbaStr(shade.core, 1);
            ctx.beginPath();
            ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (shapeName === 'diamond') {
            ctx.beginPath();
            ctx.moveTo(0, -r * 1.02);
            ctx.lineTo(r * 0.66, 0);
            ctx.lineTo(0, r * 1.02);
            ctx.lineTo(-r * 0.66, 0);
            ctx.closePath();
            ctx.fillStyle = rgbaStr(lightBg ? shade.lightShadow : shade.main, lightBg ? 0.25 : 0.35);
            ctx.fill();
            ctx.lineWidth = 2.8;
            ctx.strokeStyle = strokePrimary;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, -r * 0.56);
            ctx.lineTo(r * 0.36, 0);
            ctx.lineTo(0, r * 0.56);
            ctx.lineTo(-r * 0.36, 0);
            ctx.closePath();
            ctx.fillStyle = rgbaStr(shade.core, 0.9);
            ctx.fill();

            ctx.lineWidth = 1.6;
            ctx.strokeStyle = strokePrimary;
            ctx.beginPath();
            ctx.moveTo(-r * 0.66, 0);
            ctx.lineTo(r * 0.66, 0);
            ctx.moveTo(0, -r * 1.02);
            ctx.lineTo(0, r * 1.02);
            ctx.stroke();
          } else if (shapeName === 'flower') {
            for (let i = 0; i < 6; i++) {
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.bezierCurveTo(-r * 0.36, -r * 0.42, -r * 0.28, -r * 0.95, 0, -r * 0.98);
              ctx.bezierCurveTo(r * 0.28, -r * 0.95, r * 0.36, -r * 0.42, 0, 0);
              ctx.fillStyle = rgbaStr(lightBg ? shade.lightShadow : shade.main, lightBg ? 0.28 : 0.45);
              ctx.fill();
              ctx.lineWidth = 2.2;
              ctx.strokeStyle = strokePrimary;
              ctx.stroke();

              ctx.lineWidth = 1.5;
              ctx.strokeStyle = rgbaStr(shade.core, 0.92);
              ctx.beginPath();
              ctx.moveTo(0, -r * 0.15);
              ctx.lineTo(0, -r * 0.62);
              ctx.stroke();

              ctx.rotate(Math.PI / 3);
            }
            ctx.fillStyle = rgbaStr(shade.core, 1);
            ctx.beginPath();
            ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (shapeName === 'heart') {
            const s = r * 0.92;
            ctx.beginPath();
            ctx.moveTo(0, s * 0.78);
            ctx.bezierCurveTo(-s * 1.15, s * 0.12, -s * 0.95, -s * 0.85, 0, -s * 0.32);
            ctx.bezierCurveTo(s * 0.95, -s * 0.85, s * 1.15, s * 0.12, 0, s * 0.78);
            ctx.closePath();

            ctx.fillStyle = rgbaStr(lightBg ? shade.lightShadow : shade.main, lightBg ? 0.32 : 0.52);
            ctx.fill();
            ctx.lineWidth = 3.0;
            ctx.strokeStyle = strokePrimary;
            ctx.stroke();

            ctx.fillStyle = rgbaStr(shade.core, 0.95);
            ctx.beginPath();
            ctx.arc(-s * 0.32, -s * 0.24, s * 0.14, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        });
      }

      _bindEvents() {
        win.addEventListener('pointermove', this._onPointerMove, { passive: true });
        win.addEventListener('pointerdown', this._onPointerDown, { passive: true });
        win.addEventListener('pointerup', this._onPointerUp, { passive: true });
        win.addEventListener('pointercancel', this._onPointerUp, { passive: true });
        doc.addEventListener('mouseleave', this._onPointerLeave, { passive: true });
        win.addEventListener('touchmove', this._onTouchMove, { passive: true });
        win.addEventListener('resize', this._onResize, { passive: true });
        win.addEventListener('scroll', this._onScroll, { passive: true });
        win.addEventListener('wheel', this._onWheel, { passive: true });
        doc.addEventListener('visibilitychange', this._onVisibilityChange);
      }

      _onScroll() {
        if (!this.options.scrollBreeze || this._isMotionDisabled()) return;
        const curr = win.scrollY || 0;
        const dy = curr - this.lastScrollY;
        this.lastScrollY = curr;
        if (Math.abs(dy) > 0.5) {
          this.scrollGustY = Math.max(-4.5, Math.min(4.5, this.scrollGustY + dy * 0.08));
        }
      }

      _onWheel(e) {
        if (!this.options.scrollBreeze || this._isMotionDisabled()) return;
        const dy = e && Number.isFinite(e.deltaY) ? e.deltaY : 0;
        if (Math.abs(dy) > 0.5) {
          this.scrollGustY = Math.max(-4.2, Math.min(4.2, this.scrollGustY + dy * 0.028));
        }
      }

      _onVisibilityChange() {
        if (!this.options.pauseOnHidden) return;
        if (doc.hidden) {
          this.charge.active = false;
          this.stop();
        } else {
          this.lastTime = 0;
          this.start();
        }
      }

      _initSnowBank() {
        const cols = Math.max(8, Math.ceil((this.width || 1) / this.snowColWidth) + 1);
        const next = new Float32Array(cols);
        if (this.snowHeights.length > 0) {
          const ratio = this.snowHeights.length / cols;
          for (let i = 0; i < cols; i++) {
            next[i] = this.snowHeights[Math.min(this.snowHeights.length - 1, Math.floor(i * ratio))];
          }
        }
        this.snowHeights = next;
      }

      _onResize() {
        this.dpr = Math.min(win.devicePixelRatio || 1, 2);
        if (this.containerEl) {
          this.width = this.containerEl.clientWidth || 1;
          this.height = this.containerEl.clientHeight || 1;
        } else {
          this.width = win.innerWidth;
          this.height = win.innerHeight;
        }
        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        this._initSnowBank();
        this._syncAmbientPool();
      }

      _toLocalCoords(clientX, clientY) {
        if (!this.containerEl) {
          return { x: clientX, y: clientY, inside: true };
        }
        const rect = this.containerEl.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
        return { x, y, inside };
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
        const suppressed = this._isExcludedTarget(e.target);
        const coords = this._toLocalCoords(e.clientX, e.clientY);
        this.pointer.suppressed = suppressed || !coords.inside;
        if (this.charge.active) {
          this.charge.x = coords.x;
          this.charge.y = coords.y;
        }
        if (this.pointer.suppressed) {
          this.pointer.prevX = -9999;
          this.pointer.prevY = -9999;
          if (!coords.inside) this.pointer.active = false;
          return;
        }
        this._handleMove(coords.x, coords.y);
      }

      _onTouchMove(e) {
        if (e.touches && e.touches.length > 0) {
          const t = e.touches[0];
          const suppressed = this._isExcludedTarget(e.target);
          const coords = this._toLocalCoords(t.clientX, t.clientY);
          this.pointer.suppressed = suppressed || !coords.inside;
          if (!this.pointer.suppressed) {
            this._handleMove(coords.x, coords.y);
          }
        }
      }

      _handleMove(x, y) {
        if (this._isMotionDisabled()) return;

        const now = performance.now();
        if (!this.pointer.active || this.pointer.prevX < -9000) {
          this.pointer.prevX = x;
          this.pointer.prevY = y;
        } else {
          this.pointer.prevX = this.pointer.x;
          this.pointer.prevY = this.pointer.y;
        }

        if (!this.smooth.ready) {
          this.smooth.x = x;
          this.smooth.y = y;
          this.smooth.ready = true;
        }

        const dx = x - this.pointer.prevX;
        const dy = y - this.pointer.prevY;
        const dist = Math.hypot(dx, dy);

        this.pointer.x = x;
        this.pointer.y = y;
        this.pointer.vx = dx;
        this.pointer.vy = dy;
        this.pointer.active = true;
        this.pointer.lastMoveTime = now;

        this.auroraPhase += dist * 0.0085;

        const effectiveRate = this.options.spawnRate * this.perf.throttleFactor;
        const step = Math.max(4.8 / Math.max(effectiveRate, 0.25), 2.2);
        const count = Math.min(Math.ceil(dist / step), 26);

        for (let i = 0; i < count; i++) {
          const t = count <= 1 ? 1 : (i + 1) / count;
          const px = this.pointer.prevX + dx * t;
          const py = this.pointer.prevY + dy * t;

          this._spawnTrailParticle(px, py, dx, dy, false);

          if (Math.random() < 0.42 * effectiveRate * this.options.sparkleIntensity) {
            this._spawnTrailParticle(px, py, dx, dy, true);
          }
        }

        /* Thổi tung lớp tuyết đọng nếu chuột lướt sát đáy màn hình */
        if (this.options.snowAccumulation && y >= this.height - 64 && dist > 1.5) {
          this._blowSnowBank(x, Math.min(2.2, dist * 0.075), dx);
        }
      }

      _onPointerDown(e) {
        if (this._isMotionDisabled()) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        if (this._isExcludedTarget(e.target)) return;

        const coords = this._toLocalCoords(e.clientX, e.clientY);
        if (!coords.inside) return;

        if (this.options.holdCharge) {
          this.charge.active = true;
          this.charge.startTime = performance.now();
          this.charge.x = coords.x;
          this.charge.y = coords.y;
          this.charge.ratio = 0;
        } else if (this.options.clickBurst) {
          this.burst(coords.x, coords.y, 26);
        }
      }

      _onPointerUp(e) {
        if (!this.charge.active) return;
        const holdMs = performance.now() - this.charge.startTime;
        const ratio = Math.min(1, Math.max(0, (holdMs - 140) / 1350));
        const cx = Number.isFinite(e.clientX) ? e.clientX : this.charge.x;
        const cy = Number.isFinite(e.clientY) ? e.clientY : this.charge.y;
        const coords = this._toLocalCoords(cx, cy);
        const bx = Number.isFinite(coords.x) ? coords.x : this.charge.x;
        const by = Number.isFinite(coords.y) ? coords.y : this.charge.y;

        this.charge.active = false;
        this.charge.ratio = 0;

        if (this._isMotionDisabled()) return;

        if (holdMs >= 180) {
          const amount = Math.round(28 + ratio * 68);
          this.burst(bx, by, amount, 1 + ratio * 0.85);
          this.rings.push({
            x: bx,
            y: by,
            radius: 10,
            maxRadius: 68 + ratio * 110,
            alpha: 0.85,
            lineWidth: 2.6 + ratio * 2.2
          });
        } else if (this.options.clickBurst) {
          this.burst(bx, by, 26, 1);
        }
      }

      _onPointerLeave() {
        this.pointer.active = false;
        this.pointer.suppressed = false;
        this.pointer.prevX = -9999;
        this.pointer.prevY = -9999;
        this.charge.active = false;
      }

      _pickShadeIndex() {
        const len = Math.max(1, this.spriteSets.length);
        if (this.options.colorMode === 'aurora') {
          return Math.floor(this.auroraPhase) % len;
        }
        return Math.floor(Math.random() * len);
      }

      _pickFlakeVariant() {
        const opt = this.options.flakeShape;
        if (opt === 'mixed') {
          return FLAKE_TYPES[Math.floor(Math.random() * FLAKE_TYPES.length)];
        }
        if (opt === 'emoji' || opt === 'image') {
          return opt;
        }
        if (FLAKE_TYPES.includes(opt)) {
          return opt;
        }
        return 'classic';
      }

      _getParticleCap() {
        return Math.max(40, Math.round(this.options.maxParticles * this.perf.throttleFactor));
      }

      _spawnTrailParticle(x, y, moveDx, moveDy, forceSparkle) {
        const cap = this._getParticleCap();
        if (this.particles.length >= cap) {
          this.particles.shift();
        }

        const sizeMul = this.options.particleSize;
        const isOrbOnly = this.options.flakeShape === 'orb';
        const sparkleBias = Math.min(0.45, 0.24 * this.options.sparkleIntensity);
        const roll = Math.random();

        let kind = 'orb';
        if (forceSparkle) {
          kind = Math.random() < 0.55 ? 'glint' : 'shimmer';
        } else if (!isOrbOnly && roll < 0.42) {
          kind = 'flake';
        } else if (roll < (isOrbOnly ? 0 : 0.42) + sparkleBias) {
          kind = 'glint';
        } else if (roll < (isOrbOnly ? 0.28 : 0.78)) {
          kind = 'shimmer';
        }

        const flakeVariant = kind === 'flake' ? this._pickFlakeVariant() : null;
        const shadeIndex = this._pickShadeIndex();
        const emojiIndex = this.emojiSprites.length
          ? Math.floor(Math.random() * this.emojiSprites.length)
          : 0;

        const spread = kind === 'shimmer' ? 18 : (kind === 'glint' ? 14 : 11);
        const angle = Math.random() * Math.PI * 2;
        const radiusOffset = Math.random() * spread;

        const speed = 0.22 + Math.random() * 1.15;
        const vx = Math.cos(angle) * speed + moveDx * 0.042;
        const vy = Math.sin(angle) * speed + moveDy * 0.042 - 0.16;

        let baseSize;
        if (kind === 'flake') {
          baseSize = (14 + Math.random() * 12) * sizeMul;
        } else if (kind === 'glint') {
          baseSize = (10 + Math.random() * 13) * sizeMul;
        } else if (kind === 'shimmer') {
          baseSize = (3.5 + Math.random() * 4.5) * sizeMul;
        } else {
          baseSize = (6 + Math.random() * 9) * sizeMul;
        }

        const maxLife = (kind === 'glint' || kind === 'shimmer')
          ? 26 + Math.random() * 34
          : 48 + Math.random() * 48;

        const isUpright = flakeVariant === 'heart' || flakeVariant === 'emoji' || flakeVariant === 'image';

        this.particles.push({
          kind,
          flakeVariant,
          shadeIndex,
          emojiIndex,
          x: x + Math.cos(angle) * radiusOffset * 0.65,
          y: y + Math.sin(angle) * radiusOffset * 0.65,
          vx,
          vy,
          size: baseSize,
          life: 0,
          maxLife,
          alpha: 0.82 + Math.random() * 0.18,
          rotation: isUpright ? (Math.random() - 0.5) * 0.42 : Math.random() * Math.PI * 2,
          spin: isUpright
            ? (Math.random() - 0.5) * 0.012
            : (Math.random() - 0.5) * (kind === 'flake' ? 0.045 : 0.03),
          twinkleSpeed: (0.16 + Math.random() * 0.28) * Math.max(0.4, this.options.sparkleIntensity),
          twinklePhase: Math.random() * Math.PI * 2,
          swayAmp: 0.15 + Math.random() * 0.45,
          swayFreq: 0.04 + Math.random() * 0.06,
          swayPhase: Math.random() * Math.PI * 2
        });
      }

      _spawnChargeOrb(cx, cy, ratio) {
        const cap = this._getParticleCap() + 60;
        if (this.particles.length >= cap) {
          this.particles.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const dist = 34 + Math.random() * (34 + ratio * 30);
        const speed = 1.8 + ratio * 2.2;
        const shadeIndex = this._pickShadeIndex();

        this.particles.push({
          kind: Math.random() < 0.5 ? 'glint' : 'shimmer',
          flakeVariant: null,
          shadeIndex,
          emojiIndex: 0,
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          vx: -Math.cos(angle) * speed,
          vy: -Math.sin(angle) * speed,
          size: (6 + Math.random() * 7) * this.options.particleSize,
          life: 0,
          maxLife: 18 + Math.random() * 10,
          alpha: 0.95,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.12,
          twinkleSpeed: 0.35,
          twinklePhase: Math.random() * Math.PI * 2,
          swayAmp: 0,
          swayFreq: 0,
          swayPhase: 0
        });
      }

      burst(x, y, amount = 24, power = 1.0) {
        const sizeMul = this.options.particleSize;
        const isOrbOnly = this.options.flakeShape === 'orb';
        const count = Math.round(amount * Math.max(0.6, this.options.spawnRate) * this.perf.throttleFactor);
        const cap = this._getParticleCap() + 110;

        for (let i = 0; i < count; i++) {
          if (this.particles.length >= cap) {
            this.particles.shift();
          }

          const angle = (Math.PI * 2 * i) / Math.max(1, count) + (Math.random() - 0.5) * 0.35;
          const speed = (1.2 + Math.random() * 3.9) * power;
          const roll = Math.random();

          let kind;
          if (isOrbOnly) {
            kind = roll < 0.48 ? 'orb' : (roll < 0.8 ? 'glint' : 'shimmer');
          } else {
            kind = roll < 0.52 ? 'flake' : (roll < 0.84 ? 'glint' : 'orb');
          }

          const flakeVariant = kind === 'flake' ? this._pickFlakeVariant() : null;
          const shadeIndex = this._pickShadeIndex();
          const emojiIndex = this.emojiSprites.length
            ? Math.floor(Math.random() * this.emojiSprites.length)
            : 0;
          const isUpright = flakeVariant === 'heart' || flakeVariant === 'emoji' || flakeVariant === 'image';

          const baseSize = kind === 'flake'
            ? (15 + Math.random() * 13) * sizeMul * (0.9 + power * 0.15)
            : kind === 'glint'
              ? (12 + Math.random() * 14) * sizeMul
              : (6.5 + Math.random() * 9) * sizeMul;

          this.particles.push({
            kind,
            flakeVariant,
            shadeIndex,
            emojiIndex,
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.5,
            size: baseSize,
            life: 0,
            maxLife: 44 + Math.random() * 44,
            alpha: 1,
            rotation: isUpright ? (Math.random() - 0.5) * 0.42 : Math.random() * Math.PI * 2,
            spin: isUpright ? (Math.random() - 0.5) * 0.015 : (Math.random() - 0.5) * 0.065,
            twinkleSpeed: 0.22 + Math.random() * 0.3,
            twinklePhase: Math.random() * Math.PI * 2,
            swayAmp: 0.2 + Math.random() * 0.35,
            swayFreq: 0.05 + Math.random() * 0.05,
            swayPhase: Math.random() * Math.PI * 2
          });
        }

        if (this.options.snowAccumulation && y >= this.height - 95) {
          this._blowSnowBank(x, 1.8 * power, 0);
        }
      }

      _depositSnowAt(x, amount) {
        if (!this.options.snowAccumulation || this.snowHeights.length === 0) return;
        const idx = Math.max(0, Math.min(this.snowHeights.length - 1, Math.round(x / this.snowColWidth)));
        this.snowHeights[idx] = Math.min(this.snowMaxHeight, this.snowHeights[idx] + amount * 0.65);
        if (idx > 0) {
          this.snowHeights[idx - 1] = Math.min(this.snowMaxHeight, this.snowHeights[idx - 1] + amount * 0.22);
        }
        if (idx + 1 < this.snowHeights.length) {
          this.snowHeights[idx + 1] = Math.min(this.snowMaxHeight, this.snowHeights[idx + 1] + amount * 0.22);
        }
      }

      _blowSnowBank(x, force, dirVx) {
        if (this.snowHeights.length === 0) return;
        const centerCol = Math.round(x / this.snowColWidth);
        const span = 7;
        let totalScooped = 0;

        for (let offset = -span; offset <= span; offset++) {
          const col = centerCol + offset;
          if (col < 0 || col >= this.snowHeights.length) continue;
          const falloff = 1 - Math.abs(offset) / (span + 1);
          const scoop = Math.min(this.snowHeights[col], force * falloff * 1.15);
          if (scoop > 0.08) {
            this.snowHeights[col] -= scoop;
            totalScooped += scoop;
          }
        }

        const emitCount = Math.min(10, Math.floor(totalScooped * 1.2));
        for (let i = 0; i < emitCount; i++) {
          if (this.particles.length >= this._getParticleCap() + 40) break;
          const px = x + (Math.random() - 0.5) * 44;
          const h = this._getSnowHeightAt(px);
          this.particles.push({
            kind: Math.random() < 0.4 ? 'glint' : (Math.random() < 0.5 ? 'orb' : 'shimmer'),
            flakeVariant: null,
            shadeIndex: this._pickShadeIndex(),
            emojiIndex: 0,
            x: px,
            y: this.height - h - 2,
            vx: dirVx * 0.22 + (Math.random() - 0.5) * 2.1,
            vy: -(1.4 + Math.random() * 2.4),
            size: (4.5 + Math.random() * 6.5) * this.options.particleSize,
            life: 0,
            maxLife: 28 + Math.random() * 26,
            alpha: 0.9,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.06,
            twinkleSpeed: 0.28,
            twinklePhase: Math.random() * Math.PI * 2,
            swayAmp: 0.25,
            swayFreq: 0.06,
            swayPhase: Math.random() * Math.PI * 2
          });
        }
      }

      _getSnowHeightAt(x) {
        if (this.snowHeights.length === 0) return 0;
        const idx = Math.max(0, Math.min(this.snowHeights.length - 1, Math.round(x / this.snowColWidth)));
        return this.snowHeights[idx];
      }

      _updateAndDrawSnowBank(ctx, dt) {
        if (!this.options.snowAccumulation || this.snowHeights.length < 3) return;

        const len = this.snowHeights.length;
        /* Làm mịn dần các gò tuyết và tan cực nhẹ theo thời gian */
        let prevVal = this.snowHeights[0];
        for (let i = 1; i < len - 1; i++) {
          const curr = this.snowHeights[i];
          const avg = (prevVal + curr * 2 + this.snowHeights[i + 1]) * 0.25;
          prevVal = curr;
          this.snowHeights[i] = Math.max(0, curr + (avg - curr) * 0.06 * dt - 0.0025 * dt);
        }
        this.snowHeights[0] = Math.max(0, this.snowHeights[0] - 0.0025 * dt);
        this.snowHeights[len - 1] = Math.max(0, this.snowHeights[len - 1] - 0.0025 * dt);

        /* Vẽ đồi tuyết mượt ở đáy */
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        const grad = ctx.createLinearGradient(0, this.height - this.snowMaxHeight - 4, 0, this.height);
        if (this.isLightSurface) {
          grad.addColorStop(0, 'rgba(186, 230, 253, 0.85)');
          grad.addColorStop(1, 'rgba(125, 211, 252, 0.58)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
          grad.addColorStop(1, 'rgba(219, 234, 254, 0.65)');
        }

        ctx.beginPath();
        ctx.moveTo(0, this.height);
        ctx.lineTo(0, this.height - this.snowHeights[0]);
        for (let i = 1; i < len; i++) {
          const xPrev = (i - 1) * this.snowColWidth;
          const yPrev = this.height - this.snowHeights[i - 1];
          const xCurr = i * this.snowColWidth;
          const yCurr = this.height - this.snowHeights[i];
          const midX = (xPrev + xCurr) * 0.5;
          const midY = (yPrev + yCurr) * 0.5;
          ctx.quadraticCurveTo(xPrev, yPrev, midX, midY);
        }
        ctx.lineTo(this.width, this.height - this.snowHeights[len - 1]);
        ctx.lineTo(this.width, this.height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        /* Đường viền sáng phía trên bề mặt tuyết */
        ctx.strokeStyle = this.isLightSurface ? 'rgba(91, 134, 168, 0.45)' : 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      _syncAmbientPool() {
        if (!this.options.ambientSnow || this._isMotionDisabled()) {
          this.ambientParticles.length = 0;
          return;
        }
        const areaScale = Math.min(1.5, Math.max(0.5, (this.width * this.height) / (1280 * 720)));
        const target = Math.min(
          220,
          Math.round(85 * this.options.ambientDensity * areaScale * this.perf.throttleFactor)
        );

        while (this.ambientParticles.length < target) {
          this.ambientParticles.push(this._createAmbientFlake(true));
        }
        if (this.ambientParticles.length > target) {
          this.ambientParticles.length = target;
        }
      }

      _createAmbientFlake(randomY) {
        const depth = 0.42 + Math.random() * 0.68;
        const isOrbOnly = this.options.flakeShape === 'orb';
        const kind = isOrbOnly ? 'orb' : (Math.random() < 0.62 ? 'flake' : (Math.random() < 0.5 ? 'orb' : 'glint'));
        const flakeVariant = kind === 'flake' ? this._pickFlakeVariant() : null;
        const isUpright = flakeVariant === 'heart' || flakeVariant === 'emoji' || flakeVariant === 'image';

        return {
          kind,
          flakeVariant,
          shadeIndex: Math.floor(Math.random() * Math.max(1, this.spriteSets.length)),
          emojiIndex: this.emojiSprites.length
            ? Math.floor(Math.random() * this.emojiSprites.length)
            : 0,
          x: Math.random() * Math.max(1, this.width),
          y: randomY ? Math.random() * Math.max(1, this.height) : -24,
          vx: 0,
          vy: 0,
          depth,
          baseSize: kind === 'flake' ? (11 + Math.random() * 11) : (5 + Math.random() * 6),
          alpha: 0.35 + depth * 0.5,
          rotation: isUpright ? (Math.random() - 0.5) * 0.4 : Math.random() * Math.PI * 2,
          spin: isUpright ? (Math.random() - 0.5) * 0.01 : (Math.random() - 0.5) * 0.028,
          swayAmp: 0.25 + Math.random() * 0.55,
          swayFreq: 0.7 + Math.random() * 1.1,
          swayPhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.5 + Math.random() * 2.5,
          twinklePhase: Math.random() * Math.PI * 2
        };
      }

      _refreshAmbientVariants() {
        const isOrbOnly = this.options.flakeShape === 'orb';
        const setLen = Math.max(1, this.spriteSets.length);
        const emojiLen = this.emojiSprites.length;
        for (let i = 0; i < this.ambientParticles.length; i++) {
          const p = this.ambientParticles[i];
          if (isOrbOnly) {
            p.kind = Math.random() < 0.72 ? 'orb' : 'glint';
            p.flakeVariant = null;
          } else {
            p.kind = Math.random() < 0.65 ? 'flake' : (Math.random() < 0.5 ? 'orb' : 'glint');
            p.flakeVariant = p.kind === 'flake' ? this._pickFlakeVariant() : null;
          }
          p.shadeIndex = Math.floor(Math.random() * setLen);
          p.emojiIndex = emojiLen ? Math.floor(Math.random() * emojiLen) : 0;
          const isUpright = p.flakeVariant === 'heart' || p.flakeVariant === 'emoji' || p.flakeVariant === 'image';
          if (isUpright) {
            p.rotation = (Math.random() - 0.5) * 0.4;
            p.spin = (Math.random() - 0.5) * 0.01;
          }
        }
      }

      _resolveParticleSprite(p) {
        const setCount = this.spriteSets.length;
        if (setCount === 0) return null;
        const set = this.spriteSets[p.shadeIndex % setCount];

        if (p.kind === 'flake') {
          if (p.flakeVariant === 'emoji' && this.emojiSprites.length > 0) {
            return this.emojiSprites[p.emojiIndex % this.emojiSprites.length];
          }
          if (p.flakeVariant === 'image' && this.customImageSprite) {
            return this.customImageSprite;
          }
          return set.flakes[p.flakeVariant] || Object.values(set.flakes)[0] || set.orb;
        }
        return set[p.kind];
      }

      _getEffectiveWind() {
        const base = this.options.wind || 0;
        if (!this.options.naturalWind) return base;
        return base + Math.sin(this.elapsedSec * 0.65) * 0.14 + Math.sin(this.elapsedSec * 1.45) * 0.06;
      }

      _clearAllParticles() {
        this.particles.length = 0;
        this.ambientParticles.length = 0;
        this.rings.length = 0;
        if (this.snowHeights.length > 0) this.snowHeights.fill(0);
        if (this.ctx) {
          this.ctx.clearRect(0, 0, this.width, this.height);
        }
      }

      _drawConstellation(ctx, activeTrailCoords) {
        if (!this.options.constellation || activeTrailCoords.length < 2) return;

        const maxDist = 72;
        const maxDistSq = maxDist * maxDist;
        const len = activeTrailCoords.length;
        const startIdx = Math.max(0, len - 60);
        const shade = this.paletteShades[0] || { main: { r: 255, g: 255, b: 255 }, lightShadow: { r: 91, g: 134, b: 168 } };
        const rgb = this.isLightSurface ? shade.lightShadow : shade.main;

        ctx.save();
        ctx.lineWidth = 1.05;
        for (let i = startIdx; i < len; i++) {
          const a = activeTrailCoords[i];
          let links = 0;
          for (let j = i + 1; j < len && links < 3; j++) {
            const b = activeTrailCoords[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < maxDistSq && dSq > 16) {
              const dist = Math.sqrt(dSq);
              const lineAlpha = (1 - dist / maxDist) * Math.min(a.alpha, b.alpha) * 0.45;
              if (lineAlpha > 0.02) {
                ctx.strokeStyle = rgbaStr(rgb, lineAlpha);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
                links += 1;
              }
            }
          }
        }
        ctx.restore();
      }

      _loop(timestamp) {
        if (!this.lastTime) this.lastTime = timestamp;
        const frameMs = timestamp - this.lastTime;
        const dt = Math.min(frameMs / 16.6667, 2.5);
        const dtSec = Math.min(frameMs / 1000, 0.05);
        this.lastTime = timestamp;
        this.elapsedSec += dtSec;

        if (this.options.colorMode === 'aurora') {
          this.auroraPhase += dtSec * 0.55;
        }

        /* Auto-throttle nếu thiết bị liên tục bị sụt FPS */
        if (this.options.autoThrottle && frameMs > 34 && frameMs < 250) {
          this.perf.slowFrames += 1;
          if (this.perf.slowFrames > 18 && this.perf.throttleFactor > 0.5) {
            this.perf.throttleFactor = Math.max(0.5, this.perf.throttleFactor - 0.12);
            this.perf.slowFrames = 0;
            this._syncAmbientPool();
          }
        } else if (this.perf.slowFrames > 0) {
          this.perf.slowFrames = Math.max(0, this.perf.slowFrames - 1);
        }

        if (this.options.lightMode === 'auto') {
          this.bgCheckTimer += frameMs;
          if (this.bgCheckTimer > 900) {
            this.bgCheckTimer = 0;
            if (this._detectLightSurface()) {
              this._buildSprites();
            }
          }
        }

        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);

        if (this._isMotionDisabled() || this.spriteSets.length === 0) {
          this.rafId = win.requestAnimationFrame(this._loop);
          return;
        }

        const effectiveWind = this._getEffectiveWind();
        const gravity = this.options.gravity;
        const forceMode = this.options.cursorForceMode || 'repel';
        const forceStrength = this.options.repelStrength;
        const forceActive = this.pointer.active && !this.pointer.suppressed && forceMode !== 'off' && forceStrength > 0;

        /* Giảm dần gió cuộn trang */
        const scrollGust = this.options.scrollBreeze ? this.scrollGustY : 0;
        this.scrollGustY *= Math.pow(0.88, dt);
        if (Math.abs(this.scrollGustY) < 0.01) this.scrollGustY = 0;

        /* 1. Rải hạt nhẹ khi chuột đứng yên */
        if (this.options.idleSparkle && this.pointer.active && !this.pointer.suppressed) {
          const idleMs = timestamp - this.pointer.lastMoveTime;
          if (idleMs > 90 && idleMs < 6000) {
            this.idleAccumulator += dt * this.options.spawnRate * this.perf.throttleFactor;
            if (this.idleAccumulator >= 5.5) {
              this.idleAccumulator = 0;
              this._spawnTrailParticle(
                this.pointer.x + (Math.random() - 0.5) * 16,
                this.pointer.y + (Math.random() - 0.5) * 16,
                0,
                0,
                Math.random() < 0.55
              );
            }
          }
        }

        /* 2. Hiệu ứng giữ chuột để tụ năng lượng */
        if (this.charge.active) {
          const holdMs = timestamp - this.charge.startTime;
          if (holdMs > 120) {
            this.charge.ratio = Math.min(1, (holdMs - 120) / 1350);
            this.charge.sparkAcc += dt * (1 + this.charge.ratio * 2.2);
            if (this.charge.sparkAcc >= 2.2) {
              this.charge.sparkAcc = 0;
              this._spawnChargeOrb(this.charge.x, this.charge.y, this.charge.ratio);
            }
          }
        }

        /* 3. Hào quang đầu chuột */
        if (this.options.cursorGlow && this.pointer.active && !this.pointer.suppressed) {
          const glowRadius = 22 * this.options.particleSize;
          const glowIdx = this.options.colorMode === 'aurora'
            ? Math.floor(this.auroraPhase) % this.spriteSets.length
            : 0;
          ctx.save();
          ctx.globalAlpha = this.isLightSurface ? 0.34 : 0.42;
          ctx.drawImage(
            this.spriteSets[glowIdx].orb,
            this.pointer.x - glowRadius,
            this.pointer.y - glowRadius,
            glowRadius * 2,
            glowRadius * 2
          );
          ctx.restore();
        }

        /* 4. Bắt đầu vẽ tuyết đọng & các hạt */
        this._updateAndDrawSnowBank(ctx, dt);

        ctx.save();
        ctx.globalCompositeOperation = this.useLighterBlend ? 'lighter' : 'source-over';

        /* 4a. Tuyết rơi nền toàn màn hình + Chuột đẩy/xoáy tuyết */
        if (this.options.ambientSnow && this.ambientParticles.length > 0) {
          const interactRadius = (forceMode === 'magnet' ? 185 : 118) * Math.max(0.4, forceStrength);
          const sizeMul = this.options.particleSize;

          for (let i = 0; i < this.ambientParticles.length; i++) {
            const p = this.ambientParticles[i];
            const fallSpeed = (0.48 + gravity * 15) * p.depth;
            const sway = Math.sin(this.elapsedSec * p.swayFreq + p.swayPhase) * p.swayAmp;

            p.vx = p.vx * Math.pow(0.93, dt) + (effectiveWind * 1.9 * p.depth + sway * 0.25) * 0.08 * dt;
            p.vy = p.vy * Math.pow(0.92, dt) + (fallSpeed * 0.08 - scrollGust * 0.12 * p.depth) * dt;

            if (forceActive) {
              const dx = p.x - this.pointer.x;
              const dy = p.y - this.pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < interactRadius && dist > 0.1) {
                const factor = 1 - dist / interactRadius;
                if (forceMode === 'magnet') {
                  /* Hút nhẹ vào quỹ đạo + xoáy vòng quanh chuột */
                  const radial = dist > 32 ? -0.45 * factor * forceStrength * dt : 0.35 * forceStrength * dt;
                  const swirl = 0.68 * Math.pow(factor, 0.85) * forceStrength * dt;
                  const nx = dx / dist;
                  const ny = dy / dist;
                  p.vx += nx * radial - ny * swirl;
                  p.vy += ny * radial + nx * swirl;
                } else {
                  const push = Math.pow(factor, 1.55) * 0.72 * forceStrength * dt;
                  p.vx += (dx / dist) * push + this.pointer.vx * 0.018 * factor;
                  p.vy += (dy / dist) * push + this.pointer.vy * 0.018 * factor;
                }
              }
            }

            p.x += (p.vx + effectiveWind * 2.1 * p.depth) * dt;
            p.y += (p.vy + fallSpeed) * dt;
            p.rotation += p.spin * dt;

            const floorLimit = this.options.snowAccumulation
              ? this.height - this._getSnowHeightAt(p.x) - 2
              : this.height + 26;

            if (p.y > floorLimit) {
              if (this.options.snowAccumulation) {
                this._depositSnowAt(p.x, 0.32 * p.depth);
              }
              p.y = -24;
              p.x = Math.random() * this.width;
              p.vx = 0;
              p.vy = 0;
            }
            if (p.x > this.width + 26) p.x = -24;
            else if (p.x < -26) p.x = this.width + 24;

            const twinkle = 0.7 + 0.3 * Math.sin(this.elapsedSec * p.twinkleSpeed + p.twinklePhase);
            const alpha = Math.max(0.05, Math.min(1, p.alpha * twinkle));
            const sprite = this._resolveParticleSprite(p);
            if (!sprite) continue;

            const drawSize = p.baseSize * p.depth * sizeMul;
            ctx.globalAlpha = alpha;
            if (p.kind === 'orb') {
              ctx.drawImage(sprite, p.x - drawSize * 0.5, p.y - drawSize * 0.5, drawSize, drawSize);
            } else {
              ctx.save();
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rotation);
              ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
              ctx.restore();
            }
          }
        }

        /* 4b. Hạt tuyết lấp lánh theo dải chuột & vụ nổ */
        const activeTrailCoords = this.options.constellation ? [] : null;
        const magnetOnTrail = forceActive && forceMode === 'magnet';
        const magnetRadius = 170 * Math.max(0.4, forceStrength);

        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.life += dt;

          if (p.life >= p.maxLife) {
            this.particles.splice(i, 1);
            continue;
          }

          const progress = p.life / p.maxLife;

          p.vx = p.vx * Math.pow(0.965, dt) + effectiveWind * 0.045 * dt;
          p.vy = p.vy * Math.pow(0.972, dt) + (gravity - scrollGust * 0.08) * dt;

          if (magnetOnTrail && p.life > 8) {
            const dx = p.x - this.pointer.x;
            const dy = p.y - this.pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < magnetRadius && dist > 1) {
              const factor = 1 - dist / magnetRadius;
              const nx = dx / dist;
              const ny = dy / dist;
              const radial = dist > 28 ? -0.28 * factor * forceStrength * dt : 0.25 * forceStrength * dt;
              const swirl = 0.45 * factor * forceStrength * dt;
              p.vx += nx * radial - ny * swirl;
              p.vy += ny * radial + nx * swirl;
            }
          }

          const sway = Math.sin(p.life * p.swayFreq + p.swayPhase) * p.swayAmp;
          p.x += (p.vx + sway * 0.35) * dt;
          p.y += p.vy * dt;
          p.rotation += p.spin * dt;

          /* Nếu rơi chạm đồi tuyết ở đáy màn hình -> bồi thêm tuyết */
          if (this.options.snowAccumulation && p.vy > 0 && p.y >= this.height - this._getSnowHeightAt(p.x) - 1) {
            this._depositSnowAt(p.x, p.kind === 'flake' ? 0.55 : 0.28);
            this.particles.splice(i, 1);
            continue;
          }

          const fadeIn = Math.min(1, p.life / 4.5);
          const fadeOut = 1 - Math.pow(progress, 1.65);

          let twinkle = 1;
          let dynamicScale = 1;
          if (p.kind === 'glint') {
            const wave = 0.5 + 0.5 * Math.sin(p.life * p.twinkleSpeed * 2.2 + p.twinklePhase);
            twinkle = 0.18 + 0.82 * Math.pow(wave, 1.5);
            dynamicScale = 0.62 + 0.58 * wave;
          } else if (p.kind === 'shimmer') {
            const wave = 0.5 + 0.5 * Math.sin(p.life * p.twinkleSpeed * 3.1 + p.twinklePhase);
            twinkle = 0.1 + 0.9 * Math.pow(wave, 2.0);
            dynamicScale = 0.75 + 0.4 * wave;
          } else {
            const wave = 0.5 + 0.5 * Math.sin(p.life * p.twinkleSpeed + p.twinklePhase);
            twinkle = 0.7 + 0.3 * wave;
            dynamicScale = 1 - progress * 0.24;
          }

          const finalAlpha = Math.max(0, Math.min(1, p.alpha * fadeIn * fadeOut * twinkle));
          if (finalAlpha <= 0.01) continue;

          if (activeTrailCoords && p.kind !== 'shimmer') {
            activeTrailCoords.push({ x: p.x, y: p.y, alpha: finalAlpha });
          }

          const sprite = this._resolveParticleSprite(p);
          if (!sprite) continue;

          const drawSize = p.size * dynamicScale;
          ctx.globalAlpha = finalAlpha;

          if (p.kind === 'orb' || p.kind === 'shimmer') {
            ctx.drawImage(sprite, p.x - drawSize * 0.5, p.y - drawSize * 0.5, drawSize, drawSize);
          } else {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
            ctx.restore();
          }
        }

        /* 4c. Mạng tinh thể băng nối giữa các hạt tuyết */
        if (activeTrailCoords) {
          this._drawConstellation(ctx, activeTrailCoords);
        }

        /* 4d. Vòng xung lực khi nhả tụ năng lượng */
        const shade0 = this.spriteSets[0];
        const ringColor = this.isLightSurface ? 'rgba(56, 130, 190, ' : 'rgba(255, 255, 255, ';

        for (let i = this.rings.length - 1; i >= 0; i--) {
          const r = this.rings[i];
          r.radius += (r.maxRadius - r.radius) * 0.14 * dt + 1.8 * dt;
          r.alpha *= Math.pow(0.9, dt);
          if (r.alpha <= 0.02 || r.radius >= r.maxRadius) {
            this.rings.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = r.alpha;
          ctx.strokeStyle = `${ringColor}${r.alpha})`;
          ctx.lineWidth = r.lineWidth;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        /* 4e. Vòng tụ năng lượng khi đang giữ chuột */
        if (this.charge.active && this.charge.ratio > 0.02) {
          const ringR = 14 + this.charge.ratio * 24;
          ctx.save();
          ctx.globalAlpha = 0.45 + this.charge.ratio * 0.5;
          ctx.strokeStyle = `${ringColor}0.85)`;
          ctx.lineWidth = 1.6 + this.charge.ratio * 1.8;
          ctx.setLineDash([6, 5]);
          ctx.translate(this.charge.x, this.charge.y);
          ctx.rotate(this.elapsedSec * 2.6);
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, Math.PI * 2);
          ctx.stroke();

          const glintSize = (14 + this.charge.ratio * 22) * this.options.particleSize;
          ctx.drawImage(shade0.glint, -glintSize * 0.5, -glintSize * 0.5, glintSize, glintSize);
          ctx.restore();
        }

        /* 4f. Con trỏ vòng sáng mượt */
        if (this.options.smoothCursor && this.pointer.active && !this.pointer.suppressed && this.smooth.ready) {
          this.smooth.x += (this.pointer.x - this.smooth.x) * Math.min(1, 0.2 * dt);
          this.smooth.y += (this.pointer.y - this.smooth.y) * Math.min(1, 0.2 * dt);
          const velocity = Math.min(18, Math.hypot(this.pointer.vx, this.pointer.vy));
          const targetScale = 1 + velocity * 0.022;
          this.smooth.scale += (targetScale - this.smooth.scale) * Math.min(1, 0.22 * dt);

          const ringSize = 15 * this.smooth.scale;
          ctx.save();
          ctx.globalAlpha = this.isLightSurface ? 0.65 : 0.72;
          ctx.strokeStyle = `${ringColor}0.75)`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(this.smooth.x, this.smooth.y, ringSize, 0, Math.PI * 2);
          ctx.stroke();

          const starSz = 16 * this.options.particleSize;
          ctx.globalAlpha = 0.9;
          ctx.drawImage(shade0.glint, this.smooth.x - starSz * 0.5, this.smooth.y - starSz * 0.5, starSz, starSz);
          ctx.restore();
        }

        ctx.restore();
        this.rafId = win.requestAnimationFrame(this._loop);
      }

      start() {
        if (!this.rafId) {
          this.lastTime = 0;
          this.rafId = win.requestAnimationFrame(this._loop);
        }
      }

      stop() {
        if (this.rafId) {
          win.cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      }

      updateOptions(partial = {}) {
        const prevContainer = this.options.container;
        const needRebuild =
          (partial.colorMode !== undefined && partial.colorMode !== this.options.colorMode) ||
          (partial.customColor !== undefined && partial.customColor !== this.options.customColor) ||
          (partial.lightMode !== undefined && partial.lightMode !== this.options.lightMode) ||
          (partial.flakeShape !== undefined && partial.flakeShape !== this.options.flakeShape) ||
          (partial.customEmoji !== undefined && partial.customEmoji !== this.options.customEmoji) ||
          (partial.customImage !== undefined && partial.customImage !== this.options.customImage);

        const needAmbientSync =
          (partial.ambientSnow !== undefined && partial.ambientSnow !== this.options.ambientSnow) ||
          (partial.ambientDensity !== undefined && partial.ambientDensity !== this.options.ambientDensity) ||
          (partial.enabled !== undefined && partial.enabled !== this.options.enabled);

        Object.assign(this.options, partial);

        if (partial.snowAccumulation === false && this.snowHeights.length > 0) {
          this.snowHeights.fill(0);
        }

        if (partial.container !== undefined && partial.container !== prevContainer) {
          if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
          }
          this.containerEl = this._resolveContainer();
          const parent = this.containerEl || doc.body;
          if (parent && this.canvas) {
            parent.appendChild(this.canvas);
            this._applyCanvasContainerLayout();
            this._onResize();
          }
        }

        if (needRebuild) {
          this._loadCustomImageIfNeeded();
          this._buildSprites();
          this._refreshAmbientVariants();
        }

        if (needAmbientSync) {
          this._syncAmbientPool();
        }

        if (partial.zIndex !== undefined && this.canvas) {
          this.canvas.style.zIndex = String(this.options.zIndex);
        }

        if (this._isMotionDisabled()) {
          this._clearAllParticles();
        }
      }

      destroy() {
        this.stop();
        win.removeEventListener('pointermove', this._onPointerMove);
        win.removeEventListener('pointerdown', this._onPointerDown);
        win.removeEventListener('pointerup', this._onPointerUp);
        win.removeEventListener('pointercancel', this._onPointerUp);
        doc.removeEventListener('mouseleave', this._onPointerLeave);
        win.removeEventListener('touchmove', this._onTouchMove);
        win.removeEventListener('resize', this._onResize);
        win.removeEventListener('scroll', this._onScroll);
        win.removeEventListener('wheel', this._onWheel);
        doc.removeEventListener('visibilitychange', this._onVisibilityChange);
        if (this.motionQuery && this.motionQuery.removeEventListener) {
          this.motionQuery.removeEventListener('change', this._onMotionChange);
        }
        if (this.resizeObserver) {
          this.resizeObserver.disconnect();
          this.resizeObserver = null;
        }
        if (this.canvas && this.canvas.parentNode) {
          this.canvas.parentNode.removeChild(this.canvas);
        }
        this._clearAllParticles();
      }
    }

    let defaultInstance = null;
    let pendingOptions = {};

    const SnowCursor = {
      PRESETS,
      DEFAULTS: DEFAULT_OPTIONS,
      init(options = {}) {
        const merged = Object.assign({}, pendingOptions, options);
        pendingOptions = {};
        if (defaultInstance) {
          defaultInstance.updateOptions(merged);
          return defaultInstance;
        }
        defaultInstance = new SnowCursorEffect(merged);
        return defaultInstance;
      },
      get instance() {
        return defaultInstance;
      },
      applyPreset(name) {
        const preset = PRESETS[name];
        if (!preset) return null;
        return this.init(preset);
      },
      update(options = {}) {
        if (defaultInstance) {
          defaultInstance.updateOptions(options);
        } else {
          Object.assign(pendingOptions, options);
        }
      },
      burst(x, y, amount, power) {
        if (defaultInstance) defaultInstance.burst(x, y, amount, power);
      },
      refreshTheme() {
        if (defaultInstance && defaultInstance._detectLightSurface()) {
          defaultInstance._buildSprites();
        }
      },
      destroy() {
        if (defaultInstance) {
          defaultInstance.destroy();
          defaultInstance = null;
        }
      }
    };

    win.SnowCursor = SnowCursor;
  }

  initSnowCursorLib(global);
  if (global.SnowCursor) {
    global.SnowCursor._factorySource = initSnowCursorLib.toString();
  }

  const currentScript = document.currentScript;
  const isManual = (currentScript && currentScript.getAttribute('data-manual') === 'true') || global.__SNOW_MANUAL_INIT__ === true;
  if (!isManual) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => global.SnowCursor.init(), { once: true });
    } else {
      global.SnowCursor.init();
    }
  }
})(window);
