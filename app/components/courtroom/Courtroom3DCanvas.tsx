"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { CameraPreset } from "@/app/types/case";
import {
  createConstitutionCoverTexture,
  createDrapedFlag,
  createDustSpriteTexture,
  createFlutedColumn,
  createFramedPortrait,
  createIndianFlagTexture,
  createLawBookshelfTexture,
  createMarbleTexture,
  createPottedPalm,
  createJudgeChair,
  createWallSconce,
  createWoodMaps,
} from "./threeHelpers";
import {
  animateCourtroomCharacters,
  loadAndPopulateCourtroomCharacters,
  type AnimatedCharacter,
} from "./threeCharacters";

interface Courtroom3DCanvasProps {
  preset: CameraPreset;
  heroMode?: boolean;
  paused?: boolean;
}

const PRESET_VECTORS: Record<
  CameraPreset,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  hall: { pos: [0, 2.9, 8.9], look: [0, 1.38, -2.8] },
  bench: { pos: [0, 2.55, 0.9], look: [0, 2.15, -4.6] },
  podium: { pos: [1.48, 1.92, -2.15], look: [-0.08, 1.48, -0.92] },
  petitioner: { pos: [-4.55, 1.85, 0.15], look: [-2.55, 1.18, 1.75] },
  state: { pos: [4.55, 1.85, 0.15], look: [2.55, 1.18, 1.75] },
  constitution: { pos: [2.75, 1.55, 2.22], look: [2.25, 0.96, 1.24] },
};

