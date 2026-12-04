import * as THREE from "three";

/**
 * Generates paired wood diffuse + roughness maps for mahogany surfaces.
 */
export function createWoodMaps(rx = 2, ry = 1) {
  const diffCanvas = document.createElement("canvas");
  const roughCanvas = document.createElement("canvas");
  diffCanvas.width = roughCanvas.width = 512;
  diffCanvas.height = roughCanvas.height = 512;

  const dg = diffCanvas.getContext("2d");
  const rg = roughCanvas.getContext("2d");

  if (dg && rg) {
    const baseGrad = dg.createLinearGradient(0, 0, 0, 512);
    baseGrad.addColorStop(0, "#6d3219");
    baseGrad.addColorStop(0.5, "#5a2713");
    baseGrad.addColorStop(1, "#4a1e0d");
    dg.fillStyle = baseGrad;
    dg.fillRect(0, 0, 512, 512);

    rg.fillStyle = "#525252";
    rg.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 240; i++) {
      const y = Math.random() * 512;
      const alpha = 0.06 + Math.random() * 0.14;
      dg.strokeStyle = i % 3 === 0 ? "#8a4222" : "#240c04";
      dg.globalAlpha = alpha;
      dg.lineWidth = 1 + Math.random() * 3.5;

      rg.strokeStyle = i % 2 === 0 ? "#383838" : "#707070";
      rg.globalAlpha = alpha;
      rg.lineWidth = dg.lineWidth;

      const c1y = y + (Math.random() - 0.5) * 18;
      const c2y = y + (Math.random() - 0.5) * 18;

      dg.beginPath();
      dg.moveTo(0, y);
      dg.bezierCurveTo(170, c1y, 340, c2y, 512, y);
      dg.stroke();

      rg.beginPath();
      rg.moveTo(0, y);
      rg.bezierCurveTo(170, c1y, 340, c2y, 512, y);
      rg.stroke();
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  [map, roughnessMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, roughnessMap };
}

/**
 * Generates clean seamless cream travertine marble texture + subtle veining.
 */
export function createMarbleTexture(rx = 1, ry = 1) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d");
  if (g) {
    const grad = g.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, "#ede2cf");
    grad.addColorStop(0.5, "#e6d7be");
    grad.addColorStop(1, "#dfd0b6");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);

    // Organic travertine mineral veins
    for (let i = 0; i < 42; i++) {
      g.strokeStyle = i % 2 === 0 ? "rgba(182, 148, 108, 0.16)" : "rgba(255, 250, 240, 0.25)";
      g.lineWidth = 1 + Math.random() * 4;
      const y = Math.random() * 512;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(
        170,
        y + (Math.random() - 0.5) * 45,
        340,
        y + (Math.random() - 0.5) * 45,
        512,
        y + (Math.random() - 0.5) * 20
      );
      g.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a high-resolution seamless 1024px mahogany law library bookshelf texture.
 */
export function createLawBookshelfTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#1b0c06";
    g.fillRect(0, 0, 1024, 1024);

    const palettes = [
      "#6e1a1b",
      "#231815",
      "#571618",
      "#1b2d47",
      "#362116",
      "#26402e",
      "#7d221f",
    ];
    const rows = 8;
    const rowH = 1024 / rows;

    for (let r = 0; r < rows; r++) {
      const y0 = r * rowH;
      // Shelf plank
      const shelfGrad = g.createLinearGradient(0, y0 + rowH - 16, 0, y0 + rowH);
      shelfGrad.addColorStop(0, "#683019");
      shelfGrad.addColorStop(1, "#3b190b");
      g.fillStyle = shelfGrad;
      g.fillRect(0, y0 + rowH - 16, 1024, 16);

      // Top inner shadow
      g.fillStyle = "rgba(0,0,0,0.45)";
      g.fillRect(0, y0, 1024, 14);

      let x = 14;
      while (x < 1006) {
        // Vertical mahogany divider every ~330px
        if (x > 20 && (x % 336 < 22)) {
          g.fillStyle = "#522512";
          g.fillRect(x, y0, 18, rowH);
          x += 22;
          continue;
        }
        const bw = 18 + Math.floor(Math.random() * 14);
        const bh = rowH - 28 - Math.floor(Math.random() * 14);
        const by = y0 + rowH - 16 - bh;
        const col = palettes[(r * 13 + Math.floor(x)) % palettes.length];

        const spineGrad = g.createLinearGradient(x, 0, x + bw, 0);
        spineGrad.addColorStop(0, "#120906");
        spineGrad.addColorStop(0.25, col);
        spineGrad.addColorStop(0.75, col);
        spineGrad.addColorStop(1, "#0d0604");
        g.fillStyle = spineGrad;
        g.fillRect(x, by, bw, bh);

        // Gold foil bands (SCR / AIR style law volumes)
        g.fillStyle = "rgba(218, 176, 94, 0.78)";
        g.fillRect(x + 2, by + 12, bw - 4, 4);
        g.fillRect(x + 2, by + 22, bw - 4, 10);
        g.fillRect(x + 2, by + bh - 16, bw - 4, 3);

        x += bw + 2;
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an accurate 24-spoke Indian National Flag CanvasTexture.
 */
export function createIndianFlagTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 340;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#FF9933";
    g.fillRect(0, 0, 512, 114);
    g.fillStyle = "#F7F7F7";
    g.fillRect(0, 114, 512, 112);
    g.fillStyle = "#138808";
    g.fillRect(0, 226, 512, 114);

    const cx = 256;
    const cy = 170;
    const r = 44;
    g.strokeStyle = "#06038D";
    g.lineWidth = 4;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();

    g.fillStyle = "#06038D";
    g.beginPath();
    g.arc(cx, cy, 7, 0, Math.PI * 2);
    g.fill();

    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      g.lineWidth = 2;
      g.stroke();
    }

    const shade = g.createLinearGradient(0, 0, 512, 0);
    shade.addColorStop(0, "rgba(0,0,0,0.08)");
    shade.addColorStop(0.5, "rgba(255,255,255,0.06)");
    shade.addColorStop(1, "rgba(0,0,0,0.12)");
    g.fillStyle = shade;
    g.fillRect(0, 0, 512, 340);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates crisp gold-on-navy "CONSTITUTION OF INDIA" cover texture.
 */
export function createConstitutionCoverTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#121620";
    g.fillRect(0, 0, 512, 640);

    for (let i = 0; i < 1600; i++) {
      g.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.08)";
      g.fillRect(Math.random() * 512, Math.random() * 640, 2, 2);
    }

    g.strokeStyle = "#d9ad52";
    g.lineWidth = 10;
    g.strokeRect(24, 24, 464, 592);
    g.lineWidth = 2;
    g.strokeRect(36, 36, 440, 568);

    g.fillStyle = "#e6bc64";
    g.font = "bold 42px Georgia, serif";
    g.textAlign = "center";
    g.fillText("CONSTITUTION", 256, 250);
    g.font = "bold 38px Georgia, serif";
    g.fillText("OF INDIA", 256, 310);

    g.strokeStyle = "#d9ad52";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(156, 345);
    g.lineTo(356, 345);
    g.stroke();

    g.font = "600 18px Georgia, serif";
    g.fillText("SUPREME COURT EDITION", 256, 410);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft radial sprite texture for warm sunlit dust motes.
 */
export function createDustSpriteTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 228, 165, 0.95)");
    grad.addColorStop(0.45, "rgba(255, 210, 130, 0.35)");
    grad.addColorStop(1, "rgba(255, 210, 130, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(c);
}

