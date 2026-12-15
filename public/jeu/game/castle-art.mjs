// Static scenery. The renderer paints these plates on load, room changes and resize.
const artFiles = ["castle-emerald", "gate-court", "banner-gallery", "emerald-apse"];
const pictures = new Map();
const requests = new Map();

export function prepareCastleArt(stage = 0) {
  if (!artFiles[stage] || typeof Image === "undefined") return Promise.resolve();
  if (!requests.has(stage)) {
    const painting = new Image();
    painting.decoding = "async";
    painting.src = new URL("./art/" + artFiles[stage] + ".webp?v=5", import.meta.url).href;
    const task = painting.decode()
      .then(() => { pictures.set(stage, painting); })
      .catch(() => { requests.delete(stage); });
    requests.set(stage, task);
  }
  return requests.get(stage);
}

const ink = "#152934";
const palest = "#c6c2a4";
const brass = "#b7925e";

function polygon(c, points, fill, stroke, width = 1) {
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  }
}

function line(c, points, color, width = 1) {
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}

function ellipse(c, x, y, rx, ry, color) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}

function gradient(c, top, bottom, colors) {
  const paint = c.createLinearGradient(0, top, 0, bottom);
  colors.forEach((color, i) => paint.addColorStop(i / (colors.length - 1), color));
  return paint;
}

function rng(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function local(c, x, y, scale, paint) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  paint();
  c.restore();
}

// Pointed-arch opening, with its sill at y.
function lancet(c, x, y, width, height, fill, outline, weight = 1.5) {
  const spring = y - height * .61;
  c.beginPath();
  c.moveTo(x - width / 2, y);
  c.lineTo(x - width / 2, spring);
  c.quadraticCurveTo(x - width * .51, y - height * .82, x, y - height);
  c.quadraticCurveTo(x + width * .51, y - height * .82, x + width / 2, spring);
  c.lineTo(x + width / 2, y);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (outline) { c.strokeStyle = outline; c.lineWidth = weight; c.stroke(); }
}

function crystal(c, x, y, size) {
  local(c, x, y, size, () => {
    polygon(c, [0,-44, 15,-19, 13,7, 0,30, -14,8, -17,-16], "#68d7b2", ink, 1.8);
    polygon(c, [0,-44, -5,-12, -17,-16], "#c4f1d2");
    polygon(c, [-5,-12, 7,-11, 0,30, -9,5], "#74e9ba");
    polygon(c, [0,-44, 15,-19, 7,-11, -5,-12], "#a4f4c7");
    polygon(c, [7,-11, 15,-19, 13,7, 0,30], "#2a8a86");
    polygon(c, [-17,-16, -5,-12, -9,5, 0,30, -14,8], "#42a49b");
    line(c, [-14,-17, -4,-12, 6,-12], "#e1ffda", 1.6);
  });
}

function pennant(c, x, y, width, height, bright = false) {
  const fabric = bright ? "#3a8e82" : "#3d686b";
  line(c, [x - width * .65, y - 2, x + width * .65, y - 2], "#181e27", 4);
  line(c, [x - width * .68, y - 3, x + width * .68, y - 3], brass, 2);
  polygon(c, [x-width/2,y, x+width/2,y, x+width*.46,y+height*.79,
    x+width*.22,y+height*.75, x,y+height, x-width*.43,y+height*.81], fabric, ink, 1);
  polygon(c, [x+width*.18,y, x+width*.37,y, x+width*.31,y+height*.77,
    x+width*.21,y+height*.75], "#213e4a");
  line(c, [x-width*.36,y+2, x-width*.32,y+height*.71, x,y+height*.88], brass, 1);
  line(c, [x,y+height*.24, x+width*.15,y+height*.43, x,y+height*.59,
    x-width*.16,y+height*.43, x,y+height*.24], "#d8c58c", Math.max(1,width*.045));
  line(c, [x,y+height*.2, x,y+height*.65], "#d8c58c", 1);
}

