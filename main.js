import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ZONES } from './exhibits.js';

const HERO_CORNERS = [
  {
    id: 'phan-dinh-giot',
    tab: 'Liệt sĩ 1',
    title: 'Anh hùng liệt sĩ Phan Đình Giót',
    meta: 'Chiến dịch Điện Biên Phủ • Đợt 2 (13/03 – 30/03/1954)',
    summary:
      'Tiểu đội trưởng thuộc Đại đội 58, Trung đoàn 141, Đại đoàn 312. Khi hỏa lực lô cốt địch ở Him Lam cản bước tiến công, anh đã lao lên lấy thân mình lấp lỗ châu mai, mở đường cho đồng đội xung phong.',
    highlights: [
      'Biểu tượng của chủ nghĩa anh hùng cách mạng và tinh thần quyết tử cho Tổ quốc quyết sinh',
      'Góp phần phá vỡ tuyến phòng thủ cửa ngõ Him Lam trong đợt 1–2',
      'Truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân',
    ],
    pos: [-14.6, 0, 3.8],
    kind: 'bunker',
    flameColor: 0xf59e0b,
  },
  {
    id: 'to-vinh-dien',
    tab: 'Liệt sĩ 2',
    title: 'Anh hùng liệt sĩ Tô Vĩnh Diện',
    meta: 'Đèo Pha Đin • Chuẩn bị chiến dịch (Đầu năm 1954)',
    summary:
      'Khẩu đội trưởng pháo binh kéo pháo vào trận địa. Khi xe kéo gặp sự cố trên dốc Pha Đin hiểm trở, anh đã lấy thân mình chèn pháo để giữ khí tài không rơi xuống vực.',
    highlights: [
      'Gắn liền với tinh thần "Thà hy sinh chứ không để mất pháo"',
      'Bảo vệ lực lượng pháo binh chủ lực cho chiến dịch',
      'Truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân',
    ],
    pos: [14.6, 0, 3.8],
    kind: 'cannon',
    flameColor: 0xfbbf24,
  },
  {
    id: 'be-van-dan',
    tab: 'Liệt sĩ 3',
    title: 'Anh hùng liệt sĩ Bế Văn Đàn',
    meta: 'Mường Pồn – Điện Biên Phủ • 1953–1954',
    summary:
      'Chiến sĩ Trung đoàn 174, Đại đoàn 316. Trong trận đánh ác liệt, anh đã đặt trung liên lên hai vai mình làm giá súng để đồng đội tiêu diệt hỏa lực địch.',
    highlights: [
      'Thể hiện sự gắn kết keo sơn và hy sinh vì đồng đội',
      'Giữ vững nhịp tiến công của đơn vị',
      'Truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân',
    ],
    pos: [-14.6, 0, -3.9],
    kind: 'tripod',
    flameColor: 0xf97316,
  },
  {
    id: 'tran-can',
    tab: 'Liệt sĩ 4',
    title: 'Anh hùng liệt sĩ Trần Can',
    meta: 'Cụm cứ điểm Him Lam • 13/03/1954',
    summary:
      'Tiểu đoàn phó thuộc Trung đoàn 209, Đại đoàn 312, chỉ huy mũi thọc sâu đánh chiếm cứ điểm Him Lam mở màn chiến dịch, anh dũng hy sinh khi cắm cờ trên trận địa.',
    highlights: [
      'Gương chỉ huy xung kích tiêu biểu trong trận mở màn',
      'Tạo đà tâm lý thắng lợi cho toàn chiến dịch',
      'Truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân',
    ],
    pos: [14.6, 0, -3.9],
    kind: 'banner',
    flameColor: 0xef4444,
  },
];

const scene = new THREE.Scene();
scene.background = new THREE.Color('#3b1616');
scene.fog = new THREE.FogExp2('#3b1616', 0.011);

const OVERVIEW_CAM = new THREE.Vector3(0, 9.2, 20.5);
const OVERVIEW_TARGET = new THREE.Vector3(0, 1.5, 0);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.copy(OVERVIEW_CAM);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.42;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.copy(OVERVIEW_TARGET);
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.minDistance = 3.5;
controls.maxDistance = 34;

const hallWidth = 34;
const hallDepth = 11.5;
const wallHeight = 5.8;
const wallFrontZ = -hallDepth / 2 + 0.2;

// Hệ thống ánh sáng tổng thể
scene.add(new THREE.AmbientLight(0xfff1e6, 0.85));

const hemiLight = new THREE.HemisphereLight(0xfff4e0, 0x7f1d1d, 1.1);
hemiLight.position.set(0, wallHeight, 0);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff0d4, 1.15);
dirLight.position.set(6, 11, 12);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
scene.add(dirLight);

function makeFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#2d1c1c';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#4c2c2c';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 2.4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(hallWidth, hallDepth),
  new THREE.MeshStandardMaterial({
    map: makeFloorTexture(),
    roughness: 0.66,
    metalness: 0.1,
  })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// Thảm đỏ viền vàng
const runner = new THREE.Mesh(
  new THREE.PlaneGeometry(hallWidth - 2.6, 1.8),
  new THREE.MeshStandardMaterial({ color: '#8f1d1d', roughness: 0.88 })
);
runner.rotation.x = -Math.PI / 2;
runner.position.y = 0.015;
runner.receiveShadow = true;
scene.add(runner);

const goldTrimMat = new THREE.MeshStandardMaterial({
  color: '#d97706',
  metalness: 0.65,
  roughness: 0.35,
});

[-0.92, 0.92].forEach((zOff) => {
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(hallWidth - 2.6, 0.08), goldTrimMat);
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(0, 0.02, zOff);
  scene.add(strip);
});

// Trần & dải đèn trần
const ceiling = new THREE.Mesh(
  new THREE.PlaneGeometry(hallWidth, hallDepth),
  new THREE.MeshStandardMaterial({ color: '#4a1818', roughness: 0.85, side: THREE.DoubleSide })
);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.y = wallHeight;
scene.add(ceiling);

[-9, -3, 3, 9].forEach((lx) => {
  const lightBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.08, 0.35),
    new THREE.MeshStandardMaterial({
      color: '#fef3c7',
      emissive: '#fde68a',
      emissiveIntensity: 1.6,
    })
  );
  lightBar.position.set(lx, wallHeight - 0.06, 0.5);
  scene.add(lightBar);
});

// Tường đỏ thẫm & vách ngăn 4 gian
const wallMat = new THREE.MeshStandardMaterial({ color: '#6b1818', roughness: 0.82 });
const darkRedMat = new THREE.MeshStandardMaterial({ color: '#450d0d', roughness: 0.8 });

const backWall = new THREE.Mesh(new THREE.BoxGeometry(hallWidth, wallHeight, 0.4), wallMat);
backWall.position.set(0, wallHeight / 2, -hallDepth / 2);
backWall.receiveShadow = true;
scene.add(backWall);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, wallHeight, hallDepth), wallMat);
leftWall.position.set(-hallWidth / 2, wallHeight / 2, 0);
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, wallHeight, hallDepth), wallMat);
rightWall.position.set(hallWidth / 2, wallHeight / 2, 0);
scene.add(rightWall);

const wallStripe = new THREE.Mesh(new THREE.BoxGeometry(hallWidth, 0.14, 0.45), goldTrimMat);
wallStripe.position.set(0, 0.35, -hallDepth / 2);
scene.add(wallStripe);

const topStripe = new THREE.Mesh(new THREE.BoxGeometry(hallWidth, 0.14, 0.45), goldTrimMat);
topStripe.position.set(0, wallHeight - 0.55, -hallDepth / 2);
scene.add(topStripe);

const beam = new THREE.Mesh(new THREE.BoxGeometry(hallWidth, 0.5, 0.85), darkRedMat);
beam.position.set(0, wallHeight - 0.25, -hallDepth / 2 + 0.55);
scene.add(beam);

[-6, 0, 6].forEach((x) => {
  const divider = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.6, 4.2), darkRedMat);
  divider.position.set(x, 1.8, -hallDepth / 2 + 2.1);
  divider.castShadow = true;
  divider.receiveShadow = true;
  scene.add(divider);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 4.25), goldTrimMat);
  cap.position.set(x, 3.65, -hallDepth / 2 + 2.1);
  scene.add(cap);
});

