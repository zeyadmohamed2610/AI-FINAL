import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Layers,
  Box,
  Orbit,
  ArrowLeftRight,
} from 'lucide-react';
import { computeNeuralPulseCoord } from '../utils/motionMath';
import { useLanguage } from '../i18n/LanguageContext';

export type SceneMode = 'network' | 'tensor' | 'agent';
type CameraPreset = 'iso' | 'top' | 'front';
type FlowDirection = 'forward' | 'backward';

interface AiNeuralCore3DProps {
  initialMode?: SceneMode;
  compact?: boolean;
  className?: string;
}

interface PulsePath {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  speed: number;
}

interface LayerGroupInfo {
  group: THREE.Group;
  baseX: number;
}

interface VoxelMeta {
  bx: number;
  by: number;
  bz: number;
  slice: number;
  colorPhase: number;
}

const PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number]; labelAr: string; labelEn: string }> = {
  iso: { pos: [6.8, 4.25, 8.4], target: [0, 0.05, 0], labelAr: 'منظور', labelEn: 'Iso' },
  top: { pos: [0.01, 10.2, 2.3], target: [0, 0, 0], labelAr: 'علوي', labelEn: 'Top' },
  front: { pos: [0, 1.35, 9.8], target: [0, 0.05, 0], labelAr: 'أمامي', labelEn: 'Front' },
};

const MODE_META: Array<{ id: SceneMode; labelAr: string; labelEn: string; sub: string; icon: typeof Layers }> = [
  { id: 'network', labelAr: 'الشبكة العصبية', labelEn: 'Neural Network', sub: 'Forward / Autograd', icon: Layers },
  { id: 'tensor', labelAr: 'التينسور 3D', labelEn: '3D Tensor', sub: 'torch.Size([3,3,3])', icon: Box },
  { id: 'agent', labelAr: 'الوكيل الذكي', labelEn: 'Intelligent Agent', sub: 'Sense → Reason → Act', icon: Orbit },
];

function createFloorGridTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const rad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
    rad.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
    rad.addColorStop(0.55, 'rgba(17, 24, 33, 0.35)');
    rad.addColorStop(1, 'rgba(11, 15, 20, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 16; i++) {
      const p = (i / 16) * size;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    // Etched concentric calibration rings
    ctx.strokeStyle = 'rgba(240, 165, 0, 0.20)';
    ctx.lineWidth = 1.4;
    [size * 0.22, size * 0.36].forEach((r) => {
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBrushedMetalBump(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      const v = 112 + ((Math.sin(y * 1.7) * 14 + Math.cos(y * 4.3) * 10) | 0);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat) {
      mat.dispose();
    }
  });
}

