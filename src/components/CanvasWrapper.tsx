import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

interface CanvasWrapperProps {
  children: React.ReactNode
}

const CanvasWrapper = ({ children }: CanvasWrapperProps) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      gl={{ antialias: true }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
      }}
    >
      <Suspense fallback={null}>
        {children}
      </Suspense>
    </Canvas>
  )
}

export default CanvasWrapper