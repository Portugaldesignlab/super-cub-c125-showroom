import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// --- Official 2024–2025 Honda Super Cub C125 Factory Editions ---
const FACTORY_EDITIONS = {
  silver:    { body: "#b8bec5", metal: 0.78, rough: 0.20, shield: "#ebe8d8", sRough: 0.16, seat: "#582a16", bolster: "#b5b9be" },
  blue:      { body: "#1d4685", metal: 0.70, rough: 0.18, shield: "#f5f6f8", sRough: 0.15, seat: "#9e1920", bolster: "#eceef2" },
  red:       { body: "#a61822", metal: 0.68, rough: 0.18, shield: "#ebe8d8", sRough: 0.16, seat: "#582a16", bolster: "#d6d9de" },
  mattegrey: { body: "#383c42", metal: 0.45, rough: 0.44, shield: "#232529", sRough: 0.42, seat: "#9e1920", bolster: "#2d3036" },
  cadet:     { body: "#9aa3a9", metal: 0.55, rough: 0.24, shield: "#f2f1ec", sRough: 0.16, seat: "#454a52", bolster: "#c5cbd1" },
  niltava:   { body: "#1c2e50", metal: 0.72, rough: 0.18, shield: "#ebe8d8", sRough: 0.16, seat: "#9a6434", bolster: "#d8d5cc" },
};

const BASE_MSRP = 3949;
const BASE_WEIGHT_KG = 109.0;

const state = {
  edition: "silver",
  bodyHex: "#b8bec5",
  bodyMetal: 0.78,
  bodyRough: 0.20,
  shieldHex: "#ebe8d8",
  shieldRough: 0.16,
  seatHex: "#582a16",
  wheelHex: "#d4d8dd",
  wheelMetal: 0.92,
  wheelRough: 0.18,
  exhaust: "oem",
  env: "dark",
  accessories: {
    Acc_PillionKit: true,
    Acc_Windscreen: false,
    Acc_FrontCarrier: false,
    Acc_FrontBasket: false,
    Acc_SideSaddlebag: false,
    Acc_RearTopBox: false,
  },
  lightsOn: true,
  spinWheels: false,
  turntable: false,
  teardown: 0,
};

// --- Three.js Showroom Stage ---
const stageEl = document.getElementById("stage");
const canvas = document.getElementById("webgl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const ENV_BG = {
  dark: new THREE.Color(0x11141a),
  gallery: new THREE.Color(0xedf0f4),
  blueprint: new THREE.Color(0x090d16),
};
scene.background = ENV_BG.dark;

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.92;

const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.05, 50);
camera.position.set(2.05, 1.02, 2.05);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 0.65;
controls.maxDistance = 6.5;
controls.maxPolarAngle = Math.PI * 0.495;
controls.target.set(0.0, 0.54, 0.0);
controls.update();

// Three-Point Automotive Studio Lighting
const keyLight = new THREE.DirectionalLight(0xfff6ea, 2.3);
keyLight.position.set(2.5, 4.4, 2.6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.bias = -0.0004;
const sd = 2.0;
keyLight.shadow.camera.left = -sd;
keyLight.shadow.camera.right = sd;
keyLight.shadow.camera.top = sd;
keyLight.shadow.camera.bottom = -sd;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xd2e4ff, 1.3);
rimLight.position.set(-2.6, 2.8, -2.2);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xeef4ff, 0.75);
fillLight.position.set(-1.2, 1.5, 2.8);
scene.add(fillLight);

// Soft radial floor light pool + shadow catcher
const poolCanvas = document.createElement("canvas");
poolCanvas.width = 512;
poolCanvas.height = 512;
const pctx = poolCanvas.getContext("2d");
const pgrad = pctx.createRadialGradient(256, 256, 20, 256, 256, 256);
pgrad.addColorStop(0, "rgba(180, 195, 220, 0.22)");
pgrad.addColorStop(0.55, "rgba(100, 115, 140, 0.06)");
pgrad.addColorStop(1, "rgba(17, 20, 26, 0.0)");
pctx.fillStyle = pgrad;
pctx.fillRect(0, 0, 512, 512);
const floorPool = new THREE.Mesh(
  new THREE.PlaneGeometry(6.8, 6.8),
  new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(poolCanvas), transparent: true, depthWrite: false })
);
floorPool.rotation.x = -Math.PI / 2;
floorPool.position.y = 0.001;
scene.add(floorPool);

const shadowFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(14, 14),
  new THREE.ShadowMaterial({ opacity: 0.36 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.receiveShadow = true;
scene.add(shadowFloor);

// --- Model References ---
let cubRoot = null;
const groups = new Map();
const matRefs = {
  Paint_Body: [],
  Paint_Cream: [],
  Leather_Seat: [],
  Seat_Silver_Trim: [],
  Machined_Alloy_Wheel: [],
  Headlight_LED: [],
  Taillight_Red: [],
};
const clayMat = new THREE.MeshStandardMaterial({ color: 0xc9d4e0, roughness: 0.85, metalness: 0.0 });
const teardownBase = new Map();
const teardownOffsets = new Map();
const CORE_SECTIONS = [
  "Group_Wheel_Front", "Group_Cockpit", "Group_Bodywork",
  "Group_Seats_Rack", "Group_Drivetrain", "Group_Wheel_Rear", "Group_Rear_Lighting",
];

let needsRender = true;
const requestFrame = () => { needsRender = true; };
controls.addEventListener("change", requestFrame);

// --- Load Draco-Compressed Showroom GLB (457 KB!) ---
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

const progressBar = document.getElementById("progress-bar");
gltfLoader.load(
  "./public/super_cub_c125_showroom.glb",
  (gltf) => {
    cubRoot = gltf.scene;
    scene.add(cubRoot);

    cubRoot.traverse((node) => {
      if (node.name.startsWith("Group_") || node.name.startsWith("Acc_") || node.name.startsWith("Variant_")) {
        groups.set(node.name, node);
      }
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        node.userData.realMat = node.material;
        const m = node.material;
        if (!m) return;
        if (m.name === "Paint_Body") matRefs.Paint_Body.push(m);
        if (m.name === "Paint_Cream") matRefs.Paint_Cream.push(m);
        if (m.name === "Leather_Seat") matRefs.Leather_Seat.push(m);
        if (m.name === "Seat_Silver_Trim") matRefs.Seat_Silver_Trim.push(m);
        if (m.name === "Headlight_LED") matRefs.Headlight_LED.push(m);
        if (m.name === "Taillight_Red") matRefs.Taillight_Red.push(m);
        if (m.name === "Glass_Windscreen") {
          m.transparent = true;
          m.opacity = 0.24;
          m.roughness = 0.05;
          m.depthWrite = false;
        }
        // Clone wheel rim/spoke material so wheels can be recolored independently of engine alloy!
        if (m.name === "Machined_Alloy" && (node.name.includes("Wheel_") || node.name.includes("Spokes_Machined"))) {
          if (!matRefs.Machined_Alloy_Wheel.length) {
            const wheelMat = m.clone();
            wheelMat.name = "Wheel_Finish";
            matRefs.Machined_Alloy_Wheel.push(wheelMat);
          }
          node.material = matRefs.Machined_Alloy_Wheel[0];
          node.userData.realMat = node.material;
        }
      }
    });

    computeTeardownOffsets();
    loadBuildFromHash();
    applyAllConfig();

    document.getElementById("loading").classList.add("hidden");
    requestFrame();
  },
  (xhr) => {
    if (xhr.total > 0) progressBar.style.width = `${Math.round((xhr.loaded / xhr.total) * 100)}%`;
  },
  (err) => {
    console.error("GLB load error:", err);
    document.getElementById("loading-text").textContent = "Failed to load showroom GLB.";
  }
);

function computeTeardownOffsets() {
  const boxes = [];
  for (const name of CORE_SECTIONS) {
    const node = groups.get(name);
    if (!node) continue;
    const box = new THREE.Box3().setFromObject(node);
    const len = Math.max(0.18, box.max.x - box.min.x);
    const center = box.getCenter(new THREE.Vector3());
    teardownBase.set(name, node.position.clone());
    boxes.push({ name, len, cx: center.x });
  }
  const totalLen = boxes.reduce((a, b) => a + b.len * 1.12, 0);
  let cursor = totalLen * 0.5;
  for (const b of boxes) {
    teardownOffsets.set(b.name, cursor - b.len * 0.5 - b.cx);
    cursor -= b.len * 1.12;
  }
}

function applyAllConfig() {
  // 1. Paint & Materials
  const bodyCol = new THREE.Color(state.bodyHex);
  matRefs.Paint_Body.forEach((m) => {
    m.color.copy(bodyCol);
    m.metalness = state.bodyMetal;
    m.roughness = state.bodyRough;
  });

  const shieldCol = new THREE.Color(state.shieldHex === "match" ? state.bodyHex : state.shieldHex);
  matRefs.Paint_Cream.forEach((m) => {
    m.color.copy(shieldCol);
    m.roughness = state.shieldHex === "match" ? state.bodyRough : state.shieldRough;
    m.metalness = state.shieldHex === "match" ? state.bodyMetal : 0.06;
  });

  const seatCol = new THREE.Color(state.seatHex);
  matRefs.Leather_Seat.forEach((m) => m.color.copy(seatCol));

  const wheelCol = new THREE.Color(state.wheelHex);
  matRefs.Machined_Alloy_Wheel.forEach((m) => {
    m.color.copy(wheelCol);
    m.metalness = state.wheelMetal;
    m.roughness = state.wheelRough;
  });

  // 2. Exhaust Variant
  const exOem = groups.get("Variant_Exhaust_OEM");
  const exSport = groups.get("Variant_Exhaust_Sport");
  if (exOem) exOem.visible = state.exhaust === "oem";
  if (exSport) exSport.visible = state.exhaust === "sport";

  // 3. Genuine Honda Accessories
  for (const [accName, enabled] of Object.entries(state.accessories)) {
    const grp = groups.get(accName);
    if (grp) grp.visible = enabled;
  }

  // 4. LED Lights
  matRefs.Headlight_LED.forEach((m) => (m.emissiveIntensity = state.lightsOn ? 4.0 : 0.0));
  matRefs.Taillight_Red.forEach((m) => (m.emissiveIntensity = state.lightsOn ? 2.4 : 0.0));

  // 5. Showroom Environment & CAD Blueprint Mode
  document.body.dataset.stage = state.env;
  scene.background = ENV_BG[state.env] || ENV_BG.dark;
  const isBlueprint = state.env === "blueprint";
  floorPool.visible = state.env === "dark";
  shadowFloor.visible = !isBlueprint;
  shadowFloor.material.opacity = state.env === "gallery" ? 0.18 : 0.42;

  if (cubRoot) {
    cubRoot.traverse((o) => {
      if (o.isMesh) o.material = isBlueprint ? clayMat : o.userData.realMat;
    });
  }

  // 6. Live Price & Wet Weight Calculation
  let price = BASE_MSRP + (state.exhaust === "sport" ? 390 : 0);
  let weight = BASE_WEIGHT_KG + (state.exhaust === "sport" ? -1.4 : 0);
  document.querySelectorAll("#accessory-list input[type=checkbox]").forEach((cb) => {
    const key = cb.dataset.acc;
    cb.checked = !!state.accessories[key];
    if (cb.checked) {
      price += parseFloat(cb.dataset.price || "0");
      weight += parseFloat(cb.dataset.weight || "0");
    }
  });
  document.getElementById("total-price").textContent = `£${price.toLocaleString()}`;
  document.getElementById("total-weight").textContent = `${weight.toFixed(1)} kg wet · 242 3D parts`;

  requestFrame();
}

// --- UI Event Wiring ---
// Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Stage Environment Switcher
document.querySelectorAll(".stage-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".stage-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.env = btn.dataset.env;
    applyAllConfig();
  });
});

