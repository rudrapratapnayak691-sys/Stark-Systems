/**
 * HERO ARMORY — Animations & Scroll
 * Uses GSAP + ScrollTrigger when available, with graceful fallback.
 */

const Anim = {
  init() {
    this.createParticles();
    this.initLoader();
    this.initReveal();
    this.initNavScroll();

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      this.initGSAP();
    }
  },

  createParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 12 + 's';
      p.style.animationDuration = 10 + Math.random() * 10 + 's';
      p.style.width = p.style.height = (1 + Math.random() * 2) + 'px';
      container.appendChild(p);
    }
  },

  initLoader() {
    const loader = document.getElementById('loader');
    const bar = document.querySelector('.loader-progress');
    const pct = document.querySelector('.loader-percent');
    if (!loader) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('hidden');
          document.body.style.overflow = '';
        }, 400);
      }
      if (bar) bar.style.width = progress + '%';
      if (pct) pct.textContent = Math.floor(progress) + '%';
    }, 120);

    document.body.style.overflow = 'hidden';
  },

  initReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
    if (!els.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => io.observe(el));
  },

  initNavScroll() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  },

  initGSAP() {
    // Hero title stagger
    const titleLines = document.querySelectorAll('.hero-title span');
    if (titleLines.length) {
      gsap.from(titleLines, {
        y: 80,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.6
      });
    }

    gsap.from('.hero-sub, .hero-cta', {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power2.out',
      delay: 1.1
    });

    // Parallax-ish glow
    const glow = document.querySelector('.hero-glow-circle');
    if (glow) {
      gsap.to(glow, {
        scale: 1.08,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }

    // Section reveals
    gsap.utils.toArray('.section-title').forEach(el => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%'
        }
      });
    });

    // Armor cards cascade
    gsap.utils.toArray('.armor-card').forEach((card, i) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.6,
        delay: (i % 6) * 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 92%'
        }
      });
    });
  }
};

window.Anim = Anim;
EOF