import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// --- Honda Super Cub Open-Source Heritage Museum Archive (6 Iconic Models) ---
const MUSEUM_ARCHIVE = {
  c100_1958: {
    code: "C100 · 1958",
    year: "1958 · ORIGINAL C100",
    title: "Honda Super Cub C100 (First Generation)",
    story: "49cc OHV 4-stroke (4.5 HP), 3-speed centrifugal clutch. Soichiro Honda's original Scarlet Blue & Shasta White icon that mobilized the world.",
    body: "#1e4b8f", metal: 0.52, rough: 0.22, shield: "#f5f6f8", sRough: 0.16, seat: "#9e1920",
    wheel: "#d4d8dd", wMetal: 0.90, wRough: 0.20, exhaust: "oem",
    acc: { Acc_PillionKit: false, Acc_Windscreen: false, Acc_FrontCarrier: false, Acc_FrontBasket: false, Acc_SideSaddlebag: false, Acc_RearTopBox: false },
  },
  c50_1966: {
    code: "C50 · 1966",
    year: "1966 · OHC C50",
    title: "Honda Super Cub C50 (Classic Utility)",
    story: "Introduced the legendary SOHC overhead-cam engine. Classic Forest Green livery with front luggage carrier & Japanese wire delivery basket.",
    body: "#1f4733", metal: 0.42, rough: 0.24, shield: "#ebe8d8", sRough: 0.16, seat: "#1e2024",
    wheel: "#d4d8dd", wMetal: 0.90, wRough: 0.20, exhaust: "oem",
    acc: { Acc_PillionKit: false, Acc_Windscreen: false, Acc_FrontCarrier: true, Acc_FrontBasket: true, Acc_SideSaddlebag: false, Acc_RearTopBox: false },
  },
  ct110_1981: {
    code: "CT110 · 1981",
    year: "1981 · HUNTER / POSTIE",
    title: "Honda CT110 Hunter Cub (Trail & Postie)",
    story: "105cc SOHC rugged trail utility icon with upswept scrambler exhaust, front carrier, and rear touring case for outback & postal routes.",
    body: "#b81d18", metal: 0.35, rough: 0.24, shield: "#232529", sRough: 0.42, seat: "#1e2024",
    wheel: "#1d1f24", wMetal: 0.72, wRough: 0.24, exhaust: "sport",
    acc: { Acc_PillionKit: false, Acc_Windscreen: false, Acc_FrontCarrier: true, Acc_FrontBasket: false, Acc_SideSaddlebag: false, Acc_RearTopBox: true },
  },
  ja48_2018: {
    code: "JA48 · 2018",
    year: "2018 · 60TH ANNIVERSARY",
    title: "Honda Super Cub C125 (100 Millionth Tribute)",
    story: "Celebrating 100 million Super Cubs built: Pearl Niltava Blue metallic, full LED lighting, 17-inch cast alloy wheels & Smart Key.",
    body: "#1c2e50", metal: 0.74, rough: 0.17, shield: "#ebe8d8", sRough: 0.15, seat: "#9e1920",
    wheel: "#d4d8dd", wMetal: 0.92, wRough: 0.18, exhaust: "oem",
    acc: { Acc_PillionKit: true, Acc_Windscreen: false, Acc_FrontCarrier: false, Acc_FrontBasket: false, Acc_SideSaddlebag: false, Acc_RearTopBox: false },
  },
  ja58_2025: {
    code: "JA58 · 2025",
    year: "2025 · JA58 EURO 5",
    title: "Honda Super Cub C125 (Current Flagship)",
    story: "Long-stroke 124cc SOHC (50.0×63.1 mm) PGM-FI engine, 220mm ABS hydraulic disc, 420 enclosed chain & Pearl Bosphorus Silver finish.",
    body: "#b8bec5", metal: 0.78, rough: 0.19, shield: "#ebe8d8", sRough: 0.14, seat: "#582a16",
    wheel: "#d4d8dd", wMetal: 0.92, wRough: 0.18, exhaust: "oem",
    acc: { Acc_PillionKit: true, Acc_Windscreen: false, Acc_FrontCarrier: false, Acc_FrontBasket: false, Acc_SideSaddlebag: false, Acc_RearTopBox: false },
  },
  kspeed_diabolus: {
    code: "CUSTOM · K-SPEED",
    year: "K-SPEED DIABOLUS · THAILAND",
    title: "K-Speed Diabolus Stealth Custom",
    story: "Cyberpunk minimalist Super Cub: stripped leg shield & front fender, solid Moon-Disc wheel covers, knobby scrambler tires, ribbed café seat & high scrambler pipe.",
    body: "#282b30", metal: 0.42, rough: 0.44, shield: "#232529", sRough: 0.42, seat: "#1e2024",
    wheel: "#1d1f24", wMetal: 0.72, wRough: 0.24, exhaust: "sport",
    tyre: "knobby", rim: "moondisc", seatStyle: "cafe", legShield: false, frontFender: false,
    acc: { Acc_PillionKit: false, Acc_Windscreen: false, Acc_FrontCarrier: false, Acc_FrontBasket: false, Acc_SideSaddlebag: false, Acc_RearTopBox: false },
  },
  deus_scrambler: {
    code: "CUSTOM · DEUS",
    year: "DEUS EX MACHINA · SCRAMBLER",
    title: "Deus Ex Machina Surf Scrambler",
    story: "Classic dual-sport craftsmanship: Forest Green livery, 36-spoke cross-laced wire wheels, knobby IRC trail tires, vintage tan café bench, front carrier & upswept scrambler pipe.",
    body: "#1f4733", metal: 0.45, rough: 0.24, shield: "#ebe8d8", sRough: 0.16, seat: "#9a6434",
    wheel: "#d4d8dd", wMetal: 0.90, wRough: 0.18, exhaust: "sport",
    tyre: "knobby", rim: "wire", seatStyle: "cafe", legShield: true, frontFender: true,
    acc: { Acc_PillionKit: false, Acc_Windscreen: false, Acc_FrontCarrier: true, Acc_FrontBasket: false, Acc_SideSaddlebag: true, Acc_RearTopBox: false },
  },
  tokyo_cafe: {
    code: "CUSTOM · CAFÉ 58",
    year: "TOKYO HERITAGE CAFÉ RACER",
    title: "Tokyo 1958 Whitewall Café Racer",
    story: "Pearl Nebula Red metallic paired with 1950s Vee Rubber whitewall tires, 36-spoke gold-anodized wire wheels, ribbed tuck-and-roll leather & retro windscreen.",
    body: "#a61822", metal: 0.68, rough: 0.17, shield: "#f5f6f8", sRough: 0.15, seat: "#582a16",
    wheel: "#c69e52", wMetal: 0.88, wRough: 0.20, exhaust: "oem",
    tyre: "whitewall", rim: "wire", seatStyle: "cafe", legShield: true, frontFender: true,
    acc: { Acc_PillionKit: false, Acc_Windscreen: true, Acc_FrontCarrier: false, Acc_FrontBasket: false, Acc_SideSaddlebag: false, Acc_RearTopBox: false },
  },
};

