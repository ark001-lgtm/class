/* ═══════════════ 실험 그림 : 힘과 운동 ═══════════════ */
/** 지레(시소) : 두 추의 돌림힘이 같으면 평형 */
LAB.lever = function (o) {
  o = o || {};
  const g = 10, f1 = function (v) { return v + ' kg'; }, fr = function (v) { return KIT.fmt(v, 1) + ' m'; };
  const m1 = LAB.sl('왼쪽 질량', 1, 6, 1, o.m1 || 2, f1), r1 = LAB.sl('왼쪽 거리', 0.5, 3, 0.5, o.r1 || 3, fr);
  const m2 = LAB.sl('오른쪽 질량', 1, 6, 1, o.m2 || 4, f1), r2 = LAB.sl('오른쪽 거리', 0.5, 3, 0.5, o.r2 || 1, fr);
  let th = 0;
  return LAB.viz({ h: 560, sl: [m1, r1, m2, r2], draw: function (c, dt) {
    const t1 = m1.get() * g * r1.get(), t2 = m2.get() * g * r2.get(), d = t2 - t1, goal = clamp(d * 0.012, -0.2, 0.2);
    th += (goal - th) * Math.min(1, dt * 5);
    const x0 = 450, y0 = 360, S = 125;
    c.fillStyle = COL['ink-2']; c.beginPath(); c.moveTo(x0, y0 + 6); c.lineTo(x0 - 46, y0 + 100); c.lineTo(x0 + 46, y0 + 100); c.closePath(); c.fill();
    KIT.ground(c, 60, y0 + 100, 780);
    c.save(); c.translate(x0, y0); c.rotate(th);
    c.fillStyle = COL.line; rrect(c, -400, -9, 800, 18, 9); c.fill();
    for (let i = -3; i <= 3; i += 0.5) { c.fillStyle = COL.muted; c.fillRect(i * S - 1, -9, 2, Number.isInteger(i) ? 18 : 10); }
    [[-1, m1.get(), r1.get(), COL.cold], [1, m2.get(), r2.get(), COL.heat]].forEach(function (a) {
      const s = 34 + a[1] * 9, x = a[0] * a[2] * S;
      c.fillStyle = a[3]; rrect(c, x - s / 2, -9 - s, s, s, 8); c.fill(); txt(c, a[1] + ' kg', x, -9 - s / 2, { size: 22, weight: 700, align: 'center', color: COL.panel });
      const L = 14 + a[1] * 14; arrow(c, x, 12, x + L * Math.sin(th), 12 + L * Math.cos(th), { width: 6, head: 18, color: a[3] });
      KIT.dash(c, 0, -110, x, -110, a[3], 3); txt(c, 'r = ' + KIT.fmt(a[2], 1) + ' m', a[2] < 1 ? a[0] * 8 : x / 2, -130, { size: 22, weight: 700, align: a[2] < 1 ? (a[0] < 0 ? 'right' : 'left') : 'center', color: a[3], halo: true });
    });
    c.restore(); dot(c, x0, y0, 9, COL.ink);
    const say = Math.abs(d) < 0.01 ? ['돌림힘이 같다 → 돌지 않는다 (평형)', COL.good] : d > 0 ? ['오른쪽 돌림힘이 크다 → 시계 방향으로 돈다', COL.heat] : ['왼쪽 돌림힘이 크다 → 시계 반대 방향으로 돈다', COL.cold];
    txt(c, '왼쪽 돌림힘 = ' + KIT.fmt(r1.get(), 1) + ' × ' + m1.get() * g + ' = ' + KIT.fmt(t1, 0) + ' N·m', 40, 40, { size: 24, weight: 700, color: COL.cold });
    txt(c, '오른쪽 돌림힘 = ' + KIT.fmt(r2.get(), 1) + ' × ' + m2.get() * g + ' = ' + KIT.fmt(t2, 0) + ' N·m', 860, 40, { size: 24, weight: 700, align: 'right', color: COL.heat });
    pill(c, say[0], 450, 100, say[1], { align: 'center', size: 25 });
  } });
};
/** 상자를 기울이면 : 무게중심에서 내린 연직선이 바닥면 안에 있으면 안 넘어진다 */
LAB.tip = function () {
  const SH = [['넓고 낮은 상자', 240, 130], ['보통 상자', 160, 180], ['좁고 높은 상자', 100, 260]];
  let k = 1, fall = 0;
  const a = LAB.sl('기울인 각도', 0, 60, 1, 10, function (v) { return v + '°'; });
  const seg = LAB.seg(SH.map(function (s) { return s[0]; }), 1, function (i) { k = i; });
  return LAB.viz({ ctrl: [seg], sl: [a], draw: function (c, dt) {
    const w = SH[k][1], hh = SH[k][2], lim = Math.atan(w / hh), t = a.get() * Math.PI / 180, over = t > lim + 0.001;
    fall = over ? Math.min(1, fall + dt * 1.6) : Math.max(0, fall - dt * 4);
    const ang = t + (Math.PI / 2 - t) * fall * fall, px = 470, py = 480;
    KIT.ground(c, 80, py, 740);
    c.save(); c.translate(px, py); c.rotate(ang);
    KIT.box(c, -w, -hh, w, hh, rgba(COL.cold, 0.16), COL.cold); c.restore();
    const gx = px + Math.cos(ang) * (-w / 2) - Math.sin(ang) * (-hh / 2), gy = py + Math.sin(ang) * (-w / 2) + Math.cos(ang) * (-hh / 2);
    KIT.dash(c, gx, gy, gx, py + 40, over ? COL.pen : COL.good, 4);
    arrow(c, gx, gy, gx, gy + 86, { width: 7, color: COL.heat }); dot(c, gx, gy, 11, COL.heat); txt(c, '무게중심', gx + 18, gy - 14, { size: 22, weight: 700, color: COL.heat, halo: true });
    dot(c, px, py, 10, COL.ink); txt(c, '받침점', px + 14, py + 36, { size: 21, weight: 700, color: COL.ink });
    pill(c, over ? '연직선이 받침점을 벗어났다 → 넘어진다' : a.get() ? '연직선이 받침점 안쪽 → 놓으면 제자리로 돌아온다' : '바닥에 놓인 상자 : 안정한 평형', 450, 48, over ? COL.pen : COL.good, { align: 'center', size: 25 });
    txt(c, '이 상자가 버티는 가장 큰 각도 ≈ ' + Math.round(lim * 180 / Math.PI) + '°', 450, 100, { size: 23, weight: 600, align: 'center', color: COL['ink-2'] });
    txt(c, '바닥이 넓을수록 · 무게중심이 낮을수록 잘 넘어지지 않는다', 450, 566, { size: 22, weight: 600, align: 'center', color: COL.muted });
  } });
};
/** 안정 · 불안정 · 중립 평형 : 골짜기 · 꼭대기 · 평지의 공 */
LAB.stable = function () {
  let k = 0, t = 0;
  const seg = LAB.seg(['안정 평형', '불안정 평형', '중립 평형'], 0, function (i) { k = i; t = 0; });
  return LAB.viz({ ctrl: [seg, KIT.btn('톡 건드리기', function () { t = 0.001; })], draw: function (c, dt) {
    if (t) t += dt;
    const f = [function (x) { return -x * x / 420; }, function (x) { return x * x / 420; }, function () { return 0; }][k], y0 = [420, 240, 340][k], pts = [];
    for (let x = -330; x <= 330; x += 6) pts.push([450 + x, y0 + f(x)]);
    c.fillStyle = COL['panel-2']; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.lineTo(780, 560); c.lineTo(120, 560); c.closePath(); c.fill(); KIT.line(c, pts, COL['ink-2'], 6);
    const x = !t ? 0 : k === 0 ? 120 * Math.exp(-t * 0.5) * Math.sin(3 * t) : k === 1 ? Math.min(300, 6 * Math.exp(t * 2.2)) : 130 * (1 - Math.exp(-t * 1.6));
    const by = y0 + f(x) - 30; dot(c, 450 + x, by, 28, COL.heat); dot(c, 450 + x - 9, by - 9, 7, rgba('#ffffff', 0.5));
    if (t && k < 2 && Math.abs(x) > 8 && Math.abs(x) < 295) arrow(c, 450 + x, by - 52, 450 + x + (k ? 1 : -1) * Math.sign(x) * 80, by - 52, { width: 7, color: k ? COL.pen : COL.good });
    pill(c, ['건드려도 제자리로 돌아온다 (무게중심이 올라가므로)', '건드리면 더 멀어진다 (무게중심이 내려가므로)', '건드린 자리에 그대로 멈춘다 (무게중심 높이가 그대로)'][k], 450, 60, [COL.good, COL.pen, COL.cold][k], { align: 'center', size: 25 });
  } });
};
/** 등가속도 운동 : 자동차와 위치 · 속도 · 가속도 그래프 */
LAB.kin = function (o) {
  o = o || {};
  const T = 6, ck = LAB.clock(), v0 = LAB.sl('처음 속도 v_0'.replace('_0', '₀'), 0, 10, 1, o.v0 === undefined ? 2 : o.v0, function (v) { return v + ' m/s'; }), a = LAB.sl('가속도 a', -3, 3, 0.5, o.a === undefined ? 2 : o.a, function (v) { return KIT.fmt(v, 1) + ' m/s²'; });
  [v0, a].forEach(function (s) { s.input.addEventListener('input', function () { ck.set(0); }); });
  return LAB.viz({ ctrl: [LAB.pause(ck), LAB.again(ck)], sl: [v0, a], draw: function (c, dt) {
    let t = ck.step(dt); if (t > T + 1) { ck.set(0); t = 0; } t = Math.min(t, T);
    const V = v0.get(), A = a.get(), v = function (u) { return V + A * u; }, s = function (u) { return V * u + A * u * u / 2; };
    const S = Math.max(20, Math.abs(s(T)), A < 0 && V ? V * V / (2 * -A) : 0) * 1.05, neg = s(T) < 0 || v(T) < 0;
    const x0 = neg ? 450 : 70, sx = (neg ? 370 : 760) / S, X = x0 + s(t) * sx;
    KIT.ground(c, 30, 130, 840); KIT.dash(c, x0, 40, x0, 130, COL.muted, 3); txt(c, '출발', x0, 28, { size: 19, align: 'center', color: COL.muted });
    c.fillStyle = COL.cold; rrect(c, X - 40, 88, 80, 26, 8); c.fill(); rrect(c, X - 24, 70, 48, 26, 8); c.fill(); dot(c, X - 22, 118, 11, COL.ink); dot(c, X + 22, 118, 11, COL.ink);
    KIT.vec(c, X, 56, clamp(v(t) * 9, -170, 170), 0, COL.energy, 'v', { size: 24 });
    txt(c, 't = ' + KIT.fmt(t, 1) + ' s', 860, 164, { size: 24, weight: 700, align: 'right', mono: true });
    const vm = Math.max(12, Math.abs(V), Math.abs(v(T))) * 1.1;
    const g1 = LAB.graph(c, { x: 60, y: 230, w: 350, h: 290, x0: 0, x1: T, y0: v(T) < 0 ? -vm : 0, y1: vm, xl: 't (s)', yl: '속도 (m/s)', xt: [1, 2, 3, 4, 5, 6] });
    g1.area(v, 0, t, rgba(COL.energy, 0.2)); g1.fn(v, 0, T, COL.energy, 5); g1.dot(t, v(t), COL.pen, 11);
    const g2 = LAB.graph(c, { x: 510, y: 230, w: 350, h: 290, x0: 0, x1: T, y0: s(T) < 0 ? -S : 0, y1: S, xl: 't (s)', yl: '위치 (m)', xt: [1, 2, 3, 4, 5, 6] });
    g2.fn(s, 0, T, COL.cold, 5); g2.dot(t, s(t), COL.pen, 11);
    const k = v(t), e = 0.7; g2.fn(function (u) { return s(t) + k * (u - t); }, Math.max(0, t - e), Math.min(T, t + e), COL.pen, 4, [8, 7]);
    txt(c, 'v = ' + KIT.fmt(v(t), 1) + ' m/s (넓이 = 이동한 변위)', 60, 576, { size: 21, weight: 700, color: COL.energy }); txt(c, 's = ' + KIT.fmt(s(t), 1) + ' m (기울기 = 속도)', 510, 576, { size: 21, weight: 700, color: COL.cold });
  } });
};
/** 같은 시간마다 찍은 사진 : 1 : 3 : 5 : 7 */
LAB.strobe = function () {
  const ck = LAB.clock(); let k = 0;
  const seg = LAB.seg(['빗면을 굴러 내려오는 공', '떨어지는 공'], 0, function (i) { k = i; ck.set(0); });
  return LAB.viz({ ctrl: [seg, LAB.again(ck)], draw: function (c, dt) {
    const t = Math.min(4, ck.step(dt) * 0.9), N = 4, cols = [COL.cold, COL.good, COL.energy, COL.heat];
    const P = k ? function (u) { return [330, 50 + u * u * 31]; } : function (u) { const s = u * u / 16; return [90 + 700 * s, 120 + 330 * s]; };
    if (k) { KIT.dash(c, 330, 50, 330, 546, COL.line, 4); KIT.ground(c, 200, 572, 280); } else { c.fillStyle = COL['panel-2']; c.beginPath(); c.moveTo(70, 134); c.lineTo(810, 482); c.lineTo(70, 482); c.closePath(); c.fill(); KIT.line(c, [[70, 134], [810, 482]], COL['ink-2'], 6); KIT.ground(c, 50, 482, 800); }
    for (let i = 0; i <= N; i++) if (t >= i) { const p = P(i); c.globalAlpha = 0.35; dot(c, p[0], p[1], 22, COL.ink); c.globalAlpha = 1; txt(c, i + '초', p[0] + (k ? -46 : 0), p[1] + (k ? 0 : -40), { size: 21, weight: 700, align: 'center', color: COL.muted }); }
    for (let i = 1; i <= N; i++) if (t >= i) { const a = P(i - 1), b = P(i), ox = k ? 70 : -28, oy = k ? 0 : 62; KIT.line(c, [[a[0] + ox, a[1] + oy], [b[0] + ox, b[1] + oy]], cols[i - 1], 9); txt(c, (2 * i - 1) + '칸', (a[0] + b[0]) / 2 + ox + (k ? 26 : -8), (a[1] + b[1]) / 2 + oy + (k ? 0 : 30), { size: 24, weight: 700, color: cols[i - 1], align: k ? 'left' : 'center', halo: true }); }
    const q = P(t); dot(c, q[0], q[1], 22, COL.heat);
    txt(c, '1초마다 간 거리', k ? 560 : 430, k ? 180 : 50, { size: 24, weight: 700 }); txt(c, '1 : 3 : 5 : 7 …', k ? 560 : 624, k ? 222 : 50, { size: 30, weight: 700, color: COL.energy });
    txt(c, '출발부터 간 거리', k ? 560 : 430, k ? 300 : 96, { size: 24, weight: 700 }); txt(c, '1 : 4 : 9 : 16 (∝ t²)', k ? 560 : 624, k ? 342 : 96, { size: 26, weight: 700, color: COL.heat });
  } });
};
/** 알짜힘과 가속도 : F = ma, 마찰 있고 없고 */
LAB.push = function () {
  const F = LAB.sl('미는 힘 F', 0, 40, 2, 20, function (v) { return v + ' N'; }), m = LAB.sl('질량 m', 1, 8, 1, 4, function (v) { return v + ' kg'; }), fr = LAB.seg(['마찰 없음', '운동 마찰력 8 N'], 0, function () { x = 0; v = 0; });
  let x = 0, v = 0;
  return LAB.viz({ ctrl: [fr], sl: [F, m], draw: function (c, dt) {
    const f = fr.get() ? 8 : 0, net0 = F.get() - f, net = net0 > 0 || v > 0 ? net0 : 0, a = net / m.get();
    v = Math.max(0, v + a * dt); x += v * dt * 26; const s = 74 + m.get() * 9; if (90 + x + s + F.get() * 5 > 830) { x = 0; v = 0; }
    const X = 90 + x, y = 400;
    KIT.ground(c, 30, y, 840); for (let i = 0; i <= 8; i++) { c.fillStyle = COL.line; c.fillRect(60 + i * 100, y + 26, 3, 14); }
    KIT.box(c, X, y - s, s, s, rgba(COL.cold, 0.18), COL.cold); txt(c, m.get() + ' kg', X + s / 2, y - s / 2, { size: 25, weight: 700, align: 'center', color: COL.cold });
    KIT.vec(c, X + s, y - s / 2, F.get() * 5, 0, COL.heat, 'F'); if (f && (v > 0 || F.get())) KIT.vec(c, X, y - 14, -Math.min(f, F.get() || f) * 6, 0, COL.pen, 'f', { size: 24 });
    txt(c, '알짜힘 = ' + (f ? F.get() + ' − ' + Math.min(f, Math.max(F.get(), v ? f : 0)) : F.get()) + ' = ' + KIT.fmt(net, 0) + ' N', 50, 60, { size: 27, weight: 700, color: COL.heat });
    txt(c, '가속도 a = 알짜힘 ÷ 질량 = ' + KIT.fmt(net, 0) + ' ÷ ' + m.get() + ' = ' + KIT.fmt(a, 2) + ' m/s²', 50, 108, { size: 27, weight: 700, color: COL.energy });
    txt(c, '지금 속력 ' + KIT.fmt(v, 1) + ' m/s', 50, 156, { size: 24, weight: 600, color: COL['ink-2'] });
    pill(c, net > 0 ? '힘이 클수록 · 질량이 작을수록 빨리 빨라진다' : v > 0 ? '알짜힘이 0 : 속력이 그대로' : '알짜힘이 0 : 멈춘 채 그대로', 450, 530, net > 0 ? COL.energy : COL.muted, { align: 'center', size: 25 });
  } });
};
/** 작용 반작용 : 서로 미는 두 사람 */
LAB.pair = function () {
  const ck = LAB.clock(); ck.play(false);
  const m1 = LAB.sl('왼쪽 질량', 30, 90, 10, 60, function (v) { return v + ' kg'; }), m2 = LAB.sl('오른쪽 질량', 30, 90, 10, 30, function (v) { return v + ' kg'; });
  const man = function (c, x, y, k, col, dir) { dot(c, x, y - 150 * k, 24 * k, col); c.strokeStyle = col; c.lineWidth = 16 * k; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - 122 * k); c.lineTo(x, y - 60 * k); c.lineTo(x - 16 * k, y - 8); c.moveTo(x, y - 60 * k); c.lineTo(x + 16 * k, y - 8); c.moveTo(x, y - 106 * k); c.lineTo(x + dir * 46 * k, y - 100 * k); c.stroke(); };
  return LAB.viz({ ctrl: [KIT.btn('서로 밀기', function () { ck.set(0); ck.play(true); }, true)], sl: [m1, m2], draw: function (c, dt) {
    const t = ck.step(dt), a = m1.get(), b = m2.get(), P = 180, v1 = P / a, v2 = P / b; if (t > 3.2) { ck.play(false); ck.set(0); }
    const u = Math.max(0, t - 0.35), x1 = 390 - v1 * u * 34, x2 = 510 + v2 * u * 34, y = 420, push = t > 0 && t < 0.6;
    c.fillStyle = rgba(COL.cold, 0.12); c.fillRect(20, y, 860, 90); txt(c, '미끄러운 얼음판 (마찰 없음)', 450, y + 60, { size: 21, align: 'center', color: COL.muted });
    man(c, x1, y, 0.7 + a / 220, COL.cold, 1); man(c, x2, y, 0.7 + b / 220, COL.heat, -1);
    if (push || t === 0) { arrow(c, x1 - 20, 200, x1 - 170, 200, { width: 9, color: COL.pen }); arrow(c, x2 + 20, 200, x2 + 170, 200, { width: 9, color: COL.pen }); txt(c, '오른쪽 사람이 왼쪽 사람을 미는 힘', x1 - 95, 168, { size: 20, weight: 700, align: 'center', color: COL.pen }); txt(c, '왼쪽 사람이 오른쪽 사람을 미는 힘', x2 + 95, 168, { size: 20, weight: 700, align: 'center', color: COL.pen }); }
    else { KIT.vec(c, x1, 230, -v1 * 22, 0, COL.energy, KIT.fmt(v1, 1) + ' m/s', { size: 23, off: 54 }); KIT.vec(c, x2, 230, v2 * 22, 0, COL.energy, KIT.fmt(v2, 1) + ' m/s', { size: 23, off: 54 }); }
    pill(c, '두 힘은 크기가 같고 방향이 반대, 받는 물체가 서로 다르다', 450, 44, COL.pen, { align: 'center', size: 24 });
    txt(c, '힘은 같아도 질량이 작은 쪽이 더 빨리 밀려난다 · 운동량 크기는 ' + a + ' × ' + KIT.fmt(v1, 1) + ' = ' + b + ' × ' + KIT.fmt(v2, 1) + ' 로 같다', 450, 98, { size: 21, weight: 600, align: 'center', color: COL['ink-2'] });
  } });
};
/** 충돌 : 탄성 · 비탄성 · 완전 비탄성 */
LAB.collide = function (o) {
  o = o || {}; let kind = o.kind || 0, x1 = 150, x2 = 560, v1, v2, hit = false, wait = 0;
  const E = [1, 0.5, 0], N = ['탄성 충돌', '비탄성 충돌', '붙어서 함께 (완전 비탄성)'], kg = function (v) { return v + ' kg'; }, ms = function (v) { return KIT.fmt(v, 1) + ' m/s'; };
  const m1 = LAB.sl('m₁', 1, 5, 1, 2, kg, '60px'), u1 = LAB.sl('v₁', 1, 6, 0.5, 4, ms, '60px'), m2 = LAB.sl('m₂', 1, 5, 1, 2, kg, '60px'), u2 = LAB.sl('v₂', -4, 2, 0.5, o.u2 === undefined ? 0 : o.u2, ms, '60px');
  const re = function () { x1 = 150; x2 = 560; v1 = u1.get(); v2 = u2.get(); hit = false; wait = 0; };
  [m1, u1, m2, u2].forEach(function (s) { s.input.addEventListener('input', re); }); re();
  const seg = LAB.seg(N, kind, function (i) { kind = i; re(); });
  const two = function (a, b) { return h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:4px 26px' }, a.el, b.el); };
  return LAB.viz({ h: 580, ctrl: [seg, KIT.btn('다시', re)], sl: [two(m1, u1), two(m2, u2)], draw: function (c, dt) {
    const a = m1.get(), b = m2.get(), s1 = 54 + a * 9, s2 = 54 + b * 9, S = 48, end = hit && (x2 + s2 > 720 || x1 < 100); if (!end) { x1 += v1 * dt * S; x2 += v2 * dt * S; }
    if (!hit && x1 + s1 >= x2) { const V = (a * v1 + b * v2) / (a + b), e = E[kind], r = v1 - v2; v1 = V - e * b * r / (a + b); v2 = V + e * a * r / (a + b); hit = true; x1 = x2 - s1; }
    if (hit) { wait += dt; if (wait > 5) re(); } else if (x1 > 900 || x2 < -100 || u1.get() <= u2.get()) { wait += dt; if (wait > 3.4) re(); }
    const y = 250; KIT.ground(c, 30, y, 840);
    [[x1, s1, a, v1, COL.cold], [x2, s2, b, v2, COL.heat]].forEach(function (q) { KIT.box(c, q[0], y - q[1], q[1], q[1], rgba(q[4], 0.2), q[4]); txt(c, q[2] + ' kg', q[0] + q[1] / 2, y - q[1] / 2, { size: 23, weight: 700, align: 'center', color: q[4] }); const one = hit && kind === 2; if (!one || q[4] === COL.heat) KIT.vec(c, one ? (x1 + x2 + s2) / 2 : q[0] + q[1] / 2, y - Math.max(q[1], one ? s1 : 0) - (q[4] === COL.heat ? 26 : 62), q[3] * 20, 0, one ? COL.energy : q[4], KIT.fmt(q[3], 2) + ' m/s', { size: 21, off: 48 }); });
    const p0 = a * u1.get() + b * u2.get(), k0 = (a * u1.get() * u1.get() + b * u2.get() * u2.get()) / 2, k = (a * v1 * v1 + b * v2 * v2) / 2, p = a * v1 + b * v2;
    const row = function (y1, name, v, max, col, unit) { txt(c, name, 40, y1, { size: 23, weight: 700, color: col }); c.fillStyle = COL['panel-2']; rrect(c, 260, y1 - 18, 440, 36, 8); c.fill(); c.fillStyle = col; rrect(c, 260, y1 - 18, Math.max(2, 440 * clamp(Math.abs(v) / (max || 1), 0, 1)), 36, 8); c.fill(); txt(c, KIT.fmt(v, 1) + unit, 720, y1, { size: 24, weight: 700, color: col }); };
    row(350, '운동량의 합', p, Math.max(Math.abs(p0), 0.1) * 1.15, COL.energy, ' kg·m/s'); row(410, '운동 에너지의 합', k, k0 * 1.15, COL.heat, ' J');
    pill(c, !hit ? '부딪치기 전' : kind === 0 ? '운동량도 운동 에너지도 그대로' : '운동량은 그대로 · 운동 에너지는 ' + KIT.fmt((1 - k / k0) * 100, 0) + '% 줄었다 (열 · 소리 · 찌그러짐)', 450, 490, !hit ? COL.muted : kind ? COL.pen : COL.good, { align: 'center', size: 25 });
  } });
};
/** 충격량 : 넓이는 같고, 받는 시간이 길수록 힘이 작다 */
LAB.impulse = function () {
  const T = LAB.sl('힘을 받는 시간', 0.02, 0.2, 0.01, 0.04, function (v) { return KIT.fmt(v, 2) + ' s'; }), ck = LAB.clock();
  T.input.addEventListener('input', function () { ck.set(0); });
  return LAB.viz({ sl: [T], ctrl: [LAB.again(ck, '다시 떨어뜨리기')], draw: function (c, dt) {
    const tt = T.get(), I = 1.2, Fm = I / tt * Math.PI / 2, t = ck.step(dt); if (t > 3.5) ck.set(0);
    const soft = tt > 0.09, th = 14 + tt * 380, fall = Math.min(1, t / 0.8), sink = t > 0.8 ? Math.min(1, (t - 0.8) / (tt * 6)) : 0, gy = 470;
    KIT.ground(c, 40, gy, 330); c.fillStyle = soft ? rgba(COL.energy, 0.3) : COL.line; rrect(c, 90, gy - th + sink * th * 0.45, 230, th - sink * th * 0.45, 10); c.fill();
    const y = 90 + (gy - th - 34 - 90) * fall * fall + sink * th * 0.45, broken = !soft && t > 1; c.save(); c.translate(205, y); c.scale(1, 1.25); dot(c, 0, 0, 27, broken ? COL.pen : COL.heat); c.restore();
    if (broken) KIT.line(c, [[186, y - 8], [198, y + 6], [206, y - 10], [216, y + 8], [226, y - 4]], COL.panel, 4);
    if (t > 0.8 && sink < 1) arrow(c, 205, y + 60, 205, y + 60 - clamp(Fm * 1.4, 20, 130), { width: 9, color: COL.pen });
    txt(c, soft ? '두꺼운 방석' : '얇은 받침', 205, gy + 44, { size: 22, weight: 700, align: 'center', color: COL.muted }); txt(c, '달걀', 205, 44, { size: 22, weight: 700, align: 'center', color: COL.heat });
    const g = LAB.graph(c, { x: 480, y: 90, w: 370, h: 380, x0: 0, x1: 0.22, y0: 0, y1: 100, xl: '시간 (s)', yl: '힘 (N)', xt: [0.05, 0.1, 0.15, 0.2], yt: [25, 50, 75, 100] });
    const f = function (u) { return u < 0 || u > tt ? 0 : Fm * Math.sin(Math.PI * u / tt); }; g.area(f, 0, tt, rgba(COL.energy, 0.25)); g.fn(f, 0, tt, COL.energy, 5);
    KIT.dash(c, g.X(0), g.Y(I / tt), g.X(tt), g.Y(I / tt), COL.pen, 4); txt(c, '평균 힘 ' + KIT.fmt(I / tt, 0) + ' N', tt > 0.12 ? g.X(tt) - 110 : g.X(tt) + 12, tt > 0.12 ? g.Y(Fm) - 26 : g.Y(I / tt), { size: 23, weight: 700, color: COL.pen, halo: true });
    txt(c, '넓이 = 충격량 = 1.2 N·s (늘 같다)', 665, 540, { size: 23, weight: 700, align: 'center', color: COL.energy });
  } });
};
/** 마찰력 : 미는 힘을 키우면 */
LAB.fric = function () {
  const F = LAB.sl('미는 힘 F', 0, 60, 1, 15, function (v) { return v + ' N'; }), FM = 40, FK = 28; let x = 0, v = 0;
  return LAB.viz({ sl: [F], draw: function (c, dt) {
    const p = F.get(), move = v > 0.01 ? p > FK || v > 0 : p > FM; if (move) v = Math.max(0, v + (p - FK) / 5 * dt); else v = 0; x += v * dt * 24; if (x > 200) x = 0;
    const f = v > 0 || p > FM ? FK : p, X = 200 + x;
    KIT.ground(c, 40, 200, 820); KIT.box(c, X, 100, 120, 100, rgba(COL.cold, 0.18), COL.cold); KIT.vec(c, X + 120, 150, p * 4, 0, COL.heat, 'F', { size: 25 }); KIT.vec(c, X, 186, -f * 4, 0, COL.pen, 'f', { size: 25 });
    pill(c, f < FK || (v === 0 && p <= FM) ? '안 움직인다 : 마찰력 = 미는 힘 = ' + p + ' N' : '미끄러진다 : 운동 마찰력 ' + FK + ' N 으로 일정', 450, 40, v > 0 ? COL.heat : COL.good, { align: 'center', size: 25 });
    const g = LAB.graph(c, { x: 110, y: 300, w: 680, h: 230, x0: 0, x1: 62, y0: 0, y1: 48, xl: '미는 힘 (N)', yl: '마찰력 (N)', xt: [10, 20, 30, 40, 50, 60] });
    g.pts([[0, 0], [FM, FM]], COL.pen, 6); g.pts([[FM, FM], [FM + 0.5, FK], [61, FK]], COL.pen, 6); g.dot(p, f, COL.heat, 12);
    txt(c, '정지 마찰력', g.X(14), g.Y(27), { size: 21, weight: 700, color: COL.pen }); txt(c, '최대 정지 마찰력 μ_{s}F_{N}', g.X(FM) + 14, g.Y(FM) - 6, { size: 21, weight: 700, color: COL.pen, halo: true }); txt(c, '운동 마찰력 μ_{k}F_{N}', g.X(46), g.Y(FK) + 26, { size: 21, weight: 700, color: COL.pen });
  } });
};
/** 포물선 운동 */
LAB.proj = function (o) {
  o = o || {}; const g = 10, v0 = LAB.sl('처음 속력', 10, 30, 1, o.v || 25, function (v) { return v + ' m/s'; }), a = LAB.sl('던진 각도', 15, 75, 5, o.a || 45, function (v) { return v + '°'; }), ck = LAB.clock();
  [v0, a].forEach(function (s) { s.input.addEventListener('input', function () { ck.set(0); }); });
  return LAB.viz({ ctrl: [LAB.pause(ck), LAB.again(ck)], sl: [v0, a], draw: function (c, dt) {
    const V = v0.get(), th = a.get() * Math.PI / 180, vx = V * Math.cos(th), vy = V * Math.sin(th), T = 2 * vy / g, R = vx * T, H = vy * vy / (2 * g), S = 8.4, X0 = 60, Y0 = 520;
    let t = ck.step(dt); if (t > T + 1.4) { ck.set(0); t = 0; } t = Math.min(t, T);
    KIT.ground(c, 30, Y0, 840); for (let i = 10; i <= 90; i += 10) { c.fillStyle = COL.muted; c.fillRect(X0 + i * S, Y0, 2, 12); txt(c, i, X0 + i * S, Y0 + 36, { size: 18, align: 'center', color: COL.muted }); }
    [15, 30, 45, 60, 75].forEach(function (d) { const q = d * Math.PI / 180, L = 2 * V * V * Math.sin(q) * Math.cos(q) / g, p = []; for (let i = 0; i <= 60; i++) { const x = L * i / 60; p.push([X0 + x * S, Y0 - (x * Math.tan(q) - g * x * x / (2 * V * V * Math.cos(q) * Math.cos(q))) * S]); } KIT.line(c, p, COL.line, 2); if (V > 15) txt(c, d + '°', p[30][0], p[30][1] - 14, { size: 17, align: 'center', color: COL.muted }); });
    const at = function (u) { return [X0 + vx * u * S, Y0 - (vy * u - g * u * u / 2) * S]; }, p = []; for (let i = 0; i <= 80; i++) p.push(at(t * i / 80)); KIT.line(c, p, COL.heat, 5);
    const q = at(t), wy = vy - g * t; dot(c, q[0], q[1], 14, COL.heat); KIT.vec(c, q[0], q[1], Math.min(vx * 4.2, Math.max(20, 850 - q[0])), 0, COL.cold, 'v_{x}', { size: 22, width: 5, head: 18 }); KIT.vec(c, q[0], q[1], 0, Math.min(-wy * 4.2, Math.max(20, 536 - q[1])), COL.good, 'v_{y}', { size: 22, width: 5, head: 18 });
    txt(c, 't = ' + KIT.fmt(t, 1) + ' s', 40, 36, { size: 24, weight: 700, mono: true }); txt(c, '수평 : 속도가 그대로 ' + KIT.fmt(vx, 1) + ' m/s', 200, 36, { size: 23, weight: 700, color: COL.cold }); txt(c, '연직 : 1초에 10 m/s 씩 변함 ' + KIT.fmt(wy, 1) + ' m/s', 200, 70, { size: 23, weight: 700, color: COL.good });
    txt(c, '도달 거리 ' + KIT.fmt(R, 1) + ' m · 최고 높이 ' + KIT.fmt(H, 1) + ' m · 떠 있는 시간 ' + KIT.fmt(T, 1) + ' s', 450, 584, { size: 23, weight: 700, align: 'center', color: COL.heat });
  } });
};
/** 용수철 진동 : 위치 · 에너지 */
LAB.sho = function (o) {
  o = o || {}; const A = LAB.sl('진폭 A', 0.5, 2, 0.1, 1.5, function (v) { return KIT.fmt(v, 1) + ' m'; }), k = LAB.sl('용수철 상수 k', 2, 20, 1, 8, function (v) { return v + ' N/m'; }), m = LAB.sl('질량 m', 0.5, 4, 0.5, 2, function (v) { return KIT.fmt(v, 1) + ' kg'; }); let ph = 0;
  return LAB.viz({ h: 580, sl: [A, k, m], draw: function (c, dt) {
    const w = Math.sqrt(k.get() / m.get()), T = LAB.TAU / w; ph += w * dt; const a = A.get(), x = a * Math.cos(ph), X = 450 + x * 105, y = 130;
    c.fillStyle = COL['ink-2']; c.fillRect(60, 60, 14, 120); KIT.ground(c, 60, 180, 780); KIT.spring(c, 74, y, X - 45, y, 12, 20, COL['ink-2']); KIT.box(c, X - 45, y - 48, 90, 96, rgba(COL.heat, 0.2), COL.heat);
    KIT.dash(c, 450, 40, 450, 200, COL.muted, 3); txt(c, '평형점 x = 0', 450, 24, { size: 20, align: 'center', color: COL.muted }); KIT.vec(c, X, y - 66, -k.get() * x * 9, 0, COL.pen, 'F = −kx', { size: 21, off: 50, width: 6 });
    const g = LAB.graph(c, { x: 80, y: 280, w: 480, h: 230, x0: 0, x1: 8, y0: -2.2, y1: 2.2, xl: 't (s)', yl: 'x (m)', yt: [-2, -1, 1, 2] }); g.fn(function (u) { return a * Math.cos(w * u); }, 0, 8, COL.heat, 5, null, 260); const u = (ph / w) % T; g.dot(u, x, COL.pen, 11);
    if (T < 8) { KIT.dash(c, g.X(0), g.Y(-2.2) + 14, g.X(T), g.Y(-2.2) + 14, COL.energy, 4); txt(c, 'T', g.X(T / 2), g.Y(-2.2) + 36, { size: 21, weight: 700, align: 'center', color: COL.energy }); txt(c, '주기 T = 2π√(m/k) = ' + KIT.fmt(T, 2) + ' s', g.X(0) + 60, 240, { size: 23, weight: 700, color: COL.energy }); }
    const E = k.get() * a * a / 2, U = k.get() * x * x / 2; LAB.bar(c, 650, 500, 56, 200, U / E * 0.94, COL.energy, '탄성'); LAB.bar(c, 730, 500, 56, 200, (1 - U / E) * 0.94, COL.heat, '운동'); LAB.bar(c, 810, 500, 56, 200, 0.94, COL.good, '합');
    txt(c, '에너지 (합은 늘 ' + KIT.fmt(E, 1) + ' J)', 756, 262, { size: 21, weight: 700, align: 'center', color: COL.good });
  } });
};
/** 저항이 있는 낙하 : 종단 속력 */
LAB.terminal = function () {
  const m = LAB.sl('질량 m', 20, 100, 10, 60, function (v) { return v + ' kg'; }); let k = 0, t = 0;
  const seg = LAB.seg(['낙하산 접음', '낙하산 폄'], 0, function (i) { k = i; t = 0; }); m.input.addEventListener('input', function () { t = 0; });
  return LAB.viz({ ctrl: [seg, KIT.btn('다시', function () { t = 0; })], sl: [m], draw: function (c, dt) {
    t += dt * 3; const b = k ? 60 : 12, g = 10, M = m.get(), vt = M * g / b, tau = M / b, v = vt * (1 - Math.exp(-t / tau)), f = v / vt;
    c.strokeStyle = COL.line; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = 580 - ((t * v * 14 + i * 90) % 700); c.beginPath(); c.moveTo(40 + (i * 67) % 260, y); c.lineTo(40 + (i * 67) % 260, y + 24 + v * 2); c.stroke(); }
    const x = 180, y = 330; if (k) { c.fillStyle = rgba(COL.energy, 0.35); c.beginPath(); c.arc(x, y - 110, 92, Math.PI, 0); c.closePath(); c.fill(); KIT.line(c, [[x - 92, y - 110], [x, y - 30], [x + 92, y - 110]], COL.muted, 3); } dot(c, x, y - 22, 20, COL.heat); c.fillStyle = COL.heat; rrect(c, x - 17, y - 4, 34, 58, 12); c.fill();
    KIT.vec(c, x + 60, y, 0, 120, COL.heat, 'mg', { size: 23 }); KIT.vec(c, x + 60, y - 4, 0, -120 * f, COL.cold, 'bv', { size: 23 });
    pill(c, f > 0.98 ? '저항력 = 무게 → 가속도 0 → 종단 속력' : '저항력이 커지는 중 → 가속도가 줄어드는 중', 450, 40, f > 0.98 ? COL.good : COL.muted, { align: 'center', size: 25 });
    const G = LAB.graph(c, { x: 420, y: 130, w: 430, h: 370, x0: 0, x1: 30, y0: 0, y1: 90, xl: 't (s)', yl: '속력 (m/s)', xt: [10, 20, 30], yt: [20, 40, 60, 80] });
    G.fn(function (u) { return g * u; }, 0, 9, COL.muted, 3, [8, 8]); txt(c, '회색 점선 : 저항이 없다면', 850, 560, { size: 20, align: 'right', color: COL.muted }); G.fn(function (u) { return vt * (1 - Math.exp(-u / tau)); }, 0, 30, COL.line, 4); G.fn(function (u) { return vt * (1 - Math.exp(-u / tau)); }, 0, Math.min(30, t), COL.heat, 6); KIT.dash(c, G.X(0), G.Y(vt), G.X(30), G.Y(vt), COL.good, 3);
    txt(c, '종단 속력 mg/b = ' + KIT.fmt(vt, 0) + ' m/s', G.X(29), G.Y(vt) - 18, { size: 22, weight: 700, align: 'right', color: COL.good, halo: true }); txt(c, '지금 ' + KIT.fmt(v, 0) + ' m/s', 420, 560, { size: 24, weight: 700, color: COL.heat });
  } });
};
/** 한 물체가 받는 두 힘 : 알짜힘과 힘의 평형 */
LAB.netF = function (o) {
  o = o || {}; const n = function (v) { return v + ' N'; }, a = LAB.sl('왼쪽으로 F₁', 0, 20, 1, o.a === undefined ? 6 : o.a, n), b = LAB.sl('오른쪽으로 F₂', 0, 20, 1, o.b === undefined ? 10 : o.b, n); let x = 0, v = 0; const re = function () { x = 0; v = 0; };
  return LAB.viz({ h: 520, ctrl: [KIT.btn('가운데에서 다시', re), KIT.btn('등속으로 움직이는 중에', function () { x = -240; v = 60; })], sl: [a, b], draw: function (c, dt) {
    const F = b.get() - a.get(); v += F * 9 * dt; x += v * dt; if (Math.abs(x) > 300) { x = F || v ? (x > 0 ? -300 : 300) : 0; v = F ? 0 : v; if (F) x = 0; }
    const X = 450 + x, y = 340; KIT.ground(c, 30, y, 840); KIT.box(c, X - 50, y - 96, 100, 96, mix(COL.panel, COL.cold, 0.22), COL.cold); txt(c, '2 kg', X, y - 48, { size: 26, weight: 700, align: 'center', color: COL.cold });
    if (a.get()) KIT.vec(c, X - 50, y - 48, -Math.min(30 + a.get() * 6, X - 90), 0, COL.good, 'F₁', { size: 26 }); if (b.get()) KIT.vec(c, X + 50, y - 48, Math.min(30 + b.get() * 6, 810 - X), 0, COL.heat, 'F₂', { size: 26 });
    if (F) KIT.vec(c, X, y - 128, Math.sign(F) * (24 + Math.abs(F) * 5), 0, COL.energy, '알짜힘', { size: 24, off: 46 });
    txt(c, '알짜힘 = ' + b.get() + ' − ' + a.get() + ' = ' + num(F, 0) + ' N', 450, 46, { size: 32, weight: 700, align: 'center', color: COL.energy }); pill(c, F ? '알짜힘이 있다 → 속도가 변한다' : Math.abs(v) > 1 ? '알짜힘 0 → 등속 직선 운동을 계속한다' : '알짜힘 0 → 힘의 평형 : 멈춘 채 그대로', 450, 104, F ? COL.pen : COL.good, { align: 'center', size: 25 });
    txt(c, '방향 : 오른쪽을 (+) 로 정했다', 450, 440, { size: 23, align: 'center', color: COL.muted }); txt(c, '지금 속도 ' + num(v / 30, 1) + ' m/s · 가속도 ' + num(F / 2, 1) + ' m/s²', 450, 482, { size: 25, weight: 700, align: 'center', color: COL['ink-2'] });
  } });
};
