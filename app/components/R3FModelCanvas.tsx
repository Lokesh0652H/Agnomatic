"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "meshoptimizer";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type ThermalMode = "cool" | "wind" | "denoise";

interface R3FModelCanvasProps {
  ambience: number;
  tintColor: string;
  thermalMode: ThermalMode;
  autoRotate: boolean;
  rotationSpeed: number;
  shadowIntensity: number;
  targetYawDeg: number;
  resetSignal: number;
}

function LoadedGlbModel({
  tintColor,
  thermalMode,
}: {
  tintColor: string;
  thermalMode: ThermalMode;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  const gltf = useLoader(
    GLTFLoader,
    "/3D-Model/tripo_texture_28f8e84f-243d-4518-a66d-3f5c64fc03bb_meshopt.glb",
    (loader) => {
      loader.setMeshoptDecoder(MeshoptDecoder);
    }
  );

  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.25 / maxDim;
    clone.scale.setScalar(scale);

    // Clone materials so tint/envMap adjustments stay isolated to this instance
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material = child.material.map((m) => m.clone());
        } else {
          child.material = child.material.clone();
        }
      }
    });
    return clone;
  }, [gltf.scene]);

  // Apply swatch color tint + thermal material response
  useEffect(() => {
    const tint = new THREE.Color(tintColor);
    const white = new THREE.Color("#ffffff");
    const subtleColor = white.clone().lerp(tint, 0.28);

    clonedScene.traverse((child) => {
      if (!(child instanceof THREE.Mesh) || !child.material) return;
      const mats = Array.isArray(child.material)
        ? child.material
        : [child.material];

      for (const mat of mats) {
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.color.copy(subtleColor);
          mat.emissive.copy(tint);
          mat.emissiveIntensity = thermalMode === "denoise" ? 0.14 : 0.08;
          mat.envMapIntensity =
            thermalMode === "denoise"
              ? 1.55
              : thermalMode === "cool"
              ? 1.15
              : 1.25;
          mat.roughness =
            thermalMode === "cool"
              ? Math.max(0.15, mat.roughness * 0.85)
              : mat.roughness;
          mat.needsUpdate = true;
        }
      }
    });
  }, [clonedScene, tintColor, thermalMode]);

  // Thermal mode motion: Wind adds gentle breeze sway & float; Cool is calm; Denoise locks steady
  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const t = state.clock.getElapsedTime();
    if (thermalMode === "wind") {
      group.position.y = Math.sin(t * 2.1) * 0.09;
      group.rotation.z = Math.sin(t * 1.4) * 0.045;
      group.rotation.x = Math.cos(t * 1.1) * 0.025;
    } else if (thermalMode === "cool") {
      group.position.y = Math.sin(t * 0.9) * 0.03;
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, 0, 0.08);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, 0.08);
    } else {
      group.position.y = THREE.MathUtils.lerp(group.position.y, 0, 0.12);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, 0, 0.12);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, 0.12);
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={clonedScene} />
      </Center>
    </group>
  );
}

function SceneRig({
  ambience,
  tintColor,
  thermalMode,
  autoRotate,
  rotationSpeed,
  shadowIntensity,
  targetYawDeg,
  resetSignal,
}: R3FModelCanvasProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const targetAzimuthRef = useRef<number | null>(null);

  useEffect(() => {
    targetAzimuthRef.current = THREE.MathUtils.degToRad(targetYawDeg);
  }, [targetYawDeg]);

  useEffect(() => {
    if (resetSignal > 0 && controlsRef.current) {
      controlsRef.current.reset();
      targetAzimuthRef.current = 0;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (targetAzimuthRef.current !== null) {
      const current = controls.getAzimuthalAngle();
      const diff = targetAzimuthRef.current - current;
      if (Math.abs(diff) < 0.01) {
        targetAzimuthRef.current = null;
      } else {
        controls.setAzimuthalAngle(current + diff * Math.min(1, delta * 6));
      }
    }
    controls.update();
  });

  const intensityFactor = ambience / 70;
  const thermalFillColor =
    thermalMode === "cool"
      ? "#38bdf8"
      : thermalMode === "denoise"
      ? "#a855f7"
      : "#fda4af";

  return (
    <>
      <ambientLight intensity={0.5 * intensityFactor} color={tintColor} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={2.1 * intensityFactor}
        color={tintColor}
        castShadow
      />
      <directionalLight
        position={[-4, 3, -3]}
        intensity={1.15 * intensityFactor}
        color={thermalFillColor}
      />
      <pointLight
        position={[0, 2.5, 3]}
        intensity={1.4 * intensityFactor}
        color={tintColor}
      />

      {/* Procedural studio environment */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={2.4}
            position={[0, 5, -9]}
            scale={8}
            color="#ffffff"
          />
          <Lightformer
            form="ring"
            intensity={2.2}
            position={[-5, 2, -1]}
            scale={6}
            color={tintColor}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[5, 0, 2]}
            scale={[6, 4, 1]}
            color={thermalFillColor}
          />
        </group>
      </Environment>

      <Suspense fallback={null}>
        <LoadedGlbModel tintColor={tintColor} thermalMode={thermalMode} />
      </Suspense>

      <ContactShadows
        position={[0, -1.25, 0]}
        opacity={Math.min(0.65, 0.35 * shadowIntensity)}
        scale={6}
        blur={thermalMode === "denoise" ? 1.8 : 2.5}
        far={3.5}
      />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={true}
        minDistance={2.2}
        maxDistance={5.5}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.65}
        autoRotate={autoRotate}
        autoRotateSpeed={rotationSpeed}
        enableDamping
        dampingFactor={0.06}
      />
    </>
  );
}

export default function R3FModelCanvas(props: R3FModelCanvasProps) {
  return (
    <div className="h-[460px] w-full sm:h-[520px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, toneMappingExposure: 1.05 }}
        style={{ background: "transparent", touchAction: "pan-y" }}
      >
        <SceneRig {...props} />
      </Canvas>
    </div>
  );
}
