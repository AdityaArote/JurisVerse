import * as THREE from "three";
import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SHOT_LIBRARY, type ShotDefinition, type ShotId } from "@/data/courtroom/shots";

export interface DirectorFrameFlags {
  freeLook: boolean;
  reducedMotion: boolean;
  longSpeechActive: boolean;
  isPortraitMobile: boolean;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Directs the Three.js PerspectiveCamera across scripted chamber shots with:
 * - Speaker-follow editorial hold (500ms default) before gliding
 * - Eased transitions interpolating position, lookAt, and FOV
 * - Subtle handheld low-frequency noise drift (disabled in reduced-motion mode)
 * - Slow dolly-in push during sustained speeches
 * - Clamped Free Look OrbitControls (±35° azimuth, ±15° polar, clamped distance)
 */
export class CameraDirector {
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;

  private activeShot: ShotDefinition;
  private pendingShot: ShotDefinition | null = null;
  private pendingHoldRemainingSec = 0;

  private transitioning = false;
  private transitionElapsed = 0;
  private transitionDuration = 1.1;

  private startPos = new THREE.Vector3();
  private startLook = new THREE.Vector3();
  private startFov = 45;

  private currentLook = new THREE.Vector3();
  private dollyOffset = 0;

  // Scratch vectors to avoid per-frame GC allocations
  private tmpGoalPos = new THREE.Vector3();
  private tmpGoalLook = new THREE.Vector3();
  private tmpDir = new THREE.Vector3();
  private tmpOffset = new THREE.Vector3();
  private tmpSpherical = new THREE.Spherical();
  private wasFreeLook = false;

  constructor(
    camera: THREE.PerspectiveCamera,
    controls: OrbitControls,
    initialShotId: ShotId = "establishing_wide"
  ) {
    this.camera = camera;
    this.controls = controls;
    this.activeShot = SHOT_LIBRARY[initialShotId] || SHOT_LIBRARY.establishing_wide;

    this.camera.position.set(...this.activeShot.position);
    this.currentLook.set(...this.activeShot.lookAt);
    this.camera.lookAt(this.currentLook);
    this.controls.target.copy(this.currentLook);
    this.controls.enabled = false;
  }

  /**
   * Queues a transition to the requested shot.
   * When triggered automatically by speaker/phase change, waits ~500ms before cutting so framing feels edited.
   */
  public requestShot(
    shotId: ShotId,
    options: { immediate?: boolean; holdMs?: number } = {}
  ) {
    const next = SHOT_LIBRARY[shotId];
    if (!next) return;
    if (next.id === this.activeShot.id && !this.pendingShot) return;

    const holdSec = options.immediate ? 0 : (options.holdMs ?? 500) / 1000;
    if (holdSec > 0) {
      this.pendingShot = next;
      this.pendingHoldRemainingSec = holdSec;
      return;
    }

    this.beginTransition(next);
  }

  private beginTransition(next: ShotDefinition) {
    this.pendingShot = null;
    this.pendingHoldRemainingSec = 0;
    this.activeShot = next;
    this.dollyOffset = 0;

    this.startPos.copy(this.camera.position);
    this.startLook.copy(this.currentLook);
    this.startFov = this.camera.fov;
    this.transitionElapsed = 0;
    this.transitionDuration = Math.max(0.25, next.transitionMs / 1000);
    this.transitioning = true;
  }

  private applyClampedOrbitLimits(shot: ShotDefinition) {
    const basePos = new THREE.Vector3(...shot.position);
    const baseLook = new THREE.Vector3(...shot.lookAt);
    this.tmpOffset.copy(basePos).sub(baseLook);
    this.tmpSpherical.setFromVector3(this.tmpOffset);

    const azClamp = THREE.MathUtils.degToRad(35);
    const polClamp = THREE.MathUtils.degToRad(15);

    this.controls.target.copy(baseLook);
    this.controls.minAzimuthAngle = this.tmpSpherical.theta - azClamp;
    this.controls.maxAzimuthAngle = this.tmpSpherical.theta + azClamp;
    this.controls.minPolarAngle = Math.max(0.22, this.tmpSpherical.phi - polClamp);
    this.controls.maxPolarAngle = Math.min(
      Math.PI / 2 - 0.04,
      this.tmpSpherical.phi + polClamp
    );
    this.controls.minDistance = Math.max(0.95, this.tmpSpherical.radius * 0.72);
    this.controls.maxDistance = Math.min(13.8, this.tmpSpherical.radius * 1.45);
    this.controls.update();
  }

