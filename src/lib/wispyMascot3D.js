import * as THREE from 'three';

// Locked permanent preset: Opsi 3 · Wispy Silk (ultra-fine long volumetric fur shells)
export const WISPY_SILK = {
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

// Volumetric Wispy Silk fur shader with dynamic 360° eye-socket parting & plush AO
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
 * Shared factory for the permanent Wispy Silk 3D fluffy mascot used in both
 * WelcomeGate and the Home Hero roaming hopping companion.
 */
export function createWispyMascotScene({
  container,
  width = 300,
  height = 276,
  shells = WISPY_SILK.shells,
  cameraPos = [0, 0.06, 5.15],
  cameraLookAt = [0, -0.02, 0],
  shadowY = -1.36,
  shadowColor = '#b4c5e4',
  shadowOpacity = 0.22,
}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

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
  camera.position.set(cameraPos[0], cameraPos[1], cameraPos[2]);
  camera.lookAt(cameraLookAt[0], cameraLookAt[1], cameraLookAt[2]);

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
  const baseSphereGeo = trackGeo(new THREE.SphereGeometry(1.0, 44, 32));

  for (let i = 0; i < shells; i += 1) {
    const h = i / (shells - 1);
    const radius = THREE.MathUtils.lerp(WISPY_SILK.minR, WISPY_SILK.maxR, h);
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

  // Real 3D tactile solid-black plush-bead eye material (depthTest: true so outer fur wisps hug the edges)
  const plushEyeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#161c29',
      roughness: 0.3,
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

  const shape = new THREE.Shape();
  shape.moveTo(-0.088, 0.02);
  shape.lineTo(0.088, 0.02);
  shape.absarc(0, 0.02, 0.088, 0, Math.PI, true);
  shape.closePath();

  const tsundereBeadGeo = trackGeo(
    new THREE.ExtrudeGeometry(shape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.014,
      bevelSegments: 6,
      curveSegments: 20,
    })
  );
  tsundereBeadGeo.center();

  const buildTsundereEye = (side) => {
    const g = new THREE.Group();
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

  // 3) HAPPY EYES: 3D rounded "^ ^" smiling tubes nestled inside the fur socket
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
      color: shadowColor,
      transparent: true,
      opacity: shadowOpacity,
    })
  );
  const shadowDisc = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(0.86, 32)),
    shadowMat
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.set(0, shadowY, 0);
  shadowDisc.renderOrder = -1;
  scene.add(shadowDisc);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    renderer.dispose();
    if (canvas.parentNode === container) {
      container.removeChild(canvas);
    }
  };

  return {
    renderer,
    scene,
    camera,
    canvas,
    mascotRoot,
    eyesOrbitalPivot,
    sharedTimeUniform,
    sharedEyeLookUniform,
    tsundereEyesGroup,
    tsundereEyes,
    shyEyesGroup,
    shyEyes,
    happyEyesGroup,
    happyEyes,
    shadowDisc,
    shadowMat,
    dispose,
  };
}
