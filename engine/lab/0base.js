/* ═══════════════ 실험 그림 모음 (LAB) : 틀 ═══════════════
   소단원 파일은 글과 그림 이름만 적고, 움직이는 그림은 engine/lab/*.js 의 것을 불러 쓴다.
   tools/build.mjs 가 그 소단원에서 부른 그림이 든 파일만 골라 넣는다 (LAB.이름 = … 로 만든 것).

   const SCENE_LIST = LAB.lesson([
     { t: '장면 제목', p: '큰 묶음', v: () => LAB.charges(), b: ['글', { cap: '' }, { tab: [머리, 줄들, 옵션] }, { eq: '식' }, { call: '강조' }, { means: '▶ 이 식이 말하는 것' }] },
     { t, p, derive: { title, intro, means, steps: [{ what, eq, note }] }, v },
     { mis: [{ short, q, wrong, fix, v }], label: '오해' },
     { check: [['질문', '예시 답']] },
   ]);
   글 속 {{답}} 은 앞에서부터 ① ② ③ … 번호가 저절로 붙고, {{③|답}} 처럼 적으면 학습지 번호 그대로다.
   그림 하나 = LAB.viz({ ctrl: [단추], sl: [슬라이더], draw(c, dt, now) }) : 900 × 600 자리에 그린다. */
