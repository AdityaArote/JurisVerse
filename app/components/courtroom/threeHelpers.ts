import * as THREE from "three";

/**
 * Computes a tangent-space normal map and roughness map from a height/luminance 2D canvas.
 */
function buildNormalAndRoughnessFromHeight(
  heightData: Float32Array,
  width: number,
  height: number,
  strength: number,
  rx: number,
  ry: number,
  roughMin = 0.24,
  roughMax = 0.56
) {
  const normCanvas = document.createElement("canvas");
  const roughCanvas = document.createElement("canvas");
  normCanvas.width = roughCanvas.width = width;
  normCanvas.height = roughCanvas.height = height;

  const ng = normCanvas.getContext("2d");
  const rg = roughCanvas.getContext("2d");

  if (ng && rg) {
    const nImg = ng.createImageData(width, height);
    const rImg = rg.createImageData(width, height);

    for (let y = 0; y < height; y++) {
      const ym = (y - 1 + height) % height;
      const yp = (y + 1) % height;
      for (let x = 0; x < width; x++) {
        const xm = (x - 1 + width) % width;
        const xp = (x + 1) % width;

        const dx = (heightData[y * width + xp] - heightData[y * width + xm]) * strength;
        const dy = (heightData[yp * width + x] - heightData[ym * width + x]) * strength;

        const nx = -dx;
        const ny = -dy;
        const nz = 1.0;
        const len = Math.hypot(nx, ny, nz) || 1;

        const idx = (y * width + x) * 4;
        nImg.data[idx] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
        nImg.data[idx + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
        nImg.data[idx + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
        nImg.data[idx + 3] = 255;

        const hVal = heightData[y * width + x];
        const rByte = Math.round((roughMax - hVal * (roughMax - roughMin)) * 255);
        rImg.data[idx] = rByte;
        rImg.data[idx + 1] = rByte;
        rImg.data[idx + 2] = rByte;
        rImg.data[idx + 3] = 255;
      }
    }

    ng.putImageData(nImg, 0, 0);
    rg.putImageData(rImg, 0, 0);
  }

  const normalMap = new THREE.CanvasTexture(normCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  [normalMap, roughnessMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 4;
  });

  return { normalMap, roughnessMap };
}

/**
 * Generates paired Burmese teak wood diffuse + normal + roughness maps.
 */
export function createWoodMaps(
  rx = 2,
  ry = 1,
  tone: "teak" | "darkTeak" | "floor" = "teak"
) {
  const size = 512;
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = diffCanvas.height = size;
  const dg = diffCanvas.getContext("2d");

  const heightData = new Float32Array(size * size);
  heightData.fill(0.5);

  const stops =
    tone === "floor"
      ? ["#33190c", "#261208", "#1d0c05"]
      : tone === "darkTeak"
      ? ["#361a0c", "#291207", "#1e0c05"]
      : ["#4f2612", "#3e1c0c", "#2d1307"];

  if (dg) {
    const baseGrad = dg.createLinearGradient(0, 0, 0, size);
    baseGrad.addColorStop(0, stops[0]);
    baseGrad.addColorStop(0.5, stops[1]);
    baseGrad.addColorStop(1, stops[2]);
    dg.fillStyle = baseGrad;
    dg.fillRect(0, 0, size, size);

    for (let i = 0; i < 300; i++) {
      const y = (i / 300) * size + (Math.random() - 0.5) * 4;
      const alpha = 0.07 + Math.random() * 0.14;
      const warmGrain = i % 3 === 0;
      dg.strokeStyle = warmGrain
        ? tone === "floor"
          ? "#592b15"
          : "#783a1b"
        : "#120602";
      dg.globalAlpha = alpha;
      dg.lineWidth = 1 + Math.random() * 3.0;

      const c1y = y + (Math.random() - 0.5) * 16;
      const c2y = y + (Math.random() - 0.5) * 16;

      dg.beginPath();
      dg.moveTo(0, y);
      dg.bezierCurveTo(170, c1y, 340, c2y, size, y);
      dg.stroke();
    }

    // Extract luminance back to float height map for realistic grain normals
    const pixels = dg.getImageData(0, 0, size, size).data;
    for (let i = 0; i < size * size; i++) {
      const idx = i * 4;
      const lum = (pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114) / 255;
      heightData[i] = lum;
    }

    // Subtle plank seams for polished wood floor
    if (tone === "floor") {
      dg.globalAlpha = 0.45;
      dg.strokeStyle = "#100602";
      dg.lineWidth = 2;
      for (let py = 64; py < size; py += 64) {
        dg.beginPath();
        dg.moveTo(0, py);
        dg.lineTo(size, py);
        dg.stroke();
        for (let sx = 0; sx < size; sx++) {
          heightData[py * size + sx] *= 0.35;
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(rx, ry);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const { normalMap, roughnessMap } = buildNormalAndRoughnessFromHeight(
    heightData,
    size,
    size,
    tone === "floor" ? 2.2 : 1.8,
    rx,
    ry,
    tone === "floor" ? 0.14 : 0.28,
    tone === "floor" ? 0.34 : 0.58
  );

  return { map, roughnessMap, normalMap };
}

/**
 * Derives a tangent-space normal map and roughness map directly from a loaded bitmap.
 */
export function deriveSurfaceMapsFromImage(
  image: HTMLImageElement,
  rx = 1,
  ry = 1,
  strength = 2.4,
  roughMin = 0.26,
  roughMax = 0.58
) {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const heightData = new Float32Array(size * size);

  if (g) {
    g.drawImage(image, 0, 0, size, size);
    const px = g.getImageData(0, 0, size, size).data;
    for (let i = 0; i < size * size; i++) {
      const idx = i * 4;
      heightData[i] =
        (px[idx] * 0.299 + px[idx + 1] * 0.587 + px[idx + 2] * 0.114) / 255;
    }
  }

  return buildNormalAndRoughnessFromHeight(
    heightData,
    size,
    size,
    strength,
    rx,
    ry,
    roughMin,
    roughMax
  );
}

/**
 * Generates dark charcoal-obsidian woven hall carpet runner texture.
 */
export function createAisleRunnerTexture(rx = 1, ry = 5) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#171310";
    g.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 4000; i++) {
      g.fillStyle = i % 2 === 0 ? "rgba(255,235,205,0.025)" : "rgba(0,0,0,0.18)";
      g.fillRect(Math.random() * 512, Math.random() * 512, 3, 2);
    }

    // Subtle muted brass woven edge borders
    g.fillStyle = "#6c5230";
    g.fillRect(16, 0, 5, 512);
    g.fillRect(491, 0, 5, 512);
    g.fillStyle = "#4a3821";
    g.fillRect(28, 0, 2, 512);
    g.fillRect(482, 0, 2, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates deep emerald leather table inlay texture.
 */
export function createGreenLeatherTexture(rx = 1, ry = 1) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#143022";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1200; i++) {
      g.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.09)";
      g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    g.strokeStyle = "rgba(194, 162, 109, 0.35)";
    g.lineWidth = 3;
    g.strokeRect(10, 10, 236, 236);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates dark moody mahogany law library bookshelf texture.
 */
export function createLawBookshelfTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#120905";
    g.fillRect(0, 0, 512, 512);

    const palettes = ["#421314", "#1b1411", "#381213", "#152130", "#26170f", "#18291d"];
    const rows = 5;
    const rowH = 512 / rows;

    for (let r = 0; r < rows; r++) {
      const y0 = r * rowH;
      const shelfGrad = g.createLinearGradient(0, y0 + rowH - 12, 0, y0 + rowH);
      shelfGrad.addColorStop(0, "#462111");
      shelfGrad.addColorStop(1, "#220f07");
      g.fillStyle = shelfGrad;
      g.fillRect(0, y0 + rowH - 12, 512, 12);

      g.fillStyle = "rgba(0,0,0,0.6)";
      g.fillRect(0, y0, 512, 10);

      let x = 10;
      while (x < 502) {
        const bw = 13 + Math.floor(Math.random() * 9);
        const bh = rowH - 22 - Math.floor(Math.random() * 10);
        const by = y0 + rowH - 12 - bh;
        const col = palettes[(r * 13 + Math.floor(x)) % palettes.length];

        const spineGrad = g.createLinearGradient(x, 0, x + bw, 0);
        spineGrad.addColorStop(0, "#0b0503");
        spineGrad.addColorStop(0.25, col);
        spineGrad.addColorStop(0.75, col);
        spineGrad.addColorStop(1, "#090402");
        g.fillStyle = spineGrad;
        g.fillRect(x, by, bw, bh);

        g.fillStyle = "rgba(194, 162, 109, 0.55)";
        g.fillRect(x + 2, by + 10, bw - 4, 2);
        g.fillRect(x + 2, by + 16, bw - 4, 6);
        g.fillRect(x + 2, by + bh - 12, bw - 4, 2);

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
 * Generates an accurate, crisp 2048px 24-spoke Indian National Flag CanvasTexture
 * in muted ceremonial tones suited to the dark Burmese teak chamber.
 */
export function createIndianFlagTexture() {
  const width = 2048;
  const height = 1368; // 3:2 ratio divisible cleanly into 3 equal 456px bands
  const bandH = height / 3;

  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const g = c.getContext("2d");
  if (g) {
    // Saffron on top, ivory-white center, deep green bottom (muted ceremonial palette)
    g.fillStyle = "#E58A2B";
    g.fillRect(0, 0, width, bandH);
    g.fillStyle = "#EDE6D6";
    g.fillRect(0, bandH, width, bandH);
    g.fillStyle = "#1F7A3A";
    g.fillRect(0, bandH * 2, width, bandH);

    // Ashoka Chakra centered on the white band, diameter ~0.8 of band height
    const cx = width / 2;
    const cy = height / 2;
    const diameter = bandH * 0.8;
    const outerR = diameter / 2; // ~182px
    const innerRimR = outerR * 0.87;
    const hubR = outerR * 0.19;

    const navy = "#1B2A6B";
    g.strokeStyle = navy;
    g.fillStyle = navy;

    // Outer wheel rim
    g.lineWidth = outerR * 0.13;
    g.beginPath();
    g.arc(cx, cy, outerR - g.lineWidth * 0.5, 0, Math.PI * 2);
    g.stroke();

    // Central hub
    g.beginPath();
    g.arc(cx, cy, hubR, 0, Math.PI * 2);
    g.fill();

    // 24 evenly spaced tapered spokes + 24 small inner-rim pips
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      const spokeMidR = hubR + (innerRimR - hubR) * 0.42;
      const perp = a + Math.PI / 2;
      const halfThick = outerR * 0.028;

      g.beginPath();
      g.moveTo(cx + Math.cos(a) * (hubR * 0.85), cy + Math.sin(a) * (hubR * 0.85));
      g.lineTo(
        cx + Math.cos(a) * spokeMidR + Math.cos(perp) * halfThick,
        cy + Math.sin(a) * spokeMidR + Math.sin(perp) * halfThick
      );
      g.lineTo(cx + Math.cos(a) * innerRimR, cy + Math.sin(a) * innerRimR);
      g.lineTo(
        cx + Math.cos(a) * spokeMidR - Math.cos(perp) * halfThick,
        cy + Math.sin(a) * spokeMidR - Math.sin(perp) * halfThick
      );
      g.closePath();
      g.fill();

      // Semicircular pip on inner edge between spokes
      const pipA = a + Math.PI / 24;
      g.beginPath();
      g.arc(
        cx + Math.cos(pipA) * (innerRimR - outerR * 0.01),
        cy + Math.sin(pipA) * (innerRimR - outerR * 0.01),
        outerR * 0.025,
        0,
        Math.PI * 2
      );
      g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a tileable plain-weave fabric normal map for realistic cloth microstructure.
 */
function createClothWeaveNormalMap(repeatX = 24, repeatY = 16) {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const warp = Math.sin((x / size) * Math.PI * 32);
      const weft = Math.sin((y / size) * Math.PI * 32);
      const checker = ((Math.floor(x / 4) + Math.floor(y / 4)) & 1) === 0 ? 1 : -1;
      const nx = warp * 0.28 * checker;
      const ny = weft * 0.28 * -checker;
      const nz = Math.sqrt(Math.max(0.01, 1 - nx * nx - ny * ny));
      data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates crisp gold-embossed "CONSTITUTION OF INDIA" dark leather cover texture.
 */
export function createConstitutionCoverTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "#2b110d";
    g.fillRect(0, 0, 512, 640);

    for (let i = 0; i < 1800; i++) {
      g.fillStyle = i % 2 === 0 ? "rgba(255,220,175,0.025)" : "rgba(0,0,0,0.12)";
      g.fillRect(Math.random() * 512, Math.random() * 640, 2, 2);
    }

    g.strokeStyle = "#c9a050";
    g.lineWidth = 10;
    g.strokeRect(24, 24, 464, 592);
    g.lineWidth = 2;
    g.strokeRect(38, 38, 436, 564);

    g.fillStyle = "#d9b466";
    g.font = "bold 42px Georgia, serif";
    g.textAlign = "center";
    g.fillText("CONSTITUTION", 256, 250);
    g.font = "bold 38px Georgia, serif";
    g.fillText("OF INDIA", 256, 310);

    g.strokeStyle = "#c9a050";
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
 * Soft radial sprite texture for warm sunlit dust motes & sconce halos.
 */
export function createDustSpriteTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 224, 155, 0.95)");
    grad.addColorStop(0.42, "rgba(255, 198, 112, 0.3)");
    grad.addColorStop(1, "rgba(255, 198, 112, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(c);
}

/**
 * Soft volumetric gradient beam texture for clerestory sun shafts.
 */
export function createVolumetricShaftTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const g = c.getContext("2d");
  if (g) {
    const vGrad = g.createLinearGradient(0, 0, 0, 512);
    vGrad.addColorStop(0, "rgba(255, 212, 138, 0.55)");
    vGrad.addColorStop(0.45, "rgba(255, 200, 120, 0.22)");
    vGrad.addColorStop(1, "rgba(255, 190, 100, 0)");
    g.fillStyle = vGrad;
    g.fillRect(0, 0, 256, 512);

    // Mask left/right edges into smooth Gaussian-like beam falloff
    g.globalCompositeOperation = "destination-in";
    const hGrad = g.createLinearGradient(0, 0, 256, 0);
    hGrad.addColorStop(0, "rgba(0,0,0,0)");
    hGrad.addColorStop(0.3, "rgba(0,0,0,0.8)");
    hGrad.addColorStop(0.5, "rgba(0,0,0,1)");
    hGrad.addColorStop(0.7, "rgba(0,0,0,0.8)");
    hGrad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = hGrad;
    g.fillRect(0, 0, 256, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a fluted carved Burmese teak pilaster column with antique brass capital & base trim.
 */
export function createFlutedColumn(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  woodMat: THREE.Material,
  brassMat: THREE.Material
) {
  const group = new THREE.Group();

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(radiusBottom * 2.7, 0.34, radiusBottom * 2.7),
    woodMat
  );
  plinth.position.y = 0.17;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const baseTorus = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusBottom * 1.15, radiusBottom * 1.28, 0.2, 28),
    woodMat
  );
  baseTorus.position.y = 0.44;
  group.add(baseTorus);

  const brassCollarLow = new THREE.Mesh(
    new THREE.TorusGeometry(radiusBottom * 1.08, 0.018, 8, 28),
    brassMat
  );
  brassCollarLow.rotation.x = Math.PI / 2;
  brassCollarLow.position.y = 0.56;
  group.add(brassCollarLow);

  const shaftH = height - 1.15;
  const shaftGeom = new THREE.CylinderGeometry(radiusTop, radiusBottom, shaftH, 48, 6);
  const pos = shaftGeom.attributes.position;
  const v = new THREE.Vector3();
  const fluteCount = 18;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const angle = Math.atan2(v.z, v.x);
    const r = Math.hypot(v.x, v.z);
    if (r > 0.05) {
      const flute = Math.max(0, Math.cos(angle * fluteCount)) * -0.022;
      const scale = (r + flute) / r;
      v.x *= scale;
      v.z *= scale;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
  }
  shaftGeom.computeVertexNormals();

  const shaft = new THREE.Mesh(shaftGeom, woodMat);
  shaft.position.y = 0.56 + shaftH / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  group.add(shaft);

  const neckBrass = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop * 1.14, radiusTop * 1.04, 0.16, 28),
    brassMat
  );
  neckBrass.position.y = height - 0.52;
  group.add(neckBrass);

  const capital = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop * 1.35, radiusTop * 1.06, 0.24, 24),
    woodMat
  );
  capital.position.y = height - 0.34;
  group.add(capital);

  const abacus = new THREE.Mesh(
    new THREE.BoxGeometry(radiusTop * 2.8, 0.24, radiusTop * 2.8),
    woodMat
  );
  abacus.position.y = height - 0.14;
  abacus.castShadow = true;
  group.add(abacus);

  return group;
}

/**
 * Builds a carved Burmese teak classical doorway with triangular pediment & carved frieze.
 */
export function createPedimentedDoorway(
  frameMat: THREE.Material,
  recessMat: THREE.Material,
  brassMat: THREE.Material
) {
  const group = new THREE.Group();

  // Outer carved jambs & lintel
  for (const sx of [-0.74, 0.74]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.05, 0.14), frameMat);
    jamb.position.set(sx, 1.525, 0);
    jamb.castShadow = true;
    jamb.receiveShadow = true;
    group.add(jamb);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.22, 0.16), frameMat);
  lintel.position.set(0, 3.12, 0.01);
  lintel.castShadow = true;
  group.add(lintel);

  // Triangular classical pediment
  const pedimentLeft = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.14, 0.18), frameMat);
  pedimentLeft.position.set(-0.44, 3.44, 0.02);
  pedimentLeft.rotation.z = 0.42;
  group.add(pedimentLeft);

  const pedimentRight = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.14, 0.18), frameMat);
  pedimentRight.position.set(0.44, 3.44, 0.02);
  pedimentRight.rotation.z = -0.42;
  group.add(pedimentRight);

  // Recessed dark door leaf + raised rail dividers
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.95, 0.06), recessMat);
  leaf.position.set(0, 1.475, -0.04);
  leaf.receiveShadow = true;
  group.add(leaf);

  const centerRail = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.08), frameMat);
  centerRail.position.set(0, 1.35, -0.02);
  group.add(centerRail);

  const brassKnob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), brassMat);
  brassKnob.position.set(0.48, 1.05, 0.03);
  group.add(brassKnob);

  return group;
}

