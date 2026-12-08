/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Degrees of Disaster!",
    "words": [
      [
        "Radian-only formulas",
        "Arc l = rθ and sector A = ½r²θ require θ strictly in radians"
      ],
      [
        "Ambiguous case (SSA)",
        "When h < a < b, two distinct triangles exist: acute B₁ and obtuse 180° − B₁"
      ],
      [
        "Zero-root guard",
        "Never divide a trig equation by sin x or cos x; move left and factorise"
      ],
      [
        "Non-linear trig",
        "sin(A + B) ≠ sin A + sin B; expand using compound-angle identities"
      ]
    ],
    "qs": [
      {
        "q": "A circle sector has radius r = 6 cm and central angle 60°. What is its exact area?",
        "o": [
          "1080 cm²",
          "6π cm²",
          "12π cm²",
          "3π cm²"
        ],
        "a": 1,
        "e": "Convert 60° to π/3 radians first, then A = ½(6²)(π/3) = ½(36)(π/3) = 6π cm² (≈ 18.8 cm²)."
      },
      {
        "q": "Why must you NEVER solve sin x cos x = sin x by dividing both sides by sin x?",
        "o": [
          "Cosine becomes undefined when dividing by sine",
          "It throws away every solution where sin x = 0",
          "It converts radians into degrees",
          "Trigonometric equations can never be factorised"
        ],
        "a": 1,
        "e": "Dividing by sin x discards all roots where sin x = 0; instead rewrite as sin x(cos x − 1) = 0 to keep both branches."
      }
    ]
  },
  "threed": {
    "title": "3A 3D solids, sine & cosine [SL]",
    "words": [
      [
        "Orthogonal projection",
        "Flat shadow of a 3D line on a plane after dropping a perpendicular"
      ],
      [
        "Line–plane angle",
        "Acute angle between the line and its projection shadow, never a base edge"
      ],
      [
        "Ambiguous SSA rule",
        "When b sin A < a < b, test both B₁ and obtuse supplement 180° − B₁"
      ],
      [
        "Cosine rule",
        "c² = a² + b² − 2ab cos C solves SAS and SSS triangles unambiguously"
      ],
      [
        "True bearings",
        "Three-figure angles measured clockwise from North; back-bearings differ by 180°"
      ]
    ],
    "qs": [
      {
        "q": "In right square-based pyramid VABCD (6×6 base, vertical height VO = 4 cm), what is the exact slant edge VA?",
        "o": [
          "√52 cm",
          "√34 cm",
          "√22 cm",
          "5 cm"
        ],
        "a": 1,
        "e": "Base diagonal AC = 6√2 cm, so half-diagonal AO = 3√2 cm. In right △VOA, VA = √(4² + (3√2)²) = √(16 + 18) = √34 cm."
      },
      {
        "q": "In △ABC, ∠A = 30°, b = 10 cm, and a = 6 cm. Given B₁ = arcsin(5/6) ≈ 56.4°, what is the other valid angle B₂?",
        "o": [
          "33.6°",
          "150.0°",
          "123.6°",
          "No second triangle exists"
        ],
        "a": 2,
        "e": "Altitude h = 10 sin 30° = 5 cm satisfies 5 < 6 < 10, so two triangles exist with B₂ = 180° − 56.44° ≈ 123.6°."
      }
    ]
  },
  "radians": {
    "title": "3B Radians, sectors & unit circle [SL]",
    "words": [
      [
        "One radian",
        "Central angle subtending an arc equal in length to the radius r"
      ],
      [
        "Sector perimeter",
        "P = 2r + rθ; includes the curved arc plus both straight radii"
      ],
      [
        "Minor segment area",
        "Sector area minus triangle area: A = ½r²(θ − sin θ) in radians"
      ],
      [
        "Unit circle",
        "Point P(cos θ, sin θ) on x² + y² = 1 with radius slope tan θ"
      ],
      [
        "All Stations To Changi",
        "ASTC quadrant signs: Q1 All+, Q2 Sin+, Q3 Tan+, Q4 Cos+"
      ]
    ],
    "qs": [
      {
        "q": "A chord subtends θ = 2π/3 radians in a circle of radius r = 6 cm. What is the exact minor segment area?",
        "o": [
          "12π − 9√3 cm²",
          "4π − 9√3 cm²",
          "12π − 18 cm²",
          "24π − 9√3 cm²"
        ],
        "a": 0,
        "e": "Sector area is ½(36)(2π/3) = 12π cm² and triangle area is ½(36) sin(2π/3) = 9√3 cm², leaving 12π − 9√3 cm²."
      },
      {
        "q": "Without a calculator, what are the exact values of sin(5π/6) and cos(4π/3)?",
        "o": [
          "−1/2 and +1/2",
          "+1/2 and +1/2",
          "+√3/2 and −√3/2",
          "+1/2 and −1/2"
        ],
        "a": 3,
        "e": "5π/6 is in Q2 (sine +, ref π/6) giving +1/2; 4π/3 is in Q3 (cosine −, ref π/3) giving −1/2."
      }
    ]
  },
  "identities": {
    "title": "3C Identities & sinusoidal waves [SL]",
    "words": [
      [
        "Double-angle cosine",
        "Three forms: cos²θ − sin²θ, 2 cos²θ − 1, and 1 − 2 sin²θ"
      ],
      [
        "Principal axis",
        "Horizontal midline y = d = (max + min)/2 of a sinusoidal wave"
      ],
      [
        "Amplitude and period",
        "Amplitude |a| = (max − min)/2; period T = 2π/b for b > 0"
      ],
      [
        "Factored phase shift",
        "Rewrite a sin(bx − k) + d as a sin(b(x − k/b)) + d to read shift k/b"
      ],
      [
        "Tangent period",
        "y = tan x has period π (not 2π) and vertical asymptotes at x = π/2 + kπ"
      ]
    ],
    "qs": [
      {
        "q": "Given sin θ = −3/5 and π < θ < 3π/2 (Quadrant III), what are the exact values of cos θ and sin 2θ?",
        "o": [
          "cos θ = +4/5, sin 2θ = −24/25",
          "cos θ = −4/5, sin 2θ = +24/25",
          "cos θ = −4/5, sin 2θ = −24/25",
          "cos θ = −3/5, sin 2θ = 7/25"
        ],
        "a": 1,
        "e": "In Q3 cosine is negative, so cos θ = −√(1 − 9/25) = −4/5; then sin 2θ = 2(−3/5)(−4/5) = +24/25."
      },
      {
        "q": "What is the horizontal phase shift of y = 3 sin(2x − π/3) + 5?",
        "o": [
          "π/3 units to the right",
          "π/6 units to the left",
          "π/6 units to the right",
          "2π/3 units to the right"
        ],
        "a": 2,
        "e": "Factor out b = 2 first: y = 3 sin(2(x − π/6)) + 5, so the graph shifts π/6 units to the right."
      }
    ]
  },
  "equations": {
    "title": "3D Solving trig equations [SL]",
    "words": [
      [
        "Single-function reduction",
        "Pick cos 2x = 1 − 2 sin²x when sin x appears in the equation"
      ],
      [
        "Factorising branches",
        "Set each factor to zero separately so no trig solutions are dropped"
      ],
      [
        "Domain scaling",
        "For sin(2x) = k on [0, 2π], solve u = 2x across [0, 4π] first"
      ],
      [
        "GDC mode check",
        "Verify RAD vs DEG in the TI-Nspire CX status bar before every question"
      ]
    ],
    "qs": [
      {
        "q": "What are all solutions to cos 2x + sin x = 0 in the interval 0 ≤ x ≤ 2π?",
        "o": [
          "π/2, 7π/6, 11π/6",
          "π/6, 5π/6, 3π/2",
          "π/2, 5π/6",
          "0, π/2, π, 2π"
        ],
        "a": 0,
        "e": "Substitute cos 2x = 1 − 2 sin²x → (2 sin x + 1)(sin x − 1) = 0, giving sin x = 1 (π/2) and sin x = −1/2 (7π/6, 11π/6)."
      },
      {
        "q": "How many distinct solutions does sin(2x) = 1/2 have for 0 ≤ x ≤ 2π?",
        "o": [
          "2 solutions",
          "3 solutions",
          "6 solutions",
          "4 solutions"
        ],
        "a": 3,
        "e": "Scaling u = 2x gives 0 ≤ u ≤ 4π (two full periods), producing u = π/6, 5π/6, 13π/6, 17π/6 and 4 solutions for x."
      }
    ]
  },
  "recipinv": {
    "title": "3E Reciprocal & inverse trig [HL]",
    "words": [
      [
        "3rd-letter rule",
        "seC = 1/cos, coSec = 1/sin, coT = 1/tan — one 'co-' per pair"
      ],
      [
        "Reciprocal vs inverse",
        "sec θ = 1/cos θ is reciprocal; arccos θ = cos⁻¹(θ) is inverse"
      ],
      [
        "Reciprocal Pythagoreans",
        "1 + tan²θ = sec²θ and 1 + cot²θ = csc²θ (HL AHL 3.9)"
      ],
      [
        "Principal ranges",
        "arcsin ∈ [−π/2, π/2], arccos ∈ [0, π], arctan ∈ (−π/2, π/2)"
      ],
      [
        "Inverse composites",
        "Let α = arccos(x), find quadrant from principal range, sketch right triangle"
      ]
    ],
    "qs": [
      {
        "q": "[HL] What is the exact value of tan(arccos(−5/13))?",
        "o": [
          "+12/5",
          "−5/12",
          "−12/5",
          "−12/13"
        ],
        "a": 2,
        "e": "Since arccos outputs [0, π] and cos α = −5/13 < 0, α lies in Q2 where sin α = +12/13, so tan α = (12/13)/(−5/13) = −12/5."
      },
      {
        "q": "[HL] Evaluate arcsin(sin(4π/3)) and arccos(cos(−π/3)) using principal ranges.",
        "o": [
          "4π/3 and −π/3",
          "−π/3 and +π/3",
          "+π/3 and −π/3",
          "−π/6 and +π/3"
        ],
        "a": 1,
        "e": "sin(4π/3) = −√3/2 maps to −π/3 inside [−π/2, π/2]; cos(−π/3) = 1/2 maps to +π/3 inside [0, π]."
      }
    ]
  },
  "compound": {
    "title": "3F Compound angles & proofs [HL]",
    "words": [
      [
        "Compound sine",
        "sin(A ± B) = sin A cos B ± cos A sin B (same sign)"
      ],
      [
        "Cos-Cos, Sign-Swap, Sin-Sin",
        "cos(A ± B) = cos A cos B ∓ sin A sin B (sign always flips)"
      ],
      [
        "Double-angle tangent",
        "tan 2θ = (2 tan θ)/(1 − tan²θ) from setting A = B = θ"
      ],
      [
        "Exact π/12 splits",
        "Write 5π/12 = π/4 + π/6 or π/12 = π/4 − π/6 for surd forms"
      ],
      [
        "One-sided proof (LHS → RHS)",
        "Transform one side algebraically into the other without cross-multiplying"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Using 5π/12 = π/4 + π/6, what is the exact value of cos(5π/12)?",
        "o": [
          "(√6 + √2) / 4",
          "(√6 − √2) / 4",
          "(√3 − 1) / 2",
          "(√2 − √6) / 4"
        ],
        "a": 1,
        "e": "cos(π/4 + π/6) = cos(π/4)cos(π/6) − sin(π/4)sin(π/6) = (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4."
      },
      {
        "q": "[HL] In a 'Prove that' identity question, what is the required IB proof structure?",
        "o": [
          "Cross-multiply both sides and simplify to 0 = 0",
          "Test two numerical values like θ = π/4 and θ = π/6",
          "Work strictly from one side (e.g. LHS) to arrive at the other side (RHS)",
          "Graph both sides on the TI-Nspire CX"
        ],
        "a": 2,
        "e": "Deductive proofs must proceed strictly one-sided (LHS → RHS or RHS → LHS) without assuming the equality beforehand."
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
