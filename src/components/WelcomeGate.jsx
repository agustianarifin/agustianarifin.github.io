import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Locked permanent preset: Opsi 3 · Wispy Silk (48 ultra-fine long fur shells)
const WISPY_SILK = {
  shells: 48,
  minR: 0.65,
  maxR: 1.26,
  freqFine: 68.0,
  freqClump: 26.0,
  clumpWeight: 0.24,
  droop: 0.065,
  curl: 0.055,
  tipAlpha: 0.62,
  softness: 0.22,
};

const FUR_VERTEX_SHADER = `
  uniform float uShellIndex;
  uniform float uTime;
  uniform float uDroop;
  uniform float uCurl;

  varying vec3 vLocalPos;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;

  void main() {
    float h = uShellIndex;
    float h2 = h * h;

    vec3 pos = position;
    // Gentle long silky sway + soft gravity droop
    pos.x += sin(uTime * 1.9 + position.y * 4.2 + position.z * 2.4) * h2 * uCurl;
    pos.z += cos(uTime * 1.6 + position.x * 4.0) * h2 * (uCurl * 0.75);
    pos.y += cos(uTime * 1.7 + position.x * 4.2) * h2 * (uCurl * 0.5) - h2 * uDroop;

    vLocalPos = normalize(position);

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

// Volumetric 48-shell Wispy Silk fur shader with dynamic 360° eye-socket parting & plush AO
// so all 3 eye expressions physically nestle inside the fur instead of floating on top.
const FUR_FRAGMENT_SHADER = `
  precision highp float;

  uniform float uShellIndex;
  uniform float uFreqFine;
  uniform float uFreqClump;
  uniform float uClumpWeight;
  uniform float uTipAlpha;
  uniform float uSoftness;
  uniform vec2 uEyeLook; // x = yaw, y = pitch matching eyesOrbitalPivot

  varying vec3 vLocalPos;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);
    return mix(nxy0, nxy1, f.z);
  }

  // Rotate base eye direction identically to Three.js Euler XYZ (pitch X, then yaw Y)
  vec3 rotateEyeDir(vec3 v, float pitch, float yaw) {
    float cx = cos(pitch);
    float sx = sin(pitch);
    vec3 rx = vec3(v.x, v.y * cx - v.z * sx, v.y * sx + v.z * cx);

    float cy = cos(yaw);
    float sy = sin(yaw);
    return vec3(rx.x * cy + rx.z * sy, rx.y, -rx.x * sy + rx.z * cy);
  }

  void main() {
    float h = uShellIndex;
    vec3 p = normalize(vLocalPos);

    // Dynamic eye-socket positions following the 360° eye gaze
    vec3 leftEyeDir = normalize(rotateEyeDir(vec3(-0.215, 0.02, 0.96), uEyeLook.y, uEyeLook.x));
    vec3 rightEyeDir = normalize(rotateEyeDir(vec3(0.215, 0.02, 0.96), uEyeLook.y, uEyeLook.x));
    float dEye = min(length(p - leftEyeDir), length(p - rightEyeDir));

    // Gently part outer wispy fibers around the eyes while letting delicate rim wisps hug the edges
    float eyeParting = smoothstep(0.075, 0.23, dEye);

    vec3 curledP = normalize(p + vec3(
      sin(p.y * 8.0) * h * 0.04,
      -h * 0.035,
      cos(p.x * 8.0) * h * 0.04
    ));

    float fineStrands = noise3D(curledP * uFreqFine);
    float microFuzz = noise3D(curledP * (uFreqFine * 1.85) + vec3(4.2, -2.7, 1.9));
    float softClumps = noise3D(curledP * uFreqClump + vec3(-1.3, 3.1, 2.4));

    float fineWeight = 1.0 - uClumpWeight;
    float strandHeight =
      fineStrands * (fineWeight * 0.72) +
      microFuzz * (fineWeight * 0.34) +
      softClumps * (uClumpWeight * 1.15);

    // Shorten outer tips right in front of the eyes so eyes sit snugly inside the plush ball
    strandHeight *= mix(0.32, 1.0, eyeParting);

    float alpha = 1.0;
    if (h > 0.001) {
      float taper = smoothstep(h * 0.90 - uSoftness, h * 0.90 + uSoftness, strandHeight);
      float tipFade = 1.0 - smoothstep(0.62, 1.0, h) * (1.0 - uTipAlpha * 0.55);
      // Extra soft feathering over the eye center on outermost shells
      float frontEyeFade = mix(1.0, smoothstep(0.06, 0.19, dEye), smoothstep(0.45, 0.85, h));
      alpha = taper * tipFade * uTipAlpha * frontEyeFade;
      if (alpha < 0.018) discard;
    }

    // Sampled Holo Glass Caustic pastel opalescent palette
    vec3 glacierAqua = vec3(0.812, 0.886, 0.965);   // #cfe2f6
    vec3 icePeriwinkle = vec3(0.867, 0.902, 0.984); // #dde6fb
    vec3 opalLavender = vec3(0.914, 0.914, 0.992);  // #e9e9fd
    vec3 softLilac = vec3(0.808, 0.843, 0.949);     // #ced7f2
    vec3 pearlMist = vec3(0.965, 0.972, 0.998);     // #f6f8ff

    float gradA = clamp(p.x * 0.5 + 0.5, 0.0, 1.0);
    float gradB = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 baseCol = mix(glacierAqua, opalLavender, gradA);
    baseCol = mix(softLilac, baseCol, 0.44 + gradB * 0.56);
    baseCol = mix(baseCol, icePeriwinkle, softClumps * 0.36);

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(vViewDir);
    vec3 L1 = normalize(vec3(0.52, 0.82, 0.78));
    vec3 L2 = normalize(vec3(-0.75, 0.25, 0.45));

    float wrapDiff = clamp((dot(N, L1) + 0.78) / 1.78, 0.0, 1.0);
    float fillDiff = clamp((dot(N, L2) + 0.85) / 1.85, 0.0, 1.0);
    float lighting = 0.74 + wrapDiff * 0.24 + fillDiff * 0.08;

    // Soft plush recess ambient occlusion right behind & around each eye socket
    float socketAO = mix(0.83, 1.0, smoothstep(0.05, 0.25, dEye));
    float rootAO = mix(0.80, 1.06, pow(h, 0.62));
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.15);

    vec3 col = baseCol * lighting * rootAO * socketAO;
    col = mix(col, pearlMist, fresnel * (0.34 + h * 0.38));

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Clean blank-white entrance gate with permanent Wispy Silk 3D fluffy mascot:
 * - Real 3D solid-black plush-bead eyes physically nestled into parted fur
 *   sockets (depthTest: true + dynamic socket AO) across all 3 expressions
 * - 360° cursor eye tracking
 * - Idle: deadpan half-lidded tsundere look
 * - Mascot hover: flat deadpan "- -" look (zero shaking)
 * - "Buka" button hover: happy "^ ^" smiling eyes & cheerful bounce
 */
