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
  a: number; b: number; centerY: number; depth: number; depthAmplitude: number;
  verticalWave: number; radialWobble: number; verticalFrequency: number;
  rotation: Euler; phase: number; layer: number; speed: number; direction: number; size: number;
  spin: number; seed: number;
};

const TAU = Math.PI * 2;
const ORBIT_CENTER_X = 0.54;
const ORBIT_CENTER_Y = 0.48;
const FACE_CENTER_Y = 0.34;
const LAYERS = [
  // Broad upper bands taper toward the lower body, creating one coherent tornado.
  { centerY: 2.35, a: 4.25, b: 0.74, depth: 0.24, depthAmplitude: 0.94, node: -0.18, speed: 0.72, direction: 1, verticalWave: 0.14 },
  { centerY: 1.2, a: 3.78, b: 0.68, depth: 0.12, depthAmplitude: 0.88, node: 0.12, speed: 0.76, direction: 1, verticalWave: 0.18 },
  { centerY: 0.05, a: 3.28, b: 0.62, depth: 0, depthAmplitude: 0.82, node: -0.1, speed: 0.70, direction: 1, verticalWave: 0.22 },
  { centerY: -1.1, a: 2.82, b: 0.56, depth: -0.14, depthAmplitude: 0.76, node: 0.16, speed: 0.78, direction: 1, verticalWave: 0.26 },
  { centerY: -2.25, a: 2.40, b: 0.50, depth: -0.28, depthAmplitude: 0.70, node: -0.14, speed: 0.74, direction: 1, verticalWave: 0.30 },
] as const;
const BACKGROUND_ORBS = Array.from({ length: 18 }, (_, index) => ({
  left: 6 + ((index * 37) % 88),
  top: 6 + ((index * 53) % 86),
  size: 18 + ((index * 29) % 54),
  orbit: (() => {
    const phase = index * 2.399963229728653;
    const radiusX = 22 + ((index * 19) % 34);
    const radiusY = 14 + ((index * 23) % 28);
    return Array.from({ length: 4 }, (_, point) => {
      const angle = phase + point * (TAU / 4);
      return { x: `${(radiusX * Math.cos(angle)).toFixed(1)}px`, y: `${(radiusY * Math.sin(angle)).toFixed(1)}px` };
    });
  })(),
  delay: -((index * 1.7) % 14),
  duration: 12 + ((index * 7) % 13),
  color: index % 3 === 0 ? '#a5ff00' : '#00bfff',
}));

function orbitConfig(index: number, total: number): OrbitConfig {
  const layer = index % LAYERS.length;
  const layerSpec = LAYERS[layer];
  const variation = ((index * 17) % 11) / 10 - 0.5;
  return {
    a: layerSpec.a + variation * 0.22,
    b: layerSpec.b + variation * 0.08,
    centerY: layerSpec.centerY,
    depth: layerSpec.depth + variation * 0.08,
    depthAmplitude: layerSpec.depthAmplitude + ((index % 3) - 1) * 0.08,
    verticalWave: layerSpec.verticalWave + ((index % 3) - 1) * 0.035,
    radialWobble: 0.035 + (index % 4) * 0.012,
    verticalFrequency: 0.56 + (index % 5) * 0.035,
    rotation: new Euler(0, layerSpec.node + variation * 0.12, (index % 2 ? 1 : -1) * (0.04 + (index % 3) * 0.025)),
    // Golden-angle spacing distributes every badge around the full vortex.
    phase: index * 2.399963229728653,
    layer,
    speed: layerSpec.speed * (0.94 + ((index * 7) % 8) * 0.018),
    direction: layerSpec.direction,
    size: 0.39 + ((index % 3) * 0.025),
    spin: ((index * 7) % 15 - 7) / 100,
    seed: (index + 1) * 1.73,
  };
}

function keepBadgeOutsideFace(target: Vector3, angle: number) {
  // Keep a generous elliptical corridor clear around the entire face, not just the eyes.
  const faceCenterY = 2.12;
  const faceRadiusX = 2.18;
  const faceRadiusY = 1.62;
  const dx = target.x / faceRadiusX;
  const dy = (target.y - faceCenterY) / faceRadiusY;
  const distance = Math.hypot(dx, dy);
  if (distance < 1) {
    const safeScale = 1.18 / Math.max(distance, 0.08);
    const directionX = Math.sign(target.x || Math.cos(angle) || 1);
    target.x = Math.abs(target.x * safeScale) < faceRadiusX * 0.92
      ? directionX * faceRadiusX * 1.08
      : target.x * safeScale;
    target.y = faceCenterY + (target.y - faceCenterY) * safeScale;
  }
  return target;
}

function pointOnOrbit(config: OrbitConfig, angle: number, target = new Vector3(), protectFace = false) {
  // Parametric 3D orbit: x/z make a real circular/elliptical turn around the
  // portrait, while y rises and falls as a slow helical sweep. The cone factor
  // makes every path wider at the top and tighter toward the lower body.
  const verticalAngle = angle * config.verticalFrequency + config.seed;
  const verticalOffset = config.b * Math.sin(verticalAngle) + config.verticalWave * Math.sin(angle * 1.18 + config.seed * 0.12);
  const worldY = config.centerY + verticalOffset;
  const heightT = Math.max(0, Math.min(1, (worldY + 2.8) / 5.7));
  const coneFactor = 0.56 + heightT * 0.44;
  const wobble = 1 + config.radialWobble * Math.sin(angle * 1.35 + config.seed);
  const radialX = config.a * coneFactor * wobble;
  const radialZ = config.depthAmplitude * coneFactor;
  target.set(
    radialX * Math.cos(angle),
    verticalOffset,
    config.depth + radialZ * Math.sin(angle),
  );
  target.applyEuler(config.rotation);
  target.y += config.centerY;
  return protectFace ? keepBadgeOutsideFace(target, angle) : target;
}

