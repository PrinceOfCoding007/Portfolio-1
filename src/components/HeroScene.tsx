// src/components/HeroScene.tsx
import { useMemo, useRef } from "react";
import { useFrame, GroupProps } from "@react-three/fiber";
import {
  Float,
  Text,
  Sparkles,
  Trail,
  Html,
  RoundedBox,
  Billboard,
} from "@react-three/drei";
import * as THREE from "three";
import { RESUME } from "../data/resume";

type ShapeType = "sphere" | "torus" | "crystal" | "ring" | "octahedron" | "tetrahedron";

interface FloatingElementProps {
  position: [number, number, number];
  shape?: ShapeType;
  scale?: number;
  color?: string;
  layer?: number;
  speed?: number;
  trailCount?: number;
  trailWidth?: number;
}

interface FloatingTextProps {
  text: string;
  position: [number, number, number];
  color?: string;
  scale?: number;
}

function ParallaxRig(props: GroupProps) {
  const group = useRef<THREE.Group>(null!);
  useFrame(({ mouse }) => {
    // gentle follow
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.x * 0.25, 0.08);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -mouse.y * 0.2, 0.08);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, mouse.x * 0.3, 0.06);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, mouse.y * 0.3, 0.06);
  });
  return <group ref={group} {...props} />;
}

function FloatingElement({
  position,
  shape = "sphere",
  scale = 1,
  color = "#7C3AED",
  layer = 0,
  speed = 1,
  trailCount = 18,
  trailWidth = 0.06,
}: FloatingElementProps) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const t = useRef(Math.random() * 100);

  useFrame(() => {
    t.current += speed * 0.01;
    const r = layer + 1;
    const x = position[0] + Math.sin(t.current) * r;
    const y = position[1] + Math.cos(t.current) * r;
    const z = position[2] + Math.sin(t.current * 0.6) * r;
    meshRef.current?.position.set(x, y, z);
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.008 * speed;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.6}>
      <Trail width={trailWidth} length={trailCount} color={new THREE.Color(color)} attenuation={(t) => t * t}>
        <mesh ref={meshRef} scale={scale}>
          {shape === "sphere" && <sphereGeometry args={[1, 32, 32]} />}
          {shape === "torus" && <torusGeometry args={[0.9, 0.24, 32, 96]} />}
          {shape === "crystal" && <octahedronGeometry args={[1, 0]} />}
          {shape === "ring" && <torusGeometry args={[1.2, 0.09, 16, 140]} />}
          {shape === "octahedron" && <octahedronGeometry args={[1, 0]} />}
          {shape === "tetrahedron" && <tetrahedronGeometry args={[1, 0]} />}
          <meshStandardMaterial
            color={color}
            metalness={0.85}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.15}
          />
        </mesh>
      </Trail>
    </Float>
  );
}

function FloatingText({ text, position, color = "#E879F9", scale = 1 }: FloatingTextProps) {
  return (
    <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.4}>
      <Text
        position={position}
        fontSize={0.38 * scale}
        color={color}
        anchorX="center"
        anchorY="middle"
        maxWidth={3}
        letterSpacing={0.06}
        font="/fonts/inter-bold.woff"
      >
        {text}
      </Text>
    </Float>
  );
}

// A 3D resume card that always faces the camera
function ExperienceBillboard({
  title,
  bullets,
  position = [0, 0, 0] as [number, number, number],
}: {
  title: string;
  bullets: string[];
  position?: [number, number, number];
}) {
  return (
    <Billboard position={position} follow lockX={false} lockY={false} lockZ={false}>
      <group>
        <RoundedBox args={[4.5, 2.6, 0.15]} radius={0.2} smoothness={8}>
          <meshStandardMaterial color="#0b0e13" roughness={0.4} metalness={0.2} />
        </RoundedBox>
        <Html
          center
          transform
          distanceFactor={1.2}
          style={{
            width: 400,
            padding: "14px 18px",
            borderRadius: 16,
            color: "white",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, color: "#7C3AED" }}>{title}</div>
            <ul style={{ fontSize: 14, lineHeight: "20px", opacity: 0.9 }}>
              {bullets.map((b, i) => (
                <li key={i} style={{ margin: "4px 0" }}>
                  • {b}
                </li>
              ))}
            </ul>
          </div>
        </Html>
      </group>
    </Billboard>
  );
}

