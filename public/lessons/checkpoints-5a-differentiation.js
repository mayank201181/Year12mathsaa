/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Chain Reaction!",
    "words": [
      [
        "Derivative",
        "Limiting gradient of the secant chord as h approaches zero"
      ],
      [
        "Chain rule",
        "Multiply outer derivative by inner derivative g′(x) on composite functions"
      ],
      [
        "Radian mode",
        "All calculus trigonometric derivatives require angles strictly in radians"
      ],
      [
        "Point of inflection",
        "Continuous point where f″(x) explicitly changes concavity sign"
      ],
      [
        "Indeterminate form",
        "0/0 or ∞/∞ ratio required before applying L′Hôpital′s rule"
      ]
    ],
    "qs": [
      {
        "q": "When is L′Hôpital′s rule valid for evaluating lim_(x→a) f(x)/g(x)?",
        "o": [
          "For any rational fraction with g(a) ≠ 0",
          "Inside a first-principles differentiation proof",
          "Only when direct substitution yields an indeterminate 0/0 or ∞/∞ form",
          "Whenever f(x) and g(x) are polynomials of equal degree"
        ],
        "a": 2,
        "e": "L′Hôpital′s rule applies strictly to 0/0 or ∞/∞ indeterminate forms; applying it to a non-indeterminate limit gives a wrong answer."
      },
      {
        "q": "With x in radians, what is the exact derivative d/dx (sin 2x)?",
        "o": [
          "cos 2x",
          "2 cos 2x",
          "−2 cos 2x",
          "2 sin 2x"
        ],
        "a": 1,
        "e": "By the chain rule, differentiate the outer sine to cos(2x) and multiply by the inner derivative d/dx(2x) = 2."
      }
    ]
  },
  "rules": {
    "title": "5A Limits, rules & tangents [SL]",
    "words": [
      [
        "Informal limit",
        "Value f(x) approaches from both sides as x nears a"
      ],
      [
        "Product rule",
        "d/dx (uv) = u′v + uv′, always two terms, never u′v′"
      ],
      [
        "Quotient rule",
        "d/dx (u/v) = (v u′ − u v′)/v²; put unchanged v first"
      ],
      [
        "Tangent line",
        "Straight line at (x₀, y₀) with numerical slope m_T = f′(x₀)"
      ],
      [
        "Normal line",
        "Perpendicular line at (x₀, y₀) with slope m_N = −1/m_T"
      ]
    ],
    "qs": [
      {
        "q": "Given f(x) = x² e^(3x − 1), what is the exact value of f′(1/3)?",
        "o": [
          "2/3",
          "1",
          "1/3",
          "3"
        ],
        "a": 1,
        "e": "Product and chain rules give f′(x) = 2x e^(3x−1) + 3x² e^(3x−1) = x(2 + 3x)e^(3x−1). At x = 1/3, e⁰ = 1 so f′(1/3) = (1/3)(3)(1) = 1."
      },
      {
        "q": "Find the tangent and normal equations to y = ln(2x − 3) at x = 2.",
        "o": [
          "Tangent y = 2x − 4; Normal y = −(1/2)x + 1",
          "Tangent y = x − 2; Normal y = −x + 2",
          "Tangent y = 2x − 2; Normal y = −(1/2)x + 2",
          "Tangent y = 2x − 4; Normal y = (1/2)x − 1"
        ],
        "a": 0,
        "e": "At x = 2, y₀ = ln 1 = 0 and dy/dx = 2/(2x − 3) = 2, so tangent is y = 2(x − 2) = 2x − 4 and normal has m_N = −1/2 giving y = −(1/2)x + 1."
      }
    ]
  },
  "curves": {
    "title": "5A Curves, concavity & inflection [SL]",
    "words": [
      [
        "Stationary point",
        "Point where f′(c) = 0, giving a horizontal tangent"
      ],
      [
        "First derivative test",
        "Always decisive sign check of f′(x) around f′(c) = 0"
      ],
      [
        "Second derivative test",
        "f″ < 0 max, f″ > 0 min, f″ = 0 inconclusive"
      ],
      [
        "Concavity",
        "f″ > 0 concave up (cup); f″ < 0 concave down (frown)"
      ],
      [
        "Point of inflection",
        "Continuous point where f″(x) changes sign across x = c"
      ]
    ],
    "qs": [
      {
        "q": "For g(x) = x⁴, both g′(0) = 0 and g″(0) = 0. What feature occurs at (0, 0)?",
        "o": [
          "A stationary point of inflection",
          "A local maximum",
          "A local minimum, because g″(x) = 12x² ≥ 0 never changes sign",
          "A vertical asymptote"
        ],
        "a": 2,
        "e": "Because g″(x) = 12x² is non-negative on both sides of 0, concavity never switches; g′(x) = 4x³ changes from − to +, confirming a local minimum."
      },
      {
        "q": "You are handed a graph of the derivative f′(x) (not f(x)). What do the turning points of f′(x) locate on f(x)?",
        "o": [
          "x-intercepts of f(x)",
          "Local maxima and minima of f(x)",
          "Vertical asymptotes of f(x)",
          "Points of inflection of f(x)"
        ],
        "a": 3,
        "e": "At a turning point of f′(x), its slope f″(x) equals zero and changes sign, locating a point of inflection of f(x)."
      }
    ]
  },
  "optkin": {
    "title": "5A Optimization & kinematics [SL]",
    "words": [
      [
        "Optimization",
        "Maximising or minimising Q(x) over a physical domain using dQ/dx = 0"
      ],
      [
        "Verification step",
        "Proving max/min via d²Q/dx² or sign chart and endpoints (R1)"
      ],
      [
        "Velocity & acceleration",
        "v(t) = ds/dt and a(t) = dv/dt = d²s/dt² (HL: a = v dv/ds)"
      ],
      [
        "Instantaneous rest",
        "Moments when velocity v(t) equals zero"
      ],
      [
        "Speeding up",
        "Speed |v| increases when v(t) and a(t) share the same sign"
      ]
    ],
    "qs": [
      {
        "q": "A closed cylinder of volume 128π cm³ has surface area A(r) = 2πr² + 256π/r. What radius r minimises A, and what confirms the minimum?",
        "o": [
          "r = 8 cm, confirmed by d²A/dr² < 0",
          "r = 4 cm, confirmed by d²A/dr² = 12π > 0",
          "r = 4 cm, confirmed solely by dA/dr = 0",
          "r = 2 cm, confirmed by d²A/dr² > 0"
        ],
        "a": 1,
        "e": "Setting dA/dr = 4πr − 256π/r² = 0 gives r³ = 64, so r = 4 cm; d²A/dr² = 4π + 512π/r³ = 12π > 0 confirms a global minimum."
      },
      {
        "q": "A particle moves with s(t) = t³ − 6t² + 9t (t ≥ 0). On which intervals is it speeding up?",
        "o": [
          "0 < t < 1 and 2 < t < 3",
          "t > 2 only",
          "1 < t < 2 and t > 3",
          "0 < t < 1 and t > 3"
        ],
        "a": 2,
        "e": "v(t) = 3(t − 1)(t − 3) and a(t) = 6(t − 2). Both are negative on 1 < t < 2 and both positive on t > 3, so v·a > 0 there."
      }
    ]
  },
  "lhopital": {
    "title": "5A First principles & L'Hôpital [HL]",
    "words": [
      [
        "First principles",
        "f′(x) = lim_(h→0) (f(x+h) − f(x))/h; keep lim until substituting"
      ],
      [
        "Continuity at a",
        "Left limit, right limit, and function value f(a) all equal"
      ],
      [
        "Differentiability",
        "Requires continuity plus matching left and right gradients f′₋(a) = f′₊(a)"
      ],
      [
        "L′Hôpital′s rule",
        "For 0/0 or ∞/∞ only: differentiate top and bottom separately"
      ],
      [
        "0 · ∞ rewrite",
        "Rewrite product as quotient, keeping ln x in the numerator"
      ]
    ],
    "qs": [
      {
        "q": "Find constants a and b so that f(x) = ax² + bx (x ≤ 1) and 3x + 2 (x > 1) is differentiable at x = 1.",
        "o": [
          "a = −2 and b = 7",
          "a = 2 and b = 3",
          "a = −1 and b = 6",
          "a = 3 and b = 2"
        ],
        "a": 0,
        "e": "Continuity at x = 1 requires a + b = 5, and matching slopes require 2a + b = 3. Subtracting gives a = −2 and b = 7."
      },
      {
        "q": "Use L′Hôpital′s rule to evaluate lim_(x→0) (e^(2x) − 1 − 2x) / x².",
        "o": [
          "0",
          "1",
          "4",
          "2"
        ],
        "a": 3,
        "e": "Direct sub gives 0/0 → lim (2e^(2x) − 2)/(2x), still 0/0 → lim (4e^(2x))/2 = 4/2 = 2."
      }
    ]
  },
  "implicit": {
    "title": "5A Implicit & related rates [HL]",
    "words": [
      [
        "Implicit differentiation",
        "Differentiate F(x, y) = c w.r.t. x; every y-term gets dy/dx"
      ],
      [
        "Constant derivative",
        "The derivative of any constant on the RHS is strictly zero"
      ],
      [
        "Related rates",
        "Connect changing quantities over time t via the chain rule"
      ],
      [
        "D–E–D–S workflow",
        "Diagram, general Equation, Differentiate w.r.t. t, then Substitute"
      ],
      [
        "Rate sign rule",
        "Leaking, shrinking, or sliding down always carries a negative rate"
      ]
    ],
    "qs": [
      {
        "q": "Find the exact gradient dy/dx of x² + xy + y² = 7 at the point (1, 2).",
        "o": [
          "−2/5",
          "−4/5",
          "4/5",
          "−1"
        ],
        "a": 1,
        "e": "Differentiating implicitly gives 2x + y + x(dy/dx) + 2y(dy/dx) = 0. Substituting (1, 2) yields 4 + 5(dy/dx) = 0, so dy/dx = −4/5."
      },
      {
        "q": "Water pours into an inverted cone (R = 3 m, H = 6 m) at 2π m³ min⁻¹. Find dh/dt when h = 4 m.",
        "o": [
          "1/4 m min⁻¹",
          "2 m min⁻¹",
          "1/2 m min⁻¹",
          "1 m min⁻¹"
        ],
        "a": 2,
        "e": "Similar triangles give r = h/2, so V = (π/12)h³ and dV/dt = (π/4)h²(dh/dt). At h = 4, 2π = 4π(dh/dt), giving dh/dt = 1/2 m min⁻¹."
      }
    ]
  },
  "extderiv": {
    "title": "5A Extended trig & inverse [HL]",
    "words": [
      [
        "Reciprocal trig rules",
        "tan→sec², sec→sec tan, csc→−csc cot, cot→−csc² (radians)"
      ],
      [
        "Co-function minus",
        "cos, cot, csc, and arccos ALL produce negative derivatives"
      ],
      [
        "General base rules",
        "d/dx(aˣ) = aˣ ln a and d/dx(logₐ x) = 1/(x ln a)"
      ],
      [
        "Inverse trig rules",
        "arcsin→1/√(1−x²), arccos→−1/√(1−x²), arctan→1/(1+x²)"
      ],
      [
        "Arctan chain rule",
        "d/dx[arctan(g(x))] = g′(x)/(1 + [g(x)]²); square full g(x)"
      ]
    ],
    "qs": [
      {
        "q": "Which four functions ALL have negative derivatives (matching the \"Every ′Co-′ gets a Minus!\" hook)?",
        "o": [
          "cos x, cot x, csc x, and arccos x",
          "sin x, tan x, sec x, and arctan x",
          "cos x, sec x, cot x, and arcsin x",
          "cos x, csc x, tan x, and arccos x"
        ],
        "a": 0,
        "e": "Every co-function (cos, cot, csc, arccos) has a negative derivative, while sin, tan, sec, arcsin, and arctan are positive."
      },
      {
        "q": "What is the exact derivative of f(x) = arctan(3x) + 2ˣ?",
        "o": [
          "1/(1 + 3x²) + 2ˣ",
          "3/(1 + 3x²) + 2ˣ ln 2",
          "1/(1 + 9x²) + x · 2^(x−1)",
          "3/(1 + 9x²) + 2ˣ ln 2"
        ],
        "a": 3,
        "e": "By the chain rule, d/dx[arctan(3x)] = 3/(1 + (3x)²) = 3/(1 + 9x²), and d/dx(2ˣ) = 2ˣ ln 2."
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