// --- CỬA KÍNH RA VÀO HAI BÊN BẢO TÀNG ---
const entranceGroup = new THREE.Group();
const sideDoors = [];
scene.add(entranceGroup);

const doorGlassMat = new THREE.MeshPhysicalMaterial({
  color: 0xfff7ed,
  emissive: 0x7c2d12,
  emissiveIntensity: 0.14,
  transparent: true,
  opacity: 0.24,
  roughness: 0.08,
  metalness: 0.05,
  depthWrite: false,
});

const doorFrameMat = new THREE.MeshStandardMaterial({
  color: '#2b0d0d',
  roughness: 0.5,
  metalness: 0.35,
});

function createSideGlassDoor(side) {
  const doorW = 3.2;
  const doorH = 3.35;
  const halfW = hallWidth / 2;
  const dir = side < 0 ? 1 : -1;
  const wallX = side * halfW;

  const g = new THREE.Group();
  g.position.set(wallX + dir * 0.24, 0, 0);
  g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;

  const step = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.6, 0.08, 1.1), doorFrameMat);
  step.position.set(0, 0.04, 0.35);
  step.receiveShadow = true;
  g.add(step);

  const matStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.4),
    new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.9 })
  );
  matStrip.rotation.x = -Math.PI / 2;
  matStrip.position.set(0, 0.085, 0.45);
  g.add(matStrip);

  const outerTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.36, 0.16, 0.26), goldTrimMat);
  outerTop.position.set(0, doorH + 0.08, 0);
  g.add(outerTop);

  const transomGlass = new THREE.Mesh(new THREE.PlaneGeometry(doorW, 0.75), doorGlassMat);
  transomGlass.position.set(0, doorH + 0.55, 0);
  g.add(transomGlass);

  const transomTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.36, 0.12, 0.24), goldTrimMat);
  transomTop.position.set(0, doorH + 0.96, 0);
  g.add(transomTop);

  [-doorW / 2 - 0.08, doorW / 2 + 0.08].forEach((px) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.16, doorH + 0.95, 0.26), goldTrimMat);
    jamb.position.set(px, (doorH + 0.95) / 2, 0);
    g.add(jamb);
  });

  const leaves = [];
  [-1, 1].forEach((leafSide) => {
    const leafPivot = new THREE.Group();
    leafPivot.position.set(leafSide * (doorW / 2), 0.08, 0);
    const restRotY = leafSide * 0.21;
    leafPivot.rotation.y = restRotY;

    const leafW = doorW / 2 - 0.04;
    const leafH = doorH - 0.12;

    const pane = new THREE.Mesh(new THREE.PlaneGeometry(leafW - 0.18, leafH - 0.22), doorGlassMat);
    pane.position.set(-leafSide * (leafW / 2), leafH / 2, 0);
    leafPivot.add(pane);

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.12, 0.1), doorFrameMat);
    topRail.position.set(-leafSide * (leafW / 2), leafH - 0.06, 0);
    const botRail = topRail.clone();
    botRail.position.y = 0.06;

    const stileOuter = new THREE.Mesh(new THREE.BoxGeometry(0.1, leafH, 0.1), goldTrimMat);
    stileOuter.position.set(-leafSide * 0.05, leafH / 2, 0);
    const stileInner = stileOuter.clone();
    stileInner.position.x = -leafSide * (leafW - 0.05);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.65, 0.14), goldTrimMat);
    handle.position.set(-leafSide * (leafW - 0.28), 1.05, 0.08);

    leafPivot.add(topRail, botRail, stileOuter, stileInner, handle);
    g.add(leafPivot);
    leaves.push({ pivot: leafPivot, leafSide, restRotY });
  });

  const signCanvas = document.createElement('canvas');
  signCanvas.width = 512;
  signCanvas.height = 96;
  const ctx = signCanvas.getContext('2d');
  ctx.fillStyle = '#2b0909';
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, 504, 88);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(side < 0 ? 'CỬA VÀO / RA (TÂY)' : 'CỬA VÀO / RA (ĐÔNG)', 256, 50);

  const signTex = new THREE.CanvasTexture(signCanvas);
  signTex.colorSpace = THREE.SRGBColorSpace;
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.5),
    new THREE.MeshBasicMaterial({ map: signTex })
  );
  signMesh.position.set(0, doorH + 1.32, 0.06);
  g.add(signMesh);

  entranceGroup.add(g);
  sideDoors.push({ worldPos: new THREE.Vector3(wallX, 0, 0), leaves });
}

createSideGlassDoor(-1);
createSideGlassDoor(1);

// --- CỬA SỔ ĐỐI DIỆN & CÂY CỐI DECOR (ĐÃ BỎ 2 CÂY Ở 2 CỔNG VÀO) ---
const decorGroup = new THREE.Group();
scene.add(decorGroup);

const frontWallZ = hallDepth / 2;
const windowCount = 4;
const windowSpan = (hallWidth - 8) / windowCount;

const windowGlassMat = new THREE.MeshPhysicalMaterial({
  color: 0xffedd5,
  emissive: 0x7c2d12,
  emissiveIntensity: 0.25,
  transparent: true,
  opacity: 0.22,
  roughness: 0.15,
  depthWrite: false,
});

for (let i = 0; i < windowCount; i++) {
  const wx = -hallWidth / 2 + 4 + windowSpan * (i + 0.5);
  const wy = 2.95;
  const ww = 3.2;
  const wh = 2.3;

  const pane = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), windowGlassMat);
  pane.position.set(wx, wy, frontWallZ - 0.06);
  pane.rotation.y = Math.PI;
  decorGroup.add(pane);

  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(ww + 0.24, 0.14, 0.24), goldTrimMat);
  frameTop.position.set(wx, wy + wh / 2 + 0.07, frontWallZ - 0.08);
  const frameBot = frameTop.clone();
  frameBot.position.y = wy - wh / 2 - 0.07;

  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, wh, 0.24), goldTrimMat);
  frameLeft.position.set(wx - ww / 2 - 0.07, wy, frontWallZ - 0.08);
  const frameRight = frameLeft.clone();
  frameRight.position.x = wx + ww / 2 + 0.07;

  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.08, wh, 0.16), darkRedMat);
  mullionV.position.set(wx, wy, frontWallZ - 0.08);
  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(ww, 0.08, 0.16), darkRedMat);
  mullionH.position.set(wx, wy, frontWallZ - 0.08);

  decorGroup.add(frameTop, frameBot, frameLeft, frameRight, mullionV, mullionH);
}

const potMat = new THREE.MeshStandardMaterial({ color: '#3b1414', roughness: 0.72 });
const soilMat = new THREE.MeshStandardMaterial({ color: '#291d18', roughness: 0.95 });
const leafMat = new THREE.MeshStandardMaterial({ color: '#2f5d3a', roughness: 0.78 });
const leafLightMat = new THREE.MeshStandardMaterial({ color: '#3f7a4d', roughness: 0.72 });

const PLANTER_COORDS = [
  [-11.2, 4.4, 0.95],
  [-3.8, 4.4, 0.9],
  [3.8, 4.4, 0.9],
  [11.2, 4.4, 0.95],
];

function createPlanter(x, z, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.34, 0.62, 16), potMat);
  pot.position.y = 0.31;
  pot.castShadow = true;
  pot.receiveShadow = true;
  g.add(pot);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.045, 10, 20), goldTrimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.62;
  g.add(rim);

  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.41, 16), soilMat);
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.59;
  g.add(soil);

  const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 1), leafMat);
  crown.position.y = 1.18;
  crown.scale.set(1, 1.25, 1);
  crown.castShadow = true;
  g.add(crown);

  const subCrown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 1), leafLightMat);
  subCrown.position.set(0.24, 1.0, 0.16);
  subCrown.castShadow = true;
  g.add(subCrown);

  decorGroup.add(g);
}

PLANTER_COORDS.forEach(([px, pz, s]) => createPlanter(px, pz, s));

const textureLoader = new THREE.TextureLoader();
const ZONE_PHOTO_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];

function loadZonePhoto(index, photoMat) {
  const candidates = ZONE_PHOTO_EXTENSIONS.map(
    (ext) => `${import.meta.env.BASE_URL}images/gian${index + 1}.${ext}`
  );

  let i = 0;
  function tryNext() {
    if (i >= candidates.length) {
      console.warn(`Không tìm thấy ảnh cho gian ${index + 1}`);
      return;
    }
    const url = candidates[i++];
    textureLoader.load(
      url,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        photoMat.map = tex;
        photoMat.needsUpdate = true;
      },
      undefined,
      tryNext
    );
  }
  tryNext();
}

