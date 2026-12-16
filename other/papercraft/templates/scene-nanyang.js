// =============================================================================
// papercraft / 南洋复古森系 · 热带雨林树屋  —— 朱悦欣个人网站首页场景
// 基于 papercraft skill (MIT, xikhar/papercraft) 的 harness 与纸艺工具构建。
// 风格：经典南洋配色（墨绿 / 藤黄 / 做旧米 / 木棕 / 陶土红），
//       哑光卡纸、深棕切边+受光侧高光、纸纤维、柔和有色投影、纸片铰链弹出。
// 无 hero（diorama 静态展示），尊重 prefers-reduced-motion。
// =============================================================================
import * as THREE from 'three';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, layeredCard, clusterLayout, crossCard } from 'papercraft/lib/paperkit-3d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { boxHouse } from 'papercraft/examples/built-ground.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';

// ---- 1. 本世界专属配色：经典南洋复古森系 -------------------------------------
const C = {
  ground: '#d9cdb2',      // 做旧米 · 林地地面（印得比卡片更浅更灰）
  wash: '#b9b98f',        // 苔藓水彩洗
  washWarm: '#d6c9a4',    // 暖调洗
  moss: '#6f7d4e',        // 苔绿
  mossDeep: '#4a5b39',    // 深苔
  leafA: '#3c6b4e',       // 墨绿（主叶）
  leafB: '#557a4a',       // 叶绿
  leafC: '#7d9452',       // 嫩叶绿
  palm: '#3f6b4a',        // 棕榈
  banana: '#6d8f42',      // 芭蕉
  trunk: '#6b4a30',       // 木棕（树干）
  trunkDeep: '#4e3524',
  wood: '#a97b4f',        // 暖木（树屋）
  woodDeep: '#7d5837',
  wall: '#e6d6b4',        // 做旧墙
  roof: '#b9603f',        // 陶土红屋顶
  roofDeep: '#8f4630',
  window: '#f2c66a',      // 藤黄窗光
  gold: '#c8a24a',        // 藤黄点缀
  terra: '#b9603f',       // 陶土红
  terraDeep: '#9c4c31',   // 深陶土（信箱暗部）
  ink: '#3a2a1c',         // 墨棕（非纯黑）
  stone: '#9c9377',
  cream: '#f2e8d0',       // 奶油高光（非纯白）
};

// ---- 2. harness：diorama 模式，无 hero、缓慢俯视 ----------------------------
const TX_PLACEHOLDER = -4, TZ_PLACEHOLDER = -8;   // 树屋地标中心（下方复用）
const H = createHarness({
  ground: C.ground,
  stock: '#efe3c8',
  view: { pitch: 34, dist: 54, target: [0, 3.2, -2] },
  bounds: { x0: -40, x1: 40, z0: -40, z1: 30 },
  play: false,
  autoOpen: false,   // 由场景自己 H.cue(H.setOpen(true)) 展开；空点画布不会误折叠整个村庄
  focus: [TX_PLACEHOLDER, 4, TZ_PLACEHOLDER],
  // 南洋晨光：中性偏暖的主光，淡雾、正常曝光，保住墨绿的层次
  light: { key: '#ffe3bd', fill: '#cfd6c0', leak: '#6e5a32', softness: 0.85 },
  lens: { haze: '#dcd0ae', hazeStart: 38, hazeEnd: 100, hazeAmount: 0.16,
          tint: [1.02, 1.0, 0.98], saturation: 1.02, greenDesat: 0.12,
          exposure: 0.95, contrast: 1.12, vignette: 0.05, vignetteColor: '#2a2410' },
});
const { flags } = H;
let RES = 1;
const popup = (pts, paint, o = {}) => H.popup(pts, paint, { res: RES, ...o });

// 减弱动效：系统要求时，纸片直接呈现最终状态，不做铰链弹出
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- 3. 打印地面：苔藓水彩 + 林间小径（本世界的地面，非示例的河流/农田） -------
const pathX = (z) => 3.2 + Math.sin(z * 0.11 + 0.6) * 3.4 + Math.sin(z * 0.21) * 1.6;
H.printGround(({ g, ppu, X, Z, rnd, washes, torn, band, ribbon, drifts }) => {
  washes([C.wash, C.washWarm, C.wash, C.moss, C.washWarm]);
  // 小径：撕边浅色纸带 + 磨损中心（引导视线，弯曲两次）
  torn(band(pathX, (z) => 1.5 + Math.sin(z * 0.35) * 0.16), C.cream);
  ribbon(pathX, 0.85, P2.rgba('#fbf1d8', 0.5), undefined, undefined, 0.22);
  for (const sd of [-1, 1])
    ribbon((z) => pathX(z) + sd * (1.7 + Math.sin(z * 0.35) * 0.16), 0.4,
      P2.rgba(P2.shade(C.moss, -0.15), 0.3), undefined, undefined, 0.16);
  // 落叶与草簇：沿 drift 聚集，南洋的暖色落叶
  drifts((x, y) => {
    if (rnd() < 0.7) {
      g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#5f7d4a' : '#879a54', 0.7);
      g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 5 - rnd() * 6); g.stroke();
    } else {
      g.fillStyle = rnd() < 0.5 ? P2.rgba(C.gold, 0.85) : P2.rgba(C.terra, 0.8);
      g.save(); g.translate(x, y); g.rotate(rnd() * 3);
      g.beginPath(); g.ellipse(0, 0, 3.2, 1.4, 0, 0, 7); g.fill(); g.restore();
    }
  });
});

// ---- 4. 纸艺元件：形状 + 印刷（每件都是分层纸拼贴，切边由 harness 统一处理） ----
let rnd = P2.rng(2026);
const D = P2.draw2;
const between = (a, b) => a + rnd() * (b - a);
const mound = (w, h, lobes = 7, depth = 0.18) => P2.shape.mound(rnd, { w, h, lobes, depth });

// 通用：叶面印刷（墨绿底 + 分层叶脉 + 高光 lip + 暖阴影）
const leafPrint = (base) => (P) => {
  P.fill(P2.shade(base, -0.06));
  P.gradient(P2.shade(base, 0.12), P2.shade(base, -0.14), 0.3);
  P.draw((g) => {                                   // 主脉 + 侧脉，手绘不规则
    g.strokeStyle = P2.rgba(P2.shade(base, -0.45), 0.75); g.lineCap = 'round';
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, P.box.y0 - 2); g.lineTo(0, P.box.y1 + 2); g.stroke();
    g.lineWidth = 1.0;
    for (let y = P.box.y0 + 8; y < P.box.y1; y += 13) {
      g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(-14, y - 4, -22, y - 10); g.stroke();
      g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(14, y - 4, 22, y - 10); g.stroke();
    }
  });
  P.marks('dab', { color: P2.rgba(P2.shade(base, 0.35), 0.45), size: 0.05, density: 0.5 });
  P.innerShade(P2.shade(base, -0.6), { alpha: 0.35, blurPx: 9 });
};

