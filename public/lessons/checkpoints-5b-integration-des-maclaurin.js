/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Plus C or Bust!",
    "words": [
      [
        "Antiderivative",
        "Function F(x) whose derivative equals f(x), written F(x) + C"
      ],
      [
        "Signed area",
        "Definite integral counting area above x-axis positive and below negative"
      ],
      [
        "Washer volume",
        "Hollow solid volume π ∫(R² − r²) dx, subtracting squares"
      ],
      [
        "Ordinary differential equation",
        "Equation linking a function and its derivatives, such as dy/dx = F(x, y)"
      ],
      [
        "Maclaurin series",
        "Power series matching all derivatives of f(x) at x = 0"
      ]
    ],
    "qs": [
      {
        "q": "What is the exact indefinite integral ∫ 1/(2x + 3) dx?",
        "o": [
          "ln|2x + 3| + C",
          "(1/2) ln|2x + 3| + C",
          "2 ln|2x + 3| + C",
          "(1/2) ln(2x + 3)"
        ],
        "a": 1,
        "e": "By the reverse chain rule, divide by the inner derivative 2, keep modulus bars, and always include + C."
      },
      {
        "q": "Which formula gives the hollow washer volume when rotating the region between outer y = R(x) and inner y = r(x) about the x-axis?",
        "o": [
          "π ∫ₐᵇ (R − r)² dx",
          "∫ₐᵇ (R² − r²) dx",
          "π ∫ₐᵇ (R² − r²) dx",
          "2π ∫ₐᵇ (R − r) dx"
        ],
        "a": 2,
        "e": "Subtract the inner solid from the outer solid: Square First, Subtract Second, Multiply by Pi — never integrate (R − r)²."
      }
    ]
  },
  "antideriv": {
    "title": "5B Antiderivatives & u-sub [SL]",
    "words": [
      [
        "Constant of integration (+ C)",
        "Arbitrary vertical shift representing a parallel family of antiderivative curves"
      ],
      [
        "Boundary condition",
        "Known point (x₀, y₀) pinning down the unique value of C"
      ],
      [
        "u-substitution",
        "Setting u = g(x) and du = g′(x) dx to reverse the chain rule"
      ],
      [
        "Riemann sum",
        "Sum of thin signed rectangles ∑ f(xᵢ) Δx approaching an integral"
      ],
      [
        "Fundamental Theorem of Calculus",
        "Links antiderivatives to definite integrals: ∫ₐᵇ f(x) dx = F(b) − F(a)"
      ]
    ],
    "qs": [
      {
        "q": "A curve has gradient f′(x) = 6x(x² + 1)² and passes through (0, 5). What is the exact equation of f(x)?",
        "o": [
          "(x² + 1)³ + 5",
          "(x² + 1)³ + 4",
          "3(x² + 1)³ + 2",
          "(1/3)(x² + 1)³ + 4"
        ],
        "a": 1,
        "e": "Let u = x² + 1 so 6x dx = 3 du, giving f(x) = (x² + 1)³ + C. Substituting f(0) = 5 gives 1 + C = 5, so C = 4."
      },
      {
        "q": "Given g′(x) = 6x² − 4x + 1 and g(1) = 4, what is the exact value of g(2)?",
        "o": [
          "10",
          "12",
          "13",
          "15"
        ],
        "a": 2,
        "e": "Integrating gives g(x) = 2x³ − 2x² + x + C. Using g(1) = 4 gives 1 + C = 4 so C = 3; hence g(2) = 16 − 8 + 2 + 3 = 13."
      }
    ]
  },
  "areakin": {
    "title": "5B Signed area & kinematics [SL]",
    "words": [
      [
        "Total geometric area",
        "Integral of |f(x)| found by splitting at every x-intercept root"
      ],
      [
        "Area between curves",
        "Integral of upper curve minus lower curve between intersections"
      ],
      [
        "Net displacement",
        "Signed definite integral ∫ v(t) dt over a time interval"
      ],
      [
        "Total distance travelled",
        "Integral of speed ∫ |v(t)| dt split where v(t) = 0"
      ],
      [
        "Parity symmetry",
        "Odd functions integrate to 0 on [−a, a]; even double [0, a]"
      ]
    ],
    "qs": [
      {
        "q": "A particle moves with velocity v(t) = t² − 4t + 3 m s⁻¹ for 0 ≤ t ≤ 4. What are its net displacement and total distance travelled?",
        "o": [
          "Displacement 4/3 m; total distance 4 m",
          "Displacement 4 m; total distance 4/3 m",
          "Displacement 0 m; total distance 4 m",
          "Displacement 4/3 m; total distance 8/3 m"
        ],
        "a": 0,
        "e": "With F(t) = t³/3 − 2t² + 3t, F(4) − F(0) = 4/3 m. Splitting at turning roots t = 1 and t = 3 gives |4/3| + |−4/3| + |4/3| = 4 m."
      },
      {
        "q": "What is the exact total geometric area between y = x² − 4 and the x-axis from x = 0 to x = 3?",
        "o": [
          "3",
          "16/3",
          "23/3",
          "25/3"
        ],
        "a": 2,
        "e": "Split at the root x = 2: with F(x) = x³/3 − 4x, F(0) = 0, F(2) = −16/3, F(3) = −3. Total area = |−16/3| + |−3 − (−16/3)| = 16/3 + 7/3 = 23/3."
      }
    ]
  },
  "ibppf": {
    "title": "5B Parts, partial frac & inv-trig [HL]",
    "words": [
      [
        "Integration by parts",
        "Reverse product rule: ∫ u(dv/dx) dx = uv − ∫ v(du/dx) dx"
      ],
      [
        "LIATE priority",
        "Order for picking u: Logs, Inverse trig, Algebraic, Trig, Exponential"
      ],
      [
        "Cyclic ('boomerang') IBP",
        "Running IBP twice until original integral I reappears to solve algebraically"
      ],
      [
        "Proper rational function",
        "Fraction P(x)/Q(x) where degree of top is strictly below bottom"
      ],
      [
        "Inverse-trig templates",
        "(1/a) arctan(x/a) for 1/(a²+x²), and arcsin(x/a) for 1/√(a²−x²)"
      ]
    ],
    "qs": [
      {
        "q": "What is the exact value of the definite integral ∫₀¹ x e^(2x) dx?",
        "o": [
          "(e² − 1)/4",
          "(e² + 1)/4",
          "(e² + 1)/2",
          "(2e² + 1)/4"
        ],
        "a": 1,
        "e": "With u = x and dv/dx = e^(2x), IBP gives [(1/2)x e^(2x) − (1/4)e^(2x)]₀¹ = (e²/4) − (−1/4) = (e² + 1)/4."
      },
      {
        "q": "Which pair correctly states ∫ 1/(a² + x²) dx and ∫ 1/√(a² − x²) dx (|x| < a)?",
        "o": [
          "(1/a) arctan(x/a) + C  and  (1/a) arcsin(x/a) + C",
          "arctan(x/a) + C  and  arcsin(x/a) + C",
          "(1/a) arctan(x/a) + C  and  arcsin(x/a) + C",
          "arctan(x/a) + C  and  (1/a) arcsin(x/a) + C"
        ],
        "a": 2,
        "e": "ArcTAN takes a 1/a TAN; ArcSIN stays SINgle — only arctan carries the leading 1/a factor."
      }
    ]
  },
  "volumes": {
    "title": "5B Volumes of revolution [HL]",
    "words": [
      [
        "Disk method (x-axis)",
        "Solid volume V = π ∫ₐᵇ y² dx from thin circular wafers"
      ],
      [
        "Rotation about y-axis",
        "V = π ∫_c^d x² dy using x² in terms of y and y-limits"
      ],
      [
        "Hollow washer method",
        "V = π ∫ₐᵇ (y_outer² − y_inner²) dx between two curves"
      ],
      [
        "Bounding cylinder check",
        "Exact volume must stay strictly below enclosing cylinder π R² h"
      ],
      [
        "Gabriel’s Horn",
        "Rotated y = 1/x (x ≥ 1): infinite area yet finite volume π"
      ]
    ],
    "qs": [
      {
        "q": "The region bounded by y = 1/√(4 + x²), the x-axis, x = 0 and x = 2 is rotated 2π radians about the x-axis. Find the exact volume.",
        "o": [
          "π²/4",
          "π²/8",
          "π/8",
          "π²/16"
        ],
        "a": 1,
        "e": "Squaring gives y² = 1/(2² + x²), so V = π[(1/2) arctan(x/2)]₀² = (π/2)(π/4) = π²/8."
      },
      {
        "q": "The region bounded by y = √x, the y-axis, and y = 2 is rotated 2π radians about the y-axis. What is the exact volume?",
        "o": [
          "8π/3",
          "16π/5",
          "32π/5",
          "64π/5"
        ],
        "a": 2,
        "e": "Express x in terms of y: x = y² so x² = y⁴. Integrating with y-limits from 0 to 2 gives V = π[y⁵/5]₀² = 32π/5."
      }
    ]
  },
  "odes": {
    "title": "5B First-order ODEs [HL]",
    "words": [
      [
        "Slope field",
        "Grid of tangent dashes showing local gradient dy/dx = F(x, y)"
      ],
      [
        "General vs particular solution",
        "Family containing C versus unique curve satisfying initial condition y(x₀) = y₀"
      ],
      [
        "Separation of variables",
        "Moving y-terms left and x-terms right when dy/dx = g(x) h(y)"
      ],
      [
        "Homogeneous ODE",
        "Equation dy/dx = F(y/x) solved via y = vx and dy/dx = v + x(dv/dx)"
      ],
      [
        "Integrating factor μ(x)",
        "Multiplier e^(∫P(x) dx) turning linear LHS into d/dx[μ(x) y]"
      ]
    ],
    "qs": [
      {
        "q": "When solving a homogeneous ODE dy/dx = F(y/x) using the substitution y = vx, what replaces dy/dx?",
        "o": [
          "x (dv/dx)",
          "v + x (dv/dx)",
          "v (dv/dx)",
          "1 + x (dv/dx)"
        ],
        "a": 1,
        "e": "Both v and x depend on x, so applying the Product Rule to y = vx always gives dy/dx = v + x(dv/dx)."
      },
      {
        "q": "Solve the linear ODE dy/dx + (1/x)y = 3x (x > 0) with y(1) = 5. What is the exact value of y(2)?",
        "o": [
          "4",
          "5",
          "6",
          "8"
        ],
        "a": 2,
        "e": "Here μ(x) = e^(ln x) = x, so d/dx(xy) = 3x² giving xy = x³ + C. At y(1) = 5, C = 4, so y = x² + 4/x and y(2) = 4 + 2 = 6."
      }
    ]
  },
  "maclaurin": {
    "title": "5B Maclaurin series & ODEs [HL]",
    "words": [
      [
        "Maclaurin coefficient",
        "Coefficient of xⁿ equals f^(n)(0) / n! — always divide by n!"
      ],
      [
        "Interval of validity",
        "Range of x values where a power series converges accurately"
      ],
      [
        "Plain-n series",
        "ln(1+x) and arctan x use integer denominators n, never n!"
      ],
      [
        "Leading-1 factoring",
        "Factor constants first: ln(2+x) = ln 2 + ln(1 + x/2)"
      ],
      [
        "Implicit ODE series",
        "Differentiate ODE implicitly to build y″(0), y‴(0) without closed form"
      ]
    ],
    "qs": [
      {
        "q": "Using standard Maclaurin series, what is the expansion of eˣ cos x up to and including the term in x³?",
        "o": [
          "1 + x + x² − x³/3",
          "1 + x − x³/3",
          "1 + x + x³/3",
          "1 − x + x³/6"
        ],
        "a": 1,
        "e": "Multiplying (1 + x + x²/2 + x³/6)(1 − x²/2) up to x³ cancels x² (1/2 − 1/2 = 0) and gives (1/6 − 1/2)x³ = −x³/3."
      },
      {
        "q": "Given dy/dx = y² + x with y(0) = 1, what is the Maclaurin polynomial of y(x) up to the term in x³?",
        "o": [
          "1 + x + 3x² + 8x³",
          "1 + x + (3/2)x² + (8/3)x³",
          "1 + x + (3/2)x² + (4/3)x³",
          "1 + x + (1/2)x² + (4/3)x³"
        ],
        "a": 2,
        "e": "We get y(0) = 1, y′(0) = 1, y″(0) = 2(1)(1) + 1 = 3, and y‴(0) = 2(1)² + 2(1)(3) = 8; dividing by 2! and 3! yields 1 + x + (3/2)x² + (4/3)x³."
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
