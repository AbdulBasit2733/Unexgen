"use client";

import { Canvas } from "@react-three/fiber";
import { Bounds, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import Image from "next/image";
import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import * as THREE from "three";

import { labGeometry, type LabResult } from "@/lib/engineering";
export type { LabConfiguration } from "@/lib/engineering";

export type LabView =
  "Exterior" | "Interior" | "Cutaway" | "Exploded" | "Blueprint" | "Isometric";

export type EngineeringLabSceneProps = {
  result: LabResult;
  view: LabView;
};
type Props = EngineeringLabSceneProps;

const cameraPositions: Record<LabView, [number, number, number]> = {
  Exterior: [12, 11, 14],
  Interior: [8, 8, 10],
  Cutaway: [12, 8, 10],
  Exploded: [12, 14, 14],
  Blueprint: [0, 14, 0.1],
  Isometric: [12, 12, 12],
};

function FacilityModel({ result, view }: Props) {
  if (!result.valid) return null;
  const g = labGeometry(result);
  const blueprint = view === "Blueprint";
  const open = ["Interior", "Cutaway", "Exploded"].includes(view);
  const roofOffset = view === "Exploded" ? g.height * 0.25 : 0;
  return (
    <group scale={g.scale}>
      <mesh position={[0, g.height / 2, 0]}>
        <boxGeometry args={[g.length, g.height, g.width]} />
        <meshStandardMaterial
          color="#eaf4ec"
          wireframe={blueprint}
          transparent
          opacity={open ? 0.15 : 0.8}
        />
      </mesh>
      {Array.from({ length: g.floors - 1 }, (_, i) => (
        <mesh key={i} position={[0, (g.height / g.floors) * (i + 1), 0]}>
          <boxGeometry args={[g.length, 0.08, g.width]} />
          <meshStandardMaterial color="#a8c5b6" wireframe={blueprint} />
        </mesh>
      ))}
      <group position={[0, roofOffset, 0]}>
        <mesh position={[0, g.height + 0.05, 0]}>
          <boxGeometry args={[g.length, 0.1, g.width]} />
          <meshStandardMaterial color="#115740" wireframe={blueprint} />
        </mesh>
        <instancedMesh
          key={g.panels.length}
          args={[undefined, undefined, g.panels.length]}
          ref={(mesh) => {
            if (!mesh) return;
            const matrix = new THREE.Matrix4();
            g.panels.forEach((p, i) =>
              mesh.setMatrixAt(
                i,
                matrix
                  .makeScale(p.length, 0.04, p.width)
                  .setPosition(p.x, g.height + 0.14, p.z),
              ),
            );
            mesh.instanceMatrix.needsUpdate = true;
            mesh.computeBoundingSphere();
          }}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#132529" wireframe={blueprint} />
        </instancedMesh>
      </group>
      {g.tank && (
        <mesh position={[g.tank.x, g.tank.height / 2, g.tank.z]}>
          <cylinderGeometry
            args={[g.tank.diameter / 2, g.tank.diameter / 2, g.tank.height, 32]}
          />
          <meshStandardMaterial color="#caede1" wireframe={blueprint} />
        </mesh>
      )}
    </group>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Engineering lab 3D preview failed to render", error, info);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function canRenderWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function EngineeringLabScene({ result, view }: Props) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supportFrame = requestAnimationFrame(() =>
      setSupported(canRenderWebGL()),
    );
    if (!host.current) return () => cancelAnimationFrame(supportFrame);
    if (!("IntersectionObserver" in window)) {
      const viewportFrame = requestAnimationFrame(() => setNearViewport(true));
      return () => {
        cancelAnimationFrame(supportFrame);
        cancelAnimationFrame(viewportFrame);
      };
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(host.current);
    return () => {
      cancelAnimationFrame(supportFrame);
      observer.disconnect();
    };
  }, []);

  const fallback = (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface p-6 text-center"
      role="img"
      aria-label="A conceptual facility visualization is unavailable in this browser"
    >
      <Image
        src="/images/4.png"
        alt=""
        width={1200}
        height={630}
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <span className="relative rounded-full bg-deep-pine px-4 py-2 font-label text-label-md text-on-deep-pine">
        3D preview unavailable
      </span>
      <span className="relative max-w-sm font-body text-body-sm text-dark-slate">
        Your configuration and preliminary estimates are still available.
      </span>
    </div>
  );

  return (
    <div
      ref={host}
      className="relative h-72 overflow-hidden rounded-lg bg-deep-pine sm:h-96 lg:h-[420px]"
    >
      {!result.valid ? (
        <p className="p-6 text-on-deep-pine" role="status">
          Correct the configuration inputs to view the facility.
        </p>
      ) : supported === false ? (
        fallback
      ) : supported && nearViewport ? (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop="demand"
            shadows
            gl={{ antialias: true, powerPreference: "low-power" }}
            aria-label="Interactive conceptual 3D facility model"
          >
            <PerspectiveCamera
              key={view}
              makeDefault
              position={cameraPositions[view]}
              fov={40}
            />
            <color
              attach="background"
              args={[view === "Blueprint" ? "#072e29" : "#eaf4ec"]}
            />
            <ambientLight intensity={1.2} />
            <directionalLight
              position={[5, 9, 5]}
              intensity={2.2}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <Suspense fallback={null}>
              <Bounds
                key={`${view}-${JSON.stringify(result)}`}
                fit
                clip
                observe
                margin={1.2}
                maxDuration={0}
              >
                <FacilityModel result={result} view={view} />
              </Bounds>
            </Suspense>
            <OrbitControls
              makeDefault
              target={[0, 0.8, 0]}
              enablePan={false}
              minDistance={0.5}
              maxDistance={30}
              maxPolarAngle={Math.PI / 2.05}
            />
          </Canvas>
        </SceneErrorBoundary>
      ) : (
        fallback
      )}
      {supported && (
        <p className="pointer-events-none absolute left-3 top-3 rounded-full bg-deep-pine/90 px-3 py-1.5 font-label text-label-md text-on-deep-pine">
          Drag to orbit · Scroll to zoom
        </p>
      )}
    </div>
  );
}
