import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";

export type CharacterPose =
  | "seated-judge"
  | "standing-advocate"
  | "seated-counsel"
  | "seated-petitioner";

export type HandArmVariant =
  | "judge-chin-rest"
  | "judge-hands-clasped"
  | "judge-right-notes"
  | "judge-left-notes"
  | "judge-armrests"
  | "advocate-orator"
  | "petitioner-folded"
  | "counsel-writing"
  | "counsel-assertive"
  | "counsel-relaxed";

export interface CharacterSpec {
  id: string;
  gender: "male" | "female";
  ageOld: number;
  skinHex: number;
  hairFile: string;
  hairHex: number;
  attire: "robe" | "jacket" | "dress";
  hasGlasses?: boolean;
  pose: CharacterPose;
  variant: HandArmVariant;
  position: [number, number, number];
  rotationY: number;
  scale?: number;
}

export interface AnimatedCharacter {
  id: string;
  root: THREE.Group;
  pose: CharacterPose;
  variant: HandArmVariant;
  phase: number;
  bones: Record<string, THREE.Bone>;
  baseQuats: Record<string, THREE.Quaternion>;
}

const MODEL_PATHS = [
  "/models/base_body_anim.glb",
  "/models/clothing_shirt.glb",
  "/models/clothing_trenchcoat.glb",
  "/models/clothing_jacket.glb",
  "/models/clothing_jeans.glb",
  "/models/clothing_dress.glb",
  "/models/clothing_shoes.glb",
  "/models/hair_short02.glb",
  "/models/hair_short04.glb",
  "/models/hair_ponytail01.glb",
] as const;

let cachedAssetsPromise: Promise<Record<string, GLTF>> | null = null;

function loadAllCharacterAssets(): Promise<Record<string, GLTF>> {
  if (cachedAssetsPromise) return cachedAssetsPromise;
  const loader = new GLTFLoader();
  cachedAssetsPromise = Promise.all(
    MODEL_PATHS.map(
      (url) =>
        new Promise<[string, GLTF]>((resolve, reject) => {
          loader.load(
            url,
            (gltf) => resolve([url, gltf]),
            undefined,
            (err) => reject(err)
          );
        })
    )
  ).then((entries) => Object.fromEntries(entries));
  return cachedAssetsPromise;
}

function rotateBoneWorld(bone: THREE.Bone, worldAxis: THREE.Vector3, angleRad: number) {
  bone.updateWorldMatrix(true, false);
  const parentWorldQuat = new THREE.Quaternion();
  if (bone.parent) {
    bone.parent.getWorldQuaternion(parentWorldQuat);
  }
  const worldDelta = new THREE.Quaternion().setFromAxisAngle(
    worldAxis.clone().normalize(),
    angleRad
  );
  const currentWorld = new THREE.Quaternion();
  bone.getWorldQuaternion(currentWorld);
  const targetWorld = worldDelta.multiply(currentWorld);
  bone.quaternion.copy(parentWorldQuat.invert().multiply(targetWorld));
  bone.updateMatrixWorld(true);
}

/**
 * Curls fingers naturally inward toward the palm instead of leaving stiff flat A-pose hands.
 */
function curlHandFingers(
  boneMap: Map<string, THREE.Bone>,
  side: "l" | "r",
  fingerCurl: [number, number, number, number], // index, middle, ring, pinky
  thumbCurl = 0.25
) {
  const names = ["index", "middle", "ring", "pinky"] as const;
  names.forEach((finger, i) => {
    const amount = fingerCurl[i];
    for (const seg of ["01", "02", "03"] as const) {
      const b = boneMap.get(`${finger}_${seg}_${side}`);
      if (b) {
        b.rotateX(amount * (seg === "01" ? 0.9 : seg === "02" ? 1.05 : 0.75));
      }
    }
  });
  const t1 = boneMap.get(`thumb_01_${side}`);
  const t2 = boneMap.get(`thumb_02_${side}`);
  if (t1) t1.rotateZ(side === "l" ? -thumbCurl : thumbCurl);
  if (t2) t2.rotateX(thumbCurl * 0.7);
}

