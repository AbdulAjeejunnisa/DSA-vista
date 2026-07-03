// ============================================================
// MAIN APPLICATION CONTROLLER
// ============================================================

// Global state
window._appXP = 0;
window._topicsCompleted = new Set();
window._quizzesCompleted = 0;
window._moduleInstances = {};

// ============================================================
// MODULE MANAGEMENT
// ============================================================

function openModule(name) {
  const overlay = document.getElementById(`overlay-${name}`);
  if (!overlay) return;
  
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Lazy-initialize module
  const contentId = `${name}-content`;
  const content = document.getElementById(contentId);
  if (!content || window._moduleInstances[name]) return;

  switch (name) {
    case 'visualizer':
      window._moduleInstances.visualizer = new DSVisualizer(content);
      break;
    case 'lectures':
      window._moduleInstances.lectures = new DSALectures(content);
      break;
    case 'quiz':
      window._moduleInstances.quiz = new AIQuizEngine(content);
      break;
    case 'simulation':
      window._moduleInstances.simulation = new AlgoSimulation(content);
      break;
    case 'playground':
      window._moduleInstances.playground = new PracticePlayground(content);
      break;
  }
}

function closeModule(name) {
  const overlay = document.getElementById(`overlay-${name}`);
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  updateProgressDisplay();
}

// Allow clicking flow steps and topics to open modules
function openTopic(topicId) {
  openModule('lectures');
  setTimeout(() => {
    if (window._moduleInstances.lectures) {
      window._moduleInstances.lectures.loadTopic(topicId);
    }
  }, 400);
}

// ============================================================
// PROGRESS DISPLAY
// ============================================================

function updateProgressDisplay() {
  const xp = window._appXP || 0;
  const topics = window._topicsCompleted ? window._topicsCompleted.size : 0;

  // XP display
  const xpDisplay = document.getElementById('xp-display');
  const ringNum = document.getElementById('ring-xp-num');
  if (xpDisplay) xpDisplay.textContent = xp;
  if (ringNum) ringNum.textContent = xp;

  // XP Ring
  const ringFill = document.getElementById('xp-ring-fill');
  if (ringFill) {
    const maxXP = 500;
    const pct = Math.min(xp / maxXP, 1);
    const circumference = 314;
    ringFill.style.strokeDashoffset = circumference - (pct * circumference);
  }

  // Stats
  const topicsDone = document.getElementById('topics-done');
  if (topicsDone) topicsDone.textContent = topics;

  // Topic progress bars
  const quizQs = QUIZ_QUESTIONS || {};
  Object.keys(quizQs).forEach(id => {
    const pct = window._topicsCompleted?.has(id) ? 100 : 0;
    const fill = document.getElementById(`fill-${id}`);
    const pctEl = document.getElementById(`pct-${id}`);
    if (fill) fill.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;
  });
}

// ============================================================
// HERO ARRAY ANIMATION
// ============================================================

function initHeroArray() {
  const container = document.getElementById('hero-array');
  if (!container) return;
  const vals = [42, 17, 78, 33, 56, 91, 25, 64];
  const maxVal = Math.max(...vals);
  container.innerHTML = vals.map((v, i) => `
    <div class="arr-cell ${i === 4 ? 'active' : i === 0 || i === 7 ? 'highlight' : ''}" 
         style="--delay:${i * 0.15}s">
      ${v}
    </div>
  `).join('');

  // Animate cycling highlight
  let currentHighlight = 4;
  setInterval(() => {
    const cells = container.querySelectorAll('.arr-cell');
    cells.forEach((cell, i) => {
      cell.classList.remove('active');
      cell.classList.toggle('highlight', i === 0 || i === 7);
    });
    currentHighlight = (currentHighlight + 1) % vals.length;
    if (cells[currentHighlight]) cells[currentHighlight].classList.add('active');
  }, 1200);
}

// ============================================================
// BACKGROUND PARTICLES
// ============================================================

function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  
  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#ec4899'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 200 + 60;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      background: radial-gradient(circle, ${color}, transparent 70%);
      --dur: ${Math.random() * 8 + 6}s;
      --delay: ${Math.random() * -8}s;
      --tx: ${(Math.random() - 0.5) * 60}px;
      --ty: ${(Math.random() - 0.5) * 60}px;
    `;
    container.appendChild(p);
  }
}

// ============================================================
// KEYBOARD NAVIGATION
// ============================================================

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['visualizer', 'lectures', 'quiz', 'simulation', 'playground'].forEach(closeModule);
  }
});

// Handle keyboard activation for module cards
document.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && e.target.matches('[role="button"]')) {
    e.target.click();
  }
});

// ============================================================
// SMOOTH SCROLL FOR NAV LINKS
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ============================================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================================

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.module-card, .topic-card, .progress-dashboard').forEach(el => {
  el.style.opacity = '0';
  el.style.animation = 'fadeIn 0.5s ease forwards';
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// ============================================================
// XP NOTIFICATION SYSTEM
// ============================================================

function showXPGain(amount, label = 'XP earned!') {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed;
    top: 90px;
    right: 32px;
    background: linear-gradient(135deg, rgba(99,102,241,0.95), rgba(6,182,212,0.95));
    color: white;
    padding: 14px 24px;
    border-radius: 16px;
    z-index: 9999;
    font-weight: 700;
    font-size: 1rem;
    animation: slideIn 0.4s ease, fadeIn 0.4s ease;
    backdrop-filter: blur(20px);
    box-shadow: 0 8px 32px rgba(99,102,241,0.4);
  `;
  notif.innerHTML = `⭐ +${amount} ${label}`;
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.style.transition = 'opacity 0.5s, transform 0.5s';
    notif.style.opacity = '0';
    notif.style.transform = 'translateY(-20px)';
    setTimeout(() => notif.remove(), 500);
  }, 2000);
}

// ============================================================
// INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initHeroArray();
  updateProgressDisplay();
  
  // Animate progress bars after a delay
  setTimeout(() => {
    document.querySelectorAll('.tp-fill').forEach(fill => {
      fill.style.transition = 'width 1.2s ease';
    });
  }, 500);

  // Show welcome message
  setTimeout(() => {
    showXPGain(10, 'XP for launching!');
    window._appXP = 10;
    updateProgressDisplay();
  }, 1500);

  // Add module close on backdrop click
  document.querySelectorAll('.module-overlay').forEach(overlay => {
    // Don't close on content click, only backdrop (handled by close button)
  });
});
