// Inked figures are painted once per pose. A combat frame only composites the
// cached cutouts, regardless of the number of facets on a costume.
const INK = "#17202e";
const GOLD = "#dfac5e";
const IVORY = "#fff1ca";
const sprites = new Map();
const portraits = new Map();
const heroColors = {
  sentinel: ["#d6aa68", "#593931", "#ac6a3f"],
  arcanist: ["#c39dea", "#392947", "#755b99"],
  ranger: ["#9bdfb0", "#203f39", "#47765e"],
  oracle: ["#92deec", "#214151", "#457887"],
};
const bounds = { width: 190, height: 145, footX: 90, footY: 136 };
const units = {
  sentinel: 2.06, arcanist: 2.08, ranger: 2.01, oracle: 2.13,
  ram: 2.65, weaver: 2.32, wisp: 1.56, shaman: 2.23, regent: 3.15,
};

function brush(ctx) {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  function form(d, color, outline = INK, width = 2.6) {
    const path = new Path2D(d);
    if (outline && width) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
    if (color) {
      ctx.fillStyle = color;
      ctx.fill(path);
    }
  }
  const patch = (d, color) => form(d, color, null, 0);
  const line = (d, color = INK, width = 2) => form(d, null, color, width);
  const disc = (x, y, radius, color, border, weight = 1.8) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    if (border) { ctx.lineWidth = weight; ctx.strokeStyle = border; ctx.stroke(); }
    ctx.fillStyle = color;
    ctx.fill();
  };
  return { form, patch, line, disc };
}

function turn(ctx, x, y, angle, draw) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.translate(-x, -y);
  draw();
  ctx.restore();
}

function boots(ctx, b, stride, metal, shade) {
  function leg(front) {
    const off = (front ? 1 : -1) * stride * 4;
    ctx.save();
    ctx.translate(off, (front ? stride < 0 : stride > 0) ? -2 : 0);
    if (front) {
      b.form("M2 -32 L17 -33 16 -18 11 -10 16 -7 24 -5 23 -2 5 -1 1 -7 4 -18Z", metal);
      b.patch("M7 -22 L15 -25 12 -17 7 -14Z", IVORY);
      b.line("M5 -7 Q12 -5 16 -7", INK, 1.4);
    } else {
      b.form("M-16 -31 L-2 -31 -5 -16 -13 -8 -11 -5 -5 -3 -6 -1 -25 -1 -25 -6 -20 -12Z", shade);
      b.line("M-19 -17 L-10 -14", metal, 2.2);
    }
    ctx.restore();
  }
  leg(false);
  leg(true);
}

function sentinel(ctx, b, stride, strike) {
  boots(ctx, b, stride, "#8fa6a1", "#4c646a");
  b.form("M-13 -84 C-24 -77 -22 -61 -31 -44 L-39 -34 -25 -37 -29 -26 -12 -33 -7 -50 3 -69Z", "#a44647");
  b.patch("M-17 -71 Q-19 -49 -32 -40 L-22 -42 -23 -35 -11 -43Z", "#df7357");
  b.form("M-12 -66 L7 -70 18 -62 16 -46 23 -33 12 -27 -1 -31 -11 -26 -21 -35 -14 -49Z", "#557578");
  b.form("M-6 -55 L8 -57 11 -27 3 -18 -6 -25Z", "#b94f45");
  b.patch("M-4 -51 L1 -50 5 -24 3 -22 0 -26Z", GOLD);
  b.form("M-12 -74 L6 -79 21 -71 16 -60 7 -53 -10 -56 -20 -65Z", "#a3b8aa");
  b.patch("M-13 -72 L4 -75 14 -70 2 -61 -10 -62Z", "#dce4c7");
  b.patch("M3 -62 L17 -70 15 -62 7 -56Z", "#6f8e8d");
  b.form("M-13 -76 L-21 -78 -30 -70 -28 -63 -18 -61 -9 -67Z", "#9aaba0");
  b.line("M-29 -68 L-19 -72 -12 -70", IVORY, 2.6);
  b.form("M0 -55 L14 -58 15 -50 0 -47 -14 -50 -13 -56Z", "#53413c");
  b.form("M1 -56 L9 -57 9 -50 2 -49Z", GOLD, INK, 1.5);
  // Hinged wrist and blade form a separate swing silhouette.
  turn(ctx, 14, -65, strike ? 0.72 : -0.10, () => {
    b.form("M11 -73 L20 -72 26 -60 24 -52 31 -47 28 -40 17 -43 12 -54Z", "#79948f");
    b.patch("M18 -68 L24 -58 20 -54 16 -62Z", "#bccdb6");
    b.form("M26 -46 L29 -56 36 -62 56 -100 55 -77 36 -50 33 -43Z", "#d9ebe0");
    b.patch("M31 -50 L55 -93 49 -74 35 -52Z", "#89adae");
    b.line("M27 -55 L39 -47 M29 -47 L24 -39", GOLD, 3.6);
    b.form("M21 -50 L27 -51 32 -46 29 -40 23 -41 19 -45Z", "#c3c9aa");
  });
  // Crimson helmet plume curls back behind the nasal guard.
  b.form("M-3 -90 Q-16 -102 -29 -103 L-24 -107 -38 -108 Q-21 -115 -9 -106 L2 -99Z", "#ac4447");
  b.patch("M-34 -108 Q-17 -112 -6 -102 L-15 -104 -10 -100Z", "#ee8d60");
  b.form("M-12 -79 L-14 -88 Q-15 -100 -3 -103 Q10 -107 16 -96 L22 -91 18 -87 15 -77 5 -73 -4 -76Z", "#9fb8b1");
  b.patch("M-9 -89 Q-7 -103 3 -101 L7 -99 4 -92Z", "#ebeed3");
  b.form("M-3 -88 L18 -94 21 -91 17 -85 9 -82 5 -76 -2 -77Z", "#314956", INK, 1.8);
  b.line("M2 -86 L14 -89", "#ffe698", 2.3);
  b.form("M6 -99 L10 -101 13 -95 10 -83 6 -80 6 -91Z", GOLD, INK, 1.35);
  // A kite shield carries a split sun crest, also recognisable in the portrait.
  b.form("M-32 -64 L-17 -70 -7 -64 -7 -48 Q-10 -36 -21 -28 Q-32 -33 -38 -44 L-39 -58Z", GOLD);
  b.form("M-31 -61 L-18 -66 -11 -61 -11 -49 Q-14 -39 -22 -33 Q-31 -38 -34 -46 L-35 -56Z", "#345967", INK, 1.7);
  b.patch("M-33 -57 L-22 -61 -22 -35 Q-29 -40 -32 -47Z", "#517d85");
  b.patch("M-24 -57 L-21 -63 -18 -57 -22 -48Z M-29 -51 L-24 -52 -21 -55 -19 -51 -15 -52 -22 -41Z", "#ffe6a2");
}