function applyMorphsToSkinnedMeshes(
  root: THREE.Object3D,
  morphMap: Record<string, number>
) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      const dict = mesh.morphTargetDictionary;
      const inf = mesh.morphTargetInfluences;
      if (dict && inf) {
        for (const [key, val] of Object.entries(morphMap)) {
          const idx = dict[key];
          if (idx !== undefined) {
            inf[idx] = val;
          }
        }
      }
    }
  });
}

function rebindGarmentToSkeleton(
  garmentClone: THREE.Object3D,
  boneMap: Map<string, THREE.Bone>,
  castShadow: boolean
): THREE.Object3D[] {
  const attached: THREE.Object3D[] = [];
  const meshes: THREE.SkinnedMesh[] = [];
  garmentClone.traverse((obj) => {
    if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
      meshes.push(obj as THREE.SkinnedMesh);
    }
  });

  for (const skinned of meshes) {
    const oldBones = skinned.skeleton.bones;
    const newBones = oldBones.map((b) => boneMap.get(b.name) || b);
    const newSkeleton = new THREE.Skeleton(newBones, skinned.skeleton.boneInverses);
    skinned.bind(newSkeleton, skinned.bindMatrix);
    skinned.castShadow = castShadow;
    skinned.receiveShadow = true;
    skinned.frustumCulled = false;
    attached.push(skinned);
  }
  return attached;
}

function tintMaterial(
  obj: THREE.Object3D,
  predicate: (matName: string) => boolean,
  colorHex: number,
  roughness?: number,
  polygonOffsetFactor?: number,
  fallbackGain = 1.0
) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const cloned = mats.map((m) => {
        if (!m) return m;
        const std = m.clone() as THREE.MeshStandardMaterial;
        if (predicate(std.name || "")) {
          const tintMeta = std.userData?.tint as { gain?: number } | undefined;
          const gain = typeof tintMeta?.gain === "number" ? tintMeta.gain : fallbackGain;
          std.color.setHex(colorHex).multiplyScalar(gain);
          if (roughness !== undefined) std.roughness = roughness;
        }
        if (polygonOffsetFactor !== undefined) {
          std.polygonOffset = true;
          std.polygonOffsetFactor = polygonOffsetFactor;
          std.polygonOffsetUnits = polygonOffsetFactor;
        }
        return std;
      });
      mesh.material = Array.isArray(mesh.material) ? cloned : cloned[0];
    }
  });
}

function attachSpectaclesToHead(headBone: THREE.Bone, yOffsetAdjust: number) {
  headBone.updateWorldMatrix(true, false);
  const worldEyeBridge = new THREE.Vector3(0, 1.552 + yOffsetAdjust, 0.144);
  const localPos = headBone.worldToLocal(worldEyeBridge.clone());

  const headWorldQuat = new THREE.Quaternion();
  headBone.getWorldQuaternion(headWorldQuat);

  const glasses = new THREE.Group();
  glasses.position.copy(localPos);
  glasses.quaternion.copy(headWorldQuat.invert());

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x241911,
    metalness: 0.6,
    roughness: 0.28,
  });

  for (const s of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.0022, 8, 22), frameMat);
    rim.position.set(s * 0.028, 0, 0);
    glasses.add(rim);

    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.0022, 0.0025, 0.1), frameMat);
    temple.position.set(s * 0.047, 0.002, -0.05);
    glasses.add(temple);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.0025, 0.0025), frameMat);
  bridge.position.set(0, 0.003, 0.002);
  glasses.add(bridge);

  headBone.add(glasses);
}

function attachAdvocateBandsToSpine(spineBone: THREE.Bone) {
  spineBone.updateWorldMatrix(true, false);
  const worldCollar = new THREE.Vector3(0, 1.355, 0.118);
  const localPos = spineBone.worldToLocal(worldCollar.clone());

  const spineWorldQuat = new THREE.Quaternion();
  spineBone.getWorldQuaternion(spineWorldQuat);

  const bands = new THREE.Group();
  bands.position.copy(localPos);
  bands.quaternion.copy(spineWorldQuat.invert());

  const whiteBandMat = new THREE.MeshStandardMaterial({
    color: 0xf7f6f2,
    roughness: 0.72,
  });

  for (const s of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.135, 0.008), whiteBandMat);
    strip.position.set(s * 0.017, -0.055, 0.008);
    strip.rotation.z = s * -0.06;
    strip.rotation.x = -0.14;
    bands.add(strip);
  }

  spineBone.add(bands);
}

