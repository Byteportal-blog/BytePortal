// BytePortal motion layer: Lenis smooth scroll, GSAP ScrollTrigger reveals,
// a lazy Vanta.NET 3D hero, and small UI affordances (header state, post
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
    lenis: 'https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js',
    three: 'https://cdn.jsdelivr.net/npm/three@0.134.0/build/three.min.js',
    vanta: 'https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.net.min.js'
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

  const postCount = document.querySelector('#post-feed') ? document.querySelectorAll('#post-feed > li').length : null;
  if (postCount !== null) {
    for (const el of document.querySelectorAll('[data-post-count]')) {
      el.textContent = String(postCount);
    }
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

  function whenIdle(fn) {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(fn, { timeout: 2200 });
    } else {
      window.setTimeout(fn, 600);
    }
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

  /* ---------- Vanta.NET 3D hero (home page only, lazy) ---------- */

  function hasWebGL() {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (error) {
      return false;
    }
  }

  function vantaOptions(el) {
    const dark = root.classList.contains('dark');
    return {
      el: el,
      mouseControls: finePointer.matches,
      touchControls: false,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 1,
      color: dark ? 0xe17a5c : 0xb9482b,
      backgroundColor: dark ? 0x171412 : 0xfffdf9,
      points: 9,
      maxDistance: 23,
      spacing: 18,
      showDots: true
    };
  }

  function mountVanta(el) {
    if (!window.VANTA || !window.VANTA.NET) return;

    let dark = root.classList.contains('dark');
    let effect = window.VANTA.NET(vantaOptions(el));
    el.classList.add('is-live');

    // Re-tint the scene when the reader flips light/dark mode.
    new MutationObserver(function () {
      const next = root.classList.contains('dark');
      if (next === dark) return;
      dark = next;
      try {
        if (effect) effect.destroy();
      } catch (error) { /* already gone */ }
      el.replaceChildren();
      effect = window.VANTA.NET(vantaOptions(el));
      el.classList.add('is-live');
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
  }

  function initVanta(el) {
    if (!hasWebGL()) return;
    loadScript(CDN.three)
      .then(function () { return loadScript(CDN.vanta); })
      .then(function () { mountVanta(el); })
      .catch(function () { /* keep the CSS orbital fallback */ });
  }

  function scheduleVanta() {
    const el = document.getElementById('hero-3d');
    if (!el) return;
    if (/(^|-)2g$/.test(connection.effectiveType || '')) return;

    const start = function () {
      whenIdle(function () { initVanta(el); });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
        observer.disconnect();
        start();
      }, { rootMargin: '200px' });
      observer.observe(el);
    } else {
      start();
    }
  }

  function startExperience() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(initMotion, { timeout: 800 });
    } else {
      window.setTimeout(initMotion, 60);
    }
    scheduleVanta();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startExperience, { once: true });
  } else {
    startExperience();
  }
})();
