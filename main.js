/* ============================================
   CBA LLC — Main Script
   Network canvas + scroll animations + nav
   ============================================ */

// --- Network Canvas Animation ---
(function initCanvas() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [], mouse = { x: -1000, y: -1000 };
  const NODE_COUNT = 60;
  const CONNECT_DIST = 180;
  const MOUSE_DIST = 250;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createNodes() {
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Update and draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      n.pulse += 0.02;

      // Bounce
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      // Mouse influence
      const dx = mouse.x - n.x;
      const dy = mouse.y - n.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_DIST) {
        const force = (1 - dist / MOUSE_DIST) * 0.02;
        n.vx += dx * force;
        n.vy += dy * force;
      }

      // Dampen velocity
      n.vx *= 0.99;
      n.vy *= 0.99;

      // Draw node
      const alpha = 0.15 + Math.sin(n.pulse) * 0.08;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 255, ${alpha})`;
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const ddx = n.x - m.x;
        const ddy = n.y - m.y;
        const d = Math.sqrt(ddx * ddx + ddy * ddy);
        if (d < CONNECT_DIST) {
          const lineAlpha = (1 - d / CONNECT_DIST) * 0.06;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(0, 212, 255, ${lineAlpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  createNodes();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
})();


// --- Scroll Reveal ---
(function initReveal() {
  // Add reveal classes to elements
  const selectors = [
    '.section-label',
    '.section-title',
    '.section-subtitle',
    '.about-lead',
    '.about-text > p',
    '.about-roles',
    '.about-card',
    '.pillar-card',
    '.patent-card',
    '.patents-domains',
    '.venture-card',
    '.timeline-item',
    '.contact-block',
    '.hero-badge',
    '.hero-name',
    '.hero-tagline',
    '.hero-stats',
    '.hero-cta'
  ];

  const elements = document.querySelectorAll(selectors.join(','));
  elements.forEach((el, i) => {
    el.classList.add('reveal');
    // Add stagger delay for grid children
    const parent = el.parentElement;
    if (parent) {
      const siblings = parent.querySelectorAll(':scope > .reveal');
      const idx = Array.from(siblings).indexOf(el);
      if (idx > 0 && idx < 5) {
        el.classList.add(`reveal-delay-${idx}`);
      }
    }
  });

  // Hero elements should be visible immediately
  document.querySelectorAll('.hero .reveal').forEach(el => {
    el.classList.add('visible');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


// --- Navigation ---
(function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  // Scroll state
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    nav.classList.toggle('scrolled', scroll > 40);
    lastScroll = scroll;
  }, { passive: true });

  // Mobile menu toggle
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


// --- Bar animation on scroll ---
(function initBars() {
  const bars = document.querySelectorAll('.bar-fill');
  bars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0%';

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          bar.style.width = width;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(bar);
  });
})();
