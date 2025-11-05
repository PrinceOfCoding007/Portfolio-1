// src/components/HeroCanvas.tsx
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment, Loader } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import HeroScene from "./HeroScene";

export default function HeroCanvas() {
  return (
    <div className="w-full h-[90vh] md:h-screen">
      <Canvas camera={{ position: [0, 0, 9], fov: 45 }} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <Environment preset="city" />
          <HeroScene />

          {/* Post-processing for that premium glow */}
          <EffectComposer>
            <Bloom intensity={0.6} luminanceThreshold={0.15} mipmapBlur />
            <Vignette eskil offset={0.25} darkness={0.8} />
          </EffectComposer>
        </Suspense>
      </Canvas>
      <Loader />
    </div>
  );
}
