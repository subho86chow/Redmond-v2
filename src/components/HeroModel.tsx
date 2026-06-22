import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree as useThreeFiber } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useSpring, animated } from "@react-spring/three";
import * as THREE from "three";

const { SRGBColorSpace, ACESFilmicToneMapping, MathUtils } = THREE;

const IV_BAG_URL = "/iv-model-3d.glb";
const BOTTLE_1_URL = "/medicine-bottle-1.glb";
const BOTTLE_2_URL = "/medicine-bottle-2.glb";

const IV_TILT_DEG = 25;
const IV_BAG_SIZE = 3.0;
const BOTTLE_SIZE = 1.0;
const IV_DROP_FROM_Y = 4.5;
const IV_LOAD_DURATION_MS = 1400;
const IV_SETTLE_DURATION_MS = 500;
const IV_IDLE_SPIN = -0.005;

const BOTTLE_LOAD_DURATION_MS = 700;
const BOTTLE_LOAD_DELAY_MS_1 = 300;
const BOTTLE_LOAD_DELAY_MS_2 = 600;
const BOTTLE_REST_LERP = 0.04;
const DRAG_SENSITIVITY = 0.01;

const BOTTLE_REST_TILT_LEFT = MathUtils.degToRad(-15);
const BOTTLE_REST_TILT_RIGHT = MathUtils.degToRad(40);
const BOTTLE_REST_SPIN_LEFT = MathUtils.degToRad(0);
const BOTTLE_REST_SPIN_RIGHT = MathUtils.degToRad(0);
const BOTTLE_IDLE_SPIN = 0;
const BOB_AMPLITUDE = 0.08;
const BOB_FREQ_LEFT = 0.0008;
const BOB_FREQ_RIGHT = 0.0011;
const BOB_PHASE_LEFT = 0;
const BOB_PHASE_RIGHT = Math.PI * 0.5;

const SCROLL_ROTATION_FACTOR = 0.01;
const HERO_EXIT_DISTANCE = 2.5;

useGLTF.preload(IV_BAG_URL);
useGLTF.preload(BOTTLE_1_URL);
useGLTF.preload(BOTTLE_2_URL);

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function fitToBox(obj: THREE.Object3D, targetDim: number) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  if (maxDim === 0) return;
  const scale = targetDim / maxDim;
  obj.scale.setScalar(scale);
  obj.position.sub(center.multiplyScalar(scale));
}

function setGroupOpacity(group: THREE.Object3D, opacity: number) {
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material as THREE.Material | THREE.Material[];
    const mats = Array.isArray(mat) ? mat : [mat];
    mats.forEach((m) => {
      m.transparent = true;
      m.opacity = opacity;
      m.needsUpdate = true;
    });
  });
}

function RendererConfig() {
  const gl = useThreeFiber((s) => s.gl);
  useEffect(() => {
    gl.outputColorSpace = SRGBColorSpace;
    gl.toneMapping = ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.15;
  }, [gl]);
  return null;
}

const MOBILE_BREAKPOINT = 768;
const MOBILE_ZOOM = 1.45;

function CameraSetup() {
  const { camera, size } = useThreeFiber((s) => ({
    camera: s.camera,
    size: s.size,
  }));

  useEffect(() => {
    const isMobile = size.width < MOBILE_BREAKPOINT;
    const targetZoom = isMobile ? MOBILE_ZOOM : 1.0;
    if (Math.abs(camera.zoom - targetZoom) > 0.001) {
      camera.zoom = targetZoom;
      camera.updateProjectionMatrix();
    }
  }, [camera, size.width]);

  return null;
}

interface SceneObjectProps {
  object: THREE.Object3D;
  targetSize: number;
  opacity: { get: () => number };
}

const fittedSceneRegistry = new WeakMap<THREE.Object3D, boolean>();

function SceneObject({ object, targetSize, opacity }: SceneObjectProps) {
  useFrame(() => {
    setGroupOpacity(object, opacity.get());
  });

  return (
    <primitive
      object={object}
      onUpdate={(self: THREE.Object3D) => {
        if (fittedSceneRegistry.has(self)) return;
        fitToBox(self, targetSize);
        setGroupOpacity(self, 0);
        fittedSceneRegistry.set(self, true);
      }}
    />
  );
}

interface BottleState {
  restTilt: number;
  restY: number;
  rotationX: number;
  rotationY: number;
  targetX: number;
  targetY: number;
  dragging: boolean;
  startRotationX: number;
  startRotationY: number;
}