// --- Official 2024–2025 Honda Super Cub C125 Factory Editions ---
const FACTORY_EDITIONS = {
  silver:    { body: "#b8bec5", metal: 0.78, rough: 0.19, shield: "#ebe8d8", sRough: 0.14, seat: "#582a16", bolster: "#b5b9be" },
  blue:      { body: "#1d4685", metal: 0.72, rough: 0.17, shield: "#f5f6f8", sRough: 0.14, seat: "#9e1920", bolster: "#eceef2" },
  red:       { body: "#a61822", metal: 0.68, rough: 0.17, shield: "#ebe8d8", sRough: 0.14, seat: "#582a16", bolster: "#d6d9de" },
  mattegrey: { body: "#383c42", metal: 0.45, rough: 0.44, shield: "#232529", sRough: 0.42, seat: "#9e1920", bolster: "#2d3036" },
  cadet:     { body: "#9aa3a9", metal: 0.56, rough: 0.22, shield: "#f2f1ec", sRough: 0.15, seat: "#454a52", bolster: "#c5cbd1" },
  niltava:   { body: "#1c2e50", metal: 0.74, rough: 0.17, shield: "#ebe8d8", sRough: 0.15, seat: "#9a6434", bolster: "#d8d5cc" },
};

const BASE_MSRP = 3949;
const BASE_WEIGHT_KG = 109.0;

const state = {
  edition: "silver",
  bodyHex: "#b8bec5",
  bodyMetal: 0.78,
  bodyRough: 0.19,
  shieldHex: "#ebe8d8",
  shieldRough: 0.14,
  seatHex: "#582a16",
  wheelHex: "#d4d8dd",
  wheelMetal: 0.92,
  wheelRough: 0.18,
  exhaust: "oem",
  tyre: "street",
  rim: "alloy",
  seatStyle: "oem",
  legShield: true,
  frontFender: true,
  env: "dark",
  hdriIntensity: 1.15,
  aoEnabled: true,
  accessories: {
    Acc_PillionKit: true,
    Acc_Windscreen: false,
    Acc_FrontCarrier: false,
    Acc_FrontBasket: false,
    Acc_SideSaddlebag: false,
    Acc_RearTopBox: false,
  },
  headlightOn: true,
  taillightOn: true,
  blinkersOn: false,
  spinWheels: false,
  turntable: false,
  teardown: 0,
  explodeMode: "multiaxis",
  renderPass: "beauty",
};

// --- Photorealistic AgX + HDRI Showroom Renderer ---
const stageEl = document.getElementById("stage");
const canvas = document.getElementById("webgl");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.AgXToneMapping || THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const ENV_BG = {
  dark: new THREE.Color(0x0f1218),
  gallery: new THREE.Color(0xedf0f4),
  blueprint: new THREE.Color(0x090d16),
};
scene.background = ENV_BG.dark;

// --- True 32-Bit Radiance Studio HDRI Environments (Atelier + Gallery) ---
const pmrem = new THREE.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();
const fallbackEnv = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = fallbackEnv;
scene.environmentIntensity = state.hdriIntensity;

const hdriCache = { dark: null, gallery: null };
const rgbeLoader = new RGBELoader();
function loadStudioHDRI(key, path) {
  rgbeLoader.load(
    path,
    (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      const envMap = pmrem.fromEquirectangular(tex).texture;
      tex.dispose();
      hdriCache[key] = envMap;
      if ((key === "dark" && state.env !== "gallery") || (key === "gallery" && state.env === "gallery")) {
        scene.environment = envMap;
        requestFrame();
      }
    },
    undefined,
    () => {} // keep RoomEnvironment fallback silently if offline
  );
}
loadStudioHDRI("dark", "./public/pbr/studio_atelier.hdr");
loadStudioHDRI("gallery", "./public/pbr/studio_gallery.hdr");

// --- Load 4K-Derived Seamless PBR Maps (Normal + Roughness) ---
const texLoader = new THREE.TextureLoader();
function loadPBRTex(file, repeat = 4) {
  const t = texLoader.load(`./public/pbr/${file}`, () => requestFrame());
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return t;
}

const pbrMaps = {
  paintFlakeN: loadPBRTex("paint_flake_normal.png", 10),
  leatherN:    loadPBRTex("leather_normal.png", 5),
  leatherR:    loadPBRTex("leather_roughness.png", 5),
  brushedN:    loadPBRTex("brushed_alloy_normal.png", 6),
  brushedR:    loadPBRTex("brushed_alloy_roughness.png", 6),
  castN:       loadPBRTex("cast_aluminum_normal.png", 8),
  rubberN:     loadPBRTex("rubber_tire_normal.png", 10),
  brakeDisc:   loadPBRTex("brake_disc_pattern.png", 1),
  speedoDial:  loadPBRTex("speedo_dial.png", 1),
  licensePlate:loadPBRTex("license_plate.png", 1),
};

// --- Camera & OrbitControls ---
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

// --- Automotive Studio Key / Rim / Fill Lighting ---
const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.2);
keyLight.position.set(2.6, 4.5, 2.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.bias = -0.00035;
keyLight.shadow.normalBias = 0.015;
const sd = 2.0;
keyLight.shadow.camera.left = -sd;
keyLight.shadow.camera.right = sd;
keyLight.shadow.camera.top = sd;
keyLight.shadow.camera.bottom = -sd;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xcbe0ff, 1.4);
rimLight.position.set(-2.6, 2.9, -2.2);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xeef4ff, 0.55);
fillLight.position.set(-1.2, 1.4, 2.8);
scene.add(fillLight);

// Real 3D Motorcycle LED SpotLight (Headlight beam) & Tail Light Glow PointLight
const headlightSpot = new THREE.SpotLight(0xf2f7ff, 5.5, 5.5, Math.PI * 0.28, 0.65, 1.4);
headlightSpot.position.set(0.50, 0.90, 0.0);
headlightSpot.target.position.set(2.4, 0.05, 0.0);
scene.add(headlightSpot);
scene.add(headlightSpot.target);

const taillightGlow = new THREE.PointLight(0xff1e24, 1.8, 1.6, 2.0);
taillightGlow.position.set(-0.96, 0.55, 0.0);
scene.add(taillightGlow);

// Soft radial automotive floor light pool + crisp contact shadow
const poolCanvas = document.createElement("canvas");
poolCanvas.width = 512;
poolCanvas.height = 512;
const pctx = poolCanvas.getContext("2d");
const pgrad = pctx.createRadialGradient(256, 256, 18, 256, 256, 256);
pgrad.addColorStop(0, "rgba(195, 210, 232, 0.24)");
pgrad.addColorStop(0.5, "rgba(110, 125, 150, 0.08)");
pgrad.addColorStop(1, "rgba(15, 18, 24, 0.0)");
pctx.fillStyle = pgrad;
pctx.fillRect(0, 0, 512, 512);
const floorPool = new THREE.Mesh(
  new THREE.PlaneGeometry(7.2, 7.2),
  new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(poolCanvas), transparent: true, depthWrite: false })
);
floorPool.rotation.x = -Math.PI / 2;
floorPool.position.y = 0.001;
scene.add(floorPool);

const shadowFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(14, 14),
  new THREE.ShadowMaterial({ opacity: 0.44 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.receiveShadow = true;
scene.add(shadowFloor);

// --- Model & Physical Material References ---
let cubRoot = null;
const groups = new Map();
const allPhysicalMats = [];
const matRefs = {
  Paint_Body: [],
  Paint_Cream: [],
  Leather_Seat: [],
  Seat_Silver_Trim: [],
  Machined_Alloy_Wheel: [],
  Headlight_LED: [],
  Taillight_Red: [],
  TurnSignal_Amber: [],
  Speedo_Face: [],
};
const clayMat = new THREE.MeshStandardMaterial({ color: 0xc9d4e0, roughness: 0.85, metalness: 0.0, vertexColors: true });
const aoPassMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true });
const normalPassMat = new THREE.MeshNormalMaterial({ flatShading: false });
const wirePassMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
const ghostMat = new THREE.MeshPhysicalMaterial({
  color: 0x8ea2bd,
  roughness: 0.4,
  metalness: 0.1,
  transparent: true,
  opacity: 0.10,
  depthWrite: false,
});
const allMeshes = [];
const meshBasePos = new Map();
const meshMultiVec = new Map();
const teardownBase = new Map();
const teardownOffsets = new Map();
let selectedMesh = null;
let isolatedMode = false;
const CORE_SECTIONS = [
  "Group_Wheel_Front", "Group_Cockpit", "Group_Bodywork",
  "Group_Seats_Rack", "Group_Drivetrain", "Group_Wheel_Rear", "Group_Rear_Lighting",
];

let needsRender = true;
const requestFrame = () => { needsRender = true; };
controls.addEventListener("change", requestFrame);

function upgradeToPhysicalMaterial(srcMat, meshName, hasColorAttr) {
  const name = srcMat.name || "Standard";
  const phys = new THREE.MeshPhysicalMaterial({
    name,
    color: srcMat.color ? srcMat.color.clone() : new THREE.Color(0xffffff),
    metalness: srcMat.metalness ?? 0.0,
    roughness: srcMat.roughness ?? 0.5,
    emissive: srcMat.emissive ? srcMat.emissive.clone() : new THREE.Color(0x000000),
    emissiveIntensity: srcMat.emissiveIntensity ?? 1.0,
    vertexColors: hasColorAttr && state.aoEnabled,
  });

  if (name === "Paint_Body") {
    phys.clearcoat = 1.0;
    phys.clearcoatRoughness = 0.04;
    phys.normalMap = pbrMaps.paintFlakeN;
    phys.normalScale = new THREE.Vector2(0.08, 0.08);
    phys.clearcoatNormalMap = pbrMaps.paintFlakeN;
    phys.clearcoatNormalScale = new THREE.Vector2(0.03, 0.03);
    phys.envMapIntensity = 1.45;
  } else if (name === "Paint_Cream") {
    phys.clearcoat = 0.95;
    phys.clearcoatRoughness = 0.05;
    phys.envMapIntensity = 1.25;
  } else if (name === "Leather_Seat") {
    phys.normalMap = pbrMaps.leatherN;
    phys.normalScale = new THREE.Vector2(0.55, 0.55);
    phys.roughnessMap = pbrMaps.leatherR;
    phys.roughness = 0.85;
    phys.sheen = 0.55;
    phys.sheenRoughness = 0.65;
    phys.sheenColor = new THREE.Color(0x553b2c);
  } else if (name === "Chrome") {
    phys.metalness = 1.0;
    phys.roughness = 0.03;
    phys.envMapIntensity = 1.85;
  } else if (name === "Machined_Alloy" || name === "Wheel_Finish") {
    phys.normalMap = pbrMaps.brushedN;
    phys.normalScale = new THREE.Vector2(0.22, 0.22);
    phys.roughnessMap = pbrMaps.brushedR;
    phys.metalness = 0.92;
    phys.roughness = 0.30;
    phys.envMapIntensity = 1.5;
  } else if (name === "Cast_Aluminum") {
    phys.normalMap = pbrMaps.castN;
    phys.normalScale = new THREE.Vector2(0.42, 0.42);
    phys.metalness = 0.84;
    phys.roughness = 0.38;
  } else if (name === "Rubber_Tire") {
    phys.normalMap = pbrMaps.rubberN;
    phys.normalScale = new THREE.Vector2(0.35, 0.35);
    phys.roughness = 0.80;
    phys.metalness = 0.0;
  } else if (name === "Glass_Windscreen") {
    phys.transmission = 0.90;
    phys.transparent = true;
    phys.opacity = 0.32;
    phys.ior = 1.49;
    phys.roughness = 0.04;
    phys.clearcoat = 1.0;
    phys.depthWrite = false;
    phys.vertexColors = false;
  } else if (name === "Brake_Disc") {
    phys.normalMap = pbrMaps.brushedN;
    phys.normalScale = new THREE.Vector2(0.18, 0.18);
    phys.metalness = 0.96;
    phys.roughness = 0.22;
  } else if (name === "Speedo_Face") {
    phys.map = pbrMaps.speedoDial;
    phys.emissiveMap = pbrMaps.speedoDial;
    phys.emissive = new THREE.Color(0xffffff);
    phys.emissiveIntensity = 0.65;
    phys.roughness = 0.16;
    phys.clearcoat = 1.0;
    phys.vertexColors = false;
  } else if (name === "Taillight_Red") {
    phys.transmission = 0.62;
    phys.ior = 1.49;
    phys.thickness = 0.015;
    phys.clearcoat = 1.0;
    phys.clearcoatRoughness = 0.03;
    phys.roughness = 0.08;
    phys.emissive = new THREE.Color(0xff1418);
    phys.emissiveIntensity = 2.8;
    phys.vertexColors = false;
  } else if (name === "TurnSignal_Amber") {
    phys.transmission = 0.68;
    phys.ior = 1.49;
    phys.thickness = 0.012;
    phys.clearcoat = 1.0;
    phys.clearcoatRoughness = 0.04;
    phys.roughness = 0.10;
    phys.emissive = new THREE.Color(0xff8c00);
    phys.emissiveIntensity = 0.0;
    phys.vertexColors = false;
  } else if (name === "Glass_Clear") {
    phys.transmission = 0.94;
    phys.transparent = true;
    phys.opacity = 0.22;
    phys.ior = 1.50;
    phys.roughness = 0.02;
    phys.clearcoat = 1.0;
    phys.vertexColors = false;
  }

  allPhysicalMats.push({ mat: phys, hasColorAttr, allowAO: name !== "Glass_Windscreen" && name !== "Glass_Clear" && name !== "Headlight_LED" });
  return phys;
}

// --- Load Draco-Compressed Showroom GLB ---
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

