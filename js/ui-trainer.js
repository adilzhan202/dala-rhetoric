/**
 * ui-trainer.js — Interactive UI controller for the Local AI Debate Trainer.
 */
(function (global) {
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const trainerState = {
    topicId: 'topic-ai-heritage',
    customTopic: '',
    level: 'Beginner',
    stance: 'for',
    mode: 'unified', // 'unified' | 'guided'
    unifiedText: '',
    guidedParts: { A: '', R: '', E: '', L: '' },
    lastResult: null,
    showModelComparison: false
  };

  const CONNECTOR_CHIPS = [
    'This is essential because ',
    'For example, historically in the Biys\' Court, ',
    'In Zheti Zhargy, ',
    'As a result, ',
    'Consequently, this demonstrates that '
  ];

  function setTopicFromOutside(topicId) {
    const found = global.DalaData.arelGuide.topics.find((t) => t.id === topicId);
    if (found) {
      trainerState.topicId = found.id;
      trainerState.level = found.level;
      trainerState.customTopic = '';
    }
  }

  function renderTrainer(container) {
    const topics = global.DalaData.arelGuide.topics;
    const history = global.DalaStorage.getState().trainerHistory || [];
    const selectedTopicObj = topics.find((t) => t.id === trainerState.topicId);
    const res = trainerState.lastResult;

    container.innerHTML = `
      <div class="container">
        <div class="section-header" style="margin-bottom:24px;">
          <span class="eyebrow">Interactive Argument Analysis</span>
          <h1 id="trainer-heading">AI Debate Trainer (AREL Model)</h1>
          <p class="section-lead">
            Draft an English debate argument on Kazakh heritage, justice, or technology and receive instant structured feedback on Assertion, Reasoning, Evidence, Link, grammar, and academic vocabulary.
          </p>
        </div>

        <div class="callout callout-navy" style="margin-bottom:24px;">
          <div class="callout-title">Local Analytical Engine (Transparent Offline Mode)</div>
          <p style="margin-bottom:0;font-size:0.9rem;">
            This trainer runs <strong>locally in your browser</strong> using a rule-based rhetorical &amp; ESL heuristic analyzer—not a fake external AI API. It inspects structural markers, causal logic, historical/factual evidence cues, concluding links, and grammar patterns.
          </p>
        </div>

        <div class="trainer-grid">
          <!-- Left Column: Input Workspace -->
          <div class="card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:18px;">
              <h2 style="margin-bottom:0;">1. Configure &amp; Draft Argument</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-secondary btn-sm" id="load-weak-sample">Sample Weak Draft</button>
                <button type="button" class="btn btn-secondary btn-sm" id="load-strong-sample">Sample Strong Draft</button>
                <button type="button" class="btn btn-ghost btn-sm" id="clear-trainer-btn">Clear</button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="trainer-topic-select">Debate Topic</label>
              <select id="trainer-topic-select" class="form-control">
                ${topics.map((t) => `<option value="${t.id}" ${t.id === trainerState.topicId ? 'selected' : ''}>[${t.level}] ${escapeHTML(t.title)}</option>`).join('')}
                <option value="custom" ${trainerState.topicId === 'custom' ? 'selected' : ''}>Custom Topic (Write Your Own)...</option>
              </select>
            </div>

            ${trainerState.topicId === 'custom' ? `
              <div class="form-group">
                <label class="form-label" for="trainer-custom-topic">Enter Custom Debate Motion</label>
                <input type="text" id="trainer-custom-topic" class="form-control" value="${escapeHTML(trainerState.customTopic)}" placeholder="e.g., Should Kazakh schools establish student mediation councils inspired by Biys?" />
              </div>
            ` : (selectedTopicObj ? `
              <p style="font-size:0.85rem;color:var(--ink-500);margin:-8px 0 16px;">
                <strong>Topic Hint:</strong> ${escapeHTML(selectedTopicObj.hint)}
              </p>
            ` : '')}

            <div class="grid-2" style="gap:14px;margin-bottom:16px;">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="trainer-level-select">Difficulty Level</label>
                <select id="trainer-level-select" class="form-control">
                  <option value="Beginner" ${trainerState.level === 'Beginner' ? 'selected' : ''}>Beginner (38+ words)</option>
                  <option value="Intermediate" ${trainerState.level === 'Intermediate' ? 'selected' : ''}>Intermediate (60+ words)</option>
                  <option value="Advanced" ${trainerState.level === 'Advanced' ? 'selected' : ''}>Advanced (85+ words)</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="trainer-stance-select">Your Stance</label>
                <select id="trainer-stance-select" class="form-control">
                  <option value="for" ${trainerState.stance === 'for' ? 'selected' : ''}>Proposition (Agree / For)</option>
                  <option value="against" ${trainerState.stance === 'against' ? 'selected' : ''}>Opposition (Disagree / Against)</option>
                </select>
              </div>
            </div>

            <!-- Writing Mode Switch -->
            <div style="display:flex;gap:8px;margin-bottom:16px;">
              <button type="button" class="tab-btn ${trainerState.mode === 'unified' ? 'active' : ''}" data-trainer-mode="unified">Full Speech Editor</button>
              <button type="button" class="tab-btn ${trainerState.mode === 'guided' ? 'active' : ''}" data-trainer-mode="guided">Guided A-R-E-L Boxes</button>
            </div>

            ${trainerState.mode === 'unified' ? `
              <div class="form-group">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <label class="form-label" for="trainer-unified-input">Your English Argument</label>
                  <span id="live-word-count" style="font-size:0.8rem;color:var(--ink-500);">0 words</span>
                </div>
                <textarea id="trainer-unified-input" class="form-control" style="min-height:190px;" placeholder="Write a complete AREL paragraph in English: state your Assertion first, explain your Reasoning, add concrete Evidence (e.g., Zheti Zhargy or Biys' Court), and close with a Link...">${escapeHTML(trainerState.unifiedText)}</textarea>
                <div class="starter-chips" aria-label="Academic connector suggestions">
                  ${CONNECTOR_CHIPS.map((c) => `<button type="button" class="chip-btn" data-insert-chip="${escapeHTML(c)}">+ ${escapeHTML(c.trim())}</button>`).join('')}
                </div>
              </div>
            ` : `
              <div class="form-group">
                <label class="form-label" for="guided-a">A — Assertion (Main Claim)</label>
                <textarea id="guided-a" class="form-control" style="min-height:68px;" placeholder="State your clear main claim in one sentence...">${escapeHTML(trainerState.guidedParts.A)}</textarea>
              </div>
              <div class="form-group">
                <label class="form-label" for="guided-r">R — Reasoning (Why It Makes Sense)</label>
                <textarea id="guided-r" class="form-control" style="min-height:76px;" placeholder="Explain why using 'because', 'since', or 'this leads to'...">${escapeHTML(trainerState.guidedParts.R)}</textarea>
              </div>
              <div class="form-group">
                <label class="form-label" for="guided-e">E — Evidence (Examples or Historical Context)</label>
                <textarea id="guided-e" class="form-control" style="min-height:76px;" placeholder="Cite a concrete example, study, or historical practice (e.g., Adat, Zheti Zhargy, Tole Bi)...">${escapeHTML(trainerState.guidedParts.E)}</textarea>
              </div>
              <div class="form-group">
                <label class="form-label" for="guided-l">L — Link (Connect Back to Motion)</label>
                <textarea id="guided-l" class="form-control" style="min-height:68px;" placeholder="Conclude with 'Therefore, ...' or 'Consequently, ...'">${escapeHTML(trainerState.guidedParts.L)}</textarea>
              </div>
            `}

            <button type="button" class="btn btn-primary" id="analyze-argument-btn" style="width:100%;">
              Analyze Argument &amp; Generate Feedback
            </button>
          </div>

          <!-- Right Column: Evaluation Report -->
          <div class="card">
            <h2 style="margin-bottom:14px;">2. Evaluation &amp; Coaching</h2>
            ${!res ? `
              <div style="text-align:center;padding:34px 16px;background:var(--ivory-50);border-radius:14px;border:1px dashed var(--gold-300);">
                <span class="tag tag-gold" style="margin-bottom:12px;">Ready to Evaluate</span>
                <h3>Submit a Draft to See Your AREL Report</h3>
                <p style="font-size:0.92rem;max-width:42ch;margin:0 auto 16px;">
                  Write your own argument on the left or click <strong>"Sample Weak Draft"</strong> / <strong>"Sample Strong Draft"</strong> to see how the engine scores structure, clarity, reasoning, evidence, and grammar.
                </p>
              </div>
            ` : `
              <div class="score-ring-wrap">
                <div class="score-badge-circle">
                  <span class="score-num">${res.overallScore}</span>
                  <span class="score-max">/ 100</span>
                </div>
                <div>
                  <span class="tag ${res.overallScore >= 80 ? 'tag-success' : res.overallScore >= 55 ? 'tag-warning' : 'tag-danger'}">
                    ${res.overallScore >= 80 ? 'Competition-Ready Argument' : res.overallScore >= 55 ? 'Developing Structure' : 'Needs Major Revision'}
                  </span>
                  <h3 style="margin:6px 0 4px;">Score Breakdown</h3>
                  <p style="font-size:0.84rem;margin-bottom:0;">
                    Words: <strong>${res.mechanics.wordCount}</strong> &bull; Lexical Variety: <strong>${res.mechanics.lexicalRatio}%</strong> &bull; Level: <strong>${escapeHTML(trainerState.level)}</strong>
                  </p>
                </div>
              </div>

              <!-- 4 Metric Bars -->
              <div style="margin-bottom:20px;">
                ${[
                  { label: 'Structure (AREL)', val: res.metrics.structure },
                  { label: 'Clarity & Register', val: res.metrics.clarity },
                  { label: 'Reasoning Logic', val: res.metrics.reasoning },
                  { label: 'Evidence & Examples', val: res.metrics.evidence }
                ].map((m) => `
                  <div class="metric-row">
                    <div class="metric-head">
                      <span>${m.label}</span>
                      <span>${m.val}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${m.val}%;"></div>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- AREL Component Breakdown -->
              <h4 style="margin-bottom:10px;">AREL Component Analysis</h4>
              <div style="margin-bottom:18px;">
                ${res.arelBreakdown.map((item) => `
                  <div class="arel-feedback-item">
                    <div class="arel-feedback-head">
                      <strong>${item.letter} — ${item.name}</strong>
                      <span class="tag ${item.badgeClass}">${item.label} (${item.score}%)</span>
                    </div>
                    <p style="font-size:0.84rem;margin-bottom:4px;">${escapeHTML(item.note)}</p>
                    <p style="font-size:0.83rem;color:var(--navy-700);margin-bottom:0;"><strong>Coaching tip:</strong> ${escapeHTML(item.tip)}</p>
                  </div>
                `).join('')}
              </div>

              <!-- Grammar & Vocabulary Feedback -->
              <h4 style="margin-bottom:8px;">Grammar &amp; Vocabulary Feedback</h4>
              <div style="background:var(--ivory-50);border:1px solid var(--ivory-200);border-radius:10px;padding:12px 14px;margin-bottom:16px;font-size:0.86rem;">
                ${res.mechanics.grammarIssues.length === 0 && res.mechanics.informalFound.length === 0 ? `
                  <p style="color:var(--success-700);font-weight:600;margin-bottom:6px;">No major grammar or informal-tone slips detected!</p>
                ` : `
                  <ul class="info-list" style="margin-bottom:8px;">
                    ${res.mechanics.grammarIssues.map((g) => `<li>${escapeHTML(g)}</li>`).join('')}
                    ${res.mechanics.informalFound.map((inf) => `<li>${escapeHTML(inf)}</li>`).join('')}
                  </ul>
                `}
                <p style="margin-bottom:0;color:var(--ink-500);">
                  <strong>Academic terms used (${res.mechanics.academicUsed.length}):</strong>
                  ${res.mechanics.academicUsed.length > 0 ? escapeHTML(res.mechanics.academicUsed.slice(0, 8).join(', ')) : 'None detected yet — try terms like "restorative", "evidence", "demonstrate", "consequently".'}
                </p>
              </div>

              <!-- Actionable Improvement Checklist -->
              <h4 style="margin-bottom:8px;">Priority Steps to Improve</h4>
              <ul class="info-list" style="margin-bottom:18px;">
                ${res.improvementChecklist.map((step) => `<li>${escapeHTML(step)}</li>`).join('')}
              </ul>

              <!-- Model Comparison Toggle -->
              <button type="button" class="btn btn-secondary btn-sm" id="toggle-model-btn" style="width:100%;">
                ${trainerState.showModelComparison ? 'Hide Model AREL Comparison' : 'Compare with Sample Model AREL Answer'}
              </button>
              ${trainerState.showModelComparison ? `
                <div class="callout" style="margin-top:12px;margin-bottom:0;">
                  <div class="callout-title">Sample Model Response (${trainerState.stance === 'for' ? 'Proposition' : 'Opposition'})</div>
                  <p style="font-size:0.88rem;margin-bottom:0;">${escapeHTML(res.modelResponse)}</p>
                </div>
              ` : ''}
            `}

            ${history.length > 0 ? `
              <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--ivory-200);">
                <h4 style="margin-bottom:8px;">Recent Training Attempts</h4>
                <div style="display:grid;gap:8px;">
                  ${history.slice(0, 3).map((h) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;background:var(--ivory-50);padding:8px 10px;border-radius:8px;">
                      <span style="max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(h.topicLabel)} (${escapeHTML(h.level)})</span>
                      <strong style="color:var(--navy-900);">${h.overallScore}/100</strong>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    // Update live word count helper
    function updateWordCount() {
      const el = container.querySelector('#live-word-count');
      if (!el) return;
      const words = trainerState.unifiedText.trim().split(/\s+/).filter(Boolean).length;
      el.textContent = `${words} word${words === 1 ? '' : 's'}`;
    }
    updateWordCount();

    // Controls bindings
    const topicSel = container.querySelector('#trainer-topic-select');
    if (topicSel) {
      topicSel.addEventListener('change', () => {
        trainerState.topicId = topicSel.value;
        renderTrainer(container);
      });
    }

    const customTopicInput = container.querySelector('#trainer-custom-topic');
    if (customTopicInput) {
      customTopicInput.addEventListener('input', () => {
        trainerState.customTopic = customTopicInput.value;
      });
    }

    const levelSel = container.querySelector('#trainer-level-select');
    if (levelSel) {
      levelSel.addEventListener('change', () => {
        trainerState.level = levelSel.value;
      });
    }

    const stanceSel = container.querySelector('#trainer-stance-select');
    if (stanceSel) {
      stanceSel.addEventListener('change', () => {
        trainerState.stance = stanceSel.value;
      });
    }

    container.querySelectorAll('[data-trainer-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        trainerState.mode = btn.getAttribute('data-trainer-mode');
        renderTrainer(container);
      });
    });

    const unifiedInput = container.querySelector('#trainer-unified-input');
    if (unifiedInput) {
      unifiedInput.addEventListener('input', () => {
        trainerState.unifiedText = unifiedInput.value;
        updateWordCount();
      });
    }

    ['A', 'R', 'E', 'L'].forEach((letter) => {
      const box = container.querySelector(`#guided-${letter.toLowerCase()}`);
      if (box) {
        box.addEventListener('input', () => {
          trainerState.guidedParts[letter] = box.value;
        });
      }
    });

    // Connector chip insertion
    container.querySelectorAll('[data-insert-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phrase = btn.getAttribute('data-insert-chip');
        const ta = container.querySelector('#trainer-unified-input');
        if (!ta) return;
        const prefix = ta.value.trim().length > 0 && !ta.value.endsWith(' ') ? ' ' : '';
        ta.value = ta.value + prefix + phrase;
        trainerState.unifiedText = ta.value;
        ta.focus();
        updateWordCount();
      });
    });

    // Sample buttons
    const weakBtn = container.querySelector('#load-weak-sample');
    if (weakBtn) {
      weakBtn.addEventListener('click', () => {
        const s = global.DalaTrainerEngine.SAMPLE_DRAFTS.weak;
        trainerState.mode = 'unified';
        trainerState.topicId = s.topicId;
        trainerState.level = 'Beginner';
        trainerState.stance = s.stance;
        trainerState.unifiedText = s.text;
        trainerState.lastResult = null;
        renderTrainer(container);
      });
    }

    const strongBtn = container.querySelector('#load-strong-sample');
    if (strongBtn) {
      strongBtn.addEventListener('click', () => {
        const s = global.DalaTrainerEngine.SAMPLE_DRAFTS.strong;
        trainerState.mode = 'unified';
        trainerState.topicId = s.topicId;
        trainerState.level = 'Beginner';
        trainerState.stance = s.stance;
        trainerState.unifiedText = s.text;
        trainerState.lastResult = null;
        renderTrainer(container);
      });
    }

    const clearBtn = container.querySelector('#clear-trainer-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        trainerState.unifiedText = '';
        trainerState.guidedParts = { A: '', R: '', E: '', L: '' };
        trainerState.lastResult = null;
        renderTrainer(container);
      });
    }

    // Analyze button
    const analyzeBtn = container.querySelector('#analyze-argument-btn');
    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', () => {
        const hasText = trainerState.mode === 'unified'
          ? trainerState.unifiedText.trim().length > 0
          : Object.values(trainerState.guidedParts).some((v) => v.trim().length > 0);

        if (!hasText) {
          alert('Please write an argument (or load a sample draft) before analyzing.');
          return;
        }

        const result = global.DalaTrainerEngine.evaluate({
          mode: trainerState.mode,
          unifiedText: trainerState.unifiedText,
          guidedParts: trainerState.guidedParts,
          topicId: trainerState.topicId,
          customTopic: trainerState.topicId === 'custom' ? trainerState.customTopic.trim() : '',
          level: trainerState.level,
          stance: trainerState.stance
        });

        trainerState.lastResult = result;
        global.DalaStorage.saveTrainerAttempt({
          topicLabel: result.topicLabel,
          level: trainerState.level,
          overallScore: result.overallScore,
          timestamp: Date.now()
        });

        renderTrainer(container);
      });
    }

    const toggleModelBtn = container.querySelector('#toggle-model-btn');
    if (toggleModelBtn) {
      toggleModelBtn.addEventListener('click', () => {
        trainerState.showModelComparison = !trainerState.showModelComparison;
        renderTrainer(container);
      });
    }
  }

  global.DalaTrainerUI = {
    renderTrainer,
    setTopicFromOutside
  };
})(window);
