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
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function ReactorCanvas({ activating, lightweight, onWebGLStatus }: ReactorCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activatingRef = useRef(activating);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    activatingRef.current = activating;
  }, [activating]);

  useEffect(() => {
    const supported = detectWebGL();
    if (!supported) {
      setWebglReady(false);
      onWebGLStatus?.(false);
      return;
    }
    onWebGLStatus?.(true);

    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !lightweight,
        alpha: true,
        powerPreference: lightweight ? 'low-power' : 'high-performance',
      });
    } catch {
      setWebglReady(false);
      onWebGLStatus?.(false);
      return;
    }

    const dprCap = lightweight ? 1.25 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dprCap);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050707, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.4;

    // Lighting
    const ambient = new THREE.AmbientLight(0x15221b, 1.3);
    scene.add(ambient);

    const coreLight = new THREE.PointLight(0x39ff88, 6.5, 18);
    coreLight.position.set(0, 0, 0.4);
    scene.add(coreLight);

    const rimLight = new THREE.DirectionalLight(0x0d8b49, 2.2);
    rimLight.position.set(4, 3, 5);
    scene.add(rimLight);

    const frostLight = new THREE.DirectionalLight(0xe6f2e9, 0.9);
    frostLight.position.set(-4, -2, 3);
    scene.add(frostLight);

    const root = new THREE.Group();
    scene.add(root);

    // Track all allocated geometries & materials for guaranteed GPU cleanup
    const disposableGeometries = new Set<THREE.BufferGeometry>();
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeometries.add(g);
      return g;
    };

    // Shared materials
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x1e2622,
      metalness: 0.85,
      roughness: 0.32,
    });
    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x2d3732,
      metalness: 0.78,
      roughness: 0.4,
    });
    const emeraldGlowMat = new THREE.MeshBasicMaterial({
      color: 0x39ff88,
      transparent: true,
      opacity: 0.88,
    });
    const chamberMat = new THREE.MeshStandardMaterial({
      color: 0x063d26,
      emissive: 0x0d8b49,
      emissiveIntensity: 0.9,
      metalness: 0.4,
      roughness: 0.2,
      transparent: true,
      opacity: 0.72,
    });

    const segMult = lightweight ? 0.55 : 1;

    // Central luminous energy core
    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(0.62, lightweight ? 1 : 2));
    const coreMesh = new THREE.Mesh(coreGeo, emeraldGlowMat);
    root.add(coreMesh);

    const chamberGeo = trackGeo(new THREE.TorusGeometry(0.95, 0.14, 16, Math.round(64 * segMult)));
    const chamberMesh = new THREE.Mesh(chamberGeo, chamberMat);
    root.add(chamberMesh);

    // Shared bracket / segment / tick geometries (prevents redundant GPU allocations)
    const bracketGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.38, 0.16));
    const segGeo = trackGeo(new THREE.BoxGeometry(0.45, 0.14, 0.22));
    const tickMajorGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.42, 0.1));
    const tickMinorGeo = trackGeo(new THREE.BoxGeometry(0.07, 0.22, 0.1));

    // Ring 1 — Inner mechanical ring
    const ring1Group = new THREE.Group();
    const r1Geo = trackGeo(new THREE.TorusGeometry(1.48, 0.08, 12, Math.round(72 * segMult)));
    ring1Group.add(new THREE.Mesh(r1Geo, titaniumMat));
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const bracket = new THREE.Mesh(bracketGeo, gunmetalMat);
      bracket.position.set(Math.cos(angle) * 1.48, Math.sin(angle) * 1.48, 0);
      bracket.rotation.z = angle + Math.PI / 2;
      ring1Group.add(bracket);
    }
    root.add(ring1Group);

    // Ring 2 — Mid counter-rotating ring with energy nodes
    const ring2Group = new THREE.Group();
    const r2Geo = trackGeo(new THREE.TorusGeometry(2.05, 0.11, 14, Math.round(80 * segMult)));
    ring2Group.add(new THREE.Mesh(r2Geo, gunmetalMat));
    const r2AccentGeo = trackGeo(new THREE.TorusGeometry(2.05, 0.025, 8, Math.round(72 * segMult)));
    const r2Accent = new THREE.Mesh(r2AccentGeo, emeraldGlowMat);
    r2Accent.position.z = 0.09;
    ring2Group.add(r2Accent);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const seg = new THREE.Mesh(segGeo, titaniumMat);
      seg.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0);
      seg.rotation.z = angle + Math.PI / 2;
      ring2Group.add(seg);
    }
    root.add(ring2Group);

    // Ring 3 — Outer structural frame
    const ring3Group = new THREE.Group();
    const r3Geo = trackGeo(new THREE.TorusGeometry(2.72, 0.07, 10, Math.round(90 * segMult)));
    ring3Group.add(new THREE.Mesh(r3Geo, titaniumMat));
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const tick = new THREE.Mesh(
        isMajor ? tickMajorGeo : tickMinorGeo,
        isMajor ? emeraldGlowMat : gunmetalMat
      );
      tick.position.set(Math.cos(angle) * 2.72, Math.sin(angle) * 2.72, 0);
      tick.rotation.z = angle + Math.PI / 2;
      ring3Group.add(tick);
    }
    root.add(ring3Group);

    // Ambient energy particles
    const particleCount = lightweight ? 90 : 240;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * 2.6;
      pPositions[i * 3] = Math.cos(theta) * radius;
      pPositions[i * 3 + 1] = Math.sin(theta) * radius;
      pPositions[i * 3 + 2] = phi;
    }
    const pGeo = trackGeo(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x39ff88,
      size: lightweight ? 0.045 : 0.052,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse parallax
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
      onWebGLStatus?.(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // Animation loop
    let frameId = 0;
    let activationProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (activatingRef.current) {
        activationProgress = Math.min(activationProgress + dt * 0.42, 1);
      } else {
        activationProgress = Math.max(activationProgress - dt * 0.8, 0);
      }

      const speedBoost = 1 + activationProgress * 6.5;

      // Counter-rotating mechanical rings
      ring1Group.rotation.z += dt * 0.42 * speedBoost;
      ring1Group.rotation.x = Math.sin(elapsed * 0.5) * 0.28 + activationProgress * 0.35;

      ring2Group.rotation.z -= dt * 0.28 * speedBoost;
      ring2Group.rotation.y = Math.cos(elapsed * 0.4) * 0.32;

      ring3Group.rotation.z += dt * 0.14 * speedBoost;
      ring3Group.rotation.x = Math.cos(elapsed * 0.25) * 0.16;

      // Pulsating core
      const pulse = 1 + Math.sin(elapsed * (3.2 + activationProgress * 10)) * 0.09;
      const coreScale = pulse + activationProgress * 1.4;
      coreMesh.scale.setScalar(coreScale);
      coreMesh.rotation.y += dt * 0.8 * speedBoost;
      coreMesh.rotation.x += dt * 0.5 * speedBoost;
      chamberMesh.rotation.z -= dt * 0.6 * speedBoost;

      coreLight.intensity = 6.5 + Math.sin(elapsed * 3.5) * 1.4 + activationProgress * 18;
      pMat.opacity = 0.65 + activationProgress * 0.3;
      particles.rotation.z += dt * (0.04 + activationProgress * 0.38);

      // Mouse parallax tilt + portal zoom
      root.rotation.y += (pointer.x * 0.28 - root.rotation.y) * 0.06;
      root.rotation.x += (pointer.y * 0.2 - root.rotation.x) * 0.06;

      const easedZoom = activationProgress * activationProgress * activationProgress;
      camera.position.z = 7.4 - easedZoom * 6.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposableGeometries.forEach((geo) => geo.dispose());
      disposableGeometries.clear();
      pMat.dispose();
      titaniumMat.dispose();
      gunmetalMat.dispose();
      emeraldGlowMat.dispose();
      chamberMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [lightweight, onWebGLStatus]);

  if (!webglReady) {
    return <SvgReactorFallback activating={activating} />;
  }

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}

