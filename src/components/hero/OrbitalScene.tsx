import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import './orbital-scene.css';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, RoundedBox, Sparkles, useTexture } from '@react-three/drei';
import {
  AdditiveBlending,
  Color,
  Euler,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Texture,
} from 'three';

type Technology = { name: string; icon: string; color: string };
type OrbitalSceneProps = { technologies: Technology[]; portrait: string };

type OrbitConfig = {
  a: number; b: number; centerY: number; depth: number;
  rotation: Euler; phase: number; layer: number; speed: number; direction: number; size: number;
  spin: number; seed: number;
};

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const LAYERS = [
  { centerY: 2.72, a: 2.75, b: 0.56, depth: 0.35, inclination: 0.34, node: -0.22, speed: 0.205, direction: 1 },
  { centerY: 1.48, a: 3.32, b: 0.78, depth: 0.10, inclination: 0.55, node: 0.30, speed: 0.218, direction: -1 },
  { centerY: 0.28, a: 3.82, b: 1.02, depth: -0.08, inclination: 0.72, node: -0.48, speed: 0.231, direction: 1 },
  { centerY: -0.92, a: 4.38, b: 1.32, depth: -0.20, inclination: 0.91, node: 0.62, speed: 0.244, direction: -1 },
  { centerY: -0.55, a: 5.08, b: 2.42, depth: -0.34, inclination: 1.08, node: -0.74, speed: 0.257, direction: 1 },
] as const;

function orbitConfig(index: number, total: number): OrbitConfig {
  const n = index + 1;
  const layer = index % LAYERS.length;
  const layerSpec = LAYERS[layer];
  const variation = ((index * 17) % 11) / 10 - 0.5;
  const planeVariation = ((index * 23) % 9) / 9;
  const phase = (index * GOLDEN_ANGLE + layer * 0.37) % TAU;
  return {
    a: layerSpec.a + variation * 0.26,
    b: layerSpec.b + variation * 0.12,
    centerY: layerSpec.centerY + variation * 0.14,
    depth: layerSpec.depth + variation * 0.22,
    rotation: new Euler(
      layerSpec.inclination + (planeVariation - 0.5) * 0.22,
      layerSpec.node + (variation * 0.26),
      (planeVariation - 0.5) * 0.5 + (index % 2 ? 0.08 : -0.08),
    ),
    phase,
    layer,
    speed: layerSpec.speed,
    direction: layerSpec.direction,
    size: 0.36 + (n % 3) * 0.035,
    spin: ((n * 7) % 15 - 7) / 100,
    seed: n * 1.73,
  };
}

function keepBadgeOutsideFace(target: Vector3, angle: number) {
  const faceCenterY = 2.08;
  const faceRadiusX = 1.52;
  const faceRadiusY = 1.08;
  const dx = target.x / faceRadiusX;
  const dy = (target.y - faceCenterY) / faceRadiusY;
  const distance = Math.hypot(dx, dy);
  if (distance < 1) {
    const safeScale = 1.12 / Math.max(distance, 0.08);
    const directionX = Math.sign(target.x || Math.cos(angle) || 1);
    target.x = Math.abs(target.x * safeScale) < faceRadiusX * 0.92
      ? directionX * faceRadiusX * 1.04
      : target.x * safeScale;
    target.y = faceCenterY + (target.y - faceCenterY) * safeScale;
  }
  return target;
}

function pointOnOrbit(config: OrbitConfig, angle: number, target = new Vector3(), protectFace = false) {
  target.set(config.a * Math.cos(angle), config.b * Math.sin(angle), 0).applyEuler(config.rotation);
  target.y += config.centerY;
  target.z += config.depth;
  return protectFace ? keepBadgeOutsideFace(target, angle) : target;
}

