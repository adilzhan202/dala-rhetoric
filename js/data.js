/**
 * data.js — Comprehensive, historically careful educational content for Dala Rhetoric.
 * All UI and instructional content is written in clear academic English.
 */
(function (global) {
  const DATA = {
    historyModules: [
      {
        id: 'who-were-biys',
        tag: 'Institution & Role',
        title: 'Who Were the Biys?',
        summary: 'Community-trusted judges, mediators, diplomats, and moral authorities of the Kazakh Steppe.',
        paragraphs: [
          'In traditional Kazakh society, a biy (би) was neither an appointed state bureaucrat nor a ruler who relied on police force. Instead, a biy earned public authority through recognized wisdom, deep knowledge of customary norms, impartiality, and persuasive eloquence.',
          'Because nomadic and semi-nomadic communities moved across vast pastures, people needed respected leaders who could settle disagreements quickly and fairly wherever communities met. Litigants voluntarily brought their cases to a biy whose reputation for fairness they trusted.',
          'Beyond settling everyday disputes, senior biys advised khans on statecraft, represented their clans or zhuzes in diplomatic negotiations, helped organize collective defense, and safeguarded social harmony.'
        ],
        bullets: [
          'Judges: Evaluated evidence, witness testimony, and traditional precedents in open public hearings.',
          'Mediators: Prioritized restoring peace between families and clans rather than imposing harsh punishment.',
          'Advisers & Diplomats: Guided khans on treaties, inter-clan alliances, and protection of steppe borders.'
        ]
      },
      {
        id: 'adat-and-court',
        tag: 'Customary Law (Adat)',
        title: 'Adat & The Biys\' Court (Билер соты)',
        summary: 'How justice operated openly through oral precedent, restitution, and public accountability.',
        paragraphs: [
          'Traditional Kazakh justice rested on Adat (әдет) — an unwritten body of customary law passed down orally across generations and adapted to pastoral life on the steppe. Unlike modern judicial systems with courthouses, written codes alone, and prisons, the Biys\' Court (Билер соты) functioned as an open, participatory assembly.',
          'Hearings usually took place outdoors in front of community members. Both the claimant and the respondent spoke directly or through eloquent representatives. Because the entire community observed the hearing, transparency acted as a safeguard against corruption or bias.',
          'Rather than isolating offenders in prisons—which were impractical in a mobile society—the Biys\' Court relied on restorative justice: material compensation (such as livestock restitution, known as aiyp for offenses or qun in severe cases), public apology, oaths of truthfulness, and mutual reconciliation.'
        ],
        bullets: [
          'Open Hearings: Decisions were announced publicly so the community understood the reasoning.',
          'Restorative Focus: Compensation and reconciliation repaired social ties between extended families.',
          'Eloquence as Proof: A judge\'s ruling had to persuade both sides through clear logic and moral wisdom.'
        ]
      },
      {
        id: 'oral-tradition',
        tag: 'Rhetoric & Persuasion',
        title: 'Fairness, Eloquence & Oral Tradition',
        summary: 'Why sheshendik soz (oratory art) was essential for justice, memory, and civic leadership.',
        paragraphs: [
          'In a predominantly oral culture, memory, law, and history were preserved through spoken performance. Kazakh oratory art—known as sheshendik soz (шешендік сөз)—was therefore not mere poetic decoration; it was a practical civic skill.',
          'A respected biy needed to summarize complex family disputes concisely, ask probing questions, expose contradictions without humiliating innocent witnesses, and frame a ruling in memorable language that both parties could accept and remember.',
          'Proverbs, metaphors drawn from steppe nature, and rhythmic parallel phrases helped listeners grasp ethical principles quickly. Yet eloquence without fairness was distrusted: persuasion had to align with adildik (justice and impartiality).'
        ],
        bullets: [
          'Clarity & Brevity: Dense legal and ethical ideas expressed in concise, memorable sentences.',
          'Empathy & Balance: Listening carefully to both sides before announcing judgment.',
          'Moral Authority: Persuasion succeeded when decisions felt reasonable, balanced, and honorable.'
        ]
      }
    ],

    zhetiZhargy: {
      title: 'Tauke Khan\'s Legal Code: Zheti Zhargy (Seven Charters)',
      period: 'Late 17th – Early 18th Century',
      overview: 'During the reign of Tauke Khan (r. c. 1680–1715), the Kazakh Khanate faced severe external pressures and internal clan disputes. Working alongside leading biys from the three Zhuzes—traditionally associated with Tole Bi, Kazybek Bi, and Aiteke Bi—Tauke Khan systematized traditional customary norms into Zheti Zhargy ("Seven Charters").',
      historicalNote: 'Historical note: No original written manuscript from Tauke Khan\'s era survives; historians study Zheti Zhargy through later 19th-century ethnographic and Russian administrative records. Therefore, scholars describe its core thematic chapters rather than claiming a single word-for-word original text.',
      pillars: [
        {
          name: 'Land & Pasture Regulation',
          detail: 'Established rules for seasonal migrations, grazing boundaries, and water access to prevent violent clashes between clans.'
        },
        {
          name: 'Family & Inheritance Norms',
          detail: 'Defined responsibilities between spouses, care for orphans and elders, marriage customs, and property inheritance.'
        },
        {
          name: 'Restitution & Criminal Justice',
          detail: 'Set proportional compensation scales (qun and aiyp) for theft, physical injury, and loss of life to replace endless blood feuds.'
        },
        {
          name: 'Collective Defense & Military Duty',
          detail: 'Required able-bodied men and clans to contribute to homeland defense and obey unified strategic decisions during threats.'
        },
        {
          name: 'Judicial Procedure & Oaths',
          detail: 'Formalized how biys heard witnesses, accepted sworn oaths from respected community guarantors, and resolved disputes peacefully.'
        },
        {
          name: 'Social Solidarity & Widows\' Support',
          detail: 'Protected vulnerable community members through shared clan obligations and mutual hospitality norms.'
        }
      ]
    },

    biys: [
      {
        id: 'tole-bi',
        name: 'Tole Bi Alibekuly',
        dates: 'c. 1663 – 1756',
        region: 'Senior Zhuz (Uly Zhuz)',
        initials: 'TB',
        historicalContext: 'Tole Bi lived during a turbulent era when the Kazakh Khanate confronted Dzungar invasions and internal fragmentation. Recognized as a senior judge and statesman of the Senior Zhuz, he participated in uniting Kazakh communities and advising Tauke Khan and later leaders.',
        achievements: [
          'Played a leading role as senior biy of the Senior Zhuz in legal unification efforts associated with Zheti Zhargy.',
          'Advocated unity across Kazakh clans and neighboring peoples during periods of military crisis.',
          'Administered justice across major southern trade and pasture regions, including Tashkent for a period.'
        ],
        rhetoricalStyle: 'Measured, philosophical, and deeply focused on long-term unity. In historical memory and oral tradition, his speeches emphasize patience, foresight, and putting collective survival above personal pride.',
        educationalLesson: 'In modern debate, Tole Bi\'s approach reminds speakers to frame arguments around shared long-term consequences and common civic principles rather than short-sighted personal attacks.',
        cautionNote: 'Many parables and poetic dialogues attributed to Tole Bi come from later oral tradition; historians view them as cultural reflections of his respected status rather than verbatim transcripts.'
      },
      {
        id: 'kazybek-bi',
        name: 'Kazybek Bi Keldibekuly',
        dates: 'c. 1667 – 1764',
        region: 'Middle Zhuz (Orta Zhuz)',
        initials: 'KB',
        historicalContext: 'Serving as the preeminent biy of the Middle Zhuz, Kazybek Bi—often remembered with the honorific "Kaz Dauysty Kazybek" (Kazybek of the Resonant Voice)—was renowned both as an internal arbiter and as a courageous envoy in diplomatic missions.',
        achievements: [
          'Represented Kazakh diplomatic interests in delicate negotiations aimed at securing peace and the return of captives.',
          'Helped maintain legal order and inter-clan cooperation across central and northern steppe regions.',
          'Contributed to the legal and civic traditions consolidated under Tauke Khan.'
        ],
        rhetoricalStyle: 'Direct, fearless, rhythmic, and diplomatically persuasive. His oratory tradition models how to speak firmly to powerful counterparts while preserving dignity and leaving room for peaceful agreement.',
        educationalLesson: 'For English debaters, Kazybek Bi demonstrates the power of confident delivery, clear assertions, and dignified rebuttal—stating disagreement strongly without losing respect.',
        cautionNote: 'Famous poetic speeches linked to his diplomatic missions were preserved orally across generations; they illustrate traditional diplomatic ideals rather than stenographic court records.'
      },
      {
        id: 'aiteke-bi',
        name: 'Aiteke Bi Baibekuly',
        dates: 'c. 1644 – 1700',
        region: 'Junior Zhuz (Kishi Zhuz)',
        initials: 'AB',
        historicalContext: 'Aiteke Bi served as a key legal thinker and leader of the Junior Zhuz during the late 17th century. Raised with broad exposure to Central Asian scholarship and steppe governance, he helped bridge regional interests across western Kazakhstan and central leadership.',
        achievements: [
          'Represented the Junior Zhuz in assemblies that shaped Zheti Zhargy and inter-zhuz coordination.',
          'Promoted clear legal accountability, principled leadership, and protection of weaker community members.',
          'Advocated strategic coordination among the three Zhuzes in facing external threats.'
        ],
        rhetoricalStyle: 'Concise, analytical, and ethically sharp. Oral tradition associates his rhetoric with logical precision, sharp distinctions between right and wrong, and fearless critique of injustice.',
        educationalLesson: 'Debaters can learn from Aiteke Bi how to test weak reasoning: expose hidden contradictions cleanly and link every claim directly to a fair standard of evidence.',
        cautionNote: 'Specific sayings and debates attributed to Aiteke Bi are preserved through cultural memory and later compilations rather than contemporary written records.'
      }
    ],

    courtCases: [
      {
        id: 'case-pasture',
        title: 'The Shared Winter Pasture',
        category: 'Land & Grazing Rights',
        difficulty: 'Beginner',
        summary: 'Two neighboring extended families dispute access to a sheltered valley pasture after an unusually harsh autumn.',
        situation: 'For fifteen winters, Family A used the southern hollow near Red Ridge as their winter camp (qystau), leaving stone markers along the stream. This year, early blizzards blocked Family B\'s usual mountain route. Facing starvation for their sheep, Family B moved into the southern half of the valley before Family A arrived. When Family A returned, they demanded Family B leave immediately and pay compensation for grazed grass.',
        sideA: {
          name: 'Family A (Claimant)',
          claim: 'We have maintained this winter camp for fifteen years and marked the boundary fairly. Under customary grazing order, established winter pastures belong to the family that prepares and preserves them. Allowing others to graze here threatens our herd\'s survival until spring.'
        },
        sideB: {
          name: 'Family B (Respondent)',
          claim: 'We did not enter out of greed or disrespect; an early blizzard closed our pass. We used only the outer edge of the valley and did not damage Family A\'s shelters. Letting our flock freeze would ruin thirty people, and steppe hospitality forbids turning away neighbors in crisis.'
        },
        adatPrinciples: [
          'Respect for established winter camp boundaries (qystau) to prevent chaos.',
          'Duty of mutual aid during extreme natural disasters (zhut) while protecting the host\'s survival.',
          'Proportional compensation or shared labor rather than punitive expulsion.'
        ],
        resolutions: [
          {
            id: 'res-a',
            label: 'Order immediate expulsion and heavy livestock penalty on Family B',
            quality: 'Strict but harsh',
            feedback: 'This protects property boundaries strictly, yet a traditional biy would worry that leaving a neighboring family to lose its entire herd in winter could spark lasting hostility and violate steppe mutual-aid norms.'
          },
          {
            id: 'res-b',
            label: 'Allow temporary shared shelter until snow clears, with Family B compensating used hay/grass through spring labor or grain',
            quality: 'Balanced Adat Mediation',
            feedback: 'Strong restorative judgment! It affirms Family A\'s rightful long-term claim to the winter camp while preventing humanitarian ruin for Family B and requiring fair, proportional restitution.'
          },
          {
            id: 'res-c',
            label: 'Split the valley permanently between both families',
            quality: 'Risky precedent',
            feedback: 'Permanent division ignores Family A\'s fifteen-year stewardship and could encourage others to occupy established winter pastures whenever convenient.'
          }
        ],
        modelReasoning: 'A fair ruling recognizes both legal order and human necessity: Family A retains full recognized rights over the winter camp, while Family B receives temporary emergency shelter coupled with clear compensation so neither family suffers ruin.'
      },
      {
        id: 'case-livestock',
        title: 'The Lost Herd & The Storm',
        category: 'Livestock & Responsibility',
        difficulty: 'Intermediate',
        summary: 'A herder hired to watch another family\'s horses loses six colts during a night storm; the owner demands full replacement.',
        situation: 'Merchant Nurlan entrusted forty horses to young herder Timur for summer grazing, agreeing on a payment of two sheep at autumn. During a sudden night thunderstorm, six colts bolted because the temporary corral gate had not been tied with double knots. Wolves attacked three of the strayed colts, and three others vanished into neighboring hills. Nurlan demands Timur replace all six horses immediately.',
        sideA: {
          name: 'Nurlan (Horse Owner)',
          claim: 'Timur accepted responsibility for the herd in exchange for payment. Because he failed to secure the corral properly before dark, his carelessness directly caused the loss. A guardian must repay what is lost under his watch.'
        },
        sideB: {
          name: 'Timur (Herder)',
          claim: 'The storm was unusually violent and frightened even experienced horses. I searched through the night and rescued thirty-four animals, risking my own safety. Requiring me to pay six horses will bankrupt my entire household for a natural disaster I did not intend.'
        },
        adatPrinciples: [
          'Distinction between unavoidable natural force (force majeure) and human negligence (weakly tied gate).',
          'Proportional liability: accountability should match the degree of fault without destroying a working family.',
          'Encouraging joint recovery efforts before finalizing compensation.'
        ],
        resolutions: [
          {
            id: 'res-a',
            label: 'Require full replacement of all six horses regardless of the storm',
            quality: 'Overly punitive',
            feedback: 'While Timur made a mistake with the gate, ignoring the role of an extreme storm places 100% of an unpredictable disaster onto a modest herder.'
          },
          {
            id: 'res-b',
            label: 'Organize a 10-day search across neighboring camps first; for unrecovered colts, Timur compensates half the value due to partial negligence (knot), and forfeits his herding fee',
            quality: 'Balanced Adat Mediation',
            feedback: 'Thoughtful mediation! It separates unavoidable storm risk from Timur\'s preventable mistake with the gate, prioritizes recovering the missing horses first, and sets fair partial restitution.'
          },
          {
            id: 'res-c',
            label: 'Excuse Timur completely because the storm was an act of nature',
            quality: 'Weak accountability',
            feedback: 'Excusing all responsibility ignores the poorly tied gate and removes incentives for caretakers to take basic precautions.'
          }
        ],
        modelReasoning: 'Fair justice separates intent from carelessness: Timur should not be ruined for a violent storm, yet neglecting the gate knot carries partial responsibility. Shared search followed by proportional compensation preserves fairness and trust.'
      },
      {
        id: 'case-irrigation',
        title: 'The Broken Irrigation Channel',
        category: 'Community & Water Sharing',
        difficulty: 'Intermediate',
        summary: 'An upstream farmer diverts extra water before a festival, leaving downstream orchards dry.',
        situation: 'Five families share a seasonal irrigation canal fed by mountain snowmelt. By long agreement, each household opens its side gate on assigned days. Before a family wedding feast, upstream farmer Askar kept his gate open two extra days to green his clover field, causing the lower canal bank to erode and leaving the three downstream orchards without water during peak heat.',
        sideA: {
          name: 'Downstream Families (Claimants)',
          claim: 'Askar broke a clear community rotation for personal convenience and damaged the shared earthen bank. Our fruit trees suffered visible stress. If one household ignores the schedule, the entire irrigation system collapses.'
        },
        sideB: {
          name: 'Askar (Respondent)',
          claim: 'I was preparing fodder for guests arriving from afar—hosting guests honorably matters to the whole village. I did not mean to break the bank, and the snowmelt was already lower than expected this week.'
        },
        adatPrinciples: [
          'Shared resources (water and canals) require strict reciprocity; hospitality cannot come at neighbors\' expense.',
          'Restorative repair: whoever damages shared infrastructure leads the repair work.',
          'Yielding future turns to restore balance.'
        ],
        resolutions: [
          {
            id: 'res-a',
            label: 'Fine Askar a large sum of silver and ban him from water access for the rest of summer',
            quality: 'Destructive to community',
            feedback: 'Cutting a family off from water all summer hurts innocent household members and deepens neighborhood bitterness.'
          },
          {
            id: 'res-b',
            label: 'Askar must repair the eroded canal bank with his own household labor within three days and yield his next two water turns to the downstream orchards',
            quality: 'Balanced Adat Mediation',
            feedback: 'Excellent restorative decision! Repairing the shared infrastructure directly teaches accountability, while yielding upcoming turns immediately helps the dry orchards recover.'
          },
          {
            id: 'res-c',
            label: 'Give a verbal warning only, since wedding hospitality is a cultural duty',
            quality: 'Unfair to downstream families',
            feedback: 'Hospitality is respected on the steppe, yet true honor never uses a neighbor\'s loss to host one\'s own guests.'
          }
        ],
        modelReasoning: 'True hospitality cannot justify taking water promised to neighbors. Requiring direct physical repair of the canal and transferring two upcoming turns restores both the damaged resource and community fairness.'
      },
      {
        id: 'case-promise',
        title: 'The Young Rider\'s Promise',
        category: 'Trust, Fairness & Reconciliation',
        difficulty: 'Advanced',
        summary: 'A dispute over a prize promised after a regional horse race tests verbal agreements and moral honor.',
        situation: 'Before an annual memorial gathering (as), Elder Serik promised in front of three guests that whichever rider brought his fast bay horse across the finish line in the top three would receive a fine saddle. Sixteen-year-old Daniyar rode the horse skillfully and placed second. However, Serik refused to hand over the saddle, claiming Daniyar took a shorter ridge path and that his promise was merely "encouragement before a race," not a binding pledge.',
        sideA: {
          name: 'Daniyar\'s Father (Claimant)',
          claim: 'Three witnesses heard Elder Serik\'s promise. Daniyar risked injury riding an unfamiliar horse and earned second place fairly—the race judges never disqualified him. Breaking a spoken promise in front of witnesses undermines trust in elders.'
        },
        sideB: {
          name: 'Elder Serik (Respondent)',
          claim: 'The saddle is a prized family heirloom worth far more than normal riding pay. I spoke enthusiastically in the excitement of the feast and expected the rider to stay strictly on the lower valley trail.'
        },
        adatPrinciples: [
          'In an oral society, a spoken pledge made before witnesses carries binding moral and legal weight.',
          'Fairness demands verifying race rules through neutral observers rather than inventing objections afterward.',
          'Preserving elder dignity while upholding a young person\'s earned reward.'
        ],
        resolutions: [
          {
            id: 'res-a',
            label: 'Dismiss Daniyar\'s claim because spoken words during a feast are informal',
            quality: 'Weakens oral trust',
            feedback: 'In a culture built on oral agreements, dismissing witnessed promises would erode the very foundation of trust.'
          },
          {
            id: 'res-b',
            label: 'Uphold the witnessed promise: confirm with race judges that the ridge path was permitted; if valid, Serik fulfills the promise—or provides an agreed equivalent saddle plus public praise to protect both honor and fairness',
            quality: 'Balanced Adat Mediation',
            feedback: 'Masterful biy reasoning! It verifies the factual rule first (did Daniyar break race rules?), defends the integrity of spoken pledges, and offers an honorable practical settlement if an heirloom carries sentimental family value.'
          },
          {
            id: 'res-c',
            label: 'Force Serik to apologize publicly and pay double the saddle\'s value',
            quality: 'Excessive',
            feedback: 'Doubling the penalty humiliates an elder unnecessarily when fulfilling the original fair promise suffices.'
          }
        ],
        modelReasoning: 'When spoken promises govern daily life, words made before witnesses must be honored once facts confirm no rule was broken. Allowing an agreed equivalent value preserves both justice for the young rider and dignity for the elder.'
      }
    ],

    arelGuide: {
      letters: [
        {
          letter: 'A',
          name: 'Assertion',
          role: 'Your Clear Main Claim',
          simpleExplanation: 'State your core position in one clear, direct sentence. Tell the listener exactly what you believe or propose.',
          tip: 'Avoid vague openers like "I think maybe..." State your claim confidently and precisely.'
        },
        {
          letter: 'R',
          name: 'Reasoning',
          role: 'Why Your Claim Makes Sense',
          simpleExplanation: 'Explain the cause-and-effect logic behind your assertion. Answer the question: "Why is this true or important?"',
          tip: 'Use causal connectors such as "because", "therefore", "this leads to", or "as a result".'
        },
        {
          letter: 'E',
          name: 'Evidence',
          role: 'Proof, Facts & Historical Examples',
          simpleExplanation: 'Support your reasoning with concrete examples, historical context (such as Zheti Zhargy or Biys\' practices), statistics, or real-world cases.',
          tip: 'Never stop at opinions—show real-world or historical proof that backs up your logic.'
        },
        {
          letter: 'L',
          name: 'Link',
          role: 'Connect Back to the Topic',
          simpleExplanation: 'Tie your evidence and reasoning directly back to your main assertion and the debate motion so your argument feels complete.',
          tip: 'Close with phrases like "Consequently, this demonstrates that..." or "Thus, it is clear why..."'
        }
      ],

      comparisons: [
        {
          component: 'Assertion (A)',
          weak: 'I think Kazakh history and AI are kind of cool together and students might like it.',
          strong: 'Integrating AI debate trainers with Kazakh biys\' oratory traditions significantly strengthens students\' structured reasoning and cultural literacy.',
          why: 'The strong assertion is specific, debatable, and directly answers the debate prompt without filler words.'
        },
        {
          component: 'Reasoning (R)',
          weak: 'Because speaking is hard and computers are fast.',
          strong: 'This occurs because interactive trainers give immediate structural feedback on logic and evidence, while traditional biys\' cases provide authentic moral dilemmas that require genuine critical thinking rather than rote memorization.',
          why: 'The strong version explains the causal mechanism ("why" and "how") connecting the method to student learning.'
        },
        {
          component: 'Evidence (E)',
          weak: 'Everyone knows Tole Bi and Kazybek Bi were smart judges.',
          strong: 'For example, in traditional Biys\' Courts guided by customary norms such as Zheti Zhargy, disputes over grazing land or livestock required hearing both parties openly and justifying fair restitution—the exact balance of claim, logic, and proof taught by English debate.',
          why: 'The strong evidence cites concrete historical institutions and shows how they work in practice.'
        },
        {
          component: 'Link (L)',
          weak: 'So yeah, that is why my opinion is right.',
          strong: 'Therefore, combining modern AI-assisted feedback with Kazakh rhetorical heritage transforms passive history study into active, persuasive English communication.',
          why: 'The strong link synthesizes the whole paragraph and explicitly connects the proof back to the debate motion.'
        }
      ],

      modelEssayTopic: 'Should artificial intelligence be used to teach traditional cultural heritage?',
      modelEssayStance: 'Proposition (Yes)',
      modelEssay: [
        {
          letter: 'A',
          label: 'Assertion',
          text: 'Artificial intelligence tools should be used to teach traditional cultural heritage because they turn passive memorization into active critical inquiry.'
        },
        {
          letter: 'R',
          label: 'Reasoning',
          text: 'When students only read textbook dates, they rarely practice applying historical wisdom to real decisions. By contrast, an interactive AI-style trainer prompts learners to articulate claims clearly, weigh competing perspectives, and receive immediate feedback on their logic and English expression.'
        },
        {
          letter: 'E',
          label: 'Evidence',
          text: 'For instance, when studying the Kazakh Biys\' Court and customary norms consolidated under Tauke Khan\'s Zheti Zhargy, students can analyze simulated land or livestock disputes and defend a fair resolution using the AREL debate structure, mirroring how traditional biys justified decisions publicly through reason and persuasion.'
        },
        {
          letter: 'L',
          label: 'Link',
          text: 'Consequently, thoughtfully designed AI training technology does not replace cultural tradition; instead, it makes traditional oratory accessible, measurable, and deeply engaging for modern learners.'
        }
      ],

      topics: [
        {
          id: 'topic-ai-heritage',
          title: 'Should artificial intelligence be used to teach traditional cultural heritage?',
          level: 'Beginner',
          category: 'Technology & Culture',
          hint: 'Consider active engagement and accessibility versus the risk of oversimplifying human traditions.'
        },
        {
          id: 'topic-restorative-justice',
          title: 'Is restorative mediation more effective than strict punishment in school and community disputes?',
          level: 'Beginner',
          category: 'Justice & Biys\' Tradition',
          hint: 'Compare traditional Kazakh restitution (aiyp) and reconciliation with zero-tolerance penalties.'
        },
        {
          id: 'topic-english-rhetoric',
          title: 'Can learning classical Kazakh oratory improve students\' modern English debate performance?',
          level: 'Intermediate',
          category: 'Language & Rhetoric',
          hint: 'Focus on transferable skills: clarity, metaphor, audience awareness, and balanced rebuttal.'
        },
        {
          id: 'topic-oral-vs-written',
          title: 'Should oral communication assessments carry equal weight to written exams in secondary education?',
          level: 'Intermediate',
          category: 'Education',
          hint: 'Connect the historical role of oral memory and public speaking to 21st-century communication.'
        },
        {
          id: 'topic-ai-feedback-ethics',
          title: 'Should AI debate trainers evaluate only argument structure, or also judge moral values?',
          level: 'Advanced',
          category: 'AI Ethics & Debate',
          hint: 'Discuss algorithmic transparency, cultural bias, and why human teachers remain essential for ethical nuance.'
        },
        {
          id: 'topic-adat-modern-law',
          title: 'Can principles from customary law such as Adat meaningfully inform modern alternative dispute resolution?',
          level: 'Advanced',
          category: 'Law & History',
          hint: 'Examine community mediation, transparency, and restorative settlements alongside codified modern courts.'
        }
      ],

      exercises: [
        {
          id: 'ex-identify-parts',
          type: 'order',
          title: 'Exercise 1: Put the Scrambled AREL Argument in Order',
          prompt: 'Click the sentences in the correct A → R → E → L order for the motion: "Public speaking should be mandatory in high schools."',
          items: [
            { id: 'E', text: 'For example, students who practice structured formats like AREL or study Kazakh oratory traditions learn to organize claims under time pressure.' },
            { id: 'L', text: 'Therefore, making public speaking mandatory equips every graduate with practical confidence for university and civic life.' },
            { id: 'A', text: 'Public speaking courses should be mandatory in all high schools.' },
            { id: 'R', text: 'This is essential because clear oral communication builds critical thinking and helps young citizens defend ideas respectfully in any career.' }
          ],
          correctOrder: ['A', 'R', 'E', 'L']
        },
        {
          id: 'ex-spot-missing',
          type: 'choice',
          title: 'Exercise 2: Spot the Missing AREL Element',
          prompt: 'Read this student paragraph carefully: "Restorative justice works better than harsh punishment in schools. When students understand how their actions harmed a classmate and help repair the damage, conflicts rarely repeat. Therefore, schools should train peer mediators." Which AREL component is missing?',
          options: [
            { id: 'A', label: 'Assertion — there is no main claim.' },
            { id: 'R', label: 'Reasoning — there is no explanation of why it works.' },
            { id: 'E', label: 'Evidence — there is no concrete example, historical parallel, or factual proof.' },
            { id: 'L', label: 'Link — there is no concluding connection.' }
          ],
          correctId: 'E',
          explanation: 'The paragraph has a clear Assertion ("Restorative justice works better..."), Reasoning ("When students understand..."), and Link ("Therefore, schools should..."), but lacks concrete Evidence (such as a specific school mediation program result or historical parallel like the Biys\' Court).'
        },
        {
          id: 'ex-upgrade-claim',
          type: 'choice',
          title: 'Exercise 3: Strengthen the Weak Assertion',
          prompt: 'Which revision turns the weak statement "Zheti Zhargy was old laws and pretty important" into a strong debate Assertion?',
          options: [
            { id: 'opt1', label: 'Tauke Khan lived a long time ago and had three biys helping him.' },
            { id: 'opt2', label: 'Zheti Zhargy remains historically significant because it unified diverse Kazakh customary norms into a shared framework for peace and collective defense.' },
            { id: 'opt3', label: 'Maybe Zheti Zhargy was better than other laws, I am not sure.' },
            { id: 'opt4', label: 'In Kazakhstan people remember Zheti Zhargy in history books.' }
          ],
          correctId: 'opt2',
          explanation: 'Option 2 states a clear, specific, and defensible claim ("historically significant because it unified...") that sets up Reasoning and Evidence immediately.'
        }
      ]
    },

    quizzes: {
      historical: [
        {
          question: 'How did a traditional Kazakh biy primarily gain judicial authority?',
          options: [
            'By winning a royal military tournament',
            'Through community trust in their wisdom, impartiality, and eloquence',
            'By passing a written imperial university exam',
            'Through appointment by foreign governors'
          ],
          correct: 1,
          explanation: 'Biys were respected community judges whose authority came from public trust in their fairness, knowledge of Adat, and persuasive clarity.'
        },
        {
          question: 'What was "Adat" in traditional Kazakh society?',
          options: [
            'A collection of nomadic astronomical maps',
            'Traditional customary law preserved orally across generations',
            'A tax paid exclusively to city merchants',
            'A military rank during the 19th century'
          ],
          correct: 1,
          explanation: 'Adat refers to traditional customary law that governed property, family duties, hospitality, and dispute resolution on the steppe.'
        },
        {
          question: 'Why did the Biys\' Court (Билер соты) rarely use long-term imprisonment?',
          options: [
            'Because crimes never occurred on the steppe',
            'Because nomadic mobility made prisons impractical, and justice focused on restitution and reconciliation',
            'Because biys were forbidden from issuing any penalties',
            'Because only elders were allowed to attend hearings'
          ],
          correct: 1,
          explanation: 'Traditional justice prioritized restorative solutions—such as livestock compensation (aiyp/qun) and social reconciliation—rather than confinement.'
        },
        {
          question: 'Which Kazakh ruler is historically associated with consolidating Zheti Zhargy ("Seven Charters")?',
          options: [
            'Abylai Khan',
            'Tauke Khan',
            'Kenesary Khan',
            'Kasym Khan'
          ],
          correct: 1,
          explanation: 'Tauke Khan (late 17th – early 18th century) worked with leading biys to systematize customary norms known as Zheti Zhargy.'
        },
        {
          question: 'Which biy is traditionally associated with the Senior Zhuz (Uly Zhuz)?',
          options: [
            'Aiteke Bi',
            'Kazybek Bi',
            'Tole Bi',
            'Bogenbay Batyr'
          ],
          correct: 2,
          explanation: 'Tole Bi Alibekuly served as a leading biy and statesman of the Senior Zhuz.'
        },
        {
          question: 'Kazybek Bi is widely remembered with the honorific "Kaz Dauysty Kazybek," referring to:',
          options: [
            'His skill as a horse trainer',
            'His resonant, persuasive diplomatic voice',
            'His written calligraphy manuals',
            'His architecture of stone fortresses'
          ],
          correct: 1,
          explanation: 'The title highlights his memorable, clear, and fearless rhetorical delivery during internal and diplomatic negotiations.'
        },
        {
          question: 'Which statement reflects careful historical scholarship regarding famous speeches attributed to the three great biys?',
          options: [
            'Verbatim audio recordings exist from the 17th century',
            'Exact wordings were preserved through oral tradition and later recordings, so historians distinguish verified historical roles from folkloric phrasing',
            'No biys ever spoke at public assemblies',
            'Zheti Zhargy survives today as an intact marble tablet'
          ],
          correct: 1,
          explanation: 'Responsible historical study distinguishes well-attested civic roles from later oral narratives rather than treating every legendary quote as a verbatim transcript.'
        },
        {
          question: 'Which Zhuz was Aiteke Bi Baibekuly associated with?',
          options: [
            'Senior Zhuz',
            'Middle Zhuz',
            'Junior Zhuz (Kishi Zhuz)',
            'None of the three Zhuzes'
          ],
          correct: 2,
          explanation: 'Aiteke Bi was a prominent legal thinker and statesman of the Junior Zhuz.'
        }
      ],

      arel: [
        {
          question: 'What does the acronym AREL stand for in modern English debate?',
          options: [
            'Analysis, Rebuttal, Emotion, Logic',
            'Assertion, Reasoning, Evidence, Link',
            'Argument, Response, Example, Language',
            'Authority, Rhetoric, Ethics, Law'
          ],
          correct: 1,
          explanation: 'AREL stands for Assertion (claim), Reasoning (why it is true), Evidence (proof/example), and Link (connection back to the motion).'
        },
        {
          question: 'Identify the role of this sentence: "This happens because peer mediation encourages students to listen empathetically instead of reacting defensively."',
          options: [
            'Assertion',
            'Reasoning',
            'Evidence',
            'Link'
          ],
          correct: 1,
          explanation: 'Words like "This happens because..." explain the logical cause-and-effect mechanism, which is Reasoning.'
        },
        {
          question: 'Which sentence functions best as Evidence (E)?',
          options: [
            'AI is very helpful for students.',
            'Therefore, schools should adopt debate clubs.',
            'In Tauke Khan\'s era, public Biys\' Courts required speakers to justify claims openly before community witnesses rather than relying on secret rulings.',
            'Everyone agrees that communication matters.'
          ],
          correct: 2,
          explanation: 'Evidence supplies specific historical, factual, or real-world examples rather than general opinions.'
        },
        {
          question: 'Why is the Link (L) important at the end of a debate point?',
          options: [
            'It introduces a brand new unrelated topic',
            'It connects your reasoning and proof explicitly back to the main debate motion',
            'It replaces the need for Evidence',
            'It asks the judge a personal question'
          ],
          correct: 1,
          explanation: 'The Link closes the loop, ensuring the adjudicator sees exactly how your proof proves your main claim.'
        },
        {
          question: 'Which connector phrase most clearly signals a Link (L)?',
          options: [
            '"For example, in 1700..."',
            '"Consequently, this proves that..."',
            '"I guess maybe..."',
            '"On a completely different note..."'
          ],
          correct: 1,
          explanation: '"Consequently, this proves that..." signals synthesis and connects the argument back to the claim.'
        },
        {
          question: 'What is the most common mistake beginners make when writing AREL paragraphs?',
          options: [
            'Writing an Assertion followed by an example, while skipping Reasoning ("why")',
            'Using clear topic sentences',
            'Explaining historical context accurately',
            'Checking their grammar before speaking'
          ],
          correct: 0,
          explanation: 'Jumping straight from Assertion to Evidence leaves out Reasoning—the logical bridge explaining why the evidence matters.'
        }
      ],

      vocabulary: [
        {
          question: 'What does "arbitration / mediation" mean in the context of the Biys\' Court?',
          options: [
            'Imposing silence on both parties without a hearing',
            'Resolving a dispute through a trusted neutral third party who guides a fair settlement',
            'Recording property taxes for merchants',
            'Exiling every accused person automatically'
          ],
          correct: 1,
          explanation: 'Biys acted as respected neutral mediators/arbitrators who helped disputing parties reach durable peace.'
        },
        {
          question: 'What does "restitution" mean?',
          options: [
            'Restoring or compensating for something lost or damaged',
            'Writing a fictional story about history',
            'Refusing to attend a public assembly',
            'Repeating the same sentence twice'
          ],
          correct: 0,
          explanation: 'Restitution means compensating a harmed party to restore fairness (such as livestock compensation in Adat).'
        },
        {
          question: 'Choose the best academic replacement for the informal phrase "really good proof":',
          options: [
            'super cool stuff',
            'compelling evidence',
            'kind of nice info',
            'big words'
          ],
          correct: 1,
          explanation: '"Compelling evidence" is precise, formal, and appropriate for English academic debate.'
        },
        {
          question: 'What does "eloquence" (шешендік) mean?',
          options: [
            'Speaking loudly regardless of logic',
            'Fluent, persuasive, and dignified use of language',
            'Avoiding all questions from opponents',
            'Speaking only in memorized numbers'
          ],
          correct: 1,
          explanation: 'Eloquence combines clarity, persuasive power, and graceful expression.'
        },
        {
          question: 'In debate, what is a "precedent"?',
          options: [
            'An earlier case or decision used as a guide for judging similar cases later',
            'A timer used during a speech',
            'A grammatical spelling mistake',
            'A personal insult directed at an opponent'
          ],
          correct: 0,
          explanation: 'Both traditional Adat and modern legal/debate arguments rely on established precedents to support fairness.'
        },
        {
          question: 'Which word means "reaching broad agreement among a community or group"?',
          options: [
            'Friction',
            'Consensus',
            'Digression',
            'Negligence'
          ],
          correct: 1,
          explanation: 'Consensus refers to shared agreement—a primary goal of traditional Kazakh dispute resolution.'
        }
      ],

      builders: [
        {
          id: 'b1',
          prompt: 'Motion: "Schools should include traditional Kazakh oratory in English communication classes."',
          givenAssertion: 'Schools should integrate traditional Kazakh oratory principles into English communication classes.',
          givenReasoning: 'This is beneficial because studying how biys structured persuasive speeches helps students organize ideas logically and speak with greater confidence.',
          missingPart: 'Evidence (E)',
          options: [
            'For instance, analyzing how historical biys resolved pasture or livestock disputes through balanced reasoning shows students concrete ways to weigh two competing viewpoints before stating a conclusion.',
            'I think English class is very long on Mondays.',
            'Therefore, students will definitely get 100% on every math exam.'
          ],
          correctIndex: 0,
          feedback: 'Correct! Option 1 gives a concrete, relevant example connecting Biys\' dispute resolution to student learning.'
        },
        {
          id: 'b2',
          prompt: 'Motion: "AI debate trainers should assist—not replace—human teachers."',
          givenAssertion: 'AI debate trainers should serve as practice partners for students rather than replacements for human teachers.',
          givenEvidence: 'For example, a local rule-based trainer can instantly highlight whether a student forgot Reasoning or Evidence at 9 p.m., while a classroom teacher guides sensitive cultural context and ethical reflection the next day.',
          missingPart: 'Reasoning (R)',
          options: [
            'Computers are made of silicon and plastic.',
            'This partnership works best because software excels at immediate, repeatable structural drills, whereas human educators provide empathy, moral nuance, and authentic social mentorship.',
            'Therefore, nobody should ever use books again.'
          ],
          correctIndex: 1,
          feedback: 'Well done! That explains the logical division of strengths between automated feedback and human teaching.'
        },
        {
          id: 'b3',
          prompt: 'Motion: "Restorative apologies and repair build stronger schools than suspension alone."',
          givenAssertion: 'Restorative repair resolves school conflicts more effectively than suspension alone.',
          givenReasoning: 'Suspension removes a student briefly without repairing trust, whereas restorative dialogue requires accountability and empathy.',
          givenEvidence: 'Historically, the Kazakh Biys\' Court favored restitution and mutual reconciliation over isolation so families could continue living peacefully as neighbors.',
          missingPart: 'Link (L)',
          options: [
            'Consequently, adopting restorative practices inspired by this mediation tradition helps schools reduce repeat conflicts and rebuild community trust.',
            'However, horses were important on the steppe.',
            'First, students should bring pencils to class.'
          ],
          correctIndex: 0,
          feedback: 'Spot on! The Link clearly ties the historical evidence and reasoning back to school conflict resolution.'
        }
      ],

      finalChallenge: [
        {
          round: 1,
          title: 'Round 1 — Historical Foundation',
          question: 'A student claims in a debate: "The Kazakh Biys\' Court worked just like a modern prison system." How should you rebut this accurately?',
          options: [
            'Agree with them, because biys built large stone prisons in every village.',
            'Correct the claim using Adat: traditional Biys\' Courts operated openly in assemblies and emphasized restorative compensation (aiyp/qun) and reconciliation rather than imprisonment.',
            'Say that biys never settled disputes at all.'
          ],
          correct: 1,
          explanation: 'Accurate historical evidence is essential in debate: Adat relied on restitution, oaths, and reconciliation rather than prisons.'
        },
        {
          round: 2,
          title: 'Round 2 — Diagnosing AREL Logic',
          question: 'Read this rebuttal: "AI trainers are useful because many students use phones. Thus, AI should be in schools." What is the main flaw?',
          options: [
            'The Reasoning and Evidence fail to prove why phone ownership leads to better argumentation—it needs causal logic and educational proof.',
            'It uses too many historical examples.',
            'It has a very strong Link supported by Zheti Zhargy.'
          ],
          correct: 0,
          explanation: 'Simply noting that students own phones does not prove pedagogical effectiveness. Strong AREL reasoning must show how the trainer improves argumentation.'
        },
        {
          round: 3,
          title: 'Round 3 — Synthesis Judgment',
          question: 'Which closing statement best unites Kazakh biys\' rhetorical wisdom with modern English debate?',
          options: [
            '"Winning an argument means talking faster than your opponent."',
            '"True persuasion—whether in a traditional steppe assembly or a modern English debate hall—unites clear structure, honest evidence, and respect for fairness."',
            '"Only memorizing dates matters for cultural education."'
          ],
          correct: 1,
          explanation: 'This captures the core thesis of Dala Rhetoric: uniting structured English argumentation (AREL) with the fairness and eloquence of the Biys\' tradition.'
        }
      ]
    }
  };

  global.DalaData = DATA;
})(window);