/**
 * Builds a fluted classical marble column with plinth, Attic base, grooved shaft, and capital.
 */
export function createFlutedColumn(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  marbleMat: THREE.Material,
  trimMat: THREE.Material
) {
  const group = new THREE.Group();

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(radiusBottom * 2.75, 0.32, radiusBottom * 2.75),
    marbleMat
  );
  plinth.position.y = 0.16;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const baseTorus = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusBottom * 1.18, radiusBottom * 1.32, 0.24, 32),
    trimMat
  );
  baseTorus.position.y = 0.44;
  group.add(baseTorus);

  const shaftH = height - 1.15;
  const shaftGeom = new THREE.CylinderGeometry(radiusTop, radiusBottom, shaftH, 54, 8);
  const pos = shaftGeom.attributes.position;
  const v = new THREE.Vector3();
  const fluteCount = 20;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const angle = Math.atan2(v.z, v.x);
    const r = Math.hypot(v.x, v.z);
    if (r > 0.05) {
      const flute = Math.max(0, Math.cos(angle * fluteCount)) * -0.024;
      const scale = (r + flute) / r;
      v.x *= scale;
      v.z *= scale;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
  }
  shaftGeom.computeVertexNormals();

  const shaft = new THREE.Mesh(shaftGeom, marbleMat);
  shaft.position.y = 0.56 + shaftH / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  group.add(shaft);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop * 1.18, radiusTop * 1.02, 0.28, 32),
    trimMat
  );
  neck.position.y = height - 0.45;
  group.add(neck);

  const abacus = new THREE.Mesh(
    new THREE.BoxGeometry(radiusTop * 2.85, 0.28, radiusTop * 2.85),
    marbleMat
  );
  abacus.position.y = height - 0.16;
  abacus.castShadow = true;
  group.add(abacus);

  return group;
}

/**
 * Builds a draped Indian National Flag on a turned wooden staff with brass spear finial.
 */
