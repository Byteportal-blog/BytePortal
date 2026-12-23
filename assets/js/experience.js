// BytePortal motion layer: Lenis smooth scroll, GSAP ScrollTrigger reveals,
// a canvas 3D orbit of the tools this blog covers, and small UI affordances (header state, post
// reading progress). Every dependency is optional: if a CDN is blocked or
// the reader prefers reduced motion, the page stays fully usable and static.
(function () {
  'use strict';

  const root = document.documentElement;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const connection = navigator.connection || {};
  const lightMode = reduceQuery.matches || connection.saveData === true;

  const CDN = {
    gsap: 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js',
    scrollTrigger: 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js',
    lenis: 'https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js'
  };

  /* ---------- always-on UI polish (no animation library needed) ---------- */

  const header = document.querySelector('.site-header');
  const postMain = document.querySelector('.post-main');
  const progressBar = postMain ? createProgressBar() : null;

  function createProgressBar() {
    const wrap = document.createElement('div');
    wrap.className = 'reading-progress';
    wrap.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('span');
    wrap.appendChild(fill);
    document.body.appendChild(wrap);
    return fill;
  }

  let scrollQueued = false;

  function syncScrollUi() {
    scrollQueued = false;
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 6);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = 'scaleX(' + value + ')';
    }
  }

  window.addEventListener('scroll', function () {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(syncScrollUi);
  }, { passive: true });
  syncScrollUi();

  initToolOrbit();

  if (lightMode) return;

  /* ---------- helpers ---------- */

  const scripts = {};

  function loadScript(src) {
    if (!scripts[src]) {
      scripts[src] = new Promise(function (resolve, reject) {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = function () {
          delete scripts[src];
          reject(new Error('Failed to load ' + src));
        };
        document.head.appendChild(script);
      });
    }
    return scripts[src];
  }

  /* ---------- GSAP + Lenis + ScrollTrigger ---------- */

  async function initMotion() {
    try {
      await loadScript(CDN.gsap);
      if (!window.gsap) return;
      await Promise.all([loadScript(CDN.scrollTrigger), loadScript(CDN.lenis)]);
      if (!window.ScrollTrigger) return;

      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      gsap.defaults({ ease: 'power3.out', duration: 0.75 });

      initSmoothScroll(gsap, ScrollTrigger);
      initReveals(gsap, ScrollTrigger);
      initHeroMotion(gsap, ScrollTrigger);
    } catch (error) {
      // No motion libraries: the static page is already complete.
    }
  }

  function initSmoothScroll(gsap, ScrollTrigger) {
    if (!window.Lenis) return;
    try {
      const lenis = new window.Lenis({
        autoRaf: false, // GSAP's ticker drives the animation frames
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000); // GSAP reports seconds, Lenis expects ms
      });
      gsap.ticker.lagSmoothing(0);

      document.addEventListener('click', function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
        if (!link) return;
        const hash = link.getAttribute('href');
        if (!hash || hash.length < 2) return;
        const target = document.querySelector(hash);
        if (!target) return;

        event.preventDefault();
        lenis.scrollTo(target, { offset: hash === '#main' ? 0 : -84 });
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      });
    } catch (error) {
      // Lenis unavailable: native scrolling still works with ScrollTrigger.
    }
  }

  function initReveals(gsap, ScrollTrigger) {
    const selectors = [
      '.post-feed > li',
      '.prose figure',
      '.prose .code-block',
      '.prose #quick-answer',
      '.prose table',
      '.site-footer-inner > *'
    ];
    const targets = [];
    const viewport = window.innerHeight;
    const seen = new Set();

    for (const selector of selectors) {
      for (const el of document.querySelectorAll(selector)) {
        if (seen.has(el)) continue;
        seen.add(el);
        if (el.getBoundingClientRect().top > viewport * 0.92) targets.push(el);
      }
    }
    if (!targets.length) return;

    gsap.set(targets, { opacity: 0, y: 26 });
    ScrollTrigger.batch(targets, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.07,
          overwrite: true,
          onComplete: function () {
            // Drop inline styles so CSS :hover transforms take over again.
            gsap.set(batch, { clearProps: 'opacity,transform' });
          }
        });
      }
    });
  }

  function initHeroMotion(gsap, ScrollTrigger) {
    const stage = document.querySelector('.hero-stage');
    if (!stage) return;

    if (window.innerWidth > 900) {
      gsap.to(stage, {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    if (!finePointer.matches) return;
    gsap.set(stage, { transformPerspective: 1100 });
    const rotateX = gsap.quickTo(stage, 'rotationX', { duration: 0.7, ease: 'power3.out' });
    const rotateY = gsap.quickTo(stage, 'rotationY', { duration: 0.7, ease: 'power3.out' });

    stage.addEventListener('pointermove', function (event) {
      const box = stage.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width - 0.5;
      const py = (event.clientY - box.top) / box.height - 0.5;
      rotateY(px * 10);
      rotateX(py * -10);
    });
    stage.addEventListener('pointerleave', function () {
      rotateX(0);
      rotateY(0);
    });
  }

  /* ---------- 3D tool orbit (home page only) ----------
     The actual subjects of this blog's posts, on a rotating sphere
     around a byteportal.tech hub. Canvas 2D with manual projection:
     no WebGL, no CDN weight. Drag to spin; one static frame when
     the reader prefers reduced motion or has data saver on. */

  function initToolOrbit() {
    const canvas = document.getElementById('tool-orbit');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const labels = ['Cursor', 'VS Code', 'Docker', 'n8n', 'Remotion', 'Lovable', 'Spline AI', 'OpenCode', 'Dokploy', 'Coolify', 'Supabase', 'AWS', 'WhatsApp', 'RSCode'];
    const nodes = labels.map(function (label, i) {
      const y = 1 - (i / (labels.length - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const t = i * 2.399963; // golden angle: even spread, no clumping
      return { label: label, x: Math.cos(t) * r, y: y, z: Math.sin(t) * r };
    });

    let w = 0, h = 0, rotY = 0.6, rotX = 0.35, velY = 0.0035;
    let dragging = false, lastX = 0, lastY = 0, visible = true;
    let ink = '#171412', accent = '#b9482b', line = '#ccc4b8';

    function readColors() {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue('--ink').trim() || ink;
      accent = cs.getPropertyValue('--accent').trim() || accent;
      line = cs.getPropertyValue('--line-strong').trim() || line;
      draw();
    }
    readColors();
    new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ['class'] });

    function draw() {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, radius = Math.min(w, h) * 0.36;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const pts = nodes.map(function (n) {
        const x1 = n.x * cosY + n.z * sinY;
        const z1 = -n.x * sinY + n.z * cosY;
        const y1 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const scale = 3 / (3 - z2); // z2 > 0 is toward the viewer
        return { label: n.label, x: cx + x1 * radius * scale, y: cy + y1 * radius * scale, z: z2, scale: scale };
      }).sort(function (a, b) { return a.z - b.z; }); // painter's order

      ctx.lineWidth = 1;
      for (const p of pts) {
        ctx.strokeStyle = line;
        ctx.globalAlpha = 0.25 + 0.45 * ((p.z + 1) / 2);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      ctx.textAlign = 'center';
      for (const p of pts) {
        const depth = (p.z + 1) / 2; // 0 back, 1 front
        ctx.fillStyle = ink;
        ctx.globalAlpha = 0.3 + 0.7 * depth;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.4 * p.scale, 0, 6.2832); ctx.fill();
        if (depth > 0.45) {
          ctx.font = (w < 440 ? '10px' : '11px') + ' "Instrument Sans", ui-sans-serif, system-ui, sans-serif';
          ctx.fillText(p.label, p.x, p.y - 9 * p.scale);
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 6.2832); ctx.fill();
      if (h >= 250) {
        ctx.font = '600 12px "Instrument Sans", ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = ink;
        ctx.fillText('byteportal.tech', cx, cy + 22);
      }
    }

    function resize() {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width; h = box.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rotY += dx * 0.008; velY = dx * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.005));
      draw();
    });
    function endDrag() { dragging = false; }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', resize);

    resize();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    if (lightMode) return; // static frame only

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries.some(function (entry) { return entry.isIntersecting; });
      }, { rootMargin: '120px' }).observe(canvas);
    }
    (function frame() {
      if (visible && !document.hidden) {
        if (!dragging) { rotY += velY; velY += (0.0035 - velY) * 0.02; } // settle back to drift
        draw();
      }
      requestAnimationFrame(frame);
    })();
  }

  function startExperience() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(initMotion, { timeout: 800 });
    } else {
      window.setTimeout(initMotion, 60);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startExperience, { once: true });
  } else {
    startExperience();
  }
})();
