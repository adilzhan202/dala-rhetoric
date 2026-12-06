/**
 * trainer-engine.js — Transparent Local Rule-Based & Heuristic Debate Evaluation Engine.
 * Evaluates student English arguments across AREL structure, reasoning depth,
 * evidence quality, clarity, and grammar/academic vocabulary without external APIs.
 */
(function (global) {
  const SAMPLE_DRAFTS = {
    weak: {
      topicId: 'topic-ai-heritage',
      stance: 'for',
      text: 'i think ai is really good for teaching kazakh history. computers have a lot of stuff and students like phones. tole bi was famous long time ago. so yeah ai is super nice for schools'
    },
    strong: {
      topicId: 'topic-ai-heritage',
      stance: 'for',
      text: 'Artificial intelligence trainers should be used to teach Kazakh cultural heritage because they transform passive memorization into active critical reasoning. This works effectively because immediate structural feedback helps learners refine their claims and logic in English while engaging with ethical dilemmas. For example, when students analyze traditional Biys\' Court disputes shaped by customary Adat law and Tauke Khan\'s Zheti Zhargy, a guided trainer prompts them to justify balanced restitution using evidence. Consequently, integrating AI-assisted practice with Kazakh rhetorical heritage strengthens both cultural awareness and modern debate skills.'
    }
  };

  const MODEL_RESPONSES = {
    'topic-ai-heritage': {
      for: 'Assertion: Artificial intelligence training tools should be used to teach traditional cultural heritage because they promote active inquiry rather than passive memorization. Reasoning: Interactive trainers require students to articulate claims clearly, consider competing viewpoints, and revise weak logic immediately. Evidence: For instance, practicing English AREL responses based on traditional Kazakh Biys\' Court cases and Zheti Zhargy norms allows students to apply historical principles of fairness and restitution to concrete scenarios. Link: Therefore, well-designed AI trainers preserve cultural heritage by making traditional oratory skills relevant and measurable for modern students.',
      against: 'Assertion: Artificial intelligence should play only a limited supporting role in teaching traditional cultural heritage rather than leading instruction. Reasoning: Cultural traditions such as Kazakh oratory depend on lived human empathy, communal storytelling, and moral judgment that automated software cannot authentically experience. Evidence: For example, in the historical Biys\' Court, persuasion relied on reading the emotions of families in an open assembly—nuances that keyword-based or statistical algorithms may oversimplify. Link: Consequently, human teachers and elders must remain central to cultural education, with software serving strictly as a secondary practice aid.'
    },
    'topic-restorative-justice': {
      for: 'Assertion: Restorative mediation is more effective than purely punitive discipline in resolving school and community conflicts. Reasoning: Harsh punishment often creates resentment without teaching responsibility, whereas structured mediation requires offenders to confront the harm caused and actively repair trust. Evidence: Historically, the Kazakh Biys\' Court applied Adat principles of proportional restitution (aiyp) and public reconciliation so neighboring families could continue cooperating peacefully after disputes. Link: Thus, restorative frameworks foster lasting accountability and stronger community cohesion than punishment alone.',
      against: 'Assertion: Strict, predictable rules and clear penalties remain necessary alongside—and sometimes above—informal mediation in serious disputes. Reasoning: Without firm deterrents, repeat offenders may exploit mediation to avoid meaningful consequences, leaving vulnerable community members unprotected. Evidence: For example, even Tauke Khan\'s Zheti Zhargy established clear compensation thresholds and binding communal obligations to deter theft and violence when persuasion alone failed. Link: Therefore, fair justice systems require enforceable boundaries rather than relying solely on voluntary reconciliation.'
    },
    'topic-english-rhetoric': {
      for: 'Assertion: Studying classical Kazakh oratory significantly improves students\' modern English debate performance. Reasoning: Effective rhetoric across languages depends on the same cognitive habits: identifying the core issue, balancing fairness with logic, and adapting tone to an audience. Evidence: For instance, examining how Kazybek Bi or Tole Bi framed concise arguments around shared community survival teaches students to avoid scattered points and anchor English AREL speeches in clear principles. Link: Consequently, integrating Kazakh rhetorical heritage gives English learners both cultural confidence and sharper persuasive structure.',
      against: 'Assertion: While culturally valuable, classical Kazakh oratory requires careful adaptation rather than direct transfer into modern English debate formats. Reasoning: Traditional steppe oratory relied heavily on poetic proverbs, oral authority, and consensus-building, whereas competitive English debate demands rapid empirical refutation and rigid time-bound structure. Evidence: For example, a poetic proverb that persuades an assembly in Kazakh may sound vague in an English tournament round unless translated into explicit causal reasoning and verifiable data. Link: Thus, students should treat Kazakh rhetoric as inspiration while mastering modern English analytical conventions separately.'
    }
  };

  const DEFAULT_MODEL_RESPONSE = {
    for: 'Assertion: A clear, balanced policy supporting this motion strengthens critical thinking and civic responsibility. Reasoning: This occurs because structured dialogue encourages students to connect ethical principles with logical cause-and-effect explanations. Evidence: For example, both traditional Kazakh Biys\' Assemblies and modern AREL debates demonstrate that public arguments succeed when speakers support claims with concrete historical or empirical proof. Link: Therefore, adopting this approach builds more thoughtful, articulate, and fair-minded communicators.',
    against: 'Assertion: Caution is necessary before accepting this motion because practical implementation challenges may outweigh idealized benefits. Reasoning: When complex educational or social decisions overlook human context, well-meaning reforms can produce uneven outcomes. Evidence: For instance, historical legal traditions such as Adat succeeded precisely because community elders understood local context rather than applying rigid formulas blindly. Link: Consequently, rejecting the motion in its broad form protects fairness and thoughtful human judgment.'
  };

  const CAUSAL_MARKERS = [
    'because', 'since', 'therefore', 'thus', 'hence', 'consequently',
    'as a result', 'this occurs', 'this happens', 'this means', 'due to',
    'leads to', 'causes', 'enables', 'allows', 'helps', 'prevents',
    'whereas', 'although', 'because of', 'in order to', 'so that'
  ];

  const EVIDENCE_MARKERS = [
    'for example', 'for instance', 'such as', 'specifically', 'in particular',
    'historically', 'history', 'evidence', 'research', 'study', 'studies',
    'data', 'statistic', 'percent', '%', 'zheti zhargy', 'adat', 'biy', 'biys',
    'tole bi', 'kazybek bi', 'aiteke bi', 'tauke', 'court', 'restitution',
    'aiyp', 'qun', 'case', 'scenario', 'pasture', 'livestock', 'survey', 'report'
  ];

  const LINK_MARKERS = [
    'therefore', 'consequently', 'thus', 'overall', 'ultimately', 'in conclusion',
    'to conclude', 'for these reasons', 'this proves', 'this demonstrates',
    'this shows', 'as a result', 'in summary', 'hence', 'clearly'
  ];

  const HEDGE_PHRASES = [
    'i think maybe', 'i guess', 'kind of', 'sort of', 'not sure', 'maybe', 'probably', 'so yeah'
  ];

  const INFORMAL_WORDS = [
    { pattern: /\bwanna\b/gi, word: 'wanna', suggestion: 'want to' },
    { pattern: /\bgonna\b/gi, word: 'gonna', suggestion: 'going to' },
    { pattern: /\bstuff\b/gi, word: 'stuff', suggestion: 'material / examples / issues' },
    { pattern: /\bthings\b/gi, word: 'things', suggestion: 'factors / elements / practices' },
    { pattern: /\breally good\b/gi, word: 'really good', suggestion: 'highly effective / beneficial' },
    { pattern: /\bvery bad\b/gi, word: 'very bad', suggestion: 'harmful / counterproductive' },
    { pattern: /\bsuper\b/gi, word: 'super', suggestion: 'exceptionally / remarkably' },
    { pattern: /\ba lot of\b/gi, word: 'a lot of', suggestion: 'numerous / substantial' },
    { pattern: /\byeah\b/gi, word: 'yeah', suggestion: 'remove conversational filler' }
  ];

  const ACADEMIC_VOCAB = [
    'argument', 'evidence', 'reasoning', 'assertion', 'demonstrate', 'consequently',
    'therefore', 'restorative', 'mediation', 'customary', 'precedent', 'justice',
    'fairness', 'persuasion', 'eloquence', 'heritage', 'accountability', 'consensus',
    'critical', 'coherent', 'integrate', 'effective', 'impartial', 'community',
    'traditional', 'historical', 'analytical', 'principles', 'reconciliation'
  ];

  function splitSentences(text) {
    return text
      .replace(/\s+/g, ' ')
      .trim()
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.trim().length > 0);
  }

  function countMatches(lowerText, keywords) {
    const matched = [];
    keywords.forEach((kw) => {
      if (lowerText.includes(kw)) {
        matched.push(kw);
      }
    });
    return matched;
  }

  function checkGrammarAndVocabulary(rawText, level) {
    const grammarIssues = [];
    const text = rawText.trim();

    if (!text) {
      return { grammarIssues: ['No text provided.'], informalFound: [], academicUsed: [], lexicalRatio: 0 };
    }

    // Capitalization check on first character
    if (/^[a-z]/.test(text)) {
      grammarIssues.push('Start your argument with a capital letter.');
    }

    // Sentence ending punctuation
    if (!/[.!?]$/.test(text)) {
      grammarIssues.push('End your final sentence with proper punctuation (a period or exclamation/question mark).');
    }

    // Lowercase standalone "i"
    if (/(^|\s)i(\s|'|$)/.test(text)) {
      grammarIssues.push('Always capitalize the pronoun "I" in English.');
    }

    // Uncapitalized proper nouns common in this topic
    if (/\b(kazakh|kazakhstan|english|tole bi|kazybek bi|aiteke bi|tauke|zheti zhargy|adat)\b/.test(text)) {
      grammarIssues.push('Capitalize proper nouns such as Kazakh, English, Tole Bi, Kazybek Bi, Aiteke Bi, Tauke Khan, Zheti Zhargy, and Adat.');
    }

    // Common ESL uncountable noun / comparative slips
    if (/\binformations\b/i.test(text)) {
      grammarIssues.push('"Information" is uncountable in English — write "information" instead of "informations".');
    }
    if (/\badvices\b/i.test(text)) {
      grammarIssues.push('"Advice" is uncountable — write "advice" or "pieces of advice" instead of "advices".');
    }
    if (/\bevidences\b/i.test(text)) {
      grammarIssues.push('Use "evidence" (uncountable) or "pieces of evidence" instead of "evidences".');
    }
    if (/\bmore better\b/i.test(text)) {
      grammarIssues.push('Avoid double comparatives ("more better"); use "better" or "far more effective".');
    }
    if (/\ba (argument|evidence|example|idea|orator)\b/i.test(text)) {
      grammarIssues.push('Use "an" before vowel sounds (e.g., "an argument", "an example", "an orator").');
    }
    if (/\bpeoples are\b/i.test(text)) {
      grammarIssues.push('Use "people are" (plural of person) rather than "peoples are".');
    }

    // Repeated adjacent words
    const dupMatch = text.match(/\b(\w+)\s+\1\b/i);
    if (dupMatch) {
      grammarIssues.push(`Repeated word detected ("${dupMatch[1]} ${dupMatch[1]}"). Remove the duplicate.`);
    }

    // Informal vocabulary detection
    const informalFound = [];
    INFORMAL_WORDS.forEach((item) => {
      if (item.pattern.test(text)) {
        informalFound.push(`Replace "${item.word}" with more formal wording like "${item.suggestion}".`);
      }
    });

    const words = text.toLowerCase().match(/[a-z']+/g) || [];
    const uniqueWords = new Set(words);
    const lexicalRatio = words.length > 0 ? Math.round((uniqueWords.size / words.length) * 100) : 0;

    const lower = text.toLowerCase();
    const academicUsed = ACADEMIC_VOCAB.filter((w) => lower.includes(w));

    if (level !== 'Beginner' && words.length >= 25 && academicUsed.length < 3) {
      informalFound.push('Include stronger academic debate vocabulary (e.g., "demonstrate", "restorative", "precedent", "consequently", "accountability").');
    }

    return {
      grammarIssues,
      informalFound,
      academicUsed,
      lexicalRatio,
      wordCount: words.length
    };
  }

  function statusLabel(score) {
    if (score >= 78) return { label: 'Strong', badgeClass: 'tag-success' };
    if (score >= 48) return { label: 'Developing', badgeClass: 'tag-warning' };
    return { label: 'Missing / Weak', badgeClass: 'tag-danger' };
  }

  function evaluateUnifiedOrGuided({ mode, unifiedText, guidedParts, topicId, customTopic, level, stance }) {
    const isGuided = mode === 'guided';
    const rawA = isGuided ? (guidedParts.A || '').trim() : '';
    const rawR = isGuided ? (guidedParts.R || '').trim() : '';
    const rawE = isGuided ? (guidedParts.E || '').trim() : '';
    const rawL = isGuided ? (guidedParts.L || '').trim() : '';

    const fullText = isGuided
      ? [rawA, rawR, rawE, rawL].filter(Boolean).join(' ')
      : (unifiedText || '').trim();

    const sentences = splitSentences(fullText);
    const lowerFull = fullText.toLowerCase();
    const mechanics = checkGrammarAndVocabulary(fullText, level);

    const minWordsByLevel = { Beginner: 38, Intermediate: 60, Advanced: 85 };
    const targetWords = minWordsByLevel[level] || 55;

    // 1. Assertion Evaluation
    const firstSentence = isGuided ? rawA : (sentences[0] || '');
    const lowerA = firstSentence.toLowerCase();
    const hedgesFound = countMatches(lowerA, HEDGE_PHRASES);
    let assertionScore = 0;
    let assertionNote = '';
    let assertionTip = '';

    if (firstSentence.split(/\s+/).filter(Boolean).length >= 6) {
      assertionScore += 55;
      if (/\b(should|must|need to|can|improves|strengthens|effective|essential|important|better|vital|helps|supports|limit|cannot)\b/i.test(firstSentence)) {
        assertionScore += 30;
      } else {
        assertionScore += 15;
      }
      if (hedgesFound.length === 0) {
        assertionScore += 15;
        assertionNote = `Clear opening claim detected: "${firstSentence.slice(0, 95)}${firstSentence.length > 95 ? '...' : ''}"`;
        assertionTip = 'Strong direct stance. Make sure every later sentence directly defends this claim.';
      } else {
        assertionScore -= 18;
        assertionNote = `Opening claim includes hesitant phrasing (${hedgesFound.join(', ')}).`;
        assertionTip = 'Remove phrases like "I think maybe" or "I guess". State your claim directly (e.g., "Schools should...").';
      }
    } else {
      assertionScore = firstSentence ? 30 : 0;
      assertionNote = 'Your Assertion is missing or too brief to establish a clear debate position.';
      assertionTip = 'Begin with one complete, confident sentence stating what you believe and why.';
    }
    assertionScore = Math.max(0, Math.min(100, assertionScore));

    // 2. Reasoning Evaluation
    const reasoningScope = isGuided ? rawR : fullText;
    const causalFound = countMatches(reasoningScope.toLowerCase(), CAUSAL_MARKERS);
    const reasoningWords = reasoningScope.split(/\s+/).filter(Boolean).length;
    let reasoningScore = 0;
    if (reasoningWords >= 10) {
      reasoningScore += 35;
      reasoningScore += Math.min(45, causalFound.length * 22);
      if (reasoningWords >= 20) reasoningScore += 20;
    } else if (reasoningWords > 0) {
      reasoningScore = 25;
    }
    reasoningScore = Math.max(0, Math.min(100, reasoningScore));

    const reasoningNote = causalFound.length > 0
      ? `Logical connectors detected: ${causalFound.slice(0, 4).join(', ')}.`
      : 'Few causal connectors detected ("because", "since", "this occurs when", "leads to").';
    const reasoningTip = reasoningScore >= 75
      ? 'Good cause-and-effect explanation. In Advanced debates, also explain why opposing arguments are weaker.'
      : 'Explain the underlying mechanism behind your claim: add a sentence starting with "This happens because..." or "As a result...".';

    // 3. Evidence Evaluation
    const evidenceScope = isGuided ? rawE : fullText;
    const evidenceFound = countMatches(evidenceScope.toLowerCase(), EVIDENCE_MARKERS);
    const evidenceWords = evidenceScope.split(/\s+/).filter(Boolean).length;
    let evidenceScore = 0;
    if (evidenceWords >= 10) {
      evidenceScore += 25;
      evidenceScore += Math.min(55, evidenceFound.length * 22);
      if (/\d/.test(evidenceScope) || /\b(zheti zhargy|adat|biys|tole|kazybek|aiteke|tauke)\b/i.test(evidenceScope)) {
        evidenceScore += 20;
      }
    } else if (evidenceWords > 0) {
      evidenceScore = 20;
    }
    evidenceScore = Math.max(0, Math.min(100, evidenceScore));

    const evidenceNote = evidenceFound.length > 0
      ? `Concrete proof markers found: ${evidenceFound.slice(0, 4).join(', ')}.`
      : 'No concrete example, historical parallel, or factual evidence signal detected.';
    const evidenceTip = evidenceScore >= 75
      ? 'Strong factual/historical grounding. Make sure the example clearly supports your Reasoning.'
      : 'Add specific proof starting with "For example," or "Historically, in the Kazakh Biys\' Court / Zheti Zhargy..."';

    // 4. Link Evaluation
    const linkScope = isGuided
      ? rawL
      : (sentences.length > 1 ? sentences[sentences.length - 1] : '');
    const linkFound = countMatches(linkScope.toLowerCase(), LINK_MARKERS);
    const linkWords = linkScope.split(/\s+/).filter(Boolean).length;
    let linkScore = 0;
    if (linkWords >= 7 && (isGuided || sentences.length >= 3)) {
      linkScore += 45;
      linkScore += Math.min(45, linkFound.length * 28);
      if (linkWords >= 12) linkScore += 10;
    } else if (linkWords > 0 && sentences.length >= 2) {
      linkScore = 35;
    }
    linkScore = Math.max(0, Math.min(100, linkScore));

    const linkNote = linkFound.length > 0
      ? `Concluding synthesis marker detected (${linkFound.slice(0, 3).join(', ')}).`
      : 'Missing a clear concluding Link sentence tying your evidence back to the debate motion.';
    const linkTip = linkScore >= 75
      ? 'Effective closing connection back to the motion.'
      : 'Finish with a synthesis sentence such as "Therefore, this demonstrates that..." or "Consequently, ...".';

    // Sub-scores for Structure, Clarity, Reasoning, Evidence
    const structureScore = Math.round((assertionScore * 0.28) + (reasoningScore * 0.24) + (evidenceScore * 0.24) + (linkScore * 0.24));

    // Clarity accounts for length appropriateness, grammar cleanliness, and formal register
    let clarityScore = 88;
    if (mechanics.wordCount < targetWords) {
      clarityScore -= Math.min(35, Math.round((targetWords - mechanics.wordCount) * 0.8));
    }
    clarityScore -= mechanics.grammarIssues.length * 8;
    clarityScore -= mechanics.informalFound.length * 7;
    if (mechanics.academicUsed.length >= 4) clarityScore += 8;
    if (sentences.length >= 4) clarityScore += 5;
    clarityScore = Math.max(15, Math.min(100, clarityScore));

    // Difficulty calibration slight adjustment
    const levelPenalty = level === 'Advanced' ? 4 : level === 'Intermediate' ? 2 : 0;
    const finalStructure = Math.max(0, structureScore - levelPenalty);
    const finalReasoning = Math.max(0, reasoningScore - levelPenalty);
    const finalEvidence = Math.max(0, evidenceScore - levelPenalty);
    const finalClarity = Math.max(0, clarityScore - levelPenalty);

    const overallScore = Math.round(
      finalStructure * 0.30 +
      finalClarity * 0.22 +
      finalReasoning * 0.24 +
      finalEvidence * 0.24
    );

    const modelEntry = MODEL_RESPONSES[topicId] || DEFAULT_MODEL_RESPONSE;
    const modelResponse = stance === 'against' ? modelEntry.against : modelEntry.for;

    const improvementChecklist = [];
    if (assertionScore < 75) improvementChecklist.push(assertionTip);
    if (reasoningScore < 75) improvementChecklist.push(reasoningTip);
    if (evidenceScore < 75) improvementChecklist.push(evidenceTip);
    if (linkScore < 75) improvementChecklist.push(linkTip);
    if (mechanics.wordCount < targetWords) {
      improvementChecklist.push(`Expand your response to at least ${targetWords} words for the ${level} level (currently ${mechanics.wordCount} words).`);
    }
    if (improvementChecklist.length === 0) {
      improvementChecklist.push('Excellent structural balance! Try testing the opposing stance or advancing to the next difficulty level.');
    }

    return {
      overallScore,
      metrics: {
        structure: finalStructure,
        clarity: finalClarity,
        reasoning: finalReasoning,
        evidence: finalEvidence
      },
      arelBreakdown: [
        { letter: 'A', name: 'Assertion', score: assertionScore, ...statusLabel(assertionScore), note: assertionNote, tip: assertionTip },
        { letter: 'R', name: 'Reasoning', score: reasoningScore, ...statusLabel(reasoningScore), note: reasoningNote, tip: reasoningTip },
        { letter: 'E', name: 'Evidence', score: evidenceScore, ...statusLabel(evidenceScore), note: evidenceNote, tip: evidenceTip },
        { letter: 'L', name: 'Link', score: linkScore, ...statusLabel(linkScore), note: linkNote, tip: linkTip }
      ],
      mechanics,
      improvementChecklist,
      modelResponse,
      topicLabel: customTopic || (global.DalaData.arelGuide.topics.find((t) => t.id === topicId)?.title || 'Custom Debate Topic')
    };
  }

  global.DalaTrainerEngine = {
    SAMPLE_DRAFTS,
    evaluate: evaluateUnifiedOrGuided
  };
})(window);
