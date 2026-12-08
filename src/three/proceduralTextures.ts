import * as THREE from 'three';

export interface ProceduralTextureSet {
  blueHubAlbedo: THREE.CanvasTexture;
  checkerIslandAlbedo: THREE.CanvasTexture;
  blueTrackAlbedo: THREE.CanvasTexture;
  beltAlbedo: THREE.CanvasTexture;
  checkeredAlbedo: THREE.CanvasTexture;
  grassAlbedo: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  const aniso = Math.max(1, Math.min(8, maxAnisotropy));

  // 1. Royal Slate-Blue Grid Plaza Floor (matches hub surface)
  const hubCanvas = document.createElement('canvas');
  hubCanvas.width = 256;
  hubCanvas.height = 256;
  const hCtx = hubCanvas.getContext('2d')!;
  hCtx.fillStyle = '#435f9e';
  hCtx.fillRect(0, 0, 256, 256);

  // Subtle alternating tile depth
  for (let gx = 0; gx < 256; gx += 64) {
    for (let gy = 0; gy < 256; gy += 64) {
      if (((gx + gy) / 64) % 2 === 0) {
        hCtx.fillStyle = 'rgba(255, 255, 255, 0.045)';
        hCtx.fillRect(gx, gy, 64, 64);
      }
    }
  }
  hCtx.strokeStyle = '#334b82';
  hCtx.lineWidth = 3;
  for (let i = 0; i <= 256; i += 64) {
    hCtx.beginPath();
    hCtx.moveTo(i, 0);
    hCtx.lineTo(i, 256);
    hCtx.stroke();
    hCtx.beginPath();
    hCtx.moveTo(0, i);
    hCtx.lineTo(256, i);
    hCtx.stroke();
  }
  const blueHubAlbedo = new THREE.CanvasTexture(hubCanvas);
  blueHubAlbedo.colorSpace = THREE.SRGBColorSpace;
  blueHubAlbedo.wrapS = blueHubAlbedo.wrapT = THREE.RepeatWrapping;
  blueHubAlbedo.repeat.set(8, 7);
  blueHubAlbedo.anisotropy = aniso;