function arcanist(ctx, b, stride, strike) {
  boots(ctx, b, stride, "#6c6789", "#4b4762");
  b.form("M-14 -72 Q-26 -53 -25 -41 L-37 -20 -24 -24 -29 -15 -11 -19 4 -14 18 -26 12 -56Z", "#645783");
  b.patch("M-17 -51 L-19 -31 -28 -24 -19 -25 -23 -19 -12 -22 -1 -43Z", "#9280a4");
  b.form("M-11 -66 L9 -66 14 -49 12 -40 21 -23 8 -18 1 -15 -9 -23 -19 -21 -13 -40Z", "#856b99");
  b.patch("M-5 -46 L2 -48 13 -22 6 -20 1 -17 -6 -25Z", "#b7a3c1");
  b.line("M-14 -24 L-7 -26 2 -19 12 -23", "#efc781", 1.9);
  b.form("M-13 -54 L11 -57 12 -51 -14 -47Z", "#514054");
  b.form("M-2 -55 L5 -56 6 -51 -1 -50Z", GOLD, INK, 1.2);
  b.form("M-14 -75 L2 -81 15 -71 21 -56 11 -56 7 -63 -7 -58 -20 -61 -24 -69Z", "#77618d");
  b.patch("M-16 -73 L2 -78 10 -74 4 -68 -15 -64Z", "#bda7c3");
  b.form("M-14 -73 Q-29 -86 -37 -79 Q-39 -74 -31 -72 Q-22 -69 -28 -62 Q-17 -63 -18 -72Z", "#d1bbc7");
  b.form("M-9 -85 Q-7 -94 4 -95 L11 -91 15 -85 18 -82 14 -80 13 -76 5 -72 -5 -76Z", "#cc9179");
  b.patch("M3 -89 L11 -90 13 -86 12 -84 15 -82 12 -81 11 -77 6 -76Z", "#f1c7a6");
  b.line("M6 -84 L12 -85", "#413446", 1.6);
  b.form("M-12 -87 Q-15 -80 -13 -75 L-16 -73 -8 -73 -4 -80 -3 -88Z", "#f2dedd", INK, 1.6);
  b.form("M-22 -88 L-11 -97 -11 -110 -21 -116 -8 -115 3 -111 12 -96 26 -91 Q16 -87 -4 -85Z", "#615581");
  b.patch("M-9 -110 L-15 -114 -7 -112 0 -108 6 -98 -8 -97Z", "#a894b6");
  b.form("M-12 -98 L11 -99 14 -95 -14 -93Z", "#b28c63", INK, 1.25);
  b.patch("M-21 -89 L5 -94 20 -91 -2 -88Z", "#b09dc2");
  turn(ctx, 16, -59, strike ? 0.39 : -0.05, () => {
    b.line("M23 -15 Q24 -48 31 -80 L32 -94", INK, 5.5);
    b.line("M23 -15 Q24 -48 31 -80 L32 -94", "#c99e72", 3.1);
    b.form("M30 -81 L23 -91 24 -99 30 -91 34 -88 39 -97 42 -101 40 -90 34 -82Z", GOLD, INK, 1.6);
    b.form("M26 -99 L33 -110 39 -100 33 -91Z", "#b289ff", INK, 1.8);
    b.patch("M27 -99 L33 -108 32 -97 33 -93Z", "#f6ddff");
    b.form("M10 -69 L18 -68 20 -58 27 -58 31 -55 28 -50 17 -49 11 -57Z", "#ac87ac");
    b.form("M24 -59 L29 -62 32 -60 30 -56 32 -54 28 -52 24 -54Z", "#f1c6a6", INK, 1.6);
  });
  b.form("M-12 -63 L-19 -62 -25 -47 -22 -42 -16 -44 -11 -54Z", "#856d98");
  b.patch("M-22 -43 L-18 -46 -15 -43 -16 -39 -20 -38Z", "#e3b59c");
  b.patch("M-3 -69 L1 -74 5 -69 1 -63Z", "#ecd1ff");
}