/**
 * Builds a compact glass-fronted dark teak law cabinet so carved paneling stays dominant.
 */
export function createGlassLawCabinet(
  width: number,
  height: number,
  depth: number,
  bookshelfTex: THREE.Texture,
  darkTeakMat: THREE.Material,
  brassMat: THREE.Material
) {
  const group = new THREE.Group();

  const outer = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), darkTeakMat);
  outer.castShadow = true;
  outer.receiveShadow = true;
  group.add(outer);

  const books = new THREE.Mesh(
    new THREE.PlaneGeometry(width - 0.18, height - 0.24),
    new THREE.MeshStandardMaterial({ map: bookshelfTex, roughness: 0.78 })
  );
  books.position.z = depth / 2 + 0.005;
  group.add(books);

  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(width - 0.16, height - 0.2),
    new THREE.MeshStandardMaterial({
      color: 0x0c1412,
      roughness: 0.1,
      metalness: 0.18,
      transparent: true,
      opacity: 0.42,
    })
  );
  glass.position.z = depth / 2 + 0.018;
  group.add(glass);

  // Slim center divider & brass handle
  const stile = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, height - 0.12, 0.03),
    darkTeakMat
  );
  stile.position.z = depth / 2 + 0.025;
  group.add(stile);

  for (const s of [-0.08, 0.08]) {
    const pull = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.1, 0.025), brassMat);
    pull.position.set(s, 0, depth / 2 + 0.04);
    group.add(pull);
  }

  return group;
}

