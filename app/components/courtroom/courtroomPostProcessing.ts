import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

/**
 * Single-pass linear HDR color grade (teal shadow / warm amber highlight), radial lens vignette,
 * and subtle 35mm organic film grain designed to run immediately before OutputPass (ACES + sRGB).
 */
const MuseumNocturneGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.42 },
    uGrain: { value: 0.018 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec3 col = texel.rgb;

      // Subtle teal-shadow / honey-amber-highlight split grade in linear HDR space
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float shadowMask = 1.0 - smoothstep(0.0, 0.35, lum);
      float highlightMask = smoothstep(0.22, 1.1, lum);
      col *= mix(vec3(1.0), vec3(0.93, 1.0, 1.05), shadowMask * 0.55);
      col *= mix(vec3(1.0), vec3(1.08, 1.01, 0.9), highlightMask * 0.45);

      // Gentle radial lens vignette anchored around center-top chamber focus
      vec2 centered = vUv - vec2(0.5, 0.48);
      float dist = dot(centered, centered);
      float vig = clamp(1.0 - dist * uVignette * 2.1, 0.42, 1.0);
      col *= vig;

      // Subtle animated analog film grain (scaled gently in shadows & midtones)
      float noise = hash12(vUv * vec2(1280.0, 720.0) + fract(uTime * 17.0)) - 0.5;
      col = max(col + noise * uGrain, vec3(0.0));

      gl_FragColor = vec4(col, texel.a);
    }
  `,
};

export interface CourtroomComposerHandle {
  composer: EffectComposer;
  setSize: (w: number, h: number) => void;
  updateTime: (elapsedSec: number) => void;
  dispose: () => void;
}

export function createCourtroomComposer(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number,
  enableBloom: boolean
): CourtroomComposerHandle {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  let bloomPass: UnrealBloomPass | null = null;
  if (enableBloom) {
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, Math.floor(width * 0.5)), Math.max(1, Math.floor(height * 0.5))),
      0.16,
      0.38,
      0.86
    );
    composer.addPass(bloomPass);
  }

  const gradePass = new ShaderPass(MuseumNocturneGradeShader);
  composer.addPass(gradePass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  return {
    composer,
    setSize: (w: number, h: number) => {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(w, h);
      if (bloomPass) {
        bloomPass.setSize(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
      }
    },
    updateTime: (elapsedSec: number) => {
      gradePass.uniforms.uTime.value = elapsedSec;
    },
    dispose: () => {
      renderPass.dispose();
      bloomPass?.dispose();
      gradePass.dispose();
      outputPass.dispose();
      composer.dispose();
    },
  };
}

