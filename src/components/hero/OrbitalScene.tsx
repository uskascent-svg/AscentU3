import { Component, Suspense, useMemo, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import './orbital-scene.css';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, RoundedBox, Sparkles, useTexture } from '@react-three/drei';
import {
  AdditiveBlending,
  Color,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Texture,
} from 'three';

type Technology = { name: string; icon: string; color: string };
type OrbitalSceneProps = { technologies: Technology[]; portrait: string };

type OrbitConfig = {
  a: number; b: number; tilt: number; node: number; phase: number; layer: number; centerY: number;
  speed: number; depth: number; direction: number; size: number;
  spin: number; seed: number;
};

const TAU = Math.PI * 2;
const toRadians = (degrees: number) => degrees * Math.PI / 180;

function orbitConfig(index: number, total: number): OrbitConfig {
  const layer = index % 5;
  const rank = Math.floor(index / 5);
  const layerCount = Math.ceil((total - layer) / 5);
  const phase = (TAU * rank) / Math.max(layerCount, 1) + layer * 0.19;
  const layerY = [2.28, 1.18, 0.04, -1.12, -2.22][layer];
  // A tornado-like funnel: broad outer sweep at the top, narrowing toward the base.
  const radius = [3.05, 3.28, 3.52, 3.76, 3.98][layer];
  const seed = (index + 1) * 1.731;

  return {
    a: radius + Math.sin(seed * 2.1) * 0.10,
    b: radius * (0.82 + (layer % 2) * 0.035),
    tilt: 0.08 + (layer % 3) * 0.035,
    node: layer * 0.11,
    phase,
    layer,
    centerY: layerY,
    // Every badge shares angular velocity: its neighbours never drift into clusters.
    speed: 0.24,
    depth: 0,
    direction: 1,
    size: 0.36 + (index % 3) * 0.025,
    spin: ((index * 7) % 11 - 5) / 100,
    seed,
  };
}

function pointOnOrbit(config: OrbitConfig, angle: number, target = new Vector3()) {
  // Horizontal circulation around the vertical portrait axis, like rotating
  // wind in a tornado. A small vertical wave gives each orbit a subtle 3D helix.
  const x0 = config.a * Math.cos(angle);
  const z0 = config.b * Math.sin(angle);
  const cos = Math.cos(config.node);
  const sin = Math.sin(config.node);
  const x = x0 * cos - z0 * sin;
  const z = x0 * sin + z0 * cos + config.depth;
  const y = config.centerY + Math.sin(angle + config.node) * config.tilt;
  return target.set(x, y, z);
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
    const p = pointOnOrbit(config, angle);
    group.current.position.copy(p);
    const depthScale = 0.76 + Math.max(0, Math.min(1, (p.z + 3.2) / 6.4)) * 0.34;
    const interactionScale = hovered || selected ? 1.2 : 1;
    group.current.scale.setScalar(config.size * depthScale * interactionScale);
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
    <mesh position={[0, -0.12, 0.85]} renderOrder={100}>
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

function OrbitalFallback({ technologies, portrait }: OrbitalSceneProps) {
  return (
    <div className="orbital-fallback-scene" aria-label="Technology orbit illustration">
      <div className="fallback-orbit fallback-orbit-a" />
      <div className="fallback-orbit fallback-orbit-b" />
      <div className="fallback-orbit fallback-orbit-c" />
      <div className="fallback-orbit fallback-orbit-d" />
      <div className="fallback-orbit fallback-orbit-e" />
      <img className="fallback-portrait" src={portrait} alt="Utkarsh Khairnar" />
      {technologies.map((tech, index) => (
        <span className="fallback-tech" key={tech.name} style={{ '--fallback-angle': (index * 360 / technologies.length) + 'deg', '--fallback-layer': index % 5, '--fallback-color': '#' + tech.color } as CSSProperties}>
          <img src={'https://cdn.simpleicons.org/' + tech.icon + '/' + tech.color} alt="" loading="lazy" />
        </span>
      ))}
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