function tower(c, x, foot, size, roof = false) {
  local(c, x, foot, size, () => {
    polygon(c, [-38,0, -34,-97, -40,-103, -40,-119, 21,-120, 33,-108, 31,-95, 34,0], "#697a78", ink, 2);
    polygon(c, [11,-112, 31,-107, 30,-94, 34,0, 8,0], "#3c5560");
    polygon(c, [-31,-92, -24,-92, -27,0, -38,0], "#87928b");
    for (let i = 0; i < 6; i++) {
      const y = -82 + i * 14;
      line(c, [-32, y, -19, y, -16, y+1, 6, y+1], "#596b70", 1.4);
      line(c, [i%2 ? -18 : -5, y, i%2 ? -18 : -5, y + 5], "#607277", 1.4);
    }
    for (const xx of [-16, 1]) {
      lancet(c, xx,-48,7,25,"#1b3543", "#91a195", 1.4);
      line(c, [xx-1,-66, xx-1,-53], "#e0b67d", 2);
    }
    polygon(c, [-40,-105, 13,-105, 32,-102, 31,-98, 12,-101, -36,-101], "#a3a793");
    if (roof) {
      polygon(c, [-44,-117, -11,-161, 0,-176, 17,-131, 37,-113, 13,-108], "#467976", ink, 2);
      polygon(c, [0,-176, 17,-131, 37,-113, 13,-108, 2,-149], "#254857");
      line(c, [-42,-118, -15,-152, 0,-176], "#acbca7", 2);
      line(c, [0,-176, 0,-199], brass, 1.8);
      polygon(c, [0,-197, 24,-196, 15,-190, 22,-185, 0,-188], "#83b09a", ink, 1.2);
    } else {
      for (let i=0; i<5; i++) {
        const bx = -41+i*14;
        polygon(c, [bx,-107, bx,-126, bx+8,-126, bx+8,-115, bx+13,-115, bx+13,-106],
          i<4?"#84918b":"#566d70",ink,1.2);
        line(c,[bx+1,-125, bx+7,-125],palest,1.4);
      }
    }
  });
}

function mountains(c, width, height, n, ridge, amplitude, fill, seed) {
  const rand = rng(seed);
  const points = [-5,height+2, -5,ridge];
  const step = width / n;
  for (let i = 0; i <= n; i++) {
    const y = ridge - Math.pow(rand(),1.4)*amplitude;
    points.push(i*step, y);
  }
  points.push(width+5,ridge, width+5,height+2);
  polygon(c, points, fill);
}

function sky(c, width, height) {
  rect(c,0,0,width,height,gradient(c,0,height*.88,["#294958","#729a9a","#d4c6a3"]));
  const rand = rng(7047);
  for (let i=0;i<42;i++) {
    const x=rand()*width, y=rand()*height*.35;
    ellipse(c,x,y,rand()*1.15+.2,.75,"#e4e6cc8c");
  }
  ellipse(c, width*.72,height*.215,height*.068,height*.068,"#e3dcba");
  mountains(c,width,height,27,height*.48,height*.19,"#749095",201);
  mountains(c,width,height,25,height*.54,height*.14,"#536f77",99);
  mountains(c,width,height,36,height*.61,height*.10,"#3d5b65",505);
}

function menuPlate(c, width, height) {
  const vista = pictures.get(0);
  if (vista) {
    const factor = Math.max(width/vista.naturalWidth, height/vista.naturalHeight);
    const dw = vista.naturalWidth * factor, dh = vista.naturalHeight * factor;
    // The keep is on the right of the painting. Keep its crown in portrait crops.
    const horizontalAnchor = width / height < .95 ? .69 : .5;
    c.drawImage(vista,(width-dw)*horizontalAnchor,(height-dh)*.43,dw,dh);
    return;
  }
  sky(c,width,height);
  const s = Math.min(width/660,height/490);
  local(c,width*(width/height<.95?.63:.73),height*.64,s,() => {
    polygon(c, [-286,45,-182,-4,104,-12,226,25,286,75,112,240,-210,260], "#314955",ink,3);
    polygon(c, [-213,-2,-174,-20,151,-20,205,-2,221,22,-233,23], "#88948c",ink,2);
    tower(c,-111,-17,.79,true);
    tower(c,69,-19,.89,true);
    tower(c,-21,-53,1.38,true);
    tower(c,120,-5,.77,false);
    tower(c,-158,1,.61,false);
    rect(c,-126,-73,211,68,"#71817c");
    for(let i=0;i<12;i++) rect(c,-128+i*18,-82,10,11,"#9aa098");
    tower(c,-61,7,.77,false);
    tower(c,41,7,.74,false);
    lancet(c,-7,8,46,74,"#1b3442",palest,4);
    pennant(c,-99,-61,12,34,true);
    pennant(c,72,-60,12,36,true);
    crystal(c,-24,-294,.55);
    polygon(c,[-25,4,19,5,-128,110,-201,110],"#c4b298",ink,2);
    polygon(c,[-201,110,-128,110,-130,119,-216,124],"#687579",ink,1);
  });
}

