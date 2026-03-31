"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { MTLLoader, OBJLoader } from "three-stdlib";

type SculptureProps = {
  autoRotate?: boolean;
  rotationSpeed?: number;
  onReady?: () => void;
};

function Sculpture({
  autoRotate = true,
  rotationSpeed = 0.25,
  onReady,
}: SculptureProps) {
  const group = useRef<THREE.Group>(null);
  const [ready, setReady] = useState(false);

  const materials = useLoader(MTLLoader, "/mark-sculpture.mtl");
  const obj = useLoader(
    OBJLoader,
    "/mark-sculpture.obj",
    (loader: OBJLoader) => {
      materials.preload();
      loader.setMaterials(materials);
    },
  );

  const texture = useLoader(THREE.TextureLoader, "/texture_20250901.png");

  const material = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;

    const m = new THREE.MeshBasicMaterial({
      map: texture,
    });

    return m;
  }, [texture]);

  const centered = useMemo(() => {
    const scene = obj.clone(true);
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);
    const size = box.getSize(new THREE.Vector3()).length();
    const scale = 1.6 / size;
    scene.scale.setScalar(scale);

    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        // eslint-disable-next-line no-param-reassign
        (child as THREE.Mesh).material = material;
      }
    });

    return scene;
  }, [material, obj]);

  useEffect(() => {
    setReady(true);
    if (onReady) onReady();
  }, [centered]);

  useFrame((_, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += rotationSpeed * delta;
    }
  });

  if (!ready) {
    return null;
  }

  return <primitive ref={group} object={centered} dispose={null} />;
}

type SculptureSceneProps = {
  className?: string;
  autoRotate?: boolean;
  rotationSpeed?: number;
};

export function SculptureScene({
  className,
  autoRotate = true,
  rotationSpeed = 0.25,
}: SculptureSceneProps) {
  const [ready, setReady] = useState(false);

  return (
    <div className={className} style={{ position: "relative" }}>
      <Canvas
        camera={{ position: [1.6, 1.1, 2.0], fov: 32 }}
        gl={{
          outputColorSpace: THREE.SRGBColorSpace,
          toneMapping: THREE.NoToneMapping,
          toneMappingExposure: 1,
        }}
        style={{ width: "100%", height: "100%", background: "#f4f2ec" }}
      >
        <group position={[0, -0.2, 0]}>
          <Sculpture
            autoRotate={autoRotate}
            rotationSpeed={rotationSpeed}
            onReady={() => setReady(true)}
          />
        </group>

        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>

      {!ready && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#f4f2ec]">
          <div className="h-8 w-8 animate-spin rounded-full border border-neutral-400 border-t-transparent" />
        </div>
      )}
    </div>
  );
}

