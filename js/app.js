/**
 * app.js — Application router, navigation, progress modal, and initialization.
 */
(function (global) {
  const VALID_VIEWS = ['home', 'history', 'court', 'academy', 'trainer', 'quizzes', 'research'];
  let currentView = 'home';

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderView(viewId) {
    const container = document.getElementById(`view-${viewId}`);
    if (!container) return;

    switch (viewId) {
      case 'home':
        global.DalaSections.renderHome(container);
        break;
      case 'history':
        global.DalaSections.renderHistory(container);
        break;
      case 'court':
        global.DalaSections.renderCourt(container);
        break;
      case 'academy':
        global.DalaSections.renderAcademy(container);
        break;
      case 'trainer':
        global.DalaTrainerUI.renderTrainer(container);
        break;
      case 'quizzes':
        global.DalaQuizzesUI.renderQuizzes(container);
        break;
      case 'research':
        global.DalaSections.renderResearch(container);
        break;
    }
  }

  function navigateTo(viewId, updateHash = true) {
    const target = VALID_VIEWS.includes(viewId) ? viewId : 'home';
    currentView = target;

    if (updateHash && global.location.hash !== `#${target}`) {
      global.location.hash = `#${target}`;
    }

    VALID_VIEWS.forEach((id) => {
      const section = document.getElementById(`view-${id}`);
      if (!section) return;
      if (id === target) {
        section.hidden = false;
        section.classList.add('active');
      } else {
        section.hidden = true;
        section.classList.remove('active');
      }
    });

    document.querySelectorAll('.main-nav .nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-nav') === target);
    });

    // Close mobile drawer if open
    const nav = document.getElementById('main-nav');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }

    global.DalaStorage.markVisited(target);
    renderView(target);
    global.scrollTo(0, 0);
  }

  function updateHeaderProgress() {
    const state = global.DalaStorage.getState();
    const rankEl = document.getElementById('header-rank');
    const xpEl = document.getElementById('header-xp');
    if (rankEl) rankEl.textContent = global.DalaStorage.getRank();
    if (xpEl) xpEl.textContent = `${state.xp} XP`;
  }

  function renderProgressModal() {
    const body = document.getElementById('progress-modal-body');
    if (!body) return;

    const state = global.DalaStorage.getState();
    const rank = global.DalaStorage.getRank();
    const pct = global.DalaStorage.getCompletionPercent();

    body.innerHTML = `
      <div class="grid-2" style="gap:14px;margin-bottom:20px;">
        <div style="background:var(--navy-900);color:#fff;padding:16px;border-radius:12px;">
          <span style="font-size:0.78rem;color:var(--gold-300);text-transform:uppercase;letter-spacing:0.08em;">Current Rank</span>
          <h3 style="color:#fff;margin:4px 0;">${escapeHTML(rank)}</h3>
          <p style="color:rgba(255,255,255,0.8);margin-bottom:0;font-size:0.88rem;">Total Earned: <strong>${state.xp} XP</strong> &bull; Best Trainer Score: <strong>${state.bestTrainerScore}/100</strong></p>
        </div>
        <div style="background:var(--ivory-50);border:1px solid var(--ivory-200);padding:16px;border-radius:12px;">
          <span style="font-size:0.78rem;color:var(--gold-600);text-transform:uppercase;letter-spacing:0.08em;">Course Completion</span>
          <h3 style="margin:4px 0;">${pct}% Complete</h3>
          <div class="progress-track" style="margin:8px 0;">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
          <p style="margin-bottom:0;font-size:0.82rem;color:var(--ink-500);">
            Biys: ${state.readBiyProfiles.length}/3 &bull; Court Cases: ${state.completedCases.length}/4 &bull; Academy: ${state.completedAcademyExercises.length}/3
          </p>
        </div>
      </div>

      <h4 style="margin-bottom:10px;">Achievements (${state.achievements.length} / ${global.DalaStorage.ACHIEVEMENTS.length})</h4>
      <div class="achievement-grid" style="margin-bottom:20px;">
        ${global.DalaStorage.ACHIEVEMENTS.map((ach) => {
          const unlocked = state.achievements.includes(ach.id);
          return `
            <div class="achievement-item ${unlocked ? 'unlocked' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                <strong style="font-size:0.88rem;color:var(--navy-900);">${escapeHTML(ach.title)}</strong>
                <span class="tag ${unlocked ? 'tag-gold' : ''}" style="font-size:0.7rem;">${unlocked ? 'Unlocked' : `+${ach.xpBonus} XP`}</span>
              </div>
              <p style="font-size:0.8rem;margin-bottom:0;">${escapeHTML(ach.description)}</p>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-top:1px solid var(--ivory-200);padding-top:14px;">
        <span style="font-size:0.82rem;color:var(--ink-500);">Progress is saved automatically in browser LocalStorage.</span>
        <button type="button" class="btn btn-secondary btn-sm" id="reset-all-progress-btn">Reset Local Progress</button>
      </div>
    `;

    const resetBtn = body.querySelector('#reset-all-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (global.confirm('Reset all XP, completed cases, quiz scores, and achievements?')) {
          global.DalaStorage.resetProgress();
          renderProgressModal();
          renderView(currentView);
        }
      });
    }
  }

  function init() {
    // Delegated navigation clicks for any [data-nav] anchor
    document.addEventListener('click', (event) => {
      const navEl = event.target.closest('[data-nav]');
      if (navEl) {
        event.preventDefault();
        navigateTo(navEl.getAttribute('data-nav'));
      }
    });

    // Hash change listener for browser Back/Forward buttons
    global.addEventListener('hashchange', () => {
      const hashView = global.location.hash.replace('#', '');
      if (VALID_VIEWS.includes(hashView) && hashView !== currentView) {
        navigateTo(hashView, false);
      }
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    if (menuBtn && mainNav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Progress modal controls
    const modal = document.getElementById('progress-modal');
    const openModalBtn = document.getElementById('header-progress-btn');
    const closeModalBtn = document.getElementById('close-progress-modal');

    if (openModalBtn && modal) {
      openModalBtn.addEventListener('click', () => {
        renderProgressModal();
        modal.hidden = false;
      });
    }

    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener('click', () => {
        modal.hidden = true;
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.hidden = true;
      });
    }

    global.addEventListener('dala:progress-updated', updateHeaderProgress);
    updateHeaderProgress();

    const initialHash = global.location.hash.replace('#', '');
    navigateTo(VALID_VIEWS.includes(initialHash) ? initialHash : 'home', false);
  }

  global.DalaApp = {
    navigateTo,
    openTrainerWithTopic(topicId) {
      global.DalaTrainerUI.setTopicFromOutside(topicId);
      navigateTo('trainer');
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})(window);
