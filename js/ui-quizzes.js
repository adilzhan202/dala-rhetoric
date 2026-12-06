/**
 * ui-quizzes.js — Interactive Quizzes, Vocabulary Exercises, Argument Builders,
 * and Final Debate Challenge with localStorage progress tracking.
 */
(function (global) {
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let activeTab = 'historical'; // 'historical' | 'arel' | 'vocabulary' | 'builder' | 'final'

  const quizAnswers = {
    historical: {},
    arel: {},
    vocabulary: {},
    builder: {},
    final: {}
  };

  const quizSubmitted = {
    historical: false,
    arel: false,
    vocabulary: false,
    builder: false,
    final: false
  };

  function renderMcqQuiz(tabKey, title, subtitle, questions) {
    const answers = quizAnswers[tabKey];
    const submitted = quizSubmitted[tabKey];
    let correctCount = 0;

    if (submitted) {
      questions.forEach((q, idx) => {
        if (answers[idx] === q.correct) correctCount += 1;
      });
    }

    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;">
          <div>
            <h2 style="margin-bottom:4px;">${escapeHTML(title)}</h2>
            <p style="margin-bottom:0;font-size:0.93rem;">${escapeHTML(subtitle)}</p>
          </div>
          ${submitted ? `
            <span class="tag ${correctCount >= Math.ceil(questions.length * 0.7) ? 'tag-success' : 'tag-warning'}" style="font-size:0.9rem;padding:7px 14px;">
              Score: ${correctCount} / ${questions.length} (${Math.round((correctCount / questions.length) * 100)}%)
            </span>
          ` : ''}
        </div>

        <div style="display:grid;gap:22px;">
          ${questions.map((q, qIdx) => {
            const chosen = answers[qIdx];
            return `
              <div style="border-bottom:1px solid var(--ivory-200);padding-bottom:18px;">
                <p style="font-weight:700;color:var(--navy-900);margin-bottom:10px;">
                  ${qIdx + 1}. ${escapeHTML(q.question)}
                </p>
                <div>
                  ${q.options.map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (submitted) {
                      if (oIdx === q.correct) cls += ' correct';
                      else if (chosen === oIdx && oIdx !== q.correct) cls += ' incorrect';
                    } else if (chosen === oIdx) {
                      cls += ' selected';
                    }
                    return `
                      <button type="button" class="${cls}" data-quiz-pick="${tabKey}:${qIdx}:${oIdx}" ${submitted ? 'disabled' : ''}>
                        <span>${escapeHTML(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${submitted ? `
                  <div class="callout ${chosen === q.correct ? 'callout-success' : ''}" style="margin-top:10px;margin-bottom:0;">
                    <div class="callout-title">${chosen === q.correct ? 'Correct' : 'Explanation'}</div>
                    <p style="margin-bottom:0;font-size:0.89rem;">${escapeHTML(q.explanation)}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div style="margin-top:22px;display:flex;gap:12px;flex-wrap:wrap;">
          ${!submitted ? `
            <button type="button" class="btn btn-primary" data-submit-quiz="${tabKey}">Check All Answers</button>
          ` : `
            <button type="button" class="btn btn-secondary" data-reset-quiz="${tabKey}">Retake Quiz</button>
          `}
        </div>
      </div>
    `;
  }

  function renderBuilderTab() {
    const builders = global.DalaData.arelGuide ? global.DalaData.quizzes.builders : [];
    const answers = quizAnswers.builder;
    const submitted = quizSubmitted.builder;
    let correctCount = 0;

    if (submitted) {
      builders.forEach((b, idx) => {
        if (answers[idx] === b.correctIndex) correctCount += 1;
      });
    }

    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;">
          <div>
            <h2 style="margin-bottom:4px;">Argument-Building Challenges</h2>
            <p style="margin-bottom:0;font-size:0.93rem;">Complete each partial debate speech by choosing the strongest missing AREL component.</p>
          </div>
          ${submitted ? `
            <span class="tag tag-success">Completed: ${correctCount} / ${builders.length}</span>
          ` : ''}
        </div>

        <div style="display:grid;gap:22px;">
          ${builders.map((b, idx) => {
            const chosen = answers[idx];
            return `
              <article style="background:var(--ivory-50);border:1px solid var(--ivory-200);border-radius:14px;padding:18px;">
                <span class="tag tag-gold" style="margin-bottom:10px;">Challenge ${idx + 1} &bull; Missing: ${escapeHTML(b.missingPart)}</span>
                <p style="font-weight:700;color:var(--navy-900);margin-bottom:10px;">${escapeHTML(b.prompt)}</p>
                <div style="display:grid;gap:8px;margin-bottom:14px;font-size:0.92rem;">
                  ${b.givenAssertion ? `<div><strong>[A] Assertion:</strong> ${escapeHTML(b.givenAssertion)}</div>` : ''}
                  ${b.givenReasoning ? `<div><strong>[R] Reasoning:</strong> ${escapeHTML(b.givenReasoning)}</div>` : ''}
                  ${b.givenEvidence ? `<div><strong>[E] Evidence:</strong> ${escapeHTML(b.givenEvidence)}</div>` : ''}
                </div>
                <p style="font-weight:600;font-size:0.88rem;margin-bottom:8px;">Select the best ${escapeHTML(b.missingPart)}:</p>
                ${b.options.map((opt, oIdx) => {
                  let cls = 'quiz-option';
                  if (submitted) {
                    if (oIdx === b.correctIndex) cls += ' correct';
                    else if (chosen === oIdx) cls += ' incorrect';
                  } else if (chosen === oIdx) {
                    cls += ' selected';
                  }
                  return `
                    <button type="button" class="${cls}" data-quiz-pick="builder:${idx}:${oIdx}" ${submitted ? 'disabled' : ''}>
                      <span>${escapeHTML(opt)}</span>
                    </button>
                  `;
                }).join('')}
                ${submitted ? `
                  <div class="callout ${chosen === b.correctIndex ? 'callout-success' : ''}" style="margin-bottom:0;">
                    <p style="margin-bottom:0;font-size:0.89rem;">${escapeHTML(b.feedback)}</p>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>

        <div style="margin-top:22px;display:flex;gap:12px;">
          ${!submitted ? `
            <button type="button" class="btn btn-primary" data-submit-quiz="builder">Verify Built Arguments</button>
          ` : `
            <button type="button" class="btn btn-secondary" data-reset-quiz="builder">Retry Challenges</button>
          `}
        </div>
      </div>
    `;
  }

  function renderFinalChallengeTab() {
    const rounds = global.DalaData.quizzes.finalChallenge;
    const answers = quizAnswers.final;
    const submitted = quizSubmitted.final;
    let score = 0;

    if (submitted) {
      rounds.forEach((r, idx) => {
        if (answers[idx] === r.correct) score += 1;
      });
    }

    return `
      <div class="card">
        <div class="callout" style="margin-top:0;">
          <div class="callout-title">Capstone: Final Debate Challenge</div>
          <p style="margin-bottom:0;font-size:0.92rem;">
            Synthesize everything you learned across Kazakh Biys' history, customary justice (Adat), and the AREL English debate structure across 3 rounds.
          </p>
        </div>

        <div style="display:grid;gap:20px;margin-top:18px;">
          ${rounds.map((r, idx) => {
            const chosen = answers[idx];
            return `
              <div style="border:1px solid var(--ivory-200);border-radius:12px;padding:18px;">
                <span class="tag tag-gold" style="margin-bottom:8px;">${escapeHTML(r.title)}</span>
                <p style="font-weight:700;color:var(--navy-900);margin-bottom:10px;">${escapeHTML(r.question)}</p>
                ${r.options.map((opt, oIdx) => {
                  let cls = 'quiz-option';
                  if (submitted) {
                    if (oIdx === r.correct) cls += ' correct';
                    else if (chosen === oIdx) cls += ' incorrect';
                  } else if (chosen === oIdx) {
                    cls += ' selected';
                  }
                  return `
                    <button type="button" class="${cls}" data-quiz-pick="final:${idx}:${oIdx}" ${submitted ? 'disabled' : ''}>
                      <span>${escapeHTML(opt)}</span>
                    </button>
                  `;
                }).join('')}
                ${submitted ? `
                  <div class="callout ${chosen === r.correct ? 'callout-success' : ''}" style="margin-bottom:0;">
                    <p style="margin-bottom:0;font-size:0.89rem;">${escapeHTML(r.explanation)}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div style="margin-top:22px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            ${!submitted ? `
              <button type="button" class="btn btn-gold" data-submit-quiz="final">Complete Final Challenge</button>
            ` : `
              <button type="button" class="btn btn-secondary" data-reset-quiz="final">Retake Final Challenge</button>
            `}
          </div>
          ${submitted ? `
            <strong style="color:var(--navy-900);">Final Challenge Result: ${score} / ${rounds.length} (${Math.round((score / rounds.length) * 100)}%)</strong>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderQuizzes(container) {
    const state = global.DalaStorage.getState();
    const qData = global.DalaData.quizzes;

    const tabs = [
      { key: 'historical', label: '1. Historical Quiz', score: state.quizScores.history },
      { key: 'arel', label: '2. AREL Structure Quiz', score: state.quizScores.arel },
      { key: 'vocabulary', label: '3. Vocabulary & Rhetoric', score: state.quizScores.vocabulary },
      { key: 'builder', label: '4. Argument Builder', score: state.quizScores.builder },
      { key: 'final', label: '5. Final Challenge', score: state.quizScores.final }
    ];

    let bodyHTML = '';
    if (activeTab === 'historical') {
      bodyHTML = renderMcqQuiz(
        'historical',
        'Historical Knowledge Quiz',
        'Test your understanding of Kazakh biys, Adat customary law, Biys\' Court, Zheti Zhargy, and Tole, Kazybek, and Aiteke Bi.',
        qData.historical
      );
    } else if (activeTab === 'arel') {
      bodyHTML = renderMcqQuiz(
        'arel',
        'AREL Structure Quiz',
        'Verify that you can distinguish Assertion, Reasoning, Evidence, and Link in English debate arguments.',
        qData.arel
      );
    } else if (activeTab === 'vocabulary') {
      bodyHTML = renderMcqQuiz(
        'vocabulary',
        'Vocabulary & Rhetoric Exercise',
        'Practice formal debate and customary law terms such as restitution, precedent, consensus, and eloquence.',
        qData.vocabulary
      );
    } else if (activeTab === 'builder') {
      bodyHTML = renderBuilderTab();
    } else {
      bodyHTML = renderFinalChallengeTab();
    }

    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Assessment &amp; Mastery</span>
          <h1 id="quizzes-heading">Quizzes &amp; Interactive Challenges</h1>
          <p class="section-lead">
            Earn XP, unlock achievements, and track your highest scores locally in your browser.
          </p>
        </div>

        <div class="tab-bar" role="tablist" aria-label="Quiz Categories">
          ${tabs.map((t) => `
            <button type="button" class="tab-btn ${activeTab === t.key ? 'active' : ''}" data-quiz-tab="${t.key}">
              ${escapeHTML(t.label)} ${t.score !== null ? `(${t.score}%)` : ''}
            </button>
          `).join('')}
        </div>

        ${bodyHTML}
      </div>
    `;

    container.querySelectorAll('[data-quiz-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-quiz-tab');
        renderQuizzes(container);
      });
    });

    container.querySelectorAll('[data-quiz-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [tabKey, qIdxStr, oIdxStr] = btn.getAttribute('data-quiz-pick').split(':');
        quizAnswers[tabKey][Number(qIdxStr)] = Number(oIdxStr);
        renderQuizzes(container);
      });
    });

    container.querySelectorAll('[data-submit-quiz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tabKey = btn.getAttribute('data-submit-quiz');
        const listMap = {
          historical: { items: qData.historical, storageKey: 'history', correctProp: 'correct' },
          arel: { items: qData.arel, storageKey: 'arel', correctProp: 'correct' },
          vocabulary: { items: qData.vocabulary, storageKey: 'vocabulary', correctProp: 'correct' },
          builder: { items: qData.builders, storageKey: 'builder', correctProp: 'correctIndex' },
          final: { items: qData.finalChallenge, storageKey: 'final', correctProp: 'correct' }
        };
        const meta = listMap[tabKey];
        const answeredCount = Object.keys(quizAnswers[tabKey]).length;
        if (answeredCount < meta.items.length) {
          alert(`Please answer all ${meta.items.length} items before checking your score.`);
          return;
        }
        let score = 0;
        meta.items.forEach((item, idx) => {
          if (quizAnswers[tabKey][idx] === item[meta.correctProp]) {
            score += 1;
          }
        });
        quizSubmitted[tabKey] = true;
        global.DalaStorage.recordQuizScore(meta.storageKey, score, meta.items.length);
        renderQuizzes(container);
      });
    });

    container.querySelectorAll('[data-reset-quiz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tabKey = btn.getAttribute('data-reset-quiz');
        quizAnswers[tabKey] = {};
        quizSubmitted[tabKey] = false;
        renderQuizzes(container);
      });
    });
  }

  global.DalaQuizzesUI = {
    renderQuizzes
  };
})(window);