/**
 * Builds a limp, indoor ceremonial draped Indian National Flag (1.4x scale, 3:2 ratio,
 * 56x38 segments) pinned to the staff with 3 brass rings and a cloth sleeve,
 * featuring multi-layer vertical pleats, scalloped top hem, gravity sag,
 * fold-valley AO shading, and shadow depth/distance shaders.
 */
export function createDrapedFlag(
  flagTex: THREE.Texture,
  woodMat: THREE.Material,
  brassMat: THREE.Material,
  side: -1 | 1 = 1
) {
  const group = new THREE.Group();

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 4.4, 14), woodMat);
  pole.position.y = 2.2;
  pole.castShadow = true;
  group.add(pole);

  const poleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.22, 18), brassMat);
  poleBase.position.y = 0.11;
  group.add(poleBase);

  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.22, 14), brassMat);
  finial.position.y = 4.5;
  group.add(finial);

  // ~1.4x larger indoor ceremonial size in strict 3:2 ratio (1.76m x 1.173m)
  const flagWidth = 1.76;
  const flagHeight = 1.1733;
  const clothGeom = new THREE.PlaneGeometry(flagWidth, flagHeight, 56, 38);
  // Shift geometry so hoist edge is pinned at x = 0, top corner at y = 0
  clothGeom.translate(flagWidth / 2, -flagHeight / 2, 0);

  // Dark cloth hoist sleeve + 3 antique brass mounting rings (top, middle, bottom)
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: 0x221a15,
    roughness: 0.84,
    metalness: 0.04,
  });
  const hoistTopY = 4.35;
  const hoistSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, flagHeight + 0.04, 16),
    sleeveMat
  );
  hoistSleeve.position.y = hoistTopY - flagHeight / 2;
  hoistSleeve.castShadow = true;
  group.add(hoistSleeve);

  for (const vFrac of [0.03, 0.5, 0.97]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.011, 10, 22), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = hoistTopY - flagHeight * vFrac;
    group.add(ring);
  }

  const weaveNormalMap = createClothWeaveNormalMap(28, 19);

  const timeUniform = { value: 0 };
  const swayAmpUniform = { value: 0.008 };

  const patchFlagVertexShader = (
    shader: { vertexShader: string; uniforms: Record<string, THREE.IUniform> },
    withFoldAO: boolean
  ) => {
    shader.uniforms.uFlagTime = timeUniform;
    shader.uniforms.uSwayAmp = swayAmpUniform;
    shader.uniforms.uFlagWidth = { value: flagWidth };
    shader.uniforms.uFlagHeight = { value: flagHeight };

    const aoVaryingDecl = withFoldAO ? "varying float vFoldAO;\n" : "";

    shader.vertexShader =
      `
      uniform float uFlagTime;
      uniform float uSwayAmp;
      uniform float uFlagWidth;
      uniform float uFlagHeight;
      ${aoVaryingDecl}
      float sampleFlagPleat(float u, float vDown, float phaseShift) {
        // Phase chosen so u = 0.5 (Ashoka Chakra) sits cleanly on a gentle outward ridge
        float basePhase = 1.75;
        float p1 = sin(u * 10.99557 + vDown * 1.2 + basePhase + phaseShift);
        float p2 = sin(u * 21.99115 - vDown * 0.9 + 1.35 + phaseShift * 1.4) * 0.40;
        return (p1 + p2) / 1.40;
      }

      vec3 computeFlagPosition(vec3 p, out float outPleatNorm) {
        float u = clamp(p.x / uFlagWidth, 0.0, 1.0);
        float vDown = clamp(-p.y / uFlagHeight, 0.0, 1.0);
        float pinMask = smoothstep(0.0, 0.12, u);

        // Very slow subtle ambient sway shifting pleat phase slightly (0 when reduced-motion)
        float phaseShift = sin(uFlagTime * 0.30) * (uSwayAmp * 6.0);
        float pleatNorm = sampleFlagPleat(u, vDown, phaseShift);
        outPleatNorm = pleatNorm * pow(u, 0.85) * pinMask;

        // 3-4 deep indoor vertical pleats, amp ~0.12 of flag width
        float amp = uFlagWidth * 0.12;
        float zPleat = pleatNorm * amp * pow(u, 1.2) * (0.72 + 0.28 * vDown) * pinMask;

        // Extra fine wrinkles radiating near the 3 brass hoist rings
        float dRing = min(min(abs(vDown - 0.03), abs(vDown - 0.50)), abs(vDown - 0.97));
        float ringWrinkle = exp(-u * 10.0) * sin(dRing * 28.0) * 0.016 * smoothstep(0.0, 0.04, u);

        // Slow tiny ambient out-of-plane breath (<= 0.008m)
        float sway = sin(uFlagTime * 0.32 + u * 3.2 + vDown * 1.1) * uSwayAmp * pow(u, 1.3) * pinMask;

        // Pull cloth strongly inward under gravity (40-60% resting projection)
        float xPulled = p.x * (1.0 - 0.52 * pow(u, 1.3)) - u * 0.05 * vDown * pinMask;

        // Scalloped top edge from pleats + gravity sag at lower fly corner + wavy bottom hem
        float topScallop = -abs(pleatNorm) * 0.032 * (1.0 - vDown) * pinMask;
        float bottomWave = pleatNorm * 0.034 * vDown * pinMask;
        float gravitySag = -pow(u, 1.35) * (0.42 + 0.26 * vDown) * pinMask;
        float ringPinchY = (0.5 - vDown) * exp(-u * 12.0) * 0.014;

        return vec3(
          xPulled,
          p.y + gravitySag + topScallop + bottomWave + ringPinchY,
          p.z + zPleat + ringWrinkle + sway
        );
      }
      ` + shader.vertexShader;

    if (withFoldAO) {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <beginnormal_vertex>",
        `
        #include <beginnormal_vertex>
        {
          float eps = 0.012;
          float _unused0 = 0.0;
          float _unused1 = 0.0;
          float _unused2 = 0.0;
          vec3 _nPos = computeFlagPosition(position, _unused0);
          vec3 px = computeFlagPosition(position + vec3(eps, 0.0, 0.0), _unused1);
          vec3 py = computeFlagPosition(position + vec3(0.0, -eps, 0.0), _unused2);
          objectNormal = normalize(cross(py - _nPos, px - _nPos));
        }
        `
      );
    }

    const assignAO = withFoldAO
      ? "vFoldAO = clamp(0.84 + 0.18 * _vPleatAO, 0.70, 1.05);"
      : "";

    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
      float _vPleatAO = 0.0;
      vec3 transformed = computeFlagPosition(position, _vPleatAO);
      ${assignAO}
      `
    );
  };

  const clothMat = new THREE.MeshPhysicalMaterial({
    map: flagTex,
    normalMap: weaveNormalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughness: 0.85,
    metalness: 0.0,
    sheen: 0.4,
    sheenRoughness: 0.75,
    sheenColor: new THREE.Color(0xf0dfc0),
    side: THREE.DoubleSide,
  });

  clothMat.onBeforeCompile = (shader) => {
    patchFlagVertexShader(shader, true);
    shader.fragmentShader = `varying float vFoldAO;\n` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
      #include <map_fragment>
      diffuseColor.rgb *= vFoldAO;
      `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <lights_fragment_end>",
      `
      #include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.045 * vFoldAO;
      `
    );
  };
  clothMat.customProgramCacheKey = () => "jurisverse-ceremonial-flag-v2";

  const clothDepthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    side: THREE.DoubleSide,
  });
  clothDepthMat.onBeforeCompile = (shader) => {
    patchFlagVertexShader(shader, false);
  };
  clothDepthMat.customProgramCacheKey = () => "jurisverse-ceremonial-flag-depth-v2";

  const clothDistanceMat = new THREE.MeshDistanceMaterial({
    side: THREE.DoubleSide,
  });
  clothDistanceMat.onBeforeCompile = (shader) => {
    patchFlagVertexShader(shader, false);
  };
  clothDistanceMat.customProgramCacheKey = () => "jurisverse-ceremonial-flag-dist-v2";

  const cloth = new THREE.Mesh(clothGeom, clothMat);
  cloth.customDepthMaterial = clothDepthMat;
  cloth.customDistanceMaterial = clothDistanceMat;
  // Pinned directly into the hoist sleeve/rings and draped limp outward (+x) clear of emblem & pilaster
  cloth.position.set(side * 0.04, hoistTopY, 0.014);
  cloth.rotation.y = side * -0.22;
  cloth.rotation.z = side * -0.04;
  cloth.castShadow = true;
  cloth.receiveShadow = true;
  group.add(cloth);

  group.userData.updateFlag = (elapsedSec: number, reducedMotion: boolean) => {
    timeUniform.value = elapsedSec;
    swayAmpUniform.value = reducedMotion ? 0 : 0.008;
  };
  group.userData.disposeFlag = () => {
    clothGeom.dispose();
    clothMat.dispose();
    clothDepthMat.dispose();
    clothDistanceMat.dispose();
    weaveNormalMap.dispose();
    sleeveMat.dispose();
  };

  return group;
}