export default function HeroScene() {
  // prettier scene background (kept subtle)
  useFrame(({ scene }) => {
    scene.background = new THREE.Color("#0b0e13");
    (scene.fog ||= new THREE.Fog("#0b0e13", 6, 30));
  });

  const elements = useMemo(
    () => [
      { position: [-1.5, 1, 0] as [number, number, number], shape: "sphere" as ShapeType, scale: 0.32, color: "#7C3AED", layer: 0, speed: 1.25 },
      { position: [1.6, -1, 0], shape: "crystal" as ShapeType, scale: 0.28, color: "#F472B6", layer: 0, speed: 1.05 },
      { position: [0, 1.5, 0], shape: "torus" as ShapeType, scale: 0.24, color: "#3B82F6", layer: 0, speed: 0.9 },
      { position: [-2.1, 0, 1], shape: "ring" as ShapeType, scale: 0.38, color: "#10B981", layer: 1, speed: 0.95 },
      { position: [2.2, 1, 1], shape: "crystal" as ShapeType, scale: 0.3, color: "#F59E0B", layer: 1, speed: 1.1 },
      { position: [0, -2, 1], shape: "sphere" as ShapeType, scale: 0.28, color: "#7C3AED", layer: 1, speed: 1.0 },
      { position: [-2.6, 1.5, 2], shape: "torus" as ShapeType, scale: 0.42, color: "#F472B6", layer: 2, speed: 0.75 },
      { position: [2.6, -1.5, 2], shape: "ring" as ShapeType, scale: 0.36, color: "#3B82F6", layer: 2, speed: 0.85 },
      { position: [0, 2.5, 2], shape: "crystal" as ShapeType, scale: 0.32, color: "#10B981", layer: 2, speed: 0.65 },
    ],
    []
  );

  const badgePositions = useMemo(() => {
    // arrange skill badges roughly in a ring
    const r = 3.2;
    return RESUME.skills.map((_, i) => {
      const a = (i / RESUME.skills.length) * Math.PI * 2;
      return [Math.cos(a) * r, Math.sin(a) * (r * 0.5), 0.8] as [number, number, number];
    });
  }, []);

  return (
    <>
      {/* sparkles for subtle depth */}
      <Sparkles count={1600} scale={[25, 20, 15]} size={1.5} speed={0.4} noise={0.6} />

      {/* gentle lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 6, 6]} intensity={0.8} />
      <pointLight position={[-6, 4, -4]} intensity={0.5} color="#7C3AED" />
      <pointLight position={[5, -3, 6]} intensity={0.5} color="#F472B6" />

      {/* parallax group driven by mouse */}
      <ParallaxRig>
        {/* main animated shapes */}
        {elements.map((e, i) => (
          <FloatingElement key={i} {...e} trailCount={16} trailWidth={0.095} />
        ))}

        {/* name + title in 3D */}
        <Float speed={1.1} rotationIntensity={0.05} floatIntensity={0.35}>
          <Text position={[0, 0.8, 0]} font="/fonts/inter-bold.woff" fontSize={0.6} anchorX="center" anchorY="middle">
            {RESUME.name}
          </Text>
          <Text position={[0, 0.2, 0]} font="/fonts/inter-bold.woff" fontSize={0.3} color="#7C3AED" anchorX="center" anchorY="middle">
            {RESUME.title}
          </Text>
          <Text
            position={[0, -0.3, 0]}
            maxWidth={6}
            fontSize={0.22}
            color="#b9c2ff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.02}
          >
            {RESUME.tagline}
          </Text>
        </Float>

        {/* skill badge ring */}
        {RESUME.skills.map((s, i) => (
          <Float key={s} speed={1.7} rotationIntensity={0.12} floatIntensity={0.45}>
            <Billboard position={badgePositions[i]} follow>
              <RoundedBox args={[1.2, 0.5, 0.08]} radius={0.12} smoothness={6}>
                <meshStandardMaterial color="#11141a" roughness={0.5} metalness={0.2} />
              </RoundedBox>
              <Text position={[0, 0, 0.06]} fontSize={0.22} anchorX="center" anchorY="middle" color="#e6e6e6">
                {s}
              </Text>
            </Billboard>
          </Float>
        ))}

        {/* billboard with resume bullets */}
        <ExperienceBillboard
          title="Highlights"
          bullets={RESUME.highlights.slice(0, 4)}
          position={[0, -2.4, 0.5]}
        />

        {/* tiny metric chips hovering behind */}
        {RESUME.metrics.map((m, i) => (
          <Float key={m.label} speed={1.4} rotationIntensity={0.1} floatIntensity={0.4}>
            <Billboard position={[-3 + i * 2, 2.6, -0.4]} follow>
              <RoundedBox args={[1.7, 0.8, 0.06]} radius={0.12} smoothness={6}>
                <meshStandardMaterial color="#0e1320" roughness={0.55} metalness={0.25} />
              </RoundedBox>
              <Text position={[0, 0.12, 0.04]} fontSize={0.32} anchorX="center" anchorY="middle" color="#7C3AED">
                {m.value}
              </Text>
              <Text position={[0, -0.22, 0.04]} fontSize={0.18} anchorX="center" anchorY="middle" color="#c7c7c7">
                {m.label}
              </Text>
            </Billboard>
          </Float>
        ))}
      </ParallaxRig>

      {/* subtle background plane */}
      <mesh position={[0, 0, -12]} scale={[40, 26, 1]} rotation={[0.1, 0, 0]}>
        <planeGeometry />
        <meshStandardMaterial color="#0b0e13" metalness={0.1} roughness={0.9} />
      </mesh>
    </>
  );
}
