/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Inside Out & Upside Down!",
    "words": [
      [
        "Horizontal opposite",
        "Operations inside f(bx + c) reverse direction and order"
      ],
      [
        "Inverse vs reciprocal",
        "f⁻¹(x) reflects f in y = x; reciprocal is 1/f(x)"
      ],
      [
        "Leading-term asymptote",
        "Horizontal asymptote uses ratio of x-coefficients in descending order"
      ],
      [
        "Inequality sign guard",
        "Never multiply an inequality by a denominator of unknown sign"
      ]
    ],
    "qs": [
      {
        "q": "What is the horizontal asymptote of f(x) = (3x + 1) / (5 − x)?",
        "o": [
          "y = 3/5",
          "y = −3",
          "y = 5",
          "y = 1/5"
        ],
        "a": 1,
        "e": "Rewrite the denominator in descending powers as (−x + 5); the leading-coefficient ratio is 3/(−1) = −3, giving y = −3."
      },
      {
        "q": "Why must you NEVER solve (2x − 1)/(x + 3) > 1 by multiplying both sides by (x + 3)?",
        "o": [
          "(x + 3) is negative when x < −3, reversing the inequality sign",
          "You can never multiply inequalities by any positive number",
          "The numerator (2x − 1) disappears",
          "Rational inequalities have no real solutions"
        ],
        "a": 0,
        "e": "Because (x + 3) changes sign at x = −3, multiplying loses the x < −3 solutions; subtract 1 and use a sign chart instead."
      }
    ]
  },
  "functions": {
    "title": "2A Lines, composites & inverses [SL]",
    "words": [
      [
        "Perpendicular gradients",
        "Two non-vertical lines are perpendicular when m₁m₂ = −1"
      ],
      [
        "Natural domain",
        "Valid inputs keeping denominators non-zero, even roots ≥ 0, logs > 0"
      ],
      [
        "Composite function",
        "(f ∘ g)(x) = f(g(x)) applies inner function g first, then f"
      ],
      [
        "One-to-one (injective)",
        "Passes the horizontal line test so inverse function f⁻¹ exists"
      ],
      [
        "SWAP & SOLVE",
        "Reflecting in y = x swaps coordinates (a, b) ↔ (b, a) and domain ↔ range"
      ]
    ],
    "qs": [
      {
        "q": "Let f(x) = (2x + 3)/(x − 1) (x ≠ 1) and g(x) = 3x − 2. Find (f ∘ g)(2).",
        "o": [
          "19/3",
          "7/3",
          "11/3",
          "9"
        ],
        "a": 2,
        "e": "Apply the inner function first: g(2) = 3(2) − 2 = 4, then f(4) = (2(4) + 3)/(4 − 1) = 11/3."
      },
      {
        "q": "What is the inverse f⁻¹(x) and its domain for f(x) = (2x + 3)/(x − 1) (x ≠ 1)?",
        "o": [
          "(x − 1)/(2x + 3), x ≠ −3/2",
          "(x + 3)/(x − 2), x ≠ 2",
          "(x − 3)/(x + 2), x ≠ −2",
          "(2x − 3)/(x + 1), x ≠ −1"
        ],
        "a": 1,
        "e": "Swap x = (2y + 3)/(y − 1) → xy − x = 2y + 3 → y(x − 2) = x + 3 → f⁻¹(x) = (x + 3)/(x − 2), domain x ≠ 2."
      }
    ]
  },
  "transforms": {
    "title": "2B Graph transformations & HO-VD [SL]",
    "words": [
      [
        "HO-VD mnemonic",
        "Horizontal Opposite inside f(bx + c); Vertical Direct outside a f(x) + d"
      ],
      [
        "Horizontal stretch",
        "f(bx) stretches parallel to x-axis by scale factor 1/|b|"
      ],
      [
        "Factored inside form",
        "Rewrite f(bx + c) as f(b(x + c/b)) before naming stretch and translation"
      ],
      [
        "Point tracking",
        "Solve bx' + c = x for new x' and compute y' = ay + d"
      ],
      [
        "IB command phrasing",
        "Use translation by vector (h, k) and stretch parallel to axis"
      ]
    ],
    "qs": [
      {
        "q": "Which horizontal transformation sequence maps y = f(x) to y = f(2x − 6)?",
        "o": [
          "Stretch horizontally by scale factor 2, then translate 6 units right",
          "Translate 3 units left, then stretch horizontally by scale factor 1/2",
          "Stretch horizontally by scale factor 1/2, then translate 6 units right",
          "Stretch horizontally by scale factor 1/2, then translate 3 units right"
        ],
        "a": 3,
        "e": "Factor inside: f(2(x − 3)). Stretch horizontally by scale factor 1/2, then translate 3 units right (or right 6, then stretch 1/2)."
      },
      {
        "q": "The point (4, −2) lies on y = f(x). What is its image on y = 3f(2x − 6) + 1?",
        "o": [
          "(5, −5)",
          "(14, −5)",
          "(5, −7)",
          "(−1, −5)"
        ],
        "a": 0,
        "e": "Solve 2x' − 6 = 4 → x' = 5, and compute y' = 3(−2) + 1 = −5, giving image (5, −5)."
      }
    ]
  },
  "quadratics": {
    "title": "2C Quadratics, rationals & logs [SL]",
    "words": [
      [
        "Discriminant (Δ)",
        "Δ = b² − 4ac classifies two (>0), one (=0), or zero (<0) real roots"
      ],
      [
        "Strictly positive quadratic",
        "ax² + bx + c > 0 everywhere requires BOTH a > 0 and Δ < 0"
      ],
      [
        "Linear rational asymptotes",
        "(ax + b)/(cx + d) has vertical x = −d/c and horizontal y = a/c"
      ],
      [
        "Exponential-log inverses",
        "y = eˣ has horizontal asymptote y = 0; y = ln x has vertical x = 0"
      ],
      [
        "Disguised quadratic",
        "Substitute u = eˣ > 0 and reject any negative or zero roots"
      ]
    ],
    "qs": [
      {
        "q": "Find the set of values of k for which x² + (k − 1)x + (k + 2) = 0 has no real roots.",
        "o": [
          "k < −1 or k > 7",
          "−1 < k < 7",
          "−7 < k < 1",
          "k = 7 only"
        ],
        "a": 1,
        "e": "Set Δ = (k − 1)² − 4(k + 2) = k² − 6k − 7 = (k − 7)(k + 1) < 0, which holds strictly between −1 and 7."
      },
      {
        "q": "Solve 5e^(2x) − 13e^x − 6 = 0 analytically for real x.",
        "o": [
          "x = ln 3 and x = ln(−2/5)",
          "x = 3 only",
          "x = ln 3 only",
          "x = ln(2/5) only"
        ],
        "a": 2,
        "e": "With u = e^x > 0, (5u + 2)(u − 3) = 0 gives u = −2/5 (rejected since e^x > 0) or u = 3 → x = ln 3."
      }
    ]
  },
  "polynomials": {
    "title": "2D Polynomials, Vieta & oblique [HL]",
    "words": [
      [
        "[HL] Remainder Theorem",
        "Dividing P(x) by (ax − b) leaves remainder P(b/a)"
      ],
      [
        "[HL] Conjugate Root Theorem",
        "Real-coefficient polynomials pair complex roots p + qi and p − qi"
      ],
      [
        "[HL] Vieta's formulas",
        "Root sum = −a_(n−1)/aₙ; root product = (−1)ⁿ a₀/aₙ"
      ],
      [
        "[HL] Oblique asymptote",
        "Slanted line y = mx + k from quotient when deg(num) = deg(den) + 1"
      ],
      [
        "[HL] Discriminant range",
        "Rearrange y = f(x) as a quadratic in x and enforce Δ_x(y) ≥ 0"
      ]
    ],
    "qs": [
      {
        "q": "[HL] The cubic P(x) = 2x³ + 3x² − 5x − 18 = 0 has roots α, β, γ. What are α + β + γ and αβγ?",
        "o": [
          "Sum = −3/2 and product = 9",
          "Sum = 3/2 and product = −9",
          "Sum = −3/2 and product = −9",
          "Sum = −5/2 and product = 9"
        ],
        "a": 0,
        "e": "By Vieta for a cubic (n = 3): sum = −a₂/a₃ = −3/2 and product = (−1)³ a₀/a₃ = −(−18)/2 = 9."
      },
      {
        "q": "[HL] Find the oblique asymptote and range of f(x) = (x² − 3x + 6)/(x − 1) (x ≠ 1).",
        "o": [
          "y = x − 3; range −5 ≤ y ≤ 3",
          "y = x + 2; range y ∈ ℝ",
          "y = x − 2; range y ≤ −3 or y ≥ 5",
          "y = x − 2; range y ≤ −5 or y ≥ 3"
        ],
        "a": 3,
        "e": "Division gives x − 2 + 4/(x − 1), so OA is y = x − 2; Δ_x(y) = y² + 2y − 15 = (y + 5)(y − 3) ≥ 0 gives y ≤ −5 or y ≥ 3."
      }
    ]
  },
  "parity": {
    "title": "2E Parity & restricted inverses [HL]",
    "words": [
      [
        "[HL] Even function",
        "Satisfies f(−x) = f(x) for all x, symmetric across the y-axis"
      ],
      [
        "[HL] Odd function",
        "Satisfies f(−x) = −f(x) with 180° origin symmetry and f(0) = 0"
      ],
      [
        "[HL] Self-inverse function",
        "Satisfies f(f(x)) = x; linear rational is self-inverse iff a + d = 0"
      ],
      [
        "[HL] Monotonic restriction",
        "Restrict many-to-one curves at a turning point to become one-to-one"
      ],
      [
        "[HL] Branch-sign lock",
        "Restricted domain x ≥ h selects +√; x ≤ h selects −√"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Which statement correctly classifies f(x) = x³/(x² + 4) and explains why?",
        "o": [
          "Even, because x² + 4 is always positive",
          "Odd, because f(−x) = (−x)³/((−x)² + 4) = −f(x) for all x",
          "Odd, because f(2) = −f(−2)",
          "Neither, because it is a rational function"
        ],
        "a": 1,
        "e": "Parity must be proved symbolically for all x: substituting −x flips the numerator sign while leaving the denominator unchanged, giving −f(x)."
      },
      {
        "q": "[HL] The function g(x) = x² − 6x + 5 is restricted to its largest domain x ≥ k for an inverse. Find k and g⁻¹(x).",
        "o": [
          "k = 3; g⁻¹(x) = 3 − √(x + 4) for x ≥ −4",
          "k = −3; g⁻¹(x) = −3 + √(x + 4) for x ≥ −4",
          "k = 3; g⁻¹(x) = 3 + √(x + 4) for x ≥ −4",
          "k = 5; g⁻¹(x) = 3 + √(x − 4) for x ≥ 4"
        ],
        "a": 2,
        "e": "g(x) = (x − 3)² − 4 has vertex (3, −4), so k = 3 and range y ≥ −4; since range(g⁻¹) is y ≥ 3, choose the positive root 3 + √(x + 4)."
      }
    ]
  },
  "modulus": {
    "title": "2F |f(x)|, 1/f(x) & inequalities [HL]",
    "words": [
      [
        "[HL] y = |f(x)|",
        "Keeps f(x) ≥ 0 and reflects negative loops upward with cusps at zeros"
      ],
      [
        "[HL] y = f(|x|)",
        "Erases x < 0 and mirrors x ≥ 0 across y-axis, always even"
      ],
      [
        "[HL] Z-A-I-E (1/f(x))",
        "Zeros → VAs, Asymptotes invert, Invariants ±1, Extrema flip same sign"
      ],
      [
        "[HL] y = [f(x)]²",
        "Simple zeros become smooth tangent minima, never sharp corners"
      ],
      [
        "[HL] Sign chart method",
        "Move rational inequalities to one fraction N(x)/D(x) and exclude D(x) = 0"
      ]
    ],
    "qs": [
      {
        "q": "[HL] For f(x) = x² − 2x − 3 (roots −1 and 3), how do the x-intercepts of y = |f(x)| and y = f(|x|) compare?",
        "o": [
          "|f(x)| has roots −1 and 3; f(|x|) has roots −3 and 3",
          "|f(x)| has roots −3 and 3; f(|x|) has roots −1 and 3",
          "Both graphs have roots −1 and 3",
          "Neither graph has any x-intercepts"
        ],
        "a": 0,
        "e": "|f(x)| reflects the negative loop upward keeping roots −1 and 3; f(|x|) erases x < 0 and mirrors x = 3 to x = −3."
      },
      {
        "q": "[HL] Solve the rational inequality (2x − 1)/(x + 3) > 1 analytically.",
        "o": [
          "x > 4 only",
          "−3 < x < 4",
          "x ≤ −3 or x ≥ 4",
          "x < −3 or x > 4"
        ],
        "a": 3,
        "e": "Subtract 1 to get (x − 4)/(x + 3) > 0; testing intervals around criticals −3 (excluded) and 4 gives x < −3 or x > 4."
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
