/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Check Your Domain!",
    "words": [
      [
        "FA2029 pure algebra",
        "Finance compound interest and TVM removed; Topic 1A focuses on pure algebra"
      ],
      [
        "Convergence gate",
        "Infinite geometric sum S∞ exists strictly when |r| < 1"
      ],
      [
        "Inclusive sigma count",
        "Summing from k = m to n includes n − m + 1 terms"
      ],
      [
        "Log product rule",
        "Logarithms turn products into sums, never splitting log(x + y)"
      ],
      [
        "Logarithm domain",
        "Every logarithm argument must remain strictly greater than zero"
      ]
    ],
    "qs": [
      {
        "q": "For which common ratio r does an infinite geometric series converge to a finite sum S∞?",
        "o": [
          "r = 2",
          "r = −1",
          "r = −2/3",
          "r = 1.5"
        ],
        "a": 2,
        "e": "An infinite geometric series converges if and only if |r| < 1; |-2/3| = 2/3 < 1 is the only valid ratio."
      },
      {
        "q": "Which logarithm identity is valid for all positive real numbers x and y?",
        "o": [
          "log(x + y) = log x + log y",
          "log(xy) = log x + log y",
          "log(x / y) = log x / log y",
          "log(0) = 1"
        ],
        "a": 1,
        "e": "Logarithms turn products into sums: log(xy) = log x + log y. Neither log(x + y) nor log x / log y simplifies."
      }
    ]
  },
  "sequences": {
    "title": "1A Sequences, sigma & S∞ [SL]",
    "words": [
      [
        "Standard form",
        "a × 10ᵏ with 1 ≤ a < 10 and k ∈ ℤ; never write E notation"
      ],
      [
        "Arithmetic sequence",
        "Adds constant difference d: uₙ = u₁ + (n − 1)d and 2b = a + c"
      ],
      [
        "Geometric sequence",
        "Multiplies by constant non-zero ratio r: uₙ = u₁ rⁿ⁻¹ and b² = ac"
      ],
      [
        "Term recovery rule",
        "True for any series: u₁ = S₁ and uₙ = Sₙ − Sₙ₋₁ (n ≥ 2)"
      ],
      [
        "Infinite geometric sum",
        "When |r| < 1, rⁿ → 0 and S∞ = u₁ / (1 − r)"
      ]
    ],
    "qs": [
      {
        "q": "An arithmetic sequence has u₃ = 11 and u₈ = 31. What are d and u₁?",
        "o": [
          "d = 4 and u₁ = 3",
          "d = 5 and u₁ = 1",
          "d = 4 and u₁ = −1",
          "d = 3 and u₁ = 5"
        ],
        "a": 0,
        "e": "Subtract u₁ + 2d = 11 from u₁ + 7d = 31 to get 5d = 20, so d = 4 and u₁ = 11 − 8 = 3."
      },
      {
        "q": "How many terms are in ∑(k = 3 to 10) uₖ, and what is the exact value of ∑(k = 1 to ∞) 12(−2/3)ᵏ⁻¹?",
        "o": [
          "7 terms and S∞ = 36",
          "8 terms and S∞ = 36/5",
          "8 terms and S∞ = 36",
          "7 terms and S∞ = 36/5"
        ],
        "a": 1,
        "e": "Inclusive count is 10 − 3 + 1 = 8 terms; with u₁ = 12 and r = −2/3 (|r| < 1), S∞ = 12 / (5/3) = 36/5."
      }
    ]
  },
  "logs": {
    "title": "1A Exponents, logs & proofs [SL]",
    "words": [
      [
        "Rational exponent",
        "a^(p/q) = (q√a)ᵖ for a > 0; always take the root first"
      ],
      [
        "Logarithm equivalence",
        "y = logₐ(x) ⇔ aʸ = x with a > 0, a ≠ 1, and x > 0"
      ],
      [
        "Change of base",
        "logₐ(x) = ln(x) / ln(a), giving log_(aᵏ)(x) = (1/k) logₐ(x)"
      ],
      [
        "Extraneous root",
        "Algebraic solution rejected because it makes an original log argument ≤ 0"
      ],
      [
        "Deductive proof",
        "Strictly one-sided LHS → RHS algebra using general n ∈ ℤ, never examples"
      ]
    ],
    "qs": [
      {
        "q": "Solve log₂(x + 3) + log₂(x − 1) = 5 for real x.",
        "o": [
          "x = 5 and x = −7",
          "x = 5 only",
          "x = 7 only",
          "x = −7 only"
        ],
        "a": 1,
        "e": "Combining gives (x + 3)(x − 1) = 32 → (x + 7)(x − 5) = 0, but domain x > 1 rejects extraneous x = −7."
      },
      {
        "q": "Find the exact value of x satisfying log₄(x) + log₂(x) = 9.",
        "o": [
          "x = 16",
          "x = 32",
          "x = 64",
          "x = 512"
        ],
        "a": 2,
        "e": "Change base: log₄(x) = (1/2) log₂(x), so (3/2) log₂(x) = 9 → log₂(x) = 6 → x = 2⁶ = 64."
      }
    ]
  },
  "binomial": {
    "title": "1A Binomial theorem [SL]",
    "words": [
      [
        "Binomial coefficient",
        "nCr = n! / (r!(n − r)!) with 0! = 1 and symmetry nCr = nC(n − r)"
      ],
      [
        "Pascal's identity",
        "(n − 1)C(r − 1) + (n − 1)Cr = nCr builds every row of Pascal's triangle"
      ],
      [
        "General binomial term",
        "Tᵣ₊₁ = nCr · aⁿ⁻ʳ · bʳ using Choose, power Down, power Up (C-D-U)"
      ],
      [
        "Term independent of x",
        "Constant term found by setting the net exponent of x equal to zero"
      ],
      [
        "Coefficient vs term",
        "Coefficient is the pure numerical factor; term includes the power of x"
      ]
    ],
    "qs": [
      {
        "q": "Find the term independent of x in the expansion of (2x² − 1/x)⁶.",
        "o": [
          "−60",
          "15",
          "240",
          "60"
        ],
        "a": 3,
        "e": "Exponent of x is 12 − 3r = 0 → r = 4, giving ⁶C₄ · 2² · (−1)⁴ = 15 × 4 × 1 = 60."
      },
      {
        "q": "What is the coefficient of x³ in the expansion of (2 − 3x)⁵?",
        "o": [
          "−1080",
          "+1080",
          "−1080x³",
          "−120"
        ],
        "a": 0,
        "e": "At r = 3, ⁵C₃ · 2² · (−3)³ = 10 × 4 × (−27) = −1080; coefficient is the pure number without x³."
      }
    ]
  },
  "counting": {
    "title": "1A Counting & rational binomial [HL]",
    "words": [
      [
        "[HL] Permutation (nPr)",
        "Ordered arrangements where position matters: nPr = n! / (n − r)!"
      ],
      [
        "[HL] Combination (nCr)",
        "Unordered selections where order does not matter: nCr = nPr / r!"
      ],
      [
        "[HL] Block method",
        "Glue adjacent items into one super-item, arrange, then multiply internal permutations"
      ],
      [
        "[HL] Gap method",
        "Place unrestricted objects first, then slot 3+ separated objects into gaps"
      ],
      [
        "[HL] Generalised binomial",
        "Infinite expansion of (1 + x)^q for rational q, valid strictly for |x| < 1"
      ],
      [
        "[HL] Factor-out rule",
        "Rewrite (a + bx)^q = a^q(1 + (b/a)x)^q first; valid for |x| < |a/b|"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Seven students line up for a photo. How many ways can 3 specific students all stay completely separated?",
        "o": [
          "7! − 5! × 3! = 4320",
          "7! − 6! × 2! = 3600",
          "4! × ⁵P₃ = 1440",
          "4! × ⁵C₃ = 240"
        ],
        "a": 2,
        "e": "Complement fails for 3+ separated objects because it leaves pairs adjacent; place 4 others (4!) and slot 3 into 5 gaps (⁵P₃) = 1440."
      },
      {
        "q": "[HL] Expand (4 − x)^(−1/2) up to x² and state its strict validity interval.",
        "o": [
          "1/2 − x/16 + 3x²/256, valid for |x| < 1",
          "1/2 + x/16 + 3x²/256, valid for |x| < 4",
          "1/2 + x/8 + 3x²/128, valid for |x| < 4",
          "2 + x/16 + 3x²/256, valid for |x| < 1/4"
        ],
        "a": 1,
        "e": "Factor 4^(−1/2) = 1/2 to get (1/2)(1 − x/4)^(−1/2) = 1/2 + x/16 + 3x²/256, valid for |−x/4| < 1 ⇔ |x| < 4."
      }
    ]
  },
  "partials": {
    "title": "1A Partial fractions [HL]",
    "words": [
      [
        "[HL] Proper fraction",
        "Rational function P(x)/Q(x) with deg(P) < deg(Q); divide first if improper"
      ],
      [
        "[HL] Distinct linear",
        "Denominator (x − a)(x − b) splits into A/(x − a) + B/(x − b)"
      ],
      [
        "[HL] Repeated linear",
        "Factor (x − b)² needs BOTH B/(x − b) and C/(x − b)²"
      ],
      [
        "[HL] Irreducible quadratic",
        "Quadratic with b² − 4ac < 0 requires a linear numerator Bx + C"
      ],
      [
        "[HL] Validity intersection",
        "When expanding partial fractions via binomials, take the narrower validity range"
      ]
    ],
    "qs": [
      {
        "q": "[HL] What is the correct partial fractions template for (3x² − x + 4) / ((x + 1)(x − 1)²)?",
        "o": [
          "A/(x + 1) + B/(x − 1)²",
          "A/(x + 1) + (Bx + C)/(x − 1)²",
          "A/(x + 1) + B/(x − 1) + C/(x − 1)²",
          "1 + A/(x + 1) + B/(x − 1) + C/(x − 1)²"
        ],
        "a": 2,
        "e": "Degree 2 < 3 so it is proper, and the repeated linear factor (x − 1)² requires both single and squared denominators."
      },
      {
        "q": "[HL] Express (5x + 1) / ((x − 1)(x + 2)) in partial fractions.",
        "o": [
          "3/(x − 1) + 2/(x + 2)",
          "2/(x − 1) − 3/(x + 2)",
          "5/(x − 1) + 1/(x + 2)",
          "2/(x − 1) + 3/(x + 2)"
        ],
        "a": 3,
        "e": "Clearing denominators gives 5x + 1 ≡ A(x + 2) + B(x − 1); x = 1 gives A = 2 and x = −2 gives B = 3."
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
