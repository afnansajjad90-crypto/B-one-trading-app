/* ================================================================
   QUICKSTRIKE — App Logic
   Ticker Engine · Theme Toggle · Micro-Interactions · Charts
   ================================================================ */

(function () {
  'use strict';

  /* ---- Market Ticker Data ---- */
  const TICKER_DATA = [
    { symbol: 'EUR/USD', price: 1.0873, change: -0.12 },
    { symbol: 'XAU/USD', price: 2341.50, change: +1.08 },
    { symbol: 'ETH/USD', price: 3214.80, change: +5.20 },
    { symbol: 'GBP/JPY', price: 192.45, change: -0.45 },
    { symbol: 'NAS100', price: 18245.0, change: +0.89 },
    { symbol: 'BTC/USD', price: 67432.0, change: +2.45 },
    { symbol: 'US30', price: 38920.0, change: +0.34 },
    { symbol: 'S&P500', price: 5210.50, change: -0.18 },
  ];

  /* ================================================================
     1. TICKER ENGINE
     ================================================================ */
  function buildTicker() {
    const track = document.getElementById('ticker-track');
    if (!track) return;

    const createItems = () =>
      TICKER_DATA.map((d) => {
        const up = d.change >= 0;
        const sign = up ? '+' : '';
        return `<div class="ticker__item">
          <span class="ticker__dot ticker__dot--${up ? 'up' : 'down'}"></span>
          <span class="symbol">${d.symbol}</span>
          <span class="price">${formatPrice(d.price)}</span>
          <span class="ticker__change--${up ? 'up' : 'down'}">${sign}${d.change.toFixed(2)}%</span>
        </div>`;
      }).join('');

    // Duplicate for seamless infinite scroll
    track.innerHTML = createItems() + createItems();

    // Simulate price updates every 4 seconds
    setInterval(() => {
      TICKER_DATA.forEach((d) => {
        const delta = (Math.random() - 0.48) * 0.3;
        d.change = parseFloat((d.change + delta).toFixed(2));
        d.price = parseFloat((d.price * (1 + delta / 100)).toFixed(2));
      });
      track.innerHTML = createItems() + createItems();
    }, 4000);
  }

  function formatPrice(p) {
    if (p >= 10000) return p.toFixed(0);
    if (p >= 100) return p.toFixed(2);
    return p.toFixed(4);
  }

  /* ================================================================
     2. THEME TOGGLE
     ================================================================ */
  function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    if (!toggle) return;

    const saved = localStorage.getItem('qs-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);

    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('qs-theme', next);
    });

    function applyTheme(t) {
      document.documentElement.setAttribute('data-theme', t);
      if (icon) icon.textContent = t === 'dark' ? '☀️' : '🌙';
      // Redraw charts for new theme
      setTimeout(() => {
        drawChart('canvas-1step', generateChartData(60, 'uptrend'));
        drawChart('canvas-2step', generateChartData(60, 'steady'));
      }, 100);
    }
  }

  /* ================================================================
     3. NAVIGATION
     ================================================================ */
  function initNav() {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('menu-toggle');
    const mobile = document.getElementById('mobile-menu');

    // Sticky shadow on scroll
    if (nav) {
      window.addEventListener('scroll', () => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 10);
      }, { passive: true });
    }

    // Mobile menu
    if (toggle && mobile) {
      toggle.addEventListener('click', () => {
        const open = toggle.classList.toggle('is-open');
        mobile.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open);
        document.body.style.overflow = open ? 'hidden' : '';
      });

      // Close on link click
      mobile.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', () => {
          toggle.classList.remove('is-open');
          mobile.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    // Active link highlight on scroll
    const sections = document.querySelectorAll('[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      navLinks.forEach((l) => {
        l.classList.toggle('nav__link--active', l.getAttribute('href') === '#' + current);
      });
    }, { passive: true });
    // Smooth scroll for hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Handle hash on load
    if (window.location.hash) {
      setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 500);
    }
  }

  /* ================================================================
     4. CARD MICRO-INTERACTIONS
     ================================================================ */
  function initCards() {
    document.querySelectorAll('.card').forEach((card) => {
      // Mouse-follow radial glow
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });

      card.addEventListener('mouseleave', () => {
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      });

      // Keyboard interaction
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const btn = card.querySelector('.btn');
          if (btn) btn.click();
        }
      });
    });

    // CTA button ripple effect
    document.querySelectorAll('.btn--dark, .btn--ghost, .btn--primary').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
          position:absolute; border-radius:50%; pointer-events:none;
          width:${size}px; height:${size}px;
          left:${e.clientX - rect.left - size / 2}px;
          top:${e.clientY - rect.top - size / 2}px;
          background:rgba(255,215,0,0.3);
          transform:scale(0); animation:ripple 0.6s ease-out forwards;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      });
    });

    // Add ripple keyframe
    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0;}}';
      document.head.appendChild(style);
    }
  }

  /* ================================================================
     5. SCROLL REVEAL (Intersection Observer)
     ================================================================ */
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  /* ================================================================
     6. CANVAS CHART RENDERING
     ================================================================ */
  function generateChartData(points, trend) {
    const data = [];
    let price = trend === 'uptrend' ? 100 : 120;
    for (let i = 0; i < points; i++) {
      const volatility = trend === 'uptrend' ? 3 : 2;
      const drift = trend === 'uptrend' ? 0.3 : 0.05;
      const open = price;
      const close = open + (Math.random() - 0.45) * volatility + drift;
      const high = Math.max(open, close) + Math.random() * 1.5;
      const low = Math.min(open, close) - Math.random() * 1.5;
      data.push({ open, high, low, close });
      price = close;
    }
    return data;
  }

  function drawChart(canvasId, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = isDark ? '#12121a' : '#f3f3f4';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 1; i < 5; i++) {
      const y = (h / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Price range
    const allPrices = data.flatMap((d) => [d.high, d.low]);
    const minP = Math.min(...allPrices);
    const maxP = Math.max(...allPrices);
    const range = maxP - minP || 1;
    const pad = 16;

    const barW = Math.max(2, (w - pad * 2) / data.length * 0.6);
    const gap = (w - pad * 2) / data.length;

    const toY = (p) => pad + ((maxP - p) / range) * (h - pad * 2);

    // Draw candlesticks
    data.forEach((d, i) => {
      const x = pad + i * gap + gap / 2;
      const bullish = d.close >= d.open;
      const color = bullish
        ? (isDark ? '#22c55e' : '#16a34a')
        : (isDark ? '#ef4444' : '#dc2626');

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, toY(d.high));
      ctx.lineTo(x, toY(d.low));
      ctx.stroke();

      // Body
      ctx.fillStyle = color;
      const bodyTop = toY(Math.max(d.open, d.close));
      const bodyBot = toY(Math.min(d.open, d.close));
      const bodyH = Math.max(1, bodyBot - bodyTop);
      ctx.fillRect(x - barW / 2, bodyTop, barW, bodyH);
    });

    // Moving average line
    ctx.beginPath();
    ctx.strokeStyle = isDark ? 'rgba(255,215,0,0.5)' : 'rgba(112,93,0,0.4)';
    ctx.lineWidth = 1.5;
    const period = 8;
    for (let i = period; i < data.length; i++) {
      let sum = 0;
      for (let j = i - period; j < i; j++) sum += data[j].close;
      const ma = sum / period;
      const x = pad + i * gap + gap / 2;
      const y = toY(ma);
      if (i === period) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function initCharts() {
    const data1 = generateChartData(60, 'uptrend');
    const data2 = generateChartData(60, 'steady');
    drawChart('canvas-1step', data1);
    drawChart('canvas-2step', data2);

    // Redraw on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        drawChart('canvas-1step', data1);
        drawChart('canvas-2step', data2);
      }, 200);
    });
  }

  /* ================================================================
     7. PRICING LOGIC
     ================================================================ */
  const PRICING_DATA = {
    '1step': {
      '5k': { target: '10%', daily: '4%', max: '8%' },
      '10k': { target: '10%', daily: '4%', max: '8%' },
      '25k': { target: '10%', daily: '4%', max: '8%' },
      '50k': { target: '10%', daily: '4%', max: '8%' },
      '100k': { target: '10%', daily: '4%', max: '8%' }
    },
    '2step': {
      '5k': { target: '8% / 5%', daily: '4%', max: '8%' },
      '10k': { target: '8% / 5%', daily: '4%', max: '8%' },
      '25k': { target: '8% / 5%', daily: '4%', max: '8%' },
      '50k': { target: '8% / 5%', daily: '4%', max: '8%' },
      '100k': { target: '8% / 5%', daily: '4%', max: '8%' }
    }
  };

  function initPricing() {
    const switcher = document.querySelector('.pricing-switcher');
    const btns = document.querySelectorAll('.pricing-switcher__btn');
    const cards = document.querySelectorAll('.pricing-card');

    if (!switcher) return;

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        
        // Update active class
        btns.forEach(b => b.classList.remove('pricing-switcher__btn--active'));
        btn.classList.add('pricing-switcher__btn--active');
        
        // Update switcher indicator
        switcher.dataset.active = type;

        // Update card data with animation
        cards.forEach(card => {
          const tier = card.dataset.tier;
          const data = PRICING_DATA[type][tier];
          
          if (data) {
            const targetEl = card.querySelector('.spec-target');
            const dailyEl = card.querySelector('.spec-daily');
            const maxEl = card.querySelector('.spec-max');

            // Subtle fade animation
            [targetEl, dailyEl, maxEl].forEach(el => {
              el.style.opacity = '0';
              setTimeout(() => {
                if (el === targetEl) el.textContent = data.target;
                if (el === dailyEl) el.textContent = data.daily;
                if (el === maxEl) el.textContent = data.max;
                el.style.opacity = '1';
              }, 200);
            });
          }
        });
      });
    });

    // Handle Join Challenge button clicks
    document.querySelectorAll('.pricing-card__cta').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = e.target.closest('.pricing-card');
        const tier = card.dataset.tier;
        const balance = card.querySelector('.pricing-card__balance').textContent;
        const price = card.querySelector('.pricing-card__price').textContent;
        const typeBtn = document.querySelector('.pricing-switcher__btn--active');
        const type = typeBtn ? typeBtn.dataset.type : '1step';
        
        // Redirect to checkout
        window.location.href = `checkout.html?tier=${tier}&balance=${encodeURIComponent(balance)}&price=${encodeURIComponent(price)}&type=${type}`;
      });
    });
  }

  /* ================================================================
     INIT
     ================================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    buildTicker();
    initTheme();
    initNav();
    initCards();
    initReveal();
    initCharts();
    initPricing();
  });
})();
