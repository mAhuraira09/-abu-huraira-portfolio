import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ReactorCanvasProps {
  activating: boolean;
  lightweight: boolean;
  onWebGLStatus?: (available: boolean) => void;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/* ---------- GLSL ---------- */

const NOISE = /* glsl */ `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < OCTAVES; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
`;

const CORE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  varying float vWave;
  ${NOISE}
  void main() {
    float wave = fbm(position * 2.6 + vec3(0.0, uTime * 0.7, uTime * 0.35));
    float ripple = sin(position.y * 11.0 - uTime * 3.4) * 0.025;
    vec3 p = position + normal * ((wave - 0.45) * (0.34 + uPower * 0.3) + ripple);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    vPos = position;
    vWave = wave;
    gl_Position = projectionMatrix * mv;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  varying float vWave;
  ${NOISE}
  void main() {
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float flow = fbm(vPos * 4.5 - vec3(uTime * 0.5, uTime * 0.9, 0.0) + vWave * 2.0);
    float veins = pow(1.0 - abs(flow * 2.0 - 1.0), 6.0);
    vec3 col = mix(vec3(0.02, 0.24, 0.15), vec3(0.22, 1.0, 0.53), smoothstep(0.3, 0.75, flow));
    col += vec3(0.9, 0.95, 0.91) * (veins * 0.55 + pow(facing, 5.0) * 0.5);
    col += vec3(0.22, 1.0, 0.53) * pow(1.0 - facing, 2.0) * 1.2;
    col *= 0.9 + 0.12 * sin(uTime * 3.0) + uPower * 0.8;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const PLANE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    vec2 dir = p / max(r, 0.001);
    float rays = fbm(vec3(dir * 3.5, r * 2.0 - uTime * 0.55));
    float glow = exp(-r * 4.2) * 0.95 + exp(-r * 2.4) * rays * 0.6;
    float alpha = glow * smoothstep(1.0, 0.45, r) * (0.8 + uPower * 0.7);
    gl_FragColor = vec4(mix(vec3(0.05, 0.55, 0.29), vec3(0.22, 1.0, 0.53), exp(-r * 3.0)), alpha);
  }
`;

const CONDUIT_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  varying vec2 vUv;
  void main() {
    float a = fract(vUv.x * 3.0 - uTime * (0.22 + uPower * 0.7));
    float b = fract(vUv.x * 7.0 + uTime * 0.13);
    float pulse = pow(a, 7.0) + pow(b, 18.0) * 0.6;
    vec3 col = mix(vec3(0.05, 0.55, 0.29), vec3(0.75, 1.0, 0.85), pulse);
    gl_FragColor = vec4(col, 0.18 + pulse * 0.82);
  }
`;

const METAL_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

/* Self-lit brushed metal: studio highlights plus green bounce from the core */
const METAL_FRAG = /* glsl */ `
  uniform float uPower;
  uniform float uShade;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    vec3 r = reflect(-v, n);
    float key = pow(max(dot(r, normalize(vec3(-0.5, 0.7, 0.5))), 0.0), 18.0);
    float strip = smoothstep(0.12, 0.0, abs(r.y - 0.28)) * 0.22;
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
    float diffuse = max(dot(n, normalize(vec3(0.3, 0.6, 0.75))), 0.0);
    vec3 col = vec3(0.09, 0.12, 0.105) * (0.35 + diffuse) * uShade;
    col += vec3(0.9, 0.95, 0.91) * (key * 0.7 + strip);
    col += vec3(0.05, 0.55, 0.29) * rim * (0.9 + uPower * 1.6);
    col += vec3(0.22, 1.0, 0.53) * max(-r.y, 0.0) * 0.07;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const DUST_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  uniform float uScale;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float a = uTime * (0.03 + aSeed * 0.05);
    p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;
    p.z = mod(p.z + uTime * (0.12 + uPower * 3.0) + 4.0, 8.0) - 4.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vAlpha = 0.25 + 0.55 * abs(sin(uTime * 0.8 + aSeed * 30.0));
    gl_PointSize = (0.018 + aSeed * 0.035) * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const DUST_FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(0.45, 1.0, 0.68, smoothstep(0.5, 0.0, d) * vAlpha);
  }
`;

export function ReactorCanvas({ activating, lightweight, onWebGLStatus }: ReactorCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activatingRef = useRef(activating);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    activatingRef.current = activating;
  }, [activating]);

  useEffect(() => {
    const fail = () => {
      setWebglReady(false);
      onWebGLStatus?.(false);
    };
    const container = containerRef.current;
    if (!detectWebGL()) {
      fail();
      return;
    }
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !lightweight,
        alpha: true,
        powerPreference: lightweight ? 'low-power' : 'high-performance',
      });
    } catch {
      fail();
      return;
    }
    onWebGLStatus?.(true);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lightweight ? 1.25 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const root = new THREE.Group();
    scene.add(root);

    const resources: { dispose: () => void }[] = [];
    const keep = <T extends { dispose: () => void }>(r: T): T => {
      resources.push(r);
      return r;
    };

    const uTime = { value: 0 };
    const uPower = { value: 0 };
    const uScale = { value: 1 };
    const defines = { OCTAVES: lightweight ? 2 : 4 };
    const seg = (n: number) => Math.round(n * (lightweight ? 0.6 : 1));

    const shader = (
      vertexShader: string,
      fragmentShader: string,
      extra: THREE.ShaderMaterialParameters = {}
    ) =>
      keep(
        new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          defines,
          uniforms: { uTime, uPower, uScale },
          ...extra,
        })
      );
    const glow: THREE.ShaderMaterialParameters = {
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    };
    const metal = (shade: number) =>
      shader(METAL_VERT, METAL_FRAG, { uniforms: { uPower, uShade: { value: shade } } });

    const darkMetal = metal(0.8);
    const lightMetal = metal(1.7);
    const conduit = shader(PLANE_VERT, CONDUIT_FRAG, glow);
    const accent = keep(new THREE.MeshBasicMaterial({ color: 0x39ff88 }));

    // Energy core and volumetric halo
    const core = new THREE.Mesh(
      keep(new THREE.IcosahedronGeometry(0.66, lightweight ? 12 : 32)),
      shader(CORE_VERT, CORE_FRAG)
    );
    root.add(core);
    const halo = new THREE.Mesh(keep(new THREE.PlaneGeometry(5.4, 5.4)), shader(PLANE_VERT, HALO_FRAG, glow));
    halo.position.z = -0.5;
    root.add(halo);

    const torus = (group: THREE.Group, radius: number, tube: number, mat: THREE.Material, z = 0) => {
      const mesh = new THREE.Mesh(keep(new THREE.TorusGeometry(radius, tube, seg(20), seg(160))), mat);
      mesh.position.z = z;
      group.add(mesh);
    };

    // Evenly spaced blocks around a ring
    const blocks = (
      group: THREE.Group,
      count: number,
      radius: number,
      size: [number, number, number],
      mat: THREE.Material,
      z = 0
    ) => {
      const geo = keep(new THREE.BoxGeometry(...size));
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, z);
        mesh.rotation.z = angle + Math.PI / 2;
        group.add(mesh);
      }
    };

    const rings = Array.from({ length: 4 }, () => {
      const group = new THREE.Group();
      root.add(group);
      return group;
    });
    const [inner, mid, outer, frame] = rings;

    torus(inner, 1.2, 0.055, lightMetal);
    torus(inner, 1.2, 0.018, conduit, 0.08);
    blocks(inner, 6, 1.2, [0.16, 0.26, 0.2], darkMetal);

    torus(mid, 1.72, 0.13, darkMetal);
    torus(mid, 1.58, 0.02, lightMetal, 0.08);
    torus(mid, 1.72, 0.025, conduit, 0.15);
    blocks(mid, 9, 1.72, [0.5, 0.34, 0.2], lightMetal);
    blocks(mid, 9, 1.72, [0.22, 0.04, 0.02], accent, 0.12);

    torus(outer, 2.28, 0.075, lightMetal);
    torus(outer, 2.42, 0.014, conduit);
    blocks(outer, lightweight ? 36 : 72, 2.14, [0.022, 0.12, 0.05], darkMetal);
    blocks(outer, 4, 2.3, [0.56, 0.22, 0.28], darkMetal);

    torus(frame, 2.78, 0.035, darkMetal, -0.35);
    blocks(frame, 12, 2.78, [0.05, 0.3, 0.1], lightMetal, -0.35);
    blocks(frame, 3, 2.78, [0.09, 0.44, 0.14], accent, -0.35);

    // Drifting dust
    const count = lightweight ? 140 : 520;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const radius = 1.4 + Math.random() * 4.8;
      const theta = Math.random() * Math.PI * 2;
      positions.set([Math.cos(theta) * radius, Math.sin(theta) * radius, (Math.random() - 0.5) * 8], i * 3);
      seeds[i] = Math.random();
    }
    const dustGeo = keep(new THREE.BufferGeometry());
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const dust = new THREE.Points(dustGeo, shader(DUST_VERT, DUST_FRAG, glow));
    dust.frustumCulled = false;
    scene.add(dust);

    let fit = 1;
    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      uScale.value = h * renderer.getPixelRatio();
      // Keep the outer ring inside narrow phone screens
      fit = Math.min(1, (3.07 * camera.aspect) / 2.95);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.2 : 1;
    let frameId = 0;
    let last = 0;
    let progress = 0;
    let spin = 0;
    let visible = true;
    let lost = false;

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;

      progress = THREE.MathUtils.clamp(progress + dt * (activatingRef.current ? 0.42 : -0.8), 0, 1);
      const eased = progress * progress * (3 - 2 * progress);
      uTime.value += dt * calm * (1 + eased);
      uPower.value = eased;
      spin += dt * calm * (1 + eased * 7);
      const t = uTime.value;

      inner.rotation.set(0.45 * Math.sin(t * 0.45) * (1 - eased), 0.35 * Math.cos(t * 0.3) * (1 - eased), spin * 0.42);
      mid.rotation.set(0.2 * Math.cos(t * 0.35) * (1 - eased), 0.28 * Math.sin(t * 0.28) * (1 - eased), -spin * 0.2);
      outer.rotation.set(0.14 * Math.sin(t * 0.22) * (1 - eased), 0, spin * 0.1);
      frame.rotation.z = -spin * 0.05;
      core.rotation.set(spin * 0.12, spin * 0.2, 0);
      core.scale.setScalar(1 + Math.sin(t * 2.4) * 0.035 + eased * 0.55);
      halo.scale.setScalar(1 + eased * 0.9);

      root.scale.setScalar(fit);
      root.rotation.y += (pointer.x * 0.3 * (1 - eased) - root.rotation.y) * 0.05;
      root.rotation.x += (pointer.y * 0.22 * (1 - eased) - root.rotation.x) * 0.05;

      // Portal zoom: dolly in while the lens widens
      camera.position.z = 7.4 - eased * eased * (calm < 1 ? 1.5 : 6.2);
      camera.fov = 45 + eased * eased * 22 * calm;
      camera.updateProjectionMatrix();

      renderer.render(scene, camera);
    };

    // Only render while on screen and in the active tab
    const sync = () => {
      cancelAnimationFrame(frameId);
      last = 0;
      if (visible && !lost && !document.hidden) frameId = requestAnimationFrame(animate);
    };
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    viewObserver.observe(container);
    document.addEventListener('visibilitychange', sync);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      sync();
      fail();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    sync();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      resources.forEach((r) => r.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [lightweight, onWebGLStatus]);

  if (!webglReady) {
    return <SvgReactorFallback activating={activating} />;
  }

  return <div ref={containerRef} className="h-full w-full overflow-hidden" aria-hidden="true" />;
}