// 龟背竹叶（南洋标志性大叶）：带裂口的圆叶轮廓
const monstera = (w) => {
  const h = w * 0.82, pts = [];
  const lobes = 7;
  pts.push([0, 0]);                                  // 叶柄底
  for (let i = 0; i <= 60; i++) {
    const a = Math.PI * (i / 60);                     // 半圆
    let x = -Math.cos(a) * w / 2, y = Math.sin(a) * h;
    const notch = Math.pow(Math.abs(Math.sin(a * lobes + 0.4)), 8) * h * 0.16;
    y = Math.max(0, y - notch);
    pts.push([x, y]);
  }
  pts.push([0, 0]);
  return P2.roughen(pts, rnd);
};

// 芭蕉/棕榈长叶：细长带尖
const frond = (w, h) => P2.roughen(P2.shape.mound(rnd, { w, h, lobes: 3, depth: 0.5 }), rnd);

// 树屋印刷：做旧墙 + 木板 + 藤黄窗光 + 陶土瓦
const housePrint = (P) => {
  P.gradient(P2.shade(C.wall, 0.1), P2.shade(C.wall, -0.12), 0.4);
  P.draw((g) => {
    const b = P.box;
    g.fillStyle = P2.rgba(C.gold, 0.9);
    g.beginPath(); g.roundRect(b.x0 + b.w * 0.2, b.y0 + b.h * 0.28, b.w * 0.22, b.h * 0.22, 2); g.fill();
    g.beginPath(); g.roundRect(b.x0 + b.w * 0.58, b.y0 + b.h * 0.28, b.w * 0.22, b.h * 0.22, 2); g.fill();
    g.fillStyle = P2.shade(C.woodDeep, -0.1);
    g.fillRect(b.x0 + b.w * 0.44, b.y0 + b.h * 0.5, b.w * 0.12, b.h * 0.5); // 门
  });
  P.marks('panel', { color: P2.rgba(P2.shade(C.wall, -0.5), 0.4), alpha: 0.35, size: 0.14 });
  P.innerShade(P2.shade(C.wall, -0.55), { alpha: 0.4, blurPx: 10 });
};
const roofPrint = (P) => {
  P.gradient(P2.shade(C.roof, 0.12), P2.shade(C.roofDeep, -0.05), 0.5);
  P.marks('scallop', { color: P2.rgba(P2.shade(C.roofDeep, -0.3), 0.6), size: 0.12 });
  P.innerShade(P2.shade(C.roofDeep, -0.5), { alpha: 0.4, blurPx: 8 });
};
const trunkPrint = (P) => {
  P.gradient(P2.shade(C.trunk, 0.1), P2.shade(C.trunkDeep, -0.1), 0.1);
  P.marks('hatch', { color: P2.rgba(P2.shade(C.trunkDeep, -0.3), 0.4), size: 0.1, angle: 0.06 });
  P.innerShade(P2.shade(C.trunkDeep, -0.5), { alpha: 0.35, blurPx: 7 });
};

// ---- 5. 构建世界：树屋地标 + 龟背竹/芭蕉/棕榈层叠 + 苔石 + 暖灯 --------------
// v1.7 可点击物件的位置（世界坐标）：四个宝箱散落在村里，小猪站在小径旁，小信箱立在屋前
const SPOTS = {
  work1: { x: 5.8, z: -3.6, yaw: -0.24 },
  work2: { x: 11.2, z: -2.2, yaw: 0.32 },
  work3: { x: 3.4, z: 1.0, yaw: 0.2 },
  work4: { x: -12.6, z: -2.6, yaw: -0.34 },
  pig:   { x: -0.4, z: 0.2, yaw: 0.1 },
  mail:  { x: 1.6, z: -4.6, yaw: -0.16 },
  xhs:   { x: -9.0, z: -4.0, yaw: 0.22 },   // 小红书：木屋左前方的红色小书本
  dy:    { x: -11.2, z: -4.0, yaw: -0.18 }  // 抖音：书本左侧散落的一小堆豆子
};
const keepOut = [];
const mark = (x, z, r) => keepOut.push([x, z, r]);
const free = (x, z, m = 0) => keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m);

