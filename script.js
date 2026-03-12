/*
  SCRIPT.JS — DALVANA C. SENS PORTFOLIO
  Sakura Blossom — Tema Sakura Haruno · Konoha · Força Interior
  =============================================================
  Módulos:
  1. Cursor customizado (rosa sakura / verde chakra no hover)
  2. Reveal on Scroll (IntersectionObserver)
  3. Skills Carousel (drag + touch)
  4. Parallax na seção About
  5. Feedback visual no formulário (estilo missão ANBU)
  6. Pétalas de Cerejeira flutuantes
  7. Easter Egg — Inner Sakura (logo 5x)
  8. Easter Egg — Shannarō! (footer 3x)
  9. Rank Badge — evolui conforme scroll
  10. Console Sakura
============================================================= */


/* ─────────────────────────────────────────────
   10. CONSOLE SAKURA — roda primeiro para aparecer logo
───────────────────────────────────────────── */
console.log('%c🌸 Vila Oculta da Folha — Sistema Online', 'color: #E8547A; font-size: 18px; font-weight: bold; text-shadow: 0 0 10px rgba(232,84,122,0.5)');
console.log('%c桜 Este portfólio foi desenvolvido com Ninjutsu puro.', 'color: #FFB7C5; font-size: 13px;');
console.log('%cShannarō! — Dalvana C. Sens, Desenvolvedora Full-Stack · Florianópolis, SC', 'color: #52C9A0; font-size: 12px;');
console.log('%c────────────────────────────────────────────────────', 'color: #3A2030;');
console.log('%c📜 MISSÃO: Inspecionar este código é um ato de shinobi avançado. 🌸', 'color: #FFB7C5; font-size: 11px; font-style: italic;');


/* ─────────────────────────────────────────────
   1. CURSOR CUSTOMIZADO
───────────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

let mx = 0, my = 0;
let rx = 0, ry = 0;

if (cursor && ring) {
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  function animateCursor() {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';

    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}


/* ─────────────────────────────────────────────
   2. REVEAL ON SCROLL
───────────────────────────────────────────── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach((el) => revealObserver.observe(el));


/* ─────────────────────────────────────────────
   3. SKILLS CAROUSEL — DRAG & TOUCH
───────────────────────────────────────────── */
const track = document.getElementById('skillsTrack');

if (track) {
  let isDown   = false;
  let startX;
  let scrollLeft;

  track.addEventListener('mousedown', (e) => {
    isDown     = true;
    startX     = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  track.addEventListener('mouseleave', () => { isDown = false; });
  track.addEventListener('mouseup',    () => { isDown = false; });
  track.addEventListener('mousemove',  (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });

  // Touch
  track.addEventListener('touchstart', (e) => {
    isDown     = true;
    startX     = e.touches[0].pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  }, { passive: true });
  track.addEventListener('touchend',  () => { isDown = false; });
  track.addEventListener('touchmove', (e) => {
    if (!isDown) return;
    const x    = e.touches[0].pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  }, { passive: true });
}


/* ─────────────────────────────────────────────
   4. PARALLAX — SEÇÃO ABOUT (com RAF)
───────────────────────────────────────────── */
const imgA = document.getElementById('aboutA');
const imgB = document.getElementById('aboutB');

let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (imgA) imgA.style.transform = `translateY(${y * 0.06}px)`;
      if (imgB) imgB.style.transform = `translateY(${y * -0.04}px)`;
      ticking = false;
    });
    ticking = true;
  }
});


