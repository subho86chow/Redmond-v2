import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface HeroModelProps {
  className?: string;
}

const PIXEL_RATIO_CAP = 2;

const IV_TILT_DEG = 0;
const IV_BAG_SIZE = 3.4;
const BOTTLE_SIZE = 1.0;
const CAMERA_Z = 8.0;
const CAMERA_FOV = 38;
const IV_LOAD_DURATION_MS = 1400;
const IV_DROP_FROM_Y = 4.5;
const IV_SETTLE_DURATION_MS = 500;
const IV_IDLE_SPIN = -0.005;

const BOTTLE_LOAD_DURATION_MS = 700;
const BOTTLE_LOAD_DELAY_MS_1 = 300;
const BOTTLE_LOAD_DELAY_MS_2 = 600;
const BOTTLE_REST_LERP = 0.04;
const DRAG_SENSITIVITY = 0.01;

const BOTTLE_REST_TILT_LEFT = THREE.MathUtils.degToRad(-15);
const BOTTLE_REST_TILT_RIGHT = THREE.MathUtils.degToRad(40);
const BOTTLE_REST_SPIN_LEFT = THREE.MathUtils.degToRad(0);
const BOTTLE_REST_SPIN_RIGHT = THREE.MathUtils.degToRad(0);
const BOTTLE_IDLE_SPIN = 0;
const BOB_AMPLITUDE = 0.08;
const BOB_FREQ_LEFT = 0.0008;
const BOB_FREQ_RIGHT = 0.0011;
const BOB_PHASE_LEFT = 0;
const BOB_PHASE_RIGHT = Math.PI * 0.5;

const SCROLL_ROTATION_FACTOR = 0.01;
const HERO_EXIT_DISTANCE = 2.5;