export function createDrapedFlag(
  flagTex: THREE.Texture,
  woodMat: THREE.Material,
  goldMat: THREE.Material,
  side: -1 | 1
) {
  const group = new THREE.Group();

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 4.4, 16), woodMat);
  pole.position.y = 2.2;
  pole.castShadow = true;
  group.add(pole);

  const poleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.22, 20), goldMat);
  poleBase.position.y = 0.11;
  group.add(poleBase);

  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 16), goldMat);
  finial.position.y = 4.52;
  group.add(finial);

  const clothGeom = new THREE.PlaneGeometry(1.22, 1.56, 32, 22);
  const pos = clothGeom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const normX = (x + 0.61) / 1.22;
    const normY = (0.78 - y) / 1.56;

    const pleat = Math.sin(normX * Math.PI * 5.5) * (0.045 + normY * 0.055);
    const droopY = y - normX * 0.58;
    const pullX = x * (1 - normY * 0.22);
    pos.setXYZ(i, pullX, droopY, pleat);
  }
  clothGeom.computeVertexNormals();

  const clothMat = new THREE.MeshStandardMaterial({
    map: flagTex,
    side: THREE.DoubleSide,
    roughness: 0.78,
    metalness: 0.02,
  });

  const cloth = new THREE.Mesh(clothGeom, clothMat);
  cloth.position.set(side * -0.46, 3.5, 0.08);
  cloth.rotation.y = side * -0.35;
  cloth.rotation.z = side * 0.24;
  cloth.castShadow = true;
  group.add(cloth);

  return group;
}

/**
 * Builds a high-back burgundy tufted judicial chair with arched crest & gold Ashoka medallion.
 */
export function createJudgeChair(
  isChief: boolean,
  leatherMat: THREE.Material,
  woodMat: THREE.Material,
  goldMat: THREE.Material
) {
  const group = new THREE.Group();
  const scale = isChief ? 1.12 : 1.0;

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.66), leatherMat);
  seat.position.set(0, 0.8, 0.08);
  seat.castShadow = true;
  group.add(seat);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, 0.72, 14), woodMat);
  pedestal.position.set(0, 0.36, 0.06);
  group.add(pedestal);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.12, 0.13), leatherMat);
  back.position.set(0, 1.4, -0.22);
  back.rotation.x = -0.06;
  back.castShadow = true;
  group.add(back);

  const arch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.38, 0.13, 24, 1, false, 0, Math.PI),
    leatherMat
  );
  arch.rotation.z = Math.PI / 2;
  arch.rotation.y = Math.PI / 2;
  arch.position.set(0, 1.94, -0.26);
  group.add(arch);

  const crestEmblem = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.045, 16), goldMat);
  crestEmblem.rotation.x = Math.PI / 2;
  crestEmblem.position.set(0, 2.02, -0.17);
  group.add(crestEmblem);

  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.56), woodMat);
    arm.position.set(s * 0.38, 1.04, 0.06);
    group.add(arm);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 10), woodMat);
    post.position.set(s * 0.38, 0.91, 0.28);
    group.add(post);
  }

  group.scale.setScalar(scale);
  return group;
}

/**
 * Builds a warm brass wall sconce with glowing glass tulip shade.
 */
export function createWallSconce(goldMat: THREE.Material) {
  const group = new THREE.Group();

  const backplate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 16), goldMat);
  backplate.rotation.x = Math.PI / 2;
  group.add(backplate);

  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 8), goldMat);
  arm.rotation.x = Math.PI / 2;
  arm.position.z = 0.09;
  group.add(arm);

  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0xffe4ad,
    emissive: 0xffb347,
    emissiveIntensity: 2.0,
    roughness: 0.25,
  });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.055, 0.22, 16), shadeMat);
  shade.position.set(0, 0.13, 0.16);
  group.add(shade);

  return group;
}

/**
 * Builds a lush potted Areca palm for the ends of the Constitution Bench.
 */
export function createPottedPalm(goldMat: THREE.Material) {
  const group = new THREE.Group();
  const potMat = new THREE.MeshStandardMaterial({ color: 0x2b221c, roughness: 0.6 });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.44, 18), potMat);
  pot.position.y = 0.22;
  pot.castShadow = true;
  group.add(pot);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 10, 24), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.44;
  group.add(rim);

  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x2f6322,
    roughness: 0.52,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < 16; i++) {
    const yaw = (i / 16) * Math.PI * 2 + (i % 2) * 0.2;
    const tilt = 0.35 + (i % 3) * 0.24;
    const len = 0.72 + (i % 3) * 0.18;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.11, len, 5), leafMat);
    frond.position.set(
      Math.cos(yaw) * 0.18,
      0.56 + (1 - tilt) * 0.28,
      Math.sin(yaw) * 0.18
    );
    frond.rotation.order = "YXZ";
    frond.rotation.y = -yaw + Math.PI / 2;
    frond.rotation.x = tilt;
    frond.castShadow = true;
    group.add(frond);
  }
  return group;
}

/**
 * Builds a framed portrait assembly with beveled gold & mahogany outer molding.
 */
export function createFramedPortrait(
  portraitTex: THREE.Texture,
  woodMat: THREE.Material,
  goldMat: THREE.Material,
  width = 1.65,
  height = 2.15
) {
  const group = new THREE.Group();

  const backing = new THREE.Mesh(new THREE.BoxGeometry(width + 0.22, height + 0.22, 0.08), woodMat);
  backing.castShadow = true;
  group.add(backing);

  const goldInner = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.1, height + 0.1, 0.095),
    goldMat
  );
  group.add(goldInner);

  const canvasMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({ map: portraitTex, roughness: 0.42 })
  );
  canvasMesh.position.z = 0.055;
  group.add(canvasMesh);

  return group;
}