/* ─────────────────────────────────────────────
   5. FORMULÁRIO — FEEDBACK ESTILO MISSÃO ANBU
───────────────────────────────────────────── */
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    if (!btn) return;

    // Fase 1: enviando
    btn.textContent         = '⏳ Enviando pergaminho...';
    btn.style.background    = 'var(--kunai-silver, #8A9BA8)';
    btn.style.color         = '#0A0608';
    btn.style.pointerEvents = 'none';

    // Fase 2: missão aceita — celebração sakura
    setTimeout(() => {
      btn.textContent      = '✓ Missão aceita pelo ANBU! 🌸';
      btn.style.background = 'var(--chakra-bright)';
      btn.style.color      = '#0A0608';

      // Spawn de pétalas comemorativas
      spawnCelebrationPetals();
    }, 800);

    // Restaura após 3.5s
    setTimeout(() => {
      btn.textContent         = '🌸 Enviar Pergaminho →';
      btn.style.background    = 'var(--sakura)';
      btn.style.color         = '#0A0608';
      btn.style.pointerEvents = 'auto';
      form.reset();
    }, 3500);
  });
}

function spawnCelebrationPetals() {
  const container = document.getElementById('petalsContainer');
  if (!container) return;
  for (let i = 0; i < 35; i++) {
    setTimeout(() => spawnPetal(container, true), i * 60);
  }
}


/* ─────────────────────────────────────────────
   6. PÉTALAS DE CEREJEIRA FLUTUANTES
───────────────────────────────────────────── */
const petalsContainer = document.getElementById('petalsContainer');

function spawnPetal(container, celebration = false) {
  if (!container) return;

  const petal = document.createElement('div');
  petal.className = 'petal';

  const size     = Math.random() * 8 + 6;
  const leftPct  = Math.random() * 100;
  const duration = Math.random() * 8 + 6;
  const delay    = celebration ? 0 : Math.random() * 5;
  const drift    = (Math.random() - 0.5) * 200 + 'px';
  const spin     = (Math.random() * 720 - 360) + 'deg';
  const startY   = celebration ? (Math.random() * 60 + 20) + 'vh' : '-30px';

  petal.style.cssText = `
    width: ${size}px;
    height: ${size * 1.2}px;
    left: ${leftPct}%;
    top: ${startY};
    --drift: ${drift};
    --spin: ${spin};
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    opacity: 0;
  `;

  // Variação de cor: tons de rosa sakura e verde chakra
  const colors = [
    'radial-gradient(ellipse at 40% 35%, #FFD6E0, #E8547A 60%, #C4365A)',   // rosa sakura
    'radial-gradient(ellipse at 40% 35%, #fff0f5, #FFB7C5 60%, #E8547A)',   // rosa claro
    'radial-gradient(ellipse at 40% 35%, #ffe4ee, #F472A0 60%, #C4365A)',   // rosa médio
    'radial-gradient(ellipse at 40% 35%, #e0fff5, #52C9A0 60%, #2E8B6E)',   // verde chakra
    'radial-gradient(ellipse at 40% 35%, #FFB3C6, #FF1493 60%, #8B0045)',   // rosa intenso Inner Sakura
  ];
  petal.style.background = colors[Math.floor(Math.random() * colors.length)];

  container.appendChild(petal);
  setTimeout(() => petal.remove(), (duration + delay) * 1000 + 500);
}

// Spawn periódico de pétalas ambientes
if (petalsContainer) {
  setInterval(() => {
    const count = Math.random() < 0.4 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      spawnPetal(petalsContainer);
    }
  }, 1800);
}


/* ─────────────────────────────────────────────
   7. EASTER EGG — INNER SAKURA
   Clicar no logo 5x ativa.
───────────────────────────────────────────── */
const logoMark    = document.getElementById('logoMark');
const innerSakura = document.getElementById('innerSakura');

let logoClickCount = 0;
let logoClickTimer = null;

if (logoMark && innerSakura) {
  logoMark.addEventListener('click', () => {
    logoClickCount++;

    clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 2000);

    if (logoClickCount >= 5) {
      logoClickCount = 0;

      innerSakura.classList.add('active');

      // Chuva de pétalas rosa
      if (petalsContainer) {
        for (let i = 0; i < 50; i++) {
          setTimeout(() => spawnPetal(petalsContainer, true), i * 50);
        }
      }

      setTimeout(() => {
        innerSakura.classList.remove('active');
      }, 2500);
    }
  });
}