const LAB = (function () {
  const L = { W: 900, H: 600, TAU: Math.PI * 2 };
  L.NO = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳㉑㉒㉓㉔㉕㉖㉗㉘㉙㉚㉛㉜㉝㉞㉟㊱㊲㊳㊴㊵㊶㊷㊸㊹㊺㊻㊼㊽㊾㊿';
  let scale = 1;

  /** 그림 하나. 900×600(또는 o.w × o.h) 좌표로 그리고, 자리에 맞춰 줄인다 */
  L.viz = function (o) {
    const w = o.w || L.W, hh = o.h || L.H, k = scale, cv = makeCanvas(Math.round(w * k), Math.round(hh * k));
    return { cv: cv, ctrl: o.ctrl || [], sl: o.sl || [], tick: function (dt, now) {
      const c = cv.ctx; c.clearRect(0, 0, cv.w, cv.h); c.save(); c.scale(k, k); o.draw(c, dt, now); c.restore();
    } };
  };
  L.at = function (k, fn) { const was = scale; scale = k; try { return fn(); } finally { scale = was; } };
  /** 슬라이더 · 고르기 · 단추 */
  L.sl = function (label, min, max, step, v, fmt, w) { return KIT.slider(label, min, max, step, v, fmt, w || '190px'); };
  L.seg = function (names, v, on) { return KIT.seg(names, v, on); };
  L.els = function (list) { return list.map(function (x) { return x && x.el ? x.el : x; }); };

  /* ── 장면 ── */
  function deep(x, f) {
    if (typeof x === 'string') return f(x);
    if (Array.isArray(x)) return x.map(function (y) { return deep(y, f); });
    if (x && typeof x === 'object' && !x.nodeType) { const o = {}; Object.keys(x).forEach(function (k) { o[k] = deep(x[k], f); }); return o; }
    return x;
  }
  function block(b) {
    if (typeof b === 'string') return KIT.p(b, 'ws sm');
    if (b.nodeType) return b;
    if (b.cap) return KIT.cap(b.cap);
    if (b.eq) return h('div', { class: 'lab-eq' }, (Array.isArray(b.eq) ? b.eq : [b.eq]).map(function (s) { return h('div', null, KIT.t(s)); }));
    if (b.tab) return KIT.table(b.tab[0], b.tab[1], Object.assign({ plain: false }, b.tab[2] || {}));
    if (b.call) return KIT.callout(b.call);
    if (b.good) return KIT.callout(b.good, true);
    if (b.means) return KIT.means(b.means);
    if (b.more) return h('div', { class: 'callout lab-more' }, h('b', { text: '더 알아보기 　' }), KIT.t(b.more));
    if (b.hint) return KIT.hint(b.hint);
    return null;
  }
  /** 글이 넘치면 조금씩 줄이고, 넉넉하면 조금 키운다 */
  function fitText(panel, inner, max) {
    const run = function () {
      let z = max || 1.3;
      for (; z > 0.6; z -= 0.02) { inner.style.zoom = z; if (panel.scrollHeight <= panel.clientHeight + 1 && inner.scrollWidth <= inner.clientWidth + 2) break; }
    };
    run();
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(function () { if (panel.isConnected) run(); });
  }
  function side(v, extra) {
    return h('section', { class: 'panel col fix lab-side', style: 'width:' + (v.cv.w + 4) + 'px' }, v.cv.c,
      v.ctrl.length ? h('div', { class: 'ctrl lab-ctrl' }, L.els(v.ctrl)) : null,
      v.sl.length ? h('div', { class: 'lab-sl' }, L.els(v.sl)) : null, extra || null);
  }
  function concept(root, s) {
    const v = s.v ? s.v() : null;
    const inner = h('div', { class: 'col lab-text' + (s.gap ? '' : ''), style: s.gap ? 'gap:' + s.gap + 'px' : null }, s.b.map(block));
    const right = h('section', { class: 'panel fill pad lab-right' }, inner);
    root.append(h('div', { class: 'row', style: 'height:100%;gap:22px' }, v ? side(v) : null, right));
    fitText(right, inner);
    return v ? { tick: v.tick } : {};
  }
  function wide(root, s) {
    const inner = h('div', { class: s.w2 ? 'lab-two' : 'col lab-text' }, s.w2 ? s.w2.map(function (col) { return h('div', { class: 'col lab-text' }, col.map(block)); }) : s.wide.map(block));
    const p = h('section', { class: 'panel fill pad lab-right' }, inner);
    root.append(h('div', { class: 'row', style: 'height:100%' }, p));
    fitText(p, inner, 1.45);
    return {};
  }
  function derive(root, s) {
    const d = s.derive, v = L.at(d.scale || 0.86, s.v), st = KIT.steps(d.steps, { cols: d.cols || 1 });
    const inner = h('div', { class: 'col', style: 'gap:12px' }, KIT.cap('공식 유도 ─ ' + d.title), d.intro ? KIT.p(d.intro, 'ws sm', 'font-size:26px') : null, st.el);
    const right = h('section', { class: 'panel col fill pad lab-right', style: 'gap:12px' }, h('div', { class: 'fill lab-fit' }, inner), st.buttons);
    root.append(h('div', { class: 'row', style: 'height:100%;gap:22px' }, side(v, d.means ? h('div', { class: 'lab-means' }, KIT.means(d.means, 'font-size:25px')) : null), right));
    fitText(right.firstChild, inner, 1.25);
    return { tick: v.tick };
  }
  function mis(root, s) {
    const label = s.label || '오해', vis = s.mis.map(function (m) { return m.v ? L.at(m.scale || 0.8, m.v) : null; });
    const no = function (i) { return label + ' ' + (i + (s.start || 1)); };
    let which = 0;
    const box = h('section', { class: 'panel pad fill lab-right' }), body = h('div', { class: 'row', style: 'gap:20px;flex:1;min-height:0' }, box);
    const tabs = s.mis.length > 1 ? KIT.tabs(s.mis.map(function (m, i) { return no(i) + ' · ' + m.short; }), function (i) { which = i; render(); }) : null;
    function render() {
      if (tabs) KIT.select(tabs, which);
      const m = s.mis[which], lines = [];
      const rows = m.fix ? [['오해', m.wrong], ['바로잡기', m.fix]] : [['틀린 생각', m.wrong], ['왜 틀렸나', m.why], ['올바른 이해', m.right]];
      const inner = h('div', { class: 'col', style: 'gap:0' }, KIT.cap(no(which)), h('p', { class: 'big-q', style: 'font-size:44px;margin:6px 0 16px', text: m.q }),
        rows.map(function (r, i) { const l = h('div', { class: 'mis-line' + (i ? '' : ' on') }, h('b', { text: r[0] }), h('span', { class: 'body' }, KIT.t(r[1]))); lines.push(l); return l; }),
        h('div', { class: 'row', style: 'margin-top:14px;gap:14px' },
          KIT.btn('다음 줄 보기', function () { const n = lines.filter(function (l) { return l.classList.contains('on'); }).length; if (n < lines.length) lines[n].classList.add('on'); }, true),
          KIT.btn('다시 가리기', function () { lines.forEach(function (l, i) { l.classList.toggle('on', i === 0); }); })));
      box.replaceChildren(inner);
      while (body.children.length > 1) body.lastChild.remove();
      if (vis[which]) body.append(side(vis[which]));
      fitText(box, inner, 1.25);
    }
    root.append(h('div', { class: 'col', style: 'height:100%;gap:14px' }, tabs ? KIT.tabBar(tabs) : null, body));
    render();
    return { annoKey: function () { return 'mis:' + which; }, tick: function (dt, now) { if (vis[which]) vis[which].tick(dt, now); } };
  }
  L.lesson = function (list) {
    let n = 0;
    // 학습지 번호(①…)를 적은 소단원에서는 내가 더한 빈칸에 ㉠ ㉡ … 을 붙여 서로 섞이지 않게 한다
    const NO = /\{\{[①-⑳㉑-㉟㊱-㊿]\|/.test(JSON.stringify(list)) ? '㉠㉡㉢㉣㉤㉥㉦㉧㉨㉩㉪㉫㉬㉭㉮㉯㉰㉱㉲㉳㉴㉵㉶㉷㉸㉹㉺㉻' : L.NO;
    const f = function (s) { return s.replace(/\{\{((?:\[\[[^\]]*\]\]|[^{}|]|[\^_]\{[^{}]*\})+)\}\}/g, function (m, a) { return '{{' + NO[n++ % NO.length] + '|' + a + '}}'; }); };
    return list.map(function (s0, i) {
      const s = {}; Object.keys(s0).forEach(function (k) { s[k] = k === 'v' ? s0[k] : deep(s0[k], f); });
      const kind = s.mis ? 'mis' : s.check ? 'check' : s.derive ? 'derive' : s.wide || s.w2 ? 'wide' : 'concept';
      const title = s.t || (s.mis ? '자주 하는 오해' : s.check ? '스스로 점검하기' : s.derive ? s.derive.title : '');
      return { id: s.id || kind[0] + (i + 1), part: s.p || title, title: title, ws: '', make: function (root) {
        if (s.check) { KIT.check(root, s.check.map(function (q) { return { q: q[0], a: q[1] }; }), { title: title, lead: s.lead }); const pn = root.firstChild, kids = [].slice.call(pn.children, 0, -1); pn.classList.add('lab-right'); const re = function () { for (let z = 1.2; z > 0.6; z -= 0.02) { kids.forEach(function (k) { k.style.zoom = z; }); if (pn.scrollHeight <= pn.clientHeight + 1) break; } }; pn.addEventListener('click', function () { setTimeout(re, 0); }); re(); return {}; }
        return { mis: mis, derive: derive, wide: wide, concept: concept }[kind](root, s);
      } };
    });
  };

  /* ── 그리기 도구 ── */
  L.say = function (c, s, x, y, o) { txt(c, s, x, y, Object.assign({ size: 22, weight: 600, color: COL['ink-2'] }, o || {})); };
  /** 눈금 있는 그래프. b = { x, y, w, h, x0, x1, y0, y1, xl, yl, xt: [눈금], yt, grid } → X(v) · Y(v) · fn · pts · area · dot */
  L.graph = function (c, b) {
    const X = function (v) { return b.x + (v - b.x0) / (b.x1 - b.x0) * b.w; }, Y = function (v) { return b.y + b.h - (v - b.y0) / (b.y1 - b.y0) * b.h; };
    const ax = b.y0 < 0 && b.y1 > 0 ? Y(0) : b.y + b.h, ay = b.x0 < 0 && b.x1 > 0 ? X(0) : b.x;
    c.lineWidth = 1.5; c.strokeStyle = COL.grid;
    (b.xt || []).forEach(function (v) { c.beginPath(); c.moveTo(X(v), b.y); c.lineTo(X(v), b.y + b.h); c.stroke(); txt(c, b.xf ? b.xf(v) : KIT.fmt(v, 2), X(v), b.y + b.h + 18, { size: 18, align: 'center', color: COL.muted }); });
    (b.yt || []).forEach(function (v) { c.beginPath(); c.moveTo(b.x, Y(v)); c.lineTo(b.x + b.w, Y(v)); c.stroke(); txt(c, b.yf ? b.yf(v) : KIT.fmt(v, 2), b.x - 10, Y(v), { size: 18, align: 'right', color: COL.muted }); });
    arrow(c, b.x, ax, b.x + b.w + 18, ax, { width: 3, head: 13, color: COL['ink-2'] });
    arrow(c, ay, b.y + b.h, ay, b.y - 16, { width: 3, head: 13, color: COL['ink-2'] });
    if (b.xl) txt(c, b.xl, b.x + b.w + 16, ax - 20, { size: 21, weight: 600, align: 'right', color: COL.muted, halo: true });
    if (b.yl) txt(c, b.yl, ay + 14, b.y - 12, { size: 21, weight: 600, color: COL.muted, halo: true });
    const g = { X: X, Y: Y, b: b,
      pts: function (p, color, w, dash) { if (dash) c.setLineDash(dash); KIT.line(c, p.map(function (q) { return [X(q[0]), Y(q[1])]; }), color, w || 5); c.setLineDash([]); },
      fn: function (f, a, z, color, w, dash, n) { const p = []; n = n || 160; for (let i = 0; i <= n; i++) { const u = a + (z - a) * i / n, v = f(u); if (isFinite(v)) p.push([u, clamp(v, b.y0 - (b.y1 - b.y0) * 0.03, b.y1 + (b.y1 - b.y0) * 0.03)]); } if (p.length > 1) g.pts(p, color, w, dash); },
      area: function (f, a, z, color) { c.fillStyle = color; c.beginPath(); c.moveTo(X(a), Y(0)); for (let i = 0; i <= 80; i++) { const u = a + (z - a) * i / 80; c.lineTo(X(u), Y(f(u))); } c.lineTo(X(z), Y(0)); c.closePath(); c.fill(); },
      dot: function (u, v, color, r) { dot(c, X(u), Y(v), r || 9, color); } };
    return g;
  };
  /** 전하 (+ / −) */
  L.charge = function (c, x, y, r, s, label) {
    const col = s > 0 ? COL.heat : s < 0 ? COL.cold : COL.muted;
    dot(c, x, y, r, col); c.strokeStyle = COL.panel; c.lineWidth = Math.max(3, r / 6); c.lineCap = 'round';
    if (s) { c.beginPath(); c.moveTo(x - r * 0.48, y); c.lineTo(x + r * 0.48, y); if (s > 0) { c.moveTo(x, y - r * 0.48); c.lineTo(x, y + r * 0.48); } c.stroke(); }
    if (label) txt(c, label, x, y + r + 22, { size: 22, weight: 700, align: 'center', color: col, halo: true });
  };
  /** 세로 막대 : v / max 만큼 */
  L.bar = function (c, x, y0, w, H, frac, color, name, val) {
    c.fillStyle = COL['panel-2']; rrect(c, x, y0 - H, w, H, 8); c.fill(); c.strokeStyle = COL.line; c.lineWidth = 2; c.stroke();
    const f = clamp(frac, 0, 1); if (f > 0.004) { c.fillStyle = color; rrect(c, x, y0 - H * f, w, H * f, 8); c.fill(); }
    if (name) txt(c, name, x + w / 2, y0 + 20, { size: 20, weight: 600, align: 'center', color: COL['ink-2'] });
    if (val) txt(c, val, x + w / 2, y0 - H * f - 16, { size: 20, weight: 700, align: 'center', color: color, halo: true });
  };
  /** 구불구불한 빛 알갱이(광자) : (x1,y1) → (x2,y2) */
  L.photon = function (c, x1, y1, x2, y2, color, o) {
    o = o || {}; const d = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), lam = o.lam || 26, amp = o.amp || 9, p = [];
    c.save(); c.translate(x1, y1); c.rotate(a);
    for (let s = 0; s <= d - 16; s += 2) p.push([s, amp * Math.sin(L.TAU * (s / lam - (o.ph || 0))) * Math.min(1, s / 14, (d - 16 - s) / 14 + 0.05)]);
    if (p.length > 1) KIT.line(c, p, color, o.w || 4); arrow(c, d - 18, 0, d, 0, { width: o.w || 4, head: 15, color: color }); c.restore();
  };
  L.wall = function (c, x, y, w, hh) { c.fillStyle = COL.line; c.fillRect(x, y, w, hh); };
  /** 되풀이 : t 를 0~T 로 */
  L.clock = function () { let t = 0, on = true; return { step: function (dt) { if (on) t += dt; return t; }, get: function () { return t; }, set: function (v) { t = v; }, play: function (v) { on = v; }, on: function () { return on; } }; };
  /** [다시] · [멈춤] 단추 */
  L.again = function (ck, label) { return KIT.btn(label || '처음부터', function () { ck.set(0); ck.play(true); }); };
  L.pause = function (ck) { const b = h('button', { class: 'btn small', type: 'button', text: '멈춤', onclick: function () { ck.play(!ck.on()); setText(b, ck.on() ? '멈춤' : '계속'); } }); return b; };
  /** 늘 같은 무작위 수 (그림이 떨리지 않게) */
  L.rnd = function (seed) { let s = seed * 9301 + 49297; return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; };
  return L;
}());