function wallStone(c, left, right, foot, high, dark = false) {
  const top = foot-high;
  rect(c,left,top,right-left,high,dark?"#344b55":"#668083");
  const rand = rng(401);
  c.save();
  c.beginPath();
  c.rect(left,top,right-left,high);
  c.clip();
  for (let row=0;row<high/14;row++) {
    const y = top + row*14;
    for (let x=left - (row%2 ? 18:0);x<right;x+=38) {
      if(rand()>.58) rect(c,x+1,y+1,36,12,dark?"#3a5058":"#6c8484");
      line(c,[x,y+1,x+35,y+1],dark?"#40545c":"#798d8b",1);
      line(c,[x,y+4,x,y+13,x+38,y+13], dark?"#2b414b":"#547176",1);
    }
  }
  c.restore();
  rect(c,left,top-3,right-left,5,dark?"#70807b":"#a5aa95");
  rect(c,left,foot-7,right-left,7,dark?"#283d49":"#435e68");
}

function gate(c,x,foot,size) {
  local(c,x,foot,size,() => {
    polygon(c,[-58,1,-58,-81,-44,-89,-44,-108,44,-108,44,-89,58,-81,58,1],
      "#718482",ink,2);
    polygon(c,[30,-105,44,-108,44,-89,58,-81,58,1,32,1],"#4e6970");
    polygon(c,[-48,-87,-48,-95,-33,-96,-33,-105,33,-105,33,-95,49,-94,49,-86],"#98a499",ink,1.5);
    for(let k=-3;k<=3;k++) rect(c,k*12-3,-114,7,11,k<2?"#9da797":"#768887");
    lancet(c,0,0,74,89,"#87958d",ink,2.5);
    lancet(c,0,0,59,79,"#273b47","#c2b99a",2);
    lancet(c,0,0,47,70,"#172e37","#425a5a",1.5);
    c.save();
    c.clip();
    for(let x=-23;x<24;x+=8) {
      polygon(c,[x-1,-70,x+1,-70,x+1,-36,x,-25,x-1,-36],"#a08e70");
    }
    line(c,[-30,-44,30,-44],"#94876f",2);
    c.restore();
    for(const side of [-1,1]) {
      for(let j=0;j<4;j++) line(c,[side*(27-j*5),-32-j*12,side*(35-j*5),-36-j*12], "#526b6d",1.5);
      pennant(c,side*49,-73,11,36,true);
    }
  });
}

const courtStone = ["#788c88","#82928c","#7c8c87","#82908a","#768a87","#7d908a"];
const hallStone = ["#6b7479","#68737a","#727b7c","#6b787a","#717a7c","#66737a"];
const vaultStone = ["#4f7275","#537579","#4f7075","#4f7477","#58777a","#537579"];