function keepFallbackBadgeOutsideFace(position: Vector3, bounds: DOMRect, scale: number) {
  const centerX = bounds.width * ORBIT_CENTER_X;
  const centerY = bounds.height * FACE_CENTER_Y;
  const radiusX = Math.min(bounds.width * 0.2, 148);
  const radiusY = Math.min(bounds.height * 0.19, 142);
  let screenX = centerX + position.x * scale;
  let screenY = bounds.height * ORBIT_CENTER_Y - position.y * scale;
  const dx = (screenX - centerX) / radiusX;
  const dy = (screenY - centerY) / radiusY;
  const distance = Math.hypot(dx, dy);
  const safeDistance = 1.22;
  if (distance < safeDistance) {
    const push = safeDistance / Math.max(distance, 0.08);
    const directionX = Math.sign(screenX - centerX || position.x || 1);
    screenX = Math.abs((screenX - centerX) * push) < radiusX
      ? centerX + directionX * radiusX
      : centerX + (screenX - centerX) * push;
    screenY = centerY + (screenY - centerY) * push;
    position.x = (screenX - centerX) / scale;
    position.y = (bounds.height * ORBIT_CENTER_Y - screenY) / scale;
  }
  return position;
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
    <mesh position={[0, 0.88, 0.85]} renderOrder={100}>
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

function FallbackBadge({ tech, badgeRef }: { tech: Technology; badgeRef: (element: HTMLSpanElement | null) => void }) {
  return (
    <span ref={badgeRef} className="fallback-tech" style={{ '--fallback-color': `#${tech.color}` } as CSSProperties} title={tech.name} aria-label={tech.name}>
      <span className="fallback-tech-mark" aria-hidden="true">{tech.name.slice(0, 2).toUpperCase()}</span>
      <img src={`https://cdn.simpleicons.org/${tech.icon}/${tech.color}`} alt="" loading="eager" decoding="async" draggable={false} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
    </span>
  );
}

function OrbitalFallback({ technologies, portrait }: OrbitalSceneProps) {
  const configs = useMemo(() => technologies.map((_, index) => orbitConfig(index, technologies.length)), [technologies]);
  const sceneRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    let frame = 0;
    const started = performance.now();
    const positions = configs.map(() => new Vector3());
    const render = (now: number) => {
      const scene = sceneRef.current;
      if (!scene) return;
      const bounds = scene.getBoundingClientRect();
      const scale = Math.min(bounds.width / 11.8, bounds.height / 9.8);
      const elapsed = (now - started) / 1000;
      configs.forEach((config, index) => {
        const badge = badgeRefs.current[index];
        if (!badge) return;
        const angle = config.phase + elapsed * config.speed * config.direction;
        const position = pointOnOrbit(config, angle, positions[index], true);
        keepFallbackBadgeOutsideFace(position, bounds, scale);
        const depthScale = 0.86 + Math.max(0, Math.min(1, (position.z + 3.4) / 6.8)) * 0.22;
        const spinAngle = angle * (1 + config.spin);
        badge.style.transform = `translate3d(calc(-50% + ${position.x * scale}px), calc(-50% + ${-position.y * scale}px), 0) rotate(${spinAngle}rad) scale(${depthScale})`;
        badge.style.zIndex = position.z > 0.85 ? '4' : '2';
      });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [configs]);

  return (
    <div ref={sceneRef} className="orbital-fallback-scene" aria-label="Technology orbit illustration">
      {BACKGROUND_ORBS.map((orb, index) => (
        <span
          key={`background-orb-${index}`}
          className="background-glow-circle"
          aria-hidden="true"
          style={{
            '--orb-left': `${orb.left}%`, '--orb-top': `${orb.top}%`, '--orb-size': `${orb.size}px`,
            '--orb-x0': orb.orbit[0].x, '--orb-y0': orb.orbit[0].y,
            '--orb-x1': orb.orbit[1].x, '--orb-y1': orb.orbit[1].y,
            '--orb-x2': orb.orbit[2].x, '--orb-y2': orb.orbit[2].y,
            '--orb-x3': orb.orbit[3].x, '--orb-y3': orb.orbit[3].y,
            '--orb-delay': `${orb.delay}s`,
            '--orb-duration': `${orb.duration}s`, '--orb-color': orb.color,
          } as CSSProperties}
        />
      ))}
      <div className="vortex-ring vortex-ring-one" aria-hidden="true" />
      <div className="vortex-ring vortex-ring-two" aria-hidden="true" />
      <div className="vortex-ring vortex-ring-three" aria-hidden="true" />
      <div className="vortex-ring vortex-ring-four" aria-hidden="true" />
      <img className="fallback-portrait" src={portrait} alt="Utkarsh Khairnar" />
      {technologies.map((tech, index) => (
        <FallbackBadge key={tech.name} tech={tech} badgeRef={(element) => { badgeRefs.current[index] = element; }} />
      ))}
    </div>
  );
}
export function OrbitalScene({ technologies, portrait }: OrbitalSceneProps) {
  return (
    <div className="orbital-scene" aria-label={`${technologies.length} technology icons orbiting Utkarsh's portrait`}>
      <OrbitalFallback technologies={technologies} portrait={portrait} />
      <span className="orbital-scene-caption" aria-hidden="true">SYSTEMS / SECURITY / AI</span>
    </div>
  );
}