interface BottleHandle {
  group: THREE.Group | null;
  state: BottleState;
  basePosition: readonly [number, number, number];
  exitDirection: number;
  bobPhase: number;
  bobFreq: number;
}

function IvBag() {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(IV_BAG_URL);

  const ivRestingTilt = MathUtils.degToRad(IV_TILT_DEG);
  const spinY = useRef(0);
  const settled = useRef(false);
  const settleStartedAt = useRef<number | null>(null);

  const dropSpring = useSpring({
    from: { y: IV_DROP_FROM_Y, opacity: 0 },
    to: { y: 0, opacity: 1 },
    config: { duration: IV_LOAD_DURATION_MS, easing: easeOutCubic },
    onRest: () => {
      settleStartedAt.current = performance.now();
    },
  });

  const settleSpring = useSpring({
    from: { tilt: 0 },
    to: { tilt: ivRestingTilt },
    config: { duration: IV_SETTLE_DURATION_MS, easing: easeOutCubic },
  });

  useFrame(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    if (settled.current) {
      spinY.current += IV_IDLE_SPIN;
      inner.rotation.set(0, ivRestingTilt + spinY.current, 0);
      outer.position.set(0, 0, 0);
      return;
    }

    if (settleStartedAt.current !== null) {
      const elapsed = performance.now() - settleStartedAt.current;
      if (elapsed >= IV_SETTLE_DURATION_MS) {
        settled.current = true;
      }
    }
  });

  return (
    <animated.group ref={outerRef} position-y={dropSpring.y}>
      <animated.group ref={innerRef} rotation-y={settleSpring.tilt}>
        <SceneObject object={scene} targetSize={IV_BAG_SIZE} opacity={dropSpring.opacity} />
      </animated.group>
    </animated.group>
  );
}

interface BottleProps {
  url: string;
  basePosition: readonly [number, number, number];
  exitDirection: number;
  loadDelayMs: number;
  restTilt: number;
  restY: number;
  bobPhase: number;
  bobFreq: number;
  handleRef: React.MutableRefObject<BottleHandle>;
  mobile?: boolean;
}

function Bottle({
  url,
  loadDelayMs,
  restTilt,
  restY,
  bobPhase,
  bobFreq,
  handleRef,
  mobile: _mobile = false,
}: BottleProps) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    handleRef.current.state.restTilt = restTilt;
    handleRef.current.state.restY = restY;
    handleRef.current.state.rotationX = restTilt;
    handleRef.current.state.rotationY = restY;
    handleRef.current.state.targetX = restTilt;
    handleRef.current.state.targetY = restY;
    handleRef.current.basePosition = [
      handleRef.current.basePosition[0],
      handleRef.current.basePosition[1],
      handleRef.current.basePosition[2],
    ];
    handleRef.current.exitDirection = handleRef.current.exitDirection;
    handleRef.current.bobPhase = bobPhase;
    handleRef.current.bobFreq = bobFreq;
  }, [restTilt, restY, bobPhase, bobFreq, handleRef]);

  const loadSpring = useSpring({
    from: { scale: 0.4, opacity: 0 },
    to: { scale: 1.0, opacity: 1 },
    delay: loadDelayMs,
    config: { duration: BOTTLE_LOAD_DURATION_MS, easing: easeOutCubic },
  });

  useFrame(() => {
    const g = handleRef.current.group;
    if (!g) return;
    g.scale.setScalar(loadSpring.scale.get());
  });

  return (
    <animated.group
      ref={(node: THREE.Group | null) => {
        handleRef.current.group = node;
      }}
    >
      <SceneObject object={scene} targetSize={BOTTLE_SIZE} opacity={loadSpring.opacity} />
    </animated.group>
  );
}

