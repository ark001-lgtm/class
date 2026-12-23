/* ═══════════════ 실험 그림 : 수학 도구 · 에너지 · 회전 ═══════════════ */
/** 벡터의 성분 */
LAB.comp = function () {
  const A = LAB.sl('크기 A', 1, 10, 0.5, 8, function (v) { return KIT.fmt(v, 1); }), t = LAB.sl('x축과 이루는 각 θ', 0, 180, 5, 35, function (v) { return v + '°'; });
  return LAB.viz({ sl: [A, t], draw: function (c) {
    const th = t.get() * Math.PI / 180, k = 38, x0 = 450, y0 = 460, ax = A.get() * Math.cos(th), ay = A.get() * Math.sin(th), x = x0 + ax * k, y = y0 - ay * k;
    c.strokeStyle = COL.grid; c.lineWidth = 1.5; for (let i = -10; i <= 10; i++) { c.beginPath(); c.moveTo(x0 + i * k, 80); c.lineTo(x0 + i * k, y0); c.stroke(); } for (let i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(x0 - 380, y0 - i * k); c.lineTo(x0 + 380, y0 - i * k); c.stroke(); }
    arrow(c, 50, y0, 860, y0, { width: 3, color: COL['ink-2'] }); arrow(c, x0, y0, x0, 60, { width: 3, color: COL['ink-2'] }); txt(c, 'x', 872, y0, { size: 24, weight: 700 }); txt(c, 'y', x0 + 16, 58, { size: 24, weight: 700 });
    KIT.dash(c, x, y, x, y0, COL.muted, 3); KIT.dash(c, x, y, x0, y, COL.muted, 3); if (Math.abs(ax) > 0.2) arrow(c, x0, y0, x, y0, { width: 9, color: COL.cold }); if (ay > 0.2) arrow(c, x0, y0, x0, y, { width: 9, color: COL.good }); arrow(c, x0, y0, x, y, { width: 9, color: COL.heat });
    txt(c, 'A', (x0 + x) / 2 + (ax < 0 ? -26 : 0), (y0 + y) / 2 - 30, { size: 32, weight: 700, align: 'center', color: COL.heat, halo: true }); if (t.get() > 9) { c.strokeStyle = COL.muted; c.lineWidth = 3; c.beginPath(); c.arc(x0, y0, 52, -th, 0); c.stroke(); txt(c, 'θ', x0 + 74 * Math.cos(th / 2), y0 - 74 * Math.sin(th / 2), { size: 25, weight: 700, align: 'center', color: COL.muted, halo: true }); }
    txt(c, 'A_{x} = A cos θ = ' + KIT.fmt(ax, 1), 60, 505, { size: 27, weight: 700, color: COL.cold }); txt(c, 'A_{y} = A sin θ = ' + KIT.fmt(ay, 1), 60, 550, { size: 27, weight: 700, color: COL.good }); txt(c, '√(A_{x}^{2} + A_{y}^{2}) = ' + KIT.fmt(A.get(), 1), 500, 528, { size: 29, weight: 700, color: COL.heat });
  } });
};
/** 내적과 외적 */
LAB.vecs = function () {
  const a = LAB.sl('두 벡터의 각 θ', 0, 180, 5, 40, function (v) { return v + '°'; }); let k = 0; const seg = LAB.seg(['내적 : 같은 방향 성분', '외적 : 수직 성분'], 0, function (i) { k = i; });
  return LAB.viz({ ctrl: [seg], sl: [a], draw: function (c) {
    const t = a.get() * Math.PI / 180, A = 200, B = 330, x = 270, y = 390, ax = x + A * Math.cos(t), ay = y - A * Math.sin(t);
    if (k) { c.fillStyle = rgba(COL.energy, 0.18); c.beginPath(); c.moveTo(x, y); c.lineTo(x + B, y); c.lineTo(ax + B, ay); c.lineTo(ax, ay); c.closePath(); c.fill(); KIT.dash(c, ax, ay, ax + B, ay, COL.energy, 3); KIT.dash(c, x + B, y, ax + B, ay, COL.energy, 3); }
    KIT.vec(c, x, y, B, 0, COL.cold, 'B', { size: 32 }); KIT.vec(c, x, y, A * Math.cos(t), -A * Math.sin(t), COL.heat, 'A', { size: 32 });
    c.strokeStyle = COL.muted; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 54, -t, 0); c.stroke(); if (t > 0.2) txt(c, 'θ', x + 74 * Math.cos(t / 2), y - 74 * Math.sin(t / 2), { size: 25, weight: 700, align: 'center', color: COL.muted });
    if (k === 0) { KIT.dash(c, ax, ay, ax, y, COL.good, 4); KIT.line(c, [[x, y + 24], [ax, y + 24]], COL.good, 10); txt(c, 'A cos θ (그림자의 길이)', (x + ax) / 2, y + 60, { size: 24, weight: 700, align: 'center', color: COL.good }); }
    else { KIT.dash(c, ax, ay, ax, y, COL.energy, 4); txt(c, '점선 = A sin θ (높이)', x + B / 2, y + 50, { size: 24, weight: 700, align: 'center', color: COL.energy }); if (Math.sin(t) > 0.3) txt(c, '넓이 = AB sin θ', x + B / 2 + (ax - x) / 2 + 40, (y + ay) / 2, { size: 25, weight: 700, align: 'center', color: COL.energy, halo: true }); }
    const v = k ? Math.sin(t) : Math.cos(t);
    txt(c, k ? 'A × B 의 크기 = AB sin θ' : 'A · B = AB cos θ', 450, 46, { size: 34, weight: 700, align: 'center', color: k ? COL.energy : COL.good }); txt(c, (k ? 'sin ' : 'cos ') + a.get() + '° = ' + KIT.fmt(v, 2), 450, 96, { size: 27, weight: 700, align: 'center' });
    pill(c, k ? (Math.abs(v) < 0.01 ? '나란하면 0' : Math.abs(v) > 0.995 ? '수직일 때 가장 크다' : '수직에 가까울수록 크다') : Math.abs(v) < 0.01 ? '수직이면 0' : v < 0 ? '반대쪽을 향하면 음수' : '같은 방향일수록 크다', 450, 540, Math.abs(v) < 0.01 ? COL.pen : COL.ink, { align: 'center', size: 25 });
  } });
};
/** 미분 : 할선 → 접선 */
LAB.tangent = function () {
  const d = LAB.sl('시간 간격 Δt', 0.05, 3, 0.05, 2.5, function (v) { return KIT.fmt(v, 2) + ' s'; }), t0 = LAB.sl('보는 순간 t', 0.5, 3, 0.1, 1.5, function (v) { return KIT.fmt(v, 1) + ' s'; });
  return LAB.viz({ sl: [d, t0], draw: function (c) {
    const f = function (u) { return u * u; }, g = LAB.graph(c, { x: 90, y: 60, w: 720, h: 450, x0: 0, x1: 6, y0: 0, y1: 36, xl: 't (s)', yl: 'x (m)', xt: [1, 2, 3, 4, 5, 6], yt: [10, 20, 30] });
    const a = t0.get(), b = a + d.get(), m = (f(b) - f(a)) / (b - a); g.fn(f, 0, 6, COL.cold, 6); g.fn(function (u) { return f(a) + 2 * a * (u - a); }, Math.max(a / 2, a - 1.6), a + 2.4, COL.good, 4, [10, 8]); g.fn(function (u) { return f(a) + m * (u - a); }, Math.max(a - f(a) / m, a - 1), Math.min(6, b + 0.8), COL.heat, 5);
    KIT.dash(c, g.X(a), g.Y(f(a)), g.X(b), g.Y(f(a)), COL.muted, 3); KIT.dash(c, g.X(b), g.Y(f(a)), g.X(b), g.Y(f(b)), COL.muted, 3); if (d.get() > 0.5) { txt(c, 'Δt', (g.X(a) + g.X(b)) / 2 + 30, g.Y(f(a)) - 20, { size: 23, weight: 700, align: 'center', color: COL.muted }); txt(c, 'Δx', g.X(b) + 14, (g.Y(f(a)) + g.Y(f(b))) / 2, { size: 23, weight: 700, color: COL.muted }); }
    g.dot(a, f(a), COL.ink, 10); g.dot(b, f(b), COL.heat, 10);
    txt(c, '평균 속도 Δx/Δt = ' + KIT.fmt(m, 2) + ' m/s', 120, 90, { size: 26, weight: 700, color: COL.heat, halo: true }); txt(c, '순간 속도 (접선의 기울기) = ' + KIT.fmt(2 * a, 2) + ' m/s', 120, 130, { size: 26, weight: 700, color: COL.good, halo: true });
    if (d.get() < 0.15) pill(c, 'Δt 를 줄이면 할선이 접선과 겹친다', 330, 180, COL.good, { align: 'center', size: 24 });
  } });
};
/** 적분 : 잘게 쪼개 더하기 */
LAB.riemann = function () {
  const N = LAB.sl('조각의 수', 2, 60, 1, 5, function (v) { return v + '개'; });
  return LAB.viz({ sl: [N], draw: function (c) {
    const f = function (u) { return 2 + 0.9 * u + 1.6 * Math.sin(u * 0.9); }, g = LAB.graph(c, { x: 80, y: 70, w: 740, h: 430, x0: 0, x1: 6, y0: 0, y1: 10, xl: 't (s)', yl: 'v (m/s)', xt: [1, 2, 3, 4, 5, 6], yt: [2, 4, 6, 8] }), n = N.get(), d = 6 / n; let s = 0;
    for (let i = 0; i < n; i++) { const v = f(i * d); s += v * d; c.fillStyle = rgba(COL.energy, 0.22); c.fillRect(g.X(i * d), g.Y(v), d * g.b.w / 6, g.Y(0) - g.Y(v)); c.strokeStyle = COL.energy; c.lineWidth = n > 30 ? 1 : 2; c.strokeRect(g.X(i * d), g.Y(v), d * g.b.w / 6, g.Y(0) - g.Y(v)); }
    g.fn(f, 0, 6, COL.cold, 6); const real = 12 + 0.45 * 36 + 1.6 / 0.9 * (1 - Math.cos(5.4));
    txt(c, '네모를 모두 더한 값 = ' + KIT.fmt(s, 2) + ' m', 110, 96, { size: 27, weight: 700, color: COL.energy, halo: true }); txt(c, '실제 넓이 ∫v dt = ' + KIT.fmt(real, 2) + ' m', 110, 138, { size: 27, weight: 700, color: COL.cold, halo: true });
    txt(c, '잘게 쪼갤수록 네모의 합이 곡선 아래 넓이(변위)에 다가간다', 450, 570, { size: 23, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
/** 미분 방정식 두 꼴 : 줄어드는 꼴 · 되돌리는 꼴 */
LAB.odes = function () {
  let k = 0; const L = LAB.sl('상수', 0.2, 2, 0.1, 0.5, function (v) { return KIT.fmt(v, 1); }), ck = LAB.clock(), seg = LAB.seg(['유형 A : 자기 자신에 비례해 줄어듦', '유형 B : 원점으로 되돌림'], 0, function (i) { k = i; ck.set(0); });
  return LAB.viz({ ctrl: [seg], sl: [L], draw: function (c, dt) {
    const l = L.get(); let t = ck.step(dt); if (t > 8.5) ck.set(0); t = Math.min(8, t); const w = Math.sqrt(l * 4), f = k ? function (u) { return Math.cos(w * u); } : function (u) { return Math.exp(-l * u); };
    const g = LAB.graph(c, { x: 90, y: 90, w: 720, h: 400, x0: 0, x1: 8, y0: k ? -1.15 : 0, y1: 1.15, xl: 't', yl: k ? 'x' : 'N', xt: [2, 4, 6, 8] }); g.fn(f, 0, 8, COL.line, 5, null, 240); g.fn(f, 0, t, k ? COL.cold : COL.heat, 7, null, 240);
    const y = f(t), s = k ? -w * Math.sin(w * t) : -l * y; g.fn(function (u) { return y + s * (u - t); }, Math.max(0, t - 0.7), Math.min(8, t + 0.7), COL.pen, 4); g.dot(t, y, COL.pen, 11);
    txt(c, k ? 'd²x/dt² = −(k/m) x  →  x = A cos(ωt + φ)' : 'dN/dt = −λN  →  N = N₀e^{−λt}', 450, 40, { size: 30, weight: 700, align: 'center', color: k ? COL.cold : COL.heat });
    txt(c, k ? '가운데(0)에서 멀수록 되돌리는 힘이 크다 → 왔다 갔다 한다' : '남은 양이 줄면 줄어드는 빠르기(기울기)도 함께 준다', 450, 556, { size: 24, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
/** 힘–거리 그래프의 넓이 = 일 */
LAB.workFx = function () {
  let k = 0; const x = LAB.sl('밀어 간 거리 x', 0, 5, 0.1, 3, function (v) { return KIT.fmt(v, 1) + ' m'; }), seg = LAB.seg(['일정한 힘', '용수철을 당기는 힘 (F = kx)'], 0, function (i) { k = i; });
  return LAB.viz({ ctrl: [seg], sl: [x], draw: function (c) {
    const u = x.get(), f = k ? function (v) { return 4 * v; } : function () { return 10; }, X = 150 + u * 110, y = 190; KIT.ground(c, 40, y, 820);
    if (k) { c.fillStyle = COL['ink-2']; c.fillRect(50, 100, 14, 90); KIT.spring(c, 64, 146, X, 146, 11, 16, COL['ink-2']); } KIT.box(c, X, 106, 84, 84, rgba(COL.cold, 0.18), COL.cold); KIT.vec(c, X + 84, 148, f(u) * 7, 0, COL.heat, 'F', { size: 26 });
    const g = LAB.graph(c, { x: 120, y: 270, w: 640, h: 240, x0: 0, x1: 5.4, y0: 0, y1: 22, xl: 'x (m)', yl: 'F (N)', xt: [1, 2, 3, 4, 5], yt: [10, 20] }); g.area(f, 0, u, rgba(COL.energy, 0.28)); g.fn(f, 0, 5.2, COL.heat, 5); g.dot(u, f(u), COL.pen, 11);
    const W = k ? 2 * u * u : 10 * u; txt(c, '한 일 W = 넓이 = ' + (k ? '½ × 4 × ' + KIT.fmt(u, 1) + '² = ' : '10 × ' + KIT.fmt(u, 1) + ' = ') + KIT.fmt(W, 1) + ' J', 450, 40, { size: 29, weight: 700, align: 'center', color: COL.energy }); txt(c, '이 일만큼 ' + (k ? '용수철에 탄성 퍼텐셜 에너지가 쌓인다' : '물체의 운동 에너지가 늘어난다 (마찰이 없을 때)'), 450, 574, { size: 23, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
/** 보존력 · 비보존력 : 길에 따라 한 일이 달라지나 */
LAB.paths = function () {
  let k = 0, r = 0; const ck = LAB.clock(), s1 = LAB.seg(['중력', '마찰력'], 0, function (i) { k = i; ck.set(0); }), s2 = LAB.seg(['곧은 길', '돌아가는 길', '한 바퀴'], 0, function (i) { r = i; ck.set(0); });
  const P = [[[170, 470], [650, 190]], [[170, 470], [170, 190], [420, 120], [650, 190]], [[170, 470], [650, 190], [650, 470], [170, 470]]];
  return LAB.viz({ ctrl: [s1, s2], draw: function (c, dt) {
    const p = P[r], L = []; let sum = 0; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); L.push(d); sum += d; }
    const t = ck.step(dt); if (t > 4.6) ck.set(0); let s = Math.min(1, t / 3) * sum, q = p[0], go = s; for (let i = 0; i < L.length; i++) { if (go <= L[i]) { const f = go / L[i]; q = [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]; break; } go -= L[i]; q = p[i + 1]; }
    KIT.line(c, p, COL.line, 10); dot(c, 170, 470, 13, COL.cold); dot(c, 650, 190, 13, COL.good); txt(c, '출발 A', 120, 506, { size: 23, weight: 700, color: COL.cold }); txt(c, 'B', 674, 176, { size: 25, weight: 700, color: COL.good });
    KIT.dash(c, 780, 470, 780, 190, COL.muted, 3); txt(c, '높이 2 m', 796, 330, { size: 21, weight: 600, color: COL.muted });
    const g = 10 * (q[1] - 470) / 140, f = -3 * s / 140, W = k ? f : g; dot(c, q[0], q[1], 22, COL.heat); if (k === 0) KIT.vec(c, q[0], q[1], 0, 80, COL.pen, 'mg', { size: 22 });
    txt(c, (k ? '마찰력이 한 일 = ' : '중력이 한 일 = ') + KIT.fmt(W, 1) + ' J', 450, 46, { size: 32, weight: 700, align: 'center', color: COL.energy });
    if (t > 3) pill(c, k ? (r === 2 ? '한 바퀴 돌아왔는데 0 이 아니다 → 비보존력' : '길이 길수록 한 일(음)이 커진다 → 비보존력') : r === 2 ? '한 바퀴 돌아오면 0 → 보존력' : '어느 길로 가도 높이만으로 정해진다 (−20 J)', 450, 560, k ? COL.pen : COL.good, { align: 'center', size: 25 });
  } });
};
/** 퍼텐셜 에너지 그래프 위의 공 : 힘은 내리막 쪽 */
LAB.hill = function () {
  const E = LAB.sl('역학적 에너지 E', 1, 9, 0.5, 5, function (v) { return KIT.fmt(v, 1) + ' J'; }); let x = 1.2, v = 0, was = 5;
  const U = function (u) { return 0.5 * Math.pow(u - 3, 2) * (1 + 0.25 * Math.sin(1.5 * u)) + 0.6; }, dU = function (u) { return (U(u + 0.001) - U(u - 0.001)) / 0.002; };
  return LAB.viz({ sl: [E], draw: function (c, dt) {
    const e = E.get(); if (e !== was || U(x) > e) { was = e; x = 3; v = Math.sqrt(2 * Math.max(0.05, e - U(3))); }
    for (let i = 0; i < 4; i++) { v -= dU(x) * dt / 4; x += v * dt / 4; } const k = e - U(x); if (k > 0) v = Math.sign(v || 1) * Math.sqrt(2 * k);
    const g = LAB.graph(c, { x: 90, y: 70, w: 720, h: 430, x0: -1.4, x1: 7.4, y0: 0, y1: 10, xl: 'x (m)', yl: '에너지 (J)', xt: [0, 2, 4, 6], yt: [2, 4, 6, 8] }); g.fn(U, -1.4, 7.4, COL['ink-2'], 6); KIT.dash(c, g.X(-1.4), g.Y(e), g.X(7.4), g.Y(e), COL.good, 4); txt(c, 'E', g.X(7.2), g.Y(e) - 18, { size: 25, weight: 700, color: COL.good });
    const u = clamp(U(x), 0, 10); KIT.line(c, [[g.X(x), g.Y(0)], [g.X(x), g.Y(u)]], COL.energy, 9); KIT.line(c, [[g.X(x), g.Y(u)], [g.X(x), g.Y(e)]], COL.heat, 9); dot(c, g.X(x), g.Y(u) - 16, 16, COL.cold); const F = -dU(x); KIT.vec(c, g.X(x), g.Y(u) - 16, clamp(F * 34, -150, 150), 0, COL.pen, 'F', { size: 25 });
    txt(c, '보라 U = ' + KIT.fmt(u, 1) + ' J', 380, 34, { size: 24, weight: 700, color: COL.energy, halo: true }); txt(c, '빨강 K = ' + KIT.fmt(e - u, 1) + ' J', 600, 34, { size: 24, weight: 700, color: COL.heat, halo: true });
    txt(c, '힘 F = −dU/dx : 늘 그래프의 내리막 쪽 · 가파를수록 크다', 450, 570, { size: 24, weight: 600, align: 'center', color: COL.pen });
  } });
};
/** 질량 중심 : 던진 망치 */
LAB.hammer = function () {
  const ck = LAB.clock(), tr = KIT.toggle('자루 끝이 지나온 길'); return LAB.viz({ ctrl: [LAB.pause(ck), LAB.again(ck), tr], draw: function (c, dt) {
    let t = ck.step(dt) * 0.55; if (t > 1.7) { ck.set(0); t = 0; } const at = function (u) { return [90 + 470 * u, 470 - 620 * u + 388 * u * u]; }, th = function (u) { return 7 * u; }, tail = function (u) { const q = at(u); return [q[0] + 116 * Math.cos(th(u)), q[1] + 116 * Math.sin(th(u))]; };
    const p = [], w = []; for (let i = 0; i <= 90; i++) { const u = 1.6 * i / 90; p.push(at(u)); if (u <= t) w.push(tail(u)); } c.setLineDash([10, 9]); KIT.line(c, p, COL.good, 4); c.setLineDash([]); if (tr.on() && w.length > 1) KIT.line(c, w, COL.energy, 3);
    for (const u of [0, 0.32, 0.64, 0.96, 1.28].filter(function (z) { return z < t; }).concat([t])) { const q = at(u), a = th(u), live = u === t; c.save(); c.globalAlpha = live ? 1 : 0.28; c.translate(q[0], q[1]); c.rotate(a); c.fillStyle = COL['ink-2']; rrect(c, -20, -8, 140, 16, 7); c.fill(); c.fillStyle = COL.cold; rrect(c, -46, -36, 40, 72, 8); c.fill(); c.restore(); if (live) dot(c, q[0], q[1], 10, COL.heat); }
    KIT.ground(c, 30, 545, 840); txt(c, '망치는 빙글빙글 돌지만, 질량 중심(빨간 점)은 깔끔한 포물선을 그린다', 450, 40, { size: 26, weight: 700, align: 'center' }); txt(c, '바깥 힘(중력)이 질량 중심에 모두 모여 작용하는 것과 같다', 450, 80, { size: 23, align: 'center', color: COL.muted });
  } });
};
/** 두 물체의 질량 중심 자리 */
LAB.com2 = function () {
  const a = LAB.sl('왼쪽 m₁', 1, 9, 1, 3, function (v) { return v + ' kg'; }), b = LAB.sl('오른쪽 m₂', 1, 9, 1, 1, function (v) { return v + ' kg'; });
  return LAB.viz({ h: 420, sl: [a, b], draw: function (c) {
    const x1 = 130, x2 = 770, y = 210, m = a.get(), n = b.get(), xc = (m * x1 + n * x2) / (m + n), r1 = 24 + m * 5, r2 = 24 + n * 5; KIT.line(c, [[x1, y], [x2, y]], COL['ink-2'], 8); dot(c, x1, y, r1, COL.cold); dot(c, x2, y, r2, COL.heat); txt(c, m + ' kg', x1, y - r1 - 24, { size: 25, weight: 700, align: 'center', color: COL.cold }); txt(c, n + ' kg', x2, y - r2 - 24, { size: 25, weight: 700, align: 'center', color: COL.heat });
    c.fillStyle = COL.good; c.beginPath(); c.moveTo(xc, y + 6); c.lineTo(xc - 24, y + 52); c.lineTo(xc + 24, y + 52); c.closePath(); c.fill(); dot(c, xc, y, 11, COL.good); txt(c, '질량 중심', xc, y + 80, { size: 24, weight: 700, align: 'center', color: COL.good });
    const L = 8; KIT.dash(c, x1, 336, xc, 336, COL.cold, 4); KIT.dash(c, xc, 336, x2, 336, COL.heat, 4); txt(c, KIT.fmt(L * n / (m + n), 1) + ' m', (x1 + xc) / 2, 364, { size: 24, weight: 700, align: 'center', color: COL.cold }); txt(c, KIT.fmt(L * m / (m + n), 1) + ' m', (xc + x2) / 2, 364, { size: 24, weight: 700, align: 'center', color: COL.heat }); txt(c, '무거운 쪽에 더 가깝다 (여기를 받치면 평형)', 450, 44, { size: 26, weight: 700, align: 'center' });
  } });
};
/** 언덕을 달리는 수레 : 역학적 에너지 */
LAB.coaster = function () {
  let s = 0, v = 0, lost = 0, mu = 0; const h0 = LAB.sl('출발 높이', 4, 10, 0.5, 8, function (x) { return KIT.fmt(x, 1) + ' m'; }), seg = LAB.seg(['마찰 없음', '마찰 있음'], 0, function (i) { mu = i; re(); }); const re = function () { s = 0; v = 0; lost = 0; }; h0.input.addEventListener('input', re);
  const H = function (u) { const z = h0.get(); return u < 5 ? z * (0.5 + 0.5 * Math.cos(Math.PI * u / 5)) : u < 9 ? 1.6 * (1 - Math.cos(Math.PI * (u - 5) / 2)) : u < 14 ? 4.5 * (0.5 - 0.5 * Math.cos(Math.PI * (u - 9) / 5)) * 2 : 9; };
  return LAB.viz({ ctrl: [seg, KIT.btn('다시 출발', re)], sl: [h0], draw: function (c, dt) {
    const g = 10, z = h0.get(), X = function (u) { return 40 + u * 44; }, Y = function (q) { return 480 - q * 36; }, slope = (H(s + 0.01) - H(s - 0.01)) / 0.02, cs = 1 / Math.sqrt(1 + slope * slope);
    v += (-g * slope * cs - (mu ? Math.sign(v) * 0.7 : 0)) * dt * 0.9; const ds = v * cs * dt * 0.9; if (mu) lost += Math.abs(ds / cs) * 0.7; s = clamp(s + ds, 0, 14); if (s <= 0 && v < 0) v = 0; const E = g * z, U = g * H(s), K = Math.max(0, E - U - lost); if (Math.abs(v) > 0.3) v = Math.sign(v) * Math.sqrt(2 * K); if (s === 0 && !mu) v = Math.max(v, 0.25);
    if (s === 0 && mu && lost < 0.1) v = 0.4;
    const p = []; for (let u = 0; u <= 14; u += 0.1) p.push([X(u), Y(H(u))]); c.fillStyle = COL['panel-2']; c.beginPath(); p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.lineTo(X(14), 500); c.lineTo(X(0), 500); c.closePath(); c.fill(); KIT.line(c, p, COL['ink-2'], 6); KIT.dash(c, X(0), Y(z), X(14), Y(z), COL.good, 3); txt(c, '처음 높이', X(7), Y(z) - 18, { size: 20, align: 'center', color: COL.good });
    c.save(); c.translate(X(s), Y(H(s))); c.rotate(-Math.atan(slope * 36 / 44)); c.fillStyle = COL.heat; rrect(c, -26, -36, 52, 24, 7); c.fill(); dot(c, -14, -9, 9, COL.ink); dot(c, 14, -9, 9, COL.ink); c.restore();
    const M = E * 1.05; LAB.bar(c, 690, 480, 42, 330, U / M, COL.energy, '위치'); LAB.bar(c, 742, 480, 42, 330, K / M, COL.heat, '운동'); LAB.bar(c, 794, 480, 42, 330, lost / M, COL.pen, '열'); LAB.bar(c, 846, 480, 42, 330, 1 / 1.05, COL.good, '합');
    txt(c, '1 kg 수레 · 위치 ' + KIT.fmt(U, 0) + ' J + 운동 ' + KIT.fmt(K, 0) + ' J' + (mu ? ' + 열 ' + KIT.fmt(lost, 0) + ' J' : '') + ' = ' + KIT.fmt(E, 0) + ' J', 450, 40, { size: 26, weight: 700, align: 'center' }); txt(c, mu ? '마찰이 있으면 역학적 에너지는 줄지만, 열까지 더한 전체는 그대로' : '내려가면 위치 → 운동, 올라가면 운동 → 위치 : 합은 그대로', 450, 560, { size: 24, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
/** 등속 원운동과 각속도 */
LAB.circ = function () {
  const r = LAB.sl('반지름 r', 1, 4, 0.5, 3, function (v) { return KIT.fmt(v, 1) + ' m'; }), w = LAB.sl('각속도 ω', 0.5, 3, 0.25, 1, function (v) { return KIT.fmt(v, 2) + ' rad/s'; }); let a = 0;
  return LAB.viz({ sl: [r, w], draw: function (c, dt) {
    a += w.get() * dt; const R = r.get() * 50, x0 = 290, y0 = 290; c.strokeStyle = COL.line; c.lineWidth = 4; c.beginPath(); c.arc(x0, y0, R, 0, 7); c.stroke(); dot(c, x0, y0, 8, COL.ink); const x = x0 + R * Math.cos(a), y = y0 - R * Math.sin(a); KIT.line(c, [[x0, y0], [x, y]], COL.muted, 4); const v = r.get() * w.get(), ac = v * w.get();
    KIT.vec(c, x, y, -Math.sin(a) * Math.min(110, 30 + v * 9), -Math.cos(a) * Math.min(110, 30 + v * 9), COL.cold, 'v', { size: 27 }); KIT.vec(c, x, y, -Math.cos(a) * Math.min(R - 12, 26 + ac * 6), Math.sin(a) * Math.min(R - 12, 26 + ac * 6), COL.heat, 'a', { size: 27 }); dot(c, x, y, 16, COL.energy);
    [['선속력 v = ωr', v, 'm/s', COL.cold], ['구심 가속도 a = ω²r', ac, 'm/s²', COL.heat], ['주기 T = 2π/ω', LAB.TAU / w.get(), 's', COL.ink]].forEach(function (q, i) { txt(c, q[0], 590, 170 + i * 110, { size: 25, weight: 700, color: q[3] }); txt(c, KIT.fmt(q[1], 1) + ' ' + q[2], 590, 208 + i * 110, { size: 31, weight: 700, color: q[3] }); });
    txt(c, '속력은 그대로여도 방향이 바뀌므로 가속도가 있다 (중심 쪽)', 450, 578, { size: 23, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
/** 돌림힘 : 문을 어디서 어느 방향으로 미나 */
LAB.door = function () {
  const r = LAB.sl('경첩에서 거리 r', 0.1, 1, 0.1, 0.8, function (v) { return KIT.fmt(v, 1) + ' m'; }), a = LAB.sl('힘의 방향 θ', 0, 90, 5, 90, function (v) { return v + '°'; }); let th = 0, w = 0;
  return LAB.viz({ sl: [r, a], draw: function (c, dt) {
    const F = 20, t = r.get() * F * Math.sin(a.get() * Math.PI / 180); w += t * dt * 0.09; th += w * dt; if (th > 0.85) { th = 0; w = 0; } const x0 = 180, y0 = 460, L = 380, ux = Math.cos(th), uy = -Math.sin(th), R = r.get() * L; c.fillStyle = COL['ink-2']; c.fillRect(40, y0 - 14, 140, 28); c.fillRect(590, y0 - 14, 150, 28);
    KIT.line(c, [[x0, y0], [x0 + L * ux, y0 + L * uy]], COL.cold, 22); dot(c, x0, y0, 14, COL.ink); txt(c, '경첩', x0 - 10, y0 + 44, { size: 22, weight: 700, align: 'center' }); const px = x0 + R * ux, py = y0 + R * uy, b = a.get() * Math.PI / 180 + th; KIT.vec(c, px, py, 84 * Math.cos(b), -84 * Math.sin(b), COL.heat, 'F', { size: 26 }); dot(c, px, py, 10, COL.heat); KIT.dash(c, x0, y0 + 74, x0 + R, y0 + 74, COL.muted, 3); txt(c, 'r = ' + KIT.fmt(r.get(), 1) + ' m', x0 + R / 2, y0 + 100, { size: 23, weight: 700, align: 'center', color: COL.muted });
    txt(c, 'τ = rF sin θ = ' + KIT.fmt(r.get(), 1) + ' × 20 × ' + KIT.fmt(Math.sin(a.get() * Math.PI / 180), 2) + ' = ' + KIT.fmt(t, 1) + ' N·m', 450, 44, { size: 30, weight: 700, align: 'center', color: COL.energy }); pill(c, t < 0.1 ? '문과 나란히 밀면 돌지 않는다' : t > 14 ? '손잡이가 끝에 달린 까닭 : 적은 힘으로 잘 돈다' : '같은 힘이라도 잘 안 돌아간다', 450, 96, t < 0.1 ? COL.pen : t > 14 ? COL.good : COL.muted, { align: 'center', size: 25 }); txt(c, '(위에서 내려다본 문)', 860, 576, { size: 21, align: 'right', color: COL.muted });
  } });
};
/** 구르는 물체 : 회전 관성에 따라 빠르기가 다르다 */
LAB.roll = function () {
  const ck = LAB.clock(), B = [['속이 찬 공', 0.4, COL.good], ['속이 찬 원통', 0.5, COL.cold], ['가는 고리', 1, COL.heat]];
  return LAB.viz({ ctrl: [LAB.again(ck, '다시 굴리기'), LAB.pause(ck)], draw: function (c, dt) {
    const t = ck.step(dt), L = 640; let done = 0; if (t > 7) ck.set(0);
    B.forEach(function (b, i) { const y = 120 + i * 150, a = 62 / (1 + b[1]), s = Math.min(L, 0.5 * a * t * t), x = 130 + s, yy = y + s * 0.08; KIT.line(c, [[90, y + 34], [860, y + 34 + 770 * 0.08 * 0.92]], COL.line, 6); c.save(); c.translate(x, yy); c.rotate(s / 32); if (b[1] === 1) { c.strokeStyle = b[2]; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 27, 0, 7); c.stroke(); KIT.line(c, [[-24, 0], [24, 0]], b[2], 3); } else { dot(c, 0, 0, 31, b[2]); dot(c, 15, 0, 5, COL.panel); } c.restore(); txt(c, b[0] + ' · I = ' + (b[1] === 0.4 ? '⅖' : b[1] === 0.5 ? '½' : '') + 'MR²', 60, y - 50, { size: 23, weight: 700, color: b[2] }); if (s >= L) { done++; txt(c, Math.sqrt(2 * L / a).toFixed(1) + '초', 860, yy - 46, { size: 23, weight: 700, align: 'right', color: b[2] }); } });
    KIT.dash(c, 770, 70, 770, 530, COL.pen, 4); txt(c, '질량 · 반지름이 같아도 질량이 축에서 멀리 퍼질수록(I 가 클수록) 늦게 내려온다', 450, 572, { size: 23, weight: 600, align: 'center', color: COL['ink-2'] }); txt(c, '도착', 770, 48, { size: 21, weight: 700, align: 'center', color: COL.pen });
  } });
};
/** 회전 관성 : 추를 안팎으로 */
LAB.inertia = function () {
  const r = LAB.sl('추까지의 거리 r', 0.2, 1, 0.1, 0.5, function (v) { return KIT.fmt(v, 1) + ' m'; }), m = LAB.sl('추 하나의 질량', 1, 5, 1, 2, function (v) { return v + ' kg'; }); let a = 0, w = 0;
  const re = function () { w = 0; }; r.input.addEventListener('input', re); m.input.addEventListener('input', re);
  return LAB.viz({ ctrl: [KIT.btn('멈춘 상태에서 다시 돌리기', re)], sl: [r, m], draw: function (c, dt) {
    const I = 2 * m.get() * r.get() * r.get(), tau = 1.2; w = Math.min(9, w + tau / I * dt); a += w * dt; const x0 = 300, y0 = 310, R = r.get() * 210; c.strokeStyle = COL.line; c.lineWidth = 2; c.setLineDash([8, 8]); c.beginPath(); c.arc(x0, y0, R, 0, 7); c.stroke(); c.setLineDash([]); KIT.line(c, [[x0 - 225 * Math.cos(a), y0 - 225 * Math.sin(a)], [x0 + 225 * Math.cos(a), y0 + 225 * Math.sin(a)]], COL['ink-2'], 10); [1, -1].forEach(function (s) { dot(c, x0 + s * R * Math.cos(a), y0 + s * R * Math.sin(a), 18 + m.get() * 4, COL.heat); }); dot(c, x0, y0, 13, COL.ink);
    txt(c, '회전 관성', 590, 150, { size: 24, weight: 700, color: COL.heat }); txt(c, 'I = 2 × ' + m.get() + ' × ' + KIT.fmt(r.get(), 1) + '²', 590, 188, { size: 27, weight: 700 }); txt(c, '= ' + KIT.fmt(I, 2) + ' kg·m²', 590, 228, { size: 30, weight: 700, color: COL.heat }); txt(c, '같은 돌림힘 1.2 N·m 로 돌리면', 590, 310, { size: 20, color: COL.muted }); txt(c, 'α = τ / I = ' + KIT.fmt(tau / I, 2) + ' rad/s²', 590, 348, { size: 26, weight: 700, color: COL.energy }); txt(c, 'ω = ' + KIT.fmt(w, 1) + ' rad/s', 590, 392, { size: 26, weight: 700, color: COL.cold });
    txt(c, '거리를 2배로 하면 회전 관성은 4배 : 훨씬 천천히 돌기 시작한다', 450, 40, { size: 25, weight: 700, align: 'center' });
  } });
};
/** 각운동량 보존 : 팔을 오므리면 */
LAB.skater = function () {
  const r = LAB.sl('팔을 편 정도', 0.2, 1, 0.05, 1, function (v) { return Math.round(v * 100) + ' %'; }); let a = 0;
  return LAB.viz({ sl: [r], draw: function (c, dt) {
    const I = 1 + 3 * r.get() * r.get(), L = 8, w = L / I, K = L * w / 2; a += w * dt * 1.6; const x = 250, y = 330, R = 34 + r.get() * 150; c.strokeStyle = COL.line; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y + 170, 150, 34, 0, 0, 7); c.stroke(); c.fillStyle = COL.energy; rrect(c, x - 24, y - 70, 48, 150, 22); c.fill(); KIT.line(c, [[x - 10, y + 70], [x - 12, y + 166]], COL.energy, 16); KIT.line(c, [[x + 10, y + 70], [x + 12, y + 166]], COL.energy, 16); dot(c, x, y - 106, 28, COL.heat); const ex = R * Math.cos(a); KIT.line(c, [[x - ex, y - 44 + 10 * Math.sin(a)], [x + ex, y - 44 - 10 * Math.sin(a)]], COL.cold, 14); dot(c, x - ex, y - 44 + 10 * Math.sin(a), 14, COL.heat); dot(c, x + ex, y - 44 - 10 * Math.sin(a), 14, COL.heat);
    const row = function (i, n, v, f, col, s) { const Y = 150 + i * 100; txt(c, n, 480, Y, { size: 23, weight: 700, color: col }); c.fillStyle = COL['panel-2']; rrect(c, 480, Y + 18, 380, 30, 8); c.fill(); c.fillStyle = col; rrect(c, 480, Y + 18, Math.max(4, 380 * f), 30, 8); c.fill(); txt(c, v, 860, Y, { size: 23, weight: 700, align: 'right', color: col }); };
    row(0, '회전 관성 I', KIT.fmt(I, 2), I / 4.2, COL.heat); row(1, '각속도 ω', KIT.fmt(w, 2) + ' rad/s', w / 8, COL.cold); row(2, '각운동량 L = Iω', KIT.fmt(L, 1) + ' (그대로)', 0.7, COL.good); row(3, '회전 운동 에너지 ½Iω²', KIT.fmt(K, 1) + ' J', K / 32, COL.pen); txt(c, 'I 가 줄면 ω 가 커져 L 은 그대로', 450, 44, { size: 28, weight: 700, align: 'center' }); txt(c, '에너지는 늘어난다 : 팔을 당길 때 근육이 일을 했기 때문', 450, 88, { size: 23, align: 'center', color: COL.pen, weight: 600 });
  } });
};
/** 케플러 : 타원 궤도와 면적 속도 */
LAB.kepler = function (o) {
  o = o || {}; const e = LAB.sl('찌그러진 정도 e', 0, 0.7, 0.05, o.e === undefined ? 0.5 : o.e, function (v) { return KIT.fmt(v, 2); }); let M = 0;
  const pos = function (m, ec) { let E = m; for (let i = 0; i < 8; i++) E -= (E - ec * Math.sin(E) - m) / (1 - ec * Math.cos(E)); return [Math.cos(E) - ec, Math.sqrt(1 - ec * ec) * Math.sin(E), E]; };
  return LAB.viz({ sl: [e], draw: function (c, dt) {
    M += dt * 0.9; const ec = e.get(), a = 330, x0 = 450 + ec * a, y0 = 300, P = function (m) { const p = pos(m, ec); return [x0 + p[0] * a, y0 - p[1] * a * 0.74]; }, pt = []; for (let i = 0; i <= 120; i++) pt.push(P(LAB.TAU * i / 120));
    const fan = function (m0, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x0, y0); for (let i = 0; i <= 30; i++) { const p = P(m0 - 0.35 + 0.7 * i / 30); c.lineTo(p[0], p[1]); } c.closePath(); c.fill(); }; fan(0, rgba(COL.heat, 0.3)); fan(Math.PI, rgba(COL.cold, 0.3)); KIT.line(c, pt, COL['ink-2'], 4);
    dot(c, x0, y0, 26, '#F2A900'); txt(c, '태양', x0, y0 + 46, { size: 21, weight: 700, align: 'center' }); const p = P(M), q = P(M + 0.02), r = Math.hypot(p[0] - x0, (p[1] - y0) / 0.74) / a, v = Math.sqrt(2 / r - 1), d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; KIT.line(c, [[x0, y0], p], COL.muted, 3); KIT.vec(c, p[0], p[1], (q[0] - p[0]) / d * v * 62, (q[1] - p[1]) / d * v * 62, COL.energy, 'v', { size: 25 }); dot(c, p[0], p[1], 14, COL.good);
    if (ec > 0.03) { txt(c, '근일점 : 가깝다 · 빠르다', 880, 30, { size: 22, weight: 700, align: 'right', color: COL.heat }); txt(c, '원일점 : 멀다 · 느리다', 20, 30, { size: 22, weight: 700, color: COL.cold }); } else txt(c, 'e = 0 이면 원 : 속력이 늘 같다', 20, 30, { size: 22, weight: 700, color: COL.good }); txt(c, '같은 시간에 쓸고 지나간 두 넓이(빨강 · 파랑)는 서로 같다', 450, 584, { size: 24, weight: 700, align: 'center' });
  } });
};
/** 원 궤도 위성 : 속력 · 주기 */
LAB.sat = function () {
  const r = LAB.sl('궤도 반지름 r', 1.1, 6.6, 0.1, 2, function (v) { return KIT.fmt(v, 1) + ' R'; }); let a = 0; return LAB.viz({ sl: [r], draw: function (c, dt) {
    const q = r.get(), GM = 9.8 * 6.37e6 * 6.37e6, R = q * 6.37e6, v = Math.sqrt(GM / R), T = LAB.TAU * R / v; a += dt * 2.2 / Math.pow(q, 1.5); const x0 = 330, y0 = 300, S = 40; c.strokeStyle = COL.line; c.lineWidth = 3; c.beginPath(); c.arc(x0, y0, q * S, 0, 7); c.stroke(); dot(c, x0, y0, S, COL.cold); txt(c, '지구', x0, y0, { size: 20, weight: 700, align: 'center', color: COL.panel }); const x = x0 + q * S * Math.cos(a), y = y0 - q * S * Math.sin(a); KIT.vec(c, x, y, -Math.sin(a) * v / 90, -Math.cos(a) * v / 90, COL.energy, 'v', { size: 24 }); KIT.vec(c, x, y, -Math.cos(a) * 46, Math.sin(a) * 46, COL.heat, '', { width: 6, head: 18 }); dot(c, x, y, 12, COL.ink);
    txt(c, 'v = √(GM/r)', 640, 140, { size: 27, weight: 700, color: COL.energy }); txt(c, KIT.fmt(v / 1000, 1) + ' km/s', 640, 180, { size: 32, weight: 700, color: COL.energy }); txt(c, 'T = 2πr/v', 640, 280, { size: 27, weight: 700, color: COL.heat }); txt(c, KIT.fmt(T / 3600, 1) + ' 시간', 640, 320, { size: 32, weight: 700, color: COL.heat }); txt(c, 'T²/r³ 은 늘 같다', 640, 420, { size: 25, weight: 700, color: COL.good }); if (q > 6.5) txt(c, '정지 위성의 자리', 640, 470, { size: 24, weight: 700, color: COL.pen }); txt(c, '위성의 질량은 어디에도 나오지 않는다', 450, 584, { size: 23, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