function ranger(ctx, b, stride, strike) {
  boots(ctx, b, stride, "#78674d", "#514d48");
  b.form("M-12 -72 L-21 -69 -24 -54 -35 -44 -24 -44 -28 -35 -16 -40 -12 -37 -4 -58Z", "#487763");
  b.patch("M-15 -67 L-18 -52 -28 -46 -22 -45 -24 -40 -15 -45Z", "#78a784");
  b.form("M-9 -69 L4 -71 12 -65 12 -52 18 -40 12 -34 0 -35 -8 -29 -17 -34 -13 -48Z", "#708454");
  b.patch("M-7 -57 L4 -61 9 -53 5 -44 -9 -40Z", "#9ca36b");
  b.form("M-12 -46 L12 -52 14 -47 -10 -40Z", "#694b39");
  b.line("M-9 -69 L7 -50", "#bb9864", 3);
  b.form("M-4 -48 L3 -50 4 -46 -3 -43Z", GOLD, INK, 1.1);
  b.form("M-12 -92 Q-22 -89 -21 -79 L-18 -72 -25 -63 -20 -63 -24 -56 Q-12 -63 -12 -71 L-10 -80Z", "#bf7048");
  b.form("M-6 -88 Q-3 -97 8 -95 L14 -89 15 -85 19 -82 15 -80 14 -76 7 -72 -1 -75 -6 -81Z", "#a06951");
  b.patch("M4 -89 L11 -90 14 -86 12 -84 16 -82 13 -80 12 -77 7 -76Z", "#e3ac7c");
  b.line("M6 -86 L13 -86", "#332f33", 1.7);
  b.form("M-20 -85 L-22 -94 -15 -94 Q-10 -105 3 -102 L19 -91 4 -91 -3 -84 -5 -76 -13 -77 -18 -72 -18 -80Z", "#436957");
  b.patch("M-18 -91 L-10 -98 1 -100 15 -92 4 -93 -7 -89 -13 -80Z", "#92ac7d");
  b.form("M-13 -92 Q-25 -104 -20 -111 L-11 -102 -9 -93Z", "#df9f4a", INK, 1.6);
  b.form("M-20 -73 L-8 -79 4 -76 14 -73 9 -68 -5 -68 -14 -61 -20 -64 -25 -62Z", "#79a47b");
  b.patch("M-17 -72 L-7 -76 3 -74 -10 -69 -15 -64Z", "#b9cca1");
  // The string is drawn on the far side so the hand overlaps it.
  turn(ctx, 12, -66, strike ? -0.14 : 0.12, () => {
    b.line("M25 -96 L25 -48 31 -21", "#d4d5ae", 1.2);
    b.line("M25 -96 Q34 -87 36 -75 Q35 -67 41 -60 Q37 -54 37 -44 Q36 -32 31 -21", INK, 5.4);
    b.line("M25 -96 Q34 -87 36 -75 Q35 -67 41 -60 Q37 -54 37 -44 Q36 -32 31 -21", "#d5ac6b", 3.0);
    b.form("M10 -68 L18 -68 22 -62 34 -63 39 -65 43 -62 40 -58 20 -56 13 -59Z", "#6d8a64");
    b.patch("M24 -62 L34 -63 36 -59 25 -58Z", "#cea778");
    b.form("M-13 -63 L-8 -66 -1 -57 6 -60 12 -62 15 -60 12 -57 1 -52 -5 -53Z", "#82624c");
    b.line("M5 -60 L47 -63", IVORY, 1.3);
    b.patch("M45 -66 L53 -64 46 -60Z", "#dce7d5");
  });
}