function pave(c, halfWidth, halfHeight, stage) {
  const colors = [courtStone,hallStone,vaultStone][stage-1];
  const rand = rng(920 + stage);
  rect(c,-halfWidth,-halfHeight,halfWidth*2,halfHeight*2,colors[0]);
  c.save();
  c.beginPath();
  c.rect(-halfWidth,-halfHeight,2*halfWidth,2*halfHeight);
  c.clip();
  // Broad dressed-stone slabs keep the ground quiet beneath combat.
  const rowHeight = 22;
  for(let row=0;row<2*halfHeight/rowHeight;row++) {
    const y = -halfHeight + row * rowHeight;
    let x = -halfWidth - 45*(row%2);
    while(x<halfWidth) {
      const w = 42+Math.floor(rand()*46);
      const chip = rand()>.63 ? 3+rand()*4 : 1;
      polygon(c,[x+2,y+1,x+w-3,y+1,x+w-1,y+4,x+w-1,y+rowHeight-3,
        x+w-chip,y+rowHeight-1,x+3,y+rowHeight-1,x+1,y+rowHeight-4],colors[Math.floor(rand()*colors.length)]);
      line(c,[x+4,y+1,x+w*.68,y+1], "#d7d2ad24",.85);
      line(c,[x+w-1,y+4,x+w-1,y+rowHeight-3,x+w-chip,y+rowHeight-1,x+3,y+rowHeight-1], "#223a431f",1);
      if(rand()>.88) line(c,[x+w-7,y+rowHeight-1,x+w-13,y+rowHeight-5,x+w-19,y+rowHeight-5,x+w-22,y+rowHeight-8],"#293f482e",.9);
      x+=w;
    }
  }
  c.restore();
}

// Abstract heraldic leaf cut in stone. Broad, low contrast and purely decorative.
function stoneLeaf(c,x,y,size,color) {
  local(c,x,y,size,() => {
    polygon(c,[0,-48,17,-20,14,6,0,32,-14,6,-17,-20],null,color,2.2);
    line(c,[0,-43,0,32],color,1.8);
    line(c,[-16,-19,0,-8,16,-19],color,1.8);
    for(const d of [-1,1]) {
      line(c,[d*5,33,d*28,17,d*46,-3],color,2.4);
      polygon(c,[d*24,19,d*24,4,d*32,-5,d*30,10],color);
      polygon(c,[d*34,9,d*41,-7,d*52,-14,d*45,1],color);
    }
  });
}

function border(c,w,h,stage) {
  const shade = ["#435f66","#475760","#35545e"][stage-1];
  const trim = ["#abb096","#9c987f","#9ba997"][stage-1];
  const dark = ["#314b54","#303c4b","#253f4b"][stage-1];
  rect(c,-w-13,-h-7,2*w+26,2*h+21,shade);
  for (const x of [-w-12,w+2]) {
    for(let y=-h-6;y<h+7;y+=18) {
      rect(c,x,y,11,16,trim);
      rect(c,x+2,y+2,8,13,shade);
    }
  }
  for(let x=-w-13;x<w+13;x+=39) {
    rect(c,x,h+2,37,6,trim);
    rect(c,x+1,h+8,36,6,dark);
  }
  rect(c,-w-11,h+14,2*w+22,5,dark);
}

function approach(c,w,h) {
  wallStone(c,-w-52,w+52,-h-6,60);
  for(let x=-w-49;x<w+51;x+=28) {
    polygon(c,[x,-h-63,x,-h-78,x+11,-h-78,x+11,-h-65,x+26,-h-65,x+26,-h-61],
      "#85968e",ink,1.4);
    rect(c,x+1,-h-78,10,2,"#c1c4a5");
  }
  for(const side of [-1,1]) {
    tower(c, side*(w-24),-h-2,.93,true);
    tower(c, side*101,-h-4,.78,false);
    pennant(c,side*(w*.56),-h-51,16,38,true);
  }
  gate(c,0,-h-5,1.15);
}