function buildWorld() {
  // 主体 landmark：南洋木屋 + 环绕的雨林大树，偏左三分之一
  const TX = -4, TZ = -8;

  // v1.7：先登记可点击物件（宝箱 / 小猪 / 信箱）的位置，让后面的植被避开它们
  mark(SPOTS.work1.x, SPOTS.work1.z, 1.7);
  mark(SPOTS.work2.x, SPOTS.work2.z, 1.7);
  mark(SPOTS.work3.x, SPOTS.work3.z, 1.7);
  mark(SPOTS.work4.x, SPOTS.work4.z, 1.9);
  mark(SPOTS.pig.x, SPOTS.pig.z, 1.8);
  mark(SPOTS.mail.x, SPOTS.mail.z, 1.6);
  mark(SPOTS.xhs.x, SPOTS.xhs.z, 1.7);
  mark(SPOTS.dy.x, SPOTS.dy.z, 1.6);

  // 南洋木屋：box-fold 立体屋（陶土红瓦顶、做旧墙、藤黄窗光），纸片铰链升起
  const houseColors = { wall: C.wall, roof: C.roof, window: C.window, door: C.woodDeep, ink: C.ink };
  const houseDims = { w: 7.2, d: 5.4, wallH: 4.4, roofH: 3.2, windows: 3 };
  const houseNode = boxHouse({ ...houseDims, colors: houseColors, paper: H.paper, seed: 79,
    print: H.cardOpts(TX, TZ) });
  const house = popup(null, null, { node: houseNode, height: houseDims.wallH + houseDims.roofH,
    x: TX, z: TZ, yaw: -0.2, solid: 3.4 });
  H.glowing(house.group);
  H.lamp(TX, 3.2, TZ + 2.4, 0.85, 12);
  mark(TX, TZ, 5.4);

  // 环屋雨林大树：两片插合的十字树（skill 成熟结构，从各面都立体），墨绿+苔绿层次
  const treeSpots = [[TX - 9, TZ - 2], [TX + 9, TZ - 1], [TX - 3, TZ - 11], [TX + 6, TZ + 8]];
  for (const [x, z] of treeSpots) {
    if (!free(x, z, 0.5)) continue;
    const th = between(10, 13);
    const outline = P2.roughen(EX.shape.tree(rnd, { w: th * 0.8, h: th, lobes: 8, canopy: 0.78, trunk: 0.22 }), rnd);
    popup(outline, EX.paintTree({ leaf: [C.leafA, C.leafB, C.leafC][Math.floor(rnd() * 3)], trunk: C.trunk, ink: C.ink }, { trunkTop: 0.22 }),
      { x, z, cross: true, sway: REDUCED ? 0 : 0.6 });
    mark(x, z, 3.2);
  }

  // 木屋门口的藤黄灯笼串（发光小纸片）
  for (let i = 0; i < 3; i++) {
    const lx = TX + 4.6 + i * 0.3, lz = TZ + 3 + i * 2.6;
    const lampPts = [[-0.35, 0], [0.35, 0], [0.5, 0.9], [0, 1.3], [-0.5, 0.9]];
    const lp = popup(lampPts, (P) => {
      P.fill('#8a6f4a'); P.gradient(C.gold, C.window, 0.4);
      P.marks('dot', { color: P2.rgba('#fff2c8', 0.7), size: 0.08, density: 0.8 });
      P.innerShade('#5a3a1a', { alpha: 0.3, blurPx: 5 });
    }, { x: lx, z: lz, height: 3.2, scale: 0.8, sway: REDUCED ? 0 : 0.5 });
    H.glowing(lp.group); H.lamp(lx, 2.8, lz, 0.65, 8);
    mark(lx, lz, 1.2);
  }

  // 龟背竹大叶群：树屋周围，交叉插合的墨绿大叶（v1.7 去掉左前/右侧两片，给小猪、宝箱让出可见空地）
  const leafSpots = [[-12, -5], [7, -12], [-16, -12], [6, 10], [-2, 12], [14, -6]];
  for (const [x, z] of leafSpots) {
    if (!free(x, z, 0.6)) continue;
    const w = between(6, 9), leaf = monstera(w);
    popup(leaf, leafPrint([C.leafA, C.leafB, C.leafC][Math.floor(rnd() * 3)]),
      { x, z, cross: true, sway: REDUCED ? 0 : 0.7, yaw: between(-0.5, 0.5) });
    mark(x, z, w * 0.32);
  }

  // 芭蕉 / 棕榈长叶：高低错落，成组 4-6 片
  const frondSpots = [[-14, -2], [9, -5], [-6, 14], [13, 8], [-18, 6], [2, -16], [16, -12]];
  for (const [x, z] of frondSpots) {
    if (!free(x, z, 0.4)) continue;
    for (let k = 0; k < 5; k++) {
      const fx = x + (k - 2) * 0.9 + between(-0.3, 0.3), fz = z + between(-0.8, 0.8);
      const h = between(5.5, 8.5);
      popup(frond(between(1.4, 2.2), h), leafPrint(k % 2 ? C.banana : C.palm),
        { x: fx, z: fz, yaw: between(-0.7, 0.7), sway: REDUCED ? 0 : 0.55, scale: 1 });
    }
    mark(x, z, 2.4);
  }

  // 苔石与灌木：低矮层叠卡片，填实地面
  const bushSpots = [[-10, 8], [4, 14], [12, -2], [-16, -8], [8, 4], [-3, -14], [15, 12], [-12, -14]];
  for (const [x, z] of bushSpots) {
    if (!free(x, z, 0.4)) continue;
    const w = between(4, 6.5);
    const node = layeredCard([
      { pts: P2.roughen(mound(w, w * 0.42, 6, 0.2), rnd), paint: leafPrint(P2.shade(C.mossDeep, 0.05)) },
      { pts: P2.roughen(mound(w * 0.72, w * 0.3, 5, 0.16), rnd), paint: leafPrint(C.moss), z: 0.4 },
    ], H.cardOpts(x, z, 1, null, RES));
    popup(null, null, { node, height: w * 0.42, x, z, sway: REDUCED ? 0 : 0.4 });
    mark(x, z, w * 0.3);
  }
  // 几块苔石
  for (const [x, z] of [[6, -3], [-7, 10], [11, 6]]) {
    if (!free(x, z, 0.3)) continue;
    popup(P2.roughen(mound(between(3, 4.5), between(1.6, 2.4), 4, 0.14), rnd),
      (P) => { P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.15), 0.4); P.marks('brick', { color: P2.rgba(P2.shade(C.stone, -0.5), 0.45), size: 0.1 }); P.marks('dab', { color: P2.rgba(C.moss, 0.5), size: 0.12, density: 0.5 }); P.innerShade(P2.shade(C.stone, -0.6), { alpha: 0.4, blurPx: 8 }); },
      { x, z, yaw: between(-0.4, 0.4) });
    mark(x, z, 1.6);
  }

  // 前景大模糊叶：压在画面下边缘，强化微缩感
  rnd = P2.rng(77);
  for (const [sx, dz, s] of [[-1.0, 6.5, 2.1], [0.95, 7.2, 2.0]]) {
    const p = H.groundAt(sx, -1); if (!p) continue;
    const x = p.x, z = p.z + dz;
    popup(monstera(6 * s), leafPrint(C.leafA), { x, z, cross: true, scale: s, sway: REDUCED ? 0 : 0.4 });
  }
}

// 让抬升高度基于世界单位：纸片 popup 的 height 参数即可，这里 wallH 只是语义化包装
function wallH(v) { return v; }

buildWorld();

// ---- 6. 村庄里的可点击物件：四个宝箱（作品）/ 一只小猪（简历）/ 一个信箱（联系） -----
// 全部用纸艺库做成"立起来的纸雕"：分层卡纸浮雕 + 切边 + 受光高光 + 柔和投影，和场景同一套光。
let Css3dReady = false;

const rrPts = (x0, y0, x1, y1, r, seg = 3) => {
  r = Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2);
  const p = [];
  const arc = (cx, cy, a0, a1) => { for (let i = 0; i <= seg; i++) { const a = a0 + (a1 - a0) * i / seg; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x0 + r, y0 + r, Math.PI, Math.PI * 1.5);
  arc(x1 - r, y0 + r, Math.PI * 1.5, Math.PI * 2);
  arc(x1 - r, y1 - r, 0, Math.PI * 0.5);
  arc(x0 + r, y1 - r, Math.PI * 0.5, Math.PI);
  return p;
};
const ellipsePts = (cx, cy, rx, ry, n = 22) => {
  const p = [];
  for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  return p;
};
const rotRect = (cx, cy, w, h, a, r) => rrPts(-w / 2, -h / 2, w / 2, h / 2, r, 3)
  .map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);

