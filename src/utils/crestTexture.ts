import * as THREE from 'three';

/**
 * Generates an original sharp angular hexagonal crest containing the letter "S"
 * built from PCB circuit traces and solder pads for searchlight sky projection.
 */
export function createCircuitCrestTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;

  // Soft searchlight circular beam glow backdrop
  const beamGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 248);
  beamGrad.addColorStop(0, 'rgba(255, 196, 0, 0.36)');
  beamGrad.addColorStop(0.55, 'rgba(255, 196, 0, 0.14)');
  beamGrad.addColorStop(0.85, 'rgba(90, 122, 153, 0.05)');
  beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(0, 0, size, size);

  // Outer angular hexagonal crest
  const drawHex = (radius: number, lineWidth: number, color: string) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = color;
    ctx.stroke();
  };

  ctx.save();
  ctx.shadowColor = '#ffc400';
  ctx.shadowBlur = 18;
  drawHex(178, 9, '#ffc400');
  drawHex(152, 3, 'rgba(255, 196, 0, 0.72)');

  // Corner tactical alignment ticks on hexagon
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const x1 = cx + Math.cos(angle) * 184;
    const y1 = cy + Math.sin(angle) * 184;
    const x2 = cx + Math.cos(angle) * 204;
    const y2 = cy + Math.sin(angle) * 204;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ffc400';
    ctx.stroke();
  }

  // Original angular "S" constructed from circuit traces
  ctx.lineCap = 'square';
  ctx.lineJoin = 'miter';

  // Primary heavy S trace
  ctx.beginPath();
  ctx.moveTo(cx + 68, cy - 72);
  ctx.lineTo(cx - 38, cy - 72);
  ctx.lineTo(cx - 72, cy - 38);
  ctx.lineTo(cx - 72, cy - 12);
  ctx.lineTo(cx - 48, cy + 4);
  ctx.lineTo(cx + 48, cy + 4);
  ctx.lineTo(cx + 72, cy + 20);
  ctx.lineTo(cx + 72, cy + 48);
  ctx.lineTo(cx + 38, cy + 78);
  ctx.lineTo(cx - 68, cy + 78);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#ffc400';
  ctx.stroke();

  // Secondary parallel inner PCB trace lines
  ctx.beginPath();
  ctx.moveTo(cx + 58, cy - 52);
  ctx.lineTo(cx - 30, cy - 52);
  ctx.lineTo(cx - 50, cy - 32);
  ctx.lineTo(cx - 50, cy - 16);
  ctx.moveTo(cx + 50, cy + 24);
  ctx.lineTo(cx + 50, cy + 40);
  ctx.lineTo(cx + 30, cy + 58);
  ctx.lineTo(cx - 58, cy + 58);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ffe58a';
  ctx.stroke();

  // Solder pads & node junctions
  const nodes: [number, number][] = [
    [cx + 68, cy - 72],
    [cx - 68, cy + 78],
    [cx + 58, cy - 52],
    [cx - 58, cy + 58],
    [cx - 72, cy - 38],
    [cx + 72, cy + 48],
  ];
  for (const [nx, ny] of nodes) {
    ctx.beginPath();
    ctx.arc(nx, ny, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#07080a';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ffc400';
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an emissive night skyscraper facade grid texture.
 */
export function createCityWindowTextures(): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const w = 256;
  const h = 512;

  const albedo = document.createElement('canvas');
  albedo.width = w;
  albedo.height = h;
  const actx = albedo.getContext('2d')!;
  actx.fillStyle = '#11151b';
  actx.fillRect(0, 0, w, h);

  const emissive = document.createElement('canvas');
  emissive.width = w;
  emissive.height = h;
  const ectx = emissive.getContext('2d')!;
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  const cols = 10;
  const rows = 28;
  const cellW = w / cols;
  const cellH = h / rows;

  // Deterministic pseudo-random helper so skyscraper lights look sharp and intentional
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let r = 1; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      const x = c * cellW + 4;
      const y = r * cellH + 4;
      const ww = cellW - 8;
      const wh = cellH - 8;

      actx.fillStyle = '#1b222b';
      actx.fillRect(x, y, ww, wh);

      const roll = rand();
      if (roll > 0.87) {
        ectx.fillStyle = '#ffc400';
        ectx.fillRect(x, y, ww, wh);
      } else if (roll > 0.72) {
        ectx.fillStyle = '#5a7a99';
        ectx.fillRect(x, y, ww, wh);
      } else if (roll > 0.69) {
        ectx.fillStyle = '#b3121f';
        ectx.fillRect(x, y, ww, wh);
      }
    }
  }

  const map = new THREE.CanvasTexture(albedo);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(emissive);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}