function applyCharacterArmAndHandVariant(
  boneMap: Map<string, THREE.Bone>,
  variant: HandArmVariant
) {
  const X = new THREE.Vector3(1, 0, 0);
  const Y = new THREE.Vector3(0, 1, 0);
  const Z = new THREE.Vector3(0, 0, 1);

  const uL = boneMap.get("upperarm_l");
  const uR = boneMap.get("upperarm_r");
  const lL = boneMap.get("lowerarm_l");
  const lR = boneMap.get("lowerarm_r");
  const hL = boneMap.get("hand_l");
  const hR = boneMap.get("hand_r");

  // Bring arms down smoothly from rest A-pose
  if (uL) rotateBoneWorld(uL, Z, -0.56);
  if (uR) rotateBoneWorld(uR, Z, 0.56);

  switch (variant) {
    case "advocate-orator": {
      // Left hand rests steadily near podium brief; Right arm raised open-palm arguing
      if (uL) rotateBoneWorld(uL, X, -0.32);
      if (lL) rotateBoneWorld(lL, X, -0.78);
      if (hL) rotateBoneWorld(hL, X, 0.15);
      curlHandFingers(boneMap, "l", [0.35, 0.42, 0.48, 0.52], 0.25);

      if (uR) {
        rotateBoneWorld(uR, X, -0.68);
        rotateBoneWorld(uR, Z, -0.12);
      }
      if (lR) {
        rotateBoneWorld(lR, X, -0.92);
        rotateBoneWorld(lR, Y, 0.28);
      }
      if (hR) {
        rotateBoneWorld(hR, Z, 0.25);
        rotateBoneWorld(hR, Y, 0.35);
      }
      // Open expressive fingers
      curlHandFingers(boneMap, "r", [0.12, 0.16, 0.22, 0.28], 0.12);
      break;
    }

    case "judge-chin-rest": {
      // Chief Justice: Left arm raised thoughtfully toward chin/jaw, Right resting near desk
      if (uL) {
        rotateBoneWorld(uL, X, -0.62);
        rotateBoneWorld(uL, Y, -0.25);
      }
      if (lL) {
        rotateBoneWorld(lL, X, -1.35);
        rotateBoneWorld(lL, Y, -0.42);
      }
      curlHandFingers(boneMap, "l", [0.55, 0.72, 0.78, 0.82], 0.35);

      if (uR) rotateBoneWorld(uR, X, -0.24);
      if (lR) rotateBoneWorld(lR, X, -1.04);
      if (hR) rotateBoneWorld(hR, Y, -0.22);
      curlHandFingers(boneMap, "r", [0.28, 0.34, 0.42, 0.48], 0.22);
      break;
    }

    case "judge-hands-clasped": {
      // Judge 1: Both forearms angled inward with clasped hands on bench
      if (uL) {
        rotateBoneWorld(uL, X, -0.28);
        rotateBoneWorld(uL, Y, -0.14);
      }
      if (uR) {
        rotateBoneWorld(uR, X, -0.28);
        rotateBoneWorld(uR, Y, 0.14);
      }
      if (lL) {
        rotateBoneWorld(lL, X, -1.02);
        rotateBoneWorld(lL, Y, -0.45);
      }
      if (lR) {
        rotateBoneWorld(lR, X, -1.02);
        rotateBoneWorld(lR, Y, 0.45);
      }
      curlHandFingers(boneMap, "l", [0.46, 0.52, 0.58, 0.62], 0.3);
      curlHandFingers(boneMap, "r", [0.48, 0.54, 0.6, 0.64], 0.3);
      break;
    }

    case "judge-right-notes": {
      // Judge 2: Left elbow relaxed on armrest, Right hand resting over bench notes
      if (uL) {
        rotateBoneWorld(uL, Z, -0.1);
        rotateBoneWorld(uL, X, -0.12);
      }
      if (lL) rotateBoneWorld(lL, X, -0.95);
      curlHandFingers(boneMap, "l", [0.38, 0.44, 0.5, 0.55], 0.25);

      if (uR) rotateBoneWorld(uR, X, -0.34);
      if (lR) {
        rotateBoneWorld(lR, X, -1.08);
        rotateBoneWorld(lR, Y, 0.22);
      }
      curlHandFingers(boneMap, "r", [0.2, 0.24, 0.28, 0.32], 0.15);
      break;
    }

    case "judge-left-notes": {
      // Judge 4: Left hand on bench notes, Right relaxed outward on armrest
      if (uL) rotateBoneWorld(uL, X, -0.32);
      if (lL) {
        rotateBoneWorld(lL, X, -1.06);
        rotateBoneWorld(lL, Y, -0.22);
      }
      curlHandFingers(boneMap, "l", [0.22, 0.28, 0.34, 0.38], 0.18);

      if (uR) {
        rotateBoneWorld(uR, Z, 0.12);
        rotateBoneWorld(uR, X, -0.14);
      }
      if (lR) rotateBoneWorld(lR, X, -0.94);
      curlHandFingers(boneMap, "r", [0.42, 0.48, 0.54, 0.58], 0.25);
      break;
    }

    case "judge-armrests": {
      // Judge 5: Relaxed posture on both chair armrests
      if (uL) {
        rotateBoneWorld(uL, Z, -0.14);
        rotateBoneWorld(uL, X, -0.14);
      }
      if (uR) {
        rotateBoneWorld(uR, Z, 0.14);
        rotateBoneWorld(uR, X, -0.14);
      }
      if (lL) rotateBoneWorld(lL, X, -0.92);
      if (lR) rotateBoneWorld(lR, X, -0.92);
      curlHandFingers(boneMap, "l", [0.45, 0.5, 0.55, 0.6], 0.28);
      curlHandFingers(boneMap, "r", [0.42, 0.48, 0.52, 0.58], 0.28);
      break;
    }

    case "petitioner-folded": {
      // Maneka Gandhi: Hands folded calmly together near lap/desk edge
      if (uL) rotateBoneWorld(uL, X, -0.24);
      if (uR) rotateBoneWorld(uR, X, -0.24);
      if (lL) {
        rotateBoneWorld(lL, X, -1.05);
        rotateBoneWorld(lL, Y, -0.48);
      }
      if (lR) {
        rotateBoneWorld(lR, X, -1.05);
        rotateBoneWorld(lR, Y, 0.48);
      }
      curlHandFingers(boneMap, "l", [0.44, 0.5, 0.55, 0.58], 0.3);
      curlHandFingers(boneMap, "r", [0.46, 0.52, 0.58, 0.62], 0.3);
      break;
    }

    case "counsel-writing": {
      // Junior Counsel: Right hand leaning forward taking notes; Left resting on lap/arm
      if (uL) rotateBoneWorld(uL, X, -0.14);
      if (lL) rotateBoneWorld(lL, X, -0.9);
      curlHandFingers(boneMap, "l", [0.4, 0.46, 0.52, 0.56], 0.25);

      if (uR) rotateBoneWorld(uR, X, -0.38);
      if (lR) {
        rotateBoneWorld(lR, X, -1.12);
        rotateBoneWorld(lR, Y, 0.32);
      }
      // Pinched writing grip
      curlHandFingers(boneMap, "r", [0.58, 0.66, 0.72, 0.76], 0.45);
      break;
    }

    case "counsel-assertive": {
      // State Senior Counsel: Right forearm resting upright near Constitution book, Left relaxed
      if (uL) {
        rotateBoneWorld(uL, Z, -0.1);
        rotateBoneWorld(uL, X, -0.16);
      }
      if (lL) rotateBoneWorld(lL, X, -0.96);
      curlHandFingers(boneMap, "l", [0.36, 0.42, 0.48, 0.52], 0.24);

      if (uR) rotateBoneWorld(uR, X, -0.34);
      if (lR) {
        rotateBoneWorld(lR, X, -1.24);
        rotateBoneWorld(lR, Y, 0.16);
      }
      if (hR) rotateBoneWorld(hR, Y, 0.28);
      curlHandFingers(boneMap, "r", [0.24, 0.3, 0.36, 0.42], 0.18);
      break;
    }

    default: {
      // counsel-relaxed
      if (uL) rotateBoneWorld(uL, X, -0.26);
      if (lL) {
        rotateBoneWorld(lL, X, -1.04);
        rotateBoneWorld(lL, Y, -0.26);
      }
      if (uR) {
        rotateBoneWorld(uR, Z, 0.1);
        rotateBoneWorld(uR, X, -0.15);
      }
      if (lR) rotateBoneWorld(lR, X, -0.9);
      curlHandFingers(boneMap, "l", [0.26, 0.32, 0.38, 0.42], 0.2);
      curlHandFingers(boneMap, "r", [0.42, 0.48, 0.54, 0.58], 0.25);
      break;
    }
  }
}