// Factory Editions
document.querySelectorAll("#factory-editions .edition-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll("#factory-editions .edition-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    const ed = FACTORY_EDITIONS[card.dataset.edition];
    if (!ed) return;
    state.edition = card.dataset.edition;
    state.bodyHex = ed.body;
    state.bodyMetal = ed.metal;
    state.bodyRough = ed.rough;
    state.shieldHex = ed.shield;
    state.shieldRough = ed.sRough;
    state.seatHex = ed.seat;
    // Sync active highlight on shield & seat chips
    document.querySelectorAll("#shield-swatches .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.shield.toLowerCase() === ed.shield.toLowerCase());
    });
    document.querySelectorAll("#seat-swatches .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.seat.toLowerCase() === ed.seat.toLowerCase());
    });
    applyAllConfig();
  });
});

// Leg Shield Swatches
document.querySelectorAll("#shield-swatches .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#shield-swatches .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.shieldHex = chip.dataset.shield;
    state.shieldRough = parseFloat(chip.dataset.rough);
    applyAllConfig();
  });
});

// Seat Swatches
document.querySelectorAll("#seat-swatches .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#seat-swatches .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.seatHex = chip.dataset.seat;
    applyAllConfig();
  });
});

// Wheel Finish Swatches
document.querySelectorAll("#wheel-swatches .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#wheel-swatches .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.wheelHex = chip.dataset.wheel;
    state.wheelMetal = parseFloat(chip.dataset.metal);
    state.wheelRough = parseFloat(chip.dataset.rough);
    applyAllConfig();
  });
});