/**
 * Builds a high-back tufted obsidian black leather judicial chair with antique brass studs.
 */
export function createJudgeChair(
  isChief: boolean,
  blackLeatherMat: THREE.Material,
  darkTeakMat: THREE.Material,
  brassMat: THREE.Material
) {
  const group = new THREE.Group();
  const scale = isChief ? 1.12 : 1.0;

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.24, 0.72, 14),
    darkTeakMat
  );
  pedestal.position.set(0, 0.36, 0.06);
  group.add(pedestal);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.66), blackLeatherMat);
  seat.position.set(0, 0.8, 0.08);
  seat.castShadow = true;
  group.add(seat);

  // Carved wooden side stiles flanking the high leather backrest
  for (const s of [-1, 1]) {
    const stile = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1.24, 0.14), darkTeakMat);
    stile.position.set(s * 0.39, 1.46, -0.22);
    stile.rotation.x = -0.05;
    stile.castShadow = true;
    group.add(stile);
  }

  // Tall tufted black leather backrest
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.22, 0.13), blackLeatherMat);
  back.position.set(0, 1.48, -0.22);
  back.rotation.x = -0.05;
  back.castShadow = true;
  group.add(back);

  // Sculpted arched crown & teak top molding
  const arch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.39, 0.14, 24, 1, false, 0, Math.PI),
    blackLeatherMat
  );
  arch.rotation.z = Math.PI / 2;
  arch.rotation.y = Math.PI / 2;
  arch.position.set(0, 2.08, -0.25);
  group.add(arch);

  const teakCrestRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.032, 8, 22, Math.PI),
    darkTeakMat
  );
  teakCrestRim.position.set(0, 2.08, -0.25);
  group.add(teakCrestRim);

  // Brass diamond button tufting studs on front face of backrest
  const studGeom = new THREE.SphereGeometry(0.015, 6, 6);
  for (const rowY of [1.22, 1.48, 1.74]) {
    const rowCols = rowY === 1.48 ? [-0.22, 0, 0.22] : [-0.14, 0.14];
    for (const colX of rowCols) {
      const stud = new THREE.Mesh(studGeom, brassMat);
      stud.position.set(colX, rowY, -0.15);
      group.add(stud);
    }
  }

  // Brass emblem medallion on Chief Justice high crown
  if (isChief) {
    const crestEmblem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.04, 16),
      brassMat
    );
    crestEmblem.rotation.x = Math.PI / 2;
    crestEmblem.position.set(0, 2.22, -0.19);
    group.add(crestEmblem);
  }

  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.56), darkTeakMat);
    arm.position.set(s * 0.39, 1.04, 0.06);
    group.add(arm);
    const armPad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.42), blackLeatherMat);
    armPad.position.set(s * 0.39, 1.085, 0.06);
    group.add(armPad);
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.035, 0.24, 10),
      darkTeakMat
    );
    post.position.set(s * 0.39, 0.91, 0.28);
    group.add(post);
  }

  group.scale.setScalar(scale);
  return group;
}