function bridge(c,w,h) {
  // Bridge timbers run from the threshold down into the courtyard.
  const y=-h, end=y+40;
  polygon(c,[-36,y,36,y,50,end,-50,end],"#867c65","#4a5757",1.8);
  for (let i=0;i<8;i++) {
    const t=(i+1)/8, half=36+t*14;
    line(c,[-half,y+t*40,half,y+t*40],"#5d625a",1.6);
    line(c,[-half+4,y+t*40-1,half*.5,y+t*40-1],"#b8a689",1);
  }
  for(const d of [-1,1]) {
    line(c,[d*36,y,d*49,end],"#c0af87",2);
    for(let i=1;i<5;i++) ellipse(c,d*(35+i*2.1),y+i*8,1.3,.8,"#3d494b");
  }
  // Grass lives in the gaps at the margins, away from characters.
  const rand=rng(9930);
  for(let i=0;i<48;i++) {
    const side=i%2?1:-1;
    const xx=side*(w-3-rand()*13), yy=-h+rand()*h*2;
    line(c,[xx-2,yy,xx-3,yy-4,xx,yy-1,xx+2,yy-5], "#617c69",1.1);
  }
  stoneLeaf(c,0,22,.7,"#536d6c70");
}

function hallBack(c,w,h) {
  const y=-h;
  wallStone(c,-w-85,w+85,y-5,132,true);
  const random=rng(994);
  for(let x=-w-74;x<w+74;x+=74) {
    const tall=82+random()*8;
    lancet(c,x,y-22,46,tall,"#1d323e","#74837e",4);
    lancet(c,x,y-22,34,tall-10,"#4f797c","#263e48",2);
    line(c,[x,y-21,x,y-tall-11],"#a1a890",2);
    line(c,[x-15,y-42,x+15,y-42],"#a1a890",2);
  }
  for (const x of [-365,-225,-76,76,225,365]) {
    polygon(c,[x-13,y+1,x-9,y-118,x-17,y-126,x+17,y-126,x+10,y-117,x+14,y+1], "#71817e",ink,2);
    rect(c,x-14,y-8,28,6,"#9b9f8c");
    rect(c,x-6,y-112,3,99,"#99a393");
    pennant(c,x+24,y-101,26,66,Math.abs(x)<180);
  }
  // Capitals, cornice and a row of deep roof corbels.
  rect(c,-w-84,y-145,2*w+168,8,"#192e3a");
  rect(c,-w-84,y-139,2*w+168,5,"#a19677");
  for(let x=-w-45;x<w+45;x+=72) polygon(c,[x-8,y-134,x+9,y-134,x+6,y-126,x,y-119,x-5,y-126],"#75837b",ink,1.3);
}

function carpet(c,w,h) {
  const b=57;
  rect(c,-b,-h,2*b,2*h,"#2f5159");
  rect(c,-b+4,-h,2*b-8,2*h,"#3f686a");
  for(const d of [-1,1]) {
    rect(c,d*b-2,-h,2,2*h,"#999c7c");
    rect(c,d*(b-9),-h,2,2*h,"#b2a17b");
    for(let y=-h+8;y<h-13;y+=23) {
      polygon(c,[d*(b-15),y,d*(b-12),y+4,d*(b-15),y+8,d*(b-18),y+4],"#abb091");
    }
  }
  stoneLeaf(c,0,12,.73,"#9aa2879c");
  // Narrow brass seams are part of the masonry rather than attack markers.
  for(const d of [-1,1]) {
    rect(c,d*(w-45),-h,2,2*h,"#9c987859");
    rect(c,d*(w-49),-h,1,2*h,"#b9ae8880");
  }
}

function vaultWindow(c,x,foot,scale) {
  local(c,x,foot,scale,() => {
    lancet(c,0,0,68,108,"#627976",ink,2);
    lancet(c,0,-2,54,95,"#35656a","#bfb394",2);
    c.save();
    c.clip();
    polygon(c,[-28,-64,-2,-101,2,-73,-27,-40],"#65978c");
    polygon(c,[0,-92,27,-66,24,-42,4,-65],"#79b99a");
    polygon(c,[-26,-43,-9,-62,4,-42,-13,-19],"#83bca2");
    polygon(c,[5,-45,26,-29,23,-6,0,-25],"#518d83");
    line(c,[-32,-55,25,-8,35,-14],"#324f57",2.5);
    line(c,[-35,-23,28,-79],"#324f57",2.5);
    line(c,[0,-94,0,-2],"#a7a88c",2.5);
    line(c,[-30,-31,29,-31],"#979e84",2.2);
    c.restore();
  });
}