function oracle(ctx, b, stride, strike) {
  boots(ctx, b, stride, "#a09b84", "#607783");
  b.form("M-11 -72 L-25 -69 -24 -54 -34 -34 -25 -37 -25 -28 -14 -32 -8 -48Z", "#557f91");
  b.form("M-7 -70 L7 -72 14 -62 10 -48 15 -37 22 -18 9 -15 -1 -10 -15 -17 -24 -16 -20 -27 -13 -47Z", "#c7d4c9");
  b.patch("M-8 -49 L0 -51 -1 -16 -13 -21 -21 -19 -15 -35Z", "#7fa3a9");
  b.form("M-3 -64 L7 -66 10 -49 9 -29 14 -19 2 -16 -5 -25Z", "#407487", INK, 1.4);
  b.line("M-1 -59 L3 -30 7 -20", "#dfbd78", 2);
  b.form("M-15 -72 L-7 -81 1 -79 9 -80 18 -70 16 -63 5 -63 -1 -58 -6 -64 -19 -63Z", "#e2ca8e");
  b.patch("M-16 -70 L-7 -77 -3 -72 -7 -68Z M4 -75 L9 -77 14 -70 9 -68Z", IVORY);
  b.form("M-7 -88 Q-7 -97 2 -99 L12 -95 14 -89 14 -85 18 -82 15 -80 13 -76 6 -73 -4 -78Z", "#975f51");
  b.patch("M3 -91 L11 -92 13 -86 11 -84 15 -82 12 -80 11 -77 5 -77Z", "#c98a66");
  b.line("M5 -85 L12 -86", "#322e36", 1.8);
  b.form("M-9 -84 Q-18 -94 -13 -104 L-20 -114 -10 -108 -3 -98 -1 -104 8 -112 8 -102 15 -108 13 -97 19 -93 12 -89 8 -95 1 -93 -4 -86 -4 -77 -12 -72Z", "#e0d7b8");
  b.patch("M-11 -102 L-4 -98 -7 -88 -9 -81 -11 -74 -9 -91Z", "#9eacac");
  b.form("M-11 -92 L-9 -99 -3 -96 2 -100 5 -96 12 -99 15 -94 7 -92 2 -90Z", GOLD, INK, 1.3);
  b.patch("M1 -95 L3 -98 6 -94 3 -90Z", "#a8ffef");
  b.form("M-16 -63 L-22 -51 -18 -45 -12 -46 -9 -52 -5 -61Z", "#aabfbe");
  b.form("M-21 -48 L-18 -52 -13 -51 -13 -45 -18 -42Z", "#c58f70", INK, 1.4);
  turn(ctx, 13, -64, strike ? 0.44 : 0.07, () => {
    b.line("M23 -17 L27 -87", INK, 5);
    b.line("M23 -17 L27 -87", "#d8b77f", 2.9);
    b.form("M28 -112 L32 -105 38 -106 38 -100 43 -96 37 -92 36 -86 30 -87 26 -81 22 -87 15 -86 16 -93 10 -96 16 -101 16 -106 23 -105Z", "#d5b06d", INK, 1.9);
    b.disc(27, -97, 7.6, "#477787", "#f6ddb0", 2);
    b.patch("M27 -102 L30 -97 27 -92 24 -97Z", "#d6ffff");
    b.form("M10 -65 L18 -65 20 -56 25 -58 28 -60 31 -58 28 -53 18 -50 13 -52Z", "#b4c9bf");
    b.patch("M23 -58 L27 -61 31 -58 28 -54 23 -54Z", "#c38a69");
  });
}