/**
 * Builds a tufted high-backed carved wood & black leather counsel chair (scaled so GLB actors sit naturally).
 */
export function createCounselChair(
  blackLeatherMat: THREE.Material,
  darkTeakMat: THREE.Material,
  brassMat: THREE.Material
) {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 0.58), darkTeakMat);
  base.position.set(0, 0.48, 0);
  base.castShadow = true;
  group.add(base);

  const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.52), blackLeatherMat);
  cushion.position.set(0, 0.56, 0.02);
  group.add(cushion);

  for (const sx of [-0.28, 0.28]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 0.08), darkTeakMat);
    rail.position.set(sx, 0.96, -0.26);
    rail.castShadow = true;
    group.add(rail);
  }

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.84, 0.09), blackLeatherMat);
  back.position.set(0, 0.98, -0.26);
  back.castShadow = true;
  group.add(back);

  const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.09, 0.1), darkTeakMat);
  topRail.position.set(0, 1.42, -0.26);
  group.add(topRail);

  const studGeom = new THREE.SphereGeometry(0.012, 6, 6);
  for (const sx of [-0.14, 0.14]) {
    for (const sy of [0.85, 1.12]) {
      const stud = new THREE.Mesh(studGeom, brassMat);
      stud.position.set(sx, sy, -0.21);
      group.add(stud);
    }
  }

  return group;
}