function apse(c,w,h) {
  const y=-h;
  wallStone(c,-w-82,w+82,y-6,150,true);
  for(const d of [-1,1]) {
    for(let i=0;i<3;i++) {
      const xx=d*(115+i*92), s=1.04-i*.08;
      vaultWindow(c,xx,y-22,s);
      const px=xx+d*40;
      polygon(c,[px-12,y-2,px-8,y-106,px-17,y-125,px-16,y-144,px+15,y-144,px+16,y-126,
        px+6,y-106,px+13,y-2],"#566d70",ink,2);
      line(c,[px-7,y-8,px-3,y-105,px-10,y-130],"#98a397",2);
      rect(c,px-17,y-10,34,7,"#80918a");
    }
  }
  // The great emerald stands behind the fight on a stepped dais.
  polygon(c,[-93,y-2,-71,y-14,72,y-14,94,y-2],"#a5a58e",ink,1.4);
  polygon(c,[-74,y-14,-57,y-24,57,y-24,73,y-14],"#82948b",ink,1.4);
  polygon(c,[-52,y-25,-34,y-38,34,y-38,54,y-25],"#6b8580",ink,1.4);
  local(c,0,y-62,1,() => {
    c.beginPath();
    c.arc(0,-14,44,Math.PI*.13,Math.PI*1.88);
    c.strokeStyle="#cfb779";c.lineWidth=3;c.stroke();
    for (const d of [-1,1]) {
      polygon(c,[d*18,29,d*34,13,d*48,-47,d*47,-11,d*39,19,d*28,32], "#889b8f",ink,1.7);
      line(c,[d*31,17,d*45,-30],"#d8c295",1.4);
    }
    crystal(c,0,-16,1.16);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,xx=Math.cos(a)*49,yy=-14+Math.sin(a)*49;
      polygon(c,[xx,yy-2,xx+1.5,yy,xx,yy+2,xx-1.5,yy],"#d8d3a8");
    }
  });
}

function vaultFloor(c,w,h) {
  // Inlaid border meets the stair under the emerald; stay clear of the boss seals.
  for (const inset of [12,16]) {
    const xx=w-inset, yy=h-inset*.65, cut=30;
    polygon(c,[-xx+cut,-yy,xx-cut,-yy,xx,-yy+14,xx,yy-14,xx-cut,yy,-xx+cut,yy,
      -xx,yy-14,-xx,-yy+14],null,inset===12?"#abb29c99":"#394f5e99",1.6);
  }
  for(const d of [-1,1]) {
    for(const side of [-1,1]) {
      const x=side*(w-48), y=d*(h-28);
      line(c,[x-side*22,y,x,y,x,y-d*13],"#b3b49a80",1.4);
      polygon(c,[x-side*21,y-d*4,x-side*10,y-d*9,x-side*7,y-d*15,x-side*16,y-d*11], "#839d9270");
    }
  }
  stoneLeaf(c,0,32,.63,"#364e5866");
}

// Pixel guides in each hand-painted plate. Keep the back architecture and
// foreground parapet outside the simulation rectangle, including after resize.
const floorGuides = {
  1: { left: 109, right: 915, back: 233, front: 466, ink: "#b9ae89" },
  2: { left: 109, right: 915, back: 200, front: 431, ink: "#c4ae81" },
  3: { left: 131, right: 893, back: 223, front: 443, ink: "#b7c798" },
};

