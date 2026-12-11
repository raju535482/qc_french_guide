// Section 35: Temps Avancés & Hypothèses (temps_avances_hypotheses)
window.sectionsData = window.sectionsData || [];
window.sectionsData.push({
  "id": "temps_avances_hypotheses",
  "icon": "history_edu",
  "title": "Temps Avancés & Hypothèses",
  "subtitle": "Plus-que-parfait, Conditionnel Passé & Hypothèses avec « Si »",
  "color": "#8B5CF6",
  "content": [
    {
      "rule": "1. Module Interactif : Plus-que-parfait, Conditionnel Passé & Hypothèses avec « Si »",
      "english": "Interactive B1/B2 module: Visual formula cards, Présent vs. Passé hypothesis transformer, and Conjugation Cloze & Tense Matcher practice.",
      "customHtml": `
<style>
.adv-wrap {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin: 1.15rem 0;
  max-width: 100%;
  box-sizing: border-box;
}

.adv-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  background: var(--surface-2);
  border: 2px solid var(--border);
  border-radius: var(--r-md, 10px);
  padding: 0.75rem 1rem;
  box-shadow: 3px 3px 0 var(--border);
}

.adv-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.adv-tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  border: 2px solid var(--border);
  background: var(--surface-1);
  color: var(--text-primary);
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.adv-tab-btn:hover {
  transform: translateY(-1px);
}

.adv-tab-btn.active {
  background: #8B5CF6;
  color: #fff;
  box-shadow: 2px 2px 0 var(--border);
}

.adv-lang-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  border: 2px solid var(--border);
  background: var(--surface-1);
  color: var(--text-primary);
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
}

.adv-lang-btn.active {
  background: #0EA5E9;
  color: #fff;
}

.adv-card {
  background: var(--surface-2);
  border: 2px solid var(--border);
  border-radius: var(--r-md, 10px);
  padding: 1.25rem;
  box-shadow: 4px 4px 0 var(--border);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.adv-formula-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1rem;
  background: var(--surface-1);
  border: 2px solid var(--border);
  border-radius: 8px;
}

.adv-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.7rem;
  border-radius: 6px;
  font-weight: 800;
  font-size: 0.88rem;
  border: 1.5px solid var(--border);
}

.adv-pill-avoir { background: color-mix(in srgb, #3B82F6 16%, var(--surface-1)); color: #2563EB; }
.adv-pill-etre { background: color-mix(in srgb, #8B5CF6 16%, var(--surface-1)); color: #7C3AED; }
.adv-pill-pp { background: color-mix(in srgb, #10B981 16%, var(--surface-1)); color: #059669; }
.adv-pill-si { background: color-mix(in srgb, #F59E0B 18%, var(--surface-1)); color: #D97706; }

.adv-warning-box {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1rem;
  background: color-mix(in srgb, #EF4444 12%, var(--surface-1));
  border: 2px solid #EF4444;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.adv-examples-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.adv-example-item {
  background: var(--surface-1);
  border: 1.5px solid var(--border);
  border-radius: 8px;
  padding: 0.85rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.adv-ex-tag {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #8B5CF6;
}

.adv-ex-fr {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
}

.adv-ex-en {
  font-size: 0.86rem;
  font-style: italic;
  color: var(--text-secondary);
}

.adv-compare-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

@media (max-width: 680px) {
  .adv-compare-grid {
    grid-template-columns: 1fr;
  }
}

.adv-quiz-box {
  background: var(--surface-2);
  border: 2.5px solid var(--border);
  border-radius: var(--r-md, 10px);
  padding: 1.25rem;
  box-shadow: 5px 5px 0 var(--border);
}

.adv-quiz-opt {
  background: var(--surface-1);
  color: var(--text-primary);
  border: 2px solid var(--border);
  border-radius: 8px;
  padding: 0.55rem 1rem;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--border);
  transition: all 0.12s ease;
}

.adv-quiz-opt:hover:not(:disabled) {
  background: #8B5CF6;
  color: #fff;
}

.adv-quiz-opt.correct {
  background: #10B981 !important;
  color: #fff !important;
  border-color: #065F46 !important;
}

.adv-quiz-opt.wrong {
  background: #EF4444 !important;
  color: #fff !important;
  border-color: #991B1B !important;
}
</style>

<div class="adv-wrap" id="adv-tenses-root"></div>
`
    },
    {
      "rule": "2. Synthèse grammaticale : Plus-que-parfait, Conditionnel Passé & Hypothèses",
      "english": "Quick-reference summary table for auxiliaries, past participles, and Si-clause tense combinations.",
      "table": {
        "headers": [
          "Temps / Structure",
          "Formule",
          "Rôle & Usage",
          "Exemple québécois / courant"
        ],
        "rows": [
          [
            "Le Plus-que-parfait",
            "Avoir / Être (Imparfait) + Participe Passé",
            "Action antérieure à une autre action passée",
            "Quand je suis arrivé, l'autobus était déjà parti."
          ],
          [
            "Le Conditionnel Passé",
            "Avoir / Être (Cond. Présent) + Participe Passé",
            "Regret, reproche, possibilité manquée, fait non confirmé",
            "Tu aurais dû prendre ton manteau d'hiver, il fait -15°C !"
          ],
          [
            "Hypothèse sur le Présent",
            "Si + Imparfait ➔ Conditionnel Présent",
            "Situation imaginaire ou contraire à la réalité actuelle",
            "Si j'avais plus de temps, j'apprendrais une 4e langue."
          ],
          [
            "Hypothèse sur le Passé",
            "Si + Plus-que-parfait ➔ Conditionnel Passé",
            "Regret ou fait irréel dans le passé (impossible à changer)",
            "Si j'avais su que tu venais, j'aurais préparé du thé masala."
          ]
        ]
      },
      "tip": "⚠️ Règle d'or absolue : « Les « si » n'aiment pas les « -rais » ! » Ne mettez JAMAIS le conditionnel directement après « si » (*Si j'aurais su ➔ INTERDIT ; dites : Si j'avais su)."
    },
    {
      "rule": "3. Précisions Alloprof : Le Conditionnel Passé (Valeurs, Pronominaux & Accords)",
      "english": "Quebec curriculum (Alloprof) guide to Past Conditional values, pronominal verbs with être, and past participle agreement.",
      "table": {
        "headers": ["Valeur / Règle (Alloprof)", "Explication", "Exemple"],
        "rows": [
          ["Fait non confirmé (Journalistique)", "Information incertaine ou rapportée sans certitude", "L'entente aurait été signée hier soir à Québec."],
          ["Regret / Reproche / Souhait passé", "Action souhaitée ou conseillée qui ne s'est pas produite", "Tu aurais dû vérifier la météo avant de partir."],
          ["Verbes pronominaux", "Toujours conjugués avec l'auxiliaire ÊTRE au conditionnel présent", "Elle se serait trompée d'adresse."],
          ["Accord du participe passé", "Accord avec le sujet (être) ou le COD antéposé (avoir)", "Les films que nous aurions aimés voir."]
        ]
      },
      "tip": "📚 Référence Alloprof (Québec) : Le conditionnel passé se forme avec l'auxiliaire avoir ou être au conditionnel présent + participe passé."
    }
  ]
});