/* ─────────────────────────────────────────────
   8. EASTER EGG — SHANNARŌ!
   Clicar no selo Sakura do footer 3x.
───────────────────────────────────────────── */
const footerKonoha = document.getElementById('footerKonoha');
const innerNaruto  = document.getElementById('innerNaruto');

let konohaClickCount = 0;
let konohaClickTimer = null;

if (footerKonoha && innerNaruto) {
  footerKonoha.addEventListener('click', () => {
    konohaClickCount++;

    clearTimeout(konohaClickTimer);
    konohaClickTimer = setTimeout(() => { konohaClickCount = 0; }, 2000);

    // Feedback visual a cada clique
    footerKonoha.style.transform = `rotate(${konohaClickCount * 30}deg)`;
    footerKonoha.style.opacity   = `${0.3 + konohaClickCount * 0.2}`;

    if (konohaClickCount >= 3) {
      konohaClickCount = 0;
      footerKonoha.style.transform = '';
      footerKonoha.style.opacity   = '';

      innerNaruto.classList.add('active');

      // Pétalas verdes chakra e rosa
      if (petalsContainer) {
        for (let i = 0; i < 40; i++) {
          setTimeout(() => spawnPetal(petalsContainer, true), i * 50);
        }
      }

      setTimeout(() => {
        innerNaruto.classList.remove('active');
      }, 3000);
    }
  });
}


/* ─────────────────────────────────────────────
   9. RANK BADGE — evolui conforme scroll
   Genin → Chūnin → Jōnin → ANBU → Hokage
───────────────────────────────────────────── */
const rankBadge = document.getElementById('rankBadge');
const rankText  = document.getElementById('rankText');

const ranks = [
  { name: 'Genin',   icon: '🌸', cls: '',             minPct: 0    },
  { name: 'Chūnin',  icon: '🌺', cls: 'rank-chunin',  minPct: 0.20 },
  { name: 'Jōnin',   icon: '💚', cls: 'rank-jonin',   minPct: 0.45 },
  { name: 'ANBU',    icon: '🌷', cls: 'rank-anbu',    minPct: 0.70 },
  { name: 'Hokage',  icon: '🌸', cls: 'rank-hokage',  minPct: 0.92 },
];

let currentRankIndex = 0;

function updateRank() {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPct    = docHeight > 0 ? scrollTop / docHeight : 0;

  // Encontra o rank correto
  let newRankIndex = 0;
  for (let i = ranks.length - 1; i >= 0; i--) {
    if (scrollPct >= ranks[i].minPct) {
      newRankIndex = i;
      break;
    }
  }

  if (newRankIndex !== currentRankIndex) {
    currentRankIndex = newRankIndex;
    const rank = ranks[currentRankIndex];

    // Atualiza badge
    if (rankBadge && rankText) {
      // Remove todas as classes de rank
      rankBadge.classList.remove('rank-chunin', 'rank-jonin', 'rank-anbu', 'rank-hokage');

      // Animação de troca
      rankBadge.style.transform = 'scale(1.2)';
      setTimeout(() => { rankBadge.style.transform = ''; }, 300);

      if (rank.cls) rankBadge.classList.add(rank.cls);

      const iconEl = rankBadge.querySelector('.rank-icon');
      if (iconEl) iconEl.textContent = rank.icon;
      rankText.textContent = rank.name;
    }

    // Ao chegar em Hokage: chuva de pétalas sakura
    if (rank.name === 'Hokage' && petalsContainer) {
      for (let i = 0; i < 20; i++) {
        setTimeout(() => spawnPetal(petalsContainer, true), i * 80);
      }
    }
  }
}

window.addEventListener('scroll', updateRank, { passive: true });
updateRank(); // estado inicial

// Fim do script.js — 🌸 Sakura Blossom · Shannarō! ·
//  Dalvana C. Sens