export function AiNeuralCore3D({
  initialMode = 'network',
  compact = false,
  className = '',
}: AiNeuralCore3DProps) {
  const { isEn } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<SceneMode>(initialMode);
  const [playing, setPlaying] = useState(true);
  const [explode, setExplode] = useState(0.28);
  const [direction, setDirection] = useState<FlowDirection>('forward');
  const [tensorSlice, setTensorSlice] = useState<number>(-1); // -1 = all
  const [preset, setPreset] = useState<CameraPreset>('iso');
  const [dockOpen, setDockOpen] = useState(!compact);
  const [webglError, setWebglError] = useState<string | null>(null);

  // Store reactive controls in refs so the Three.js loop reads them without re-mounting
  const modeRef = useRef<SceneMode>(mode);
  const playingRef = useRef<boolean>(playing);
  const explodeRef = useRef<number>(explode);
  const directionRef = useRef<FlowDirection>(direction);
  const tensorSliceRef = useRef<number>(tensorSlice);
  const presetGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);
  useEffect(() => {
    explodeRef.current = explode;
  }, [explode]);
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);
  useEffect(() => {
    tensorSliceRef.current = tensorSlice;
  }, [tensorSlice]);

  const applyPreset = useCallback((key: CameraPreset) => {
    setPreset(key);
    const p = PRESETS[key];
    presetGoalRef.current = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
    };
  }, []);

  const handleReset = useCallback(() => {
    setExplode(0.28);
    setDirection('forward');
    setTensorSlice(-1);
    setPlaying(true);
    applyPreset('iso');
  }, [applyPreset]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key.toLowerCase() === 'r') {
        handleReset();
      } else if (e.key.toLowerCase() === 'h') {
        setDockOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleReset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL strictly for rendering cost knobs
    const probeCanvas = document.createElement('canvas');
    const probeGl = (probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl')) as WebGLRenderingContext | null;
    if (!probeGl) {
      setWebglError('المتصفح مش داعم WebGL حالياً. تقدر تشغّل الشرح التفاعلي بالأسفل.');
      return;
    }
    const debugExt = probeGl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugExt ? String(probeGl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('تعذر تشغيل محرك العرض ثلاثي الأبعاد.');
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 260);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0B0F14');
    scene.fog = new THREE.FogExp2('#0B0F14', 0.042);

    // Environment map (RoomEnvironment) on all devices for crisp metallic reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(...PRESETS.iso.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...PRESETS.iso.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.6;
    controls.maxDistance = 14;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.45;
    controls.update();

    const cancelPresetGoal = () => {
      presetGoalRef.current = null;
      controls.autoRotate = false;
    };
    controls.addEventListener('start', cancelPresetGoal);

    // Lighting rig: warm key + cool hemi fill + subtle rim
    const hemi = new THREE.HemisphereLight('#94C5F8', '#1A2332', 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFE4B8', 2.4);
    keyLight.position.set(6, 9, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.bias = -0.0008;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38BDF8', 1.35);
    rimLight.position.set(-7, 4, -6);
    scene.add(rimLight);

    const underFill = new THREE.PointLight('#F0A500', 1.2, 16);
    underFill.position.set(0, -1.6, 2.5);
    scene.add(underFill);

    // Shared procedural textures & materials (varied roughness/metalness >= 0.25 diff)
    const metalBump = createBrushedMetalBump();
    const floorTex = createFloorGridTexture();

    const anodizedDarkMat = new THREE.MeshStandardMaterial({
      color: '#192330',
      metalness: 0.72,
      roughness: 0.34,
      bumpMap: metalBump,
      bumpScale: 0.015,
    });

    const brushedAlumMat = new THREE.MeshStandardMaterial({
      color: '#8EA0B5',
      metalness: 0.88,
      roughness: 0.24,
      bumpMap: metalBump,
      bumpScale: 0.012,
    });

    const amberTrimMat = new THREE.MeshStandardMaterial({
      color: '#F0A500',
      metalness: 0.55,
      roughness: 0.32,
      emissive: '#F0A500',
      emissiveIntensity: 0.42,
    });

    const azureNodeMat = new THREE.MeshStandardMaterial({
      color: '#38BDF8',
      metalness: 0.2,
      roughness: 0.18,
      emissive: '#38BDF8',
      emissiveIntensity: 0.65,
    });

    const emeraldNodeMat = new THREE.MeshStandardMaterial({
      color: '#34D399',
      metalness: 0.2,
      roughness: 0.2,
      emissive: '#34D399',
      emissiveIntensity: 0.55,
    });

    const glassShellMat = new THREE.MeshPhysicalMaterial({
      color: '#BAE6FD',
      metalness: 0.05,
      roughness: 0.08,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });

    const tubeMat = new THREE.MeshStandardMaterial({
      color: '#2B4257',
      metalness: 0.35,
      roughness: 0.55,
      transparent: true,
      opacity: 0.52,
    });

    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      transparent: true,
      roughness: 0.85,
      metalness: 0.08,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    // Etched calibration floor plane
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.05;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle dark pedestal ring grounding every mode
    const baseRingGroup = new THREE.Group();
    const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.45, 0.14, 48), anodizedDarkMat);
    basePlinth.position.y = -2.02;
    baseRingGroup.add(basePlinth);
    const baseTrim = new THREE.Mesh(new THREE.TorusGeometry(3.22, 0.024, 12, 64), brushedAlumMat);
    baseTrim.rotation.x = Math.PI / 2;
    baseTrim.position.y = -1.94;
    baseRingGroup.add(baseTrim);
    scene.add(baseRingGroup);

    // =========================================================================
    // MODE 1: COMPOSITE NEURAL NETWORK CORE (4 Layers + Synaptic Tubes + Pulses)
    // =========================================================================
    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    const layerCounts = [3, 4, 4, 2];
    const layerBaseXs = [-2.55, -0.85, 0.85, 2.55];
    const layerInfos: LayerGroupInfo[] = [];
    const layerNodePositions: THREE.Vector3[][] = [];

    const coreSphereGeo = new THREE.SphereGeometry(0.18, 18, 14);
    const shellSphereGeo = new THREE.SphereGeometry(0.28, 18, 14);
    const collarGeo = new THREE.TorusGeometry(0.23, 0.022, 10, 28);
    const frameBarGeo = new THREE.CylinderGeometry(0.026, 0.026, 1, 10);

    layerCounts.forEach((count, lIdx) => {
      const lGroup = new THREE.Group();
      lGroup.position.x = layerBaseXs[lIdx];

      const spanY = (count - 1) * 0.92;
      const nodes: THREE.Vector3[] = [];

      // Precision vertical mounting frame behind each layer
      const frameRing = new THREE.Mesh(
        new THREE.TorusGeometry(Math.max(1.25, spanY * 0.52 + 0.52), 0.036, 12, 48),
        anodizedDarkMat,
      );
      frameRing.rotation.y = Math.PI / 2;
      lGroup.add(frameRing);

      const frameAccent = new THREE.Mesh(
        new THREE.TorusGeometry(Math.max(1.28, spanY * 0.52 + 0.55), 0.013, 8, 48),
        lIdx === 3 ? amberTrimMat : brushedAlumMat,
      );
      frameAccent.rotation.y = Math.PI / 2;
      lGroup.add(frameAccent);

      // Vertical spine rail
      const spine = new THREE.Mesh(frameBarGeo, brushedAlumMat);
      spine.scale.set(1, spanY + 0.9, 1);
      lGroup.add(spine);

      // Corner anchor struts down to base plane
      const strut = new THREE.Mesh(frameBarGeo, anodizedDarkMat);
      strut.scale.set(1.2, 0.85, 1.2);
      strut.position.set(0, -Math.max(1.25, spanY * 0.52 + 0.52) - 0.16, 0);
      lGroup.add(strut);

      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * 0.92;
        const z = lIdx === 1 || lIdx === 2 ? Math.sin((i / Math.max(1, count - 1)) * Math.PI) * 0.28 : 0;

        const nodeGrp = new THREE.Group();
        nodeGrp.position.set(0, y, z);

        const coreMat = lIdx === 0 ? emeraldNodeMat : lIdx === 3 ? amberTrimMat : azureNodeMat;
        const core = new THREE.Mesh(coreSphereGeo, coreMat);
        core.castShadow = !isSoftwareGl;
        nodeGrp.add(core);

        const shell = new THREE.Mesh(shellSphereGeo, glassShellMat);
        nodeGrp.add(shell);

        const collar = new THREE.Mesh(collarGeo, brushedAlumMat);
        collar.rotation.y = Math.PI / 2;
        nodeGrp.add(collar);

        lGroup.add(nodeGrp);
        nodes.push(new THREE.Vector3(layerBaseXs[lIdx], y, z));
      }

      networkGroup.add(lGroup);
      layerInfos.push({ group: lGroup, baseX: layerBaseXs[lIdx] });
      layerNodePositions.push(nodes);
    });

    // Curved synaptic pathways (TubeGeometry) + pulse descriptors
    const pulsePaths: PulsePath[] = [];
    const tubeGeoList: THREE.TubeGeometry[] = [];
    for (let l = 0; l < layerNodePositions.length - 1; l++) {
      const fromList = layerNodePositions[l];
      const toList = layerNodePositions[l + 1];
      for (let i = 0; i < fromList.length; i++) {
        for (let j = 0; j < toList.length; j++) {
          // Keep connections clean & legible (every pair except overly dense middle crossings)
          const p0 = fromList[i].clone();
          const p3 = toList[j].clone();
          const midX = (p0.x + p3.x) * 0.5;
          const arch = (i - j) * 0.14;
          const p1 = new THREE.Vector3(midX - 0.28, p0.y * 0.8 + p3.y * 0.2 + arch * 0.3, p0.z + 0.12);
          const p2 = new THREE.Vector3(midX + 0.28, p0.y * 0.2 + p3.y * 0.8 + arch * 0.3, p3.z - 0.12);
          const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
          const tGeo = new THREE.TubeGeometry(curve, 16, 0.014, 6, false);
          tubeGeoList.push(tGeo);
          const tube = new THREE.Mesh(tGeo, tubeMat);
          networkGroup.add(tube);

          pulsePaths.push({
            curve,
            offset: ((l * 0.23 + i * 0.17 + j * 0.31) % 1),
            speed: 0.34 + ((i + j) % 3) * 0.08,
          });
        }
      }
    }

    // InstancedMesh for synaptic pulses (>20 identical repeated objects)
    const pulseGeo = new THREE.SphereGeometry(0.068, 12, 10);
    const pulseMat = new THREE.MeshBasicMaterial({ color: '#38BDF8' });
    const pulseInstances = new THREE.InstancedMesh(pulseGeo, pulseMat, pulsePaths.length);
    pulseInstances.computeBoundingSphere();
    networkGroup.add(pulseInstances);

    // =========================================================================
    // MODE 2: 3D TENSOR CUBE (3x3x3 InstancedMesh Voxels + Calibration Cage)
    // =========================================================================
    const tensorGroup = new THREE.Group();
    tensorGroup.visible = false;
    scene.add(tensorGroup);

    const voxelGeo = new THREE.BoxGeometry(0.62, 0.62, 0.62);
    const voxelMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.22,
      roughness: 0.28,
    });
    const voxelCount = 27;
    const voxelMesh = new THREE.InstancedMesh(voxelGeo, voxelMat, voxelCount);
    voxelMesh.castShadow = !isSoftwareGl;
    voxelMesh.receiveShadow = !isSoftwareGl;
    const voxelMeta: VoxelMeta[] = [];

    for (let z = 0; z < 3; z++) {
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          voxelMeta.push({
            bx: x - 1,
            by: y - 1,
            bz: z - 1,
            slice: z,
            colorPhase: (x + y * 3 + z * 9) / 26,
          });
        }
      }
    }
    voxelMesh.computeBoundingSphere();
    tensorGroup.add(voxelMesh);

    // Composite outer calibration cage around Tensor
    const cageBox = new THREE.BoxGeometry(3.45, 3.45, 3.45);
    const cageEdges = new THREE.EdgesGeometry(cageBox);
    cageBox.dispose();
    const cageLine = new THREE.LineSegments(
      cageEdges,
      new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.45 }),
    );
    tensorGroup.add(cageLine);

    // Corner machined brackets
    const cornerGeo = new THREE.OctahedronGeometry(0.14, 0);
    [-1.72, 1.72].forEach((cx) => {
      [-1.72, 1.72].forEach((cy) => {
        [-1.72, 1.72].forEach((cz) => {
          const bracket = new THREE.Mesh(cornerGeo, brushedAlumMat);
          bracket.position.set(cx, cy, cz);
          tensorGroup.add(bracket);
        });
      });
    });

    // Axis indicators (X=amber, Y=azure, Z=emerald)
    const axisRodGeo = new THREE.CylinderGeometry(0.025, 0.025, 3.9, 10);
    const xRod = new THREE.Mesh(axisRodGeo, amberTrimMat);
    xRod.rotation.z = Math.PI / 2;
    xRod.position.set(0.15, -1.85, -1.85);
    tensorGroup.add(xRod);

    const yRod = new THREE.Mesh(axisRodGeo, azureNodeMat);
    yRod.position.set(-1.85, 0.1, -1.85);
    tensorGroup.add(yRod);

    const zRod = new THREE.Mesh(axisRodGeo, emeraldNodeMat);
    zRod.rotation.x = Math.PI / 2;
    zRod.position.set(-1.85, -1.85, 0.15);
    tensorGroup.add(zRod);

    // =========================================================================
    // MODE 3: INTELLIGENT AGENT LOOP ORBIT (Core + Gyro Rings + 4 Satellites)
    // =========================================================================
    const agentGroup = new THREE.Group();
    agentGroup.visible = false;
    scene.add(agentGroup);

    // Multi-part core processor tower
    const coreTower = new THREE.Group();
    const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.34, 32), anodizedDarkMat);
    towerBase.position.y = -0.95;
    coreTower.add(towerBase);

    for (let f = 0; f < 6; f++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 1.6), brushedAlumMat);
      fin.rotation.y = (f * Math.PI) / 3;
      fin.position.y = -0.52;
      coreTower.add(fin);
    }

    const coreGlass = new THREE.Mesh(new THREE.SphereGeometry(0.82, 24, 18), glassShellMat);
    coreGlass.position.y = 0.35;
    coreTower.add(coreGlass);

    const coreGyro = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), azureNodeMat);
    coreGyro.position.y = 0.35;
    coreTower.add(coreGyro);

    const coreCrown = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.036, 12, 48), amberTrimMat);
    coreCrown.rotation.x = Math.PI / 2;
    coreCrown.position.y = 0.35;
    coreTower.add(coreCrown);
    agentGroup.add(coreTower);

    // 3 tilted gyroscopic rings
    const gyroRingA = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.036, 12, 72), brushedAlumMat);
    gyroRingA.rotation.x = Math.PI / 2.2;
    agentGroup.add(gyroRingA);

    const gyroRingB = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.025, 10, 72), anodizedDarkMat);
    gyroRingB.rotation.set(Math.PI / 3.2, Math.PI / 5, 0);
    agentGroup.add(gyroRingB);

    // 4 satellite pods (Sense, Reason, Act, Feedback)
    const satColors = ['#34D399', '#38BDF8', '#F0A500', '#A78BFA'];
    const satOrbitGroup = new THREE.Group();
    const satPods: THREE.Group[] = [];
    for (let s = 0; s < 4; s++) {
      const pod = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.22, 16), anodizedDarkMat);
      pod.add(body);
      const beaconMat = new THREE.MeshStandardMaterial({
        color: satColors[s],
        emissive: satColors[s],
        emissiveIntensity: 0.72,
        roughness: 0.2,
        metalness: 0.3,
      });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), beaconMat);
      dome.position.y = 0.16;
      pod.add(dome);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 8, 24), brushedAlumMat);
      ring.rotation.x = Math.PI / 2;
      pod.add(ring);

      const angle = (s * Math.PI) / 2;
      pod.position.set(Math.cos(angle) * 2.35, 0.35 + Math.sin(angle * 2) * 0.28, Math.sin(angle) * 2.35);
      satOrbitGroup.add(pod);
      satPods.push(pod);
    }
    agentGroup.add(satOrbitGroup);

    // Pre-allocated math helpers outside the animation loop (zero GC)
    const _vec3 = new THREE.Vector3();
    const _scale = new THREE.Vector3();
    const _quat = new THREE.Quaternion();
    const _mat4 = new THREE.Matrix4();
    const _color = new THREE.Color();
    const _amber = new THREE.Color('#F0A500');
    const _azure = new THREE.Color('#38BDF8');
    const _emerald = new THREE.Color('#34D399');
    const _dimSlate = new THREE.Color('#233040');

    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsedSim = 0;
    let dampedExplode = explodeRef.current;

    const glCtx = renderer.getContext();
    const isWebGL2 = typeof WebGL2RenderingContext !== 'undefined' && glCtx instanceof WebGL2RenderingContext;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      if (isSoftwareGl && isWebGL2) {
        const gl2 = glCtx as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl2.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl2.deleteSync(sync);
            return;
          }
          if (!sync || gl2.getSyncParameter(sync, gl2.SYNC_STATUS) === gl2.SIGNALED) {
            if (sync) gl2.deleteSync(sync);
            timerId = window.setTimeout(cb, 80);
          } else {
            timerId = window.setTimeout(poll, 16);
          }
        };
        timerId = window.setTimeout(poll, 16);
      } else {
        rafId = requestAnimationFrame(cb);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (playingRef.current) {
        elapsedSim += dt;
      }

      // Smoothly damp explode parameter
      dampedExplode = THREE.MathUtils.damp(dampedExplode, explodeRef.current, 6, dt);

      // Smooth camera preset transition
      if (presetGoalRef.current) {
        const g = presetGoalRef.current;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, g.pos.x, 5.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, g.pos.y, 5.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, g.pos.z, 5.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, g.target.x, 5.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, g.target.y, 5.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, g.target.z, 5.5, dt);
        if (camera.position.distanceTo(g.pos) < 0.04) {
          presetGoalRef.current = null;
        }
      }

      controls.update();

      const activeMode = modeRef.current;
      networkGroup.visible = activeMode === 'network';
      tensorGroup.visible = activeMode === 'tensor';
      agentGroup.visible = activeMode === 'agent';

      if (activeMode === 'network') {
        const spread = 1 + dampedExplode * 0.65;
        for (let i = 0; i < layerInfos.length; i++) {
          layerInfos[i].group.position.x = layerInfos[i].baseX * spread;
        }

        const dirSign = directionRef.current === 'backward' ? -1 : 1;
        pulseMat.color.copy(dirSign < 0 ? _amber : _azure);

        for (let i = 0; i < pulsePaths.length; i++) {
          const pp = pulsePaths[i];
          const uRaw = computeNeuralPulseCoord(elapsedSim * dirSign, pp.offset, pp.speed);
          pp.curve.getPointAt(uRaw, _vec3);
          _vec3.x *= spread;
          const s = 0.8 + Math.sin(uRaw * Math.PI) * 0.45;
          _scale.set(s, s, s);
          _mat4.compose(_vec3, _quat, _scale);
          pulseInstances.setMatrixAt(i, _mat4);
        }
        pulseInstances.instanceMatrix.needsUpdate = true;
        networkGroup.position.y = 0.25 + Math.sin(elapsedSim * 0.9) * 0.08;
      } else if (activeMode === 'tensor') {
        const step = 0.78 + dampedExplode * 0.62;
        const activeSlice = tensorSliceRef.current;

        for (let i = 0; i < voxelMeta.length; i++) {
          const vm = voxelMeta[i];
          const isHighlighted = activeSlice === -1 || vm.slice === activeSlice;
          _vec3.set(vm.bx * step, vm.by * step + 0.15, vm.bz * step);
          const pulse = isHighlighted ? 1 + Math.sin(elapsedSim * 1.8 + vm.colorPhase * 6) * 0.045 : 0.68;
          _scale.set(pulse, pulse, pulse);
          _mat4.compose(_vec3, _quat, _scale);
          voxelMesh.setMatrixAt(i, _mat4);

          if (!isHighlighted) {
            _color.copy(_dimSlate);
          } else if (vm.slice === 0) {
            _color.copy(_emerald);
          } else if (vm.slice === 1) {
            _color.copy(_azure);
          } else {
            _color.copy(_amber);
          }
          voxelMesh.setColorAt(i, _color);
        }
        voxelMesh.instanceMatrix.needsUpdate = true;
        if (voxelMesh.instanceColor) voxelMesh.instanceColor.needsUpdate = true;
        tensorGroup.rotation.y = elapsedSim * 0.22;
      } else if (activeMode === 'agent') {
        coreGyro.rotation.y = elapsedSim * 1.15;
        coreGyro.rotation.x = Math.sin(elapsedSim * 0.8) * 0.35;
        coreCrown.rotation.z = elapsedSim * 0.6;
        gyroRingA.rotation.z = elapsedSim * 0.25;
        gyroRingB.rotation.z = -elapsedSim * 0.18;
        satOrbitGroup.rotation.y = elapsedSim * 0.48;
        const r = 2.15 + dampedExplode * 0.75;
        satPods.forEach((pod, s) => {
          const angle = (s * Math.PI) / 2;
          pod.position.set(Math.cos(angle) * r, 0.35 + Math.sin(elapsedSim * 1.6 + s * 1.5) * 0.26, Math.sin(angle) * r);
          pod.lookAt(0, 0.35, 0);
        });
      }

      renderer.render(scene, camera);
      afterDraw(tick);
    };

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelPresetGoal);
      controls.dispose();
      tubeGeoList.forEach((g) => g.dispose());
      disposeObjectTree(scene);
      floorTex.dispose();
      metalBump.dispose();
      envTarget.texture.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      data-testid="three-scene"
      data-mode={mode}
      className={`rounded-2xl border border-[#222E3E] bg-[#0B0F14] overflow-hidden select-none ${className}`}
    >
      {/* Isolated WebGL viewport wrapper — zero overlays covering the bottom or center */}
      <div className="relative">
        <div
          ref={mountRef}
          className={`w-full ${compact ? 'h-[310px] sm:h-[360px]' : 'h-[380px] sm:h-[440px]'}`}
        />

        {webglError && (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center bg-[#0B0F14]/95 text-sm text-[#9BA7B6]">
            {webglError}
          </div>
        )}

        {/* Subtle corner label — NO backdrop-blur over WebGL */}
        <div
          className={`pointer-events-none absolute top-3.5 px-3 py-1.5 rounded-lg bg-[#0B0F14]/90 border border-[#222E3E] flex items-center gap-2 text-xs ${
            isEn ? 'left-3.5' : 'right-3.5'
          }`}
        >
          <span className="font-mono text-[#F0A500] font-semibold">3D LAB</span>
          <span className="text-[#6E7B8B]">·</span>
          <span className="text-[#E6EDF3] font-medium">
            {isEn
              ? MODE_META.find((m) => m.id === mode)?.labelEn
              : MODE_META.find((m) => m.id === mode)?.labelAr}
          </span>
        </div>
      </div>

      {/* Collapsible control bar placed BELOW canvas so the 3D model is never obscured */}
      <div className="border-t border-[#222E3E] bg-[#0E141C]">
        <div className="px-3.5 py-2 flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-[#6E7B8B]" dir="ltr">
            Drag to orbit · Scroll to zoom · R reset
          </span>
          <button
            type="button"
            onClick={() => setDockOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#161F2C] border border-[#2A384B] text-[11px] text-[#E6EDF3] hover:border-[#F0A500]/60 cursor-pointer whitespace-nowrap"
            aria-expanded={dockOpen}
          >
            {dockOpen ? <ChevronUp className="w-3.5 h-3.5 text-[#F0A500]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#38BDF8]" />}
            <span>
              {dockOpen
                ? isEn ? 'Hide Controls' : 'إخفاء التحكم'
                : isEn ? 'Show 3D Controls' : 'إظهار التحكم ثلاثي الأبعاد'}
            </span>
          </button>
        </div>

        {dockOpen && (
          <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#222E3E]/80 space-y-2.5">
            {/* Row 1: Mode switcher + Play/Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {MODE_META.map((m) => {
                  const Icon = m.icon;
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMode(m.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#F0A500] text-[#0B0F14]'
                          : 'bg-[#161F2C] text-[#9BA7B6] hover:text-[#E6EDF3] border border-[#222E3E]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{isEn ? m.labelEn : m.labelAr}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlaying((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#2E3D52] bg-[#161F2C] text-xs text-[#E6EDF3] hover:border-[#38BDF8] cursor-pointer whitespace-nowrap"
                  aria-label={
                    playing
                      ? isEn ? 'Pause animation' : 'إيقاف مؤقت'
                      : isEn ? 'Play animation' : 'تشغيل الحركة'
                  }
                >
                  {playing ? <Pause className="w-3.5 h-3.5 text-[#38BDF8]" /> : <Play className="w-3.5 h-3.5 text-[#34D399]" />}
                  <span>
                    {playing
                      ? isEn ? 'Pause' : 'إيقاف'
                      : isEn ? 'Play' : 'تشغيل'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-lg border border-[#2E3D52] bg-[#161F2C] text-[#9BA7B6] hover:text-[#E6EDF3] hover:border-[#F0A500] cursor-pointer"
                  aria-label={isEn ? 'Reset scene' : 'إعادة ضبط المشهد'}
                  title={isEn ? 'Reset (R)' : 'إعادة ضبط (R)'}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Row 2: Contextual control + Camera presets */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#222E3E] text-xs">
              <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[180px]">
                <label className="flex items-center gap-2 text-[#9BA7B6]">
                  <span className="whitespace-nowrap">{isEn ? 'Explode' : 'تفكيك'}</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={explode}
                    onChange={(e) => setExplode(Number(e.target.value))}
                    className="study-slider w-24 sm:w-28"
                    aria-label={isEn ? 'Layer explode distance' : 'مسافة تفكيك الطبقات'}
                  />
                </label>

                {mode === 'network' && (
                  <button
                    type="button"
                    onClick={() => setDirection((d) => (d === 'forward' ? 'backward' : 'forward'))}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap ${
                      direction === 'backward'
                        ? 'border-[#F0A500]/70 bg-[#F0A500]/15 text-[#F0A500]'
                        : 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#38BDF8]'
                    }`}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                    <span>{direction === 'forward' ? 'Forward Pass' : 'Backward (Autograd)'}</span>
                  </button>
                )}

                {mode === 'tensor' && (
                  <div className="flex items-center gap-1">
                    {[{ v: -1, l: isEn ? 'All' : 'الكل' }, { v: 0, l: 'S0' }, { v: 1, l: 'S1' }, { v: 2, l: 'S2' }].map((sl) => (
                      <button
                        key={sl.v}
                        type="button"
                        onClick={() => setTensorSlice(sl.v)}
                        className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${
                          tensorSlice === sl.v
                            ? 'bg-[#38BDF8] text-[#0B0F14] border-[#38BDF8] font-bold'
                            : 'bg-[#161F2C] text-[#9BA7B6] border-[#222E3E] hover:text-[#E6EDF3]'
                        }`}
                      >
                        {sl.l}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1">
                {(['iso', 'top', 'front'] as CameraPreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => applyPreset(key)}
                    className={`px-2 py-1 rounded text-[11px] cursor-pointer whitespace-nowrap border ${
                      preset === key
                        ? 'border-[#F0A500]/70 bg-[#F0A500]/15 text-[#F0A500]'
                        : 'border-[#222E3E] bg-[#161F2C] text-[#9BA7B6] hover:text-[#E6EDF3]'
                    }`}
                  >
                    {isEn ? PRESETS[key].labelEn : PRESETS[key].labelAr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