function ram(ctx, b, stride, strike) {
  // Broad, low silhouette; the coiled horn remains visible during its charge.
  b.form("M-33 -41 L-45 -47 -53 -59 -51 -47 -56 -48 Q-52 -38 -40 -33Z", "#5c4d55");
  for (const [x, shade, step] of [[-28,"#66575d",-1],[9,"#625158",1],[-35,"#947e76",1],[16,"#9b827b",-1]]) {
    ctx.save();
    ctx.translate(x + step * stride * 3, 0);
    b.form("M-5 -35 L6 -33 3 -21 7 -15 5 -6 9 -3 8 -1 -5 -1 -6 -5 -3 -12 -8 -18Z", shade);
    b.patch("M-5 -7 L5 -8 5 -5 9 -3 8 -1 -5 -1Z", "#35414b");
    ctx.restore();
  }
  b.form("M-46 -38 Q-47 -50 -37 -55 L-38 -60 -28 -59 -16 -65 4 -64 18 -59 28 -47 22 -31 11 -28 2 -33 -14 -29 -24 -33 -35 -29Z", "#806d71");
  b.patch("M-43 -46 L-33 -55 -27 -54 -13 -60 4 -59 -1 -53 -12 -50 -23 -42 -34 -41Z", "#b99c89");
  b.form("M-25 -53 L-23 -71 -17 -66 -13 -78 -5 -65 2 -72 5 -60 -7 -50 -17 -47Z", "#a55c59", INK, 1.8);
  b.patch("M-21 -67 L-19 -54 -16 -58 -14 -71 -10 -63 -9 -55 -4 -62 0 -68 -1 -60 -8 -54 -18 -50Z", "#e69b6a");
  turn(ctx, 20, -48, strike ? 0.25 : 0, () => {
    b.form("M6 -57 L19 -67 32 -63 38 -59 38 -52 52 -44 51 -38 42 -34 35 -35 31 -27 27 -33 22 -30 16 -37 7 -40 10 -46 2 -46Z", "#a18d85");
    b.patch("M20 -61 L30 -62 38 -55 33 -49 39 -45 48 -43 48 -40 36 -40 27 -48Z", "#ddbea2");
    b.form("M31 -53 L39 -54 43 -52 37 -49 31 -50Z", "#493d4b", INK, 1.3);
    b.line("M34 -51 L39 -52", "#ffd56e", 1.8);
    b.patch("M45 -43 L51 -42 50 -39 46 -39Z", "#403f48");
    b.form("M18 -58 Q9 -59 7 -69 Q4 -78 13 -83 Q24 -88 34 -81 Q41 -76 39 -67 Q38 -60 32 -58 L24 -59 Q32 -64 31 -70 Q30 -75 24 -75 Q18 -76 17 -71 Q16 -67 21 -66 L24 -71 Q28 -64 24 -60Z", "#cbac8b");
    b.patch("M12 -77 Q19 -85 29 -79 L32 -76 Q22 -79 17 -74 L16 -70 12 -70Z", "#f3ddae");
    b.line("M11 -69 L16 -72 M14 -78 L19 -76 M27 -80 L26 -77 M34 -69 L39 -68", "#8c746e", 1.5);
  });
}

function weaver(ctx, b, stride, strike) {
  for (const side of [-1, 1]) {
    ctx.save(); ctx.scale(side, 1);
    for (let i = 0; i < 4; i++) {
      const reach = 49 - i * 4 + (strike ? 4 : 0);
      const knee = 37 - i * 6;
      const dip = (i % 2 ? -1 : 1) * stride * 3;
      b.form(`M3 ${-25-i*3} L${knee} ${-47+i*3+dip} ${reach} ${-31+i*3} ${reach+2-i} ${-8+i*2+dip} ${reach-3-i} ${-12+i-dip} ${reach-6} ${-28+i*3} ${knee-2} ${-39+i*3+dip} 4 ${-18-i*2}Z`, i > 1 ? "#aa736c" : "#785a65", INK, 2);
      b.patch(`M${knee} ${-45+i*3+dip} l5 5 -4 -1 -6 2Z`, "#ecc098");
    }
    ctx.restore();
  }
  b.form("M-28 -45 Q-34 -64 -17 -72 Q-1 -81 13 -65 Q24 -59 19 -44 L9 -32 -9 -32Z", "#704856");
  b.patch("M-25 -54 Q-26 -65 -15 -68 L-6 -62 0 -65 12 -59 14 -52 4 -54 -3 -48 -11 -54 -19 -50Z", "#cb7769");
  b.patch("M-15 -67 L-11 -69 -4 -63 -10 -60Z M-8 -53 L-1 -61 7 -57 -1 -50Z", "#ffe0a5");
  b.form("M-14 -39 L-6 -46 6 -47 20 -40 22 -30 16 -23 6 -21 -7 -24 -16 -28Z", "#6e5967");
  b.patch("M-13 -35 L-5 -42 5 -43 15 -39 10 -36 0 -37 -6 -32Z", "#ab8a85");
  b.form("M-4 -27 L-7 -19 -4 -10 0 -18 4 -23Z M10 -25 L15 -20 13 -11 19 -17 19 -25Z", "#dec8a3", INK, 1.8);
  for (const [x,y,r] of [[-5,-32,2.3],[2,-33,2.7],[11,-34,2.7],[17,-32,1.6]]) b.disc(x,y,r,"#ffc16d",INK,1.7);
}