function makeSignTexture(code, label) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#3b0b0b';
  ctx.fillRect(0, 0, 512, 140);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, 14, 140);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 136);
  ctx.fillStyle = '#fcd34d';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText(code, 38, 50);
  ctx.fillStyle = '#fff7ed';
  ctx.font = 'bold 42px system-ui, sans-serif';
  ctx.fillText(label, 38, 106);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeZoneArtworkTexture(index) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');

  const themes = [
    { top: '#1f3a2c', bot: '#3b1414', badge: '1953 – 1954', title: 'LÒNG CHẢO ĐIỆN BIÊN', sub: 'Tuyến đường tiếp tế & địa hình vây hãm' },
    { top: '#5c1414', bot: '#240909', badge: '13/03 – 07/05/1954', title: '3 ĐỢT TIẾN CÔNG', sub: 'Him Lam • Đồi A1 • Hầm Đờ Cát' },
    { top: '#7f1d1d', bot: '#3b0a0a', badge: '17h30 • 07/05/1954', title: 'QUYẾT CHIẾN QUYẾT THẮNG', sub: 'Cờ đỏ sao vàng tung bay trên nóc hầm' },
    { top: '#1e293b', bot: '#3b1111', badge: '1954 – 1975', title: 'VANG DỘI ĐỊA CẦU', sub: 'Hiệp định Genève & sức mạnh dân tộc' },
  ];
  const t = themes[index] || themes[0];

  const grad = ctx.createLinearGradient(0, 0, 0, 560);
  grad.addColorStop(0, t.top);
  grad.addColorStop(1, t.bot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, 560);

  ctx.fillStyle = 'rgba(15, 10, 10, 0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, 360);
  ctx.lineTo(180, 230);
  ctx.lineTo(360, 340);
  ctx.lineTo(580, 195);
  ctx.lineTo(790, 320);
  ctx.lineTo(960, 240);
  ctx.lineTo(960, 560);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 10;
  ctx.strokeRect(22, 22, 916, 516);

  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(t.badge, 64, 96);

  ctx.fillStyle = '#fff7ed';
  ctx.font = 'bold 58px system-ui, sans-serif';
  ctx.fillText(t.title, 64, 445);

  ctx.fillStyle = '#fde68a';
  ctx.font = '28px system-ui, sans-serif';
  ctx.fillText(t.sub, 64, 495);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFlagTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, 256, 160);
  const cx = 128;
  const cy = 80;
  const outerR = 42;
  const innerR = 17;
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMilestoneTexture(yearText, subText) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#1f1414';
  ctx.fillRect(0, 0, 256, 320);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 300);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 54px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(yearText, 128, 130);
  ctx.fillStyle = '#f5f5f4';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText(subText, 128, 205);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMemorialPlaqueTexture(nameLine, unitLine) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#240909';
  ctx.fillRect(0, 0, 512, 180);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 164);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GÓC TƯỞNG NIỆM LIỆT SĨ', 256, 52);
  ctx.fillStyle = '#fff7ed';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(nameLine, 256, 104);
  ctx.fillStyle = '#fdba74';
  ctx.font = '22px system-ui, sans-serif';
  ctx.fillText(unitLine, 256, 145);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addGlassFrameEdges(group, width, height, depth, yCenter, mat) {
  const t = 0.055;
  const hx = width / 2;
  const hz = depth / 2;
  const y0 = yCenter - height / 2;
  const y1 = yCenter + height / 2;

  [
    [-hx, -hz],
    [hx, -hz],
    [-hx, hz],
    [hx, hz],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(t, height, t), mat);
    post.position.set(px, yCenter, pz);
    group.add(post);
  });

  [y0, y1].forEach((yy) => {
    const frontBackGeo = new THREE.BoxGeometry(width + t, t, t);
    const front = new THREE.Mesh(frontBackGeo, mat);
    front.position.set(0, yy, hz);
    const back = new THREE.Mesh(frontBackGeo, mat);
    back.position.set(0, yy, -hz);

    const sideGeo = new THREE.BoxGeometry(t, t, depth + t);
    const left = new THREE.Mesh(sideGeo, mat);
    left.position.set(-hx, yy, 0);
    const right = new THREE.Mesh(sideGeo, mat);
    right.position.set(hx, yy, 0);
    group.add(front, back, left, right);
  });
}

const animatedExhibits = [];
const memorialFlames = [];

function buildExhibitDisplay(zone, index) {
  const group = new THREE.Group();
  const [x, , z] = zone.zonePos;
  group.position.set(x, 0, z);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.75, 2.8),
    new THREE.MeshStandardMaterial({ color: '#2b0d0d', roughness: 0.62 })
  );
  base.position.y = 0.375;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const ledMat = new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    emissive: '#f59e0b',
    emissiveIntensity: 1.25,
    roughness: 0.3,
  });
  const ledRing = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.05, 2.88), ledMat);
  ledRing.position.y = 0.14;
  group.add(ledRing);

  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.08, 2.92), goldTrimMat);
  baseTrim.position.y = 0.75;
  group.add(baseTrim);

  const showcase = new THREE.Group();
  showcase.position.y = 0.79;
  group.add(showcase);

  const accentMat = new THREE.MeshStandardMaterial({
    color: zone.color,
    emissive: zone.color,
    emissiveIntensity: 0.35,
    roughness: 0.38,
  });

  if (index === 0) {
    const mapPlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.16, 2.0),
      new THREE.MeshStandardMaterial({ color: '#1f3a2c', roughness: 0.85 })
    );
    mapPlate.position.y = 0.08;
    mapPlate.castShadow = true;
    showcase.add(mapPlate);

    const grid = new THREE.GridHelper(2.8, 8, '#d97706', '#4b6b58');
    grid.position.y = 0.17;
    showcase.add(grid);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const h = 0.45 + (i % 3) * 0.25;
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(0.36, h, 6),
        new THREE.MeshStandardMaterial({ color: '#78624d', roughness: 0.9 })
      );
      peak.position.set(Math.cos(a) * 1.15, 0.16 + h / 2, Math.sin(a) * 0.72);
      peak.castShadow = true;
      showcase.add(peak);
    }

    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), accentMat);
    beacon.position.set(0, 0.75, 0);
    showcase.add(beacon);
    animatedExhibits.push({ kind: 'bob', mesh: beacon, baseY: 0.75, phase: 0 });
  } else if (index === 1) {
    [
      { x: -1.0, h: 0.65 },
      { x: 0, h: 1.05 },
      { x: 1.0, h: 1.45 },
    ].forEach(({ x: px, h }) => {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 1.15), goldTrimMat);
      plinth.position.set(px, 0.06, 0);
      showcase.add(plinth);

      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.6, h, 1.0), accentMat);
      pillar.position.set(px, 0.12 + h / 2, 0);
      pillar.castShadow = true;
      showcase.add(pillar);
    });

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.035, 12, 48), ledMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.25;
    showcase.add(ring);
    animatedExhibits.push({ kind: 'spin', mesh: ring, speed: 0.6 });
  } else if (index === 2) {
    const dome = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.22, 0.55, 20),
      new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.75, metalness: 0.25 })
    );
    dome.position.y = 0.275;
    dome.castShadow = true;
    showcase.add(dome);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.65, 12), goldTrimMat);
    pole.position.set(0, 1.35, 0);
    pole.castShadow = true;
    showcase.add(pole);

    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.88, 0.56),
      new THREE.MeshStandardMaterial({
        map: makeFlagTexture(),
        side: THREE.DoubleSide,
        roughness: 0.55,
      })
    );
    flag.position.set(0.45, 1.88, 0);
    flag.castShadow = true;
    showcase.add(flag);
    animatedExhibits.push({ kind: 'flag', mesh: flag, phase: 1.2 });
  } else {
    const milestones = [
      ['1954', 'Chiến thắng'],
      ['07/54', 'Genève'],
      ['1955', 'Miền Bắc'],
      ['1975', 'Thống nhất'],
    ];
    milestones.forEach(([yr, sub], i) => {
      const stand = new THREE.Group();
      stand.position.set(-1.15 + i * 0.77, 0, 0);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.45), goldTrimMat);
      foot.position.y = 0.05;
      stand.add(foot);

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.86 + i * 0.14, 0.12),
        new THREE.MeshStandardMaterial({
          map: makeMilestoneTexture(yr, sub),
          roughness: 0.45,
        })
      );
      board.position.y = 0.1 + (0.86 + i * 0.14) / 2;
      board.castShadow = true;
      stand.add(board);

      showcase.add(stand);
    });
  }

  const glassW = 3.4;
  const glassH = 2.25;
  const glassD = 2.3;
  const glassY = 1.9;

  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(glassW, glassH, glassD),
    new THREE.MeshPhysicalMaterial({
      color: 0xfef3c7,
      transparent: true,
      opacity: 0.11,
      roughness: 0.08,
      depthWrite: false,
    })
  );
  glass.position.y = glassY;
  group.add(glass);
  addGlassFrameEdges(group, glassW, glassH, glassD, glassY, goldTrimMat);

  const hitBox = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 3.6, 3.2),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.y = 1.8;
  hitBox.userData = { kind: 'zone', zone, index };
  group.add(hitBox);

  const localWallFrontZ = wallFrontZ - z;

  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(3.9, 2.45, 0.14), goldTrimMat);
  frameOuter.position.set(0, 2.25, localWallFrontZ + 0.08);
  group.add(frameOuter);

  const photoBacking = new THREE.Mesh(
    new THREE.PlaneGeometry(3.74, 2.3),
    new THREE.MeshStandardMaterial({ color: '#140707', roughness: 0.7, side: THREE.DoubleSide })
  );
  photoBacking.position.set(0, 2.25, localWallFrontZ + 0.155);
  group.add(photoBacking);

  const photoMat = new THREE.MeshStandardMaterial({
    map: makeZoneArtworkTexture(index),
    roughness: 0.45,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.62, 2.18), photoMat);
  photoPlane.position.set(0, 2.25, localWallFrontZ + 0.17);
  group.add(photoPlane);

  loadZonePhoto(index, photoMat);

  const signTex = makeSignTexture(`GIAN 0${index + 1}`, zone.tab.replace(/^\d+\.\s*/, ''));
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.92),
    new THREE.MeshStandardMaterial({
      map: signTex,
      roughness: 0.5,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    })
  );
  sign.position.set(0, 3.88, localWallFrontZ + 0.16);
  group.add(sign);

  const spot = new THREE.SpotLight(0xffe9c2, 48, 22, Math.PI / 4.5, 0.55, 1.3);
  spot.position.set(0, wallHeight - 0.5, 2.8);
  spot.target.position.set(0, 1.2, -1.0);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  group.add(spot);
  group.add(spot.target);

  scene.add(group);
  return hitBox;
}