  public update(dt: number, elapsedSec: number, flags: DirectorFrameFlags) {
    // Handle speaker-follow editorial hold timer
    if (this.pendingShot) {
      this.pendingHoldRemainingSec -= dt;
      if (this.pendingHoldRemainingSec <= 0) {
        this.beginTransition(this.pendingShot);
      }
    }

    // Handle Free Look mode transitions cleanly
    if (flags.freeLook !== this.wasFreeLook) {
      this.wasFreeLook = flags.freeLook;
      this.controls.enabled = flags.freeLook;
      if (flags.freeLook) {
        this.transitioning = false;
        this.applyClampedOrbitLimits(this.activeShot);
      } else {
        // Re-sync smooth return toward directed shot frame
        this.beginTransition(this.activeShot);
      }
    }

    if (flags.freeLook) {
      this.controls.update();
      return;
    }

    const baseFov = flags.isPortraitMobile
      ? Math.max(this.activeShot.fov + 10, 52)
      : this.activeShot.fov;

    this.tmpGoalPos.set(...this.activeShot.position);
    this.tmpGoalLook.set(...this.activeShot.lookAt);

    // Subtle slow dolly-in during long speech states
    if (flags.longSpeechActive && !flags.reducedMotion && this.activeShot.dollyInSpeed) {
      this.dollyOffset = Math.min(0.45, this.dollyOffset + this.activeShot.dollyInSpeed * dt);
      this.tmpDir.copy(this.tmpGoalLook).sub(this.tmpGoalPos).normalize();
      this.tmpGoalPos.addScaledVector(this.tmpDir, this.dollyOffset);
    } else if (!flags.longSpeechActive) {
      this.dollyOffset = THREE.MathUtils.lerp(this.dollyOffset, 0, Math.min(1, dt * 3));
    }

    // Subtle handheld multi-harmonic drift when reduced-motion is off
    if (!flags.reducedMotion) {
      const { amp, speed } = this.activeShot.drift;
      const t = elapsedSec * speed;
      const dx = Math.sin(t * 1.7) * amp + Math.cos(t * 0.9) * amp * 0.5;
      const dy = Math.sin(t * 1.3 + 1.1) * amp * 0.6;
      const dz = Math.cos(t * 1.1 + 0.5) * amp * 0.4;
      this.tmpGoalPos.x += dx;
      this.tmpGoalPos.y += dy;
      this.tmpGoalPos.z += dz;
      this.tmpGoalLook.x += dx * 0.35;
      this.tmpGoalLook.y += dy * 0.25;
    }

    if (this.transitioning) {
      if (this.activeShot.ease === "criticallyDamped") {
        const smooth = 1 - Math.exp(-3.4 * dt);
        this.camera.position.lerp(this.tmpGoalPos, smooth);
        this.currentLook.lerp(this.tmpGoalLook, smooth);
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, baseFov, smooth);
        this.camera.updateProjectionMatrix();

        if (
          this.camera.position.distanceTo(this.tmpGoalPos) < 0.015 &&
          this.currentLook.distanceTo(this.tmpGoalLook) < 0.015
        ) {
          this.transitioning = false;
        }
      } else {
        this.transitionElapsed = Math.min(
          this.transitionDuration,
          this.transitionElapsed + dt
        );
        const rawT = this.transitionElapsed / this.transitionDuration;
        const eased =
          this.activeShot.ease === "easeOutExpo"
            ? easeOutExpo(rawT)
            : easeInOutCubic(rawT);

        this.camera.position.lerpVectors(this.startPos, this.tmpGoalPos, eased);
        this.currentLook.lerpVectors(this.startLook, this.tmpGoalLook, eased);
        const nextFov = THREE.MathUtils.lerp(this.startFov, baseFov, eased);
        if (Math.abs(this.camera.fov - nextFov) > 0.02) {
          this.camera.fov = nextFov;
          this.camera.updateProjectionMatrix();
        }
        if (rawT >= 1) {
          this.transitioning = false;
        }
      }
    } else {
      // Smooth continuous drift settle
      const idleFollow = 1 - Math.exp(-4.5 * dt);
      this.camera.position.lerp(this.tmpGoalPos, idleFollow);
      this.currentLook.lerp(this.tmpGoalLook, idleFollow);
      if (Math.abs(this.camera.fov - baseFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, baseFov, idleFollow);
        this.camera.updateProjectionMatrix();
      }
    }

    this.camera.lookAt(this.currentLook);
    this.controls.target.copy(this.currentLook);
  }
}