// —— 宝箱：分层纸雕（箱体 / 穹顶盖 / 金箍 / 锁扣 / 编号吊牌） ——
const chestShape = (w, h) => {
  const hw = w / 2, bodyH = h * 0.5, r = 0.13, seg = 4, pts = [];
  const arc = (cx, cy, a0, a1) => { for (let i = 0; i <= seg; i++) { const a = a0 + (a1 - a0) * i / seg; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(-hw + r, r, Math.PI, Math.PI * 1.5);
  arc(hw - r, r, Math.PI * 1.5, Math.PI * 2);
  pts.push([hw, bodyH]);
  for (let i = 1; i <= 28; i++) { const a = Math.PI * i / 28; pts.push([Math.cos(a) * hw, bodyH + Math.sin(a) * (h - bodyH)]); }
  return pts;
};
const chestLidShape = (w, h) => {
  const hw = w / 2, bodyH = h * 0.5, pts = [];
  for (let i = 0; i <= 28; i++) { const a = Math.PI * i / 28; pts.push([Math.cos(a) * hw, bodyH + Math.sin(a) * (h - bodyH)]); }
  pts.push([-hw, bodyH - 0.14], [hw, bodyH - 0.14]);
  return pts;
};
const chestWoodPrint = (P) => {
  P.gradient(P2.shade(C.wood, 0.16), P2.shade(C.woodDeep, -0.06), 0.22);
  P.marks('hatch', { color: P2.rgba(P2.shade(C.woodDeep, -0.28), 0.5), size: 0.055, angle: 0.03, width: 1.1 });
  P.marks('dab', { color: P2.rgba(P2.shade(C.wood, 0.42), 0.4), size: 0.05, density: 0.5 });
  P.innerShade(P2.shade(C.woodDeep, -0.5), { alpha: 0.48, blurPx: 10 });
};
const chestLidPrint = (P) => {
  P.gradient(P2.shade(C.wood, 0.28), P2.shade(C.wood, -0.04), 0.26);
  P.marks('hatch', { color: P2.rgba(P2.shade(C.woodDeep, -0.2), 0.42), size: 0.06, angle: 0.03, width: 1.1 });
  P.marks('dot', { color: P2.rgba(C.gold, 0.55), size: 0.04, density: 0.4 });
  P.innerShade(P2.shade(C.woodDeep, -0.45), { alpha: 0.42, blurPx: 8 });
};
const goldPrint = (P) => {
  P.gradient(P2.shade(C.gold, 0.34), P2.shade(C.gold, -0.24), 0.55);
  P.marks('rivet', { color: P2.rgba(P2.shade(C.gold, -0.52), 0.65), size: 0.055, density: 0.7 });
  P.marks('dot', { color: P2.rgba('#fff3d0', 0.7), size: 0.04, density: 0.5 });
  P.innerShade(P2.shade(C.gold, -0.55), { alpha: 0.38, blurPx: 5 });
};
const lockPrint = (P) => {
  P.gradient(P2.shade(C.gold, 0.42), P2.shade(C.gold, -0.26), 0.6);
  P.marks('rivet', { color: P2.rgba(P2.shade(C.gold, -0.55), 0.6), size: 0.05, density: 0.7 });
  P.draw((g) => {
    const b = P.box, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, u = b.w;
    g.fillStyle = C.ink;
    g.beginPath(); g.arc(cx, cy - u * 0.12, u * 0.115, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(cx - u * 0.06, cy - u * 0.03); g.lineTo(cx + u * 0.06, cy - u * 0.03);
    g.lineTo(cx + u * 0.09, cy + u * 0.2); g.lineTo(cx - u * 0.09, cy + u * 0.2); g.closePath(); g.fill();
  });
  P.innerShade(P2.shade(C.gold, -0.55), { alpha: 0.35, blurPx: 5 });
};

// —— 小猪：正面站立的剪纸猪（大鼻头、垂耳、腮红、卷尾巴），呼应「脆皮烤乳朱」 ——
function pigPiece(h) {
  const s = h, body = '#e7a79c', bodyD = '#d98d80', snout = '#f3c9be', hoof = '#8d5238', pale = '#f8e3da';
  return P2.drawnPiece((g, ink) => {
    // 卷尾巴（在身后，与身体相接）
    g.fillStyle = ink(bodyD); D.ell(g, 0.43 * s, 0.60 * s, 0.09 * s, 0.09 * s); D.ell(g, 0.52 * s, 0.68 * s, 0.08 * s, 0.08 * s); D.ell(g, 0.56 * s, 0.79 * s, 0.06 * s, 0.065 * s);
    // 四只小蹄子
    g.fillStyle = ink(hoof); D.rect(g, -0.29 * s, 0, 0.15 * s, 0.31 * s, 0.045 * s); D.rect(g, 0.14 * s, 0, 0.15 * s, 0.31 * s, 0.045 * s);
    // 身体
    g.fillStyle = ink(body); D.ell(g, 0, 0.50 * s, 0.43 * s, 0.40 * s);
    // 耳朵（压在头下）
    g.fillStyle = ink(bodyD); D.poly(g, [[-0.26 * s, 0.94 * s], [-0.42 * s, 1.25 * s], [-0.05 * s, 1.07 * s]]); D.poly(g, [[0.26 * s, 0.94 * s], [0.42 * s, 1.25 * s], [0.05 * s, 1.07 * s]]);
    // 头
    g.fillStyle = ink(body); D.ell(g, 0, 0.86 * s, 0.34 * s, 0.30 * s);
    // 肚皮浅色块
    g.fillStyle = ink(pale); D.ell(g, 0, 0.42 * s, 0.24 * s, 0.17 * s);
    // 大鼻头
    g.fillStyle = ink(snout); D.ell(g, 0, 0.76 * s, 0.15 * s, 0.105 * s);
    // 印刷细节：鼻孔、眼睛、腮红
    g.fillStyle = ink('#7d4335', 'print'); D.ell(g, -0.055 * s, 0.76 * s, 0.019 * s, 0.028 * s); D.ell(g, 0.055 * s, 0.76 * s, 0.019 * s, 0.028 * s);
    g.fillStyle = ink('#2b160c', 'print'); D.ell(g, -0.135 * s, 0.93 * s, 0.027 * s, 0.033 * s); D.ell(g, 0.135 * s, 0.93 * s, 0.027 * s, 0.033 * s);
    g.fillStyle = ink('#d47a70', 'print'); D.ell(g, -0.245 * s, 0.80 * s, 0.055 * s, 0.04 * s); D.ell(g, 0.245 * s, 0.80 * s, 0.055 * s, 0.04 * s);
  }, { w: 1.45 * h, h: 1.32 * h, name: 'pig' });
}

// —— 信箱：陶土红圆顶邮筒（底座、筒身、金箍、奶白面板、投信口信封、探出的信、顶珠） ——
const mailBodyPrint = (P) => {
  P.gradient(P2.shade(C.terra, 0.22), P2.shade(C.terraDeep, -0.1), 0.3);
  P.marks('scallop', { color: P2.rgba(P2.shade(C.terraDeep, -0.25), 0.45), size: 0.13, density: 0.55 });
  P.innerShade(P2.shade(C.terraDeep, -0.45), { alpha: 0.46, blurPx: 10 });
};
const mailWoodPrint = (P) => {
  P.gradient(P2.shade(C.woodDeep, 0.12), P2.shade(C.trunkDeep, 0.05), 0.3);
  P.marks('hatch', { color: P2.rgba('#2e1c10', 0.45), size: 0.08, width: 1.2 });
  P.innerShade('#22140b', { alpha: 0.42, blurPx: 7 });
};
const mailPlatePrint = (P) => {
  P.gradient(P2.shade(C.cream, 0.12), P2.shade(C.cream, -0.13), 0.4);
  P.draw((g) => {
    const b = P.box, cx = (b.x0 + b.x1) / 2;
    // 投信口
    g.fillStyle = P2.shade(C.ink, -0.15);
    g.beginPath(); g.roundRect(cx - b.w * 0.3, b.y0 + b.h * 0.14, b.w * 0.6, b.h * 0.1, b.w * 0.03); g.fill();
    // 信封图标
    const ew = b.w * 0.5, eh = b.h * 0.24, ex = cx - ew / 2, ey = b.y0 + b.h * 0.4;
    g.fillStyle = P2.rgba(C.terra, 0.92);
    g.beginPath(); g.roundRect(ex, ey, ew, eh, Math.max(2, b.w * 0.03)); g.fill();
    g.strokeStyle = P2.rgba(C.cream, 0.95); g.lineWidth = Math.max(1.4, b.w * 0.032); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(ex + ew * 0.04, ey + eh - 1); g.lineTo(cx, ey + eh * 0.42); g.lineTo(ex + ew * 0.96, ey + eh - 1); g.stroke();
  });
  P.innerShade(P2.shade(C.cream, -0.5), { alpha: 0.32, blurPx: 5 });
};
const letterPrint = (P) => {
  P.gradient('#fbf3df', P2.shade(C.cream, -0.08), 0.4);
  P.draw((g) => {
    const b = P.box;
    g.strokeStyle = P2.rgba(C.terraDeep, 0.75); g.lineWidth = Math.max(1.3, b.w * 0.03); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(b.x0 + b.w * 0.05, b.y0 + b.h * 0.08); g.lineTo((b.x0 + b.x1) / 2, b.y0 + b.h * 0.56); g.lineTo(b.x1 - b.w * 0.05, b.y0 + b.h * 0.08); g.stroke();
    g.fillStyle = P2.rgba(C.terra, 0.85); g.fillRect(b.x1 - b.w * 0.24, b.y0 + b.h * 0.62, b.w * 0.15, b.h * 0.2);
  });
  P.innerShade(P2.shade(C.cream, -0.55), { alpha: 0.3, blurPx: 4 });
};

const WORK_META = [
  { key: 'work1', num: '01', id: 'c3d-work1', title: '✦ 宝箱 01 · 《西游记》名著鉴赏网页', label: '作品 01 · 开启' },
  { key: 'work2', num: '02', id: 'c3d-work2', title: '✦ 宝箱 02 · 个人博客：记录学习与生活', label: '作品 02 · 开启' },
  { key: 'work3', num: '03', id: 'c3d-work3', title: '✦ 宝箱 03 · 传播学三理论交互讲解', label: '作品 03 · 开启' },
  { key: 'work4', num: '04', id: 'c3d-work4', title: '✦ 宝箱 04 · 流言、小道消息与乡村舆论场', label: '作品 04 · 开启' }
];

function buildChest(num, spot) {
  const w = 3.8, h = 2.9, hw = w / 2, bodyH = h * 0.5, sw = w * 0.115, scale = 0.78;
  const strapTop = (cx) => bodyH + Math.sqrt(Math.max(0, 1 - ((Math.abs(cx) + sw / 2) ** 2) / (hw * hw))) * (h - bodyH) - 0.03;
  const strap = (cx) => rrPts(cx - sw / 2, 0.03, cx + sw / 2, strapTop(cx), 0.06, 3);
  const tagCx = w * 0.3, tagCy = 0.62;
  const tagPaint = (P) => {
    P.gradient(P2.shade(C.cream, 0.12), P2.shade(C.cream, -0.12), 0.4);
    P.text(num, tagCx, tagCy, { size: 0.46, weight: 800, color: C.terra });
    P.draw((g) => {
      const b = P.box;
      g.fillStyle = P2.shade(C.woodDeep, -0.2);
      g.beginPath(); g.arc(b.x0 + (tagCx - w * 0.3) * 0 + b.w * 0.5, b.y0 + 3, 1.6, 0, Math.PI * 2); g.fill();
    });
    P.innerShade(P2.shade(C.cream, -0.5), { alpha: 0.35, blurPx: 5 });
  };
  const layers = [
    { pts: chestShape(w, h), paint: chestWoodPrint, z: 0 },
    { pts: chestLidShape(w, h), paint: chestLidPrint, z: 0.13 },
    { pts: rrPts(-hw + 0.05, bodyH - 0.18, hw - 0.05, bodyH + 0.16, 0.07, 3), paint: goldPrint, z: 0.24 },
    { pts: strap(-w * 0.27), paint: goldPrint, z: 0.28 },
    { pts: strap(w * 0.27), paint: goldPrint, z: 0.28 },
    { pts: ellipsePts(0, bodyH + 0.02, w * 0.12, w * 0.12, 22), paint: lockPrint, z: 0.4 },
    { pts: rotRect(tagCx, tagCy, 0.92, 0.56, -0.1, 0.08), paint: tagPaint, z: 0.5 }
  ];
  const node = layeredCard(layers, H.cardOpts(spot.x, spot.z, scale, null, 1));
  const hd = popup(null, null, { node, height: h, x: spot.x, z: spot.z, yaw: spot.yaw, scale, solid: 1.5 });
  return { hd, top: h * scale };
}

function buildPig(spot) {
  const h = 2.15;
  const [pts, paint] = pigPiece(h);
  const hd = popup(pts, paint, { x: spot.x, z: spot.z, yaw: spot.yaw, scale: 1, sway: REDUCED ? 0 : 0.18 });
  return { hd, top: h * 1.32 };
}

function buildMailbox(spot) {
  const hw = 0.98, baseTop = 0.34, bodyTop = 3.05, domeH = 0.7, scale = 0.98;
  const body = (() => {
    const pts = [[-hw, baseTop], [hw, baseTop], [hw, bodyTop]];
    for (let i = 1; i <= 20; i++) { const a = Math.PI * i / 20; pts.push([Math.cos(a) * hw, bodyTop + Math.sin(a) * domeH]); }
    return pts;
  })();
  const layers = [
    { pts: rrPts(-hw - 0.22, 0, hw + 0.22, 0.44, 0.1, 3), paint: mailWoodPrint, z: 0 },
    { pts: body, paint: mailBodyPrint, z: 0.12 },
    { pts: rrPts(-hw + 0.04, bodyTop - 0.13, hw - 0.04, bodyTop + 0.13, 0.06, 3), paint: goldPrint, z: 0.22 },
    { pts: ellipsePts(0, bodyTop + domeH - 0.02, 0.17, 0.17, 18), paint: goldPrint, z: 0.2 },
    { pts: rrPts(-0.62, 1.0, 0.62, 2.45, 0.14, 4), paint: mailPlatePrint, z: 0.3 },
    { pts: rotRect(0.52, 3.02, 1.35, 0.82, 0.22, 0.06), paint: letterPrint, z: 0.42 }
  ];
  const node = layeredCard(layers, H.cardOpts(spot.x, spot.z, scale, null, 1));
  const hd = popup(null, null, { node, height: 3.8, x: spot.x, z: spot.z, yaw: spot.yaw, scale, solid: 1.3 });
  return { hd, top: 3.8 * scale };
}

// —— 小红书：红色封面的小书本（分层纸雕：书页 / 封面 / 书脊 / 书名签 / 书签带） ——
const bookCoverPrint = (P) => {
  P.gradient('#cf4a42', '#a92f31', 0.42);
  P.marks('dab', { color: P2.rgba('#7d2026', 0.28), size: 0.055, density: 0.55 });
  P.innerShade(P2.shade('#7d2026', -0.35), { alpha: 0.42, blurPx: 7 });
};
const bookPagePrint = (P) => {
  P.gradient('#fbf1d8', '#d9c9a5', 0.35);
  P.marks('hatch', { color: P2.rgba('#9c8b68', 0.38), size: 0.05, angle: 0.02, width: 1 });
  P.innerShade(P2.shade('#8f7c5c', -0.25), { alpha: 0.28, blurPx: 4 });
};
const bookSpinePrint = (P) => {
  P.gradient('#9e2b30', '#741d25', 0.5);
  P.marks('hatch', { color: P2.rgba('#4e141b', 0.35), size: 0.06, angle: 0.03 });
};
const bookLabelPrint = (P) => {
  P.gradient('#fff6df', '#eadbb8', 0.32);
  P.text('小红书', 0, 2.48, { size: 0.5, weight: 800, color: '#b52f34' });
  P.text('3863687885', 0, 1.9, { size: 0.22, weight: 600, color: '#7b3a32' });
  P.innerShade(P2.shade('#9c7b4f', -0.2), { alpha: 0.24, blurPx: 4 });
};
function buildRedBook(spot) {
  const w = 2.7, h = 3.6, scale = 0.88;
  const layers = [
    { pts: rrPts(-w / 2, 0, w / 2, h, 0.12, 4), paint: bookPagePrint, z: 0 },
    { pts: rrPts(-w / 2, 0, w / 2 - 0.12, h - 0.08, 0.1, 4), paint: bookCoverPrint, z: 0.12 },
    { pts: rrPts(-w / 2, 0, -w / 2 + 0.28, h - 0.08, 0.05, 3), paint: bookSpinePrint, z: 0.18 },
    { pts: rrPts(-0.96, 1.24, 0.96, 3.06, 0.12, 4), paint: bookLabelPrint, z: 0.24 },
    { pts: rrPts(0.78, 2.7, 0.98, 3.56, 0.02, 2), paint: goldPrint, z: 0.3 }
  ];
  const node = layeredCard(layers, H.cardOpts(spot.x, spot.z, scale, null, 1));
  const hd = popup(null, null, { node, height: h, x: spot.x, z: spot.z, yaw: spot.yaw, scale, solid: 1.1 });
  return { hd, top: h * scale };
}

// —— 抖音：散落的一小堆豆子（深色豆身 + 青色/玫红高光，呼应抖音品牌色） ——
const beanPrint = (accent) => (P) => {
  P.gradient('#303a3c', '#151d22', 0.45);
  P.marks('dab', { color: P2.rgba('#080d12', 0.35), size: 0.06, density: 0.6 });
  P.draw((g) => {
    const b = P.box, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    g.fillStyle = accent;
    g.beginPath(); g.ellipse(cx - b.w * 0.12, cy - b.h * 0.12, b.w * 0.16, b.h * 0.08, -0.35, 0, Math.PI * 2); g.fill();
    g.fillStyle = P2.rgba('#f7e9cf', 0.6);
    g.beginPath(); g.ellipse(cx + b.w * 0.1, cy + b.h * 0.14, b.w * 0.06, b.h * 0.035, -0.2, 0, Math.PI * 2); g.fill();
  });
  P.innerShade(P2.shade('#05090c', -0.2), { alpha: 0.5, blurPx: 5 });
};
function buildBeanPile(spot) {
  const h = 1.9, scale = 0.95;
  const bean = (cx, cy, rx, ry, a) => ellipsePts(0, 0, rx, ry, 22)
    .map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);
  const beans = [
    [-1.05, 0.62, 0.52, 0.32, -0.35], [-0.25, 1.12, 0.5, 0.33, 0.25],
    [0.66, 0.72, 0.49, 0.31, -0.2], [0.12, 0.38, 0.51, 0.32, 0.4],
    [1.16, 0.28, 0.37, 0.24, 0.2], [-0.92, 0.2, 0.33, 0.22, -0.1]
  ];
  const layers = beans.map((b, i) => ({ pts: bean(...b), paint: beanPrint(i % 2 ? '#fe2c55' : '#25d4ae'), z: 0.08 + i * 0.055 }));
  const node = layeredCard(layers, H.cardOpts(spot.x, spot.z, scale, null, 1));
  const hd = popup(null, null, { node, height: h, x: spot.x, z: spot.z, yaw: spot.yaw, scale, solid: 0.7 });
  return { hd, top: h * scale };
}

// 社交平台直达链接：只有「小红书号 / 抖音号」时，平台官网没有可猜测的稳定主页 URL，
// 因此打开平台官方搜索页并自动填入账号；手机浏览器通常提供「在 App 中打开」。
const SOCIAL_LINKS = {
  xhs: 'https://www.xiaohongshu.com/search_result?keyword=3863687885&source=web_explore_feed',
  dy: 'https://www.douyin.com/search/1457869871'
};

// —— 建对象 + 生成标签 + 点击命中 ——
const INTERACTIVE = [];
const labelHost = document.getElementById('scene-labels');
function addTarget({ id, title, label, kind, anchor, group, href }) {
  let el = null;
  if (labelHost) {
    el = document.createElement(href ? 'a' : 'button');
    if (href) { el.href = href; el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    else el.type = 'button';
    el.className = 'scene-tag' + (kind ? ' tag-' + kind : '');
    el.innerHTML = '<span class="dot"></span>' + label;
    el.setAttribute('aria-label', label + (href ? '（新窗口打开）' : '（放大查看）'));
    el.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (!href && typeof window.openC3dZoom === 'function') window.openC3dZoom(id, title);
    });
    labelHost.appendChild(el);
  }
  const rec = { id, title, el, anchor, group, href };
  if (group) { group.userData.c3dId = id; if (href) group.userData.c3dHref = href; }
  INTERACTIVE.push(rec);
  return rec;
}

for (const wm of WORK_META) {
  const spot = SPOTS[wm.key];
  const obj = buildChest(wm.num, spot);
  addTarget({ id: wm.id, title: wm.title, label: wm.label, kind: '', anchor: new THREE.Vector3(spot.x, obj.top + 0.3, spot.z), group: obj.hd.group });
}
const pigObj = buildPig(SPOTS.pig);
addTarget({ id: 'c3d-resume', title: '✦ 小猪的悄悄话 · 个人简历', label: '脆皮烤乳朱 · 看简历', kind: 'pig', anchor: new THREE.Vector3(SPOTS.pig.x, pigObj.top + 0.35, SPOTS.pig.z), group: pigObj.hd.group });
const mailObj = buildMailbox(SPOTS.mail);
addTarget({ id: 'c3d-contact', title: '✦ 村口信箱 · 联系我', label: '小信箱 · 联系我', kind: 'mail', anchor: new THREE.Vector3(SPOTS.mail.x, mailObj.top + 0.3, SPOTS.mail.z), group: mailObj.hd.group });
const bookObj = buildRedBook(SPOTS.xhs);
addTarget({ id: 'c3d-social-xhs', title: '小红书 · 3863687885', label: '小红书 · 3863687885', kind: 'xhs', href: SOCIAL_LINKS.xhs, anchor: new THREE.Vector3(SPOTS.xhs.x, bookObj.top + 0.35, SPOTS.xhs.z), group: bookObj.hd.group });
const beanObj = buildBeanPile(SPOTS.dy);
addTarget({ id: 'c3d-social-dy', title: '抖音 · 1457869871', label: '抖音 · 1457869871', kind: 'dy', href: SOCIAL_LINKS.dy, anchor: new THREE.Vector3(SPOTS.dy.x - 0.4, beanObj.top + 1.05, SPOTS.dy.z), group: beanObj.hd.group });

// 标签投影：每帧把世界锚点投到屏幕上（标签是普通 HTML，字号稳定清晰、可键盘聚焦）
const _pv = new THREE.Vector3();
function updateLabels() {
  const vw = innerWidth, vh = innerHeight;
  for (const t of INTERACTIVE) {
    if (!t.el) continue;
    _pv.copy(t.anchor).project(H.camera);
    const sx = (_pv.x * 0.5 + 0.5) * vw, sy = (-_pv.y * 0.5 + 0.5) * vh;
    const on = _pv.z < 1 && sx > -140 && sx < vw + 140 && sy > -80 && sy < vh + 100;
    if (!on) { t.el.style.display = 'none'; continue; }
    t.el.style.display = '';
    t.el.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px,0) translate(-50%,-100%)';
  }
}

