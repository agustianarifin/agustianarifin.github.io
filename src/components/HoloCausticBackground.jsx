import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Real-time liquid-glass caustic refraction shader.
// At uIntroMix = 0.0 and uScroll = 0.0, output matches the static fallback <img> 1:1 (zero blink/jump).
const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D uTexLight;
  uniform sampler2D uTexDark;
  uniform float uTime;
  uniform float uDarkMix;
  uniform float uIntroMix;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uTexAspect;
  uniform vec3 uMoodTint;
  uniform float uVariant;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, float texAspect) {
    float viewAspect = res.x / max(res.y, 1.0);
    vec2 scale = vec2(1.0);
    if (viewAspect > texAspect) {
      scale.y = texAspect / viewAspect;
    } else {
      scale.x = viewAspect / texAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  vec3 sampleMixed(vec2 uv) {
    vec2 clamped = clamp(uv, vec2(0.002), vec2(0.998));
    vec3 lightCol = texture2D(uTexLight, clamped).rgb;
    vec3 darkCol = texture2D(uTexDark, clamped).rgb;
    return mix(lightCol, darkCol, uDarkMix);
  }

  void main() {
    vec2 baseUv;
    float timeScale;
    float waveAmp;

    if (uVariant > 0.5) {
      // Contact variant: true 90-degree bottom-to-top adaptation of #home's Holo Glass Caustic.
      // Preserves the exact organic, boundary-free caustic-to-sky dissolve of #home,
      // flowing naturally from dense caustics at the bottom into pure calm sky above.
      float t = uTime * 0.19;

      // Map screen bottom->top (vUv.y: 0->1) onto #home's natural caustic->sky axis (texU: 0->1)
      // with safe +0.04 inset so liquid refraction never hits the bottom texture clamp edge.
      vec2 baseContactUv = vec2(
        clamp(0.04 + vUv.y * 1.22 + (1.0 - uScroll) * 0.024, 0.02, 0.992),
        clamp(0.96 - vUv.x * 0.92, 0.02, 0.98)
      );

      // Identical slow liquid-glass refraction & pointer lens physics as #home
      float wave1 = sin(baseContactUv.x * 5.2 + t * 1.15 + cos(baseContactUv.y * 4.1 - t * 0.8));
      float wave2 = cos(baseContactUv.y * 6.0 - t * 0.95 + sin(baseContactUv.x * 3.8 + t * 0.7));
      float wave3 = sin((baseContactUv.x + baseContactUv.y) * 4.6 - t * 0.65);

      vec2 liquidOffset = vec2(
        (wave1 * 0.65 + wave3 * 0.35) * 0.0085,
        (wave2 * 0.65 - wave3 * 0.35) * 0.0085
      ) * uIntroMix;

      vec2 toPointer = vUv - uPointer;
      float dist = length(toPointer);
      float lens = exp(-dist * 3.4) * 0.01 * uIntroMix;
      vec2 pointerOffset = normalize(toPointer + vec2(0.0001)) * lens;
      // Rotate pointer push into rotated texture axes so cursor lens pushes naturally on screen
      vec2 rotPointerOffset = vec2(pointerOffset.y, -pointerOffset.x);

      vec2 refractedUv = baseContactUv + liquidOffset + rotPointerOffset;
      vec2 disp = liquidOffset * 0.28 + rotPointerOffset * 0.30;

      float r = sampleMixed(refractedUv + disp).r;
      float g = sampleMixed(refractedUv).g;
      float b = sampleMixed(refractedUv - disp).b;
      vec3 col = vec3(r, g, b);

      float shimmer = 0.5 + 0.5 * sin(wave1 * 1.6 + wave2 * 1.4 + t);
      float ridge = smoothstep(0.55, 0.95, max(col.r, max(col.g, col.b)));
      col += uMoodTint * ridge * shimmer * mix(0.03, 0.07, uDarkMix) * uIntroMix;
      col = mix(col, col * (0.95 + uMoodTint * 0.10), 0.24 * uIntroMix);

      // Soft, organic bottom-to-top melt into exact theme canvas (#f2f4fe Light / #0d1522 Dark)
      // with zero sharp boundary line so #contact flows seamlessly down from #product
      vec3 canvasBase = mix(
        vec3(0.949, 0.957, 0.996),
        vec3(0.051, 0.082, 0.133),
        uDarkMix
      );
      float organicWave = 0.035 * sin(vUv.x * 3.4 - 0.6 + t * 0.45 * uIntroMix)
        + 0.02 * cos(vUv.x * 5.8 + 0.8 - t * 0.32 * uIntroMix);
      float upperMelt = smoothstep(0.22 + organicWave, 0.72 + organicWave, vUv.y);
      col = mix(col, canvasBase, upperMelt * mix(0.94, 0.96, uDarkMix));

      gl_FragColor = vec4(col, 1.0);
      return;
    }

    baseUv = coverUv(vUv, uResolution, uTexAspect);
    // Match fallback img scale-[1.087] (1 / 0.92) identically at scroll = 0
    baseUv = (baseUv - 0.5) * 0.92 + 0.5;
    baseUv.y += uScroll * 0.038;
    timeScale = 0.19;
    waveAmp = 0.0085;

    float t = uTime * timeScale;
    float wave1 = sin(baseUv.x * 5.2 + t * 1.15 + cos(baseUv.y * 4.1 - t * 0.8));
    float wave2 = cos(baseUv.y * 6.0 - t * 0.95 + sin(baseUv.x * 3.8 + t * 0.7));
    float wave3 = sin((baseUv.x + baseUv.y) * 4.6 - t * 0.65);

    vec2 liquidOffset = vec2(
      (wave1 * 0.65 + wave3 * 0.35) * waveAmp,
      (wave2 * 0.65 - wave3 * 0.35) * waveAmp
    ) * uIntroMix;

    vec2 toPointer = vUv - uPointer;
    float dist = length(toPointer);
    float lens = exp(-dist * 3.4) * 0.01 * uIntroMix;
    vec2 pointerOffset = normalize(toPointer + vec2(0.0001)) * lens;

    vec2 refractedUv = baseUv + liquidOffset + pointerOffset;

    vec2 disp = (liquidOffset * 0.28 + pointerOffset * 0.30);
    float r = sampleMixed(refractedUv + disp).r;
    float g = sampleMixed(refractedUv).g;
    float b = sampleMixed(refractedUv - disp).b;
    vec3 col = vec3(r, g, b);

    float shimmer = 0.5 + 0.5 * sin(wave1 * 1.6 + wave2 * 1.4 + t);
    float ridge = smoothstep(0.55, 0.95, max(col.r, max(col.g, col.b)));
    col += uMoodTint * ridge * shimmer * mix(0.03, 0.07, uDarkMix) * uIntroMix;

    col = mix(col, col * (0.95 + uMoodTint * 0.10), 0.24 * uIntroMix);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const HoloCausticBackground = React.forwardRef(function HoloCausticBackground(
  {
    isDark = false,
    mood,
    reducedMotion = false,
    isActive = true,
    variant = 'home',
    onReady,
  },
  ref
) {
  const isContactVariant = variant === 'contact';
  const containerRef = useRef(null);
  const rootRef = useRef(null);
  const darkTargetRef = useRef(isDark ? 1 : 0);
  const moodHexRef = useRef(mood?.accentHex || '#35558a');
  const reducedRef = useRef(reducedMotion);
  const isActiveRef = useRef(isActive);
  const isVisibleRef = useRef(true);
  const onReadyRef = useRef(onReady);
  const renderImmediateRef = useRef(null);
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    darkTargetRef.current = isDark ? 1 : 0;
  }, [isDark]);

  useEffect(() => {
    moodHexRef.current = mood?.accentHex || '#35558a';
  }, [mood?.accentHex]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  // Allow View Transitions API to snap WebGL texture or flush a fresh frame synchronously.
  useImperativeHandle(ref, () => ({
    snapTheme(nextIsDark) {
      darkTargetRef.current = nextIsDark ? 1 : 0;
      renderImmediateRef.current?.(nextIsDark ? 1 : 0);
    },
    renderNow() {
      renderImmediateRef.current?.(darkTargetRef.current);
    },
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onReadyRef.current?.();
      return undefined;
    }

    const getSize = () => ({
      w: Math.max(1, container.clientWidth || window.innerWidth),
      h: Math.max(1, container.clientHeight || window.innerHeight),
    });

    const { w, h } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    let lightLoaded = false;
    let darkLoaded = false;
    let activeReadyFired = false;

    const currentMoodColor = new THREE.Color(moodHexRef.current);
    const targetMoodColor = new THREE.Color(moodHexRef.current);

    const uniforms = {
      uTexLight: { value: null },
      uTexDark: { value: null },
      uTime: { value: 0 },
      uDarkMix: { value: darkTargetRef.current },
      uIntroMix: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(w, h) },
      uTexAspect: { value: 16 / 9 },
      uMoodTint: { value: currentMoodColor },
      uVariant: { value: isContactVariant ? 1.0 : 0.0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const isActiveTextureReady = () =>
      darkTargetRef.current >= 0.5 ? darkLoaded : lightLoaded;

    const checkReady = () => {
      if (!activeReadyFired && isActiveTextureReady()) {
        activeReadyFired = true;
        // Render frame 0 with uIntroMix = 0 (pixel-identical to the static fallback <img>)
        uniforms.uDarkMix.value = darkTargetRef.current;
        renderer.render(scene, camera);
        setWebglActive(true);
        onReadyRef.current?.();
      }
    };

    const texLight = loader.load('/assets/holo-caustic-light.webp', (tex) => {
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      lightLoaded = true;
      checkReady();
    });

    const texDark = loader.load('/assets/holo-caustic-dark.webp', (tex) => {
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      darkLoaded = true;
      checkReady();
    });

    uniforms.uTexLight.value = texLight;
    uniforms.uTexDark.value = texDark;

    renderImmediateRef.current = (targetDarkMix) => {
      uniforms.uDarkMix.value = targetDarkMix;
      if (lightLoaded || darkLoaded) {
        renderer.render(scene, camera);
      }
    };

    const targetPointer = { x: 0.5, y: 0.5 };
    let targetScroll = 0;
    let elapsed = 0;
    let introElapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const handlePointerMove = (event) => {
      if (!window.innerWidth || !window.innerHeight) return;
      targetPointer.x = event.clientX / window.innerWidth;
      targetPointer.y = 1.0 - event.clientY / window.innerHeight;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      const next = getSize();
      renderer.setSize(next.w, next.h, false);
      uniforms.uResolution.value.set(next.w, next.h);
      if (activeReadyFired) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    handleScroll();
    uniforms.uScroll.value = targetScroll;

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    if (rootRef.current) {
      io.observe(rootRef.current);
    }

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!activeReadyFired) return;

      // Pause WebGL completely while covered by Welcome Curtain or scrolled past #home
      if (!isActiveRef.current || !isVisibleRef.current) return;

      let needsRender = false;

      // Hold refraction at frame-0 until WelcomeGate opens, then wake up smoothly over 1.6s
      if (isActiveRef.current && !reducedRef.current && introElapsed < 1.6) {
        introElapsed = Math.min(1.6, introElapsed + dt);
        const p = introElapsed / 1.6;
        uniforms.uIntroMix.value = p * p * (3 - 2 * p);
        needsRender = true;
      }

      const darkDiff = darkTargetRef.current - uniforms.uDarkMix.value;
      if (Math.abs(darkDiff) > 0.001) {
        uniforms.uDarkMix.value += darkDiff * Math.min(1, dt * 6.5);
        needsRender = true;
      } else if (uniforms.uDarkMix.value !== darkTargetRef.current) {
        uniforms.uDarkMix.value = darkTargetRef.current;
        needsRender = true;
      }

      targetMoodColor.set(moodHexRef.current);
      if (
        Math.abs(currentMoodColor.r - targetMoodColor.r) +
          Math.abs(currentMoodColor.g - targetMoodColor.g) +
          Math.abs(currentMoodColor.b - targetMoodColor.b) >
        0.003
      ) {
        currentMoodColor.lerp(targetMoodColor, Math.min(1, dt * 4.0));
        needsRender = true;
      }

      if (!reducedRef.current) {
        elapsed += dt;
        uniforms.uTime.value = elapsed;
        uniforms.uPointer.value.x +=
          (targetPointer.x - uniforms.uPointer.value.x) * 0.032;
        uniforms.uPointer.value.y +=
          (targetPointer.y - uniforms.uPointer.value.y) * 0.032;
        uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * 0.06;
        needsRender = true;
      }

      if (needsRender) {
        renderer.render(scene, camera);
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      renderImmediateRef.current = null;
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      texLight.dispose();
      texDark.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-testid="holo-caustic-wrapper"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Preloaded static frames for #home; #contact uses pure solid canvas fallback until WebGL frame-0 renders cleanly */}
      {!isContactVariant ? (
        <>
          <img
            src="/assets/holo-caustic-light.webp"
            alt=""
            width="1600"
            height="900"
            fetchpriority="high"
            decoding="async"
            className={`absolute inset-0 h-full w-full scale-[1.087] object-cover ${
              isDark ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <img
            src="/assets/holo-caustic-dark.webp"
            alt=""
            width="1600"
            height="900"
            decoding="async"
            className={`absolute inset-0 h-full w-full scale-[1.087] object-cover ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : null}

      <div
        ref={containerRef}
        data-testid={
          isContactVariant ? 'holo-caustic-contact-canvas' : 'holo-caustic-canvas'
        }
        className={`absolute inset-0 ${
          webglActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Readability Veil + Seamless Edge Feather (horizontal on #home, vertical bottom-to-top on #contact) */}
      <div
        className="absolute inset-0"
        style={{
          background: isContactVariant
            ? isDark
              ? 'linear-gradient(0deg, rgba(13,21,34,0.12) 0%, rgba(13,21,34,0.34) 44%, rgba(13,21,34,0.68) 100%)'
              : 'linear-gradient(0deg, rgba(242,244,254,0.14) 0%, rgba(242,244,254,0.38) 44%, rgba(242,244,254,0.72) 100%)'
            : isDark
              ? 'linear-gradient(100deg, rgba(13,21,34,0.32) 0%, rgba(13,21,34,0.44) 45%, rgba(13,21,34,0.68) 100%)'
              : 'linear-gradient(100deg, rgba(242,244,254,0.38) 0%, rgba(242,244,254,0.48) 45%, rgba(242,244,254,0.74) 100%)',
        }}
      />

      {isContactVariant ? (
        <div
          className="absolute inset-x-0 top-0 h-36 sm:h-44"
          style={{
            background: isDark
              ? 'linear-gradient(to bottom, #0d1522 0%, rgba(13,21,34,0) 100%)'
              : 'linear-gradient(to bottom, #f2f4fe 0%, rgba(242,244,254,0) 100%)',
          }}
        />
      ) : (
        <div
          className="absolute inset-x-0 bottom-0 h-28 sm:h-36"
          style={{
            background: isDark
              ? 'linear-gradient(to bottom, rgba(13,21,34,0) 0%, #0d1522 100%)'
              : 'linear-gradient(to bottom, rgba(242,244,254,0) 0%, #f2f4fe 100%)',
          }}
        />
      )}
    </div>
  );
});

export default HoloCausticBackground;