function Scene({ wrapperRef }: { wrapperRef: React.RefObject<HTMLDivElement | null> }) {
  const lastScrollY = useRef(typeof window !== "undefined" ? window.scrollY : 0);

  const size = useThreeFiber((s) => s.size);
  const isMobile = size.width < MOBILE_BREAKPOINT;
  const MOBILE_X_TIGHTEN = 0.6;
  const bottle1BaseX = -1.7 + (isMobile ? MOBILE_X_TIGHTEN : 0);
  const bottle2BaseX = 1.7 - (isMobile ? MOBILE_X_TIGHTEN : 0);

  const bottle1Handle = useRef<BottleHandle>({
    group: null,
    state: {
      restTilt: BOTTLE_REST_TILT_LEFT,
      restY: BOTTLE_REST_SPIN_LEFT,
      rotationX: BOTTLE_REST_TILT_LEFT,
      rotationY: BOTTLE_REST_SPIN_LEFT,
      targetX: BOTTLE_REST_TILT_LEFT,
      targetY: BOTTLE_REST_SPIN_LEFT,
      dragging: false,
      startRotationX: BOTTLE_REST_TILT_LEFT,
      startRotationY: BOTTLE_REST_SPIN_LEFT,
    },
    basePosition: [bottle1BaseX, 0.5, -0.4],
    exitDirection: -1,
    bobPhase: BOB_PHASE_LEFT,
    bobFreq: BOB_FREQ_LEFT,
  });

  const bottle2Handle = useRef<BottleHandle>({
    group: null,
    state: {
      restTilt: BOTTLE_REST_TILT_RIGHT,
      restY: BOTTLE_REST_SPIN_RIGHT,
      rotationX: BOTTLE_REST_TILT_RIGHT,
      rotationY: BOTTLE_REST_SPIN_RIGHT,
      targetX: BOTTLE_REST_TILT_RIGHT,
      targetY: BOTTLE_REST_SPIN_RIGHT,
      dragging: false,
      startRotationX: BOTTLE_REST_TILT_RIGHT,
      startRotationY: BOTTLE_REST_SPIN_RIGHT,
    },
    basePosition: [bottle2BaseX, -0.5, 0.3],
    exitDirection: 1,
    bobPhase: BOB_PHASE_RIGHT,
    bobFreq: BOB_FREQ_RIGHT,
  });

  const { camera, gl } = useThreeFiber((s) => ({
    camera: s.camera,
    gl: s.gl,
  }));
  const raycaster = useRef(new THREE.Raycaster());
  const pointerNdc = useRef(new THREE.Vector2());
  const draggingIndex = useRef<number>(-1);

  const pickBottleFromEvent = (clientX: number, clientY: number): number => {
    const rect = gl.domElement.getBoundingClientRect();
    pointerNdc.current.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.current.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.current.setFromCamera(pointerNdc.current, camera);

    const handles = [bottle1Handle.current, bottle2Handle.current];
    const proxies: THREE.Object3D[] = [];
    const indexMap: number[] = [];
    handles.forEach((h, i) => {
      if (h.group) {
        proxies.push(h.group);
        indexMap.push(i);
      }
    });
    if (proxies.length === 0) return -1;
    const hits = raycaster.current.intersectObjects(proxies, true);
    if (hits.length === 0) return -1;
    const hit = hits[0].object;
    for (let i = 0; i < proxies.length; i++) {
      let cur: THREE.Object3D | null = hit;
      while (cur) {
        if (cur === proxies[i]) return indexMap[i];
        cur = cur.parent;
      }
    }
    return -1;
  };

  useEffect(() => {
    if (!wrapperRef.current) return;
    const dom = wrapperRef.current;

    const handlePointerDown = (e: PointerEvent) => {
      const idx = pickBottleFromEvent(e.clientX, e.clientY);
      if (idx < 0) return;
      draggingIndex.current = idx;
      const handle = [bottle1Handle.current, bottle2Handle.current][idx];
      const s = handle.state;
      s.dragging = true;
      s.startRotationX = s.targetX;
      s.startRotationY = s.targetY;
      try {
        dom.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      dom.style.cursor = "grabbing";
      e.preventDefault();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (draggingIndex.current < 0) {
        const idx = pickBottleFromEvent(e.clientX, e.clientY);
        dom.style.cursor = idx >= 0 ? "grab" : "default";
        return;
      }
      const dx = e.movementX;
      const dy = e.movementY;
      const handle = [bottle1Handle.current, bottle2Handle.current][draggingIndex.current];
      const s = handle.state;
      s.targetY = s.startRotationY + dx * DRAG_SENSITIVITY * 5;
      s.targetX = s.startRotationX + dy * DRAG_SENSITIVITY * 5;
      s.rotationY = s.targetY;
      s.rotationX = s.targetX;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (draggingIndex.current < 0) return;
      try {
        if (dom.hasPointerCapture(e.pointerId)) {
          dom.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
      const handle = [bottle1Handle.current, bottle2Handle.current][draggingIndex.current];
      const s = handle.state;
      s.dragging = false;
      s.targetX = s.restTilt;
      s.targetY = s.restY;
      draggingIndex.current = -1;
      dom.style.cursor = "default";
    };

    const handlePointerLeave = () => {
      if (draggingIndex.current < 0) {
        dom.style.cursor = "default";
      }
    };

    dom.addEventListener("pointerdown", handlePointerDown);
    dom.addEventListener("pointermove", handlePointerMove);
    dom.addEventListener("pointerup", handlePointerUp);
    dom.addEventListener("pointercancel", handlePointerUp);
    dom.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      dom.removeEventListener("pointerdown", handlePointerDown);
      dom.removeEventListener("pointermove", handlePointerMove);
      dom.removeEventListener("pointerup", handlePointerUp);
      dom.removeEventListener("pointercancel", handlePointerUp);
      dom.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [wrapperRef, camera, gl]);

  useFrame(() => {
    const scrollY = window.scrollY;
    const scrollDelta = scrollY - lastScrollY.current;
    lastScrollY.current = scrollY;
    const scrollRotationDelta = scrollDelta * SCROLL_ROTATION_FACTOR;

    const heroProgress = Math.min(1, Math.max(0, scrollY / window.innerHeight));

    const now = performance.now();

    const handles = [bottle1Handle.current, bottle2Handle.current];
    handles.forEach((handle) => {
      const g = handle.group;
      if (!g) return;
      const s = handle.state;

      if (!s.dragging) {
        s.rotationX += (s.targetX - s.rotationX) * BOTTLE_REST_LERP;
        s.rotationY += (s.targetY - s.rotationY) * BOTTLE_REST_LERP;
        s.targetX = s.restTilt;
        s.targetY = s.restY;
      }

      const bobOffset = Math.sin(now * handle.bobFreq + handle.bobPhase) * BOB_AMPLITUDE;
      g.position.x =
        handle.basePosition[0] + handle.exitDirection * heroProgress * HERO_EXIT_DISTANCE;
      g.position.y = handle.basePosition[1] + bobOffset;
      g.position.z = handle.basePosition[2];

      if (!s.dragging) {
        s.rotationY += scrollRotationDelta + BOTTLE_IDLE_SPIN;
      }

      g.rotation.x = s.rotationX;
      g.rotation.y = s.rotationY;
    });
  });

  return (
    <>
      <IvBag />
      <Bottle
        url={BOTTLE_1_URL}
        basePosition={[bottle1BaseX, 0.5, -0.4]}
        exitDirection={-1}
        loadDelayMs={BOTTLE_LOAD_DELAY_MS_1}
        restTilt={BOTTLE_REST_TILT_LEFT}
        restY={BOTTLE_REST_SPIN_LEFT}
        bobPhase={BOB_PHASE_LEFT}
        bobFreq={BOB_FREQ_LEFT}
        handleRef={bottle1Handle}
        mobile={isMobile}
      />
      <Bottle
        url={BOTTLE_2_URL}
        basePosition={[bottle2BaseX, -0.5, 0.3]}
        exitDirection={1}
        loadDelayMs={BOTTLE_LOAD_DELAY_MS_2}
        restTilt={BOTTLE_REST_TILT_RIGHT}
        restY={BOTTLE_REST_SPIN_RIGHT}
        bobPhase={BOB_PHASE_RIGHT}
        bobFreq={BOB_FREQ_RIGHT}
        handleRef={bottle2Handle}
        mobile={isMobile}
      />
    </>
  );
}

interface HeroModelProps {
  className?: string;
}

export default function HeroModel({ className }: HeroModelProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      ref={wrapperRef}
      className={className ?? "relative w-full h-full"}
      style={{ touchAction: "pan-y" }}
    >
      {hasError ? (
        <img
          src="/hero.png"
          alt="Red Monk Wellness"
          className="w-full h-full object-contain"
        />
      ) : (
        <Canvas
          camera={{ position: [0, 0.4, 8.0], fov: 38 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onError={() => setHasError(true)}
        >
          <RendererConfig />
          <CameraSetup />
          <ambientLight intensity={0.35} />
          <directionalLight position={[5, 6, 4]} intensity={2.6} color="#fff1e0" />
          <directionalLight position={[-5, 3, 3]} intensity={1.1} color="#b8d4ff" />
          <directionalLight position={[0, 4, -6]} intensity={2.0} color="#ffffff" />
          <Scene wrapperRef={wrapperRef} />
        </Canvas>
      )}
    </div>
  );
}