/**
 * Builds a classic emerald-green shaded antique brass banker desk lamp.
 */
export function createBankerLamp(
  brassMat: THREE.Material,
  greenGlassMat: THREE.Material
) {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.032, 16), brassMat);
  base.position.y = 0.016;
  group.add(base);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.26, 8), brassMat);
  stem.position.set(0, 0.15, -0.02);
  stem.rotation.x = 0.22;
  group.add(stem);

  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.22, 14, 1, false, 0, Math.PI),
    greenGlassMat
  );
  shade.rotation.z = Math.PI / 2;
  shade.position.set(0, 0.27, 0.02);
  group.add(shade);

  const bulbGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.028, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd280 })
  );
  bulbGlow.position.set(0, 0.255, 0.02);
  group.add(bulbGlow);

  return group;
}

/**
 * Builds a warm brass wall sconce with glowing glass tulip shade.
 */
export function createWallSconce(brassMat: THREE.Material) {
  const group = new THREE.Group();

  const backplate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.035, 14),
    brassMat
  );
  backplate.rotation.x = Math.PI / 2;
  group.add(backplate);

  const arm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.16, 8),
    brassMat
  );
  arm.rotation.x = Math.PI / 2;
  arm.position.z = 0.08;
  group.add(arm);

  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0xffdfa8,
    emissive: 0xffa63d,
    emissiveIntensity: 1.75,
    roughness: 0.3,
  });
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.05, 0.2, 14),
    shadeMat
  );
  shade.position.set(0, 0.12, 0.15);
  group.add(shade);

  return group;
}