// 点击命中：对物件网格做射线检测（仅桌面 3D 模式启用）
const hitGroups = INTERACTIVE.map((t) => t.group).filter(Boolean);
const byId = {};
INTERACTIVE.forEach((t) => { byId[t.id] = t; });
const _ray = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
function pickTarget(cx, cy) {
  if (!hitGroups.length) return null;
  _ndc.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
  _ray.setFromCamera(_ndc, H.camera);
  const hits = _ray.intersectObjects(hitGroups, true);
  if (!hits.length) return null;
  let o = hits[0].object;
  while (o && !o.userData.c3dId) o = o.parent;
  return o ? byId[o.userData.c3dId] || null : null;
}
let hoverId = null;
const clearHover = () => {
  hoverId = null;
  document.body.style.cursor = '';
  INTERACTIVE.forEach((t) => t.el && t.el.classList.remove('is-hot'));
};
addEventListener('pointermove', (e) => {
  if (!Css3dReady) return;
  if (document.body.classList.contains('zoom-lock') || (e.target && e.target.closest && e.target.closest('.zoom-modal, .site-header, a, button, #css3d-layer'))) {
    if (hoverId) clearHover();
    return;
  }
  const hit = pickTarget(e.clientX, e.clientY);
  const id = hit ? hit.id : null;
  if (id !== hoverId) {
    hoverId = id;
    document.body.style.cursor = id ? 'pointer' : '';
    INTERACTIVE.forEach((t) => t.el && t.el.classList.toggle('is-hot', t.id === id));
  }
});
let downX = 0, downY = 0;
addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
addEventListener('pointerup', (e) => {
  if (!Css3dReady) return;
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
  if (document.body.classList.contains('zoom-lock')) return;
  if (e.target && e.target.closest && e.target.closest('.zoom-modal, .site-header, a, button, #css3d-layer')) return;
  const hit = pickTarget(e.clientX, e.clientY);
  if (hit) {
    if (hit.href) window.open(hit.href, '_blank', 'noopener,noreferrer');
    else if (typeof window.openC3dZoom === 'function') window.openC3dZoom(hit.id, hit.title);
  }
});