function EnergyOrbit({ config, color, index }: { config: OrbitConfig; color: string; index: number }) {
  const points = useMemo(() => {
    const result: Vector3[] = [];
    for (let i = 0; i <= 112; i++) result.push(pointOnOrbit(config, (i / 112) * TAU));
    return result;
  }, [config]);
  const tint = index % 2 ? '#a5ff00' : '#00bfff';
  return (
    <group>
      <Line points={points} color={tint} lineWidth={4.2} transparent opacity={0.025} depthWrite={false} blending={AdditiveBlending} />
      <Line points={points} color={color} lineWidth={1.05} transparent opacity={0.105} depthWrite={false} blending={AdditiveBlending} />
    </group>
  );
}

function BrandBadge({ tech, config, index }: {
  tech: Technology; config: OrbitConfig; index: number;
}) {
  const group = useRef<Group>(null);
  const orbitPosition = useRef(new Vector3());
  const elapsed = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState(false);
  const texture = useTexture(`https://cdn.simpleicons.org/${tech.icon}/${tech.color}`) as Texture;

  useMemo(() => { texture.colorSpace = SRGBColorSpace; texture.anisotropy = 4; }, [texture]);

  useFrame((_, delta) => {
    elapsed.current += Math.min(delta, 0.04);
    if (!group.current) return;
    const time = elapsed.current;
    const angle = config.phase + time * config.speed * config.direction;
    const p = pointOnOrbit(config, angle, orbitPosition.current, true);
    group.current.position.copy(p);
    const depthScale = 0.78 + Math.max(0, Math.min(1, (p.z + 3.4) / 6.8)) * 0.32;
    const interactionScale = hovered || selected ? 1.2 : 1;
    group.current.scale.setScalar(config.size * depthScale * interactionScale);
    group.current.renderOrder = p.z > 0.86 ? 120 : 80;
    group.current.rotation.set(
      Math.sin(time * 0.32 + config.seed) * 0.14,
      Math.sin(time * 0.24 + config.seed) * 0.22,
      Math.sin(time * 0.2 + config.seed) * 0.12 + config.spin * time,
    );
  });

  const iconTint = new Color('#ffffff');
  const plateColor = new Color(`#${tech.color}`).multiplyScalar(0.18).getStyle();
  return (
    <group ref={group} renderOrder={index + 1} onPointerOver={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }} onClick={(event) => { event.stopPropagation(); setSelected(value => !value); }}>
      <RoundedBox args={[1, 1, 0.22]} radius={0.16} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial color={plateColor} metalness={0.62} roughness={0.2} clearcoat={1} clearcoatRoughness={0.08} emissive={`#${tech.color}`} emissiveIntensity={hovered || selected ? 0.62 : 0.2} />
      </RoundedBox>
      <mesh position={[0, 0, 0.122]} scale={[0.68, 0.68, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} color={iconTint} transparent alphaTest={0.015} toneMapped={false} />
      </mesh>
      <pointLight color={`#${tech.color}`} intensity={hovered || selected ? 0.75 : 0.22} distance={2.1} />
    </group>
  );
}

function Portrait({ src }: { src: string }) {
  const texture = useTexture(src);
  useMemo(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);
  return (
    <mesh position={[0, 0.38, 0.85]} renderOrder={100}>
      <planeGeometry args={[4.95, 7.42]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.035} depthTest depthWrite toneMapped={false} />
    </mesh>
  );
}

function SceneContents({ technologies, portrait }: OrbitalSceneProps) {
  const configs = useMemo(() => technologies.map((_, index) => orbitConfig(index, technologies.length)), [technologies]);
  return (
    <group>
      <ambientLight intensity={0.78} />
      <directionalLight position={[-4, 5, 8]} intensity={1.6} color="#d8f5ff" />
      <pointLight position={[0, 2.6, 1.8]} intensity={2.5} color="#a5ff00" distance={9} />
      <pointLight position={[4, -1.5, 1.2]} intensity={1.8} color="#00bfff" distance={8} />
      {configs.map((config, index) => (
        <EnergyOrbit key={technologies[index].name} config={config} color={index % 2 ? '#b3ff39' : '#29caff'} index={index} />
      ))}
      {technologies.map((tech, index) => (
        <BrandBadge key={tech.name} tech={tech} config={configs[index]} index={index} />
      ))}
      <Sparkles count={86} scale={[11.5, 9, 5]} size={1.7} speed={0.16} opacity={0.48} color="#8cff19" />
      <Portrait src={portrait} />
    </group>
  );
}

class OrbitalErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { console.error('[ASCENT U3] 3D scene failed; showing fallback.', error); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function FallbackBadge({ tech, config }: { tech: Technology; config: OrbitConfig }) {
  const badgeRef = useRef<HTMLSpanElement>(null);
  const orbitPosition = useRef(new Vector3());

  useEffect(() => {
    let frame = 0;
    const started = performance.now();
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const render = (now: number) => {
      const badge = badgeRef.current;
      const scene = badge?.parentElement;
      if (!badge || !scene) return;
      const bounds = scene.getBoundingClientRect();
      const scale = Math.min(bounds.width / 11.8, bounds.height / 9.8);
      const elapsed = motion.matches ? 0 : (now - started) / 1000;
      const angle = config.phase + elapsed * config.speed * config.direction;
      const position = pointOnOrbit(config, angle, orbitPosition.current, true);
      const depthScale = 0.86 + Math.max(0, Math.min(1, (position.z + 3.4) / 6.8)) * 0.22;
      badge.style.transform = `translate3d(calc(-50% + ${position.x * scale}px), calc(-50% + ${-position.y * scale}px), 0) scale(${depthScale})`;
      badge.style.zIndex = position.z > 0.86 ? '12' : '4';
      if (!motion.matches) frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [config]);

  return (
    <span ref={badgeRef} className="fallback-tech" style={{ '--fallback-color': `#${tech.color}` } as CSSProperties}>
      <img src={`https://cdn.simpleicons.org/${tech.icon}/${tech.color}`} alt="" loading="lazy" />
    </span>
  );
}

function OrbitalFallback({ technologies, portrait }: OrbitalSceneProps) {
  const configs = useMemo(() => technologies.map((_, index) => orbitConfig(index, technologies.length)), [technologies]);
  return (
    <div className="orbital-fallback-scene" aria-label="Technology orbit illustration">
      <div className="fallback-orbit fallback-orbit-a" />
      <div className="fallback-orbit fallback-orbit-b" />
      <div className="fallback-orbit fallback-orbit-c" />
      <div className="fallback-orbit fallback-orbit-d" />
      <div className="fallback-orbit fallback-orbit-e" />
      <img className="fallback-portrait" src={portrait} alt="Utkarsh Khairnar" />
      {technologies.map((tech, index) => <FallbackBadge key={tech.name} tech={tech} config={configs[index]} />)}
    </div>
  );
}
export function OrbitalScene({ technologies, portrait }: OrbitalSceneProps) {
  return (
    <div className="orbital-scene" aria-label="Interactive 3D technology ecosystem surrounding Utkarsh's portrait">
      <OrbitalErrorBoundary fallback={<OrbitalFallback technologies={technologies} portrait={portrait} />}>
        <Canvas camera={{ position: [0, 0, 15], fov: 48, near: 0.1, far: 50 }} dpr={[1, 1.25]} gl={{ alpha: true, antialias: true, powerPreference: "high-performance", stencil: false, depth: true }} fallback={<OrbitalFallback technologies={technologies} portrait={portrait} />}>
          <Suspense fallback={<OrbitalFallback technologies={technologies} portrait={portrait} />}>
            <SceneContents technologies={technologies} portrait={portrait} />
          </Suspense>
        </Canvas>
      </OrbitalErrorBoundary>
      <span className="orbital-scene-caption" aria-hidden="true">SYSTEMS / SECURITY / AI</span>
    </div>
  );
}