export function Courtroom3DCanvas({
  preset,
  heroMode = false,
  paused = false,
}: Courtroom3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [castLoaded, setCastLoaded] = useState(false);

  const cameraGoalRef = useRef(new THREE.Vector3(...PRESET_VECTORS.hall.pos));
  const targetGoalRef = useRef(new THREE.Vector3(...PRESET_VECTORS.hall.look));
  const transitioningRef = useRef(false);
  const userInteractedRef = useRef(false);
  const pausedRef = useRef(paused);
  const onResizeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) {
      onResizeRef.current?.();
    }
  }, [paused]);

  useEffect(() => {
    const next = PRESET_VECTORS[preset];
    cameraGoalRef.current.set(...next.pos);
    targetGoalRef.current.set(...next.look);
    transitioningRef.current = true;
    if (preset === "hall") {
      userInteractedRef.current = false;
    }
  }, [preset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const frame = window.requestAnimationFrame(() => setWebglError(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x12100e);
    scene.fog = new THREE.FogExp2(0x12100e, 0.02);

    // Subtle Studio Reflection Environment for Mahogany Clearcoat & Antique Gold
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.42;

    const initialFov = w < 640 ? 60 : heroMode ? 48 : 50;
    const camera = new THREE.PerspectiveCamera(initialFov, w / h, 0.1, 65);
    camera.position.copy(cameraGoalRef.current);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.copy(targetGoalRef.current);
    controls.minDistance = 2.1;
    controls.maxDistance = 14.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.enablePan = true;

    const onControlStart = () => {
      transitioningRef.current = false;
      userInteractedRef.current = true;
    };
    controls.addEventListener("start", onControlStart);

    // Load External High-Resolution Textures
    const loader = new THREE.TextureLoader();
    const loadTex = (url: string, rx = 1, ry = 1) => {
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      if (rx !== 1 || ry !== 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(rx, ry);
      }
      return tex;
    };

    const mahoganyWallTex = loadTex("/images/textures/mahogany-panel.jpg", 2, 1);
    const ashokaEmblemTex = loadTex("/images/textures/ashoka-emblem.jpg");
    const ambedkarTex = loadTex("/images/textures/ambedkar-portrait.jpg");
    const gandhiTex = loadTex("/images/textures/gandhi-portrait.jpg");

    const woodMaps = createWoodMaps(3, 1);
    const floorMaps = createWoodMaps(5, 7);
    const marbleTex = createMarbleTexture(2, 2);
    const bookshelfTex = createLawBookshelfTexture();
    bookshelfTex.repeat.set(3, 1);
    const flagTex = createIndianFlagTexture();
    const constitutionTex = createConstitutionCoverTexture();

    // Fast Physically Calibrated Standard Materials (avoids heavy multi-lobe clearcoat/transmission shader stalls)
    const mahoganyWallMat = new THREE.MeshStandardMaterial({
      map: mahoganyWallTex,
      roughness: 0.42,
      metalness: 0.05,
    });
    const mahoganyMat = new THREE.MeshStandardMaterial({
      map: woodMaps.map,
      roughnessMap: woodMaps.roughnessMap,
      roughness: 0.4,
      metalness: 0.05,
    });
    const darkMahoganyMat = new THREE.MeshStandardMaterial({
      color: 0x3b1b0e,
      roughnessMap: woodMaps.roughnessMap,
      roughness: 0.45,
      metalness: 0.05,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      roughnessMap: floorMaps.roughnessMap,
      roughness: 0.36,
      metalness: 0.04,
    });
    const marbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.45,
      metalness: 0.04,
    });
    const marbleTrimMat = new THREE.MeshStandardMaterial({
      color: 0xdccab0,
      roughness: 0.38,
    });
    const burgundyLeather = new THREE.MeshStandardMaterial({
      color: 0x5d1720,
      roughness: 0.44,
      metalness: 0.05,
    });
    const blackLeather = new THREE.MeshStandardMaterial({
      color: 0x17181c,
      roughness: 0.42,
      metalness: 0.06,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd9ad52,
      metalness: 0.85,
      roughness: 0.26,
    });
    const bookshelfMat = new THREE.MeshStandardMaterial({
      map: bookshelfTex,
      roughness: 0.72,
    });

    const addBox = (
      bw: number,
      bh: number,
      bd: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      cast = true
    ) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
      m.position.set(x, y, z);
      m.castShadow = cast;
      m.receiveShadow = true;
      scene.add(m);
      return m;
    };

    // 1. Floor & Warm Marble Inlay Border
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 28), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = 1.5;
    floor.receiveShadow = true;
    scene.add(floor);

    const marbleCenterFloor = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 12.5), marbleMat);
    marbleCenterFloor.rotation.x = -Math.PI / 2;
    marbleCenterFloor.position.set(0, 0.008, 2.2);
    marbleCenterFloor.receiveShadow = true;
    scene.add(marbleCenterFloor);

    // 2. Curved / Recessed Rear Mahogany Rotunda Wall + Entablature Cornice
    addBox(9.2, 6.2, 0.35, 0, 3.1, -6.5, mahoganyWallMat);
    addBox(18.5, 0.55, 0.7, 0, 6.45, -6.15, marbleMat);
    addBox(18.5, 0.22, 0.88, 0, 6.82, -6.05, marbleTrimMat);

    // Classical Marble Piers Left & Right
    for (const side of [-1, 1]) {
      addBox(3.4, 6.2, 0.52, side * 6.45, 3.1, -6.15, marbleMat);
      // Lower Mahogany Dado & Bookshelf Wings
      addBox(4.2, 3.0, 0.32, side * 7.2, 1.5, -5.82, bookshelfMat);
      addBox(0.32, 3.1, 15.0, side * 9.1, 1.55, 1.4, bookshelfMat);
      addBox(0.35, 3.3, 15.0, side * 9.25, 4.75, 1.4, marbleMat);
    }

    // 4 Fluted Classical Marble Columns
    for (const cx of [-4.15, -3.45, 3.45, 4.15]) {
      const col = createFlutedColumn(
        cx === -3.45 || cx === 3.45 ? 0.31 : 0.26,
        cx === -3.45 || cx === 3.45 ? 0.36 : 0.3,
        6.18,
        marbleMat,
        marbleTrimMat
      );
      col.position.set(cx, 0, cx === -3.45 || cx === 3.45 ? -5.65 : -5.95);
      scene.add(col);
    }

    // 3. Sculpted Gilded Ashoka Lion Capital & "सत्यमेव जयते" Centerpiece
    const emblemBacking = new THREE.Mesh(
      new THREE.BoxGeometry(3.25, 3.25, 0.14),
      new THREE.MeshStandardMaterial({
        map: ashokaEmblemTex,
        roughness: 0.34,
        metalness: 0.22,
      })
    );
    emblemBacking.position.set(0, 4.35, -6.26);
    emblemBacking.receiveShadow = true;
    scene.add(emblemBacking);

    // 4. Twin Draped Indian National Flags Flanking Centerpiece
    for (const side of [-1, 1] as const) {
      const flag = createDrapedFlag(flagTex, darkMahoganyMat, goldMat, side);
      flag.position.set(side * 2.15, 0.52, -5.35);
      scene.add(flag);
    }

    // 5. Framed Portraits of Dr. B.R. Ambedkar (Left) & Mahatma Gandhi (Right)
    const ambedkarPortrait = createFramedPortrait(ambedkarTex, darkMahoganyMat, goldMat);
    ambedkarPortrait.position.set(-6.45, 4.35, -5.82);
    ambedkarPortrait.rotation.y = 0.14;
    scene.add(ambedkarPortrait);

    const gandhiPortrait = createFramedPortrait(gandhiTex, darkMahoganyMat, goldMat);
    gandhiPortrait.position.set(6.45, 4.35, -5.82);
    gandhiPortrait.rotation.y = -0.14;
    scene.add(gandhiPortrait);

    // 6. Glowing Brass Wall Sconces with Fast Additive Halo Sprites (replaces heavy UnrealBloomPass)
    const sconceHaloTex = createDustSpriteTexture();
    const sconceHaloMat = new THREE.SpriteMaterial({
      map: sconceHaloTex,
      color: 0xffcf7d,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (const sx of [-7.7, -5.1, 5.1, 7.7]) {
      const sconce = createWallSconce(goldMat);
      sconce.position.set(sx, 4.1, -5.85);
      scene.add(sconce);

      const halo = new THREE.Sprite(sconceHaloMat);
      halo.position.set(sx, 4.24, -5.66);
      halo.scale.set(0.95, 0.95, 1);
      scene.add(halo);

      const pLight = new THREE.PointLight(0xffb866, 2.2, 6.5, 1.7);
      pLight.position.set(sx, 4.25, -5.5);
      scene.add(pLight);
    }

    // 7. Elevated Judge Dais, Paneled Bench, Monitors, Mics & 5 Burgundy Chairs
    addBox(11.6, 0.48, 3.8, 0, 0.24, -4.15, darkMahoganyMat);
    // Main Bench Front with Recessed Molding Trim
    addBox(9.6, 1.18, 0.92, 0, 1.07, -2.75, mahoganyMat);
    addBox(9.8, 0.09, 1.14, 0, 1.7, -2.75, darkMahoganyMat);

    // Molded Trim Dividers on Bench Front
    for (let px = -4.2; px <= 4.21; px += 1.4) {
      addBox(0.12, 1.05, 0.08, px, 1.07, -2.27, darkMahoganyMat);
    }

    const monitorMat = new THREE.MeshStandardMaterial({
      color: 0x0b162a,
      emissive: 0x10284d,
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });
    const screenFrameMat = new THREE.MeshStandardMaterial({ color: 0x181a1f, roughness: 0.4 });

    for (const [idx, x] of [-3.2, -1.6, 0, 1.6, 3.2].entries()) {
      const chair = createJudgeChair(idx === 2, burgundyLeather, darkMahoganyMat, goldMat);
      chair.position.set(x, 0.48, -4.25);
      scene.add(chair);

      // Low-profile Sleek Monitor on Bench (so judges' shoulders & faces stay clearly visible)
      addBox(0.64, 0.22, 0.04, x, 1.82, -2.92, screenFrameMat);
      addBox(0.58, 0.18, 0.045, x, 1.82, -2.91, monitorMat, false);
      addBox(0.1, 0.08, 0.08, x, 1.73, -2.95, screenFrameMat);

      // Gooseneck Microphone
      const mic = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.015, 0.34, 8),
        new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.7, roughness: 0.3 })
      );
      mic.position.set(x + 0.42, 1.88, -2.55);
      mic.rotation.x = -0.35;
      scene.add(mic);
    }

    // Two Potted Areca Palms Flanking the 5-Judge Bench
    for (const side of [-1, 1]) {
      const palm = createPottedPalm(goldMat);
      palm.position.set(side * 4.45, 1.72, -2.85);
      scene.add(palm);
    }

    // 8. Foreground Balustrade & Central Advocate Podium
    for (const side of [-1, 1]) {
      addBox(3.8, 0.16, 0.2, side * 3.1, 0.1, -1.75, darkMahoganyMat);
      addBox(3.8, 0.1, 0.22, side * 3.1, 1.02, -1.75, darkMahoganyMat);
      for (let bx = 1.45; bx <= 4.7; bx += 0.46) {
        const baluster = new THREE.Mesh(
          new THREE.CylinderGeometry(0.038, 0.048, 0.85, 12),
          mahoganyMat
        );
        baluster.position.set(side * bx, 0.56, -1.75);
        baluster.castShadow = true;
        scene.add(baluster);
      }
    }

    // Central Advocate Podium
    addBox(1.85, 1.18, 0.88, 0, 0.59, -1.62, mahoganyMat);
    addBox(2.0, 0.09, 1.0, 0, 1.22, -1.62, darkMahoganyMat);
    const podiumMic = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.018, 0.36, 8),
      new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.75, roughness: 0.25 })
    );
    podiumMic.position.set(0.08, 1.4, -1.55);
    podiumMic.rotation.x = -0.35;
    scene.add(podiumMic);

    // 9. Foreground Counsel Tables, Black Leather Chairs, Glass Water Carafes & Constitution of India
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xdff2ff,
      roughness: 0.08,
      metalness: 0.25,
      transparent: true,
      opacity: 0.38,
    });
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xefe5cf, roughness: 0.8 });
    const bookCoverMat = new THREE.MeshStandardMaterial({
      map: constitutionTex,
      roughness: 0.45,
    });

    for (const side of [-1, 1]) {
      for (const tz of [1.1, 3.55]) {
        addBox(2.7, 0.78, 1.2, side * 2.55, 0.39, tz, mahoganyMat);
        addBox(2.84, 0.06, 1.32, side * 2.55, 0.81, tz, darkMahoganyMat);

        // Black Leather Counsel Chairs
        for (const cx of [-0.65, 0.65]) {
          addBox(0.68, 0.14, 0.58, side * 2.55 + cx, 0.52, tz + 0.86, blackLeather);
          addBox(0.66, 0.78, 0.13, side * 2.55 + cx, 0.96, tz + 1.12, blackLeather);
        }

        // Glass Water Bottle (clear of the Constitution stand and book stacks)
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.28, 16), glassMat);
        bottle.position.set(side * 2.55 - side * 1.0, 0.98, tz - 0.28);
        scene.add(bottle);
      }

      // Stack of Law Books placed cleanly on the outer corners of front tables
      addBox(0.46, 0.09, 0.34, side * 3.35, 0.885, 0.92, burgundyLeather);
      addBox(0.43, 0.08, 0.32, side * 3.35, 0.97, 0.92, pageMat);
    }

    // Featured "CONSTITUTION OF INDIA" Volume on Dedicated Angled Mahogany Stand (unobstructed)
    const constStand = new THREE.Group();
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.52), darkMahoganyMat);
    standBase.position.y = 0.02;
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    constStand.add(standBase);

    const constBookGroup = new THREE.Group();
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.11, 0.44), pageMat);
    pages.castShadow = true;
    const coverTop = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 0.46), bookCoverMat);
    coverTop.position.y = 0.065;
    coverTop.castShadow = true;
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.13, 0.03), bookCoverMat);
    spine.position.z = 0.22;
    constBookGroup.add(pages, coverTop, spine);
    constBookGroup.position.set(0, 0.165, 0);
    constBookGroup.rotation.x = 0.22; // Tilted slightly forward so title is clearly legible
    constStand.add(constBookGroup);

    constStand.position.set(2.25, 0.84, 1.25);
    constStand.rotation.y = -0.24;
    scene.add(constStand);

    // Open Red-Ribboned Legal Brief on the Central Advocate Podium
    addBox(0.52, 0.035, 0.36, -0.04, 1.28, -1.62, pageMat);
    addBox(0.06, 0.04, 0.36, -0.04, 1.29, -1.62, new THREE.MeshStandardMaterial({ color: 0xa32822, roughness: 0.6 }));

    // 10. Load Real Rigged MakeHuman CC0 Judges, Counsel & Petitioner Characters
    let cancelled = false;
    const characters: AnimatedCharacter[] = [];
    loadAndPopulateCourtroomCharacters(scene, () => cancelled, (ch) => {
      if (!cancelled) {
        characters.push(ch);
      }
    })
      .then(() => {
        if (!cancelled) {
          renderer.shadowMap.needsUpdate = true;
          setCastLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setCastLoaded(true);
      });

    // 10. Warm Architectural Lighting
    scene.add(new THREE.HemisphereLight(0xfff0d4, 0x2c160b, 0.72));

    const mainSpot = new THREE.SpotLight(0xffe1b0, 46, 26, 0.74, 0.55, 1.3);
    mainSpot.position.set(0, 6.4, 2.5);
    mainSpot.target.position.set(0, 2.4, -4.5);
    mainSpot.castShadow = true;
    mainSpot.shadow.mapSize.set(1024, 1024);
    mainSpot.shadow.bias = -0.0004;
    scene.add(mainSpot, mainSpot.target);

    const emblemSpot = new THREE.SpotLight(0xffcf7d, 22, 14, 0.48, 0.6, 1.2);
    emblemSpot.position.set(0, 5.9, -2.5);
    emblemSpot.target.position.set(0, 4.2, -6.2);
    scene.add(emblemSpot, emblemSpot.target);

    // Subtle Warm Sunbeam Fill from Upper Sides
    const leftFill = new THREE.DirectionalLight(0xffdca8, 0.85);
    leftFill.position.set(-7, 6.5, 4);
    scene.add(leftFill);

    // 11. Floating Sunlit Dust Motes
    const dustCount = 110;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 14;
      dustPos[i * 3 + 1] = 1.0 + Math.random() * 4.8;
      dustPos[i * 3 + 2] = -5.0 + Math.random() * 10.0;
    }
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.085,
      map: createDustSpriteTexture(),
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeom, dustMat);
    scene.add(dustPoints);

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      const cw = Math.max(container.clientWidth, 1);
      const ch = Math.max(container.clientHeight, 1);
      if (cw === 0 || ch === 0) return;
      camera.fov = cw < 640 ? 60 : heroMode ? 48 : 50;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    onResizeRef.current = onResize;
    window.addEventListener("resize", onResize);

    // Animation Loop (delta-time normalized for silky-smooth 60fps transitions)
    const clock = new THREE.Clock();
    let elapsedSec = 0;
    let rafId = 0;
    const heroGoalPos = new THREE.Vector3();
    const heroGoalLook = new THREE.Vector3();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (pausedRef.current) return;
      elapsedSec += dt;

      const camSmooth = 1 - Math.exp(-4.2 * dt);

      if (transitioningRef.current) {
        camera.position.lerp(cameraGoalRef.current, camSmooth);
        controls.target.lerp(targetGoalRef.current, camSmooth);
        if (
          camera.position.distanceTo(cameraGoalRef.current) < 0.03 &&
          controls.target.distanceTo(targetGoalRef.current) < 0.03
        ) {
          transitioningRef.current = false;
        }
      } else if (heroMode && !userInteractedRef.current) {
        // Gentle damped camera drift in Hero view before user grabs orbit
        const base = PRESET_VECTORS.hall;
        heroGoalPos.set(
          base.pos[0] + Math.sin(elapsedSec * 0.24) * 0.55,
          base.pos[1] + Math.sin(elapsedSec * 0.36) * 0.1,
          base.pos[2]
        );
        heroGoalLook.set(
          base.look[0] + Math.sin(elapsedSec * 0.2) * 0.18,
          base.look[1],
          base.look[2]
        );
        camera.position.lerp(heroGoalPos, camSmooth * 0.6);
        controls.target.lerp(heroGoalLook, camSmooth * 0.6);
      }

      // GPU-friendly O(1) dust drift
      dustPoints.rotation.y = elapsedSec * 0.015;
      dustPoints.position.y = Math.sin(elapsedSec * 0.32) * 0.12;

      animateCourtroomCharacters(characters, elapsedSec);

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      onResizeRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      controls.removeEventListener("start", onControlStart);
      controls.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [heroMode]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#120b07] p-6 text-center text-amber-100">
        <div>
          <p className="font-serif-display text-lg font-semibold">
            3D WebGL unavailable on this browser
          </p>
          <p className="mt-1 text-xs text-amber-200/75">
            Switch to Realistic Photo Chamber above for interactive exploration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div
        ref={mountRef}
        className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
      />
      {!castLoaded && (
        <div className="pointer-events-none absolute right-4 top-4 z-30 rounded-[3px] border border-[#efeae0]/15 bg-[#12100e]/85 px-3 py-1 font-mono-citation text-[#9a9286] backdrop-blur-md">
          Preparing Chamber…
        </div>
      )}
    </div>
  );
}