function wisp(ctx, b) {
  b.form("M-5 -43 Q-19 -36 -28 -44 L-22 -38 -34 -39 Q-32 -29 -20 -28 L-23 -23 Q-11 -22 -1 -32Z", "#7581aa");
  b.form("M5 -32 Q-4 -22 -12 -22 Q-19 -21 -20 -14 Q-15 -17 -8 -14 Q3 -10 3 -2 Q13 -10 12 -15 Q21 -28 14 -37Z", "#9983bb");
  b.patch("M8 -29 Q3 -20 -4 -19 L-10 -16 Q1 -18 6 -10 Q9 -14 10 -20Z", "#eac4cf");
  b.form("M-7 -38 L-11 -49 -16 -57 -8 -54 -7 -64 1 -53 5 -56 8 -47 15 -51 16 -45 26 -44 20 -39 27 -37 14 -30 4 -26 -5 -31Z", "#a798c2");
  b.patch("M-9 -52 L-4 -50 -5 -58 1 -49 5 -52 8 -42 14 -45 11 -36 -1 -34Z", "#e1c9d7");
  b.form("M-3 -39 Q5 -47 15 -41 Q9 -33 1 -34Z", "#554961", INK, 1.7);
  b.disc(6,-39,3.3,"#fff0aa");
  b.patch("M-23 -59 L-20 -63 -19 -58 -21 -55Z M21 -56 L24 -60 25 -56 23 -53Z", "#fbd8a0");
}

function shaman(ctx, b, stride, strike) {
  boots(ctx,b,stride,"#876750","#4b454b");
  b.form("M-8 -70 L6 -71 17 -62 16 -49 21 -39 14 -37 22 -20 13 -22 11 -15 2 -22 -4 -18 -10 -26 -17 -21 -16 -30 -25 -29 -17 -48Z", "#755254");
  b.patch("M-9 -52 L-1 -57 4 -47 0 -31 -4 -25 -10 -33 -17 -28Z", "#b17866");
  b.form("M-18 -72 L-30 -80 -29 -70 -37 -72 -31 -59 -36 -58 -25 -49 -18 -50 -20 -42 -9 -49 2 -62Z", "#8a7373");
  b.patch("M-29 -73 L-17 -65 -12 -66 -15 -57 -21 -53 -20 -60 -29 -63Z", "#c0ac99");
  b.form("M-11 -90 Q-21 -91 -22 -106 L-28 -111 -28 -99 -37 -105 -31 -96 -24 -93 -20 -84 -11 -78Z M7 -93 L16 -106 16 -115 22 -109 22 -104 30 -109 26 -101 17 -98 13 -88Z", "#ad926f");
  b.form("M-16 -86 L-12 -94 0 -99 13 -95 21 -86 12 -82 9 -75 4 -73 1 -66 -2 -71 -9 -74 -9 -78 -15 -80Z", "#dfcbaa");
  b.patch("M-11 -90 L-2 -96 8 -94 13 -91 5 -90 -1 -83 -9 -81Z", "#fff0cb");
  b.form("M-7 -85 L0 -87 2 -84 -1 -81 -7 -81Z M8 -88 L15 -87 10 -83 6 -83Z", "#463c49", null);
  b.disc(-2,-84,1.5,"#ffc86e"); b.disc(10,-86,1.3,"#ffc86e");
  b.line("M-3 -78 L1 -81 2 -77", "#917a69", 1.3);
  b.form("M-15 -72 L-3 -67 10 -73 15 -67 8 -60 1 -58 -11 -61Z", "#9a6357");
  b.line("M-13 -64 Q0 -54 13 -64", "#eac082", 1.8);
  b.form("M-2 -58 L2 -55 1 -49 -3 -52Z", GOLD, INK, 1.2);
  turn(ctx,13,-61, strike ? -0.21 : 0.09, () => {
    b.line("M21 -9 L26 -59 22 -74 26 -84 24 -96", INK, 6);
    b.line("M21 -9 L26 -59 22 -74 26 -84 24 -96", "#c29775", 3.5);
    b.line("M25 -79 L34 -85 35 -94 M24 -87 L18 -93", "#d4b88c", 2.2);
    b.form("M26 -89 L31 -97 35 -89 31 -84Z", "#ffbe75", INK, 1.7);
    b.form("M13 -65 L18 -63 20 -55 23 -57 27 -58 29 -56 27 -50 16 -48 11 -55Z", "#a9866d");
  });
}