interface BottleSlot {
  url: string;
  basePosition: THREE.Vector3;
  exitDirection: number;
  loadDelayMs: number;
  group: THREE.Group | null;
  proxy: THREE.Mesh | null;
  loadStartedAt: number | null;
  loaded: boolean;
  rotationX: number;
  rotationY: number;
  restTilt: number;
  restY: number;
  targetX: number;
  targetY: number;
  bobPhase: number;
  bobFreq: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export default function HeroModel({ className }: HeroModelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0.4, CAMERA_Z);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, PIXEL_RATIO_CAP));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    container.style.touchAction = "none";

    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.6);
    keyLight.position.set(5, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb8d4ff, 1.1);
    fillLight.position.set(-5, 3, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.0);
    rimLight.position.set(0, 4, -6);
    scene.add(rimLight);

    const loader = new GLTFLoader();
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    let ivPivot: THREE.Group | null = null;
    let ivLoadStartedAt: number | null = null;
    let ivSettleStartedAt: number | null = null;
    let ivSettleComplete = false;
    let ivMaterials: THREE.Material[] = [];
    const ivRestingTilt = THREE.MathUtils.degToRad(IV_TILT_DEG);
    const ivRestingPosition = new THREE.Vector3(0, 0, 0);
    let ivSpinY = 0;

    let lastScrollY = window.scrollY;

    const bottles: BottleSlot[] = [
      {
        url: "/medicine-bottle-1.glb",
        basePosition: new THREE.Vector3(-1.7, 0.5, -0.4),
        exitDirection: -1,
        loadDelayMs: BOTTLE_LOAD_DELAY_MS_1,
        group: null,
        proxy: null,
        loadStartedAt: null,
        loaded: false,
        rotationX: 0,
        rotationY: 0,
        restTilt: BOTTLE_REST_TILT_LEFT,
        restY: BOTTLE_REST_SPIN_LEFT,
        targetX: 0,
        targetY: 0,
        bobPhase: BOB_PHASE_LEFT,
        bobFreq: BOB_FREQ_LEFT,
      },
      {
        url: "/medicine-bottle-2.glb",
        basePosition: new THREE.Vector3(1.7, -0.5, 0.3),
        exitDirection: 1,
        loadDelayMs: BOTTLE_LOAD_DELAY_MS_2,
        group: null,
        proxy: null,
        loadStartedAt: null,
        loaded: false,
        rotationX: 0,
        rotationY: 0,
        restTilt: BOTTLE_REST_TILT_RIGHT,
        restY: BOTTLE_REST_SPIN_RIGHT,
        targetX: 0,
        targetY: 0,
        bobPhase: BOB_PHASE_RIGHT,
        bobFreq: BOB_FREQ_RIGHT,
      },
    ];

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

    function fitToBox(
      obj: THREE.Object3D,
      targetDim: number,
    ): { scaled: boolean } {
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      if (maxDim === 0) return { scaled: false };
      const scale = targetDim / maxDim;
      obj.scale.setScalar(scale);
      obj.position.sub(center.multiplyScalar(scale));
      return { scaled: true };
    }

    const PROXY_INFLATE = 1.6;

    function createProxy(box: THREE.Box3): THREE.Mesh {
      const size = box.getSize(new THREE.Vector3());
      const geom = new THREE.BoxGeometry(
        size.x * PROXY_INFLATE,
        size.y * PROXY_INFLATE,
        size.z * PROXY_INFLATE,
      );
      const mat = new THREE.MeshBasicMaterial({ visible: false });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData.isProxy = true;
      return mesh;
    }

    function loadBottle(slot: BottleSlot) {
      loader.load(
        slot.url,
        (gltf) => {
          const group = gltf.scene;
          fitToBox(group, BOTTLE_SIZE);

          const bottleMaterials: THREE.Material[] = [];
          group.traverse((obj) => {
            const mesh = obj as THREE.Mesh;
            if (mesh.isMesh && mesh.material) {
              const mats = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];
              mats.forEach((m) => bottleMaterials.push(m));
            }
          });
          bottleMaterials.forEach((m) => {
            m.transparent = true;
            m.opacity = 0;
            m.needsUpdate = true;
          });

          const holder = new THREE.Group();
          holder.add(group);
          holder.position.copy(slot.basePosition);
          holder.scale.setScalar(0.4);
          scene.add(holder);

          slot.group = holder;

          const innerWorldBox = new THREE.Box3().setFromObject(group);
          const proxy = createProxy(innerWorldBox);
          proxy.position.copy(slot.basePosition);
          proxy.userData.bottleIndex = bottles.indexOf(slot);
          scene.add(proxy);
          slot.proxy = proxy;

          slot.loaded = true;
          slot.loadStartedAt = performance.now();
        },
        undefined,
        () => {
          slot.loaded = false;
        },
      );
    }

    function updateBottleAnimation(
      slot: BottleSlot,
      nowMs: number,
      scrollRotationDelta: number,
      heroProgress: number,
    ) {
      if (!slot.loaded || !slot.group || slot.loadStartedAt === null) return;

      const elapsed = nowMs - slot.loadStartedAt - slot.loadDelayMs;
      if (elapsed < 0) {
        slot.group.scale.setScalar(0.4);
        setGroupOpacity(slot.group, 0);
        return;
      }

      const loadProgress = Math.min(
        1,
        elapsed / BOTTLE_LOAD_DURATION_MS,
      );
      const eased = easeOutCubic(loadProgress);
      const scale = 0.4 + 0.6 * eased;
      slot.group.scale.setScalar(scale);
      setGroupOpacity(slot.group, eased);

      slot.group.position.x =
        slot.basePosition.x + slot.exitDirection * heroProgress * HERO_EXIT_DISTANCE;

      const bobOffset =
        Math.sin(nowMs * slot.bobFreq + slot.bobPhase) * BOB_AMPLITUDE;
      slot.group.position.y = slot.basePosition.y + bobOffset;

      const isDragging = dragState.index === bottles.indexOf(slot);
      if (!isDragging) {
        slot.rotationX += (slot.targetX - slot.rotationX) * BOTTLE_REST_LERP;
        slot.rotationY += (slot.targetY - slot.rotationY) * BOTTLE_REST_LERP;
        slot.targetX = slot.restTilt;
        slot.targetY = slot.restY;
        slot.rotationY += scrollRotationDelta + BOTTLE_IDLE_SPIN;
      }
      slot.group.rotation.x = slot.rotationX;
      slot.group.rotation.y = slot.rotationY;

      if (slot.proxy) {
        slot.proxy.position.copy(slot.group.position);
        slot.proxy.quaternion.copy(slot.group.quaternion);
      }
    }

    loader.load(
      "/iv-model-3d.glb",
      (gltf) => {
        const model = gltf.scene;
        fitToBox(model, IV_BAG_SIZE);

        model.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && mesh.material) {
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            mats.forEach((m) => {
              m.transparent = true;
              m.opacity = 0;
              ivMaterials.push(m);
            });
          }
        });

        const pivot = new THREE.Group();
        pivot.add(model);
        pivot.rotation.y = 0;
        pivot.position.y = IV_DROP_FROM_Y;
        scene.add(pivot);
        ivPivot = pivot;
        ivLoadStartedAt = performance.now();
        setIsReady(true);

        bottles.forEach(loadBottle);
      },
      undefined,
      () => {
        setHasError(true);
      },
    );

    function updateIvAnimation(nowMs: number) {
      if (!ivPivot || ivLoadStartedAt === null) return;

      if (ivSettleComplete) {
        ivSpinY += IV_IDLE_SPIN;
        ivPivot.rotation.set(0, ivRestingTilt + ivSpinY, 0);
        ivPivot.position.copy(ivRestingPosition);
        return;
      }

      const elapsed = nowMs - ivLoadStartedAt;
      const progress = Math.min(1, elapsed / IV_LOAD_DURATION_MS);
      const eased = easeOutCubic(progress);
      ivPivot.position.y = IV_DROP_FROM_Y * (1 - eased);
      ivMaterials.forEach((m) => {
        m.opacity = eased;
      });
      if (progress >= 1 && ivSettleStartedAt === null) {
        ivSettleStartedAt = nowMs;
      }
      if (ivSettleStartedAt !== null && !ivSettleComplete) {
        const settleProgress = Math.min(
          1,
          (nowMs - ivSettleStartedAt) / IV_SETTLE_DURATION_MS,
        );
        const settleEased = easeOutCubic(settleProgress);
        ivPivot.rotation.y = ivRestingTilt * settleEased;
        if (settleProgress >= 1) ivSettleComplete = true;
      }
    }

    function getHoveredBottleIndex(clientX: number, clientY: number): number {
      const c = container;
      if (!c) return -1;
      const rect = c.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const proxies = bottles
        .map((b) => b.proxy)
        .filter((p): p is THREE.Mesh => p !== null);
      const hits = raycaster.intersectObjects(proxies, false);
      if (hits.length === 0) return -1;
      const hit = hits[0];
      const idx = hit.object.userData.bottleIndex;
      return typeof idx === "number" ? idx : -1;
    }

    const dragState = {
      index: -1,
      startX: 0,
      startY: 0,
      startRotX: 0,
      startRotY: 0,
      pointerId: -1,
    };

    let pendingPointerMove: { x: number; y: number } | null = null;
    let pointerMoveRafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (dragState.index >= 0) {
        if (pendingPointerMove === null) {
          pendingPointerMove = { x: e.clientX, y: e.clientY };
          pointerMoveRafId = requestAnimationFrame(processPendingPointerMove);
        } else {
          pendingPointerMove.x = e.clientX;
          pendingPointerMove.y = e.clientY;
        }
        return;
      }

      const idx = getHoveredBottleIndex(e.clientX, e.clientY);
      container.style.cursor = idx >= 0 ? "grab" : "default";
    };

    function processPendingPointerMove() {
      pointerMoveRafId = 0;
      if (!pendingPointerMove || dragState.index < 0) return;
      const slot = bottles[dragState.index];
      if (!slot) return;
      const dx = pendingPointerMove.x - dragState.startX;
      const dy = pendingPointerMove.y - dragState.startY;
      slot.targetY = dragState.startRotY + dx * DRAG_SENSITIVITY;
      slot.targetX = dragState.startRotX + dy * DRAG_SENSITIVITY;
      slot.rotationY = slot.targetY;
      slot.rotationX = slot.targetX;
      if (container) container.style.cursor = "grabbing";
      pendingPointerMove = null;
    }

    const handlePointerDown = (e: PointerEvent) => {
      const idx = getHoveredBottleIndex(e.clientX, e.clientY);
      if (idx < 0) return;
      const slot = bottles[idx];
      if (!slot || !slot.loaded) return;
      dragState.index = idx;
      dragState.startX = e.clientX;
      dragState.startY = e.clientY;
      dragState.startRotX = slot.rotationX;
      dragState.startRotY = slot.rotationY;
      dragState.pointerId = e.pointerId;
      try {
        container.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      container.style.cursor = "grabbing";
      e.preventDefault();
    };

    const handlePointerUp = (_e: PointerEvent) => {
      if (dragState.index < 0) return;
      try {
        if (container.hasPointerCapture(dragState.pointerId)) {
          container.releasePointerCapture(dragState.pointerId);
        }
      } catch {
        // ignore
      }
      const slot = bottles[dragState.index];
      dragState.index = -1;
      container.style.cursor = "default";
      if (slot) {
        slot.targetX = slot.restTilt;
        slot.targetY = slot.restY;
      }
      if (pendingPointerMove) {
        pendingPointerMove = null;
        if (pointerMoveRafId) {
          cancelAnimationFrame(pointerMoveRafId);
          pointerMoveRafId = 0;
        }
      }
    };

    const handlePointerLeave = () => {
      if (dragState.index >= 0) return;
      container.style.cursor = "default";
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointerup", handlePointerUp);
    container.addEventListener("pointercancel", handlePointerUp);
    container.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const nowMs = performance.now();

      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      const scrollRotationDelta = scrollDelta * SCROLL_ROTATION_FACTOR;

      const heroProgress = Math.min(
        1,
        Math.max(0, currentScrollY / window.innerHeight),
      );

      if (ivPivot) {
        updateIvAnimation(nowMs);
      }

      bottles.forEach((slot) =>
        updateBottleAnimation(slot, nowMs, scrollRotationDelta, heroProgress),
      );

      renderer.render(scene, camera);
    };
    tick();

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      if (pointerMoveRafId) cancelAnimationFrame(pointerMoveRafId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointercancel", handlePointerUp);
      container.removeEventListener("pointerleave", handlePointerLeave);
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as
          | THREE.Material
          | THREE.Material[]
          | undefined;
        if (mat) {
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className ?? "relative w-full h-full"}
      aria-hidden={!isReady}
      role={hasError ? "presentation" : undefined}
    />
  );
}