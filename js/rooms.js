/* The four rooms, drawn as flat SVG illustrations (1600 × 1000, front view).
   The objects sit where the innovation dots are (see `spot` in data.js), so move both together. */

export const ROOM_W = 1600;
export const ROOM_H = 1000;
const FLOOR = 760;

const C = {
  wood: '#c9a27a', woodDark: '#9a7550', woodLight: '#e2c7a6', white: '#ffffff', off: '#f7f5ef', line: '#1414141a',
  red: '#e62832', redSoft: '#f4b3b6', teal: '#00afa5', tealDark: '#00857d', tealSoft: '#bfe6e2',
  yellow: '#fcc300', yellowSoft: '#fde9a6', lilac: '#b9a6e0', lilacDark: '#8f78c9', ink: '#2b2b2b', grey: '#b9b5ad',
  glass: '#d4ecef', leaf: '#8dbf95', leafDark: '#6aa57a',
};

/* small drawing helpers */
const rect = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const ellipse = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke, w = 4, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const shadow = (cx, w, y = 828) => ellipse(cx, y, w / 2, 14, '#000', 'opacity=".09"');

function base(wall, floor, floorLines = C.line) {
  let s = rect(0, 0, ROOM_W, FLOOR, wall);
  s += rect(0, FLOOR, ROOM_W, ROOM_H - FLOOR, floor);
  for (let y = FLOOR + 40; y < ROOM_H; y += 48) s += line(0, y, ROOM_W, y, floorLines, 2);
  s += rect(0, FLOOR - 18, ROOM_W, 18, '#ffffff', 0, 'opacity=".7"'); // skirting
  return s;
}
const plant = (x, y = 820, s = 1) =>
  path(`M${x - 34 * s} ${y - 70 * s} h${68 * s} l${-8 * s} ${70 * s} h${-52 * s} z`, C.white, `stroke="${C.line}" stroke-width="2"`) +
  ellipse(x - 26 * s, y - 120 * s, 34 * s, 54 * s, C.leafDark, `transform="rotate(-25 ${x - 26 * s} ${y - 120 * s})"`) +
  ellipse(x + 24 * s, y - 130 * s, 32 * s, 58 * s, C.leaf, `transform="rotate(22 ${x + 24 * s} ${y - 130 * s})"`) +
  ellipse(x, y - 160 * s, 26 * s, 50 * s, C.leaf);
const frame = (x, y, w, h, inner) => rect(x, y, w, h, C.white, 10) + rect(x + 12, y + 12, w - 24, h - 24, inner, 4);

