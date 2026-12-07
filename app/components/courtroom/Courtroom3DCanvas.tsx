"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { CameraPreset } from "@/app/types/case";
import { PRESET_TO_SHOT_ID, type ShotId } from "@/data/courtroom/shots";
import { CameraDirector } from "./CameraDirector";
import {
  createAisleRunnerTexture,
  createBankerLamp,
  createConstitutionCoverTexture,
  createCounselChair,
  createDrapedFlag,
  createDustSpriteTexture,
  createFlutedColumn,
  createFramedPortrait,
  createGlassLawCabinet,
  createGreenLeatherTexture,
  createIndianFlagTexture,
  createJudgeChair,
  createLawBookshelfTexture,
  createPedimentedDoorway,
  createPottedPalm,
  createVolumetricShaftTexture,
  createWallSconce,
  createWoodMaps,
  deriveSurfaceMapsFromImage,
} from "./threeHelpers";
import {
  animateCourtroomCharacters,
  loadAndPopulateCourtroomCharacters,
  type AnimatedCharacter,
} from "./threeCharacters";
import {
  createCourtroomComposer,
  type CourtroomComposerHandle,
} from "./courtroomPostProcessing";

interface Courtroom3DCanvasProps {
  preset: CameraPreset;
  shotId?: ShotId;
  freeLook?: boolean;
  reducedMotion?: boolean;
  longSpeechActive?: boolean;
  speakerHoldMs?: number;
  heroMode?: boolean;
  paused?: boolean;
}