function buildRiggedCharacter(
  spec: CharacterSpec,
  assets: Record<string, GLTF>
): AnimatedCharacter {
  const root = new THREE.Group();
  const baseClone = SkeletonUtils.clone(assets["/models/base_body_anim.glb"].scene);
  root.add(baseClone);

  const isBehindSolidBench = spec.pose === "seated-judge";

  // Collect Skeleton Bone Map & Optimize Shadow / Inner Meshes for 60fps
  const boneMap = new Map<string, THREE.Bone>();
  baseClone.traverse((obj) => {
    if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
      const skinned = obj as THREE.SkinnedMesh;
      const name = skinned.name || "";

      // Hide interior mouth geometry (never visible in courtroom) to save 20 skinned meshes
      if (name === "Teeth" || name === "Tongue") {
        skinned.visible = false;
        return;
      }

      // Only primary skin mesh casts shadows (skip tiny brow/lash/eye shadows)
      skinned.castShadow = name === "base" && !isBehindSolidBench;
      skinned.receiveShadow = true;
      skinned.frustumCulled = false;

      for (const b of skinned.skeleton.bones) {
        boneMap.set(b.name, b);
      }
    }
  });

  // Recolor Skin, Eyes, Brows with calibrated GLTF tint gain
  tintMaterial(baseClone, (n) => n === "Skin", spec.skinHex, 0.54, undefined, 1.6129);
  tintMaterial(baseClone, (n) => n === "Iris", 0x3b2212, 0.22, undefined, 2.2222);
  tintMaterial(
    baseClone,
    (n) => n === "Eyebrow" || n === "Eyelash",
    spec.ageOld > 0.5 ? 0x5c5853 : 0x241a15,
    0.65,
    undefined,
    1.8182
  );

  // Attach Garments & Hair Bound to Shared Skeleton
  const attachPart = (
    url: string,
    colorHex: number,
    roughness: number,
    polyOffset: number,
    castShadow = true
  ) => {
    const gltf = assets[url];
    if (!gltf) return;
    const partClone = SkeletonUtils.clone(gltf.scene);
    tintMaterial(partClone, () => true, colorHex, roughness, polyOffset, 2.0);
    const meshes = rebindGarmentToSkeleton(partClone, boneMap, castShadow);
    for (const m of meshes) {
      root.add(m);
    }
  };

  if (spec.attire === "dress") {
    attachPart("/models/clothing_dress.glb", 0xc8bca2, 0.78, -1, true);
    attachPart("/models/clothing_shoes.glb", 0x3b261b, 0.5, -1, false);
  } else {
    // Judges' legs are completely occluded behind the solid mahogany bench; skip trousers/shoes on judges
    if (!isBehindSolidBench) {
      attachPart("/models/clothing_jeans.glb", 0x1e2028, 0.82, -1, false);
      attachPart("/models/clothing_shoes.glb", 0x1c1917, 0.42, -1, false);
    }
    attachPart(
      "/models/clothing_shirt.glb",
      0xbab8b2,
      0.72,
      -2,
      false // Covered by outer robe/jacket
    );
    if (spec.attire === "robe") {
      attachPart("/models/clothing_trenchcoat.glb", 0x1d1e25, 0.76, -4, true);
    } else {
      attachPart("/models/clothing_jacket.glb", 0x22242d, 0.72, -3, true);
    }
  }

  attachPart(spec.hairFile, spec.hairHex, 0.75, -1, true);

  // Sync Gender & Age Morph Targets Across All SkinnedMeshes
  applyMorphsToSkinnedMeshes(root, {
    gender_female: spec.gender === "female" ? 1 : 0,
    gender_male: spec.gender === "male" ? 1 : 0,
    age_old: spec.ageOld,
  });

  // Attach Glasses & Advocate Bands in Rest Pose
  root.updateMatrixWorld(true);
  const headBone = boneMap.get("head");
  const spine03Bone = boneMap.get("spine_03");
  if (spec.hasGlasses && headBone) {
    attachSpectaclesToHead(headBone, spec.gender === "female" ? -0.008 : 0);
  }
  if (spec.attire !== "dress" && spine03Bone) {
    attachAdvocateBandsToSpine(spine03Bone);
  }

  // Seated Legs Pose (for non-standing characters)
  const X = new THREE.Vector3(1, 0, 0);
  const thighL = boneMap.get("thigh_l");
  const thighR = boneMap.get("thigh_r");
  const calfL = boneMap.get("calf_l");
  const calfR = boneMap.get("calf_r");

  if (spec.pose !== "standing-advocate") {
    if (thighL) rotateBoneWorld(thighL, X, -1.46);
    if (thighR) rotateBoneWorld(thighR, X, -1.46);
    if (calfL) rotateBoneWorld(calfL, X, 1.46);
    if (calfR) rotateBoneWorld(calfR, X, 1.46);
  }

  // Individualized Arm, Wrist & Finger Pose per Character
  applyCharacterArmAndHandVariant(boneMap, spec.variant);

  // Store Base Quaternions for Silky-Smooth Layered Frame Animation
  const bones: Record<string, THREE.Bone> = {};
  const baseQuats: Record<string, THREE.Quaternion> = {};
  for (const key of [
    "spine_02",
    "neck_01",
    "head",
    "clavicle_r",
    "upperarm_r",
    "lowerarm_r",
    "hand_r",
    "upperarm_l",
  ]) {
    const b = boneMap.get(key);
    if (b) {
      bones[key] = b;
      baseQuats[key] = b.quaternion.clone();
    }
  }

  root.position.set(...spec.position);
  root.rotation.y = spec.rotationY;
  if (spec.scale) root.scale.setScalar(spec.scale);
  root.updateMatrixWorld(true);

  return {
    id: spec.id,
    root,
    pose: spec.pose,
    variant: spec.variant,
    phase: Math.random() * Math.PI * 2,
    bones,
    baseQuats,
  };
}