/* ---------- Gezondheid & zorg: bedroom and bathroom ---------- */
function health() {
  let s = base('#f8e8e3', C.woodLight);
  // bathroom part, tiled
  s += rect(1180, 0, 420, FLOOR, '#e4f2f1');
  for (let x = 1180; x < 1600; x += 60) s += line(x, 0, x, FLOOR, '#00857d14', 2);
  for (let y = 0; y < FLOOR; y += 60) s += line(1180, y, 1600, y, '#00857d14', 2);
  s += rect(1180, FLOOR, 420, 240, '#d3e6e4');
  s += rect(1168, 0, 16, FLOOR + 240, '#ffffff', 0, 'opacity=".85"');
  // window above the bed
  s += frame(220, 120, 320, 270, C.glass) + line(380, 132, 380, 378, C.white, 10) + path('M232 132 h140 v130 q-70 30 -140 0z', '#ffffff', 'opacity=".35"');
  // bed
  s += shadow(395, 560);
  s += rect(140, 380, 44, 450, C.woodDark, 14);                     // headboard
  s += rect(150, 650, 500, 120, C.wood, 18);                        // frame
  s += rect(160, 770, 22, 52, C.woodDark, 6) + rect(612, 770, 22, 52, C.woodDark, 6);
  s += rect(178, 600, 462, 66, C.white, 22, `stroke="${C.line}" stroke-width="2"`); // mattress
  s += rect(196, 540, 168, 70, C.white, 30, `stroke="${C.line}" stroke-width="3"`); // pillow
  s += ellipse(300, 548, 52, 26, '#a9bcd0') + ellipse(300, 542, 40, 14, '#c3d2e1');  // Somnox
  s += rect(372, 586, 290, 104, C.redSoft, 26);                     // blanket
  s += line(400, 620, 640, 620, '#ffffff', 3, 'opacity=".6"');
  s += rect(640, 560, 34, 262, C.woodDark, 14);                     // footboard
  // nightstand with Medido
  s += shadow(735, 150);
  s += rect(670, 610, 130, 214, C.wood, 12) + line(684, 700, 786, 700, C.woodDark, 3) + circle(735, 660, 6, C.woodDark) + circle(735, 760, 6, C.woodDark);
  s += rect(706, 520, 58, 90, C.white, 14, `stroke="${C.line}" stroke-width="3"`) + rect(706, 520, 58, 18, C.red, 10) + rect(716, 548, 38, 22, '#2b2b2b', 4);
  // armchair (Helpsoq next to it)
  s += shadow(950, 240);
  s += rect(866, 460, 168, 200, C.teal, 44);
  s += rect(846, 590, 208, 100, C.tealDark, 28);
  s += rect(834, 560, 46, 150, C.teal, 22) + rect(1020, 560, 46, 150, C.teal, 22);
  s += rect(860, 700, 16, 120, C.woodDark, 6) + rect(1024, 700, 16, 120, C.woodDark, 6);
  s += rect(918, 548, 64, 52, C.white, 12, `stroke="${C.line}" stroke-width="3"`) + rect(930, 560, 40, 10, C.teal, 4); // Helpsoq
  // side table with pill box
  s += shadow(1120, 110);
  s += ellipse(1120, 620, 56, 14, C.wood) + rect(1112, 620, 16, 200, C.woodDark, 6) + ellipse(1120, 822, 40, 8, C.woodDark);
  s += rect(1086, 590, 68, 24, C.white, 6, `stroke="${C.line}" stroke-width="2"`);
  ['#e62832', '#fcc300', '#00afa5', '#b9a6e0'].forEach((c, i) => { s += rect(1090 + i * 16, 594, 12, 16, c, 3); });
  // vanity, mirror, shelf
  s += shadow(1390, 300);
  s += rect(1250, 612, 280, 212, C.white, 12, `stroke="${C.line}" stroke-width="2"`) + line(1390, 626, 1390, 810, C.line, 2) + circle(1376, 700, 5, C.grey) + circle(1404, 700, 5, C.grey);
  s += rect(1238, 590, 304, 26, '#e3ddd3', 8);
  s += ellipse(1400, 594, 70, 12, '#ffffff') + rect(1394, 548, 12, 44, C.grey, 4) + rect(1394, 548, 40, 10, C.grey, 4);
  s += rect(1266, 546, 72, 44, C.tealSoft, 8) + rect(1278, 560, 48, 8, C.white, 3);         // Swash pack
  s += rect(1290, 230, 200, 210, '#ffffff', 26) + rect(1302, 242, 176, 186, '#cfe9ee', 20) + path('M1316 260 l60 0 l-60 80z', '#ffffff', 'opacity=".45"');
  s += rect(1290, 470, 200, 14, '#ffffff', 6);                       // shelf
  s += circle(1332, 458, 11, 'none', `stroke="${C.ink}" stroke-width="4"`) + circle(1360, 458, 11, 'none', `stroke="${C.ink}" stroke-width="4"`) + line(1343, 456, 1349, 456, C.ink, 4); // eye-drop glasses
  s += rect(1430, 448, 40, 22, C.red, 8);                            // pill pusher
  s += rect(1548, 300, 12, 160, C.grey, 6) + rect(1530, 330, 46, 150, C.tealSoft, 10); // towel
  s += plant(80, 822, 0.9);
  return s;
}