// Exhaust Variant
document.querySelectorAll("#exhaust-select .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#exhaust-select .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.exhaust = btn.dataset.exhaust;
    applyAllConfig();
  });
});

// Genuine Honda Accessories (with realistic fitment rules!)
document.querySelectorAll("#accessory-list input[type=checkbox]").forEach((cb) => {
  cb.addEventListener("change", () => {
    const key = cb.dataset.acc;
    state.accessories[key] = cb.checked;
    // Front basket requires front carrier!
    if (key === "Acc_FrontBasket" && cb.checked) state.accessories.Acc_FrontCarrier = true;
    if (key === "Acc_FrontCarrier" && !cb.checked) state.accessories.Acc_FrontBasket = false;
    // Touring Top Box and Pillion Seat share the rear rack!
    if (key === "Acc_RearTopBox" && cb.checked) state.accessories.Acc_PillionKit = false;
    if (key === "Acc_PillionKit" && cb.checked) state.accessories.Acc_RearTopBox = false;
    applyAllConfig();
  });
});

// Camera Presets
const CAMERA_PRESETS = {
  hero:    { pos: new THREE.Vector3(2.05, 1.02, 2.05), target: new THREE.Vector3(0.0, 0.54, 0.0) },
  engine:  { pos: new THREE.Vector3(0.18, 0.34, 0.92), target: new THREE.Vector3(0.02, 0.26, 0.0) },
  side:    { pos: new THREE.Vector3(0.0, 0.62, 2.95),  target: new THREE.Vector3(0.0, 0.54, 0.0) },
  left:    { pos: new THREE.Vector3(0.0, 0.62, -2.95), target: new THREE.Vector3(0.0, 0.54, 0.0) },
  cockpit: { pos: new THREE.Vector3(-0.38, 1.38, 0.48),target: new THREE.Vector3(0.34, 0.94, 0.0) },
  brake:   { pos: new THREE.Vector3(0.75, 0.34, 0.85), target: new THREE.Vector3(0.62, 0.28, 0.0) },
};
let camAnim = null;
document.querySelectorAll("#camera-presets .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#camera-presets .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const p = CAMERA_PRESETS[btn.dataset.cam];
    if (p) {
      camAnim = {
        startPos: camera.position.clone(),
        endPos: p.pos.clone(),
        startTgt: controls.target.clone(),
        endTgt: p.target.clone(),
        t: 0,
      };
      requestFrame();
    }
  });
});
controls.addEventListener("start", () => { camAnim = null; requestFrame(); });

// Teardown Slider
let teardownCurrent = 0;
const teardownSlider = document.getElementById("teardown-slider");
const teardownVal = document.getElementById("teardown-val");
teardownSlider.addEventListener("input", () => {
  state.teardown = parseFloat(teardownSlider.value) / 100.0;
  teardownVal.textContent = `${teardownSlider.value}%`;
  requestFrame();
});

// Toggles
const btnLights = document.getElementById("btn-lights");
btnLights.addEventListener("click", () => {
  state.lightsOn = !state.lightsOn;
  btnLights.classList.toggle("active", state.lightsOn);
  btnLights.textContent = `LED Lights: ${state.lightsOn ? "ON" : "OFF"}`;
  applyAllConfig();
});

const btnSpin = document.getElementById("btn-spin");
btnSpin.addEventListener("click", () => {
  state.spinWheels = !state.spinWheels;
  btnSpin.classList.toggle("active", state.spinWheels);
  btnSpin.textContent = `Spin 17" Wheels: ${state.spinWheels ? "ON" : "OFF"}`;
  requestFrame();
});

