import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Stars as DreiStars } from '@react-three/drei'

interface StarsProps {
  count?: number
}

export const Stars = ({ count = 5000 }: StarsProps) => {
  return (
    <Canvas>
      <Suspense fallback={null}>
        <DreiStars radius={100} depth={50} count={count} factor={4} saturation={0} fade speed={1} />
      </Suspense>
    </Canvas>
  )
}