function buildHeroCorner(hero, index) {
  const group = new THREE.Group();
  const [x, , z] = hero.pos;
  group.position.set(x, 0, z);
  group.lookAt(0, 0, 0);

  const stoneMat = new THREE.MeshStandardMaterial({ color: '#271111', roughness: 0.72 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#374151', metalness: 0.6, roughness: 0.4 });

  const step1 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 2.2), stoneMat);
  step1.position.y = 0.11;
  step1.receiveShadow = true;
  group.add(step1);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.78, 1.65), stoneMat);
  plinth.position.y = 0.61;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.08, 1.74), goldTrimMat);
  trim.position.y = 1.0;
  group.add(trim);

  const modelGroup = new THREE.Group();
  modelGroup.position.y = 1.04;
  group.add(modelGroup);

  if (hero.kind === 'bunker') {
    const bunker = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.64, 0.42, 14), ironMat);
    bunker.position.y = 0.21;
    bunker.castShadow = true;
    modelGroup.add(bunker);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 0.1), goldTrimMat);
    shield.position.set(0, 0.22, 0.44);
    modelGroup.add(shield);
  } else if (hero.kind === 'cannon') {
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 0.42), ironMat);
    carriage.position.y = 0.14;
    modelGroup.add(carriage);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.05, 12), ironMat);
    barrel.rotation.x = Math.PI / 2 - 0.18;
    barrel.position.set(0, 0.34, 0.15);
    barrel.castShadow = true;
    modelGroup.add(barrel);
    const chock = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.24), goldTrimMat);
    chock.position.set(0, 0.12, 0.56);
    modelGroup.add(chock);
  } else if (hero.kind === 'tripod') {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.65, 8), goldTrimMat);
      leg.position.set(Math.cos(a) * 0.2, 0.32, Math.sin(a) * 0.2);
      leg.rotation.z = -Math.cos(a) * 0.28;
      leg.rotation.x = Math.sin(a) * 0.28;
      modelGroup.add(leg);
    }
    const gun = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.85), ironMat);
    gun.position.set(0, 0.62, 0.05);
    gun.castShadow = true;
    modelGroup.add(gun);
  } else {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.038, 1.25, 10), goldTrimMat);
    pole.position.set(0, 0.62, 0);
    pole.castShadow = true;
    modelGroup.add(pole);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.42),
      new THREE.MeshStandardMaterial({ map: makeFlagTexture(), side: THREE.DoubleSide })
    );
    flag.position.set(0.35, 1.02, 0);
    modelGroup.add(flag);
  }

  const flameMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: hero.flameColor,
    emissiveIntensity: 2.2,
  });
  [-0.75, 0.75].forEach((fx, i) => {
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.24, 10), goldTrimMat);
    candle.position.set(fx, 1.16, 0.55);
    group.add(candle);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.18, 10), flameMat);
    flame.position.set(fx, 1.36, 0.55);
    group.add(flame);
    memorialFlames.push({ mesh: flame, phase: index * 1.4 + i });
  });

  const plaqueTex = makeMemorialPlaqueTexture(
    hero.title.replace('Anh hùng liệt sĩ ', ''),
    hero.meta.split('•')[0].trim()
  );
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.66),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.45 })
  );
  plaque.position.set(0, 0.64, 0.85);
  group.add(plaque);

  const hitBox = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 2.5, 2.4),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.y = 1.25;
  hitBox.userData = { kind: 'hero', hero, index };
  group.add(hitBox);

  const glow = new THREE.PointLight(hero.flameColor, 5.5, 6.5, 1.6);
  glow.position.set(0, 1.85, 0.35);
  group.add(glow);

  scene.add(group);
  return hitBox;
}

const interactables = [];
const hud = document.getElementById('hud');
const panel = document.getElementById('info-panel');
const crosshairEl = document.getElementById('crosshair');
const interactHintEl = document.getElementById('interact-hint');
const walkTipEl = document.getElementById('walk-tip');
const buttons = [];

// --- BONG BÓNG LỜI THOẠI NPC (TỰ TẠO NẾU CHƯA CÓ TRONG HTML) ---
function ensureGuideBubble() {
  let bubble = document.getElementById('guide-bubble');
  if (!bubble) {
    bubble = document.createElement('div');
    bubble.id = 'guide-bubble';
    bubble.className = 'hidden';
    bubble.style.cssText =
      'position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:30;max-width:560px;width:calc(100% - 32px);background:rgba(36,9,9,0.95);border:1px solid #f59e0b;border-radius:12px;padding:14px 16px;color:#fff7ed;box-shadow:0 12px 30px rgba(0,0,0,0.45);';
    bubble.innerHTML = `
      <div id="guide-name" style="font-weight:700;color:#fcd34d;margin-bottom:6px;font-size:14px;">Nữ hướng dẫn viên</div>
      <p id="guide-text" style="margin:0 0 10px;line-height:1.5;font-size:14px;"></p>
      <button id="guide-close" type="button" style="background:#7f1d1d;color:#fff7ed;border:1px solid #f59e0b;border-radius:6px;padding:5px 12px;cursor:pointer;font-size:13px;">Đóng</button>
    `;
    document.body.appendChild(bubble);
  }
  return {
    bubble,
    nameEl: document.getElementById('guide-name'),
    textEl: document.getElementById('guide-text'),
    closeBtn: document.getElementById('guide-close'),
  };
}

const guideUi = ensureGuideBubble();

// --- THUYẾT MINH TIẾNG VIỆT BẰNG FILE AUDIO (KHÔNG HOVER, KHÔNG FALLBACK TA) ---
const voiceBtn = document.getElementById('voice-btn');
let voiceEnabled = true;
let currentAudio = null;
let audioPlaySeq = 0;