const CAST_SPECS: CharacterSpec[] = [
  // 5 Hon'ble Judges Seated on Elevated Dais
  {
    id: "judge-1",
    gender: "male",
    ageOld: 0.45,
    skinHex: 0xb07c5b,
    hairFile: "/models/hair_short02.glb",
    hairHex: 0x454340,
    attire: "robe",
    hasGlasses: true,
    pose: "seated-judge",
    variant: "judge-hands-clasped",
    position: [-3.2, 0.57, -3.96],
    rotationY: 0.08,
    scale: 1.03,
  },
  {
    id: "judge-2",
    gender: "female",
    ageOld: 0.35,
    skinHex: 0xbd8765,
    hairFile: "/models/hair_ponytail01.glb",
    hairHex: 0x1b1513,
    attire: "robe",
    pose: "seated-judge",
    variant: "judge-right-notes",
    position: [-1.6, 0.58, -3.96],
    rotationY: 0.04,
    scale: 1.01,
  },
  {
    id: "chief-justice",
    gender: "male",
    ageOld: 0.65,
    skinHex: 0xba8462,
    hairFile: "/models/hair_short02.glb",
    hairHex: 0x99968e,
    attire: "robe",
    hasGlasses: true,
    pose: "seated-judge",
    variant: "judge-chin-rest",
    position: [0, 0.6, -3.96],
    rotationY: 0,
    scale: 1.07,
  },
  {
    id: "judge-4",
    gender: "male",
    ageOld: 0.42,
    skinHex: 0xa26f4f,
    hairFile: "/models/hair_short04.glb",
    hairHex: 0x6b6863,
    attire: "robe",
    hasGlasses: true,
    pose: "seated-judge",
    variant: "judge-left-notes",
    position: [1.6, 0.57, -3.96],
    rotationY: -0.04,
    scale: 1.03,
  },
  {
    id: "judge-5",
    gender: "male",
    ageOld: 0.38,
    skinHex: 0xb6815f,
    hairFile: "/models/hair_short02.glb",
    hairHex: 0x26201d,
    attire: "robe",
    pose: "seated-judge",
    variant: "judge-armrests",
    position: [3.2, 0.57, -3.96],
    rotationY: -0.08,
    scale: 1.02,
  },

  // Senior Advocate Standing at Central Podium
  {
    id: "podium-advocate",
    gender: "female",
    ageOld: 0.12,
    skinHex: 0xbf8a68,
    hairFile: "/models/hair_ponytail01.glb",
    hairHex: 0x1a1412,
    attire: "robe",
    pose: "standing-advocate",
    variant: "advocate-orator",
    position: [-0.08, 0, -0.94],
    rotationY: Math.PI + 0.14,
    scale: 1.0,
  },

  // Petitioner (Maneka Gandhi) & Assisting Counsel at Left Front Table
  {
    id: "petitioner-citizen",
    gender: "female",
    ageOld: 0.0,
    skinHex: 0xc79270,
    hairFile: "/models/hair_ponytail01.glb",
    hairHex: 0x1a1412,
    attire: "dress",
    pose: "seated-petitioner",
    variant: "petitioner-folded",
    position: [-3.2, -0.2, 1.84],
    rotationY: Math.PI - 0.16,
    scale: 0.99,
  },
  {
    id: "petitioner-junior",
    gender: "male",
    ageOld: 0.15,
    skinHex: 0xae7958,
    hairFile: "/models/hair_short04.glb",
    hairHex: 0x1c1715,
    attire: "jacket",
    hasGlasses: true,
    pose: "seated-counsel",
    variant: "counsel-writing",
    position: [-1.9, -0.2, 1.84],
    rotationY: Math.PI - 0.06,
    scale: 1.0,
  },

  // State Senior Counsel & Junior Counsel at Right Front Table
  {
    id: "state-senior-counsel",
    gender: "male",
    ageOld: 0.45,
    skinHex: 0xb17d5c,
    hairFile: "/models/hair_short02.glb",
    hairHex: 0x3b3835,
    attire: "robe",
    hasGlasses: true,
    pose: "seated-counsel",
    variant: "counsel-assertive",
    position: [1.9, -0.2, 1.84],
    rotationY: Math.PI + 0.12,
    scale: 1.02,
  },
  {
    id: "state-junior-counsel",
    gender: "female",
    ageOld: 0.08,
    skinHex: 0xbd8765,
    hairFile: "/models/hair_short04.glb",
    hairHex: 0x1d1715,
    attire: "jacket",
    pose: "seated-counsel",
    variant: "counsel-relaxed",
    position: [3.2, -0.2, 1.84],
    rotationY: Math.PI + 0.18,
    scale: 0.99,
  },
];