/**
 * Builds a lush dark-forest Areca palm for flanking the bench cleanly in low light.
 */
export function createPottedPalm(brassMat: THREE.Material) {
  const group = new THREE.Group();
  const potMat = new THREE.MeshStandardMaterial({ color: 0x241a13, roughness: 0.65 });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.19, 0.42, 16), potMat);
  pot.position.y = 0.21;
  pot.castShadow = true;
  group.add(pot);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 8, 22), brassMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.42;
  group.add(rim);

  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x1b3a17,
    roughness: 0.58,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < 14; i++) {
    const yaw = (i / 14) * Math.PI * 2 + (i % 2) * 0.2;
    const tilt = 0.38 + (i % 3) * 0.22;
    const len = 0.68 + (i % 3) * 0.16;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.1, len, 5), leafMat);
    frond.position.set(
      Math.cos(yaw) * 0.16,
      0.54 + (1 - tilt) * 0.25,
      Math.sin(yaw) * 0.16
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
 * Builds a museum-framed portrait with carved teak outer border, thin brass liner & overhead picture light.
 */
export function createFramedPortrait(
  portraitTex: THREE.Texture,
  darkTeakMat: THREE.Material,
  brassMat: THREE.Material,
  width = 1.48,
  height = 1.94
) {
  const group = new THREE.Group();

  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.22, height + 0.22, 0.08),
    darkTeakMat
  );
  backing.castShadow = true;
  group.add(backing);

  const brassInner = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.06, height + 0.06, 0.092),
    brassMat
  );
  group.add(brassInner);

  const canvasMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({ map: portraitTex, roughness: 0.46 })
  );
  canvasMesh.position.z = 0.052;
  group.add(canvasMesh);

  // Brass museum picture-light hood mounted above frame
  const hoodArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8),
    brassMat
  );
  hoodArm.rotation.x = Math.PI / 2;
  hoodArm.position.set(0, height / 2 + 0.16, 0.12);
  group.add(hoodArm);

  const hoodTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.48, 12),
    brassMat
  );
  hoodTube.rotation.z = Math.PI / 2;
  hoodTube.position.set(0, height / 2 + 0.16, 0.22);
  group.add(hoodTube);

  return group;
}
