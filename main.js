(function () {
  var h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;

  // ============ ЎЗГАРТИРИШ УЧУН ШУ ЕРДА ============
  var NAME = 'Гўзал';
  var SIGN = 'Самимий ҳурмат ила';
  var PARAGRAPHS = [
    'Аввало, “безовта қилманг” деган сўзларингни эшитдим ва уларни чин дилдан ҳурмат қиламан. Шунинг учун бу хатда на савол, на талаб, на шошилинчлик бор.',
    'Фақат бир нарсани айтмоқчи эдим: сен менга ёқасан. Табассумингда, гапириш оҳангингда, ўзингни тутишингда шундай тинчлик борки, уни унутиб бўлмайди.',
    'Жавоб ёзишинг шарт эмас. Агар бир кун гаплашгинг келса, мен шу ердаман.',
    'Ўзингни асра. Кулиб юр — бу сенга жуда ярашади.'
  ];
  var TRAITS_TITLE = 'Сендаги ёқимли нарсалар';
  var TRAITS = [
    ['Табассум', 'кунни ёритадиган, сокин ва самимий'],
    ['Тинчлик', 'ёнингда шошилмасдан нафас олиш мумкин'],
    ['Ибо', 'ўзингни тутишингда ҳамиша нозиклик бор'],
    ['Нур', 'ҳатто оддий кунни ҳам ўзгача қилиб юборасан']
  ];
  var PHOTOS = [
    { src: 'img/4.jpg', cap: 'Ёқимли кулги', r: '-3deg', q: 'Баъзи табассумлар бутун кунни ёритади. Сеники — худди шундай.' },
    { src: 'img/1.jpg', cap: 'Қор устидаги табассум', r: '2.5deg', q: 'Қор эрийди, аммо шундай кулги хотирада қолади.' },
    { src: 'img/2.jpg', cap: 'Сокин лаҳза', r: '-2deg', q: 'Миллий либосда — ўзгача нафосат.' },
    { src: 'img/3.jpg', cap: 'Хаёл суриб…', r: '3deg', bw: true, q: 'Баъзан сукут ҳам энг гўзал гап бўлади.' }
  ];
  var WISH_TITLE = 'Сенга тилакларим';
  var WISHES = [
    'Ўқишларингда ва ишларингда омад',
    'Совуқ кунларда ҳам кўнглинг илиқ бўлсин',
    'Яқинларинг доим соғ-омон бўлсин',
    'Барча орзуларинг ушалсин',
    'Ҳар куни бир марта чин кўнгилдан кулгин'
  ];
  var FIELD_TEXT = ['Лола — баҳорнинг биринчи хабарчиси.', 'Қиш қанчалик узун бўлмасин, баҳор албатта келади.'];
  var FINAL_TEXT = 'Бу хатга жавоб шарт эмас. Ўқиганинг учун катта раҳмат.';
  // ================================================

  /* ---------- Lola (tulip) ---------- */
  function Tulip(p) {
    var c1 = p.c1 || '#e8506c', c2 = p.c2 || '#a3153a', back = p.back || '#7d1230';
    var id = 'g' + (p.id || 0);
    return h('svg', { className: 'tulip ' + (p.cls || ''), viewBox: '0 0 120 210', style: p.style },
      h('defs', null,
        h('linearGradient', { id: id, x1: 0, y1: 0, x2: 0, y2: 1 },
          h('stop', { offset: '0', stopColor: c1 }), h('stop', { offset: '1', stopColor: c2 })),
        h('linearGradient', { id: id + 's', x1: 0, y1: 0, x2: 0, y2: 1 },
          h('stop', { offset: '0', stopColor: '#6fae6b' }), h('stop', { offset: '1', stopColor: '#2f6b3d' }))
      ),
      h('g', { className: 'stem' },
        h('path', { d: 'M60 100 C61 140 58 170 60 208', stroke: 'url(#' + id + 's)', strokeWidth: 5, fill: 'none', strokeLinecap: 'round' }),
        h('path', { className: 'leaf l1', d: 'M60 205 C28 188 24 146 38 124 C52 146 58 172 60 205Z', fill: 'url(#' + id + 's)' }),
        h('path', { className: 'leaf l2', d: 'M60 195 C90 180 96 148 86 130 C70 150 62 170 60 195Z', fill: 'url(#' + id + 's)', opacity: .9 })
      ),
      h('g', { className: 'bloom' },
        h('path', { d: 'M60 104 C22 104 14 62 20 24 C36 38 46 34 60 14 C74 34 84 38 100 24 C106 62 98 104 60 104Z', fill: back }),
        h('path', { className: 'front', d: 'M60 104 C30 104 28 66 34 36 C46 46 54 38 60 20 C66 38 74 46 86 36 C92 66 90 104 60 104Z', fill: 'url(#' + id + ')' }),
        p.text ? h('text', {
          x: 60, y: 78, textAnchor: 'middle', className: 'tulip-text', transform: 'rotate(-5 60 78)'
        }, p.text) : null
      )
    );
  }

  /* ---------- qizil mayda kukun (canvas) ---------- */
  function Dust(props) {
    var ref = useRef(null);
    useEffect(function () {
      var cv = ref.current, ctx = cv.getContext('2d');
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, parts = [], boost = 0, raf, t = 0;
      function resize() {
        W = window.innerWidth; H = window.innerHeight;
        cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function ambient() {
        return {
          x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 1.8,
          vy: 0.12 + Math.random() * 0.45, ph: Math.random() * 6.28, sp: 0.4 + Math.random(),
          a: 0.25 + Math.random() * 0.6, life: -1
        };
      }
      function burst(x, y, n, power) {
        for (var i = 0; i < n; i++) {
          var an = Math.random() * 6.28, v = (0.6 + Math.random() * 2.6) * power;
          parts.push({
            x: x, y: y, r: 0.8 + Math.random() * 2, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 0.6,
            a: 0.9, life: 1, decay: 0.008 + Math.random() * 0.014, ph: 0, sp: 1
          });
        }
      }
      resize();
      if (!props.front) for (var i = 0; i < (W < 500 ? 90 : 160); i++) parts.push(ambient());
      function onBurst(e) {
        var d = e.detail || {};
        if (props.front && !d.front) return;
        if (!props.front && d.front) return;
        burst(d.x == null ? W / 2 : d.x, d.y == null ? H / 2 : d.y, d.n || 40, d.power || 1);
        if (d.boost) boost = d.boost;
      }
      window.addEventListener('dust-burst', onBurst);
      window.addEventListener('resize', resize);
      function frame() {
        t += 0.016;
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        if (boost > 0) boost -= 0.012;
        for (var i = parts.length - 1; i >= 0; i--) {
          var q = parts[i], al;
          if (q.life >= 0) {
            q.x += q.vx; q.y += q.vy; q.vx *= 0.985; q.vy = q.vy * 0.985 + 0.012; q.life -= q.decay;
            if (q.life <= 0) { parts.splice(i, 1); continue; }
            al = q.a * q.life;
          } else {
            q.y -= q.vy * (1 + boost * 5); q.x += Math.sin(t * q.sp + q.ph) * 0.35;
            if (q.y < -5) { q.y = H + 5; q.x = Math.random() * W; }
            al = q.a * (0.55 + 0.45 * Math.sin(t * 1.6 * q.sp + q.ph));
          }
          ctx.beginPath();
          ctx.fillStyle = 'rgba(' + (q.life >= 0 ? '255,70,95' : '230,40,70') + ',' + al.toFixed(3) + ')';
          ctx.arc(q.x, q.y, q.r, 0, 6.283);
          ctx.fill();
          if (q.r > 1.4) {
            ctx.fillStyle = 'rgba(255,60,90,' + (al * 0.18).toFixed(3) + ')';
            ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 3, 0, 6.283); ctx.fill();
          }
        }
        raf = requestAnimationFrame(frame);
      }
      frame();
      return function () {
        cancelAnimationFrame(raf);
        window.removeEventListener('dust-burst', onBurst);
        window.removeEventListener('resize', resize);
      };
    }, []);
    return h('canvas', { ref: ref, className: props.front ? 'dust front' : 'dust' });
  }

  function Petals() {
    var items = [];
    for (var i = 0; i < 10; i++) {
      items.push(h('i', {
        key: i, className: 'petal',
        style: {
          left: (Math.random() * 100) + '%', '--dx': (Math.random() * 120 - 60) + 'px',
          animationDuration: (9 + Math.random() * 9) + 's', animationDelay: (-Math.random() * 14) + 's'
        }
      }));
    }
    return h('div', { className: 'petals' }, items);
  }

  function Reveal(props) {
    var ref = useRef(null);
    var st = useState(false), shown = st[0], setShown = st[1];
    useEffect(function () {
      var el = ref.current;
      if (!el) return;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { setShown(true); io.disconnect(); } });
      }, { root: props.root || null, threshold: 0.2 });
      io.observe(el);
      return function () { io.disconnect(); };
    }, []);
    return h(props.tag || 'div', {
      ref: ref, className: props.className + (shown ? ' show' : ''), style: props.style
    }, props.children);
  }

  function Ornament(p) {
    return h(Reveal, { className: 'orn', root: p.root },
      h('span', null), h(Tulip, { id: 'o' + p.k, cls: 'mini', c1: '#d9506a', c2: '#a3153a' }), h('span', null));
  }

  function Paper() {
    var paperRef = useRef(null);
    var st = useState(null), root = st[0], setRoot = st[1];
    useEffect(function () { setRoot(paperRef.current); }, []);
    var k = [];

    k.push(h(Reveal, { key: 'g', className: 'greet', root: root }, NAME + ','));
    PARAGRAPHS.forEach(function (t, i) { k.push(h(Reveal, { key: 'p' + i, tag: 'p', className: 'para', root: root }, t)); });
    k.push(h(Reveal, { key: 's', className: 'sign', root: root }, SIGN));

    k.push(h(Ornament, { key: 'o1', k: 1, root: root }));
    k.push(h(Reveal, { key: 'tt', tag: 'h2', className: 'sec', root: root }, TRAITS_TITLE));
    TRAITS.forEach(function (t, i) {
      k.push(h(Reveal, { key: 'tr' + i, className: 'trait', root: root },
        h('b', null, t[0]), h('span', null, t[1])));
    });

    k.push(h(Ornament, { key: 'o2', k: 2, root: root }));
    PHOTOS.forEach(function (p, i) {
      k.push(h('div', { key: 'ph' + i, className: 'gal-item' },
        h(Reveal, { className: 'polaroid' + (p.bw ? ' bw' : ''), root: root, style: { '--r': p.r } },
          h('img', { src: p.src, alt: '', loading: 'lazy' }), h('p', null, p.cap)),
        h(Reveal, { tag: 'p', className: 'quote', root: root }, p.q)));
    });

    k.push(h(Ornament, { key: 'o3', k: 3, root: root }));
    k.push(h(Reveal, { key: 'wt', tag: 'h2', className: 'sec', root: root }, WISH_TITLE));
    WISHES.forEach(function (w, i) {
      k.push(h(Reveal, { key: 'w' + i, className: 'wish', root: root }, h('i', null, '✿'), h('span', null, w)));
    });

    // lola maydoni
    var cols = [['#e8506c', '#a3153a'], ['#f07a8e', '#c22b50'], ['#e8506c', '#a3153a'], ['#ff8fa3', '#d03a5c'], ['#e8506c', '#a3153a']];
    k.push(h(Reveal, { key: 'field', className: 'field', root: root },
      cols.map(function (c, i) {
        return h(Tulip, {
          key: i, id: 'f' + i, c1: c[0], c2: c[1],
          style: { '--d': (i * 0.35) + 's', '--h': (64 + (i % 3) * 14) + 'px' }, cls: 'ft'
        });
      })));
    FIELD_TEXT.forEach(function (t, i) { k.push(h(Reveal, { key: 'ft' + i, tag: 'p', className: 'quote big', root: root }, t)); });
    k.push(h(Reveal, { key: 'fin', tag: 'p', className: 'end', root: root }, FINAL_TEXT));
    k.push(h('button', {
      key: 'up', className: 'up',
      onClick: function () { paperRef.current.scrollTo({ top: 0, behavior: 'smooth' }); }
    }, 'Бошидан ўқиш ↑'));

    return h('div', { className: 'paper-wrap' },
      h('div', {
        className: 'paper', ref: paperRef,
        onPointerDown: function (e) {
          window.dispatchEvent(new CustomEvent('dust-burst', { detail: { x: e.clientX, y: e.clientY, n: 26, power: 0.9, front: true } }));
        }
      }, k));
  }

  function App() {
    var s = useState(0), stage = s[0], setStage = s[1];
    var m = useState(true), musicOn = m[0], setMusicOn = m[1];
    var audio = useRef(document.getElementById('music'));

    function openIt() {
      if (stage !== 0) return;
      setStage(1);
      var a = audio.current;
      if (a) { a.volume = 0.7; a.play().catch(function () {}); }
      var cx = window.innerWidth / 2, cy = window.innerHeight * 0.6;
      window.dispatchEvent(new CustomEvent('dust-burst', { detail: { x: cx, y: cy, n: 90, power: 1.6, boost: 1.2 } }));
      setTimeout(function () {
        window.dispatchEvent(new CustomEvent('dust-burst', { detail: { x: cx, y: cy, n: 60, power: 1.2, front: true } }));
        setStage(2);
      }, 1900);
    }
    function toggleMusic(e) {
      e.stopPropagation();
      var a = audio.current; if (!a) return;
      if (musicOn) { a.pause(); } else { a.play().catch(function () {}); }
      setMusicOn(!musicOn);
    }

    return h('div', null,
      h(Dust, null),
      h(Petals),
      h('div', { className: 'scene' + (stage === 2 ? ' gone' : '') },
        h(Tulip, { id: 'main', cls: 'hero', text: NAME + 'га' }),
        h('div', { className: 'envelope' + (stage ? ' open' : ''), onClick: openIt },
          h('div', { className: 'env-back' }),
          h('div', { className: 'env-front' }),
          h('div', { className: 'env-flap' }),
          h('div', { className: 'seal' }, '❦')
        ),
        h('div', { className: 'hint', style: { visibility: stage ? 'hidden' : 'visible' } }, 'ОЧИШ УЧУН БОСИНГ')
      ),
      stage === 2 ? h(Paper) : null,
      h(Dust, { front: true }),
      stage > 0 ? h('button', {
        className: 'music-btn' + (musicOn ? '' : ' off'), onClick: toggleMusic, 'aria-label': 'Мусиқа'
      }, musicOn ? '♪' : '✕') : null
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
