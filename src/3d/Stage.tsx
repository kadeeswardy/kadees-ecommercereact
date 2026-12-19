import { Canvas } from "@react-three/fiber";
import { useMemo, type ReactNode } from "react";
import * as THREE from "three";

function shadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(0,0,0,0.38)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/** Camera, lights and a soft floor shadow shared by the viewer and the image renderer. */
export function Stage({ children, onReady, className, floor = -1.4 }: { children: ReactNode; onReady?: () => void; className?: string; floor?: number }) {
  const shadow = useMemo(shadowTexture, []);
  return (
    <Canvas
      className={className}
      camera={{ position: [0, 0, 8.6], fov: 32 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.3;
        onReady?.();
      }}
    >
      <hemisphereLight args={["#ffffff", "#bdb4a4", 1.15]} />
      <directionalLight position={[3, 4, 6]} intensity={2.4} />
      <directionalLight position={[-5, 2, -4]} intensity={1.3} />
      <directionalLight position={[0, -2, 5]} intensity={0.5} />
      <mesh position={[0, floor, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 1.6]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      {children}
    </Canvas>
  );
}