/* ---------- Bewegen: hall and stairs ---------- */
function moving() {
  let s = base('#e1f2ef', C.woodLight);
  // stairs rising to the right
  const steps = 8, sw = 62, sr = 66;
  let d = `M40 ${FLOOR + 62}`;
  for (let i = 0; i < steps; i++) d += ` V${FLOOR + 62 - (i + 1) * sr} H${40 + (i + 1) * sw}`;
  d += ` V${FLOOR + 62} Z`;
  s += path(d, C.wood);
  for (let i = 0; i < steps; i++) s += rect(36 + i * sw, FLOOR + 62 - (i + 1) * sr - 6, sw + 8, 12, C.woodDark, 5);
  // handrail and balusters
  s += line(70, 700, 560, 168, C.woodDark, 12);
  for (let i = 0; i < steps; i++) { const x = 70 + i * sw, yb = FLOOR + 62 - (i + 1) * sr; s += line(x, yb, x, 700 - (x - 70) * (532 / 490), C.white, 6); }
  s += line(40, 700, 40, FLOOR + 62, C.woodDark, 10);
  // stair assistant handle at the bottom
  s += rect(128, 566, 74, 40, C.red, 14) + rect(150, 606, 14, 70, C.ink, 5);
  // picture
  s += frame(860, 170, 280, 200, '#cfe8df') + path('M872 358 l90-90 60 60 40-40 66 70z', C.leaf);
  // rollator
  s += shadow(800, 200);
  s += line(730, 800, 760, 560, C.red, 10) + line(870, 800, 840, 560, C.red, 10) + line(760, 560, 840, 560, C.red, 8);
  s += line(744, 690, 856, 690, C.red, 8) + rect(750, 668, 100, 22, C.ink, 8) + rect(756, 700, 88, 40, '#2b2b2b33', 10);
  s += circle(730, 804, 24, C.ink) + circle(730, 804, 9, C.grey) + circle(870, 804, 24, C.ink) + circle(870, 804, 9, C.grey);
  s += rect(744, 546, 30, 18, C.ink, 8) + rect(826, 546, 30, 18, C.ink, 8);
  // activity table
  s += shadow(1060, 320);
  s += rect(910, 610, 300, 34, C.white, 12, `stroke="${C.line}" stroke-width="2"`) + rect(928, 590, 264, 22, C.teal, 8) + rect(940, 594, 120, 14, '#7fe0d8', 6);
  s += rect(930, 640, 24, 186, C.grey, 8) + rect(1166, 640, 24, 186, C.grey, 8);
  s += rect(856, 742, 70, 80, C.yellow, 22) + rect(1196, 742, 70, 80, C.yellow, 22);
  // grab bar on the wall
  s += rect(1250, 420, 14, 130, '#a8a39b', 7) + ellipse(1257, 420, 18, 10, C.white) + ellipse(1257, 550, 18, 10, C.white);
  // bench with balance belt
  s += shadow(1440, 220);
  s += rect(1330, 690, 220, 30, C.wood, 10) + rect(1346, 720, 20, 102, C.woodDark, 6) + rect(1514, 720, 20, 102, C.woodDark, 6);
  s += ellipse(1440, 676, 56, 18, 'none', `stroke="${C.teal}" stroke-width="12"`) + rect(1420, 660, 40, 22, C.tealDark, 6);
  // mat with socks
  s += rect(560, 820, 170, 30, C.tealSoft, 12);
  s += path('M610 790 v26 q0 14 16 14 h26 v-14 h-22 v-26z', C.yellow) + path('M660 788 v26 q0 14 16 14 h26 v-14 h-22 v-26z', '#f5b800');
  s += plant(1560, 822, 0.8);
  return s;
}