const btnTurntable = document.getElementById("btn-turntable");
btnTurntable.addEventListener("click", () => {
  state.turntable = !state.turntable;
  btnTurntable.classList.toggle("active", state.turntable);
  btnTurntable.textContent = `Showroom Turntable: ${state.turntable ? "ON" : "OFF"}`;
  requestFrame();
});

// Shareable Build Link (URL Hash Serialization)
const btnShare = document.getElementById("btn-share");
btnShare.addEventListener("click", async () => {
  const payload = btoa(JSON.stringify({
    e: state.edition, b: state.bodyHex, s: state.shieldHex,
    l: state.seatHex, w: state.wheelHex, x: state.exhaust, a: state.accessories,
  }));
  const url = `${location.origin}${location.pathname}#build=${payload}`;
  history.replaceState(null, "", `#build=${payload}`);
  try {
    await navigator.clipboard.writeText(url);
    btnShare.textContent = "Link Copied!";
  } catch {
    btnShare.textContent = "URL Updated!";
  }
  setTimeout(() => (btnShare.textContent = "Share Build"), 2000);
});

function loadBuildFromHash() {
  if (!location.hash.startsWith("#build=")) return;
  try {
    const data = JSON.parse(atob(location.hash.slice(7)));
    if (data.e && FACTORY_EDITIONS[data.e]) {
      const ed = FACTORY_EDITIONS[data.e];
      state.edition = data.e;
      state.bodyMetal = ed.metal;
      state.bodyRough = ed.rough;
    }
    if (data.b) state.bodyHex = data.b;
    if (data.s) state.shieldHex = data.s;
    if (data.l) state.seatHex = data.l;
    if (data.w) state.wheelHex = data.w;
    if (data.x) state.exhaust = data.x;
    if (data.a) Object.assign(state.accessories, data.a);
  } catch {}
}

// Click-to-Inspect Raycaster (6px drag threshold)
let downX = 0, downY = 0;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener("pointerdown", (e) => { downX = e.clientX; downY = e.clientY; });
canvas.addEventListener("pointerup", (e) => {
  if (!cubRoot || Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(cubRoot, true).filter((h) => h.object.visible);
  if (hits.length > 0) {
    const obj = hits[0].object;
    const partLabel = obj.name.replaceAll("_", " ");
    const matLabel = (obj.userData.realMat?.name || "PBR").replaceAll("_", " ");
    document.getElementById("part-readout").textContent = `Component: ${partLabel} · Finish: ${matLabel}`;
  }
});

// Visibility & Offscreen Suspension + On-Demand Rendering
let stageVisible = true;
let rafId = null;
const clock = new THREE.Clock();

function syncLoop() {
  const shouldRun = stageVisible && !document.hidden;
  if (shouldRun && !rafId) {
    clock.getDelta();
    rafId = requestAnimationFrame(animate);
  } else if (!shouldRun && rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

new IntersectionObserver(([e]) => { stageVisible = e.isIntersecting; syncLoop(); }, { threshold: 0 }).observe(stageEl);
document.addEventListener("visibilitychange", syncLoop);
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  requestFrame();
});

function animate() {
  rafId = requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (Math.abs(teardownCurrent - state.teardown) > 0.0005) {
    teardownCurrent += (state.teardown - teardownCurrent) * Math.min(1, dt * 8);
    teardownBase.forEach((basePos, name) => {
      const grp = groups.get(name);
      const dx = teardownOffsets.get(name) || 0;
      if (grp) grp.position.set(basePos.x + dx * teardownCurrent, basePos.y, basePos.z);
    });
    needsRender = true;
  }

  if (camAnim) {
    camAnim.t = Math.min(1, camAnim.t + dt * 2.4);
    const ease = 1 - Math.pow(1 - camAnim.t, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTgt, camAnim.endTgt, ease);
    if (camAnim.t >= 1) camAnim = null;
    needsRender = true;
  }

  if (state.spinWheels) {
    const wFront = groups.get("Group_Wheel_Front");
    const wRear = groups.get("Group_Wheel_Rear");
    if (wFront) wFront.rotation.z -= dt * 5.2;
    if (wRear) wRear.rotation.z -= dt * 5.2;
    needsRender = true;
  }

  controls.autoRotate = state.turntable;
  controls.autoRotateSpeed = 1.4;
  if (controls.update() || state.turntable) needsRender = true;

  if (needsRender) {
    needsRender = false;
    renderer.render(scene, camera);
  }
}

syncLoop();