export function Courtroom3DCanvas({
  preset,
  shotId,
  freeLook = false,
  reducedMotion = false,
  longSpeechActive = false,
  speakerHoldMs = 500,
  heroMode = false,
  paused = false,
}: Courtroom3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [castLoaded, setCastLoaded] = useState(false);

  const effectiveShotId = shotId ?? PRESET_TO_SHOT_ID[preset];

  const directorRef = useRef<CameraDirector | null>(null);
  const initialShotRef = useRef<ShotId>(effectiveShotId);
  const freeLookRef = useRef(freeLook);
  const reducedMotionRef = useRef(reducedMotion);
  const longSpeechActiveRef = useRef(longSpeechActive);
  const speakerHoldMsRef = useRef(speakerHoldMs);
  const isPortraitMobileRef = useRef(false);
  const pausedRef = useRef(paused);
  const onResizeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    freeLookRef.current = freeLook;
  }, [freeLook]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    longSpeechActiveRef.current = longSpeechActive;
  }, [longSpeechActive]);

  useEffect(() => {
    speakerHoldMsRef.current = speakerHoldMs;
  }, [speakerHoldMs]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) {
      onResizeRef.current?.();
    }
  }, [paused]);

  useEffect(() => {
    initialShotRef.current = effectiveShotId;
    directorRef.current?.requestShot(effectiveShotId, {
      immediate: heroMode || speakerHoldMsRef.current === 0,
      holdMs: speakerHoldMsRef.current,
    });
  }, [effectiveShotId, heroMode]);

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
    renderer.toneMappingExposure = 1.04;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x12100e);
    scene.fog = new THREE.FogExp2(0x12100e, 0.032);

    // Subtle dark-studio reflections for polished teak & antique brass
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.22;

    isPortraitMobileRef.current = w < 640;
    const initialFov = w < 640 ? 54 : heroMode ? 44 : 45;
    const camera = new THREE.PerspectiveCamera(initialFov, w / h, 0.1, 60);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.enabled = false;

    const director = new CameraDirector(camera, controls, initialShotRef.current);
    directorRef.current = director;

    // Track derived GPU textures for cleanup
    const derivedTextures: THREE.Texture[] = [];
    const loader = new THREE.TextureLoader();

    const teakMaps = createWoodMaps(3, 1, "teak");
    const darkTeakMaps = createWoodMaps(2, 1, "darkTeak");
    const floorMaps = createWoodMaps(5, 7, "floor");
    const runnerTex = createAisleRunnerTexture(1, 5);
    const greenLeatherTex = createGreenLeatherTexture(1, 1);
    const bookshelfTex = createLawBookshelfTexture();
    const flagTex = createIndianFlagTexture();
    const constitutionTex = createConstitutionCoverTexture();
    const shaftTex = createVolumetricShaftTexture();

    const teakPanelMat = new THREE.MeshStandardMaterial({
      color: 0xa48066,
      roughness: 0.44,
      metalness: 0.05,
    });
    const teakSideWallMat = new THREE.MeshStandardMaterial({
      color: 0x927056,
      roughness: 0.46,
      metalness: 0.05,
    });
    const emblemPanelMat = new THREE.MeshStandardMaterial({
      color: 0xf4e3bd,
      roughness: 0.28,
      metalness: 0.42,
    });

    const mahoganyWallTex = loader.load("/images/textures/mahogany-panel.jpg", (tex) => {
      const img = tex.image as HTMLImageElement | undefined;
      if (!img) return;
      const maps = deriveSurfaceMapsFromImage(img, 2, 1, 2.5, 0.28, 0.56);
      mahoganyWallTex.normalMapRef = maps.normalMap;
      teakPanelMat.normalMap = maps.normalMap;
      teakPanelMat.normalScale.set(0.85, 0.85);
      teakPanelMat.roughnessMap = maps.roughnessMap;
      teakPanelMat.needsUpdate = true;

      const sideMaps = deriveSurfaceMapsFromImage(img, 5, 2, 2.2, 0.3, 0.58);
      teakSideWallMat.normalMap = sideMaps.normalMap;
      teakSideWallMat.normalScale.set(0.8, 0.8);
      teakSideWallMat.roughnessMap = sideMaps.roughnessMap;
      teakSideWallMat.needsUpdate = true;
      derivedTextures.push(
        maps.normalMap,
        maps.roughnessMap,
        sideMaps.normalMap,
        sideMaps.roughnessMap
      );
    }) as THREE.Texture & { normalMapRef?: THREE.Texture };
    mahoganyWallTex.colorSpace = THREE.SRGBColorSpace;
    mahoganyWallTex.wrapS = THREE.RepeatWrapping;
    mahoganyWallTex.wrapT = THREE.RepeatWrapping;
    mahoganyWallTex.repeat.set(2, 1);
    mahoganyWallTex.anisotropy = 4;
    teakPanelMat.map = mahoganyWallTex;

    const sideWallTex = mahoganyWallTex.clone();
    sideWallTex.repeat.set(5, 2);
    sideWallTex.needsUpdate = true;
    teakSideWallMat.map = sideWallTex;

    const ashokaEmblemTex = loader.load("/images/textures/ashoka-emblem.jpg", (tex) => {
      const img = tex.image as HTMLImageElement | undefined;
      if (!img) return;
      const maps = deriveSurfaceMapsFromImage(img, 1, 1, 3.6, 0.2, 0.45);
      emblemPanelMat.normalMap = maps.normalMap;
      emblemPanelMat.normalScale.set(1.15, 1.15);
      emblemPanelMat.roughnessMap = maps.roughnessMap;
      emblemPanelMat.needsUpdate = true;
      derivedTextures.push(maps.normalMap, maps.roughnessMap);
    });
    ashokaEmblemTex.colorSpace = THREE.SRGBColorSpace;
    ashokaEmblemTex.anisotropy = 4;
    emblemPanelMat.map = ashokaEmblemTex;

    const loadPortrait = (url: string) => {
      const t = loader.load(url);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    };
    const ambedkarTex = loadPortrait("/images/textures/ambedkar-portrait.jpg");
    const gandhiTex = loadPortrait("/images/textures/gandhi-portrait.jpg");

    // Calibrated Burmese Teak, Brass, Obsidian Leather & Inlay Materials
    const teakMat = new THREE.MeshStandardMaterial({
      map: teakMaps.map,
      normalMap: teakMaps.normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughnessMap: teakMaps.roughnessMap,
      roughness: 0.42,
      metalness: 0.05,
    });
    const darkTeakMat = new THREE.MeshStandardMaterial({
      map: darkTeakMaps.map,
      normalMap: darkTeakMaps.normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: darkTeakMaps.roughnessMap,
      roughness: 0.45,
      metalness: 0.06,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorMaps.map,
      normalMap: floorMaps.normalMap,
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughnessMap: floorMaps.roughnessMap,
      roughness: 0.22,
      metalness: 0.08,
      envMapIntensity: 0.9,
    });
    const runnerMat = new THREE.MeshStandardMaterial({
      map: runnerTex,
      roughness: 0.9,
      metalness: 0.02,
    });
    const blackLeatherMat = new THREE.MeshStandardMaterial({
      color: 0x151416,
      roughness: 0.44,
      metalness: 0.06,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc2a26d,
      metalness: 0.86,
      roughness: 0.24,
    });
    const greenLeatherMat = new THREE.MeshStandardMaterial({
      map: greenLeatherTex,
      roughness: 0.56,
      metalness: 0.03,
    });
    const greenGlassMat = new THREE.MeshStandardMaterial({
      color: 0x165236,
      emissive: 0x1e6e46,
      emissiveIntensity: 0.48,
      roughness: 0.18,
      metalness: 0.12,
    });
    const burgundyMat = new THREE.MeshStandardMaterial({
      color: 0x4f151b,
      roughness: 0.52,
      metalness: 0.04,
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

    // 1. Polished Dark Wood Floor & Charcoal Woven Central Runner (No bright marble strip)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 28), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = 1.5;
    floor.receiveShadow = true;
    scene.add(floor);

    const centerRunner = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 11.8), runnerMat);
    centerRunner.rotation.x = -Math.PI / 2;
    centerRunner.position.set(0, 0.008, 2.35);
    centerRunner.receiveShadow = true;
    scene.add(centerRunner);

    // 2. Floor-to-Ceiling Carved Burmese Teak Walls, Cornices & Dark Coffered Ceiling
    addBox(9.2, 6.2, 0.35, 0, 3.1, -6.5, teakPanelMat);
    addBox(19.0, 0.55, 0.72, 0, 6.45, -6.15, darkTeakMat);
    addBox(19.0, 0.22, 0.9, 0, 6.82, -6.05, darkTeakMat);

    // Subtle dark timber ceiling beams vanishing into shadow
    for (const bz of [-4.2, -1.2, 1.8, 4.8]) {
      addBox(18.6, 0.28, 0.38, 0, 6.85, bz, darkTeakMat, false);
    }

    // Carved Teak Rear Flanking Piers, Side Walls, Pedimented Doorways & Restrained Glass Law Cabinets
    for (const side of [-1, 1] as const) {
      addBox(3.6, 6.2, 0.52, side * 6.55, 3.1, -6.15, teakPanelMat);
      addBox(0.38, 6.4, 15.6, side * 9.25, 3.2, 1.4, teakSideWallMat);
      addBox(0.45, 0.42, 15.6, side * 9.08, 6.45, 1.4, darkTeakMat, false);

      // Baseboard dado molding along side walls
      addBox(0.24, 0.22, 15.4, side * 9.0, 0.11, 1.4, darkTeakMat);

      // Pedimented Classical Side Doorways matching museum reference
      for (const dz of [-1.6, 2.8]) {
        const door = createPedimentedDoorway(darkTeakMat, teakMat, brassMat);
        door.position.set(side * 9.0, 0, dz);
        door.rotation.y = side * -Math.PI / 2;
        scene.add(door);
      }

      // Rear Flanking Pedimented Doorway (tucked beside columns)
      const rearDoor = createPedimentedDoorway(darkTeakMat, teakMat, brassMat);
      rearDoor.scale.setScalar(0.84);
      rearDoor.position.set(side * 4.95, 0, -5.94);
      scene.add(rearDoor);

      // Single restrained glass-fronted dark teak law cabinet in outer flank bay
      const cabinet = createGlassLawCabinet(
        2.15,
        2.35,
        0.34,
        bookshelfTex,
        darkTeakMat,
        brassMat
      );
      cabinet.position.set(side * 7.5, 1.18, -5.78);
      scene.add(cabinet);
    }

    // 4 Fluted Carved Burmese Teak Pilasters with Antique Brass Collars
    for (const cx of [-4.15, -3.45, 3.45, 4.15]) {
      const col = createFlutedColumn(
        cx === -3.45 || cx === 3.45 ? 0.3 : 0.25,
        cx === -3.45 || cx === 3.45 ? 0.35 : 0.29,
        6.18,
        teakMat,
        brassMat
      );
      col.position.set(cx, 0, cx === -3.45 || cx === 3.45 ? -5.65 : -5.95);
      scene.add(col);
    }

    // 3. Sculpted Gold-Leaf Ashoka Lion Capital Relief & Brass Frame Molding
    const emblemFrame = new THREE.Mesh(new THREE.BoxGeometry(3.38, 3.38, 0.1), darkTeakMat);
    emblemFrame.position.set(0, 4.25, -6.29);
    scene.add(emblemFrame);

    const emblemBacking = new THREE.Mesh(
      new THREE.BoxGeometry(3.16, 3.16, 0.14),
      emblemPanelMat
    );
    emblemBacking.position.set(0, 4.25, -6.24);
    emblemBacking.receiveShadow = true;
    scene.add(emblemBacking);

    // 4. Single Dignified Indian National Flag on Brass Stand at Stage Right
    const flag = createDrapedFlag(flagTex, darkTeakMat, brassMat, 1);
    flag.position.set(2.15, 0.52, -5.35);
    scene.add(flag);

    // 5. Thin Brass Museum-Framed Jurist Portraits with Overhead Picture Lights
    const ambedkarPortrait = createFramedPortrait(ambedkarTex, darkTeakMat, brassMat);
    ambedkarPortrait.position.set(-6.35, 4.2, -5.8);
    ambedkarPortrait.rotation.y = 0.14;
    scene.add(ambedkarPortrait);

    const gandhiPortrait = createFramedPortrait(gandhiTex, darkTeakMat, brassMat);
    gandhiPortrait.position.set(6.35, 4.2, -5.8);
    gandhiPortrait.rotation.y = -0.14;
    scene.add(gandhiPortrait);

    // 6. Restrained Brass Wall Sconces + Warm Pool Point Lights
    const sconceHaloTex = createDustSpriteTexture();
    const sconceHaloMat = new THREE.SpriteMaterial({
      map: sconceHaloTex,
      color: 0xffb85c,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (const sx of [-7.85, -5.0, 5.0, 7.85]) {
      const sconce = createWallSconce(brassMat);
      sconce.position.set(sx, 4.05, -5.84);
      scene.add(sconce);

      const halo = new THREE.Sprite(sconceHaloMat);
      halo.position.set(sx, 4.18, -5.65);
      halo.scale.set(0.85, 0.85, 1);
      scene.add(halo);

      const pLight = new THREE.PointLight(0xffa947, 1.45, 5.2, 1.85);
      pLight.position.set(sx, 4.2, -5.5);
      scene.add(pLight);
    }

    // 7. Elevated Judge Dais, Paneled Bench, Tufted Black Leather Chairs, Banker Lamps & Nameplates
    addBox(11.6, 0.48, 3.8, 0, 0.24, -4.15, darkTeakMat);
    addBox(9.6, 1.18, 0.92, 0, 1.07, -2.75, teakMat);
    addBox(9.8, 0.09, 1.14, 0, 1.7, -2.75, darkTeakMat);

    // Molded Trim Dividers on Bench Front
    for (let px = -4.2; px <= 4.21; px += 1.4) {
      addBox(0.12, 1.05, 0.08, px, 1.07, -2.27, darkTeakMat);
    }

    const pageMat = new THREE.MeshStandardMaterial({ color: 0xe6dbc4, roughness: 0.82 });
    const bookCoverMat = new THREE.MeshStandardMaterial({
      map: constitutionTex,
      roughness: 0.42,
    });

    for (const [idx, x] of [-3.2, -1.6, 0, 1.6, 3.2].entries()) {
      const chair = createJudgeChair(idx === 2, blackLeatherMat, darkTeakMat, brassMat);
      chair.position.set(x, 0.48, -4.25);
      scene.add(chair);

      // Engraved Brass Nameplate along front edge of Judges' Bench
      const nameplate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.065, 0.025), brassMat);
      nameplate.position.set(x, 1.56, -2.27);
      scene.add(nameplate);

      // Leather-Bound Law Volumes on Bench
      if (idx % 2 === 0) {
        addBox(0.32, 0.055, 0.24, x - 0.36, 1.775, -2.78, burgundyMat);
        addBox(0.3, 0.05, 0.22, x - 0.36, 1.828, -2.78, blackLeatherMat);
      }

      // Gooseneck Brass Microphone
      const mic = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.014, 0.34, 8),
        brassMat
      );
      mic.position.set(x + 0.36, 1.88, -2.55);
      mic.rotation.x = -0.35;
      scene.add(mic);
    }

    // Green-Shaded Brass Banker Lamps on Bench
    for (const lx of [-2.4, 0.0, 2.4]) {
      const lamp = createBankerLamp(brassMat, greenGlassMat);
      lamp.position.set(lx, 1.745, -2.84);
      scene.add(lamp);
    }

    // Wooden Gavel & Sounding Block in front of Chief Justice
    const gavelBlock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.1, 0.032, 16),
      darkTeakMat
    );
    gavelBlock.position.set(0.34, 1.76, -2.42);
    scene.add(gavelBlock);
    const gavelHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.014, 0.22, 8),
      teakMat
    );
    gavelHandle.rotation.z = Math.PI / 2;
    gavelHandle.rotation.y = 0.35;
    gavelHandle.position.set(0.34, 1.79, -2.42);
    scene.add(gavelHandle);
    const gavelHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.095, 10),
      darkTeakMat
    );
    gavelHead.rotation.x = Math.PI / 2;
    gavelHead.rotation.z = 0.35;
    gavelHead.position.set(0.43, 1.8, -2.38);
    scene.add(gavelHead);

    // Two Dark-Forest Potted Palms Flanking the 5-Judge Bench
    for (const side of [-1, 1]) {
      const palm = createPottedPalm(brassMat);
      palm.position.set(side * 4.45, 1.72, -2.85);
      scene.add(palm);
    }

    // 8. Foreground Balustrade & Central Sculpted Advocate Lectern with Lamp & Draped Gown
    for (const side of [-1, 1]) {
      addBox(3.8, 0.16, 0.2, side * 3.1, 0.1, -1.75, darkTeakMat);
      addBox(3.8, 0.1, 0.22, side * 3.1, 1.02, -1.75, darkTeakMat);
      for (let bx = 1.45; bx <= 4.7; bx += 0.46) {
        const baluster = new THREE.Mesh(
          new THREE.CylinderGeometry(0.036, 0.046, 0.85, 10),
          teakMat
        );
        baluster.position.set(side * bx, 0.56, -1.75);
        baluster.castShadow = true;
        scene.add(baluster);
      }
    }

    // Central Carved Advocate Lectern
    addBox(1.85, 1.18, 0.88, 0, 0.59, -1.62, teakMat);
    addBox(2.02, 0.09, 1.02, 0, 1.22, -1.62, darkTeakMat);
    addBox(1.52, 0.86, 0.05, 0, 0.62, -1.16, darkTeakMat);

    const podiumLamp = createBankerLamp(brassMat, greenGlassMat);
    podiumLamp.position.set(0.62, 1.265, -1.72);
    podiumLamp.rotation.y = -0.35;
    scene.add(podiumLamp);

    const podiumMic = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.017, 0.36, 8),
      brassMat
    );
    podiumMic.position.set(0.08, 1.4, -1.55);
    podiumMic.rotation.x = -0.35;
    scene.add(podiumMic);

    // Open Red-Ribboned Legal Brief on Podium
    addBox(0.52, 0.035, 0.36, -0.04, 1.28, -1.62, pageMat);
    addBox(
      0.055,
      0.04,
      0.36,
      -0.04,
      1.29,
      -1.62,
      new THREE.MeshStandardMaterial({ color: 0x8b231e, roughness: 0.65 })
    );

    // Draped Black Advocate Gown Fold on Left Edge of Lectern
    const gownFold = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.17, 0.58, 12),
      blackLeatherMat
    );
    gownFold.position.set(-0.74, 0.98, -1.42);
    gownFold.rotation.z = 0.08;
    gownFold.castShadow = true;
    scene.add(gownFold);

    // 9. Foreground Counsel Tables (Emerald Leather Inlay), Tufted Chairs, Banker Lamps & Constitution
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xdff2ff,
      roughness: 0.08,
      metalness: 0.25,
      transparent: true,
      opacity: 0.34,
    });
    const ribbonRedMat = new THREE.MeshStandardMaterial({ color: 0x8b231e, roughness: 0.65 });

    for (const side of [-1, 1] as const) {
      for (const tz of [1.1, 3.55]) {
        addBox(2.7, 0.78, 1.2, side * 2.55, 0.39, tz, teakMat);
        addBox(2.86, 0.06, 1.34, side * 2.55, 0.81, tz, darkTeakMat);

        // Deep Emerald Leather Desk Inlay
        const inlay = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.02), greenLeatherMat);
        inlay.rotation.x = -Math.PI / 2;
        inlay.position.set(side * 2.55, 0.843, tz);
        inlay.receiveShadow = true;
        scene.add(inlay);

        // Tufted High-Backed Carved Teak & Black Leather Counsel Chairs
        for (const cx of [-0.65, 0.65]) {
          const cChair = createCounselChair(blackLeatherMat, darkTeakMat, brassMat);
          cChair.position.set(side * 2.55 + cx, 0, tz + 1.02);
          cChair.rotation.y = Math.PI;
          scene.add(cChair);
        }

        // Glass Water Carafe
        const bottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.048, 0.058, 0.26, 14),
          glassMat
        );
        bottle.position.set(side * 2.55 - side * 1.0, 0.97, tz - 0.28);
        scene.add(bottle);

        // Banker Lamp on Outer Counsel Table Corners
        const tableLamp = createBankerLamp(brassMat, greenGlassMat);
        tableLamp.position.set(side * 2.55 + side * 0.96, 0.845, tz - 0.32);
        scene.add(tableLamp);
      }

      // Stack of Law Reports & Red-Ribboned Case Files
      addBox(0.46, 0.09, 0.34, side * 3.35, 0.888, 0.92, burgundyMat);
      addBox(0.43, 0.075, 0.32, side * 3.35, 0.97, 0.92, pageMat);
      addBox(0.05, 0.08, 0.32, side * 3.35, 0.972, 0.92, ribbonRedMat);
    }

    // Brass State Emblem Plaque on Front Apron of Union of India (Stage Right) Table
    const statePlaque = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.04), brassMat);
    statePlaque.position.set(2.55, 0.48, 0.48);
    scene.add(statePlaque);

    // Ornate Gold-Embossed Constitution of India on Carved Dark Teak Stand
    const constStand = new THREE.Group();
    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.04, 0.52),
      darkTeakMat
    );
    standBase.position.y = 0.02;
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    constStand.add(standBase);

    const constBookGroup = new THREE.Group();
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.11, 0.44), pageMat);
    pages.castShadow = true;
    const coverTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.02, 0.46),
      bookCoverMat
    );
    coverTop.position.y = 0.065;
    coverTop.castShadow = true;
    const spine = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.13, 0.03),
      bookCoverMat
    );
    spine.position.z = 0.22;
    constBookGroup.add(pages, coverTop, spine);
    constBookGroup.position.set(0, 0.165, 0);
    constBookGroup.rotation.x = 0.22;
    constStand.add(constBookGroup);

    constStand.position.set(2.25, 0.845, 1.25);
    constStand.rotation.y = -0.24;
    scene.add(constStand);

    // 10. Load Rigged MakeHuman CC0 Characters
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

    // 11. Chiaroscuro Lighting Rig: Low Ambient (0.18), Single 3000K Key Light, Soft Spotlights
    scene.add(new THREE.HemisphereLight(0xffdcb0, 0x0e0a08, 0.18));

    // Dramatic Warm ~3000K Clerestory Key Light
    const keySpot = new THREE.SpotLight(0xffcf88, 92, 30, 0.7, 0.72, 1.22);
    keySpot.position.set(6.4, 7.6, 3.0);
    keySpot.target.position.set(-0.4, 1.6, -3.0);
    keySpot.castShadow = true;
    keySpot.shadow.mapSize.set(1024, 1024);
    keySpot.shadow.bias = -0.0004;
    keySpot.shadow.radius = 3.2;
    scene.add(keySpot, keySpot.target);

    // Subtle Cool-Teal Shadow Edge Rim Light from Opposite Side
    const coolEdge = new THREE.DirectionalLight(0x526b73, 0.18);
    coolEdge.position.set(-8.0, 5.5, 4.5);
    scene.add(coolEdge);

    // Dedicated Gold-Leaf Ashoka Emblem Spotlight
    const emblemSpot = new THREE.SpotLight(0xffd28c, 22, 14, 0.42, 0.65, 1.25);
    emblemSpot.position.set(0, 6.0, -2.4);
    emblemSpot.target.position.set(0, 4.25, -6.24);
    scene.add(emblemSpot, emblemSpot.target);

    // Soft Museum Picture Spotlights Above Portraits
    for (const px of [-6.35, 6.35]) {
      const pSpot = new THREE.SpotLight(0xffd494, 9.5, 7, 0.45, 0.75, 1.4);
      pSpot.position.set(px * 0.94, 5.4, -4.4);
      pSpot.target.position.set(px, 4.2, -5.8);
      scene.add(pSpot, pSpot.target);
    }

    // Reverent Overhead Spotlight on Constitution of India Volume
    const constSpot = new THREE.SpotLight(0xffcf88, 13, 6.5, 0.36, 0.7, 1.35);
    constSpot.position.set(2.35, 3.45, 1.55);
    constSpot.target.position.set(2.25, 0.96, 1.25);
    scene.add(constSpot, constSpot.target);

    // 12. Subtle Volumetric Clerestory Light Shafts + Drifting Dust Motes
    const shaftMat = new THREE.MeshBasicMaterial({
      map: shaftTex,
      color: 0xffd28e,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    for (const [sx, sz, sWidth, rotY] of [
      [3.4, 1.4, 3.4, -0.32],
      [2.1, -1.8, 3.8, -0.2],
      [4.2, -3.8, 2.8, -0.4],
    ] as const) {
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(sWidth, 8.8), shaftMat);
      shaft.position.set(sx, 4.0, sz);
      shaft.rotation.z = 0.56;
      shaft.rotation.y = rotY;
      scene.add(shaft);
    }

    const dustCount = 95;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 12;
      dustPos[i * 3 + 1] = 1.0 + Math.random() * 4.5;
      dustPos[i * 3 + 2] = -4.5 + Math.random() * 8.5;
    }
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.08,
      map: sconceHaloTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeom, dustMat);
    scene.add(dustPoints);

    // 13. Lightweight Filmic Post-Processing (Low Bloom + Teal/Amber Grade + Vignette + Film Grain + ACES)
    let composerHandle: CourtroomComposerHandle | null = null;
    try {
      const enableBloom = w >= 640;
      composerHandle = createCourtroomComposer(renderer, scene, camera, w, h, enableBloom);
    } catch {
      composerHandle = null;
    }

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      const cw = Math.max(container.clientWidth, 1);
      const ch = Math.max(container.clientHeight, 1);
      if (cw === 0 || ch === 0) return;
      isPortraitMobileRef.current = cw < 640;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
      composerHandle?.setSize(cw, ch);
    };
    onResizeRef.current = onResize;
    window.addEventListener("resize", onResize);

    // Animation Loop (directed shot orchestration + organic character breathing)
    const clock = new THREE.Clock();
    let elapsedSec = 0;
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (pausedRef.current) return;
      elapsedSec += dt;

      director.update(dt, elapsedSec, {
        freeLook: freeLookRef.current,
        reducedMotion: reducedMotionRef.current,
        longSpeechActive: longSpeechActiveRef.current,
        isPortraitMobile: isPortraitMobileRef.current,
      });

      dustPoints.rotation.y = elapsedSec * 0.012;
      dustPoints.position.y = Math.sin(elapsedSec * 0.28) * 0.1;

      animateCourtroomCharacters(characters, elapsedSec);
      flag.userData.updateFlag?.(elapsedSec, reducedMotionRef.current);

      if (composerHandle) {
        composerHandle.updateTime(elapsedSec);
        composerHandle.composer.render(dt);
      } else {
        renderer.render(scene, camera);
      }
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      directorRef.current = null;
      onResizeRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      composerHandle?.dispose();
      derivedTextures.forEach((t) => t.dispose());
      flag.userData.disposeFlag?.();
      sideWallTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [heroMode]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#12100E] p-6 text-center text-[#EFEAE0]">
        <div>
          <p className="font-serif-display text-lg font-medium">
            3D WebGL unavailable on this browser
          </p>
          <p className="mt-1 text-xs text-[#9A9286]">
            Switch to Photo View above for interactive courtroom exploration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div
        ref={mountRef}
        className={`h-full w-full ${
          freeLook ? "touch-none cursor-grab active:cursor-grabbing" : "cursor-default"
        }`}
      />
      {!castLoaded && (
        <div className="pointer-events-none absolute right-4 top-4 z-30 rounded-[3px] border border-[#efeae0]/15 bg-[#12100e]/85 px-3 py-1 font-mono-citation text-[#9a9286] backdrop-blur-md">
          Preparing Chamber…
        </div>
      )}
    </div>
  );
}