function stopNarration() {
  audioPlaySeq += 1;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio.src = '';
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function playNarration({ audioSrc }) {
  stopNarration();
  if (!voiceEnabled || !audioSrc) return;

  const seq = audioPlaySeq;
  const url = `${import.meta.env.BASE_URL}${audioSrc.replace(/^\/+/, '')}`;
  const audio = new Audio(url);
  audio.preload = 'auto';
  currentAudio = audio;

  audio.addEventListener('ended', () => {
    if (currentAudio === audio) currentAudio = null;
  });

  audio.addEventListener('error', (err) => {
    if (seq !== audioPlaySeq) return;
    if (currentAudio === audio) currentAudio = null;
    console.warn('Không phát được audio:', url, err);
  });

  audio.play().catch((err) => {
    if (seq !== audioPlaySeq) return;
    if (currentAudio === audio) currentAudio = null;
    console.warn('Trình duyệt chặn hoặc lỗi audio:', url, err);
  });
}

voiceBtn?.addEventListener('click', () => {
  voiceEnabled = !voiceEnabled;
  voiceBtn.classList.toggle('active', voiceEnabled);
  voiceBtn.textContent = voiceEnabled ? 'Voice: Bật' : 'Voice: Tắt';
  if (!voiceEnabled) stopNarration();
});

let activeIndex = -1;
let desiredCamPos = null;
let desiredTarget = null;

// --- GÓC NHÌN THỨ NHẤT (WASD + W x2 CHẠY + E/F TƯƠNG TÁC + SPACE NHẢY + POINTER LOCK + ESC) ---
const EYE_HEIGHT = 1.65;
const MAX_INTERACT_DISTANCE = 7.5;
const DOUBLE_TAP_MS = 280;
const WALK_SPEED = 3.1;
const SPRINT_SPEED = 9.8;
const JUMP_SPEED = 5.4;
const GRAVITY = 15.5;

let isWalkMode = false;
let isPointerLocked = false;
let exitingWalkFromLock = false;
let unlockGraceUntil = 0;
let savedWalkPose = null;
let resumeWalkOnEsc = false;
const keysPressed = new Set();
const walkBtn = document.getElementById('walk-btn');

let yaw = 0;
let pitch = 0;
let isDraggingLook = false;
let lastMouseX = 0;
let lastMouseY = 0;
let pointerDownX = 0;
let pointerDownY = 0;
let pointerMovedDist = 0;
let hoveredInteractable = null;

let isSprinting = false;
let lastWPressAt = 0;

let verticalVelocity = 0;
let isGrounded = true;
let jumpOffsetY = 0;
let bobOffsetY = 0;

const COLLIDERS = [
  { minX: -6.35, maxX: -5.65, minZ: -hallDepth / 2, maxZ: -hallDepth / 2 + 4.35 },
  { minX: -0.35, maxX: 0.35, minZ: -hallDepth / 2, maxZ: -hallDepth / 2 + 4.35 },
  { minX: 5.65, maxX: 6.35, minZ: -hallDepth / 2, maxZ: -hallDepth / 2 + 4.35 },
  ...ZONES.map((z) => ({
    minX: z.zonePos[0] - 2.15,
    maxX: z.zonePos[0] + 2.15,
    minZ: z.zonePos[2] - 1.65,
    maxZ: z.zonePos[2] + 1.65,
  })),
  ...HERO_CORNERS.map((h) => ({
    minX: h.pos[0] - 1.45,
    maxX: h.pos[0] + 1.45,
    minZ: h.pos[2] - 1.25,
    maxZ: h.pos[2] + 1.25,
  })),
  ...PLANTER_COORDS.map(([px, pz, s]) => ({
    minX: px - 0.6 * s,
    maxX: px + 0.6 * s,
    minZ: pz - 0.6 * s,
    maxZ: pz + 0.6 * s,
  })),
];

function applyFirstPersonLook() {
  const euler = new THREE.Euler(pitch, yaw, 0, 'YXZ');
  const forward = new THREE.Vector3(0, 0, -1).applyEuler(euler);
  controls.target.copy(camera.position).add(forward);
}

function requestWalkPointerLock() {
  const canvas = renderer.domElement;
  if (canvas.requestPointerLock) {
    try {
      const result = canvas.requestPointerLock();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch (_) {}
  }
}

function resetWalkMotionState() {
  isSprinting = false;
  lastWPressAt = 0;
  verticalVelocity = 0;
  isGrounded = true;
  jumpOffsetY = 0;
  bobOffsetY = 0;
}

function setWalkMode(enabled, { fromLockChange = false, keepPose = false, lockPointer = true } = {}) {
  isWalkMode = enabled;
  walkBtn.classList.toggle('active', enabled);
  crosshairEl.classList.toggle('hidden', !enabled);
  walkTipEl.classList.toggle('hidden', !enabled);
  isDraggingLook = false;
  desiredCamPos = null;
  desiredTarget = null;

  if (enabled) {
    panel.classList.add('hidden');
    controls.enabled = false;
    keysPressed.clear();
    resetWalkMotionState();

    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -hallWidth / 2 + 1.4, hallWidth / 2 - 1.4);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -hallDepth / 2 + 1.4, hallDepth / 2 - 1.2);
    camera.position.y = EYE_HEIGHT;

    if (!keepPose) {
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      yaw = Math.atan2(-dir.x, -dir.z);
      pitch = 0;
    }
    camera.rotation.order = 'YXZ';
    camera.rotation.set(pitch, yaw, 0);
    applyFirstPersonLook();

    if (lockPointer) {
      unlockGraceUntil = performance.now() + 250;
      requestWalkPointerLock();
    }
  } else {
    keysPressed.clear();
    resetWalkMotionState();
    hoveredInteractable = null;
    interactHintEl.classList.add('hidden');

    if (!fromLockChange && document.pointerLockElement === renderer.domElement && document.exitPointerLock) {
      exitingWalkFromLock = true;
      document.exitPointerLock();
    }

    controls.enabled = true;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;
    controls.minDistance = 3.5;
    controls.maxDistance = 34;
    camera.rotation.order = 'XYZ';
    controls.target.copy(OVERVIEW_TARGET);
    controls.update();
  }
}

walkBtn.addEventListener('click', () => {
  resumeWalkOnEsc = false;
  savedWalkPose = null;
  setWalkMode(!isWalkMode);
});

document.addEventListener('pointerlockchange', () => {
  isPointerLocked = document.pointerLockElement === renderer.domElement;
  if (exitingWalkFromLock) {
    exitingWalkFromLock = false;
    return;
  }
  if (!isPointerLocked && isWalkMode) {
    if (performance.now() < unlockGraceUntil) return;
    setWalkMode(false, { fromLockChange: true });
  }
});

document.addEventListener('pointerlockerror', () => {
  isPointerLocked = false;
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!isWalkMode) return;
  if (!isPointerLocked) {
    requestWalkPointerLock();
  }
  isDraggingLook = true;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
  pointerDownX = e.clientX;
  pointerDownY = e.clientY;
  pointerMovedDist = 0;
});

window.addEventListener('pointermove', (e) => {
  if (!isWalkMode) return;

  if (isPointerLocked) {
    yaw -= e.movementX * 0.0024;
    pitch = THREE.MathUtils.clamp(pitch - e.movementY * 0.0024, -1.25, 1.25);
    camera.rotation.set(pitch, yaw, 0);
    applyFirstPersonLook();
    return;
  }

  if (!isDraggingLook) return;
  const dx = e.clientX - lastMouseX;
  const dy = e.clientY - lastMouseY;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
  pointerMovedDist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);

  yaw -= dx * 0.0045;
  pitch = THREE.MathUtils.clamp(pitch - dy * 0.0045, -1.25, 1.25);
  camera.rotation.set(pitch, yaw, 0);
  applyFirstPersonLook();
});

window.addEventListener('pointerup', () => {
  isDraggingLook = false;
});