/* ---------- Veiligheid: entrance ---------- */
function safety() {
  let s = base('#fbf3da', '#d9cfbd');
  // front door
  s += rect(740, 240, 220, 590, C.white, 10);
  s += rect(762, 262, 176, 568, C.red, 6);
  s += rect(800, 300, 100, 140, C.glass, 50) + circle(918, 560, 9, C.yellow);
  s += rect(788, 480, 124, 10, '#ffffff', 5, 'opacity=".3"');
  s += rect(972, 446, 26, 48, C.ink, 8) + circle(985, 462, 7, '#7fe0d8') + circle(985, 482, 5, C.grey); // video doorbell
  s += rect(730, 832, 240, 26, C.woodDark, 8);                       // doormat
  // console with alarm button and mirror
  s += ellipse(300, 330, 110, 130, C.white) + ellipse(300, 330, 92, 112, '#d8edf0');
  s += shadow(300, 240);
  s += rect(180, 620, 240, 26, C.wood, 8) + rect(196, 646, 16, 176, C.woodDark, 6) + rect(388, 646, 16, 176, C.woodDark, 6) + rect(196, 760, 208, 12, C.woodDark, 4);
  s += path('M262 616 q38 -70 76 0', 'none', `stroke="${C.ink}" stroke-width="4"`) + circle(300, 606, 20, C.red) + circle(300, 606, 8, '#ff8a8f');
  s += rect(352, 560, 40, 60, C.lilac, 12);                          // vase
  // route lights on the floor
  for (const x of [470, 560, 650]) s += ellipse(x, 862, 30, 9, '#fff3b0') + ellipse(x, 862, 12, 5, '#ffd34d');
  // coat rack with a jacket (GPS tracker inside)
  s += shadow(1180, 180);
  s += rect(1172, 260, 16, 560, C.woodDark, 8) + ellipse(1180, 822, 70, 12, C.woodDark);
  s += line(1180, 300, 1130, 330, C.woodDark, 8) + line(1180, 300, 1230, 330, C.woodDark, 8);
  s += path('M1140 330 q40 -20 80 0 l20 210 h-120z', C.teal) + line(1180, 330, 1180, 540, C.tealDark, 4);
  s += rect(1166, 434, 28, 34, C.ink, 8) + circle(1180, 444, 4, '#7fe0d8');
  s += rect(1092, 600, 60, 70, '#7a5cc4', 14) + path('M1100 600 q22 -40 44 0', 'none', `stroke="#7a5cc4" stroke-width="8"`); // bag
  // chair with hip airbag belt
  s += shadow(1430, 180);
  s += rect(1360, 520, 140, 120, C.yellow, 30) + rect(1350, 630, 160, 50, '#e8b300', 18) + rect(1366, 680, 16, 140, C.woodDark, 6) + rect(1478, 680, 16, 140, C.woodDark, 6);
  s += ellipse(1430, 628, 62, 16, 'none', `stroke="${C.white}" stroke-width="14"`) + rect(1414, 614, 32, 28, C.red, 6);
  // motion sensor high on the wall
  s += rect(1452, 160, 56, 44, C.white, 12, `stroke="${C.line}" stroke-width="3"`) + circle(1480, 184, 10, C.ink) + circle(1476, 180, 3, '#ffffff');
  s += line(1170, 0, 1170, 40, C.grey, 3) + ellipse(1170, 60, 50, 24, C.white, `stroke="${C.line}" stroke-width="2"`); // ceiling lamp
  s += plant(560, 822, 0.75);
  return s;
}