const progressBar = document.getElementById("progress-bar");
gltfLoader.load(
  "./public/super_cub_c125_showroom.glb?v=20261226d",
  (gltf) => {
    cubRoot = gltf.scene;
    scene.add(cubRoot);

    const upgradedCache = new Map();
    let wheelFinishMat = null;

    cubRoot.traverse((node) => {
      if (node.name.startsWith("Group_") || node.name.startsWith("Acc_") || node.name.startsWith("Variant_")) {
        groups.set(node.name, node);
      }
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        const srcMat = node.material;
        if (!srcMat) return;
        const hasColor = !!node.geometry.attributes.color;

        const isWheelAlloy = srcMat.name === "Machined_Alloy" && (node.name.includes("Wheel_") || node.name.includes("Spokes_Machined"));
        let phys;
        if (node.name === "Rear_LicensePlate_Metal") {
          phys = new THREE.MeshPhysicalMaterial({
            name: "License_Plate",
            map: pbrMaps.licensePlate,
            roughness: 0.28,
            metalness: 0.25,
            clearcoat: 0.6,
          });
        } else if (isWheelAlloy) {
          if (!wheelFinishMat) {
            wheelFinishMat = upgradeToPhysicalMaterial(srcMat, node.name, hasColor);
            wheelFinishMat.name = "Wheel_Finish";
            matRefs.Machined_Alloy_Wheel.push(wheelFinishMat);
          }
          phys = wheelFinishMat;
        } else {
          const cacheKey = `${srcMat.uuid}_${hasColor}`;
          if (!upgradedCache.has(cacheKey)) {
            const m = upgradeToPhysicalMaterial(srcMat, node.name, hasColor);
            upgradedCache.set(cacheKey, m);
            if (m.name === "Paint_Body") matRefs.Paint_Body.push(m);
            if (m.name === "Paint_Cream") matRefs.Paint_Cream.push(m);
            if (m.name === "Leather_Seat") matRefs.Leather_Seat.push(m);
            if (m.name === "Seat_Silver_Trim") matRefs.Seat_Silver_Trim.push(m);
            if (m.name === "Headlight_LED") matRefs.Headlight_LED.push(m);
            if (m.name === "Taillight_Red") matRefs.Taillight_Red.push(m);
            if (m.name === "TurnSignal_Amber") matRefs.TurnSignal_Amber.push(m);
            if (m.name === "Speedo_Face") matRefs.Speedo_Face.push(m);
          }
          phys = upgradedCache.get(cacheKey);
        }

        node.material = phys;
        node.userData.realMat = phys;
        allMeshes.push(node);
        meshBasePos.set(node.uuid, node.position.clone());
        meshMultiVec.set(node.uuid, computePartExplodeVector(node));
      }
    });

    computeTeardownOffsets();
    populatePartBrowser();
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

// --- 6-Axis Mechanical Part-Aligned Disassembly Vectors (glTF Y-up: +X=Fwd, +Y=Up, +Z=Right) ---
function computePartExplodeVector(mesh) {
  const n = mesh.name;
  const g = mesh.parent?.name || "";
  const isLeft = n.includes("Left") || n.includes("_L");
  const isRight = n.includes("Right") || n.includes("_R");
  const lat = isRight ? 1 : isLeft ? -1 : 0;

  // Front Wheel + Radial Brake Assembly
  if (g === "Group_Wheel_Front") {
    if (n.includes("DiscBolt")) return new THREE.Vector3(0.36, 0.0, 0.34);
    if (n.includes("BrakeCaliper")) return new THREE.Vector3(0.30, -0.06, 0.30);
    if (n.includes("ABS_Ring")) return new THREE.Vector3(0.36, 0.0, 0.25);
    if (n.includes("BrakeDisc") || n.includes("BrakeCarrier")) return new THREE.Vector3(0.36, 0.0, 0.18);
    if (n.includes("Axle")) return new THREE.Vector3(0.36, 0.0, -0.24);
    return new THREE.Vector3(0.36, -0.04, 0.0);
  }
  // Rear Wheel + Axle
  if (g === "Group_Wheel_Rear") {
    if (n.includes("Axle")) return new THREE.Vector3(-0.40, 0.0, 0.24);
    return new THREE.Vector3(-0.40, -0.04, 0.0);
  }
  // Cockpit & Steering (26.5 deg rake + vertical mirrors + lateral grips + forward headlight)
  if (g === "Group_Cockpit") {
    if (n.includes("Mirror")) return new THREE.Vector3(0.14, 0.46, lat * 0.14);
    if (n.includes("Grip") || n.includes("BarEnd") || n.includes("Switchgear") || n.includes("BrakeLever") || n.includes("MasterCylinder"))
      return new THREE.Vector3(0.14, 0.26, lat * 0.22);
    if (n.includes("Headlight_Glass") || n.includes("Headlight_LED")) return new THREE.Vector3(0.42, 0.26, 0.0);
    if (n.includes("Headlight_Chrome") || n.includes("Headlight_Reflector")) return new THREE.Vector3(0.34, 0.26, 0.0);
    if (n.includes("Headlight_Housing")) return new THREE.Vector3(0.26, 0.26, 0.0);
    if (n.includes("Speedo")) return new THREE.Vector3(0.14, 0.38, 0.0);
    if (n.includes("TurnSignal")) return new THREE.Vector3(0.28, 0.26, lat * 0.10);
    if (n.includes("Fork_")) return new THREE.Vector3(0.22, -0.08, lat * 0.12);
    if (n.includes("BrakeHose")) return new THREE.Vector3(0.26, 0.08, 0.18);
    return new THREE.Vector3(0.16, 0.26, 0.0);
  }
  // Chassis & Bodywork (forward leg shield, lateral side covers/badges, internal fuel tank & battery!)
  if (g === "Group_Bodywork") {
    if (n.includes("FrontFender")) return new THREE.Vector3(0.32, 0.16, 0.0);
    if (n.includes("FrontBadge") || n.includes("FrontTie") || n.includes("FrontHornLouver")) return new THREE.Vector3(0.38, 0.08, 0.0);
    if (n.includes("LegShield") || n.includes("Ignition")) return new THREE.Vector3(0.26, 0.02, 0.0);
    if (n.includes("Badge_HondaWing")) return new THREE.Vector3(0.26, 0.02, lat * 0.24);
    if (n.includes("Badge_SuperCub")) return new THREE.Vector3(0.0, 0.04, lat * 0.30);
    if (n.includes("SideCoverLatch")) return new THREE.Vector3(0.0, 0.0, lat * 0.34);
    if (n.includes("SideCoverGasket")) return new THREE.Vector3(0.0, 0.0, lat * 0.18);
    if (n.includes("SideCover")) return new THREE.Vector3(0.0, 0.0, lat * 0.26);
    if (n.includes("Chassis_FuelCap")) return new THREE.Vector3(0.0, 0.28, 0.0);
    if (n.includes("Chassis_FuelTank")) return new THREE.Vector3(0.0, 0.18, 0.0);
    if (n.includes("Chassis_Battery")) return new THREE.Vector3(0.0, 0.0, 0.18);
    if (n.includes("Body_MonocoqueHull")) return new THREE.Vector3(0.0, 0.11, 0.0);
    if (n.includes("RearFender")) return new THREE.Vector3(-0.16, 0.06, 0.0);
    return new THREE.Vector3(0.0, 0.0, 0.0); // Welded steel backbone frame, headtube & cradle stay as structural anchor!
  }
  // Seats & Rack (vertical layers)
  if (g === "Group_Seats_Rack") {
    if (n.includes("Seat_Rider")) return new THREE.Vector3(0.0, 0.30, 0.0);
    if (n.includes("Rack_")) return new THREE.Vector3(-0.12, 0.20, 0.0);
    return new THREE.Vector3(0.0, 0.24, 0.0);
  }
  // JA58E Engine, Drivetrain, Chain, Sprockets, Shocks & Brakes (staggered 6-axis manufacturing explosion!)
  if (g === "Group_Drivetrain") {
    if (n.includes("Shock_Mount")) return new THREE.Vector3(-0.14, 0.06, lat * 0.38);
    if (n.includes("Shock_Spring")) return new THREE.Vector3(-0.14, 0.02, lat * 0.32);
    if (n.includes("Shock_")) return new THREE.Vector3(-0.14, 0.06, lat * 0.24);
    // Left-side enclosed chain case slides furthest left (-Z), revealing chain, sprockets & bolts!
    if (n.includes("ChainInspection")) return new THREE.Vector3(-0.14, -0.06, -0.52);
    if (n.includes("ChainCase")) return new THREE.Vector3(-0.14, -0.06, -0.44);
    if (n.includes("RollerChain")) return new THREE.Vector3(-0.14, -0.06, -0.28);
    if (n.includes("RearSprocketBolt")) return new THREE.Vector3(-0.14, -0.06, -0.24);
    if (n.includes("Sprocket")) return new THREE.Vector3(-0.14, -0.06, -0.18);
    if (n.includes("Swingarm")) return new THREE.Vector3(-0.14, -0.08, 0.14);
    if (n.includes("Brake_Rear")) return new THREE.Vector3(-0.10, -0.14, 0.26);
    // Staggered right clutch disassembly: Bolts -> Washers -> Cap -> Cover -> Gasket -> Crankcase!
    if (n.includes("ClutchBoltWasher")) return new THREE.Vector3(0.0, -0.12, 0.36);
    if (n.includes("ClutchBolt")) return new THREE.Vector3(0.0, -0.12, 0.44);
    if (n.includes("ClutchCap")) return new THREE.Vector3(0.0, -0.12, 0.34);
    if (n.includes("OilDipstick") || n.includes("OilSight")) return new THREE.Vector3(0.0, -0.08, 0.34);
    if (n.includes("ClutchCover")) return new THREE.Vector3(0.0, -0.12, 0.24);
    if (n.includes("ClutchGasket")) return new THREE.Vector3(0.0, -0.12, 0.14);
    if (n.includes("Stator") || n.includes("TimingPlug")) return new THREE.Vector3(0.0, -0.12, -0.26);
    // Internal K0GK Engine Mechanics (E-3, E-4, E-7, E-16, E-17, E-19) — Factory Microfiche Staggered Explosion!
    if (n.includes("EngineInt_PistonRing")) return new THREE.Vector3(0.42, -0.10, 0.0);
    if (n.includes("EngineInt_Piston")) return new THREE.Vector3(0.32, -0.12, 0.0);
    if (n.includes("EngineInt_ConRod")) return new THREE.Vector3(0.20, -0.14, 0.0);
    if (n.includes("EngineInt_Valve")) return new THREE.Vector3(0.36, 0.02, 0.0);
    if (n.includes("EngineInt_Cam")) return new THREE.Vector3(0.28, -0.06, -0.18);
    if (n.includes("EngineInt_PrimaryClutch") || n.includes("EngineInt_SecondaryClutch")) return new THREE.Vector3(0.02, -0.14, 0.28);
    if (n.includes("EngineInt_Main") || n.includes("EngineInt_Counter") || n.includes("EngineInt_ShiftDrum")) return new THREE.Vector3(-0.06, -0.14, -0.22);
    if (n.includes("EngineInt_Crank")) return new THREE.Vector3(0.04, -0.14, 0.0);
    if (n.includes("HeadFront")) return new THREE.Vector3(0.48, -0.10, 0.0);
    if (n.includes("HeadFin") || n.includes("ValveCap") || n.includes("CamCover"))
      return new THREE.Vector3(0.38, -0.10, 0.0);
    if (n.includes("BarrelFin") || n.includes("CylinderCore")) return new THREE.Vector3(0.22, -0.10, 0.0);
    if (n.includes("SparkPlug")) return new THREE.Vector3(0.26, -0.08, 0.22);
    if (n.includes("PGMFI") || n.includes("Starter")) return new THREE.Vector3(0.08, 0.12, 0.0);
    if (n.includes("RiderPegEndCap")) return new THREE.Vector3(0.0, -0.24, lat * 0.26);
    if (n.includes("Controls_")) return new THREE.Vector3(0.0, -0.24, lat * 0.16);
    return new THREE.Vector3(0.0, -0.14, 0.0);
  }
  // Exhaust Systems (right & down, heat shield pops further right)
  if (g === "Variant_Exhaust_OEM" || g === "Variant_Exhaust_Sport") {
    if (n.includes("HeatShield") || n.includes("ShieldBolt") || n.includes("Clamp"))
      return new THREE.Vector3(-0.08, -0.14, 0.44);
    return new THREE.Vector3(-0.08, -0.14, 0.30);
  }
  // Rear Lighting (rearward)
  if (g === "Group_Rear_Lighting") {
    if (n.includes("TurnSignal")) return new THREE.Vector3(-0.28, 0.04, lat * 0.14);
    return new THREE.Vector3(-0.34, 0.02, 0.0);
  }
  // Accessories
  if (g === "Acc_PillionKit") return new THREE.Vector3(-0.16, 0.40, 0.0);
  if (g === "Acc_RearTopBox") return new THREE.Vector3(-0.20, 0.46, 0.0);
  if (g === "Acc_Windscreen") return new THREE.Vector3(0.28, 0.46, 0.0);
  if (g === "Acc_FrontCarrier") return new THREE.Vector3(0.46, 0.10, 0.0);
  if (g === "Acc_FrontBasket") return new THREE.Vector3(0.56, 0.22, 0.0);
  if (g === "Acc_SideSaddlebag") return new THREE.Vector3(-0.16, 0.06, -0.40);
  return new THREE.Vector3(0.0, 0.0, 0.0);
}

// --- 242-Part Browser & Detail Inspector ---
function populatePartBrowser(filterText = "") {
  const container = document.getElementById("part-browser");
  if (!container) return;
  const q = filterText.trim().toLowerCase();
  container.innerHTML = "";
  const sorted = [...allMeshes]
    .filter((m) => m.parent?.visible !== false)
    .filter((m) => !q || m.name.toLowerCase().includes(q) || (m.parent?.name || "").toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const m of sorted) {
    const btn = document.createElement("button");
    btn.className = "part-row" + (selectedMesh === m ? " active" : "");
    const tris = m.geometry.index ? m.geometry.index.count / 3 : m.geometry.attributes.position.count / 3;
    btn.innerHTML = `<span>${m.name.replaceAll("_", " ")}</span><small>${Math.round(tris)} tris</small>`;
    btn.addEventListener("click", () => selectPart(m, true));
    container.appendChild(btn);
  }
}

function selectPart(mesh, autoZoom = false) {
  selectedMesh = mesh;
  const card = document.getElementById("part-card");
  if (!mesh) {
    isolatedMode = false;
    card.classList.add("hidden");
    applyAllConfig();
    populatePartBrowser(document.getElementById("part-search")?.value || "");
    return;
  }

  const tris = mesh.geometry.index ? mesh.geometry.index.count / 3 : mesh.geometry.attributes.position.count / 3;
  const box = new THREE.Box3().setFromObject(mesh);
  const size = box.getSize(new THREE.Vector3());

  document.getElementById("pc-name").textContent = mesh.name.replaceAll("_", " ");
  document.getElementById("pc-group").textContent = (mesh.parent?.name || "Assembly").replaceAll("_", " ");
  document.getElementById("pc-mat").textContent = (mesh.userData.realMat?.name || "PBR").replaceAll("_", " ");
  document.getElementById("pc-tris").textContent = Math.round(tris).toLocaleString();
  document.getElementById("pc-dims").textContent = `${Math.round(size.x*1000)}×${Math.round(size.y*1000)}×${Math.round(size.z*1000)} mm`;
  document.getElementById("part-readout").textContent = `Selected: ${mesh.name.replaceAll("_", " ")} (${Math.round(tris)} tris)`;
  card.classList.remove("hidden");

  if (autoZoom) focusCameraOnMesh(mesh);
  applyIsolationVisuals();
  populatePartBrowser(document.getElementById("part-search")?.value || "");
}

function focusCameraOnMesh(mesh) {
  const box = new THREE.Box3().setFromObject(mesh);
  const center = box.getCenter(new THREE.Vector3());
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const dist = Math.max(0.42, sphere.radius * 3.4);
  const dir = camera.position.clone().sub(controls.target).normalize();
  if (dir.lengthSq() < 0.01) dir.set(0.6, 0.35, 0.7).normalize();
  camAnim = {
    startPos: camera.position.clone(),
    endPos: center.clone().addScaledVector(dir, dist),
    startTgt: controls.target.clone(),
    endTgt: center.clone(),
    t: 0,
  };
  requestFrame();
}

function applyIsolationVisuals() {
  if (!cubRoot) return;
  const isBlueprint = state.env === "blueprint";
  for (const m of allMeshes) {
    if (isolatedMode && selectedMesh && m !== selectedMesh) {
      m.material = ghostMat;
    } else if (state.renderPass === "ao") {
      m.material = aoPassMat;
    } else if (state.renderPass === "normal") {
      m.material = normalPassMat;
    } else if (state.renderPass === "wire") {
      m.material = wirePassMat;
    } else {
      m.material = isBlueprint ? clayMat : m.userData.realMat;
    }
  }
  const isoBtn = document.getElementById("pc-isolate");
  if (isoBtn) {
    isoBtn.classList.toggle("active", isolatedMode);
    isoBtn.textContent = isolatedMode ? "Isolated ✓" : "Isolate Part";
  }
  requestFrame();
}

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
  // 1. Paint & Physical Materials
  const bodyCol = new THREE.Color(state.bodyHex);
  matRefs.Paint_Body.forEach((m) => {
    m.color.copy(bodyCol);
    m.metalness = state.bodyMetal;
    m.roughness = state.bodyRough;
    m.clearcoat = state.bodyRough > 0.35 ? 0.15 : 1.0; // Matte paints get satin coat!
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

  // Toggle ray-traced vertex Ambient Occlusion live
  allPhysicalMats.forEach(({ mat, hasColorAttr, allowAO }) => {
    const nextVC = hasColorAttr && allowAO && state.aoEnabled;
    if (mat.vertexColors !== nextVC) {
      mat.vertexColors = nextVC;
      mat.needsUpdate = true;
    }
  });

  // 2. Exhaust Variant, Tyre Type, Rim Style, Seat Style, Body Strip-Down & Accessories
  const exOem = groups.get("Variant_Exhaust_OEM");
  const exSport = groups.get("Variant_Exhaust_Sport");
  if (exOem) exOem.visible = state.exhaust === "oem";
  if (exSport) exSport.visible = state.exhaust === "sport";

  for (const m of allMeshes) {
    const n = m.name;
    // Tyres: Street (base tire always visible) + Whitewall rings OR Knobby tread lugs
    if (n.includes("_VarWhitewall_")) m.visible = state.tyre === "whitewall";
    else if (n.includes("_VarKnobbyTread")) m.visible = state.tyre === "knobby";
    // Rims: 5-Twin Alloy vs 36-Spoke Wire vs K-Speed Moon-Disc
    else if (n.includes("_Spokes_Machined") || n.includes("_Spokes_Dark")) m.visible = state.rim === "alloy";
    else if (n.includes("_VarWireSpokes")) m.visible = state.rim === "wire";
    else if (n.includes("_VarMoonDisc")) m.visible = state.rim === "moondisc";
    // Seat Styles: OEM Solo vs Café Tuck-and-Roll vs Long Touring Bench
    else if (n.startsWith("Seat_Rider_")) m.visible = state.seatStyle === "oem";
    else if (n.startsWith("Seat_VarCafe_")) m.visible = state.seatStyle === "cafe";
    else if (n.startsWith("Seat_VarBench_")) m.visible = state.seatStyle === "bench";
    // Custom Strip-Down (K-Speed / Deus body deletes)
    else if (n.includes("LegShield") || n.includes("Ignition") || n.includes("Badge_HondaWing")) m.visible = state.legShield;
    else if (n.includes("FrontFender")) m.visible = state.frontFender;
  }

  // Café & Long Bench seats replace the separate OEM Pillion pad and Retro Rear Top Box
  if (state.seatStyle !== "oem") {
    state.accessories.Acc_PillionKit = false;
    state.accessories.Acc_RearTopBox = false;
  }

  for (const [accName, enabled] of Object.entries(state.accessories)) {
    const grp = groups.get(accName);
    if (grp) grp.visible = enabled;
  }

  // 3. Individual Motorcycle LED Lights (Headlight + SpotLight, Tail/Brake + PointLight, Speedo, Blinkers)
  matRefs.Headlight_LED.forEach((m) => (m.emissiveIntensity = state.headlightOn ? 5.0 : 0.0));
  matRefs.Speedo_Face.forEach((m) => (m.emissiveIntensity = state.headlightOn ? 0.65 : 0.05));
  headlightSpot.visible = state.headlightOn && state.env !== "blueprint";

  matRefs.Taillight_Red.forEach((m) => (m.emissiveIntensity = state.taillightOn ? 3.2 : 0.0));
  taillightGlow.visible = state.taillightOn && state.env !== "blueprint";

  if (!state.blinkersOn) {
    matRefs.TurnSignal_Amber.forEach((m) => (m.emissiveIntensity = 0.0));
  }

  // 4. Showroom Environment & Studio HDRI Switch
  document.body.dataset.stage = state.env;
  scene.background = ENV_BG[state.env] || ENV_BG.dark;
  const targetHdri = state.env === "gallery" ? (hdriCache.gallery || fallbackEnv) : (hdriCache.dark || fallbackEnv);
  scene.environment = targetHdri;
  scene.environmentIntensity = state.hdriIntensity;

  const isBlueprint = state.env === "blueprint";
  floorPool.visible = state.env === "dark";
  shadowFloor.visible = !isBlueprint;
  shadowFloor.material.opacity = state.env === "gallery" ? 0.22 : 0.46;

  if (cubRoot) {
    applyIsolationVisuals();
  }

  // 5. Live Price & Wet Weight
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
  document.getElementById("total-weight").textContent = `${weight.toFixed(1)} kg wet · ${allMeshes.length} 3D parts`;
  const mobileBadge = document.getElementById("mobile-price-badge");
  const dockEl = document.getElementById("config-dock");
  if (mobileBadge && dockEl) {
    const isCollapsed = dockEl.classList.contains("mobile-collapsed");
    mobileBadge.textContent = `£${price.toLocaleString()} · ${isCollapsed ? "Open ▲" : "Close ▼"}`;
  }

  requestFrame();
}

// --- Tiled 2K / 4K / 8K Studio PNG Renderer (works on ANY GPU without hitting 4096px WebGL limit!) ---
const EXPORT_RES = {
  "2k": { w: 2560, h: 1440, tiles: 2 },
  "4k": { w: 3840, h: 2160, tiles: 2 },
  "8k": { w: 7680, h: 4320, tiles: 4 },
};

async function exportHighResRender(resKey) {
  const spec = EXPORT_RES[resKey];
  if (!spec) return;
  const statusEl = document.getElementById("export-status");
  statusEl.textContent = `Rendering ${resKey.toUpperCase()} (${spec.w}×${spec.h}) studio PNG…`;

  // Yield 1 frame so UI status text paints before GPU work
  await new Promise((r) => setTimeout(r, 40));

  const origW = window.innerWidth;
  const origH = window.innerHeight;
  const origPR = renderer.getPixelRatio();
  const origAspect = camera.aspect;

  const tileW = spec.w / spec.tiles;
  const tileH = spec.h / spec.tiles;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = spec.w;
  outCanvas.height = spec.h;
  const ctx = outCanvas.getContext("2d");

  renderer.setPixelRatio(1);
  renderer.setSize(tileW, tileH, false);
  camera.aspect = spec.w / spec.h;
  camera.updateProjectionMatrix();

  for (let ty = 0; ty < spec.tiles; ty++) {
    for (let tx = 0; tx < spec.tiles; tx++) {
      camera.setViewOffset(spec.w, spec.h, tx * tileW, ty * tileH, tileW, tileH);
      renderer.render(scene, camera);
      ctx.drawImage(renderer.domElement, tx * tileW, ty * tileH, tileW, tileH);
    }
  }

  // Restore viewport cleanly
  camera.clearViewOffset();
  camera.aspect = origAspect;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(origPR);
  renderer.setSize(origW, origH, false);
  requestFrame();

  // Trigger download
  outCanvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `honda-super-cub-c125-${state.edition}-${resKey}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    statusEl.textContent = `Saved ${resKey.toUpperCase()} (${spec.w}×${spec.h}) studio PNG!`;
  }, "image/png");
}

// --- Museum Era Switcher ---
document.querySelectorAll("#museum-models .era-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const era = MUSEUM_ARCHIVE[btn.dataset.era];
    if (!era) return;
    document.querySelectorAll("#museum-models .era-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.getElementById("header-code").textContent = era.code;
    document.getElementById("plaque-year").textContent = era.year;
    document.getElementById("plaque-title").textContent = era.title;
    document.getElementById("plaque-story").textContent = era.story;

    state.edition = btn.dataset.era;
    state.bodyHex = era.body;
    state.bodyMetal = era.metal;
    state.bodyRough = era.rough;
    state.shieldHex = era.shield;
    state.shieldRough = era.sRough;
    state.seatHex = era.seat;
    state.wheelHex = era.wheel;
    state.wheelMetal = era.wMetal;
    state.wheelRough = era.wRough;
    state.exhaust = era.exhaust;
    state.tyre = era.tyre || "street";
    state.rim = era.rim || (btn.dataset.era === "c100_1958" || btn.dataset.era === "c50_1966" || btn.dataset.era === "ct110_1981" ? "wire" : "alloy");
    state.seatStyle = era.seatStyle || "oem";
    state.legShield = era.legShield !== undefined ? era.legShield : true;
    state.frontFender = era.frontFender !== undefined ? era.frontFender : true;
    Object.assign(state.accessories, era.acc);

    document.querySelectorAll("#exhaust-select .pill").forEach((p) => p.classList.toggle("active", p.dataset.exhaust === state.exhaust));
    document.querySelectorAll("#tyre-select .pill").forEach((p) => p.classList.toggle("active", p.dataset.tyre === state.tyre));
    document.querySelectorAll("#rim-select .pill").forEach((p) => p.classList.toggle("active", p.dataset.rim === state.rim));
    document.querySelectorAll("#seat-style-select .pill").forEach((p) => p.classList.toggle("active", p.dataset.seatstyle === state.seatStyle));
    const bLeg = document.getElementById("btn-legshield");
    if (bLeg) { bLeg.classList.toggle("active", state.legShield); bLeg.textContent = `Leg Shield: ${state.legShield ? "ON" : "OFF"}`; }
    const bFen = document.getElementById("btn-frontfender");
    if (bFen) { bFen.classList.toggle("active", state.frontFender); bFen.textContent = `Front Fender: ${state.frontFender ? "ON" : "OFF"}`; }
    applyAllConfig();
    populatePartBrowser(document.getElementById("part-search")?.value || "");
  });
});

// --- Mobile Bottom Sheet Toggle & Smart Framing ---
const configDock = document.getElementById("config-dock");
const mobileToggle = document.getElementById("mobile-sheet-toggle");

function updateMobileCameraFraming() {
  const isMobile = window.innerWidth <= 860;
  if (!isMobile) {
    camera.fov = 35;
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    requestFrame();
    return;
  }
  // Slightly wider FOV on portrait phones so the full motorcycle fits comfortably side-to-side!
  camera.fov = 44;
  const open = configDock && !configDock.classList.contains("mobile-collapsed");
  // When the mobile drawer is expanded, shift the 3D framing upward so the bike sits cleanly above the sheet!
  if (open) {
    const h = window.innerHeight;
    const w = window.innerWidth;
    camera.setViewOffset(w, h, 0, Math.round(h * 0.19), w, h);
  } else {
    camera.clearViewOffset();
  }
  camera.updateProjectionMatrix();
  requestFrame();
}

mobileToggle?.addEventListener("click", () => {
  const collapsed = configDock.classList.toggle("mobile-collapsed");
  mobileToggle.setAttribute("aria-expanded", String(!collapsed));
  const priceTxt = document.getElementById("total-price")?.textContent || "£4,134";
  const badge = document.getElementById("mobile-price-badge");
  if (badge) badge.textContent = `${priceTxt} · ${collapsed ? "Open ▲" : "Close ▼"}`;
  updateMobileCameraFraming();
});

// --- UI Event Wiring ---
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.querySelectorAll(".stage-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".stage-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.env = btn.dataset.env;
    applyAllConfig();
  });
});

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
    document.querySelectorAll("#shield-swatches .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.shield.toLowerCase() === ed.shield.toLowerCase());
    });
    document.querySelectorAll("#seat-swatches .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.seat.toLowerCase() === ed.seat.toLowerCase());
    });
    applyAllConfig();
  });
});

document.querySelectorAll("#shield-swatches .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#shield-swatches .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.shieldHex = chip.dataset.shield;
    state.shieldRough = parseFloat(chip.dataset.rough);
    applyAllConfig();
  });
});

document.querySelectorAll("#seat-swatches .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#seat-swatches .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.seatHex = chip.dataset.seat;
    applyAllConfig();
  });
});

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

document.querySelectorAll("#tyre-select .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tyre-select .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.tyre = btn.dataset.tyre;
    applyAllConfig();
  });
});

document.querySelectorAll("#rim-select .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#rim-select .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.rim = btn.dataset.rim;
    applyAllConfig();
  });
});

document.querySelectorAll("#seat-style-select .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#seat-style-select .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.seatStyle = btn.dataset.seatstyle;
    applyAllConfig();
  });
});

document.getElementById("btn-legshield")?.addEventListener("click", (e) => {
  state.legShield = !state.legShield;
  e.currentTarget.classList.toggle("active", state.legShield);
  e.currentTarget.textContent = `Leg Shield: ${state.legShield ? "ON" : "OFF"}`;
  applyAllConfig();
});

document.getElementById("btn-frontfender")?.addEventListener("click", (e) => {
  state.frontFender = !state.frontFender;
  e.currentTarget.classList.toggle("active", state.frontFender);
  e.currentTarget.textContent = `Front Fender: ${state.frontFender ? "ON" : "OFF"}`;
  applyAllConfig();
});

document.querySelectorAll("#exhaust-select .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#exhaust-select .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.exhaust = btn.dataset.exhaust;
    applyAllConfig();
  });
});

document.querySelectorAll("#accessory-list input[type=checkbox]").forEach((cb) => {
  cb.addEventListener("change", () => {
    const key = cb.dataset.acc;
    state.accessories[key] = cb.checked;
    if (key === "Acc_FrontBasket" && cb.checked) state.accessories.Acc_FrontCarrier = true;
    if (key === "Acc_FrontCarrier" && !cb.checked) state.accessories.Acc_FrontBasket = false;
    if (key === "Acc_RearTopBox" && cb.checked) {
      state.accessories.Acc_PillionKit = false;
      state.seatStyle = "oem";
    }
    if (key === "Acc_PillionKit" && cb.checked) {
      state.accessories.Acc_RearTopBox = false;
      state.seatStyle = "oem";
    }
    applyAllConfig();
  });
});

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
      camAnim = { startPos: camera.position.clone(), endPos: p.pos.clone(), startTgt: controls.target.clone(), endTgt: p.target.clone(), t: 0 };
      requestFrame();
    }
  });
});
controls.addEventListener("start", () => { camAnim = null; requestFrame(); });

// Teardown & Explosion Mode + Part Browser + HDRI Sliders
let teardownCurrent = 0;
const teardownSlider = document.getElementById("teardown-slider");
const teardownVal = document.getElementById("teardown-val");
teardownSlider.addEventListener("input", () => {
  state.teardown = parseFloat(teardownSlider.value) / 100.0;
  teardownVal.textContent = `${teardownSlider.value}%`;
  requestFrame();
});

document.querySelectorAll("#explode-mode .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#explode-mode .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.explodeMode = btn.dataset.exmode;
    // Reset both transforms cleanly then re-apply current slider value
    teardownBase.forEach((basePos, name) => {
      const grp = groups.get(name);
      if (grp) grp.position.copy(basePos);
    });
    allMeshes.forEach((m) => {
      const bp = meshBasePos.get(m.uuid);
      if (bp) m.position.copy(bp);
    });
    teardownCurrent = -1; // force smooth re-interpolation
    requestFrame();
  });
});

document.getElementById("part-search")?.addEventListener("input", (e) => {
  populatePartBrowser(e.target.value);
});
document.getElementById("pc-close")?.addEventListener("click", () => selectPart(null));
document.getElementById("pc-isolate")?.addEventListener("click", () => {
  if (!selectedMesh) return;
  isolatedMode = !isolatedMode;
  applyIsolationVisuals();
});
document.getElementById("pc-focus")?.addEventListener("click", () => {
  if (selectedMesh) focusCameraOnMesh(selectedMesh);
});
document.getElementById("pc-reset")?.addEventListener("click", () => {
  selectPart(null);
  const p = CAMERA_PRESETS.hero;
  camAnim = { startPos: camera.position.clone(), endPos: p.pos.clone(), startTgt: controls.target.clone(), endTgt: p.target.clone(), t: 0 };
  requestFrame();
});

const hdriSlider = document.getElementById("hdri-slider");
const hdriVal = document.getElementById("hdri-val");
hdriSlider.addEventListener("input", () => {
  state.hdriIntensity = parseFloat(hdriSlider.value) / 100.0;
  hdriVal.textContent = state.hdriIntensity.toFixed(2);
  scene.environmentIntensity = state.hdriIntensity;
  requestFrame();
});

// Render Pass Inspector (Beauty PBR / Ambient Occlusion / Surface Normals / Wireframe)
document.querySelectorAll("#pass-select .pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#pass-select .pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.renderPass = btn.dataset.pass;
    applyIsolationVisuals();
  });
});

// 2K / 4K / 8K Export Buttons
document.querySelectorAll("#export-renders .pill").forEach((btn) => {
  btn.addEventListener("click", () => exportHighResRender(btn.dataset.export));
});

// Individual Translucent LED Light Toggles
const btnHeadlight = document.getElementById("btn-headlight");
btnHeadlight?.addEventListener("click", () => {
  state.headlightOn = !state.headlightOn;
  btnHeadlight.classList.toggle("active", state.headlightOn);
  btnHeadlight.textContent = `Headlight: ${state.headlightOn ? "ON" : "OFF"}`;
  applyAllConfig();
});

const btnTaillight = document.getElementById("btn-taillight");
btnTaillight?.addEventListener("click", () => {
  state.taillightOn = !state.taillightOn;
  btnTaillight.classList.toggle("active", state.taillightOn);
  btnTaillight.textContent = `Tail / Brake: ${state.taillightOn ? "ON" : "OFF"}`;
  applyAllConfig();
});

const btnBlinkers = document.getElementById("btn-blinkers");
btnBlinkers?.addEventListener("click", () => {
  state.blinkersOn = !state.blinkersOn;
  btnBlinkers.classList.toggle("active", state.blinkersOn);
  btnBlinkers.textContent = `Hazards: ${state.blinkersOn ? "ON" : "OFF"}`;
  applyAllConfig();
});

const btnAO = document.getElementById("btn-ao");
btnAO.addEventListener("click", () => {
  state.aoEnabled = !state.aoEnabled;
  btnAO.classList.toggle("active", state.aoEnabled);
  btnAO.textContent = `Baked Contact AO: ${state.aoEnabled ? "ON" : "OFF"}`;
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

// Shareable Build Link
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

// Click-to-Inspect Raycaster
let downX = 0, downY = 0;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener("pointerdown", (e) => { downX = e.clientX; downY = e.clientY; });
canvas.addEventListener("pointerup", (e) => {
  if (!cubRoot || Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(cubRoot, true).filter((h) => h.object.visible && h.object.parent?.visible !== false);
  if (hits.length > 0) {
    selectPart(hits[0].object, false);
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
  renderer.setSize(window.innerWidth, window.innerHeight);
  updateMobileCameraFraming();
});
updateMobileCameraFraming();

function animate() {
  rafId = requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (Math.abs(teardownCurrent - state.teardown) > 0.0005) {
    if (teardownCurrent < 0) teardownCurrent = 0;
    teardownCurrent += (state.teardown - teardownCurrent) * Math.min(1, dt * 8);
    if (state.explodeMode === "linear") {
      teardownBase.forEach((basePos, name) => {
        const grp = groups.get(name);
        const dx = teardownOffsets.get(name) || 0;
        if (grp) grp.position.set(basePos.x + dx * teardownCurrent, basePos.y, basePos.z);
      });
    } else {
      for (const m of allMeshes) {
        const bp = meshBasePos.get(m.uuid);
        const vec = meshMultiVec.get(m.uuid);
        if (bp && vec) m.position.copy(bp).addScaledVector(vec, teardownCurrent);
      }
    }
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

  if (state.blinkersOn) {
    const pulse = Math.sin(performance.now() * 0.008) > 0 ? 4.5 : 0.0;
    matRefs.TurnSignal_Amber.forEach((m) => (m.emissiveIntensity = pulse));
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