function triggerInteractData(data) {
  if (!data) return;
  if (data.kind === 'hero') openHeroStory(data.hero);
  else if (data.kind === 'guide') openGuideDialogue(data.guide);
  else selectZone(data.index);
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') {
    e.preventDefault();
    stopNarration();
    guideUi.bubble?.classList.add('hidden');
    const panelOpen = !panel.classList.contains('hidden');
    if (panelOpen && resumeWalkOnEsc && savedWalkPose) {
      const pose = savedWalkPose;
      resumeWalkOnEsc = false;
      savedWalkPose = null;
      panel.classList.add('hidden');
      setActiveButton(-1);
      activeIndex = -1;

      camera.position.copy(pose.pos);
      yaw = pose.yaw;
      pitch = pose.pitch;
      unlockGraceUntil = performance.now() + 250;
      setWalkMode(true, { keepPose: true, lockPointer: false });
      return;
    }

    if (isWalkMode) {
      setWalkMode(false);
      return;
    }
  }

  if (isWalkMode && e.code === 'KeyW') {
    e.preventDefault();
    if (!e.repeat) {
      const now = performance.now();
      if (now - lastWPressAt <= DOUBLE_TAP_MS) {
        lastWPressAt = 0;
        isSprinting = !isSprinting;
        interactHintEl.textContent = isSprinting
          ? 'Chế độ: CHẠY (nhấn W 2 lần để về đi bộ)'
          : 'Chế độ: ĐI BỘ';
        interactHintEl.classList.remove('hidden');
      } else {
        lastWPressAt = now;
      }
    }
    keysPressed.add(e.code);
    return;
  }

  if (isWalkMode && (e.code === 'KeyE' || e.code === 'KeyF')) {
    e.preventDefault();
    if (e.repeat) return;
    const data = hoveredInteractable || findAimedInteractable();
    if (data) triggerInteractData(data);
    return;
  }

  if (isWalkMode && e.code === 'Space') {
    e.preventDefault();
    if (isGrounded) {
      verticalVelocity = JUMP_SPEED;
      isGrounded = false;
    }
    return;
  }

  if (isWalkMode && e.code === 'Enter') {
    const data = hoveredInteractable || findAimedInteractable();
    if (data) triggerInteractData(data);
    return;
  }

  if (
    [
      'KeyA',
      'KeyS',
      'KeyD',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ShiftLeft',
      'ShiftRight',
    ].includes(e.code)
  ) {
    keysPressed.add(e.code);
  }
});
window.addEventListener('keyup', (e) => keysPressed.delete(e.code));

const walkClock = new THREE.Clock();
let headBobPhase = 0;

function updateWalkMode() {
  const dt = Math.min(walkClock.getDelta(), 0.05);
  if (!isWalkMode) return;

  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)).normalize();
  const move = new THREE.Vector3();

  if (keysPressed.has('KeyW') || keysPressed.has('ArrowUp')) move.add(forward);
  if (keysPressed.has('KeyS') || keysPressed.has('ArrowDown')) move.sub(forward);
  if (keysPressed.has('KeyD') || keysPressed.has('ArrowRight')) move.add(right);
  if (keysPressed.has('KeyA') || keysPressed.has('ArrowLeft')) move.sub(right);

  if (move.lengthSq() > 0) {
    move.normalize();
    const holdingShift = keysPressed.has('ShiftLeft') || keysPressed.has('ShiftRight');
    const activeSprint = isSprinting || holdingShift;
    const speed = (activeSprint ? SPRINT_SPEED : WALK_SPEED) * dt;
    const nextPos = camera.position.clone().addScaledVector(move, speed);

    nextPos.x = THREE.MathUtils.clamp(nextPos.x, -hallWidth / 2 + 1.1, hallWidth / 2 - 1.1);
    nextPos.z = THREE.MathUtils.clamp(nextPos.z, -hallDepth / 2 + 1.1, hallDepth / 2 - 1.1);

    const radius = 0.55;
    for (const box of COLLIDERS) {
      const closestX = THREE.MathUtils.clamp(nextPos.x, box.minX, box.maxX);
      const closestZ = THREE.MathUtils.clamp(nextPos.z, box.minZ, box.maxZ);
      const dx = nextPos.x - closestX;
      const dz = nextPos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq) || 0.001;
        nextPos.x = closestX + (dx / dist) * radius;
        nextPos.z = closestZ + (dz / dist) * radius;
      }
    }

    camera.position.x = nextPos.x;
    camera.position.z = nextPos.z;

    const bobFreq = activeSprint ? 15.5 : 9.5;
    const bobAmp = isGrounded ? (activeSprint ? 0.055 : 0.045) : 0.01;
    headBobPhase += dt * bobFreq;
    bobOffsetY = Math.sin(headBobPhase) * bobAmp;
  } else {
    bobOffsetY *= 0.82;
  }

  if (!isGrounded || verticalVelocity > 0) {
    verticalVelocity -= GRAVITY * dt;
    jumpOffsetY += verticalVelocity * dt;
    if (jumpOffsetY <= 0) {
      jumpOffsetY = 0;
      verticalVelocity = 0;
      isGrounded = true;
    }
  }

  camera.position.y = EYE_HEIGHT + jumpOffsetY + bobOffsetY;
  applyFirstPersonLook();
}

function setActiveButton(idx) {
  buttons.forEach((btn, i) => btn.classList.toggle('active', i === idx));
}

function captureWalkPoseIfNeeded() {
  if (!isWalkMode) return;
  savedWalkPose = {
    pos: camera.position.clone(),
    yaw,
    pitch,
  };
  resumeWalkOnEsc = true;
  setWalkMode(false);
}

function goOverview() {
  stopNarration();
  guideUi.bubble?.classList.add('hidden');
  resumeWalkOnEsc = false;
  savedWalkPose = null;
  if (isWalkMode) setWalkMode(false);
  activeIndex = -1;
  setActiveButton(-1);
  panel.classList.add('hidden');
  desiredCamPos = OVERVIEW_CAM.clone();
  desiredTarget = OVERVIEW_TARGET.clone();
}

function selectZone(index) {
  captureWalkPoseIfNeeded();
  guideUi.bubble?.classList.add('hidden');
  const safeIndex = (index + ZONES.length) % ZONES.length;
  const zone = ZONES[safeIndex];
  activeIndex = safeIndex;
  setActiveButton(safeIndex);

  document.getElementById('info-step').textContent = `Gian ${safeIndex + 1} / ${ZONES.length}`;
  document.getElementById('info-title').textContent = zone.title;
  document.getElementById('info-date').textContent = zone.meta;
  document.getElementById('info-desc').textContent = zone.summary;
  const ul = document.getElementById('info-points');
  ul.innerHTML = zone.highlights.map((h) => `<li>${h}</li>`).join('');
  panel.classList.remove('hidden');

  desiredCamPos = new THREE.Vector3(zone.zonePos[0], 2.55, 7.2);
  desiredTarget = new THREE.Vector3(zone.zonePos[0], 2.45, -4.5);

  playNarration({ audioSrc: `/audio/gian-${safeIndex + 1}.mp3` });
}

function openHeroStory(hero) {
  captureWalkPoseIfNeeded();
  guideUi.bubble?.classList.add('hidden');
  activeIndex = -1;
  setActiveButton(-1);

  document.getElementById('info-step').textContent = 'Góc tưởng niệm anh hùng liệt sĩ';
  document.getElementById('info-title').textContent = hero.title;
  document.getElementById('info-date').textContent = hero.meta;
  document.getElementById('info-desc').textContent = hero.summary;
  const ul = document.getElementById('info-points');
  ul.innerHTML = hero.highlights.map((h) => `<li>${h}</li>`).join('');
  panel.classList.remove('hidden');

  desiredCamPos = new THREE.Vector3(hero.pos[0] * 0.72, 2.7, hero.pos[2] + (hero.pos[2] > 0 ? 4.4 : 4.2));
  desiredTarget = new THREE.Vector3(hero.pos[0], 1.15, hero.pos[2]);

  playNarration({ audioSrc: `/audio/${hero.id}.mp3` });
}

ZONES.forEach((zone, index) => {
  interactables.push(buildExhibitDisplay(zone, index));

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = zone.tab;
  btn.addEventListener('click', () => selectZone(index));
  hud.appendChild(btn);
  buttons.push(btn);
});

HERO_CORNERS.forEach((hero, index) => {
  interactables.push(buildHeroCorner(hero, index));
});