function SvgReactorFallback({ activating }: { activating: boolean }) {
  const ring = (r: number, stroke: string, width: number, dash?: string, opacity = 1) => (
    <circle cx="200" cy="200" r={r} stroke={stroke} strokeWidth={width} strokeDasharray={dash} opacity={opacity} fill="none" />
  );

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden" aria-hidden="true">
      <div
        className={`aspect-square w-[min(92%,560px)] transition-all duration-[2000ms] ease-in ${
          activating ? 'scale-[2.4] opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <defs>
            <radialGradient id="fallbackCore">
              <stop offset="0%" stopColor="#E6F2E9" />
              <stop offset="18%" stopColor="#39FF88" />
              <stop offset="45%" stopColor="#0D8B49" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#063D26" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="130" fill="url(#fallbackCore)" className="animate-reactor-pulse origin-center" />
          <g className="origin-center animate-reactor-cw">
            {ring(190, '#252D29', 2)}
            {ring(180, '#89958D', 6, '1.5 14', 0.55)}
            {ring(132, '#39FF88', 1.5, '90 48', 0.8)}
          </g>
          <g className="origin-center animate-reactor-ccw">
            {ring(160, '#151B18', 18)}
            {ring(160, '#89958D', 10, '44 67.7', 0.45)}
            {ring(147, '#0D8B49', 1, '3 9')}
            {ring(92, '#89958D', 4, '60 36', 0.6)}
          </g>
          {ring(62, '#39FF88', 1, undefined, 0.5)}
        </svg>
      </div>
    </div>
  );
}
