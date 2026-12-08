/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Complex Planes, Real Proofs!",
    "words": [
      [
        "[HL] FA2029 proof scope",
        "Topic 1B assesses induction and contradiction; counterexample was removed"
      ],
      [
        "[HL] Imaginary part Im(z)",
        "Real coefficient b in z = a + bi, never including i"
      ],
      [
        "[HL] Principal argument",
        "Anticlockwise angle arg(z) restricted strictly to (−π, π]"
      ],
      [
        "[HL] Inductive hypothesis",
        "Assume P(k) holds for SOME k ≥ n₀, never for all k"
      ],
      [
        "[HL] Row [0, 0, 0 | 0]",
        "Frees parameter t ∈ ℝ for infinitely many solutions (line)"
      ]
    ],
    "qs": [
      {
        "q": "[HL] What is the imaginary part Im(z) of the complex number z = 3 − 5i?",
        "o": [
          "−5i",
          "−5",
          "3",
          "5i"
        ],
        "a": 1,
        "e": "Both Re(z) and Im(z) are real numbers: for z = 3 − 5i, Im(z) = −5 (never include i)."
      },
      {
        "q": "[HL] Assuming Row 2 has a non-zero pivot, which reduced Row 3 gives infinitely many solutions along a line?",
        "o": [
          "[0, 0, 0 | 5]",
          "[0, 0, 2 | 0]",
          "[0, 0, 0 | 0]",
          "[0, 0, 3 | 9]"
        ],
        "a": 2,
        "e": "[0, 0, 0 | 0] gives 0z = 0, freeing one parameter t ∈ ℝ for a 1-parameter line of solutions."
      }
    ]
  },
  "argand": {
    "title": "1B Complex numbers & Argand [HL]",
    "words": [
      [
        "[HL] Imaginary unit i",
        "Defined by i² = −1; powers cycle every 4: i, −1, −i, 1"
      ],
      [
        "[HL] Complex conjugate z∗",
        "z∗ = a − bi reflects across Re axis; z · z∗ = |z|² ∈ ℝ"
      ],
      [
        "[HL] Modulus |z|",
        "Distance √(a² + b²) from origin; |zw| = |z||w|, |zⁿ| = |z|ⁿ"
      ],
      [
        "[HL] Quadrant rule",
        "Sketch z first; Q3 principal argument uses −(π − α) ∈ (−π, π]"
      ],
      [
        "[HL] Argand loci",
        "|z − z₀| = R is a circle; |z − z₁| = |z − z₂| a bisector"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Express z = (7 + i) / (1 − 2i) in Cartesian form a + bi and find |z|.",
        "o": [
          "z = 1 + 3i, |z| = √10",
          "z = 1 − 3i, |z| = √10",
          "z = 5 + 15i, |z| = √250",
          "z = 3 + i, |z| = √10"
        ],
        "a": 0,
        "e": "Multiply top and bottom by 1 + 2i: (7 + 15i − 2)/(1² + 2²) = (5 + 15i)/5 = 1 + 3i, so |z| = √(1 + 9) = √10."
      },
      {
        "q": "[HL] Find the exact principal argument arg(z) ∈ (−π, π] of z = −√3 − i.",
        "o": [
          "π/6",
          "7π/6",
          "−5π/6",
          "−π/6"
        ],
        "a": 2,
        "e": "z = −√3 − i lies in Quadrant III with acute reference angle π/6, so arg(z) = −(π − π/6) = −5π/6."
      }
    ]
  },
  "eulerform": {
    "title": "1B Polar, Euler & De Moivre [HL]",
    "words": [
      [
        "[HL] Euler's formula",
        "e^(iθ) = cos θ + i sin θ gives z = r e^(iθ) = r cis θ"
      ],
      [
        "[HL] Polar sign gates",
        "Modulus r must be positive with + before i sin θ"
      ],
      [
        "[HL] MM-AA rule",
        "Moduli Multiply, Arguments Add; multiplying scales by r and rotates +α"
      ],
      [
        "[HL] De Moivre's theorem",
        "[r(cos θ + i sin θ)]ⁿ = rⁿ(cos(nθ) + i sin(nθ)) for n ∈ ℤ"
      ],
      [
        "[HL] Power reduction",
        "With z = e^(iθ), zⁿ + z⁻ⁿ = 2 cos(nθ), zⁿ − z⁻ⁿ = 2i sin(nθ)"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Evaluate (1 − √3 i)⁶ in exact Cartesian form using Euler form and De Moivre's theorem.",
        "o": [
          "−64",
          "64",
          "64i",
          "−64i"
        ],
        "a": 1,
        "e": "In Quadrant IV, 1 − √3 i = 2 e^(−iπ/3), so z⁶ = 2⁶ e^(−2iπ) = 64(cos(−2π) + i sin(−2π)) = 64."
      },
      {
        "q": "[HL] Rewrite −3 e^(iπ/4) in strict Euler form r e^(iθ) with r > 0 and θ ∈ (−π, π].",
        "o": [
          "3 e^(iπ/4)",
          "3 e^(−iπ/4)",
          "3 e^(i·5π/4)",
          "3 e^(−3iπ/4)"
        ],
        "a": 3,
        "e": "Absorbing the minus sign shifts the angle by π: π/4 − π = −3π/4 ∈ (−π, π], giving 3 e^(−3iπ/4)."
      }
    ]
  },
  "nthroots": {
    "title": "1B Conjugate & nth roots [HL]",
    "words": [
      [
        "[HL] Conjugate Root Theorem",
        "Real-coefficient polynomials have non-real roots in conjugate pairs a ± bi"
      ],
      [
        "[HL] Real quadratic factor",
        "(z − w)(z − w∗) = z² − 2 Re(w) z + |w|² for conjugate pair"
      ],
      [
        "[HL] Coterminal +2kπ",
        "Write zⁿ = r e^(i(θ + 2kπ)) before dividing by n (k = 0..n−1)"
      ],
      [
        "[HL] Regular n-gon",
        "n roots lie on circle radius r^(1/n), spaced by 2π/n"
      ],
      [
        "[HL] Zero root sum",
        "Sum of all n roots of zⁿ = w equals 0 (origin centroid)"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Which set gives all three cube roots of z³ = −8i in Cartesian form?",
        "o": [
          "2i only",
          "√3 − i, 2i, −√3 − i",
          "√3 + i, −2i, −√3 + i",
          "2, −1 + √3 i, −1 − √3 i"
        ],
        "a": 1,
        "e": "−8i = 8 e^(i(−π/2 + 2kπ)) yields zₖ = 2 e^(i(−π/6 + 2kπ/3)) for k = 0, 1, 2: √3 − i, 2i, and −√3 − i."
      },
      {
        "q": "[HL] A real-coefficient polynomial P(z) has root w = 2 + 3i. What real quadratic factor MUST divide P(z)?",
        "o": [
          "z² + 4z + 13",
          "z² − 4z + 13",
          "z² − 4z − 5",
          "z² − 2z + 9"
        ],
        "a": 1,
        "e": "By the Conjugate Root Theorem, w∗ = 2 − 3i is also a root, forming z² − 2(2)z + (2² + 3²) = z² − 4z + 13."
      }
    ]
  },
  "induction": {
    "title": "1B Mathematical induction [HL]",
    "words": [
      [
        "[HL] Base case P(n₀)",
        "Verify LHS and RHS separately at the starting integer n₀"
      ],
      [
        "[HL] Inductive hypothesis",
        "Assume P(k) is true for SOME k ≥ n₀, never for all k"
      ],
      [
        "[HL] Inductive step",
        "Prove P(k + 1) from ONE side explicitly invoking P(k)"
      ],
      [
        "[HL] R1 conclusion",
        "Formal concluding sentence tying Base and Step together for all n ≥ n₀"
      ],
      [
        "[HL] Well-Ordering Principle",
        "Guarantees no smallest counter-case can exist once Base and Step hold"
      ]
    ],
    "qs": [
      {
        "q": "[HL] In an IB Proof by Mathematical Induction, how MUST the inductive hypothesis be stated?",
        "o": [
          "Assume P(k) is true for all k ≥ n₀",
          "Assume P(k) is true for some integer k ≥ n₀",
          "Assume P(k + 1) is true and simplify to 0 = 0",
          "Check P(1), P(2), P(3), and P(4) numerically"
        ],
        "a": 1,
        "e": "Assuming P(k) for 'all k' is circular logic and loses M1; always assume P(k) is true for SOME integer k ≥ n₀."
      },
      {
        "q": "[HL] When proving 2ⁿ > n² for all integers n ≥ 5 by induction, what is the base-case check?",
        "o": [
          "LHS = 2¹ = 2, RHS = 1² = 1",
          "LHS = 2⁴ = 16, RHS = 4² = 16",
          "LHS = 2⁵ = 32, RHS = 5² = 25, so 32 > 25",
          "LHS = 2⁵ = 25, RHS = 5² = 32"
        ],
        "a": 2,
        "e": "The statement begins at n₀ = 5: evaluate LHS = 2⁵ = 32 and RHS = 5² = 25 separately to confirm 32 > 25."
      }
    ]
  },
  "contradiction": {
    "title": "1B Proof by contradiction [HL]",
    "words": [
      [
        "[HL] N-D-C-C structure",
        "Negate P (¬P), Deduce valid steps, Clash (⊥), Conclude P true"
      ],
      [
        "[HL] Negating 'if A then B'",
        "Exact logical negation is 'A is true AND B is false'"
      ],
      [
        "[HL] Lowest terms gcd(a, b) = 1",
        "Assumed reduced fraction a/b so common factor p triggers a contradiction"
      ],
      [
        "[HL] Prime divisibility step",
        "Justify why prime p | a² implies p | a (fails for composite 4!)"
      ],
      [
        "[HL] Euclid's prime proof",
        "N = p₁p₂…pₖ + 1 leaves remainder 1, proving infinitely many primes"
      ]
    ],
    "qs": [
      {
        "q": "[HL] In the proof by contradiction that √2 is irrational, why do we assume √2 = a/b with gcd(a, b) = 1?",
        "o": [
          "To force both a and b to be prime numbers",
          "So proving 2 divides both a and b directly contradicts lowest terms",
          "Because fractions cannot have even numerators",
          "To avoid squaring both sides of √2 = a/b"
        ],
        "a": 1,
        "e": "Any rational fraction reduces to lowest terms (gcd(a, b) = 1); deducing 2 divides both a and b creates the direct clash."
      },
      {
        "q": "[HL] What is the exact logical negation of 'If A then B' when starting a proof by contradiction?",
        "o": [
          "If not A then not B",
          "If B then A",
          "A is false AND B is true",
          "A is true AND B is false"
        ],
        "a": 3,
        "e": "An implication 'if A then B' is false if and only if A is true while B is false."
      }
    ]
  },
  "systems": {
    "title": "1B 3×3 systems & 3D planes [HL]",
    "words": [
      [
        "[HL] Augmented matrix [A | d]",
        "Compact encoding of a 3×3 system reduced via reversible row operations"
      ],
      [
        "[HL] Unique point (p ≠ 0)",
        "Non-zero Row 3 pivot locks three planes to a single point"
      ],
      [
        "[HL] Infinite line [0 0 0 | 0]",
        "Full zero Row 3 frees z = t for a parametric sheaf line"
      ],
      [
        "[HL] Inconsistent [0 0 0 | q]",
        "Zero pivot with q ≠ 0 signals no solution (e.g. triangular prism)"
      ],
      [
        "[HL] Parameter trap",
        "Never divide a row by (k − 3); keep it factored to test k = 3"
      ]
    ],
    "qs": [
      {
        "q": "[HL] A parametric 3×3 system reduces to Row 3 = [0, 0, k − 3 | m − 5]. When is it inconsistent (no solution)?",
        "o": [
          "k ≠ 3, any m",
          "k = 3 and m = 5",
          "k = 3 and m ≠ 5",
          "k ≠ 3 and m = 5"
        ],
        "a": 2,
        "e": "Inconsistency requires 0z = q with q ≠ 0: setting k = 3 and m ≠ 5 produces an impossible row."
      },
      {
        "q": "[HL] Can three planes in 3D have NO common point when NO two planes are parallel?",
        "o": [
          "No — non-parallel planes always intersect at a single point",
          "Yes — they can form a triangular prism with three parallel intersection lines",
          "No — inconsistency requires at least two parallel planes",
          "Yes — only when all three equations represent the same plane"
        ],
        "a": 1,
        "e": "Three planes forming a triangular prism (like a Toblerone box) meet pairwise in three parallel lines and share zero common points."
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
