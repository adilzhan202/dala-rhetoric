/**
 * storage.js — Persistent local learning state, XP, mastery ranks & achievements.
 * Uses browser localStorage cleanly with safe JSON fallback for restricted contexts.
 */
(function (global) {
  const STORAGE_KEY = 'dala_rhetoric_progress_v1';

  const ACHIEVEMENTS = [
    {
      id: 'first_visit',
      title: 'Steppe Explorer',
      description: 'Explore at least 3 different sections of Dala Rhetoric.',
      xpBonus: 15
    },
    {
      id: 'history_reader',
      title: 'Zheti Zhargy Scholar',
      description: 'Read all three Biy profiles and historical law modules.',
      xpBonus: 25
    },
    {
      id: 'court_mediator',
      title: 'Fair Mediator',
      description: 'Resolve your first dispute in The Biys\' Court simulation.',
      xpBonus: 30
    },
    {
      id: 'court_master',
      title: 'Guardian of Adat',
      description: 'Complete at least 3 dispute simulations in The Biys\' Court.',
      xpBonus: 50
    },
    {
      id: 'arel_architect',
      title: 'AREL Architect',
      description: 'Complete all interactive exercises in the AREL Debate Academy.',
      xpBonus: 30
    },
    {
      id: 'trainer_debut',
      title: 'First Step on the Floor',
      description: 'Analyze your first English debate argument in the AI Trainer.',
      xpBonus: 25
    },
    {
      id: 'high_scorer',
      title: 'Eloquent Orator (85+)',
      description: 'Achieve an overall score of 85 or higher in the AI Debate Trainer.',
      xpBonus: 50
    },
    {
      id: 'capstone_champ',
      title: 'Synthesis Champion',
      description: 'Complete the Final Debate Challenge in Quizzes & Challenges.',
      xpBonus: 60
    }
  ];

  const DEFAULT_STATE = {
    xp: 0,
    visitedViews: ['home'],
    readBiyProfiles: [],
    completedCases: [],
    completedAcademyExercises: [],
    quizScores: {
      history: null,
      arel: null,
      vocabulary: null,
      builder: null,
      final: null
    },
    trainerHistory: [],
    bestTrainerScore: 0,
    achievements: []
  };

  let memoryFallback = null;

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredCloneSafe(DEFAULT_STATE),
        ...parsed,
        quizScores: {
          ...DEFAULT_STATE.quizScores,
          ...(parsed.quizScores || {})
        }
      };
    } catch (err) {
      return memoryFallback || structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function saveState(state) {
    memoryFallback = state;
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore quota/private-mode storage errors gracefully
    }
    notifyUpdate();
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function notifyUpdate() {
    global.dispatchEvent(new CustomEvent('dala:progress-updated'));
  }

  function showToast(title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<strong>${escapeHTML(title)}</strong><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getRank(xp) {
    if (xp >= 450) return 'Young Biy';
    if (xp >= 280) return 'Master Orator';
    if (xp >= 160) return 'AREL Debater';
    if (xp >= 60) return 'Steppe Speaker';
    return 'Apprentice';
  }

  function getCompletionPercent(state) {
    const totalMilestones = 12; // 3 Biys + 4 Cases + 3 Academy exercises + 1 Trainer + 1 Final Challenge
    let done = 0;
    done += Math.min(state.readBiyProfiles.length, 3);
    done += Math.min(state.completedCases.length, 4);
    done += Math.min(state.completedAcademyExercises.length, 3);
    if (state.trainerHistory.length > 0) done += 1;
    if (state.quizScores.final !== null) done += 1;
    return Math.round((done / totalMilestones) * 100);
  }

  const ProgressStore = {
    ACHIEVEMENTS,

    getState() {
      return loadState();
    },

    getRank() {
      return getRank(loadState().xp);
    },

    getCompletionPercent() {
      return getCompletionPercent(loadState());
    },

    addXP(amount, reason) {
      const state = loadState();
      state.xp += amount;
      saveState(state);
      if (reason) {
        showToast(`+${amount} XP`, reason);
      }
      return state;
    },

    unlockAchievement(id) {
      const state = loadState();
      if (state.achievements.includes(id)) return false;
      const ach = ACHIEVEMENTS.find((item) => item.id === id);
      if (!ach) return false;
      state.achievements.push(id);
      state.xp += ach.xpBonus;
      saveState(state);
      showToast(`Achievement Unlocked: ${ach.title}`, `+${ach.xpBonus} XP — ${ach.description}`);
      return true;
    },

    markVisited(viewId) {
      const state = loadState();
      if (!state.visitedViews.includes(viewId)) {
        state.visitedViews.push(viewId);
        saveState(state);
      }
      if (state.visitedViews.length >= 3) {
        this.unlockAchievement('first_visit');
      }
    },

    markBiyRead(biyId) {
      const state = loadState();
      if (!state.readBiyProfiles.includes(biyId)) {
        state.readBiyProfiles.push(biyId);
        state.xp += 15;
        saveState(state);
        showToast('+15 XP', 'Historical profile studied');
      }
      if (state.readBiyProfiles.length >= 3) {
        this.unlockAchievement('history_reader');
      }
    },

    markCaseCompleted(caseId, resolutionText) {
      const state = loadState();
      const isNew = !state.completedCases.includes(caseId);
      if (isNew) {
        state.completedCases.push(caseId);
        state.xp += 35;
        saveState(state);
        showToast('+35 XP', 'Dispute resolved in The Biys\' Court');
      }
      if (state.completedCases.length >= 1) {
        this.unlockAchievement('court_mediator');
      }
      if (state.completedCases.length >= 3) {
        this.unlockAchievement('court_master');
      }
      return isNew;
    },

    markAcademyExercise(exId) {
      const state = loadState();
      if (!state.completedAcademyExercises.includes(exId)) {
        state.completedAcademyExercises.push(exId);
        state.xp += 20;
        saveState(state);
        showToast('+20 XP', 'AREL Academy exercise completed');
      }
      if (state.completedAcademyExercises.length >= 3) {
        this.unlockAchievement('arel_architect');
      }
    },

    recordQuizScore(quizKey, score, total) {
      const state = loadState();
      const pct = Math.round((score / total) * 100);
      const prev = state.quizScores[quizKey];
      if (prev === null || pct > prev) {
        state.quizScores[quizKey] = pct;
        const xpGain = prev === null ? 25 + score * 4 : 10;
        state.xp += xpGain;
        saveState(state);
        showToast(`+${xpGain} XP`, `Quiz recorded: ${score}/${total} (${pct}%)`);
      } else {
        saveState(state);
      }
      if (quizKey === 'final') {
        this.unlockAchievement('capstone_champ');
      }
    },

    saveTrainerAttempt(attempt) {
      const state = loadState();
      state.trainerHistory.unshift(attempt);
      if (state.trainerHistory.length > 8) {
        state.trainerHistory = state.trainerHistory.slice(0, 8);
      }
      const isFirst = state.trainerHistory.length === 1;
      if (attempt.overallScore > state.bestTrainerScore) {
        state.bestTrainerScore = attempt.overallScore;
      }
      state.xp += isFirst ? 25 : 10;
      saveState(state);

      this.unlockAchievement('trainer_debut');
      if (attempt.overallScore >= 85) {
        this.unlockAchievement('high_scorer');
      }
    },

    resetProgress() {
      const fresh = structuredCloneSafe(DEFAULT_STATE);
      saveState(fresh);
      showToast('Progress Reset', 'Your local learning portfolio has been cleared.');
    }
  };

  global.DalaStorage = ProgressStore;
})(window);
