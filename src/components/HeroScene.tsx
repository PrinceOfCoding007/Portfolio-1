import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Trail, Stars } from '@react-three/drei'
import * as THREE from 'three'

type ShapeType = 'sphere' | 'torus' | 'crystal' | 'ring' | 'octahedron' | 'tetrahedron'

interface FloatingElementProps {
  position: [number, number, number]
  shape?: ShapeType
  scale?: number
  color?: string
  layer?: number
  speed?: number
  trailCount?: number
  trailWidth?: number
}

interface FloatingTextProps {
  text: string
  position: [number, number, number]
  color?: string
  scale?: number
}

const FloatingElement = ({
  position,
  shape = 'sphere',
  scale = 1,
  color = '#7C3AED',
  layer = 0,
  speed = 1,
  trailCount = 20,
  trailWidth = 0.05
}: FloatingElementProps) => {
  const meshRef = useRef<THREE.Mesh | null>(null)
  const time = useRef(Math.random() * 100)

  useFrame(() => {
    time.current += speed * 0.01
    if (meshRef.current) {
      // orbital-ish motion
      const r = layer + 1
      const x = position[0] + Math.sin(time.current) * r
      const y = position[1] + Math.cos(time.current) * r
      const z = position[2] + Math.sin(time.current * 0.5) * r
      meshRef.current.position.set(x, y, z)

      meshRef.current.rotation.x += 0.01 * speed
      meshRef.current.rotation.y += 0.01 * speed
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <Trail
        width={trailWidth}
        length={trailCount}
        color={new THREE.Color(color)}
        attenuation={(t) => t * t}
      >
        <mesh ref={meshRef} scale={scale}>
          {shape === 'sphere' && <sphereGeometry args={[1, 32, 32]} />}
          {shape === 'torus' && <torusGeometry args={[0.9, 0.25, 24, 96]} />}
          {shape === 'crystal' && <octahedronGeometry args={[1, 0]} />}
          {shape === 'ring' && <torusGeometry args={[1.1, 0.08, 16, 140]} />}
          {shape === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
          {shape === 'tetrahedron' && <tetrahedronGeometry args={[1, 0]} />}
          <meshPhongMaterial color={color} opacity={0.8} transparent shininess={50} />
        </mesh>
      </Trail>
    </Float>
  )
}

const FloatingText = ({ text, position, color = '#7C3AED', scale = 1 }: FloatingTextProps) => {
  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.4}>
      <Text
        position={position}
        fontSize={0.4 * scale}
        color={color}
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        letterSpacing={0.1}
        // ensure this path exists in /public/fonts or change to a valid URL
        //font="/fonts/inter-bold.woff"
      >
        {text}
      </Text>
    </Float>
  )
}

const HeroScene = () => {
  const elements = useMemo(
    () => [
      // Layer 1 (Inner)
      { position: [-1.5, 1, 0] as [number, number, number], shape: 'sphere' as ShapeType, scale: 0.3, color: '#7C3AED', layer: 0, speed: 1.2 },
      { position: [1.5, -1, 0] as [number, number, number], shape: 'crystal' as ShapeType, scale: 0.25, color: '#F472B6', layer: 0, speed: 1 },
      { position: [0, 1.5, 0] as [number, number, number], shape: 'torus' as ShapeType, scale: 0.2, color: '#3B82F6', layer: 0, speed: 0.8 },

      // Layer 2 (Middle)
      { position: [-2, 0, 1] as [number, number, number], shape: 'ring' as ShapeType, scale: 0.35, color: '#10B981', layer: 1, speed: 0.9 },
      { position: [2, 1, 1] as [number, number, number], shape: 'crystal' as ShapeType, scale: 0.3, color: '#F59E0B', layer: 1, speed: 1.1 },
      { position: [0, -2, 1] as [number, number, number], shape: 'sphere' as ShapeType, scale: 0.25, color: '#7C3AED', layer: 1, speed: 1 },

      // Layer 3 (Outer)
      { position: [-2.5, 1.5, 2] as [number, number, number], shape: 'torus' as ShapeType, scale: 0.4, color: '#F472B6', layer: 2, speed: 0.7 },
      { position: [2.5, -1.5, 2] as [number, number, number], shape: 'ring' as ShapeType, scale: 0.35, color: '#3B82F6', layer: 2, speed: 0.8 },
      { position: [0, 2.5, 2] as [number, number, number], shape: 'crystal' as ShapeType, scale: 0.3, color: '#10B981', layer: 2, speed: 0.6 }
    ],
    []
  )

  const skills = useMemo(
    () => [
      { text: 'Data Engineering', position: [-2.5, 2, 3] as [number, number, number], color: '#7C3AED', scale: 1.2 },
      { text: 'Azure Synapse', position: [2.5, 1.5, 2] as [number, number, number], color: '#F472B6', scale: 1.1 },
      { text: 'PySpark', position: [-2, -1.5, 2.5] as [number, number, number], color: '#3B82F6', scale: 1 },
      { text: 'Databricks', position: [2, -2, 2] as [number, number, number], color: '#10B981', scale: 1.1 },
      { text: 'ETL', position: [0, 2.5, 1.5] as [number, number, number], color: '#F59E0B', scale: 1.2 }
    ],
    []
  )

  return (
    <>
      <color attach="background" args={['#1E293B']} />
      <fog attach="fog" args={['#1E293B', 5, 20]} />

      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#7C3AED" />
      <pointLight position={[5, -5, 5]} intensity={0.5} color="#F472B6" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#3B82F6" />

      {/* Background Stars */}
      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0.5} fade speed={0.5} />

      {/* Multi-layered 3D Elements */}
      {elements.map((elem, index) => (
        <FloatingElement
          key={index}
          position={elem.position}
          shape={elem.shape}
          scale={elem.scale}
          color={elem.color}
          layer={elem.layer}
          speed={elem.speed}
          trailCount={15}
          trailWidth={0.1}
        />
      ))}

      {/* Floating Skill Text */}
      {skills.map((skill, index) => (
        <FloatingText
          key={index}
          text={skill.text}
          position={skill.position}
          color={skill.color}
          scale={skill.scale}
        />
      ))}

      {/* Background Gradient Plane */}
      <mesh position={[0, 0, -10]} rotation={[0.1, 0, 0]} scale={30}>
        <planeGeometry />
        <meshPhongMaterial color="#F8FAFC" opacity={0.05} transparent shininess={100} />
      </mesh>
    </>
  )
}

export default HeroScene