  // 2. Light-Blue & Ice-White Checker Tile Texture for Treadmill Islands
  const chkCanvas = document.createElement('canvas');
  chkCanvas.width = 256;
  chkCanvas.height = 256;
  const kCtx = chkCanvas.getContext('2d')!;
  const cell = 64;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      kCtx.fillStyle = (r + c) % 2 === 0 ? '#dbeafe' : '#93c5fd';
      kCtx.fillRect(c * cell, r * cell, cell, cell);
    }
  }
  kCtx.strokeStyle = 'rgba(30, 58, 138, 0.12)';
  kCtx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    kCtx.beginPath();
    kCtx.moveTo(i, 0);
    kCtx.lineTo(i, 256);
    kCtx.stroke();
    kCtx.beginPath();
    kCtx.moveTo(0, i);
    kCtx.lineTo(256, i);
    kCtx.stroke();
  }
  const checkerIslandAlbedo = new THREE.CanvasTexture(chkCanvas);
  checkerIslandAlbedo.colorSpace = THREE.SRGBColorSpace;
  checkerIslandAlbedo.wrapS = checkerIslandAlbedo.wrapT = THREE.RepeatWrapping;
  checkerIslandAlbedo.repeat.set(3, 3);
  checkerIslandAlbedo.anisotropy = aniso;

  // 3. Cobalt-Blue 4-Lane Sprint Highway with Crisp White Edge & Dashed Center Lines
  const roadCanvas = document.createElement('canvas');
  roadCanvas.width = 512;
  roadCanvas.height = 512;
  const rCtx = roadCanvas.getContext('2d')!;
  rCtx.fillStyle = '#3358a6';
  rCtx.fillRect(0, 0, 512, 512);

  // Subtle asphalt shimmer lanes
  rCtx.fillStyle = '#2d4e96';
  rCtx.fillRect(36, 0, 210, 512);
  rCtx.fillRect(266, 0, 210, 512);

  // Solid crisp white outer highway borders
  rCtx.fillStyle = '#f8fafc';
  rCtx.fillRect(14, 0, 14, 512);
  rCtx.fillRect(484, 0, 14, 512);

  // Dashed center lane line & quarter-lane dividers
  for (let y = 18; y < 512; y += 96) {
    rCtx.fillStyle = '#f8fafc';
    rCtx.fillRect(250, y, 12, 54);
    rCtx.fillStyle = 'rgba(248, 250, 252, 0.42)';
    rCtx.fillRect(134, y + 10, 6, 36);
    rCtx.fillRect(372, y + 10, 6, 36);
  }
  const blueTrackAlbedo = new THREE.CanvasTexture(roadCanvas);
  blueTrackAlbedo.colorSpace = THREE.SRGBColorSpace;
  blueTrackAlbedo.wrapS = blueTrackAlbedo.wrapT = THREE.RepeatWrapping;
  blueTrackAlbedo.repeat.set(1, 360);
  blueTrackAlbedo.anisotropy = aniso;

  // 4. Treadmill Chevron Belt Texture
  const beltCanvas = document.createElement('canvas');
  beltCanvas.width = 256;
  beltCanvas.height = 256;
  const blCtx = beltCanvas.getContext('2d')!;
  blCtx.fillStyle = '#0f172a';
  blCtx.fillRect(0, 0, 256, 256);
  blCtx.fillStyle = '#1e293b';
  for (let y = 0; y < 256; y += 32) {
    blCtx.fillRect(0, y, 256, 12);
  }
  blCtx.strokeStyle = '#f8fafc';
  blCtx.lineWidth = 10;
  blCtx.lineCap = 'round';
  for (let y = 44; y < 256; y += 64) {
    blCtx.beginPath();
    blCtx.moveTo(48, y + 20);
    blCtx.lineTo(128, y - 10);
    blCtx.lineTo(208, y + 20);
    blCtx.stroke();
  }
  const beltAlbedo = new THREE.CanvasTexture(beltCanvas);
  beltAlbedo.colorSpace = THREE.SRGBColorSpace;
  beltAlbedo.wrapS = beltAlbedo.wrapT = THREE.RepeatWrapping;
  beltAlbedo.repeat.set(1, 2);
  beltAlbedo.anisotropy = aniso;

  // 5. Checkered Start/Finish Arch Banner
  const checkCanvas = document.createElement('canvas');
  checkCanvas.width = 512;
  checkCanvas.height = 128;
  const cCtx = checkCanvas.getContext('2d')!;
  const sq = 32;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 16; c++) {
      cCtx.fillStyle = (r + c) % 2 === 0 ? '#0f172a' : '#f8fafc';
      cCtx.fillRect(c * sq, r * sq, sq, sq);
    }
  }
  const checkeredAlbedo = new THREE.CanvasTexture(checkCanvas);
  checkeredAlbedo.colorSpace = THREE.SRGBColorSpace;
  checkeredAlbedo.wrapS = checkeredAlbedo.wrapT = THREE.RepeatWrapping;
  checkeredAlbedo.anisotropy = aniso;

  // 6. Rich Darker Forest-Emerald Grass Surface Texture with subtle mowed turf bands & blade tufts
  const grassCanvas = document.createElement('canvas');
  grassCanvas.width = 256;
  grassCanvas.height = 256;
  const gCtx = grassCanvas.getContext('2d')!;
  gCtx.fillStyle = '#14532d';
  gCtx.fillRect(0, 0, 256, 256);

  // Subtle darker mowed lawn bands for richer turf contrast
  gCtx.fillStyle = '#0f4424';
  gCtx.fillRect(0, 0, 256, 128);

  for (let i = 0; i < 640; i++) {
    const gx = (i * 67) % 256;
    const gy = (i * 113) % 256;
    gCtx.fillStyle = i % 3 === 0 ? '#0d361d' : i % 3 === 1 ? '#166534' : '#114b27';
    gCtx.fillRect(gx, gy, 8, 5);
  }
  const grassAlbedo = new THREE.CanvasTexture(grassCanvas);
  grassAlbedo.colorSpace = THREE.SRGBColorSpace;
  grassAlbedo.wrapS = grassAlbedo.wrapT = THREE.RepeatWrapping;
  grassAlbedo.repeat.set(34, 420);
  grassAlbedo.anisotropy = aniso;

  // 7. Soft Radial Contact Shadow Disc
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext('2d')!;
  const grad = sCtx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(9, 14, 26, 0.55)');
  grad.addColorStop(0.65, 'rgba(9, 14, 26, 0.22)');
  grad.addColorStop(1, 'rgba(9, 14, 26, 0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);

  return {
    blueHubAlbedo,
    checkerIslandAlbedo,
    blueTrackAlbedo,
    beltAlbedo,
    checkeredAlbedo,
    grassAlbedo,
    contactShadow,
    dispose: () => {
      blueHubAlbedo.dispose();
      checkerIslandAlbedo.dispose();
      blueTrackAlbedo.dispose();
      beltAlbedo.dispose();
      checkeredAlbedo.dispose();
      grassAlbedo.dispose();
      contactShadow.dispose();
    },
  };
}