/* ---------- Dagelijks leven & contact: living room and kitchen ---------- */
function daily() {
  let s = base('#ece6f5', C.woodLight);
  // kitchen
  s += rect(60, 190, 560, 170, C.white, 12, `stroke="${C.line}" stroke-width="2"`) + line(200, 200, 200, 350, C.line, 2) + line(340, 200, 340, 350, C.line, 2) + line(480, 200, 480, 350, C.line, 2);
  s += rect(60, 360, 560, 228, '#e9f4f3');                           // backsplash
  s += rect(60, 600, 560, 222, C.white, 10, `stroke="${C.line}" stroke-width="2"`) + line(200, 610, 200, 812, C.line, 2) + line(340, 610, 340, 812, C.line, 2) + line(480, 610, 480, 812, C.line, 2);
  s += rect(48, 578, 584, 26, C.wood, 8);
  s += rect(150, 420, 90, 60, C.white, 8) + line(140, 420, 250, 420, C.grey, 4);  // hood-ish shelf
  s += rect(236, 538, 30, 40, C.teal, 6) + rect(232, 532, 38, 8, C.tealDark, 4);  // smart cup
  s += rect(330, 520, 80, 58, '#f0b27a', 12);                         // bread box
  s += rect(456, 532, 50, 48, C.white, 14, `stroke="${C.line}" stroke-width="3"`) + circle(480, 506, 28, C.white, `stroke="${C.line}" stroke-width="3"`) + rect(462, 498, 36, 12, C.ink, 6); // Tessa
  // calendar clock
  s += rect(690, 220, 180, 120, C.ink, 16) + rect(704, 234, 152, 92, '#ffffff', 8);
  s += rect(722, 250, 116, 14, C.red, 4) + rect(730, 276, 100, 10, C.ink, 4) + rect(744, 296, 72, 10, C.grey, 4);
  // dining table with two tablets
  s += shadow(845, 360);
  s += rect(670, 610, 350, 24, C.wood, 8) + rect(690, 634, 18, 190, C.woodDark, 6) + rect(982, 634, 18, 190, C.woodDark, 6);
  s += path('M730 606 l12 -22 h60 l-12 22z', C.ink) + path('M900 606 l12 -22 h66 l-12 22z', C.ink) + path('M912 600 l6 -12 h50 l-6 12z', '#7fe0d8');
  s += rect(610, 600, 50, 120, C.lilacDark, 16) + rect(1030, 600, 50, 120, C.lilacDark, 16) + rect(600, 700, 70, 26, C.lilac, 10) + rect(1020, 700, 70, 26, C.lilac, 10);
  // sofa with robot cat
  s += shadow(1300, 460);
  s += rect(1090, 460, 420, 190, C.teal, 48) + rect(1080, 600, 440, 120, C.tealDark, 32) + rect(1060, 560, 70, 190, C.teal, 30) + rect(1470, 560, 70, 190, C.teal, 30);
  s += rect(1100, 744, 20, 80, C.woodDark, 6) + rect(1480, 744, 20, 80, C.woodDark, 6);
  s += ellipse(1252, 588, 48, 26, '#e9a35f') + circle(1214, 566, 22, '#e9a35f') + path('M1198 552 l4 -22 12 16z', '#e9a35f') + path('M1218 548 l12 -18 4 20z', '#e9a35f') + circle(1208, 564, 3, C.ink) + circle(1220, 564, 3, C.ink);
  s += rect(1380, 540, 80, 60, C.yellow, 18);                         // cushion
  // coffee table with CRDL
  s += rect(1150, 734, 300, 20, C.wood, 8) + rect(1170, 754, 14, 70, C.woodDark, 5) + rect(1416, 754, 14, 70, C.woodDark, 5);
  s += rect(1270, 692, 60, 42, C.white, 14, `stroke="${C.line}" stroke-width="3"`) + circle(1286, 704, 6, C.teal) + circle(1314, 704, 6, C.teal);
  // picture and lamp
  s += frame(1180, 150, 240, 180, '#f3d6c9') + circle(1300, 240, 46, '#e9a35f', 'opacity=".7"');
  s += rect(1556, 360, 8, 470, C.ink, 4) + path('M1520 360 h80 l-14 -70 h-52z', C.yellowSoft);
  return s;
}

const DRAW = { health, moving, safety, daily };

/** The SVG markup of a room. */
export function roomSvg(cat) {
  return `<svg viewBox="0 0 ${ROOM_W} ${ROOM_H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DRAW[cat]()}</svg>`;
}
