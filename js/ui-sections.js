/**
 * ui-sections.js — Renders and manages interactive state for Home, History,
 * The Biys' Court simulation, AREL Debate Academy, and About the Research.
 */
(function (global) {
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     1. HOME PAGE
     ======================================================================== */
  function renderHome(container) {
    const state = global.DalaStorage.getState();
    const completion = global.DalaStorage.getCompletionPercent();
    const rank = global.DalaStorage.getRank();

    container.innerHTML = `
      <div class="container">
        <div class="hero-card">
          <div class="hero-content">
            <span class="eyebrow">Academic Research &amp; EdTech Platform</span>
            <h1 id="home-heading">Where Steppe Wisdom Meets Modern English Debate</h1>
            <p class="hero-lead">
              <strong>Dala Rhetoric</strong> explores how AI-supported debate training can teach the
              oratory art and restorative justice of traditional Kazakh biys through the modern
              English <strong>AREL</strong> argument model.
            </p>
            <div class="hero-actions">
              <a href="#trainer" class="btn btn-gold" data-nav="trainer">Launch AI Debate Trainer</a>
              <a href="#court" class="btn btn-secondary" data-nav="court">Enter The Biys' Court</a>
              <a href="#history" class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,0.28);" data-nav="history">Explore Biys' Heritage</a>
            </div>
          </div>
          <div class="hero-artwork">
            <div class="hero-svg-frame" aria-label="Minimalist illustration of the Kazakh Steppe, Shanyrak motif, and Scales of Justice">
              <svg viewBox="0 0 360 280" width="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0A1526"/>
                    <stop offset="100%" stop-color="#1E3A66"/>
                  </linearGradient>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#DFBE78"/>
                    <stop offset="100%" stop-color="#C59B47"/>
                  </linearGradient>
                </defs>
                <rect width="360" height="280" rx="14" fill="url(#skyGrad)"/>
                <!-- Rising Sun / Shanyrak Halo -->
                <circle cx="180" cy="112" r="54" fill="rgba(197,155,71,0.14)" stroke="#C59B47" stroke-width="1.2" stroke-dasharray="4 4"/>
                <circle cx="180" cy="112" r="34" fill="rgba(197,155,71,0.22)" stroke="#DFBE78" stroke-width="1.5"/>
                <!-- Shanyrak Cross Lines -->
                <path d="M156 88 L204 136 M204 88 L156 136 M180 78 L180 146 M146 112 L214 112" stroke="#DFBE78" stroke-width="1.2" opacity="0.75"/>
                <!-- Balanced Scales of Justice -->
                <line x1="180" y1="54" x2="180" y2="178" stroke="url(#goldGrad)" stroke-width="2.5"/>
                <line x1="122" y1="80" x2="238" y2="80" stroke="url(#goldGrad)" stroke-width="2.2"/>
                <path d="M122 80 L106 118 L138 118 Z" fill="rgba(223,190,120,0.25)" stroke="#DFBE78" stroke-width="1.4"/>
                <path d="M238 80 L222 118 L254 118 Z" fill="rgba(223,190,120,0.25)" stroke="#DFBE78" stroke-width="1.4"/>
                <!-- Steppe Mountains & Horizon -->
                <path d="M0 218 L75 170 L145 206 L220 162 L292 198 L360 176 L360 280 L0 280 Z" fill="#132645" stroke="rgba(197,155,71,0.35)" stroke-width="1"/>
                <path d="M0 232 Q90 215 180 232 T360 228 L360 280 L0 280 Z" fill="#0D1B32"/>
                <!-- Minimalist Yurt Silhouettes -->
                <path d="M72 228 Q90 206 108 228 Z" fill="#C59B47" opacity="0.82"/>
                <path d="M250 228 Q268 206 286 228 Z" fill="#C59B47" opacity="0.82"/>
                <!-- Caption inside frame -->
                <text x="180" y="260" text-anchor="middle" fill="#DFBE78" font-family="Georgia, serif" font-size="12" letter-spacing="2">ADILDIK • ORATORY • AREL</text>
              </svg>
            </div>
          </div>
        </div>

        <!-- Research Overview Strip -->
        <div class="section-header">
          <span class="eyebrow">Research Framework</span>
          <h2>Why Connect Kazakh Biys' Oratory with AI Debate Training?</h2>
          <p class="section-lead">
            Designed for academic demonstration and student English learners, Dala Rhetoric bridges cultural heritage and modern structured speaking.
          </p>
        </div>

        <div class="grid-2" style="margin-bottom:40px;">
          <article class="card">
            <span class="tag tag-gold">1. Research Purpose</span>
            <h3 style="margin-top:12px;">Bridging Tradition &amp; Modern Argumentation</h3>
            <p>
              To examine how interactive AI-style feedback technologies can teach the historical rhetoric and restorative wisdom of Kazakh biys while developing students' English debate fluency using the AREL structure.
            </p>
          </article>
          <article class="card">
            <span class="tag tag-gold">2. Educational Problem</span>
            <h3 style="margin-top:12px;">Passive History &amp; Unstructured Speaking</h3>
            <p>
              Students often memorize historical dates without practicing ethical reasoning, while English learners struggle to organize persuasive claims, logical explanations, and evidence coherently under real-world topics.
            </p>
          </article>
          <article class="card">
            <span class="tag tag-gold">3. Proposed Solution</span>
            <h3 style="margin-top:12px;">Interactive Simulations + Local AI Trainer</h3>
            <p>
              This platform integrates curated history modules on <em>Zheti Zhargy</em> and the three great biys, interactive <em>Biys' Court</em> dispute mediation, structured AREL lessons, and an analytical feedback trainer.
            </p>
          </article>
          <article class="card">
            <span class="tag tag-gold">4. Expected Benefits</span>
            <h3 style="margin-top:12px;">Stronger Critical Thinking &amp; Cultural Pride</h3>
            <p>
              By practicing fairness-centered dispute resolution and receiving instant feedback on Assertion, Reasoning, Evidence, and Link, learners can build stronger English communication and deeper cultural literacy.
            </p>
          </article>
        </div>

        <!-- Learning Pathway Cards + Live Progress -->
        <div class="grid-3" style="margin-bottom:32px;">
          <a href="#history" class="card card-interactive" data-nav="history">
            <span class="tag">Module 01</span>
            <h3 style="margin-top:12px;">History of Kazakh Biys</h3>
            <p>Study customary law (Adat), Tauke Khan's Zheti Zhargy, and the profiles of Tole Bi, Kazybek Bi, and Aiteke Bi.</p>
            <strong style="color:var(--gold-600);font-size:0.88rem;">Open History &rarr;</strong>
          </a>
          <a href="#court" class="card card-interactive" data-nav="court">
            <span class="tag">Module 02</span>
            <h3 style="margin-top:12px;">The Biys' Court</h3>
            <p>Mediate four realistic steppe dispute simulations by weighing both sides and proposing fair restitution.</p>
            <strong style="color:var(--gold-600);font-size:0.88rem;">Enter Court &rarr;</strong>
          </a>
          <a href="#academy" class="card card-interactive" data-nav="academy">
            <span class="tag">Module 03</span>
            <h3 style="margin-top:12px;">AREL Debate Academy</h3>
            <p>Master Assertion, Reasoning, Evidence, and Link with weak-vs-strong examples and interactive drills.</p>
            <strong style="color:var(--gold-600);font-size:0.88rem;">Start Academy &rarr;</strong>
          </a>
          <a href="#trainer" class="card card-interactive" data-nav="trainer">
            <span class="tag tag-gold">Core Feature</span>
            <h3 style="margin-top:12px;">AI Debate Trainer</h3>
            <p>Write English debate arguments and receive instant scoring on structure, clarity, reasoning, evidence, and grammar.</p>
            <strong style="color:var(--gold-600);font-size:0.88rem;">Practice Now &rarr;</strong>
          </a>
          <a href="#quizzes" class="card card-interactive" data-nav="quizzes">
            <span class="tag">Module 05</span>
            <h3 style="margin-top:12px;">Quizzes &amp; Challenges</h3>
            <p>Test your mastery across history, AREL logic, debate vocabulary, argument building, and a final challenge.</p>
            <strong style="color:var(--gold-600);font-size:0.88rem;">Take Challenges &rarr;</strong>
          </a>
          <div class="card card-navy">
            <span class="tag" style="background:rgba(197,155,71,0.2);color:var(--gold-300);">Your Progress</span>
            <h3 style="margin-top:12px;">${escapeHTML(rank)} &bull; ${state.xp} XP</h3>
            <p style="margin-bottom:14px;">Platform Mastery: <strong>${completion}%</strong> &bull; Cases Resolved: ${state.completedCases.length}/4</p>
            <div class="progress-track" style="background:rgba(255,255,255,0.14);margin-bottom:16px;">
              <div class="progress-fill" style="width:${completion}%;"></div>
            </div>
            <a href="#research" class="btn btn-gold btn-sm" data-nav="research">View Research Methodology</a>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     2. HISTORY OF KAZAKH BIYS
     ======================================================================== */
  let activeBiyId = 'tole-bi';

  function renderHistory(container) {
    const data = global.DalaData;
    const state = global.DalaStorage.getState();
    const selectedBiy = data.biys.find((b) => b.id === activeBiyId) || data.biys[0];

    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Historical Foundation</span>
          <h1 id="history-heading">History &amp; Oratory of the Kazakh Biys</h1>
          <p class="section-lead">
            Explore how customary law (Adat), open community assemblies, and eloquent moral persuasion sustained justice across the Kazakh Steppe.
          </p>
        </div>

        <!-- Core Historical Pillars -->
        <div class="grid-3" style="margin-bottom:36px;">
          ${data.historyModules.map((mod) => `
            <article class="card">
              <span class="tag tag-gold">${escapeHTML(mod.tag)}</span>
              <h3 style="margin-top:12px;">${escapeHTML(mod.title)}</h3>
              <p style="font-weight:600;color:var(--navy-800);font-size:0.93rem;">${escapeHTML(mod.summary)}</p>
              ${mod.paragraphs.map((p) => `<p style="font-size:0.92rem;">${escapeHTML(p)}</p>`).join('')}
              <ul class="info-list" style="margin-top:12px;">
                ${mod.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join('')}
              </ul>
            </article>
          `).join('')}
        </div>

        <!-- Zheti Zhargy Section -->
        <section class="card card-navy" style="margin-bottom:40px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px;margin-bottom:18px;">
            <div>
              <span class="tag" style="background:rgba(197,155,71,0.22);color:var(--gold-300);">${escapeHTML(data.zhetiZhargy.period)}</span>
              <h2 style="margin-top:10px;margin-bottom:8px;">${escapeHTML(data.zhetiZhargy.title)}</h2>
            </div>
          </div>
          <p style="max-width:78ch;">${escapeHTML(data.zhetiZhargy.overview)}</p>

          <div class="grid-3" style="margin:22px 0;">
            ${data.zhetiZhargy.pillars.map((p) => `
              <div style="background:rgba(255,255,255,0.06);border:1px solid rgba(197,155,71,0.28);border-radius:12px;padding:16px;">
                <h4 style="color:var(--gold-300);margin-bottom:6px;">${escapeHTML(p.name)}</h4>
                <p style="font-size:0.89rem;margin-bottom:0;color:rgba(255,255,255,0.82);">${escapeHTML(p.detail)}</p>
              </div>
            `).join('')}
          </div>

          <div style="background:rgba(10,21,38,0.55);border-left:3px solid var(--gold-500);padding:14px 16px;border-radius:8px;font-size:0.88rem;color:rgba(255,255,255,0.84);">
            <strong>Source Note:</strong> ${escapeHTML(data.zhetiZhargy.historicalNote)}
          </div>
        </section>

        <!-- Three Great Biys Interactive Profiles -->
        <div class="section-header" style="margin-bottom:20px;">
          <span class="eyebrow">Three Pillars of Kazakh Oratory</span>
          <h2>Profiles of Tole Bi, Kazybek Bi &amp; Aiteke Bi</h2>
          <p class="section-lead">Select a profile below to study their historical role, rhetorical characteristics, and lessons for modern debaters.</p>
        </div>

        <div class="tab-bar" role="tablist" aria-label="Select a Kazakh Biy profile">
          ${data.biys.map((b) => {
            const readDone = state.readBiyProfiles.includes(b.id);
            return `
              <button
                type="button"
                class="tab-btn ${b.id === selectedBiy.id ? 'active' : ''}"
                data-select-biy="${b.id}"
              >
                ${escapeHTML(b.name)} ${readDone ? '✓' : ''}
              </button>
            `;
          }).join('')}
        </div>

        <article class="card" style="margin-bottom:28px;">
          <div class="biy-card-header">
            <div class="biy-medallion">${escapeHTML(selectedBiy.initials)}</div>
            <div>
              <span class="tag tag-gold">${escapeHTML(selectedBiy.region)} &bull; ${escapeHTML(selectedBiy.dates)}</span>
              <h3 style="margin-top:8px;margin-bottom:0;">${escapeHTML(selectedBiy.name)}</h3>
            </div>
          </div>

          <div class="grid-2" style="margin-top:18px;">
            <div>
              <h4>Historical Context</h4>
              <p>${escapeHTML(selectedBiy.historicalContext)}</p>

              <h4>Key Contributions &amp; Achievements</h4>
              <ul class="info-list">
                ${selectedBiy.achievements.map((a) => `<li>${escapeHTML(a)}</li>`).join('')}
              </ul>
            </div>

            <div>
              <h4>Rhetorical Characteristics</h4>
              <p>${escapeHTML(selectedBiy.rhetoricalStyle)}</p>

              <div class="callout">
                <div class="callout-title">Educational Lesson for English Debate</div>
                <p style="margin-bottom:0;font-size:0.93rem;">${escapeHTML(selectedBiy.educationalLesson)}</p>
              </div>

              <div class="callout callout-navy">
                <div class="callout-title">Historical Integrity Note</div>
                <p style="margin-bottom:0;font-size:0.88rem;">${escapeHTML(selectedBiy.cautionNote)}</p>
              </div>
            </div>
          </div>

          <div style="margin-top:20px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--ivory-200);padding-top:16px;">
            <span style="font-size:0.88rem;color:var(--ink-500);">
              Profiles studied: <strong>${state.readBiyProfiles.length} / 3</strong>
            </span>
            <button type="button" class="btn ${state.readBiyProfiles.includes(selectedBiy.id) ? 'btn-secondary' : 'btn-primary'}" id="mark-biy-read-btn" data-biy-id="${selectedBiy.id}">
              ${state.readBiyProfiles.includes(selectedBiy.id) ? 'Profile Studied ✓' : 'Mark Profile as Studied (+15 XP)'}
            </button>
          </div>
        </article>
      </div>
    `;

    container.querySelectorAll('[data-select-biy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBiyId = btn.getAttribute('data-select-biy');
        renderHistory(container);
      });
    });

    const markBtn = container.querySelector('#mark-biy-read-btn');
    if (markBtn) {
      markBtn.addEventListener('click', () => {
        global.DalaStorage.markBiyRead(markBtn.getAttribute('data-biy-id'));
        renderHistory(container);
      });
    }
  }

  /* ========================================================================
     3. THE BIYS' COURT SIMULATION
     ======================================================================== */
  let activeCaseId = 'case-pasture';
  let courtStateByCase = {};

  function getCaseDraft(caseId) {
    if (!courtStateByCase[caseId]) {
      courtStateByCase[caseId] = {
        step: 1,
        sideArguments: '',
        chosenResId: '',
        customResolution: '',
        reasoningText: '',
        submitted: false
      };
    }
    return courtStateByCase[caseId];
  }

  function renderCourt(container) {
    const cases = global.DalaData.courtCases;
    const currentCase = cases.find((c) => c.id === activeCaseId) || cases[0];
    const draft = getCaseDraft(currentCase.id);
    const completedCases = global.DalaStorage.getState().completedCases;
    const isCompleted = completedCases.includes(currentCase.id);

    const chosenResObj = currentCase.resolutions.find((r) => r.id === draft.chosenResId);

    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Interactive Dispute Simulation</span>
          <h1 id="court-heading">The Biys' Court (Билер соты)</h1>
          <p class="section-lead">
            Step into the role of a traditional mediator. Read both sides of a community disagreement, weigh Adat principles, and justify a fair resolution in English.
          </p>
        </div>

        <div class="callout" style="margin-bottom:28px;">
          <div class="callout-title">Academic Historical Disclaimer</div>
          <p style="margin-bottom:0;font-size:0.92rem;">
            These scenarios are <strong>fictional educational simulations</strong> inspired by traditional Kazakh customary law (<em>Adat</em>) and restorative justice principles. They are designed for critical thinking and English argumentation practice, not as exact reconstructions of specific historical court transcripts.
          </p>
        </div>

        <div class="court-layout">
          <!-- Case Selector Sidebar -->
          <aside class="case-selector-list" aria-label="Dispute Scenarios">
            ${cases.map((c, idx) => {
              const done = completedCases.includes(c.id);
              return `
                <button type="button" class="case-nav-btn ${c.id === currentCase.id ? 'active' : ''}" data-select-case="${c.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                    <span class="tag ${c.id === currentCase.id ? 'tag-gold' : ''}" style="font-size:0.72rem;">Case 0${idx + 1} &bull; ${escapeHTML(c.difficulty)}</span>
                    ${done ? '<span class="tag tag-success" style="font-size:0.72rem;">Resolved ✓</span>' : ''}
                  </div>
                  <strong style="display:block;font-size:0.98rem;margin-bottom:4px;">${escapeHTML(c.title)}</strong>
                  <p style="font-size:0.82rem;margin-bottom:0;">${escapeHTML(c.category)}</p>
                </button>
              `;
            }).join('')}
          </aside>

          <!-- Main 5-Step Simulation Workspace -->
          <div class="card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
              <div>
                <span class="tag tag-gold">${escapeHTML(currentCase.category)}</span>
                <h2 style="margin-top:8px;margin-bottom:4px;">${escapeHTML(currentCase.title)}</h2>
              </div>
              ${isCompleted ? '<span class="tag tag-success">Case Completed ✓</span>' : ''}
            </div>

            <div class="step-indicator" role="tablist" aria-label="Simulation Steps">
              ${[
                '1. Read Situation',
                '2. Consider Both Sides',
                '3. Present Arguments',
                '4. Propose Resolution',
                '5. Explain & Judge'
              ].map((label, idx) => {
                const stepNum = idx + 1;
                return `
                  <button type="button" class="step-chip ${draft.step === stepNum ? 'active' : ''} ${draft.step > stepNum || isCompleted ? 'done' : ''}" data-court-step="${stepNum}">
                    ${label}
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Step 1 -->
            <div class="court-step-panel" ${draft.step !== 1 ? 'hidden' : ''}>
              <h3>Step 1: Read the Dispute Situation</h3>
              <p style="font-size:1.02rem;line-height:1.75;background:var(--ivory-50);padding:18px;border-radius:12px;border:1px solid var(--ivory-200);">
                ${escapeHTML(currentCase.situation)}
              </p>
              <div style="display:flex;justify-content:flex-end;margin-top:16px;">
                <button type="button" class="btn btn-primary" data-court-next="2">Next: Consider Both Sides &rarr;</button>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="court-step-panel" ${draft.step !== 2 ? 'hidden' : ''}>
              <h3>Step 2: Weigh Both Parties &amp; Adat Principles</h3>
              <div class="grid-2" style="margin:14px 0 18px;">
                <div style="background:var(--ivory-50);border:1px solid var(--ivory-200);border-radius:12px;padding:16px;">
                  <span class="tag" style="margin-bottom:8px;">Claimant</span>
                  <h4>${escapeHTML(currentCase.sideA.name)}</h4>
                  <p style="font-size:0.93rem;margin-bottom:0;">"${escapeHTML(currentCase.sideA.claim)}"</p>
                </div>
                <div style="background:var(--ivory-50);border:1px solid var(--ivory-200);border-radius:12px;padding:16px;">
                  <span class="tag" style="margin-bottom:8px;">Respondent</span>
                  <h4>${escapeHTML(currentCase.sideB.name)}</h4>
                  <p style="font-size:0.93rem;margin-bottom:0;">"${escapeHTML(currentCase.sideB.claim)}"</p>
                </div>
              </div>
              <div class="callout callout-navy">
                <div class="callout-title">Relevant Customary Law (Adat) Principles</div>
                <ul class="info-list">
                  ${currentCase.adatPrinciples.map((p) => `<li>${escapeHTML(p)}</li>`).join('')}
                </ul>
              </div>
              <div style="display:flex;justify-content:space-between;margin-top:16px;">
                <button type="button" class="btn btn-secondary" data-court-next="1">&larr; Back</button>
                <button type="button" class="btn btn-primary" data-court-next="3">Next: Present Your Arguments &rarr;</button>
              </div>
            </div>

            <!-- Step 3 -->
            <div class="court-step-panel" ${draft.step !== 3 ? 'hidden' : ''}>
              <h3>Step 3: Summarize &amp; Present Key Arguments</h3>
              <p>Before deciding, write in English what each side gets right and where each side falls short.</p>
              <div class="form-group">
                <label class="form-label" for="court-args-input">Your Balanced Case Analysis (English)</label>
                <textarea id="court-args-input" class="form-control" placeholder="Example: While Family A clearly established winter camp rights over fifteen years, Family B faced an emergency blizzard and acted to save their flock rather than out of greed...">${escapeHTML(draft.sideArguments)}</textarea>
              </div>
              <div style="display:flex;justify-content:space-between;">
                <button type="button" class="btn btn-secondary" data-court-next="2">&larr; Back</button>
                <button type="button" class="btn btn-primary" data-court-next="4">Next: Propose Fair Resolution &rarr;</button>
              </div>
            </div>

            <!-- Step 4 -->
            <div class="court-step-panel" ${draft.step !== 4 ? 'hidden' : ''}>
              <h3>Step 4: Propose a Fair Resolution</h3>
              <p>Select the settlement option closest to fair mediation, or add your own custom condition below.</p>
              <div style="margin:14px 0;">
                ${currentCase.resolutions.map((res) => `
                  <button type="button" class="quiz-option ${draft.chosenResId === res.id ? 'selected' : ''}" data-select-res="${res.id}">
                    <span>${escapeHTML(res.label)}</span>
                    <span class="tag">${draft.chosenResId === res.id ? 'Selected' : 'Choose'}</span>
                  </button>
                `).join('')}
              </div>
              ${chosenResObj ? `
                <div class="callout ${chosenResObj.quality === 'Balanced Adat Mediation' ? 'callout-success' : ''}">
                  <div class="callout-title">Immediate Mediation Check: ${escapeHTML(chosenResObj.quality)}</div>
                  <p style="margin-bottom:0;font-size:0.92rem;">${escapeHTML(chosenResObj.feedback)}</p>
                </div>
              ` : ''}
              <div class="form-group" style="margin-top:14px;">
                <label class="form-label" for="court-custom-res">Optional: Custom Restitution or Reconciliation Terms</label>
                <input type="text" id="court-custom-res" class="form-control" value="${escapeHTML(draft.customResolution)}" placeholder="e.g., Both elders shake hands at a community tea after spring repair is verified." />
              </div>
              <div style="display:flex;justify-content:space-between;">
                <button type="button" class="btn btn-secondary" data-court-next="3">&larr; Back</button>
                <button type="button" class="btn btn-primary" data-court-next="5">Next: Explain Your Decision &rarr;</button>
              </div>
            </div>

            <!-- Step 5 -->
            <div class="court-step-panel" ${draft.step !== 5 ? 'hidden' : ''}>
              <h3>Step 5: Explain Why Your Decision Is Reasonable</h3>
              <p>Just as a traditional biy explained rulings aloud to persuade the assembly, write a short English justification (2–4 sentences) showing why your decision is fair and sustainable.</p>
              <div class="form-group">
                <label class="form-label" for="court-reason-input">Your Justification (Hint: try using Assertion + Reasoning + Link)</label>
                <textarea id="court-reason-input" class="form-control" placeholder="Example: This resolution is fair because it protects established property rules while preventing severe harm during an emergency...">${escapeHTML(draft.reasoningText)}</textarea>
              </div>
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;">
                <button type="button" class="btn btn-secondary" data-court-next="4">&larr; Back</button>
                <button type="button" class="btn btn-gold" id="submit-court-judgment">Deliver Judgment &amp; Record Case</button>
              </div>

              ${draft.submitted ? `
                <div class="callout callout-success" style="margin-top:20px;">
                  <div class="callout-title">Judgment Recorded &amp; Traditional Reasoning Comparison</div>
                  <p style="margin-bottom:8px;"><strong>How a Traditional Biy Frames This Principle:</strong> ${escapeHTML(currentCase.modelReasoning)}</p>
                  <p style="margin-bottom:0;font-size:0.88rem;">Want to sharpen your justification using the AREL model? <a href="#trainer" data-nav="trainer" style="font-weight:700;text-decoration:underline;">Try defending this principle in the AI Debate Trainer &rarr;</a></p>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire case switching
    container.querySelectorAll('[data-select-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCaseId = btn.getAttribute('data-select-case');
        renderCourt(container);
      });
    });

    // Save textarea/input drafts on input
    const argsEl = container.querySelector('#court-args-input');
    if (argsEl) {
      argsEl.addEventListener('input', () => {
        draft.sideArguments = argsEl.value;
      });
    }
    const customResEl = container.querySelector('#court-custom-res');
    if (customResEl) {
      customResEl.addEventListener('input', () => {
        draft.customResolution = customResEl.value;
      });
    }
    const reasonEl = container.querySelector('#court-reason-input');
    if (reasonEl) {
      reasonEl.addEventListener('input', () => {
        draft.reasoningText = reasonEl.value;
      });
    }

    // Wire step chips and Next/Back buttons
    container.querySelectorAll('[data-court-step], [data-court-next]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetStep = Number(btn.getAttribute('data-court-step') || btn.getAttribute('data-court-next'));
        draft.step = targetStep;
        renderCourt(container);
      });
    });

    // Wire resolution selection
    container.querySelectorAll('[data-select-res]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.chosenResId = btn.getAttribute('data-select-res');
        renderCourt(container);
      });
    });

    // Wire final judgment submission
    const submitBtn = container.querySelector('#submit-court-judgment');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (!draft.chosenResId && !draft.customResolution.trim()) {
          alert('Please select a resolution option (or enter your own terms) in Step 4 before delivering judgment.');
          draft.step = 4;
          renderCourt(container);
          return;
        }
        if (draft.reasoningText.trim().length < 20) {
          alert('Please write at least a couple of sentences explaining why your decision is reasonable.');
          return;
        }
        draft.submitted = true;
        global.DalaStorage.markCaseCompleted(currentCase.id, draft.reasoningText);
        renderCourt(container);
      });
    }
  }

  /* ========================================================================
     4. AREL DEBATE ACADEMY
     ======================================================================== */
  let academyLevelFilter = 'All';
  let orderSelection = [];
  let academyChoices = {};

  function renderAcademy(container) {
    const guide = global.DalaData.arelGuide;
    const completedEx = global.DalaStorage.getState().completedAcademyExercises;
    const filteredTopics = academyLevelFilter === 'All'
      ? guide.topics
      : guide.topics.filter((t) => t.level === academyLevelFilter);

    const exOrder = guide.exercises[0];

    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Structured English Rhetoric</span>
          <h1 id="academy-heading">AREL Debate Academy</h1>
          <p class="section-lead">
            Learn how to build persuasive, logically sound English debate arguments using the four-step <strong>AREL</strong> framework.
          </p>
        </div>

        <!-- 4 AREL Pillars -->
        <div class="arel-grid">
          ${guide.letters.map((item) => `
            <article class="arel-card">
              <div class="arel-letter">${escapeHTML(item.letter)}</div>
              <h3>${escapeHTML(item.name)}</h3>
              <p style="font-size:0.84rem;font-weight:700;color:var(--gold-600);margin-bottom:8px;">${escapeHTML(item.role)}</p>
              <p style="font-size:0.92rem;">${escapeHTML(item.simpleExplanation)}</p>
              <div style="font-size:0.82rem;background:var(--ivory-50);padding:10px;border-radius:8px;color:var(--navy-800);">
                <strong>Tip:</strong> ${escapeHTML(item.tip)}
              </div>
            </article>
          `).join('')}
        </div>

        <!-- Complete Sample AREL Answer -->
        <section class="card" style="margin-bottom:36px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
            <div>
              <span class="tag tag-gold">Annotated Model Response &bull; ${escapeHTML(guide.modelEssayStance)}</span>
              <h2 style="margin-top:8px;margin-bottom:0;">"${escapeHTML(guide.modelEssayTopic)}"</h2>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-launch-topic="topic-ai-heritage">Practice This Topic in AI Trainer &rarr;</button>
          </div>
          <div class="arel-sample-block">
            ${guide.modelEssay.map((seg) => `
              <div class="arel-segment">
                <strong>[${escapeHTML(seg.letter)} — ${escapeHTML(seg.label)}]:</strong> ${escapeHTML(seg.text)}
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Strong vs Weak Examples -->
        <section style="margin-bottom:40px;">
          <div class="section-header" style="margin-bottom:20px;">
            <span class="eyebrow">Quality Comparison</span>
            <h2>Weak vs. Strong Arguments</h2>
          </div>
          <div style="display:grid;gap:18px;">
            ${guide.comparisons.map((cmp) => `
              <article class="card">
                <h3 style="margin-bottom:12px;">${escapeHTML(cmp.component)}</h3>
                <div class="compare-box">
                  <div class="compare-weak">
                    <span class="tag tag-danger" style="margin-bottom:8px;">Weak Example</span>
                    <p style="margin-bottom:0;font-size:0.93rem;">"${escapeHTML(cmp.weak)}"</p>
                  </div>
                  <div class="compare-strong">
                    <span class="tag tag-success" style="margin-bottom:8px;">Strong Example</span>
                    <p style="margin-bottom:0;font-size:0.93rem;">"${escapeHTML(cmp.strong)}"</p>
                  </div>
                </div>
                <p style="margin:12px 0 0;font-size:0.88rem;color:var(--ink-500);"><strong>Why it works:</strong> ${escapeHTML(cmp.why)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- Debate Topic Bank by Difficulty -->
        <section style="margin-bottom:40px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:20px;">
            <div>
              <span class="eyebrow">Curated Motions</span>
              <h2 style="margin-bottom:4px;">Debate Topics by Difficulty Level</h2>
              <p class="section-lead" style="font-size:0.95rem;">Select any motion to load it straight into the AI Debate Trainer.</p>
            </div>
            <div class="tab-bar" style="border-bottom:none;padding-bottom:0;margin-bottom:0;">
              ${['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => `
                <button type="button" class="tab-btn ${academyLevelFilter === lvl ? 'active' : ''}" data-filter-level="${lvl}">${lvl}</button>
              `).join('')}
            </div>
          </div>

          <div class="grid-3">
            ${filteredTopics.map((topic) => `
              <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                <div>
                  <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:10px;">
                    <span class="tag tag-gold">${escapeHTML(topic.level)}</span>
                    <span class="tag">${escapeHTML(topic.category)}</span>
                  </div>
                  <h3 style="font-size:1.18rem;">${escapeHTML(topic.title)}</h3>
                  <p style="font-size:0.88rem;margin-bottom:0;"><strong>Hint:</strong> ${escapeHTML(topic.hint)}</p>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-launch-topic="${topic.id}">Train This Topic &rarr;</button>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- Interactive AREL Exercises -->
        <section>
          <div class="section-header" style="margin-bottom:20px;">
            <span class="eyebrow">Interactive Practice</span>
            <h2>Academy Exercises (${completedEx.length}/3 Completed)</h2>
          </div>

          <div style="display:grid;gap:22px;">
            <!-- Exercise 1: Ordering -->
            <article class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <h3>${escapeHTML(exOrder.title)}</h3>
                ${completedEx.includes(exOrder.id) ? '<span class="tag tag-success">Completed ✓</span>' : ''}
              </div>
              <p>${escapeHTML(exOrder.prompt)}</p>
              <div style="display:grid;gap:10px;margin-bottom:14px;">
                ${exOrder.items.map((item) => {
                  const pos = orderSelection.indexOf(item.id);
                  return `
                    <button type="button" class="quiz-option ${pos !== -1 ? 'selected' : ''}" data-order-item="${item.id}">
                      <span>${escapeHTML(item.text)}</span>
                      <span class="tag">${pos !== -1 ? `Step ${pos + 1}` : 'Select'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="btn btn-primary btn-sm" id="check-order-btn">Check Order</button>
                <button type="button" class="btn btn-secondary btn-sm" id="reset-order-btn">Reset Selection</button>
                <span id="order-feedback" style="font-size:0.9rem;font-weight:600;"></span>
              </div>
            </article>

            <!-- Exercises 2 & 3: Multiple Choice -->
            ${guide.exercises.slice(1).map((ex) => {
              const selected = academyChoices[ex.id] || '';
              const answered = Boolean(selected);
              const isRight = selected === ex.correctId;
              return `
                <article class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <h3>${escapeHTML(ex.title)}</h3>
                    ${completedEx.includes(ex.id) ? '<span class="tag tag-success">Completed ✓</span>' : ''}
                  </div>
                  <p>${escapeHTML(ex.prompt)}</p>
                  <div>
                    ${ex.options.map((opt) => {
                      let cls = 'quiz-option';
                      if (answered && opt.id === ex.correctId) cls += ' correct';
                      else if (answered && opt.id === selected && !isRight) cls += ' incorrect';
                      return `
                        <button type="button" class="${cls}" data-ex-choice="${ex.id}:${opt.id}">
                          <span>${escapeHTML(opt.label)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${answered ? `
                    <div class="callout ${isRight ? 'callout-success' : ''}" style="margin-bottom:0;">
                      <div class="callout-title">${isRight ? 'Correct!' : 'Not quite — review the logic:'}</div>
                      <p style="margin-bottom:0;font-size:0.91rem;">${escapeHTML(ex.explanation)}</p>
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    // Topic filter buttons
    container.querySelectorAll('[data-filter-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        academyLevelFilter = btn.getAttribute('data-filter-level');
        renderAcademy(container);
      });
    });

    // Launch topic directly in AI Trainer
    container.querySelectorAll('[data-launch-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topicId = btn.getAttribute('data-launch-topic');
        global.DalaApp.openTrainerWithTopic(topicId);
      });
    });

    // Exercise 1 ordering buttons
    container.querySelectorAll('[data-order-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-order-item');
        if (orderSelection.includes(id)) {
          orderSelection = orderSelection.filter((x) => x !== id);
        } else {
          orderSelection.push(id);
        }
        renderAcademy(container);
      });
    });

    const resetOrderBtn = container.querySelector('#reset-order-btn');
    if (resetOrderBtn) {
      resetOrderBtn.addEventListener('click', () => {
        orderSelection = [];
        renderAcademy(container);
      });
    }

    const checkOrderBtn = container.querySelector('#check-order-btn');
    if (checkOrderBtn) {
      checkOrderBtn.addEventListener('click', () => {
        const fb = container.querySelector('#order-feedback');
        if (orderSelection.length < 4) {
          fb.style.color = 'var(--warning-700)';
          fb.textContent = 'Please click all 4 sentences in order first.';
          return;
        }
        const ok = exOrder.correctOrder.every((val, i) => orderSelection[i] === val);
        if (ok) {
          fb.style.color = 'var(--success-700)';
          fb.textContent = 'Correct! A → R → E → L flows cleanly from claim to link.';
          global.DalaStorage.markAcademyExercise(exOrder.id);
        } else {
          fb.style.color = 'var(--danger-700)';
          fb.textContent = `Current order (${orderSelection.join(' → ')}) is out of sequence. Hint: start with the main claim ("should be mandatory").`;
        }
      });
    }

    // Exercises 2 & 3 choices
    container.querySelectorAll('[data-ex-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [exId, optId] = btn.getAttribute('data-ex-choice').split(':');
        academyChoices[exId] = optId;
        const exObj = guide.exercises.find((e) => e.id === exId);
        if (exObj && optId === exObj.correctId) {
          global.DalaStorage.markAcademyExercise(exId);
        }
        renderAcademy(container);
      });
    });
  }

  /* ========================================================================
     5. ABOUT THE RESEARCH
     ======================================================================== */
  function renderResearch(container) {
    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Academic Research Overview</span>
          <h1 id="research-heading">About the Research Project</h1>
          <p class="section-lead">
            <strong>Topic:</strong> "The Effectiveness of AI Trainer Technologies in Teaching Kazakh Biys' Oratory Art through Modern English Debate (AREL Model)"
          </p>
        </div>

        <div class="grid-2" style="margin-bottom:28px;">
          <article class="card">
            <span class="tag tag-gold">Research Aim</span>
            <h2 style="margin-top:12px;">Core Investigation Goal</h2>
            <p style="margin-bottom:0;">
              To investigate the pedagogical effectiveness of AI-supported debate trainer technologies in teaching Kazakh biys' oratory art and customary justice principles through the modern English debate <strong>AREL</strong> (Assertion, Reasoning, Evidence, Link) model.
            </p>
          </article>

          <article class="card card-navy">
            <span class="tag" style="background:rgba(197,155,71,0.22);color:var(--gold-300);">Research Hypothesis vs. Verified Evidence</span>
            <h2 style="margin-top:12px;">Distinguishing Hypothesis from Proven Results</h2>
            <p>
              <strong>Hypothesis:</strong> The integration of AI-supported debate training with Kazakh traditional oratory education <em>may improve</em> students' argumentation skills, cultural awareness, and English communication abilities.
            </p>
            <p style="margin-bottom:0;font-size:0.9rem;border-top:1px solid rgba(255,255,255,0.16);padding-top:12px;">
              <strong>Current Academic Status:</strong> This platform represents the <em>designed educational intervention and interactive prototype</em>. It demonstrates the instructional model, while empirical pre-test / post-test classroom trials with student cohorts are required to verify statistical effectiveness as proven research results.
            </p>
          </article>
        </div>

        <article class="card" style="margin-bottom:28px;">
          <span class="tag tag-gold">Research Objectives</span>
          <h2 style="margin-top:12px;">Five Core Study Objectives</h2>
          <div class="grid-3" style="margin-top:16px;">
            <div style="background:var(--ivory-50);padding:16px;border-radius:12px;border:1px solid var(--ivory-200);">
              <h4>1. Historical &amp; Cultural Context</h4>
              <p style="font-size:0.9rem;margin-bottom:0;">Explore the civic and judicial significance of Kazakh biys, Adat customary law, and Tauke Khan's Zheti Zhargy.</p>
            </div>
            <div style="background:var(--ivory-50);padding:16px;border-radius:12px;border:1px solid var(--ivory-200);">
              <h4>2. Oratory Techniques</h4>
              <p style="font-size:0.9rem;margin-bottom:0;">Study traditional Kazakh rhetorical qualities: clarity, balance, moral persuasion, and restorative mediation.</p>
            </div>
            <div style="background:var(--ivory-50);padding:16px;border-radius:12px;border:1px solid var(--ivory-200);">
              <h4>3. AREL Debate Framework</h4>
              <p style="font-size:0.9rem;margin-bottom:0;">Introduce the English AREL structure so learners organize arguments coherently with proof and logical links.</p>
            </div>
            <div style="background:var(--ivory-50);padding:16px;border-radius:12px;border:1px solid var(--ivory-200);">
              <h4>4. AI-Supported Environment</h4>
              <p style="font-size:0.9rem;margin-bottom:0;">Develop an accessible digital platform with simulated Biys' Courts, interactive quizzes, and an analytical debate trainer.</p>
            </div>
            <div style="background:var(--ivory-50);padding:16px;border-radius:12px;border:1px solid var(--ivory-200);">
              <h4>5. Skill Evaluation</h4>
              <p style="font-size:0.9rem;margin-bottom:0;">Examine how immediate structural feedback supports students' argumentation, English vocabulary, and critical thinking.</p>
            </div>
          </div>
        </article>

        <article class="card">
          <span class="tag tag-gold">Technical Transparency</span>
          <h2 style="margin-top:12px;">How the Local AI Debate Trainer Works</h2>
          <p>
            In accordance with academic honesty, this web prototype operates <strong>100% locally in the browser</strong> without pretending to connect to a remote large language model API. Its analytical engine evaluates student drafts using transparent rule-based heuristics:
          </p>
          <ul class="info-list">
            <li><strong>Structural Detection:</strong> Identifies opening assertiveness, causal reasoning connectors, historical/factual evidence signals, and concluding link markers.</li>
            <li><strong>Difficulty Calibration:</strong> Scales word-length expectations and academic register checks across Beginner, Intermediate, and Advanced levels.</li>
            <li><strong>ESL Grammar &amp; Register Feedback:</strong> Flags common learner pitfalls (e.g., uncountable nouns, missing capitalization, hesitant fillers, and informal phrasing) alongside academic vocabulary suggestions.</li>
            <li><strong>Comparative Learning:</strong> Pairs automated scores with curated topic-specific model AREL responses so students learn through active revision.</li>
          </ul>
          <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;">
            <a href="#trainer" class="btn btn-primary" data-nav="trainer">Test the AI Trainer</a>
            <a href="#quizzes" class="btn btn-secondary" data-nav="quizzes">Take the Final Challenge</a>
          </div>
        </article>
      </div>
    `;
  }

  global.DalaSections = {
    renderHome,
    renderHistory,
    renderCourt,
    renderAcademy,
    renderResearch
  };
})(window);
