/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Skewed Expectations!",
    "words": [
      [
        "[HL] Topic 3B scope",
        "HL-only AHL 3.12–3.18 turning 3D geometry into exact vector algebra"
      ],
      [
        "[HL] Skew lines",
        "Non-parallel, non-intersecting 3D lines tested using distinct parameters lambda and mu"
      ],
      [
        "[HL] j-cofactor sign",
        "3×3 cross product determinant alternates + − +, keeping minus on j"
      ],
      [
        "[HL] Unscaled area rule",
        "Never simplify AB × AC before taking its magnitude for area"
      ],
      [
        "[HL] Line-plane angle",
        "Complement of the normal angle (90° − θ), so always use arcsin"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Why must you use arcsin(|b · n| / (|b||n|)) instead of arccos to find the acute angle between a line and a plane?",
        "o": [
          "Because dot products are always negative for planes",
          "Because arccos gives the angle with the plane normal, and the line-plane angle is its 90° complement",
          "Because sin α is always larger than cos α",
          "Because cross products cannot be used with lines"
        ],
        "a": 1,
        "e": "Comparing line direction b with plane normal n via arccos gives angle θ with the normal; the acute angle α with the plane is 90° − θ, so sin α = cos θ."
      },
      {
        "q": "[HL] What goes wrong if you use the same parameter λ in both lines a₁ + λb₁ = a₂ + λb₂ when testing whether two 3D lines intersect?",
        "o": [
          "It checks only whether two objects arrive at the same point at the same parameter value (collision)",
          "It forces the two lines to become parallel",
          "It eliminates the z-coordinate automatically",
          "It converts both lines into Cartesian planes"
        ],
        "a": 0,
        "e": "Two distinct lines require two distinct parameters λ and μ to test geometric intersection; reusing λ tests only for simultaneous collision."
      }
    ]
  },
  "vectors": {
    "title": "3B Vectors & dot product [HL]",
    "words": [
      [
        "[HL] Displacement vector",
        "Vector AB = b − a from A to B, computed head minus tail"
      ],
      [
        "[HL] Unit vector",
        "Vector v / |v| with magnitude 1 in the direction of non-zero v"
      ],
      [
        "[HL] Collinear points",
        "Points on one line: show AB = kAC plus a shared point"
      ],
      [
        "[HL] Scalar (dot) product",
        "Real number v·w = v₁w₁ + v₂w₂ + v₃w₃ = |v||w| cos θ"
      ],
      [
        "[HL] Perpendicular test",
        "Non-zero vectors v and w are perpendicular iff v·w = 0"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Given A(1, −1, 2), B(3, 1, 1), and C(k, 2, 4), what exact value of k makes AB perpendicular to AC?",
        "o": [
          "k = 1",
          "k = 3",
          "k = −1",
          "k = −3"
        ],
        "a": 2,
        "e": "AB = (2, 2, −1) and AC = (k − 1, 3, 2). Setting AB · AC = 0 gives 2(k − 1) + 6 − 2 = 2k + 2 = 0, so k = −1."
      },
      {
        "q": "[HL] To compute the interior angle at vertex B of triangle ABC using the dot product, which pair of vectors must you place tail-to-tail?",
        "o": [
          "AB and BC",
          "BA and BC",
          "AB and AC",
          "OA and OC"
        ],
        "a": 1,
        "e": "Both vectors must point OUT of vertex B (tail-to-tail): use BA and BC, not AB and BC."
      }
    ]
  },
  "lines": {
    "title": "3B 3D lines & skew test [HL]",
    "words": [
      [
        "[HL] Vector line equation",
        "r = a + λb using position vector a and non-zero direction b"
      ],
      [
        "[HL] Cartesian line form",
        "(x−a₁)/b₁ = (y−a₂)/b₂ = (z−a₃)/b₃ with +1 variable coefficients"
      ],
      [
        "[HL] Skew lines",
        "Non-parallel, non-intersecting 3D lines whose third coordinate check yields a contradiction"
      ],
      [
        "[HL] Collision vs crossing",
        "Paths cross when r₁(t₁) = r₂(t₂); particles collide only if t₁ = t₂"
      ],
      [
        "[HL] Closest approach",
        "Relative displacement perpendicular to relative velocity: d(t)·(v₂ − v₁) = 0"
      ]
    ],
    "qs": [
      {
        "q": "[HL] What is a valid direction vector for the 3D line (2x − 4)/3 = (5 − y)/2 = z?",
        "o": [
          "(3, 2, 1)",
          "(3, −2, 1)",
          "(3, −4, 2)",
          "(2, −1, 1)"
        ],
        "a": 2,
        "e": "Rewrite with +1 coefficients: (x − 2)/(3/2) = (y − 5)/(−2) = (z − 0)/1, giving direction (3/2, −2, 1) or scaled (3, −4, 2)."
      },
      {
        "q": "[HL] Lines L₁: r = (1, 2, 0) + λ(2, −1, 3) and L₂: r = (4, 0, 5) + μ(1, −1, 2) are non-parallel. How are they classified?",
        "o": [
          "Skew lines",
          "Parallel and distinct",
          "Coincident lines",
          "Intersecting at (3, 1, 3)"
        ],
        "a": 3,
        "e": "Equating x and y gives λ = 1 and μ = −1. Checking z gives 3(1) = 3 and 5 + 2(−1) = 3, so they intersect at (3, 1, 3)."
      }
    ]
  },
  "cross": {
    "title": "3B Cross product & planes [HL]",
    "words": [
      [
        "[HL] Vector (cross) product",
        "Outputs a 3D vector v × w perpendicular to both v and w"
      ],
      [
        "[HL] Anti-commutative",
        "Swapping cross product order reverses direction: w × v = −(v × w)"
      ],
      [
        "[HL] Triangle area",
        "Half the magnitude of the unscaled cross product: ½|AB × AC|"
      ],
      [
        "[HL] Plane normal vector",
        "Non-zero vector n = (a,b,c) perpendicular to plane ax+by+cz = d"
      ],
      [
        "[HL] Coplanar test",
        "Three vectors lie in one plane iff scalar triple product u·(v×w) = 0"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Given u = (2, −1, 3) and v = (1, 4, −2), what is u × v?",
        "o": [
          "(−10, −7, 9)",
          "(−10, 7, 9)",
          "(10, −7, −9)",
          "(−10, 7, −9)"
        ],
        "a": 1,
        "e": "x = (−1)(−2) − 3(4) = −10, y = 3(1) − 2(−2) = 7 (keeping the −j cofactor sign!), z = 2(4) − (−1)(1) = 9. Dot checks confirm both are 0."
      },
      {
        "q": "[HL] If AB × AC = (2, 4, 4), what is the exact area of triangle ABC?",
        "o": [
          "3",
          "6",
          "1.5",
          "9"
        ],
        "a": 0,
        "e": "Never rescale before taking an area: Area = ½|(2, 4, 4)| = ½√(4 + 16 + 16) = ½(6) = 3."
      }
    ]
  },
  "angles": {
    "title": "3B Angles & 3 planes [HL]",
    "words": [
      [
        "[HL] Line-plane acute angle",
        "sin α = |b·n| / (|b||n|), complementary to the normal angle θ"
      ],
      [
        "[HL] Dihedral angle",
        "Acute angle between two planes: cos φ = |n₁·n₂| / (|n₁||n₂|)"
      ],
      [
        "[HL] Plane intersection line",
        "Direction b = n₁ × n₂ perpendicular to both plane normals"
      ],
      [
        "[HL] Sheaf of planes",
        "Consistent 3-plane system sharing one common line like open book pages"
      ],
      [
        "[HL] Triangular prism",
        "Inconsistent 3-plane system with non-parallel normals and three parallel intersection lines"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Find the exact value of sin α where α is the acute angle between L: r = (1, 0, 2) + λ(2, −1, 2) and Π: 2x + 3y + 6z = 27.",
        "o": [
          "5 / 21",
          "13 / 21",
          "13 / 9",
          "7 / 21"
        ],
        "a": 1,
        "e": "With b = (2, −1, 2) (|b| = 3) and n = (2, 3, 6) (|n| = 7), b · n = 4 − 3 + 12 = 13, so sin α = 13 / (3 × 7) = 13/21."
      },
      {
        "q": "[HL] A 3×3 system of three planes row-reduces to a last row [0  0  0 | 5], and no two plane normals are scalar multiples. What is the geometric configuration?",
        "o": [
          "A unique point of intersection",
          "A sheaf of planes meeting in a line",
          "Two parallel planes cut by a third plane",
          "A triangular prism"
        ],
        "a": 3,
        "e": "The row [0 0 0 | 5] means no solution (inconsistent), and since no two normals are parallel, the three planes form a triangular prism."
      }
    ]
  },
  "distances": {
    "title": "3B Shortest distances [HL]",
    "words": [
      [
        "[HL] Point-to-plane distance",
        "D = |ax₀+by₀+cz₀−d| / |n|; always divide by normal magnitude |n|"
      ],
      [
        "[HL] Foot of perpendicular",
        "Closest point F on plane or line via r = p+tn or PF·b = 0"
      ],
      [
        "[HL] Reflection formula",
        "Mirror image P' across a plane or line satisfies OP' = 2OF − OP"
      ],
      [
        "[HL] Parallel plane spacing",
        "Match coefficients (a,b,c) first, then compute D = |d₁ − d₂| / |n|"
      ],
      [
        "[HL] Skew-line distance",
        "Projection onto unit common normal: D = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|"
      ]
    ],
    "qs": [
      {
        "q": "[HL] What is the exact shortest perpendicular distance between the parallel planes 2x − y + 2z = 5 and 4x − 2y + 4z = 16?",
        "o": [
          "1",
          "11 / 3",
          "3",
          "11 / 6"
        ],
        "a": 0,
        "e": "Scale the second plane by 1/2 so both share normal (2, −1, 2): 2x − y + 2z = 8. Then D = |8 − 5| / √(4 + 1 + 4) = 3/3 = 1."
      },
      {
        "q": "[HL] Point P(5, 2, −1) has foot of perpendicular F(3, 1, 1) on plane 2x + y − 2z = 5. What are the coordinates of the reflection P'?",
        "o": [
          "(4, 1.5, 0)",
          "(1, 0, 3)",
          "(2, 1, −2)",
          "(7, 3, −3)"
        ],
        "a": 1,
        "e": "Using OP' = 2OF − OP gives 2(3, 1, 1) − (5, 2, −1) = (6 − 5, 2 − 2, 2 + 1) = (1, 0, 3)."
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
