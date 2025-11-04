import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

const HeroScene = () => {
  const torusKnotRef = useRef<THREE.Mesh>(null)
  const icosahedronRef = useRef<THREE.Mesh>(null)
  const dodecahedronRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (torusKnotRef.current) {
      torusKnotRef.current.rotation.x += 0.01
      torusKnotRef.current.rotation.y += 0.01
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x += 0.005
      icosahedronRef.current.rotation.y += 0.01
    }
    if (dodecahedronRef.current) {
      dodecahedronRef.current.rotation.x += 0.01
      dodecahedronRef.current.rotation.y += 0.005
    }
  })

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <mesh
        ref={torusKnotRef}
        position={[-2, 1, 0]}
        scale={0.5}
      >
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshDistortMaterial
          color="#7cfff1"
          speed={2}
          distort={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh
        ref={icosahedronRef}
        position={[2, -1, 0]}
        scale={0.6}
      >
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#7cfff1"
          speed={2}
          distort={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh
        ref={dodecahedronRef}
        position={[0, 0.5, 0]}
        scale={0.7}
      >
        <dodecahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color="#7cfff1"
          speed={2}
          distort={0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </>
  )
}

export default HeroScene