function paintedRoom(c, painting, stage, width, height, project, scale) {
  const frame = floorGuides[stage];
  const backLeft = project(-14.8,-10.5);
  const frontRight = project(14.8,10.5);
  const sx = (frontRight.x - backLeft.x) / (frame.right - frame.left);
  const left = backLeft.x - frame.left * sx;
  const imageWidth = painting.naturalWidth * sx;
  const imageHeight = painting.naturalHeight;
  rect(c,0,0,width,height,gradient(c,0,height,["#21383e","#152730","#101d28"]));
  // The margins follow the available screen space; the floor follows world units.
  function strip(sourceY, sourceHeight, targetY, targetHeight) {
    if (targetHeight <= 0) return;
    c.drawImage(painting, 0,sourceY,painting.naturalWidth,sourceHeight,
      left,targetY,imageWidth,targetHeight+.45);
  }
  strip(0,frame.back,0,backLeft.y);
  strip(frame.back,frame.front-frame.back,backLeft.y,frontRight.y-backLeft.y);
  strip(frame.front,imageHeight-frame.front,frontRight.y,height-frontRight.y);

  // A fine line of hammered brass clearly defines the walkable footprint
  // inside the perspective painting. Leave a break at the main doorway.
  c.save();
  c.globalAlpha = .48;
  c.strokeStyle = frame.ink;
  c.lineWidth = Math.max(.7,scale*.032);
  const arena = [
    [-1.3,-10.25], [-13.95,-10.25], [-14.55,-9.7],
    [-14.55,9.7], [-13.95,10.25], [13.95,10.25],
    [14.55,9.7], [14.55,-9.7], [13.95,-10.25], [1.3,-10.25],
  ];
  c.beginPath();
  arena.forEach(([x,z],i) => {
    const point = project(x,z);
    if (i === 0) c.moveTo(point.x,point.y);
    else c.lineTo(point.x,point.y);
  });
  c.stroke();
  c.restore();
  // Outside the widest compositions, continue into the castle's shadows.
  if (left > 0) {
    const blend = Math.min(scale*2, imageWidth*.05);
    const l = c.createLinearGradient(left,0,left+blend,0);
    l.addColorStop(0,"#172b32"); l.addColorStop(1,"#172b3200");
    rect(c,left,0,blend,height,l);
    const right = left+imageWidth;
    const r = c.createLinearGradient(right-blend,0,right,0);
    r.addColorStop(0,"#172b3200"); r.addColorStop(1,"#172b32");
    rect(c,right-blend,0,blend,height,r);
  }
}

export function drawCastle(c, {width,height,stage = 1,menu = false,project,scale,depth = .65}) {
  c.save();
  c.lineJoin="round";
  c.lineCap="round";
  if(menu) {
    menuPlate(c,width,height);
    c.restore();
    return;
  }
  stage = Math.max(1,Math.min(3,stage || 1));
  const painting = pictures.get(stage);
  if (painting) {
    paintedRoom(c,painting,stage,width,height,project,scale);
    c.restore();
    return;
  }
  if(stage===1) sky(c,width,height);
  else rect(c,0,0,width,height,gradient(c,0,height,stage===2?["#1c303b","#465561","#203540"]:["#102831","#304e57","#162d37"]));
  const origin=project(0,0);
  c.translate(origin.x,origin.y);
  c.scale(scale/32,scale/32);
  const w=14.8*32, h=10.5*32*depth;
  if(stage===1) {
    // The far curtain, then a curtain of pines and the moat below the court.
    const farWidth=Math.max(width*32/scale,w*4);
    rect(c,-farWidth,-h-14,farWidth*2,h*5,"#395763");
    for(let j=0;j<63;j++) {
      const t=j/62;
      const px=-w*1.8+t*w*3.6;
      const hh=8+(Math.sin(j*7.3)+1)*11;
      polygon(c,[px-8,-h-10,px,-h-hh,px+8,-h-10],"#395b60");
    }
    const rand=rng(81);
    for(let i=0;i<160;i++){
      const px=(rand()-.5)*w*3.6, py=-h+rand()*h*2.6;
      line(c,[px,py,px+rand()*22+2,py],"#7ba49a4f",1.1);
    }
  }
  rect(c,-w-16,-h-12,w*2+32,h*2+36,"#1d343e");
  border(c,w,h,stage);
  pave(c,w,h,stage);
  if(stage===1) {
    approach(c,w,h);
    bridge(c,w,h);
  } else if(stage===2) {
    hallBack(c,w,h);
    carpet(c,w,h);
  } else {
    apse(c,w,h);
    vaultFloor(c,w,h);
  }
  c.restore();
}
