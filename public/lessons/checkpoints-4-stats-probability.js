/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Out of Bounds!",
    "words": [
      [
        "FA2029 Topic 4 scope",
        "Bivariate correlation r and linear regression removed; focus on univariate stats and distributions"
      ],
      [
        "Normal parameter σ²",
        "In N(μ, σ²), the second entry is variance; take √σ² for GDC"
      ],
      [
        "Disjoint vs independent",
        "Non-zero mutually exclusive events have P(A ∩ B) = 0 so never independent"
      ],
      [
        "Shift vs scale coding",
        "Adding +b leaves spread unchanged; scaling by a multiplies variance by a²"
      ],
      [
        "Probability density",
        "A continuous PDF can exceed 1 because probability is area ∫ f(x) dx = 1"
      ]
    ],
    "qs": [
      {
        "q": "If X ~ N(50, 16), what value of standard deviation σ must you enter into TI-Nspire CX normCdf?",
        "o": [
          "16",
          "4",
          "8",
          "256"
        ],
        "a": 1,
        "e": "In N(μ, σ²), the second parameter is variance σ² = 16, so the standard deviation is σ = √16 = 4."
      },
      {
        "q": "Which statement is TRUE under the IB Maths AA Topic 4 (FA2029) syllabus?",
        "o": [
          "Bivariate correlation r and linear regression are core SL skills",
          "A valid continuous PDF f(x) can never exceed 1 anywhere",
          "Adding +5 to every data value leaves standard deviation unchanged",
          "Non-zero mutually exclusive events are always independent"
        ],
        "a": 2,
        "e": "Shifting every score by +5 leaves all gaps between data points unchanged, so standard deviation stays fixed."
      }
    ]
  },
  "descriptive": {
    "title": "4 Descriptive stats & coding [SL]",
    "words": [
      [
        "Stratified vs quota",
        "Both match subgroup proportions, but stratified picks randomly while quota risks selection bias"
      ],
      [
        "Ogive plotting",
        "Plot cumulative frequency at upper class boundaries; grouped mean uses mid-intervals"
      ],
      [
        "1.5 × IQR fences",
        "Outliers sit strictly below Q₁ − 1.5·IQR or strictly above Q₃ + 1.5·IQR"
      ],
      [
        "Population SD σx",
        "IB Maths AA uses population σ² = (∑x²)/n − μ² and σx on TI-Nspire CX"
      ],
      [
        "Linear data coding",
        "For Y = aX + b: mean = aμ + b, SD = |a|σ, variance = a²σ²"
      ]
    ],
    "qs": [
      {
        "q": "A sample has Q₁ = 24 and Q₃ = 36. What is the upper outlier fence Q₃ + 1.5 × IQR?",
        "o": [
          "48",
          "54",
          "60",
          "42"
        ],
        "a": 1,
        "e": "IQR = 36 − 24 = 12, so the upper fence is 36 + 1.5 × 12 = 36 + 18 = 54."
      },
      {
        "q": "Five measurements satisfy ∑x = 30 and ∑x² = 200. What is the exact population variance σ²?",
        "o": [
          "2",
          "6",
          "4",
          "16"
        ],
        "a": 2,
        "e": "Mean μ = 30 / 5 = 6, so σ² = (∑x²)/n − μ² = 200/5 − 6² = 40 − 36 = 4."
      }
    ]
  },
  "probability": {
    "title": "4 Probability & conditioning [SL]",
    "words": [
      [
        "Addition Law",
        "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) subtracts double-counted overlap"
      ],
      [
        "Mutually exclusive",
        "Disjoint events cannot happen together: P(A ∩ B) = 0"
      ],
      [
        "Independent test",
        "Events A and B are independent iff P(A ∩ B) = P(A)P(B)"
      ],
      [
        "Conditional probability",
        "P(A | B) = P(A ∩ B) / P(B); the given event always goes underneath"
      ],
      [
        "Without replacement",
        "Sequential draws reduce second-stage denominators; multiply along branches, add disjoint paths"
      ]
    ],
    "qs": [
      {
        "q": "Given P(A) = 0.6, P(B) = 0.5, and P(A ∪ B) = 0.85, what is P(A | B)?",
        "o": [
          "0.25",
          "0.42",
          "0.5",
          "0.75"
        ],
        "a": 2,
        "e": "By the Addition Law, P(A ∩ B) = 0.6 + 0.5 − 0.85 = 0.25, so P(A | B) = 0.25 / 0.5 = 0.5."
      },
      {
        "q": "A drawer holds 3 white and 5 black socks. Two are pulled without replacement. What is P(both black)?",
        "o": [
          "25/64",
          "5/14",
          "5/16",
          "3/14"
        ],
        "a": 1,
        "e": "Without replacement, P(B₁B₂) = (5/8) × (4/7) = 20/56 = 5/14."
      }
    ]
  },
  "bayes": {
    "title": "4 Bayes' theorem [HL]",
    "words": [
      [
        "[HL] Base-rate fallacy",
        "Ignoring a low prior prevalence makes rare-disease positive tests mostly false alarms"
      ],
      [
        "[HL] Partition",
        "Mutually exclusive and exhaustive events B₁, B₂, B₃ whose probabilities sum to 1"
      ],
      [
        "[HL] Total Probability",
        "P(A) = P(B₁)P(A|B₁) + P(B₂)P(A|B₂) + P(B₃)P(A|B₃) across all branches"
      ],
      [
        "[HL] Bayes' Theorem",
        "Single target path P(Bᵢ)P(A|Bᵢ) divided by sum of all paths ending in A"
      ]
    ],
    "qs": [
      {
        "q": "[HL] A test for a 1% rare condition has 95% sensitivity and 5% false positives. Why is P(D | +) only about 16.1%?",
        "o": [
          "Out of 10,000 people, 95 true positives are outnumbered by 495 false positives",
          "Only 5% of infected people test positive on the rapid test",
          "Sensitivity and false-positive rate must always sum to 1",
          "P(D | +) always equals the prior base rate P(D)"
        ],
        "a": 0,
        "e": "In 10,000 people, 100 infected give 95 positives while 9,900 healthy give 495 false positives: 95/590 = 19/118 ≈ 16.1%."
      },
      {
        "q": "[HL] Factories B₁, B₂, B₃ supply 50%, 30%, 20% of chips with defect rates 2%, 3%, 5%. Find exact P(B₃ | D).",
        "o": [
          "9/29",
          "1/2",
          "10/29",
          "1/5"
        ],
        "a": 2,
        "e": "Defective branches are 0.010, 0.009, 0.010 (sum 0.029), so P(B₃ | D) = 0.010 / 0.029 = 10/29."
      }
    ]
  },
  "binomial": {
    "title": "4 Discrete RVs & Binomial [SL]",
    "words": [
      [
        "Expected value E(X)",
        "Long-run mean ∑ xᵢ P(X = xᵢ); fair game satisfies E(payout) = entry cost"
      ],
      [
        "B-I-N-S conditions",
        "Binary outcome, Independent trials, fixed Number n, Same success probability p"
      ],
      [
        "Binomial mean & Var",
        "For X ~ B(n, p): E(X) = np and Var(X) = np(1 − p)"
      ],
      [
        "Discrete inequalities",
        "Integer outcomes: P(X≥k) = 1 − P(X≤k−1) and P(X>k) = 1 − P(X≤k)"
      ],
      [
        "TI-Nspire binomCdf",
        "Use binomCdf(n, p, lower, upper) with both endpoints inclusive"
      ]
    ],
    "qs": [
      {
        "q": "A discrete random variable X takes values 1, 3, 5 with probabilities 0.2, 0.5, 0.3. What is E(X)?",
        "o": [
          "3.0",
          "3.2",
          "3.5",
          "2.8"
        ],
        "a": 1,
        "e": "E(X) = 1(0.2) + 3(0.5) + 5(0.3) = 0.2 + 1.5 + 1.5 = 3.2."
      },
      {
        "q": "For X ~ B(20, 0.3), what is exact Var(X) and the correct rewrite of P(X > 4)?",
        "o": [
          "Var(X) = 6 and P(X > 4) = 1 − P(X < 4)",
          "Var(X) = 4.2 and P(X > 4) = 1 − P(X ≤ 4)",
          "Var(X) = 4.2 and P(X > 4) = 1 − P(X < 4)",
          "Var(X) = 14 and P(X > 4) = 1 − P(X ≤ 3)"
        ],
        "a": 1,
        "e": "Var(X) = np(1 − p) = 20 × 0.3 × 0.7 = 4.2, and excluding integer 4 gives P(X > 4) = 1 − P(X ≤ 4)."
      }
    ]
  },
  "normal": {
    "title": "4 Normal & inverse normal [SL]",
    "words": [
      [
        "Empirical rule",
        "Approximately 68.3% within ±1σ, 95.4% within ±2σ, and 99.7% within ±3σ"
      ],
      [
        "Standardisation z",
        "Z = (X − μ)/σ ~ N(0, 1) compares scores across different Normal models"
      ],
      [
        "Left-tail invNorm",
        "invNorm(area, μ, σ) expects left-tail area; for right tail q, enter 1 − q"
      ],
      [
        "Unknown μ or σ",
        "Always standardise to Z ~ N(0, 1) and solve (x − μ)/σ = z"
      ],
      [
        "Nested Normal-Binomial",
        "Store unrounded Normal probability p:= on TI-Nspire before entering Y ~ B(n, p)"
      ]
    ],
    "qs": [
      {
        "q": "A Normal variable satisfies X ~ N(60, σ²) and P(X > 72) = 0.02275, where P(Z > 2) = 0.02275. Find σ.",
        "o": [
          "12",
          "36",
          "6",
          "4"
        ],
        "a": 2,
        "e": "Standardising gives (72 − 60) / σ = 2 ⇒ 12 / σ = 2 ⇒ σ = 6."
      },
      {
        "q": "Given right-tail probability P(X > a) = 0.15 with known μ and σ, what area do you enter into invNorm?",
        "o": [
          "0.15",
          "0.85",
          "0.30",
          "0.925"
        ],
        "a": 1,
        "e": "TI-Nspire CX invNorm requires cumulative left-tail area P(X < a) = 1 − 0.15 = 0.85."
      }
    ]
  },
  "continuous": {
    "title": "4 Continuous PDFs & CDFs [HL]",
    "words": [
      [
        "[HL] Valid PDF",
        "Satisfies f(x) ≥ 0 everywhere and total area ∫ f(x) dx = 1"
      ],
      [
        "[HL] Piecewise CDF F(x)",
        "F(x) = ∫(−∞..x) f(t) dt equals 0 below support, antiderivative inside, 1 above"
      ],
      [
        "[HL] Mode & Median",
        "Mode is global max of f(x) (check endpoints!); median solves F(m) = 0.5"
      ],
      [
        "[HL] Continuous E(X)",
        "Horizontal balance point E(X) = ∫ x f(x) dx over the support"
      ],
      [
        "[HL] Computational Var",
        "Var(X) = E(X²) − [E(X)]² ≥ 0, with Var(aX + b) = a² Var(X)"
      ]
    ],
    "qs": [
      {
        "q": "[HL] A continuous RV X has PDF f(x) = 2x on [0, 1] (0 elsewhere). Find its exact E(X) and mode.",
        "o": [
          "E(X) = 1/2 and Mode = 0.5",
          "E(X) = 2/3 and Mode = 1",
          "E(X) = 2/3 and Mode = 0",
          "E(X) = 1/3 and Mode = 1"
        ],
        "a": 1,
        "e": "E(X) = ∫₀¹ 2x² dx = [2x³/3]₀¹ = 2/3, and monotonic f(x) = 2x reaches its global maximum at endpoint x = 1."
      },
      {
        "q": "[HL] For f(x) = (3/8)x² on [0, 2], E(X) = 3/2 and E(X²) = 12/5. What is exact Var(4X − 7)?",
        "o": [
          "3/5",
          "3/20",
          "12/5",
          "−23/5"
        ],
        "a": 2,
        "e": "Var(X) = 12/5 − (3/2)² = 12/5 − 9/4 = 3/20, so Var(4X − 7) = 4² × (3/20) = 16 × 3/20 = 12/5."
      }
    ]
  }
};

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
