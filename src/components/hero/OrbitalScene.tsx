import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import './orbital-scene.css';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sparkles, useTexture } from '@react-three/drei';
import {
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
  radiusBottom: number; radiusTop: number; depthBottom: number; depthTop: number;
  bottomY: number; topY: number; phase: number; verticalPhase: number;
  angularSpeed: number; verticalSpeed: number; turbulence: number;
  rotation: Euler; size: number; spin: number; seed: number;
};

const GOLDEN_ANGLE = 2.399963229728653;
const TORNADO_AXIS_Y = 0.82;
const ORBIT_CENTER_X = 0.54;
const ORBIT_CENTER_Y = 0.48;
const FACE_CENTER_Y = 0.34;
function orbitConfig(index: number, total: number): OrbitConfig {
  const spread = index / Math.max(total, 1);
  const variation = ((index * 17) % 13) / 12 - 0.5;
  return {
    // Every badge shares one tapered field, but each has its own smooth path.
    radiusBottom: 1.32 + ((index * 7) % 5) * 0.08 + variation * 0.12,
    radiusTop: 4.02 + ((index * 11) % 7) * 0.11 + variation * 0.18,
    depthBottom: 0.58 + ((index * 5) % 4) * 0.06,
    depthTop: 1.62 + ((index * 13) % 6) * 0.1,
    bottomY: -2.78 + ((index * 3) % 5) * 0.045,
    topY: 4.32 - ((index * 5) % 6) * 0.055,
    phase: index * GOLDEN_ANGLE,
    verticalPhase: index * GOLDEN_ANGLE * 0.83 + spread * 0.41,
    angularSpeed: 0.5 + ((index * 7) % 9) * 0.008,
    verticalSpeed: 0.27 + ((index * 5) % 8) * 0.009,
    turbulence: 0.045 + ((index * 3) % 5) * 0.012,
    rotation: new Euler((index % 3 - 1) * 0.065, variation * 0.1, (index % 2 ? 1 : -1) * 0.045),
    size: 0.37 + (index % 3) * 0.024,
    spin: ((index * 7) % 15 - 7) / 100,
    seed: (index + 1) * 1.73,
  };
}

function isPositionOverFace(target: Vector3) {
  // Face protection is a render-order decision, never a position clamp.
  const faceCenterY = 2.12;
  const faceRadiusX = 2.18;
  const faceRadiusY = 1.62;
  const dx = target.x / faceRadiusX;
  const dy = (target.y - faceCenterY) / faceRadiusY;
  return Math.hypot(dx, dy) < 1.18;
}

function tornadoAngle(config: OrbitConfig, time: number) {
  return config.phase
    + time * config.angularSpeed
    + Math.sin(time * 0.31 + config.seed) * 0.12
    + Math.sin(time * 0.77 + config.seed * 0.63) * 0.045;
}

function pointOnTornado(config: OrbitConfig, time: number, target = new Vector3()) {
  // A smooth ping-pong height wave carries every badge from the lower body to
  // the crown and back without teleporting or changing its trajectory abruptly.
  const verticalAngle = time * config.verticalSpeed + config.verticalPhase;
  const heightT = 0.5 + 0.5 * Math.sin(verticalAngle);
  const taper = 0.22 + 0.78 * (heightT * heightT * (3 - 2 * heightT));
  const radialNoise = 1 + config.turbulence * (
    0.58 * Math.sin(time * 0.49 + config.seed)
    + 0.3 * Math.sin(time * 1.13 + config.seed * 1.7)
    + 0.12 * Math.sin(time * 2.08 + config.seed * 0.41)
  );
  const angle = tornadoAngle(config, time)
    + Math.sin(time * 0.58 + config.seed * 0.8) * config.turbulence * 1.4;
  const worldY = config.bottomY + (config.topY - config.bottomY) * heightT
    + Math.sin(time * 0.66 + config.seed * 1.2) * config.turbulence * 0.45;
  const radialX = (config.radiusBottom + (config.radiusTop - config.radiusBottom) * taper) * radialNoise;
  const radialZ = (config.depthBottom + (config.depthTop - config.depthBottom) * taper)
    * (1 + Math.sin(time * 0.82 + config.seed) * config.turbulence * 0.8);
  target.set(
    radialX * Math.cos(angle),
    worldY - TORNADO_AXIS_Y,
    radialZ * Math.sin(angle),
  );
  target.applyEuler(config.rotation);
  target.y += TORNADO_AXIS_Y;
  return target;
}

function isFallbackBadgeOverFace(position: Vector3, bounds: DOMRect, scale: number) {
  const centerX = bounds.width * ORBIT_CENTER_X;
  const centerY = bounds.height * FACE_CENTER_Y;
  const radiusX = Math.min(bounds.width * 0.2, 148);
  const radiusY = Math.min(bounds.height * 0.19, 142);
  const screenX = centerX + position.x * scale;
  const screenY = bounds.height * ORBIT_CENTER_Y - position.y * scale;
  const dx = (screenX - centerX) / radiusX;
  const dy = (screenY - centerY) / radiusY;
  return Math.hypot(dx, dy) < 1.22;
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
    const angle = tornadoAngle(config, time);
    const p = pointOnTornado(config, time, orbitPosition.current);
    group.current.position.copy(p);
    const depthScale = 0.78 + Math.max(0, Math.min(1, (p.z + 2.2) / 4.4)) * 0.32;
    const interactionScale = hovered || selected ? 1.2 : 1;
    group.current.scale.setScalar(config.size * depthScale * interactionScale);
    group.current.renderOrder = p.z > 0.86 && !isPositionOverFace(p) ? 120 : 80;
    group.current.rotation.set(
      Math.sin(time * 0.32 + config.seed) * 0.14 + angle * 0.08,
      angle * 0.34 + Math.sin(time * 0.24 + config.seed) * 0.22,
      angle * 0.18 + Math.sin(time * 0.2 + config.seed) * 0.12 + config.spin * time,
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
      <pointLight position={[1.38, 3.18, 2.35]} intensity={3.1} color="#c9ff61" distance={8.5} />
      <pointLight position={[4, -1.5, 1.2]} intensity={1.8} color="#00bfff" distance={8} />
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
        const angle = tornadoAngle(config, elapsed);
        const position = pointOnTornado(config, elapsed, positions[index]);
        const depthScale = 0.86 + Math.max(0, Math.min(1, (position.z + 2.2) / 4.4)) * 0.22;
        const spinAngle = angle * (1 + config.spin);
        badge.style.transform = `translate3d(calc(-50% + ${position.x * scale}px), calc(-50% + ${-position.y * scale}px), 0) rotate(${spinAngle}rad) scale(${depthScale})`;
        const overFace = isFallbackBadgeOverFace(position, bounds, scale);
        badge.style.zIndex = position.z > 0.85 && !overFace ? '4' : '2';
      });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [configs]);

  return (
    <div ref={sceneRef} className="orbital-fallback-scene" aria-label="Technology orbit illustration">
      <div className="portrait-energy-rings" aria-hidden="true">
        <span className="portrait-energy-ring energy-ring-one" />
        <span className="portrait-energy-ring energy-ring-two" />
        <span className="portrait-energy-ring energy-ring-three" />
        <span className="portrait-energy-ring energy-ring-four" />
        <span className="portrait-energy-ring energy-ring-five" />
        <span className="portrait-energy-ring energy-ring-six" />
        <span className="portrait-energy-ring energy-ring-seven" />
        <span className="portrait-energy-ring energy-ring-eight" />
      </div>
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