function SvgReactorFallback({ activating }: { activating: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div
        className={`relative h-[300px] w-[300px] transition-transform duration-1000 sm:h-[420px] sm:w-[420px] ${
          activating ? 'scale-150 opacity-20' : 'scale-100 opacity-100'
        }`}
      >
        <div
          className="absolute inset-8 rounded-full blur-3xl animate-reactor-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(57,255,136,0.38) 0%, rgba(6,61,38,0.18) 55%, transparent 75%)',
          }}
        />
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <g className="origin-center animate-reactor-cw">
            <circle cx="200" cy="200" r="172" stroke="#252D29" strokeWidth="2" strokeDasharray="18 10" fill="none" />
            <circle cx="200" cy="200" r="158" stroke="#0D8B49" strokeWidth="1" strokeDasharray="4 18" fill="none" opacity="0.65" />
          </g>
          <g className="origin-center animate-reactor-ccw">
            <circle cx="200" cy="200" r="126" stroke="#89958D" strokeWidth="3" strokeDasharray="42 20" fill="none" opacity="0.4" />
            <circle cx="200" cy="200" r="108" stroke="#39FF88" strokeWidth="1.2" strokeDasharray="12 24" fill="none" opacity="0.7" />
          </g>
          <circle cx="200" cy="200" r="64" stroke="#063D26" strokeWidth="16" fill="none" />
          <circle cx="200" cy="200" r="34" fill="#39FF88" className="animate-reactor-pulse origin-center" />
          <circle cx="200" cy="200" r="18" fill="#E6F2E9" opacity="0.9" />
        </svg>
      </div>
    </div>
  );
}