function regent(ctx, b, stride, strike) {
  boots(ctx,b,stride,"#88808b","#514856");
  b.form("M-15 -88 Q-30 -85 -33 -62 L-37 -47 -48 -24 -32 -29 -36 -17 -19 -27 -16 -20 -4 -34 12 -20 24 -23 29 -17 27 -37 21 -70 9 -88Z", "#623f50");
  b.patch("M-21 -73 Q-26 -57 -28 -45 L-40 -29 -30 -34 -30 -25 -19 -38 -14 -61Z", "#af5d5b");
  b.form("M-13 -72 L8 -75 21 -61 16 -49 22 -34 13 -27 4 -30 0 -20 -10 -26 -11 -32 -20 -29 -25 -39 -18 -54Z", "#635863");
  b.patch("M-10 -47 L-2 -50 -6 -29 -10 -32 -16 -34Z M6 -47 L14 -49 18 -35 11 -31Z", "#a78981");
  b.form("M-15 -87 L0 -91 16 -84 22 -70 9 -55 2 -52 -11 -60 -21 -69Z", "#7a6f7b");
  b.patch("M-12 -83 L3 -87 13 -80 5 -72 -7 -68 -15 -72Z", "#b4a19c");
  b.form("M-11 -73 L-1 -74 6 -80 13 -78 6 -68 4 -58 -1 -64 -6 -67Z", "#392f44", INK, 1.6);
  b.patch("M-3 -72 L4 -76 5 -70 1 -63Z", "#ffa16f");
  b.form("M-15 -88 L-27 -92 -35 -85 -36 -75 -29 -70 -23 -72 -21 -64 -13 -74 -9 -82Z M15 -86 L26 -86 32 -79 29 -72 21 -70 13 -76Z", "#8c7c82");
  b.patch("M-31 -83 L-26 -88 -15 -85 -22 -81Z M19 -82 L25 -83 30 -79 25 -78Z", GOLD);
  b.form("M-22 -93 L-31 -104 -30 -97 -35 -100 -32 -90 -26 -84Z", "#d2a76e", INK, 1.6);
  b.form("M-14 -87 L-13 -99 -17 -104 -13 -110 -24 -122 -14 -119 -3 -110 1 -120 4 -110 15 -118 12 -108 25 -112 20 -103 16 -99 20 -93 15 -90 13 -82 4 -77 -5 -81Z", "#90848a");
  b.patch("M-18 -117 L-7 -110 -2 -104 -11 -103 -13 -110Z M2 -107 L12 -113 8 -104Z M9 -99 L18 -104 16 -99 11 -96Z", "#edc778");
  b.form("M-6 -99 L4 -103 14 -100 17 -95 13 -85 5 -81 -4 -86 -7 -94Z", "#383545", GOLD, 1.8);
  b.line("M-3 -93 L2 -91 M6 -92 L13 -95", "#ffbd78", 2.0);
  b.patch("M0 -86 L4 -89 8 -87 5 -82Z", "#9b8580");
  b.form("M-28 -72 L-20 -67 -22 -55 -29 -48 -25 -44 -26 -40 -31 -43 -36 -41 -38 -47 -33 -54Z", "#81717d");
  turn(ctx,19,-71,strike ? 0.37 : -0.06, () => {
    b.form("M16 -72 L25 -73 29 -62 27 -56 33 -54 32 -46 23 -45 18 -55Z", "#897880");
    b.line("M22 -38 L37 -71", INK, 6);
    b.line("M22 -38 L37 -71", GOLD, 3.5);
    b.form("M31 -67 L29 -79 38 -82 43 -94 47 -89 61 -102 60 -88 53 -80 56 -74 41 -63Z", "#8f828c", INK, 2.3);
    b.patch("M33 -77 L40 -78 44 -87 46 -82 57 -94 55 -87 42 -71Z", "#edd1a5");
    b.form("M22 -51 L28 -55 33 -52 31 -45 26 -43 22 -45Z", "#998790");
  });
}

const painters = { sentinel, arcanist, ranger, oracle, ram, weaver, wisp, shaman, regent };

function renderSprite(kind, pose) {
  const key = kind + "/" + pose;
  if (sprites.has(key)) return sprites.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = bounds.width * 2;
  canvas.height = bounds.height * 2;
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.translate(bounds.footX, bounds.footY);
  const step = pose === "left" ? -1 : pose === "right" ? 1 : 0;
  painters[kind](c, brush(c), step, pose === "strike");
  // Bake the warm rim and a cool lower facet into each pose, never into the frame loop.
  c.globalCompositeOperation = "source-atop";
  const light = c.createLinearGradient(-24, kind === "wisp" ? -66 : -108, 18, -6);
  light.addColorStop(0, "#ffe8a338");
  light.addColorStop(.24, "#fff3c512");
  light.addColorStop(.25, "#ffebad00");
  light.addColorStop(.64, "#0b224100");
  light.addColorStop(.65, "#10173820");
  light.addColorStop(1, "#0a183c5c");
  c.fillStyle = light;
  c.fillRect(-bounds.footX, -bounds.footY, bounds.width, bounds.height);
  sprites.set(key, canvas);
  return canvas;
}

function hitSprite(kind, pose) {
  const key = kind + "/" + pose + "/hit";
  if (sprites.has(key)) return sprites.get(key);
  const sprite = renderSprite(kind, pose);
  const canvas = document.createElement("canvas");
  canvas.width = sprite.width;
  canvas.height = sprite.height;
  const c = canvas.getContext("2d");
  c.drawImage(sprite, 0, 0);
  c.globalCompositeOperation = "source-in";
  c.fillStyle = "#fff3c7";
  c.fillRect(0, 0, canvas.width, canvas.height);
  sprites.set(key, canvas);
  return canvas;
}