// --- NPC NỮ HƯỚNG DẪN VIÊN MẶC ÁO DÀI (TRUNG TÂM + 4 GÓC LIỆT SĨ) ---
const GUIDE_DATA = {
  name: 'Nữ hướng dẫn viên bảo tàng',
  role: 'Chiến dịch Điện Biên Phủ',
  lines: [
    'Chào mừng bạn đến không gian trưng bày Điện Biên Phủ. Nhấn [E] hoặc [F] trước từng gian hay góc liệt sĩ để nghe thuyết minh.',
    'Ở góc nhìn thứ nhất, nhấn [W] 2 lần để chạy nhanh, [Space] để nhảy và [ESC] để quay lại.',
    'Nếu muốn đi theo hành trình lịch sử, hãy bắt đầu từ Gian 1 rồi qua 4 góc tưởng niệm hai bên.',
  ],
  zoneHints: [
    'Bạn đang ở khu Gian 1: Lòng chảo Điện Biên — chuẩn bị lực lượng, địa hình và tuyến tiếp tế.',
    'Bạn đang ở khu Gian 2: 3 đợt tiến công — bước ngoặt phá vỡ các cụm cứ điểm then chốt.',
    'Bạn đang ở khu Gian 3: Quyết chiến quyết thắng — thời khắc lá cờ tung bay trên nóc hầm.',
    'Bạn đang ở khu Gian 4: Vang dội địa cầu — tầm vóc lịch sử và dư âm chiến thắng.',
  ],
  audioSrc: '/audio/gian-1.mp3',
};

let guideLineIndex = 0;

function createAoDaiFigure(userData) {
  const group = new THREE.Group();

  const aoDaiMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.62 });
  const trimGoldMat = new THREE.MeshStandardMaterial({
    color: '#eab308',
    metalness: 0.55,
    roughness: 0.35,
  });
  const pantsSilkMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', roughness: 0.78 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#f3c69f', roughness: 0.68 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#141111', roughness: 0.85 });

  const legGeo = new THREE.CylinderGeometry(0.085, 0.125, 0.86, 12);
  const leftLeg = new THREE.Mesh(legGeo, pantsSilkMat);
  leftLeg.position.set(-0.095, 0.43, 0);
  const rightLeg = leftLeg.clone();
  rightLeg.position.x = 0.095;

  const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.175, 0.52, 16), aoDaiMat);
  bodice.position.y = 1.18;
  bodice.castShadow = true;

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, 0.07, 16), aoDaiMat);
  collar.position.y = 1.44;

  const flapGeo = new THREE.BoxGeometry(0.34, 0.66, 0.024);
  const frontFlap = new THREE.Mesh(flapGeo, aoDaiMat);
  frontFlap.position.set(0, 0.66, 0.145);
  frontFlap.rotation.x = -0.05;
  frontFlap.castShadow = true;

  const backFlap = new THREE.Mesh(flapGeo, aoDaiMat);
  backFlap.position.set(0, 0.66, -0.145);
  backFlap.rotation.x = 0.05;
  backFlap.castShadow = true;

  const hemTrim = new THREE.Mesh(new THREE.BoxGeometry(0.345, 0.025, 0.03), trimGoldMat);
  hemTrim.position.set(0, 0.34, 0.15);

  const sleeveGeo = new THREE.CylinderGeometry(0.055, 0.045, 0.46, 12);
  const leftSleeve = new THREE.Mesh(sleeveGeo, aoDaiMat);
  leftSleeve.position.set(-0.2, 1.14, 0.03);
  leftSleeve.rotation.z = -0.14;
  leftSleeve.rotation.x = 0.12;
  const rightSleeve = leftSleeve.clone();
  rightSleeve.position.x = 0.2;
  rightSleeve.rotation.z = 0.14;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 18), skinMat);
  head.position.y = 1.6;
  head.castShadow = true;

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.163, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairCap.position.set(0, 1.62, -0.01);

  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), hairMat);
  bun.position.set(0, 1.63, -0.17);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.48, 0.58, 28),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.025;

  const hitBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.08, 2.02, 1.08),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.y = 1.01;
  hitBox.userData = userData;

  group.add(
    leftLeg,
    rightLeg,
    bodice,
    collar,
    frontFlap,
    backFlap,
    hemTrim,
    leftSleeve,
    rightSleeve,
    head,
    hairCap,
    bun,
    ring,
    hitBox
  );

  return { group, ring, frontFlap, backFlap, hitBox };
}

function createGuideNpc() {
  const npc = createAoDaiFigure({ kind: 'guide', guide: GUIDE_DATA });
  npc.group.position.set(0, 0, 4.3);
  scene.add(npc.group);

  COLLIDERS.push({
    minX: -0.65,
    maxX: 0.65,
    minZ: 3.65,
    maxZ: 4.95,
  });

  interactables.push(npc.hitBox);
  return npc;
}

const guideNpc = createGuideNpc();
const cornerNpcs = [];

function spawnCornerNpcs() {
  HERO_CORNERS.forEach((hero) => {
    const [hx, , hz] = hero.pos;
    const toCenter = new THREE.Vector3(-hx, 0, -hz).normalize();
    const sideOffset = new THREE.Vector3(-toCenter.z, 0, toCenter.x).multiplyScalar(hx < 0 ? 1.15 : -1.15);
    const npcPos = new THREE.Vector3(hx, 0, hz)
      .addScaledVector(toCenter, 2.15)
      .add(sideOffset);

    const npc = createAoDaiFigure({ kind: 'hero', hero });
    npc.group.position.copy(npcPos);
    npc.group.lookAt(0, 0, 0);
    scene.add(npc.group);

    COLLIDERS.push({
      minX: npcPos.x - 0.55,
      maxX: npcPos.x + 0.55,
      minZ: npcPos.z - 0.55,
      maxZ: npcPos.z + 0.55,
    });
    interactables.push(npc.hitBox);
    cornerNpcs.push(npc);
  });
}

spawnCornerNpcs();