(function() {
  const ADV_TOPICS = {
    pqp: {
      id: "pqp",
      titleFr: "1. Le Plus-que-parfait",
      subtitleFr: "L'action antérieure dans le passé (had done)",
      subtitleEn: "Expresses an action that happened before another past action.",
      formulaParts: [
        { text: "Avoir (avais, avait, avions...)", cls: "adv-pill-avoir" },
        { text: "ou", cls: "" },
        { text: "Être (étais, était, étions...)", cls: "adv-pill-etre" },
        { text: "+", cls: "" },
        { text: "Participe Passé", cls: "adv-pill-pp" }
      ],
      triggers: ["déjà (already)", "jamais (never)", "avant que (before)", "quand (when)", "parce que (because)"],
      examples: [
        {
          tag: "Antériorité",
          fr: "Quand je suis arrivé à l'arrêt, l'autobus <strong>était déjà parti</strong>.",
          en: "When I arrived at the stop, the bus had already left."
        },
        {
          tag: "Cause passée",
          fr: "Elle a réussi son examen parce qu'elle <strong>avait beaucoup étudié</strong>.",
          en: "She passed her exam because she had studied a lot."
        },
        {
          tag: "Expérience",
          fr: "Nous <strong>n'avions jamais vu</strong> autant de neige avant de venir à Montréal.",
          en: "We had never seen so much snow before coming to Montreal."
        }
      ]
    },
    cond_passe: {
      id: "cond_passe",
      titleFr: "2. Le Conditionnel Passé",
      subtitleFr: "Regret, reproche & possibilité manquée (would have done)",
      subtitleEn: "Expresses regrets, polite reproaches, missed opportunities, or unconfirmed facts.",
      formulaParts: [
        { text: "Avoir (aurais, aurait, aurions...)", cls: "adv-pill-avoir" },
        { text: "ou", cls: "" },
        { text: "Être (serais, serait, serions...)", cls: "adv-pill-etre" },
        { text: "+", cls: "" },
        { text: "Participe Passé", cls: "adv-pill-pp" }
      ],
      triggers: ["aurais dû (should have)", "aurais pu (could have)", "aurais voulu / aimé (would have liked)"],
      examples: [
        {
          tag: "Le Regret",
          fr: "J'<strong>aurais aimé</strong> visiter la Gaspésie cet été, mais je travaillais.",
          en: "I would have liked to visit Gaspésie this summer, but I was working."
        },
        {
          tag: "Le Reproche / Conseil",
          fr: "Tu <strong>aurais dû</strong> prendre ton manteau d'hiver, il fait -15°C !",
          en: "You should have taken your winter coat, it's -15°C!"
        },
        {
          tag: "Possibilité manquée",
          fr: "Nous <strong>aurions pu</strong> prendre le métro pour éviter le trafic.",
          en: "We could have taken the metro to avoid traffic."
        },
        {
          tag: "Info non confirmée",
          fr: "L'accident <strong>serait arrivé</strong> vers 17h sur l'autoroute 40.",
          en: "The accident reportedly happened around 5 PM on Highway 40."
        }
      ]
    },
    hypotheses: {
      id: "hypotheses",
      titleFr: "3. Les Hypothèses avec « Si »",
      subtitleFr: "Présent (Imparfait + Cond. Présent) vs. Passé (Plus-que-parfait + Cond. Passé)",
      subtitleEn: "Combining clauses to express unreal present situations vs. unreal past regrets.",
      formulaParts: [
        { text: "Si + Imparfait ➔ Cond. Présent", cls: "adv-pill-si" },
        { text: "|", cls: "" },
        { text: "Si + Plus-que-parfait ➔ Cond. Passé", cls: "adv-pill-etre" }
      ],
      triggers: ["Si j'avais...", "Si j'avais su...", "S'il n'avait pas neigé..."],
      examples: [
        {
          tag: "Irréel du Présent",
          fr: "Si j'<strong>avais</strong> plus de temps, j'<strong>apprendrais</strong> une quatrième langue.",
          en: "If I had more time, I would learn a fourth language."
        },
        {
          tag: "Irréel du Présent",
          fr: "Si nous <strong>habitions</strong> plus près du centre-ville, nous <strong>irions</strong> au travail à pied.",
          en: "If we lived closer to downtown, we would walk to work."
        },
        {
          tag: "Irréel du Passé (Regret)",
          fr: "Si j'<strong>avais su</strong> que tu venais, j'<strong>aurais préparé</strong> du thé masala.",
          en: "If I had known you were coming, I would have made masala tea."
        },
        {
          tag: "Irréel du Passé",
          fr: "S'il <strong>n'avait pas neigé</strong>, nous <strong>serions sortis</strong> au parc.",
          en: "If it hadn't snowed, we would have gone out to the park."
        }
      ]
    }
  };

  const ADV_QUIZ = [
    {
      type: "Conjugation Cloze",
      prompt: "1. Si j'________ (savoir) que tu venais, je ________ (préparer) du thé.",
      options: [
        "avais su / aurais préparé",
        "aurais su / avais préparé",
        "savais / préparerais",
        "ai su / prépare"
      ],
      answer: "avais su / aurais préparé",
      explanation: "Hypothèse sur le passé : Si + Plus-que-parfait (avais su) ➔ Conditionnel Passé (aurais préparé)."
    },
    {
      type: "Conjugation Cloze",
      prompt: "2. Quand je suis arrivé à l'arrêt, l'autobus ________ déjà ________ (partir).",
      options: [
        "était / parti",
        "avait / parti",
        "serait / parti",
        "est / parti"
      ],
      answer: "était / parti",
      explanation: "Le verbe « partir » utilise l'auxiliaire ÊTRE. Pour une action antérieure au passé composé, on utilise le Plus-que-parfait : était parti."
    },
    {
      type: "Modal / Regret",
      prompt: "3. Tu ________ prendre ton manteau d'hiver, il fait -15°C dehors !",
      options: [
        "aurais dû",
        "avais dû",
        "devrais",
        "as dû"
      ],
      answer: "aurais dû",
      explanation: "Pour exprimer un reproche ou un conseil sur une action passée manquée, on utilise le Conditionnel Passé : « aurais dû » (should have)."
    },
    {
      type: "Tense Matcher",
      prompt: "4. Complétez : « Si nous habitions plus près du centre-ville, nous ________ au travail à pied. »",
      options: [
        "irions",
        "serions allés",
        "allions",
        "irons"
      ],
      answer: "irions",
      explanation: "« Si + Imparfait » (habitions) appelle le Conditionnel Présent (irions) pour exprimer une hypothèse irréelle dans le présent."
    },
    {
      type: "Tense Matcher",
      prompt: "5. Complétez : « S'il n'avait pas neigé, nous ________ au parc. »",
      options: [
        "serions sortis",
        "sortirions",
        "aurions sorti",
        "sommes sortis"
      ],
      answer: "serions sortis",
      explanation: "« Si + Plus-que-parfait » (n'avait pas neigé) appelle le Conditionnel Passé. Avec « sortir » (verbe de mouvement avec ÊTRE) et « nous » : serions sortis."
    }
  ];

  const state = {
    activeTab: "pqp",
    showEn: true,
    compareMode: "present", // 'present' | 'past'
    quizIdx: 0,
    score: 0,
    answered: false
  };

  window.setAdvTab = function(tabId) {
    state.activeTab = tabId;
    window.initAdvancedTensesWidget();
  };

  window.toggleAdvEn = function() {
    state.showEn = !state.showEn;
    window.initAdvancedTensesWidget();
  };

  window.setAdvCompareMode = function(mode) {
    state.compareMode = mode;
    window.initAdvancedTensesWidget();
  };

  window.answerAdvQuiz = function(selected, btn) {
    if (state.answered) return;
    state.answered = true;
    const q = ADV_QUIZ[state.quizIdx];
    const allBtns = document.querySelectorAll(".adv-quiz-opt");
    const fb = document.getElementById("adv-quiz-fb");
    const nextBtn = document.getElementById("adv-quiz-next");

    allBtns.forEach(b => b.disabled = true);
    if (selected === q.answer) {
      state.score++;
      btn.classList.add("correct");
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "rgba(16, 185, 129, 0.15)";
        fb.style.border = "1.5px solid #10B981";
        fb.innerHTML = `<strong>✓ Bravo !</strong> ${q.explanation}`;
      }
    } else {
      btn.classList.add("wrong");
      allBtns.forEach(b => {
        if (b.textContent.trim() === q.answer) b.classList.add("correct");
      });
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "rgba(239, 68, 68, 0.15)";
        fb.style.border = "1.5px solid #EF4444";
        fb.innerHTML = `<strong>✗ Attention :</strong> Bonne réponse : <strong>${q.answer}</strong>. ${q.explanation}`;
      }
    }
    if (nextBtn) nextBtn.style.display = "inline-flex";
  };

  window.nextAdvQuiz = function() {
    if (state.quizIdx < ADV_QUIZ.length - 1) {
      state.quizIdx++;
      state.answered = false;
    } else {
      state.quizIdx = 0;
      state.score = 0;
      state.answered = false;
    }
    window.initAdvancedTensesWidget();
  };

  window.initAdvancedTensesWidget = function() {
    const root = document.getElementById("adv-tenses-root");
    if (!root) return;

    const topic = ADV_TOPICS[state.activeTab];
    const q = ADV_QUIZ[state.quizIdx];

    root.innerHTML = `
      <div class="adv-toolbar">
        <div class="adv-tabs">
          <button class="adv-tab-btn ${state.activeTab === 'pqp' ? 'active' : ''}" onclick="window.setAdvTab('pqp')">1. Plus-que-parfait</button>
          <button class="adv-tab-btn ${state.activeTab === 'cond_passe' ? 'active' : ''}" onclick="window.setAdvTab('cond_passe')">2. Conditionnel Passé</button>
          <button class="adv-tab-btn ${state.activeTab === 'hypotheses' ? 'active' : ''}" onclick="window.setAdvTab('hypotheses')">3. Hypothèses « Si »</button>
        </div>
        <button class="adv-lang-btn ${state.showEn ? 'active' : ''}" onclick="window.toggleAdvEn()">
          <span class="ms ms-sm">translate</span> ${state.showEn ? 'EN: ON' : 'EN: OFF'}
        </button>
      </div>

      <div class="adv-card">
        <div>
          <h4 style="margin:0 0 0.25rem 0;font-size:1.12rem;">${topic.titleFr}</h4>
          <div style="font-size:0.88rem;color:var(--text-secondary);">
            ${state.showEn ? topic.subtitleEn : topic.subtitleFr}
          </div>
        </div>

        <div class="adv-formula-bar">
          ${topic.formulaParts.map(p => p.cls ? `<span class="adv-pill ${p.cls}">${p.text}</span>` : `<strong>${p.text}</strong>`).join("")}
        </div>

        ${state.activeTab === 'hypotheses' ? `
          <div class="adv-warning-box">
            <span class="ms">warning</span>
            <span>⚠️ Règle d'or : Jamais de conditionnel juste après SI ! (Les « si » n'aiment pas les « -rais »)</span>
          </div>
        ` : ''}

        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;">
          <strong style="font-size:0.82rem;color:var(--text-secondary);">Mots-clés :</strong>
          ${topic.triggers.map(t => `<span style="font-size:0.8rem;padding:0.2rem 0.55rem;border-radius:6px;background:var(--surface-1);border:1px solid var(--border);">${t}</span>`).join("")}
        </div>

        <div class="adv-examples-list">
          ${topic.examples.map(ex => `
            <div class="adv-example-item">
              <span class="adv-ex-tag">${ex.tag}</span>
              <div class="adv-ex-fr">${ex.fr}</div>
              ${state.showEn ? `<div class="adv-ex-en">${ex.en}</div>` : ''}
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Comparison Matrix: Présent vs Passé -->
      <div class="adv-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <h4 style="margin:0;font-size:1.05rem;">Comparateur : Présent vs. Passé (Transformation)</h4>
          <div style="display:flex;gap:0.4rem;">
            <button class="adv-tab-btn ${state.compareMode === 'present' ? 'active' : ''}" onclick="window.setAdvCompareMode('present')">Irréel du Présent</button>
            <button class="adv-tab-btn ${state.compareMode === 'past' ? 'active' : ''}" onclick="window.setAdvCompareMode('past')">Irréel du Passé</button>
          </div>
        </div>
        <div class="adv-compare-grid">
          <div class="adv-example-item" style="${state.compareMode === 'present' ? 'border:2px solid #8B5CF6;' : 'opacity:0.65;'}">
            <span class="adv-ex-tag">Si + Imparfait ➔ Cond. Présent</span>
            <div class="adv-ex-fr">Si j'<strong>avais</strong> le temps, j'<strong>irais</strong> à Québec ce week-end.</div>
            ${state.showEn ? `<div class="adv-ex-en">If I had the time, I would go to Quebec City this weekend.</div>` : ''}
          </div>
          <div class="adv-example-item" style="${state.compareMode === 'past' ? 'border:2px solid #8B5CF6;' : 'opacity:0.65;'}">
            <span class="adv-ex-tag">Si + Plus-que-parfait ➔ Cond. Passé</span>
            <div class="adv-ex-fr">Si j'<strong>avais eu</strong> le temps, je <strong>serais allé</strong> à Québec le week-end dernier.</div>
            ${state.showEn ? `<div class="adv-ex-en">If I had had the time, I would have gone to Quebec City last weekend.</div>` : ''}
          </div>
        </div>
      </div>

      <!-- Interactive Practice Quiz -->
      <div class="adv-quiz-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
          <strong style="font-size:1rem;display:flex;align-items:center;gap:0.4rem;">
            <span class="ms" style="color:#8B5CF6;">quiz</span> Pratique Interactive (${q.type})
          </strong>
          <span style="font-size:0.82rem;font-weight:800;">Question ${state.quizIdx + 1} / ${ADV_QUIZ.length} · Score : ${state.score}</span>
        </div>
        <div style="font-size:1.05rem;font-weight:700;margin-bottom:1rem;">${q.prompt}</div>
        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
          ${q.options.map(opt => `<button class="adv-quiz-opt" onclick="window.answerAdvQuiz('${opt.replace(/'/g, "\\'")}', this)">${opt}</button>`).join("")}
        </div>
        <div id="adv-quiz-fb" style="display:none;margin-top:0.85rem;padding:0.75rem 1rem;border-radius:8px;font-size:0.9rem;"></div>
        <button id="adv-quiz-next" style="display:none;margin-top:0.85rem;background:#8B5CF6;color:#fff;border:2px solid var(--border);border-radius:8px;padding:0.55rem 1.1rem;font-weight:700;cursor:pointer;" onclick="window.nextAdvQuiz()">
          ${state.quizIdx < ADV_QUIZ.length - 1 ? 'Question Suivante ➔' : 'Recommencer le Quiz ↻'}
        </button>
      </div>
    `;
  };

  if (document.getElementById("adv-tenses-root")) {
    window.initAdvancedTensesWidget();
  }
})();