export default function WelcomeGate({
  reducedMotion = false,
  isExiting = false,
  onOpen,
}) {
  const mountRef = useRef(null);
  const moodRef = useRef('tsundere'); // 'tsundere' | 'shy' | 'happy'
  const cursorNormRef = useRef({ x: 0, y: -0.25 });
  const reducedRef = useRef(reducedMotion);
  const exitingRef = useRef(isExiting);
  const hasOpenedRef = useRef(false);

  const [moodUi, setMoodUi] = useState('tsundere');

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    exitingRef.current = isExiting;
  }, [isExiting]);

  const setMood = (next) => {
    if (moodRef.current !== next) {
      moodRef.current = next;
      setMoodUi(next);
    }
  };

  const triggerOpen = (event) => {
    if (hasOpenedRef.current) return;
    hasOpenedRef.current = true;
    onOpen(event);
  };

  // Permanent Wispy Silk Three.js Mascot
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = 300;
    const height = 276;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0.06, 5.15);
    camera.lookAt(0, -0.02, 0);

    // Soft studio lights shared by the 3D plush-bead eyes so they match the fur lighting
    const hemiLight = new THREE.HemisphereLight('#f2f6ff', '#cfd9f2', 1.35);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight('#ffffff', 1.25);
    keyLight.position.set(2.4, 3.8, 4.2);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight('#cfe2f6', 0.65);
    fillLight.position.set(-3.0, 1.0, 2.5);
    scene.add(fillLight);

    const geometries = [];
    const materials = [];
    const trackGeo = (g) => {
      geometries.push(g);
      return g;
    };
    const trackMat = (m) => {
      materials.push(m);
      return m;
    };

    const mascotRoot = new THREE.Group();
    scene.add(mascotRoot);

    const sharedTimeUniform = { value: 0 };
    const sharedEyeLookUniform = { value: new THREE.Vector2(0, 0) };
    const baseSphereGeo = trackGeo(new THREE.SphereGeometry(1.0, 48, 36));
    const shellCount = WISPY_SILK.shells;

    for (let i = 0; i < shellCount; i += 1) {
      const h = i / (shellCount - 1);
      const radius = THREE.MathUtils.lerp(
        WISPY_SILK.minR,
        WISPY_SILK.maxR,
        h
      );
      const mat = trackMat(
        new THREE.ShaderMaterial({
          vertexShader: FUR_VERTEX_SHADER,
          fragmentShader: FUR_FRAGMENT_SHADER,
          uniforms: {
            uShellIndex: { value: h },
            uTime: sharedTimeUniform,
            uEyeLook: sharedEyeLookUniform,
            uFreqFine: { value: WISPY_SILK.freqFine },
            uFreqClump: { value: WISPY_SILK.freqClump },
            uClumpWeight: { value: WISPY_SILK.clumpWeight },
            uDroop: { value: WISPY_SILK.droop },
            uCurl: { value: WISPY_SILK.curl },
            uTipAlpha: { value: WISPY_SILK.tipAlpha },
            uSoftness: { value: WISPY_SILK.softness },
          },
          transparent: i > 0,
          depthWrite: i === 0,
          depthTest: true,
        })
      );

      const shellMesh = new THREE.Mesh(baseSphereGeo, mat);
      shellMesh.scale.setScalar(radius);
      shellMesh.renderOrder = i;
      mascotRoot.add(shellMesh);
    }

    // Real 3D tactile solid-black plush-bead eye material (depthTest: true so outer fur wisps hug the edges!)
    const plushEyeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#161c29',
        roughness: 0.30,
        metalness: 0.04,
        clearcoat: 0.45,
        clearcoatRoughness: 0.34,
      })
    );

    // Orbital pivot at sphere center so eyes glide smoothly in all 360° cursor directions
    const eyesOrbitalPivot = new THREE.Group();
    mascotRoot.add(eyesOrbitalPivot);

    // 1) IDLE TSUNDERE EYES: beveled 3D solid-black D-shape beads nestled inside the plush fur
    const tsundereEyesGroup = new THREE.Group();
    eyesOrbitalPivot.add(tsundereEyesGroup);

    const buildTsundereBeadGeo = () => {
      const shape = new THREE.Shape();
      shape.moveTo(-0.088, 0.02);
      shape.lineTo(0.088, 0.02);
      shape.absarc(0, 0.02, 0.088, 0, Math.PI, true);
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.022,
        bevelSize: 0.014,
        bevelSegments: 6,
        curveSegments: 20,
      });
      geo.center();
      return trackGeo(geo);
    };

    const tsundereBeadGeo = buildTsundereBeadGeo();

    const buildTsundereEye = (side) => {
      const g = new THREE.Group();
      // Nestled right into the mid-plush fur layer (z = 0.89) so wisps softly frame its edges
      g.position.set(side * 0.215, 0.02, 0.895);
      g.rotation.y = side * 0.21;
      g.rotation.z = side * 0.08;

      const eyeMesh = new THREE.Mesh(tsundereBeadGeo, plushEyeMat);
      eyeMesh.scale.set(1.0, 1.04, 1.0);
      g.add(eyeMesh);

      tsundereEyesGroup.add(g);
      return { g, eyeMesh, side };
    };

    const tsundereEyes = [buildTsundereEye(-1), buildTsundereEye(1)];

    // 2) HOVER MASCOT ("SHY/FLAT"): 3D smooth capsule "- -" bars nestled inside the fur socket
    const shyEyesGroup = new THREE.Group();
    shyEyesGroup.visible = false;
    eyesOrbitalPivot.add(shyEyesGroup);

    const buildFlatDeadpanEye = (side) => {
      const flatGroup = new THREE.Group();
      flatGroup.position.set(side * 0.215, 0.015, 0.91);
      flatGroup.rotation.y = side * 0.21;

      const flatBar = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.025, 0.125, 10, 16)),
        plushEyeMat
      );
      flatBar.rotation.z = Math.PI / 2;
      flatGroup.add(flatBar);

      shyEyesGroup.add(flatGroup);
      return flatGroup;
    };

    const shyEyes = [buildFlatDeadpanEye(-1), buildFlatDeadpanEye(1)];

    // 3) HOVER "BUKA" BUTTON ("HAPPY"): 3D rounded "^ ^" smiling tubes nestled inside the fur socket
    const happyEyesGroup = new THREE.Group();
    happyEyesGroup.visible = false;
    eyesOrbitalPivot.add(happyEyesGroup);

    const buildHappyArcEye = (side) => {
      const hGroup = new THREE.Group();
      hGroup.position.set(side * 0.215, 0.025, 0.905);
      hGroup.rotation.y = side * 0.21;

      const pts = [
        new THREE.Vector3(-0.095, -0.032, -0.018),
        new THREE.Vector3(-0.045, 0.032, 0.008),
        new THREE.Vector3(0.0, 0.056, 0.018),
        new THREE.Vector3(0.045, 0.032, 0.008),
        new THREE.Vector3(0.095, -0.032, -0.018),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 24, 0.027, 12, false));
      const tubeMesh = new THREE.Mesh(tubeGeo, plushEyeMat);
      hGroup.add(tubeMesh);

      const capGeo = trackGeo(new THREE.SphereGeometry(0.027, 12, 10));
      const capL = new THREE.Mesh(capGeo, plushEyeMat);
      capL.position.copy(pts[0]);
      hGroup.add(capL);

      const capR = new THREE.Mesh(capGeo, plushEyeMat);
      capR.position.copy(pts[pts.length - 1]);
      hGroup.add(capR);

      happyEyesGroup.add(hGroup);
      return hGroup;
    };

    const happyEyes = [buildHappyArcEye(-1), buildHappyArcEye(1)];

    // Soft floating floor shadow under the fluffy ball
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: '#b4c5e4',
        transparent: true,
        opacity: 0.22,
      })
    );
    const shadowDisc = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.86, 32)),
      shadowMat
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -1.36, 0);
    shadowDisc.renderOrder = -1;
    scene.add(shadowDisc);

    // Track cursor across the entire viewport in all directions relative to mascot center
    const handleWindowPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const normX = THREE.MathUtils.clamp(
        (event.clientX - cx) / Math.max(240, window.innerWidth * 0.42),
        -1,
        1
      );
      const normY = THREE.MathUtils.clamp(
        -(event.clientY - cy) / Math.max(220, window.innerHeight * 0.42),
        -1,
        1
      );
      cursorNormRef.current = { x: normX, y: normY };

      const localDx = (event.clientX - cx) / (rect.width * 0.5);
      const localDy = (event.clientY - cy) / (rect.height * 0.5);
      const overMascot = Math.hypot(localDx, localDy) < 0.85;

      if (moodRef.current !== 'happy') {
        setMood(overMascot ? 'shy' : 'tsundere');
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, {
      passive: true,
    });

    let elapsed = 0;
    let shyBlend = 0;
    let happyBlend = 0;
    let last = performance.now();
    let rafId = 0;

    renderer.render(scene, camera);

    const animate = (now) => {
      // Freeze the 48-shell mascot immediately when exiting so GPU is 100% free for the wave sweep
      if (exitingRef.current) return;
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const mood = moodRef.current;
      const targetShy = mood === 'shy' ? 1 : 0;
      const targetHappy = mood === 'happy' ? 1 : 0;

      if (reducedRef.current) {
        tsundereEyesGroup.visible = mood === 'tsundere';
        shyEyesGroup.visible = mood === 'shy';
        happyEyesGroup.visible = mood === 'happy';
        renderer.render(scene, camera);
        return;
      }

      elapsed += dt;
      sharedTimeUniform.value = elapsed;

      shyBlend += (targetShy - shyBlend) * Math.min(1, dt * 11);
      happyBlend += (targetHappy - happyBlend) * Math.min(1, dt * 11);

      const c = cursorNormRef.current;

      // Calm float (idle), gentle tuck with ZERO shaking (shy), cheerful hop (happy)
      const idleFloat = Math.sin(elapsed * 2.0) * 0.055;
      const happyHop = Math.abs(Math.sin(elapsed * 4.4)) * 0.12 * happyBlend;
      const shyTuckY = -0.07 * shyBlend;

      mascotRoot.position.x += (0 - mascotRoot.position.x) * 0.1;
      mascotRoot.position.y =
        idleFloat * (1 - happyBlend * 0.5) + happyHop + shyTuckY;
      mascotRoot.position.z += (-0.12 * shyBlend - mascotRoot.position.z) * 0.1;

      const breathe = Math.sin(elapsed * 2.0) * 0.015;
      const happySquish = Math.sin(elapsed * 8.8) * 0.022 * happyBlend;
      mascotRoot.scale.set(
        1 + breathe - shyBlend * 0.025 + happySquish,
        1 - breathe - shyBlend * 0.04 - happySquish,
        1 + breathe * 0.5 - shyBlend * 0.02
      );

      const bodyRotY = c.x * 0.20;
      const bodyRotX = -c.y * 0.14 + happyBlend * 0.06;
      mascotRoot.rotation.y += (bodyRotY - mascotRoot.rotation.y) * 0.08;
      mascotRoot.rotation.x += (bodyRotX - mascotRoot.rotation.x) * 0.08;
      mascotRoot.rotation.z +=
        (happyBlend * Math.sin(elapsed * 4.4) * 0.06 - mascotRoot.rotation.z) *
        0.12;

      shadowDisc.scale.setScalar(
        1 - mascotRoot.position.y * 0.42 - shyBlend * 0.03
      );

      // 360° orbital eye tracking synced directly to the fur shader's eye-socket parting!
      const eyeTargetYaw = THREE.MathUtils.clamp(c.x * 0.34, -0.36, 0.36);
      const eyeTargetPitch = THREE.MathUtils.clamp(-c.y * 0.28, -0.30, 0.30);
      eyesOrbitalPivot.rotation.y +=
        (eyeTargetYaw - eyesOrbitalPivot.rotation.y) * 0.16;
      eyesOrbitalPivot.rotation.x +=
        (eyeTargetPitch - eyesOrbitalPivot.rotation.x) * 0.16;

      sharedEyeLookUniform.value.set(
        eyesOrbitalPivot.rotation.y,
        eyesOrbitalPivot.rotation.x
      );

      // Smooth expression swap
      const showShy = shyBlend > 0.42;
      const showHappy = happyBlend > 0.42;

      tsundereEyesGroup.visible = !showShy && !showHappy;
      shyEyesGroup.visible = showShy && !showHappy;
      happyEyesGroup.visible = showHappy;

      if (tsundereEyesGroup.visible) {
        const blinkCycle = elapsed % 4.3;
        const isBlinking = blinkCycle > 4.16;
        const scaleY = isBlinking ? 0.08 : 1.04;
        tsundereEyes.forEach(({ eyeMesh }) => {
          eyeMesh.scale.y += (scaleY - eyeMesh.scale.y) * 0.32;
        });
      }

      if (shyEyesGroup.visible) {
        const pop = THREE.MathUtils.clamp((shyBlend - 0.42) / 0.58, 0.25, 1);
        shyEyes.forEach((flatGroup) => {
          flatGroup.scale.setScalar(pop);
        });
      }

      if (happyEyesGroup.visible) {
        const pop = THREE.MathUtils.clamp((happyBlend - 0.42) / 0.58, 0.25, 1);
        const joyPulse = 1 + Math.sin(elapsed * 6.5) * 0.04;
        happyEyes.forEach((hGroup) => {
          hGroup.scale.set(pop * joyPulse, pop * joyPulse, 1);
        });
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const moodCaption =
    moodUi === 'happy'
      ? 'Nah gitu dong, ayo masuk!'
      : moodUi === 'shy'
        ? '-_- jangan dipegang, klik Buka aja.'
        : 'Hm... klik tombol Buka di bawah.';

  return (
    <div
      data-testid="welcome-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-gate-title"
      className={`fixed inset-x-0 top-0 z-[100] flex h-dvh w-full flex-col items-center justify-center bg-[#ffffff] px-6 text-center text-[#141d2e] ${
        isExiting ? 'wave-curtain-exit pointer-events-none' : ''
      }`}
    >
      <div
        className={`flex max-w-md flex-col items-center ${
          isExiting ? 'wave-content-exit' : ''
        }`}
      >
        {/* Permanent Wispy Silk Fluffy Mascot (physically nestled 3D black eyes in all 3 moods) */}
        <div
          ref={mountRef}
          data-testid="welcome-3d-character"
          data-mood={moodUi}
          onMouseEnter={() => {
            if (moodRef.current !== 'happy') setMood('shy');
          }}
          onMouseLeave={() => {
            if (moodRef.current === 'shy') setMood('tsundere');
          }}
          aria-hidden="true"
          className="h-[250px] w-[272px] cursor-default sm:h-[276px] sm:w-[300px]"
        />

        <h1
          id="welcome-gate-title"
          className="mt-1 text-3xl font-bold tracking-[-0.035em] text-[#141d2e] sm:text-4xl"
        >
          Welcome to My site
        </h1>

        <p
          aria-live="polite"
          className="mt-2 flex h-7 items-center justify-center text-xs font-medium text-[#52607a] sm:text-sm"
        >
          {moodCaption}
        </p>

        <button
          type="button"
          data-testid="welcome-open-btn"
          onClick={triggerOpen}
          onMouseEnter={() => setMood('happy')}
          onMouseLeave={() => setMood('tsundere')}
          onFocus={() => setMood('happy')}
          onBlur={() => setMood('tsundere')}
          className="welcome-open-btn group mt-5 inline-flex min-h-[46px] min-w-[144px] items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M13 4h3a2 2 0 0 1 2 2v14" />
            <path d="M2 20h3" />
            <path d="M13 20h9" />
            <g className="origin-[6px_12px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-[0.84]">
              <path d="M13 20V3.5a1 1 0 0 0-1.3-.95l-6 2A1 1 0 0 0 5 5.5V20" />
              <circle cx="10" cy="12" r="0.85" fill="currentColor" stroke="none" />
            </g>
          </svg>
          <span>Buka</span>
        </button>
      </div>

      {/* Ultra-lightweight GPU Rolling Liquid Wave Skirt (Holo Glass Caustic colors) hanging seamlessly below the curtain */}
      <div
        aria-hidden="true"
        data-testid="welcome-wave-skirt"
        className="pointer-events-none absolute inset-x-0 top-[calc(100%-2px)] h-[22dvh] min-h-[120px] max-h-[210px] w-full overflow-hidden"
      >
        {/* Back Translucent Iridescent Liquid Wave Crest (rolls counter-phase) */}
        <svg
          viewBox="0 0 2400 220"
          preserveAspectRatio="none"
          className={`absolute inset-0 h-full w-[160%] ${
            isExiting ? 'wave-crest-back' : ''
          }`}
        >
          <defs>
            <linearGradient
              id="welcome-wave-caustic-back"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#7cd7ed" stopOpacity="0.62" />
              <stop offset="25%" stopColor="#97f0e7" stopOpacity="0.58" />
              <stop offset="50%" stopColor="#a9a2de" stopOpacity="0.62" />
              <stop offset="75%" stopColor="#ceacdb" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#7cd7ed" stopOpacity="0.62" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L2400,0 L2400,115 C2200,205 2000,65 1800,135 C1600,205 1400,65 1200,135 C1000,205 800,65 600,135 C400,205 200,65 0,135 Z"
            fill="url(#welcome-wave-caustic-back)"
          />
        </svg>

        {/* Front Seamless White Curtain Wave + Luminous Iridescent Rim */}
        <svg
          viewBox="0 0 2400 220"
          preserveAspectRatio="none"
          className={`absolute inset-0 h-full w-[160%] ${
            isExiting ? 'wave-crest-front' : ''
          }`}
        >
          <defs>
            <linearGradient
              id="welcome-wave-caustic-rim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#7cd7ed" />
              <stop offset="28%" stopColor="#97f0e7" />
              <stop offset="55%" stopColor="#dde6fb" />
              <stop offset="80%" stopColor="#ceacdb" />
              <stop offset="100%" stopColor="#73a2d1" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L2400,0 L2400,92 C2200,170 2000,24 1800,98 C1600,172 1400,24 1200,98 C1000,172 800,24 600,98 C400,172 200,24 0,98 Z"
            fill="#ffffff"
          />
          <path
            d="M0,98 C200,24 400,172 600,98 C800,24 1000,172 1200,98 C1400,24 1600,172 1800,98 C2000,24 2200,170 2400,92"
            fill="none"
            stroke="url(#welcome-wave-caustic-rim)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