function getNearestZoneIndex() {
  let bestIdx = 0;
  let bestDist = Infinity;
  ZONES.forEach((z, idx) => {
    const dx = camera.position.x - z.zonePos[0];
    const dz = camera.position.z - z.zonePos[2];
    const d = dx * dx + dz * dz;
    if (d < bestDist) {
      bestDist = d;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function openGuideDialogue(guide) {
  if (!guideUi.bubble || !guideUi.nameEl || !guideUi.textEl) return;
  const nearZoneIdx = getNearestZoneIndex();
  const baseLine = guide.lines[guideLineIndex % guide.lines.length];
  const zoneNote = guide.zoneHints?.[nearZoneIdx] || '';

  guideUi.nameEl.textContent = `${guide.name} • ${guide.role}`;
  guideUi.textEl.textContent = zoneNote ? `${zoneNote} ${baseLine}` : baseLine;
  guideUi.bubble.classList.remove('hidden');
  guideLineIndex += 1;

  const audioSrc = isWalkMode ? `/audio/gian-${nearZoneIdx + 1}.mp3` : guide.audioSrc;
  playNarration({ audioSrc });
}

guideUi.closeBtn?.addEventListener('click', () => {
  stopNarration();
  guideUi.bubble?.classList.add('hidden');
});

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function findAimedInteractable() {
  if (!isWalkMode) return null;
  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  raycaster.far = MAX_INTERACT_DISTANCE;
  const hits = raycaster.intersectObjects(interactables);
  raycaster.far = Infinity;
  return hits.length > 0 ? hits[0].object.userData : null;
}

function updateInteractHint() {
  if (!isWalkMode) {
    interactHintEl.classList.add('hidden');
    hoveredInteractable = null;
    return;
  }

  const data = findAimedInteractable();
  hoveredInteractable = data;

  if (!data) {
    if (!isSprinting) interactHintEl.classList.add('hidden');
    return;
  }

  const label =
    data.kind === 'hero'
      ? data.hero.title
      : data.kind === 'guide'
        ? data.guide.name
        : data.zone.tab;
  interactHintEl.textContent = isSprinting
    ? `[CHẠY] Nhấn [E/F] để xem: ${label}`
    : `Nhấn [E/F] để xem: ${label}`;
  interactHintEl.classList.remove('hidden');
}

window.addEventListener('click', (e) => {
  if (
    e.target.closest('#hud') ||
    e.target.closest('#info-panel') ||
    e.target.closest('#topbar') ||
    e.target.closest('#guide-bubble')
  ) {
    return;
  }
  if (isWalkMode) {
    if (isPointerLocked) {
      const data = hoveredInteractable || findAimedInteractable();
      if (data) triggerInteractData(data);
      return;
    }
    if (pointerMovedDist > 6) return;
  }
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactables);
  if (hits.length > 0) triggerInteractData(hits[0].object.userData);
});

document.getElementById('overview-btn').addEventListener('click', goOverview);
document.getElementById('close-panel').addEventListener('click', () => {
  stopNarration();
  panel.classList.add('hidden');
  setActiveButton(-1);
  activeIndex = -1;
  resumeWalkOnEsc = false;
  savedWalkPose = null;
});
document.getElementById('prev-zone').addEventListener('click', () => selectZone(activeIndex - 1));
document.getElementById('next-zone').addEventListener('click', () => selectZone(activeIndex + 1));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Khách tham quan tự đi lại & dừng xem
const visitors = [];
const visitorPalettes = [
  { shirt: '#3b82f6', pants: '#1e293b', skin: '#f1c27d', hair: '#111827' },
  { shirt: '#10b981', pants: '#374151', skin: '#e0ac69', hair: '#1f2937' },
  { shirt: '#f59e0b', pants: '#1f2937', skin: '#f1c27d', hair: '#0f172a' },
  { shirt: '#ec4899', pants: '#334155', skin: '#ffdbac', hair: '#27272a' },
  { shirt: '#a855f7', pants: '#1e293b', skin: '#e0ac69', hair: '#18181b' },
  { shirt: '#e2e8f0', pants: '#0f172a', skin: '#f1c27d', hair: '#111827' },
];

function createVisitor(palette) {
  const person = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: palette.skin, roughness: 0.7 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: palette.shirt, roughness: 0.8 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: palette.pants, roughness: 0.85 });
  const hairMat = new THREE.MeshStandardMaterial({ color: palette.hair, roughness: 0.9 });

  const legGeo = new THREE.BoxGeometry(0.16, 0.72, 0.16);
  legGeo.translate(0, -0.36, 0);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.11, 0.72, 0);
  leftLeg.castShadow = true;
  const rightLeg = new THREE.Mesh(legGeo, pantsMat);
  rightLeg.position.set(0.11, 0.72, 0);
  rightLeg.castShadow = true;
  person.add(leftLeg, rightLeg);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.24), shirtMat);
  torso.position.y = 1.02;
  torso.castShadow = true;
  person.add(torso);

  const armGeo = new THREE.BoxGeometry(0.13, 0.5, 0.13);
  armGeo.translate(0, -0.22, 0);
  const leftArm = new THREE.Mesh(armGeo, shirtMat);
  leftArm.position.set(-0.29, 1.24, 0);
  leftArm.castShadow = true;
  const rightArm = new THREE.Mesh(armGeo, shirtMat);
  rightArm.position.set(0.29, 1.24, 0);
  rightArm.castShadow = true;
  person.add(leftArm, rightArm);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16), skinMat);
  head.position.y = 1.48;
  head.castShadow = true;
  person.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.178, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hairMat
  );
  hair.position.y = 1.5;
  person.add(hair);

  person.userData = { leftLeg, rightLeg, leftArm, rightArm };
  return person;
}

function randomHallTarget() {
  return new THREE.Vector3((Math.random() - 0.5) * (hallWidth - 10), 0, Math.random() * 2.2 + 1.4);
}

visitorPalettes.forEach((palette, i) => {
  const mesh = createVisitor(palette);
  mesh.position.copy(randomHallTarget());
  scene.add(mesh);

  visitors.push({
    mesh,
    target: randomHallTarget(),
    speed: 1.0 + Math.random() * 0.6,
    pauseTimer: i * 0.5,
    phase: Math.random() * Math.PI * 2,
  });
});

const visitorClock = new THREE.Clock();
const exhibitClock = new THREE.Clock();

function updateVisitors() {
  const dt = Math.min(visitorClock.getDelta(), 0.05);
  visitors.forEach((v) => {
    const { leftLeg, rightLeg, leftArm, rightArm } = v.mesh.userData;
    if (v.pauseTimer > 0) {
      v.pauseTimer -= dt;
      leftLeg.rotation.x *= 0.85;
      rightLeg.rotation.x *= 0.85;
      leftArm.rotation.x *= 0.85;
      rightArm.rotation.x *= 0.85;
      return;
    }

    const dir = new THREE.Vector3().subVectors(v.target, v.mesh.position);
    if (dir.length() < 0.25) {
      v.pauseTimer = 2 + Math.random() * 3;
      v.target = randomHallTarget();
      v.mesh.rotation.y = Math.PI;
      return;
    }

    dir.normalize();
    v.mesh.position.addScaledVector(dir, v.speed * dt);
    v.mesh.rotation.y = Math.atan2(dir.x, dir.z);

    v.phase += dt * v.speed * 5.2;
    const swing = Math.sin(v.phase) * 0.45;
    leftLeg.rotation.x = swing;
    rightLeg.rotation.x = -swing;
    leftArm.rotation.x = -swing * 0.7;
    rightArm.rotation.x = swing * 0.7;
  });
}

function updateGuideAndDoors(t) {
  const dx = camera.position.x - guideNpc.group.position.x;
  const dz = camera.position.z - guideNpc.group.position.z;
  const distToGuide = Math.hypot(dx, dz);
  if (distToGuide < 9) {
    const targetYaw = Math.atan2(dx, dz);
    guideNpc.group.rotation.y = THREE.MathUtils.lerp(guideNpc.group.rotation.y, targetYaw, 0.08);
  }
  const pulse = 1 + Math.sin(t * 3.2) * 0.08;
  guideNpc.ring.scale.set(pulse, pulse, 1);

  if (guideNpc.frontFlap && guideNpc.backFlap) {
    const sway = Math.sin(t * 2.2) * 0.03;
    guideNpc.frontFlap.rotation.x = -0.05 + sway;
    guideNpc.backFlap.rotation.x = 0.05 - sway;
  }

  cornerNpcs.forEach((npc, i) => {
    const sway = Math.sin(t * 2.2 + i * 0.9) * 0.03;
    npc.frontFlap.rotation.x = -0.05 + sway;
    npc.backFlap.rotation.x = 0.05 - sway;

    const ndx = camera.position.x - npc.group.position.x;
    const ndz = camera.position.z - npc.group.position.z;
    if (Math.hypot(ndx, ndz) < 6.5) {
      const yawTarget = Math.atan2(ndx, ndz);
      npc.group.rotation.y = THREE.MathUtils.lerp(npc.group.rotation.y, yawTarget, 0.08);
    }
  });

  sideDoors.forEach((door) => {
    const d = Math.hypot(camera.position.x - door.worldPos.x, camera.position.z - door.worldPos.z);
    const shouldOpen = isWalkMode && d < 4.5;
    door.leaves.forEach((leaf) => {
      const targetRot = shouldOpen ? leaf.leafSide * 0.85 : leaf.restRotY;
      leaf.pivot.rotation.y = THREE.MathUtils.lerp(leaf.pivot.rotation.y, targetRot, 0.08);
    });
  });
}

function updateExhibits() {
  const t = exhibitClock.getElapsedTime();
  animatedExhibits.forEach((item) => {
    if (item.kind === 'bob') {
      item.mesh.position.y = item.baseY + Math.sin(t * 2.4 + item.phase) * 0.1;
      item.mesh.rotation.y = t * 1.1;
    } else if (item.kind === 'spin') {
      item.mesh.rotation.z = t * item.speed;
    } else if (item.kind === 'flag') {
      item.mesh.rotation.y = Math.sin(t * 3.5 + item.phase) * 0.22;
    }
  });

  memorialFlames.forEach((f) => {
    const flicker = 0.88 + Math.sin(t * 9 + f.phase) * 0.14;
    f.mesh.scale.set(1, flicker, 1);
  });

  updateGuideAndDoors(t);
}

function animate() {
  requestAnimationFrame(animate);
  if (desiredCamPos && desiredTarget) {
    camera.position.lerp(desiredCamPos, 0.065);
    controls.target.lerp(desiredTarget, 0.065);
    if (camera.position.distanceTo(desiredCamPos) < 0.05) {
      desiredCamPos = null;
      desiredTarget = null;
    }
  }
  updateVisitors();
  updateExhibits();
  updateWalkMode();
  updateInteractHint();
  if (!isWalkMode) controls.update();
  renderer.render(scene, camera);
}
animate();