// ---- 6b. CSS3D 立体文字卡：文字真正进入 3D 世界，与纸艺同处一个空间 ----------
// 关键：CSS3D 层与 WebGL 共用 H.camera，卡片按 3D 坐标摆放、随相机透视/旋转；
//       前景纸叶用 CSS3D 深度排序夹在卡片前方 → 文字"融在动画空隙"，非浮于表面。
//       卡片是真实 DOM → 外链可点、文字可选、无障碍；移动端/减弱动效降级为普通流。
const css3dHost = document.getElementById('css3d-layer');
if (css3dHost && !REDUCED && matchMedia('(min-width: 901px)').matches) {
  try {
    const cssRenderer = new CSS3DRenderer();
    cssRenderer.setSize(innerWidth, innerHeight);
    Object.assign(cssRenderer.domElement.style, { position: 'fixed', inset: '0', zIndex: '3', pointerEvents: 'none' });
    css3dHost.appendChild(cssRenderer.domElement);

    const cssScene = new THREE.Scene();
    const mkCard = (id, extraCls) => {
      const src = document.getElementById(id);
      if (!src) return null;
      const clone = src.cloneNode(true);
      clone.removeAttribute('id');
      clone.className = '';                 // 去掉源卡 class，避免被"隐藏源卡"规则连带隐藏
      clone.classList.add('c3d-card', 'c3d-mini');
      if (extraCls) clone.classList.add(extraCls);
      clone.setAttribute('data-c3d', id);
      // 微缩纸牌：右下角"点击放大"角标，提示可展开阅读
      const tip = document.createElement('span');
      tip.className = 'c3d-zoom-tip';
      tip.textContent = '点击放大 ⤢';
      clone.appendChild(tip);
      // 整卡点击 → 调用灯箱放大（场景里的小卡不做跳转，统一放大后阅读/点击链接）
      clone.addEventListener('click', (ev) => {
        if (typeof window.openC3dZoom === 'function') window.openC3dZoom(id);
        ev.stopPropagation();
      });
      const obj = new CSS3DObject(clone);
      cssScene.add(obj);
      return { obj, el: clone };
    };
    const S = 0.0138; // px -> 世界单位
    const heroCard = mkCard('c3d-hero');
    if (heroCard) {
      // 立在雨林小径旁的小纸牌：缩小、略后仰、贴地（按本人反馈 v1.6 放大一档）
      heroCard.obj.position.set(-6.4, 3.9, 5.0);
      heroCard.obj.rotation.y = 0.24; heroCard.obj.rotation.x = -0.06;
      heroCard.obj.scale.setScalar(S * 0.82);
    }
    const statCard = mkCard('c3d-stats', 'c3d-stats');
    if (statCard) {
      statCard.obj.position.set(6.8, 2.4, 8.0);
      statCard.obj.rotation.y = -0.2; statCard.obj.rotation.x = -0.06;
      statCard.obj.scale.setScalar(S * 0.62);
    }
    const noteCard = mkCard('c3d-note');
    if (noteCard) {
      noteCard.obj.position.set(7.4, 4.7, 2.0);
      noteCard.obj.rotation.y = -0.16; noteCard.obj.rotation.x = 0.02;
      noteCard.obj.scale.setScalar(S * 0.68);
    }
    // 前景纸叶（CSS3D 深度排序，夹在相机与卡片之间，穿插遮挡文字边缘）
    const fgLeaf = (w, h, x, y, z, ry, rz, scale) => {
      const d = document.createElement('div');
      d.style.cssText = `width:${w}px;height:${h}px;pointer-events:none;transform-style:preserve-3d`;
      d.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%"><path d="M${w/2} ${h-4} C${w*.05} ${h*.92} ${w*.02} ${h*.36} ${w*.24} ${h*.12} C${w*.38} ${h*.01} ${w*.49} ${h*.08} ${w/2} ${h*.26} C${w*.53} ${h*.08} ${w*.64} ${h*.01} ${w*.78} ${h*.14} C${w*.97} ${h*.38} ${w*.94} ${h*.92} ${w/2} ${h-4} Z" fill="${C.leafA}" stroke="#284733" stroke-width="5"/><path d="M${w/2} ${h-6} L${w/2} ${h*.22} M${w*.5} ${h*.5} L${w*.26} ${h*.3} M${w*.5} ${h*.62} L${w*.76} ${h*.4}" stroke="#7d9452" stroke-width="4" fill="none" opacity=".8"/></svg>`;
      const o = new CSS3DObject(d);
      o.position.set(x, y, z); o.rotation.y = ry; o.rotation.z = rz;
      o.scale.setScalar(scale);
      cssScene.add(o);
    };
    fgLeaf(300, 260, -2.5, 4.0, 9.5, -0.25, 0.18, S * 0.9);
    fgLeaf(260, 230, 11.5, 5.5, 8.0, 0.3, -0.25, S * 0.85);

    // 卡片轻微视差浮动（跟随相机，非浮于表面）；整卡点击放大
    const t0 = performance.now();
    H.onStep(() => {
      const t = (performance.now() - t0) / 1000;
      if (heroCard) heroCard.obj.position.y = 3.9 + Math.sin(t * 0.6) * 0.1;
      if (statCard) statCard.obj.position.y = 2.4 + Math.sin(t * 0.5 + 1) * 0.08;
      if (noteCard) noteCard.obj.position.y = 4.7 + Math.sin(t * 0.55 + 2) * 0.09;
      // 小猪轻轻蹦跳（只在动画开启时）
      if (pigObj && pigObj.hd && pigObj.hd.group) {
        pigObj.hd.group.position.y = 0.02 + (REDUCED ? 0 : Math.abs(Math.sin(t * 1.35)) * 0.07);
      }
      cssRenderer.render(cssScene, H.camera);
      updateLabels();
    });
    addEventListener('resize', () => cssRenderer.setSize(innerWidth, innerHeight));
    // 整卡 pointerEvents 放开（可点击放大）；卡片内部链接在小卡态不单独响应，避免误触跳转
    cssRenderer.domElement.style.pointerEvents = 'none';
    const updateHit = () => {
      Array.from(css3dHost.querySelectorAll('.c3d-card')).forEach((c) => { c.style.pointerEvents = 'auto'; });
    };
    updateHit();
    const layer = document.getElementById('css3d-layer');
    H.onStep(() => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const fade = Math.max(0, Math.min(1, 1 - y / (window.innerHeight * 0.62)));
      if (layer) {
        layer.style.opacity = String(fade);
        layer.style.pointerEvents = fade < 0.15 ? 'none' : '';
      }
    });
    Css3dReady = true;
    document.body.classList.add('has-css3d');
    // 3D 已就绪：撤掉首屏加载幕（CSS 里会淡出），露出正在展开的村庄
    if (window.__c3dBootDone) window.__c3dBootDone(); else document.documentElement.classList.remove('c3d-pending');
    if (typeof window.openC3dHashIfAny === 'function') setTimeout(window.openC3dHashIfAny, 80);
  } catch (e) { /* 失败则退回普通流页面 */
    if (window.__c3dBootDone) window.__c3dBootDone();
  }
}
// 没有启用 CSS3D（例如加载途中窗口被缩到窄屏）：同样撤掉加载幕，直接显示普通流
if (!Css3dReady && window.__c3dBootDone) window.__c3dBootDone();

// ---- 7. 有生命的世界：飘落叶片 + 萤火（南洋雨林的黄昏），可减弱 -------------
if (!flags.TEST && !REDUCED) {
  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 88, wind: [0.9, 0.3] });
  life.fallers({ count: 42, cut: 'leaf', colors: [C.leafC, C.gold, C.terra], size: [0.18, 0.3], land: 9 });
  life.flock({ size: 4, height: 4, colors: ['#f2e8d0', '#e6d2a8'] });
  life.cloudShadows({ count: 3 });
  life.reset(H.target);
  H.onStep((t, dt) => life.update(dt, H.target));
  H.onRestart(() => life.reset(H.target));
}

H.cue(0.08, () => H.setOpen(true));   // 场景就绪后纸片依次立起（替代 autoOpen）
H.start();