export function drawActor(ctx, kind, options) {
  if (!Object.hasOwn(painters, kind)) return;
  const { x, y, scale, time = 0, phase = 0, moving = 0, attack = 0,
    facing = 1, down = false, stun = false, hit = 0 } = options;
  const clock = time + phase;
  const wave = Math.sin(clock * (kind === "ram" ? 14 : 12));
  const walking = moving > 0.1 && !down && !stun;
  const floating = kind === "wisp" || kind === "oracle";
  const lift = down ? 0 : floating ? 2.5 + Math.sin(clock * 2.8) * 1.8
    : walking ? Math.abs(wave) * 2.7 * Math.min(1, moving) : Math.sin(clock * 2.5) * 0.65;
  const pose = !down && attack > 0.29 ? "strike"
    : walking ? (wave > 0 ? "left" : "right") : "idle";
  const unit = scale * units[kind] / (kind === "wisp" ? 68 : 107);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing < 0 ? -unit : unit, unit);
  if (down) {
    ctx.globalAlpha *= 0.76;
    ctx.scale(0.82, 0.72);
    ctx.rotate(-1.18);
  } else {
    ctx.translate(attack * 4 - hit * 2, -lift);
    if (walking || hit > 0 || attack > 0) ctx.rotate(wave * (walking ? 0.025 : 0) + attack * 0.035 - hit * 0.045);
  }
  const {width, height, footX, footY} = bounds;
  ctx.drawImage(renderSprite(kind, pose), -footX, -footY, width, height);
  if (hit > 0) {
    ctx.globalAlpha *= Math.min(0.78, hit * 0.8);
    ctx.drawImage(hitSprite(kind, pose), -footX, -footY, width, height);
  }
  ctx.restore();
}

export function portrait(kind) {
  if (!Object.hasOwn(heroColors, kind)) return "";
  if (portraits.has(kind)) return portraits.get(kind);
  const [accent, darkest, mid] = heroColors[kind];
  const canvas = document.createElement("canvas");
  canvas.width = 368;
  canvas.height = 232;
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const b = brush(c);
  const gradient = c.createLinearGradient(35, 95, 152, 20);
  gradient.addColorStop(0, darkest);
  gradient.addColorStop(1, mid);
  // Stained-glass lancet, central rosette and an original three-quarter bust.
  const plate = new Path2D("M21 112 L21 66 Q24 34 55 21 L92 3 131 21 Q158 33 163 65 L163 112Z");
  c.save(); c.clip(plate);
  c.fillStyle = gradient; c.fillRect(12, 0, 164, 115);
  const halo = c.createRadialGradient(92, 48, 4, 92, 48, 81);
  halo.addColorStop(0, "#fff4cb");
  halo.addColorStop(.43, accent + "c9");
  halo.addColorStop(.44, accent + "57");
  halo.addColorStop(.72, darkest + "22");
  halo.addColorStop(1, "#070e20a8");
  c.fillStyle = halo; c.fillRect(12, 0, 164, 115);
  c.globalAlpha = 0.42;
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    b.line(`M92 56 L${92 + Math.cos(a) * 120} ${56 + Math.sin(a) * 120}`, accent, i % 2 ? 0.65 : 1.25);
  }
  c.beginPath(); c.arc(92, 56, 36, 0, Math.PI*2); c.lineWidth = 1.4; c.strokeStyle = accent; c.stroke();
  c.globalAlpha = 1;
  for (let i=0; i<16; i++) {
    c.save(); c.translate(92,56); c.rotate(i*Math.PI/8);
    b.patch("M0 -47 L2 -41 0 -38 -2 -41Z", i%2 ? accent : IVORY);
    b.line("M-8 -47 L0 -53 8 -47", accent, .7);
    c.restore();
  }
  b.patch("M22 48 L76 8 103 8 21 73Z M21 77 L115 8 121 8 21 84Z", "#fffbe61e");
  const stride = 0, strike = false;
  c.save(); c.translate(84, 176); c.scale(1.42, 1.42);
  painters[kind](c, b, stride, strike);
  c.restore();
  const fade = c.createLinearGradient(0, 88, 0, 114);
  fade.addColorStop(0, "#111d2400"); fade.addColorStop(1, "#111d24ee");
  c.fillStyle = fade; c.fillRect(20, 88, 145, 29);
  c.restore();
  b.line("M21 111 L21 66 Q24 34 55 21 L92 3 131 21 Q158 33 163 65 L163 111", accent, 1.2);
  b.line("M24 65 Q27 35 57 24 L92 7 129 24 Q155 36 160 65", "#e6c98c", 0.65);
  for (const x of [21,163]) b.patch(`M${x} 57 l2 4 -2 5 -2 -5Z`, IVORY);
  const url = canvas.toDataURL("image/png");
  portraits.set(kind, url);
  return url;
}