export async function loadAndPopulateCourtroomCharacters(
  scene: THREE.Scene,
  isCancelled: () => boolean,
  onCharacterSpawned?: (ch: AnimatedCharacter) => void
): Promise<AnimatedCharacter[]> {
  const assets = await loadAllCharacterAssets();
  if (isCancelled()) return [];

  const result: AnimatedCharacter[] = [];
  // Prioritize visible Bench & Podium Advocate first, yielding between pairs so UI stays 60fps responsive
  const orderedSpecs = [
    ...CAST_SPECS.slice(0, 6),
    ...CAST_SPECS.slice(6),
  ];

  for (let i = 0; i < orderedSpecs.length; i++) {
    if (isCancelled()) return result;
    const ch = buildRiggedCharacter(orderedSpecs[i], assets);
    scene.add(ch.root);
    result.push(ch);
    onCharacterSpawned?.(ch);

    if (i % 2 === 1 && i < orderedSpecs.length - 1) {
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
    }
  }
  return result;
}

const tmpQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler();

/**
 * Multi-harmonic smooth procedural motion (breathing, natural head gaze, and flowing oratorical hand gestures).
 */
export function animateCourtroomCharacters(
  characters: AnimatedCharacter[],
  elapsedSec: number
) {
  for (const ch of characters) {
    const p = ch.phase;

    // 1. Subtle layered respiratory ribcage motion
    const spine = ch.bones["spine_02"];
    const baseSpine = ch.baseQuats["spine_02"];
    if (spine && baseSpine) {
      const breath =
        Math.sin(elapsedSec * 1.15 + p) * 0.011 +
        Math.sin(elapsedSec * 0.47 + p * 1.3) * 0.006;
      tmpEuler.set(breath, 0, 0);
      tmpQuat.setFromEuler(tmpEuler);
      spine.quaternion.copy(baseSpine).multiply(tmpQuat);
    }

    // 2. Smooth organic head & neck turn (non-repetitive dual-harmonic waves)
    const head = ch.bones["head"];
    const baseHead = ch.baseQuats["head"];
    if (head && baseHead) {
      const yawAmp = ch.pose === "standing-advocate" ? 0.07 : 0.045;
      const yaw =
        Math.sin(elapsedSec * 0.41 + p) * yawAmp +
        Math.sin(elapsedSec * 0.73 + p * 1.7) * (yawAmp * 0.45);
      const pitch =
        Math.sin(elapsedSec * 0.59 + p * 0.8) * 0.022 +
        Math.cos(elapsedSec * 0.29 + p) * 0.012;
      tmpEuler.set(pitch, yaw, 0);
      tmpQuat.setFromEuler(tmpEuler);
      head.quaternion.copy(baseHead).multiply(tmpQuat);
    }

    // 3. Fluid multi-joint rhetorical gestures for the arguing podium advocate
    if (ch.pose === "standing-advocate") {
      const uR = ch.bones["upperarm_r"];
      const baseUR = ch.baseQuats["upperarm_r"];
      const lR = ch.bones["lowerarm_r"];
      const baseLR = ch.baseQuats["lowerarm_r"];
      const hR = ch.bones["hand_r"];
      const baseHR = ch.baseQuats["hand_r"];

      const waveA = Math.sin(elapsedSec * 1.15 + p);
      const waveB = Math.sin(elapsedSec * 0.67 + p * 1.4);

      if (uR && baseUR) {
        tmpEuler.set(waveA * 0.055 + waveB * 0.03, 0, waveB * 0.025);
        tmpQuat.setFromEuler(tmpEuler);
        uR.quaternion.copy(baseUR).multiply(tmpQuat);
      }
      if (lR && baseLR) {
        tmpEuler.set((waveA * 0.065 - waveB * 0.03), waveB * 0.04, 0);
        tmpQuat.setFromEuler(tmpEuler);
        lR.quaternion.copy(baseLR).multiply(tmpQuat);
      }
      if (hR && baseHR) {
        tmpEuler.set(waveB * 0.06, 0, waveA * 0.04);
        tmpQuat.setFromEuler(tmpEuler);
        hR.quaternion.copy(baseHR).multiply(tmpQuat);
      }
    } else if (ch.variant === "counsel-writing") {
      // Subtle smooth note-taking wrist motion
      const lR = ch.bones["lowerarm_r"];
      const baseLR = ch.baseQuats["lowerarm_r"];
      if (lR && baseLR) {
        tmpEuler.set(
          Math.sin(elapsedSec * 2.1 + p) * 0.018,
          Math.cos(elapsedSec * 1.4 + p) * 0.022,
          0
        );
        tmpQuat.setFromEuler(tmpEuler);
        lR.quaternion.copy(baseLR).multiply(tmpQuat);
      }
    }
  }
}
