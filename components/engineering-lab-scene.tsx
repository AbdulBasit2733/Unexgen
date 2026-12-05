"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import Image from "next/image";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import * as THREE from "three";

export type LabConfiguration = {
  length: number;
  width: number;
  height: number;
  floors: number;
  equipment: number;
  storage: number;
  hvac: string;
  solar: boolean;
  tes: boolean;
};

export type LabView =
  "Exterior" | "Interior" | "Cutaway" | "Exploded" | "Blueprint" | "Isometric";

export type EngineeringLabSceneProps = {
  configuration: LabConfiguration;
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

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function FacilityModel({ configuration, view }: Props) {
  const geometry = useMemo(() => {
    const length = clamp(configuration.length, 10, 200);
    const width = clamp(configuration.width, 10, 150);
    const ratio = Math.max(length, width);
    const x = (length / ratio) * 6;
    const z = (width / ratio) * 6;
    const floors = clamp(configuration.floors, 1, 10);
    const y = clamp((configuration.height / ratio) * 6, 0.45, 9);
    return { x, z, y, floorHeight: y / floors };
  }, [
    configuration.length,
    configuration.width,
    configuration.height,
    configuration.floors,
  ]);

  const blueprint = view === "Blueprint";
  const interior =
    view === "Interior" || view === "Cutaway" || view === "Exploded";
  const cutaway = view === "Cutaway" || view === "Exploded";
  const shellMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: blueprint ? "#d3fc9c" : "#eaf4ec",
        roughness: 0.86,
        transparent: interior,
        opacity: interior ? 0.22 : 0.94,
        wireframe: blueprint,
      }),
    [blueprint, interior],
  );

  const equipmentCount = Math.min(
    100,
    Math.max(1, Math.round(configuration.equipment)),
  );
  const storageScale = clamp(
    Math.log1p(configuration.storage) / Math.log(5001),
    0.15,
    1.15,
  );
  const viewsOffset = view === "Exploded" ? 0.75 : 0;
  const hvacColor =
    configuration.hvac === "VRF Commissioning"
      ? "#89938d"
      : configuration.hvac === "Industrial Refrigeration"
        ? "#d3fc9c"
        : "#115740";

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.12, 0]}
        receiveShadow
      >
        <planeGeometry args={[11, 10]} />
        <meshStandardMaterial
          color={blueprint ? "#072e29" : "#d8e6db"}
          roughness={1}
        />
      </mesh>

      <group position={[0, 0, 0]}>
        <mesh
          position={[0, geometry.y / 2, 0]}
          material={shellMaterial}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[geometry.x, geometry.y, geometry.z]} />
        </mesh>
        {!blueprint && (
          <mesh position={[0, geometry.y + 0.06 + viewsOffset, 0]} castShadow>
            <boxGeometry args={[geometry.x + 0.12, 0.12, geometry.z + 0.12]} />
            <meshStandardMaterial
              color={
                view === "Exterior" || view === "Isometric"
                  ? "#115740"
                  : "#d8e6db"
              }
              roughness={0.82}
            />
          </mesh>
        )}

        {Array.from(
          { length: clamp(configuration.floors, 1, 10) - 1 },
          (_, index) => (
            <mesh
              key={`slab-${index}`}
              position={[0, geometry.floorHeight * (index + 1), 0]}
            >
              <boxGeometry
                args={[geometry.x * 0.98, 0.06, geometry.z * 0.98]}
              />
              <meshStandardMaterial
                color={blueprint ? "#d3fc9c" : "#a8c5b6"}
                wireframe={blueprint}
              />
            </mesh>
          ),
        )}

        {cutaway && !blueprint && (
          <mesh position={[0, geometry.y / 2, geometry.z / 2 + 0.025]}>
            <boxGeometry args={[geometry.x * 0.72, geometry.y * 0.92, 0.04]} />
            <meshStandardMaterial color="#072e29" transparent opacity={0.2} />
          </mesh>
        )}

        {!blueprint &&
          Array.from({ length: equipmentCount }, (_, index) => {
            const columns = Math.max(
              2,
              Math.ceil(Math.sqrt(equipmentCount * (geometry.x / geometry.z))),
            );
            const rows = Math.ceil(equipmentCount / columns);
            const px =
              -geometry.x * 0.34 +
              (index % columns) *
                ((geometry.x * 0.68) / Math.max(1, columns - 1));
            const pz =
              -geometry.z * 0.3 +
              Math.floor(index / columns) *
                ((geometry.z * 0.6) / Math.max(1, rows - 1));
            const size = Math.min(0.28, geometry.x / (columns * 3));
            return (
              <mesh
                key={`equipment-${index}`}
                position={[px, size + 0.08 + viewsOffset * 0.45, pz]}
                castShadow
              >
                <boxGeometry
                  args={
                    configuration.hvac === "VRF Commissioning"
                      ? [size * 1.8, size * 0.7, size * 0.75]
                      : [size * 1.4, size * 2, size]
                  }
                />
                <meshStandardMaterial
                  color={index % 3 === 0 ? hvacColor : "#89938d"}
                  metalness={0.18}
                  roughness={0.65}
                />
              </mesh>
            );
          })}

        {!blueprint &&
          configuration.solar &&
          Array.from({ length: 6 }, (_, index) => (
            <mesh
              key={`solar-${index}`}
              position={[
                -geometry.x * 0.32 + index * geometry.x * 0.128,
                geometry.y + 0.16 + viewsOffset,
                -geometry.z * 0.08,
              ]}
              rotation={[-0.12, 0, 0]}
              castShadow
            >
              <boxGeometry
                args={[geometry.x * 0.11, 0.035, geometry.z * 0.34]}
              />
              <meshStandardMaterial
                color="#132529"
                metalness={0.45}
                roughness={0.36}
              />
            </mesh>
          ))}

        {!blueprint && configuration.storage > 0 && (
          <mesh
            position={[
              geometry.x * 0.28,
              storageScale * 0.62 + 0.05,
              geometry.z * 0.18 + viewsOffset * 0.25,
            ]}
            castShadow
          >
            <boxGeometry
              args={[
                0.72 * storageScale,
                1.2 * storageScale,
                0.72 * storageScale,
              ]}
            />
            <meshStandardMaterial color="#caede1" roughness={0.7} />
          </mesh>
        )}

        {!blueprint && configuration.tes && (
          <group
            position={[
              -geometry.x * 0.35,
              0.05 + viewsOffset,
              -geometry.z * 0.3,
            ]}
          >
            {[0, 0.48].map((offset) => (
              <group key={`tank-${offset}`} position={[offset, 0, 0]}>
                <mesh position={[0, 0.47, 0]} castShadow>
                  <cylinderGeometry args={[0.2, 0.2, 0.86, 20]} />
                  <meshStandardMaterial
                    color="#89938d"
                    metalness={0.3}
                    roughness={0.5}
                  />
                </mesh>
                <mesh position={[0, 0.91, 0]}>
                  <sphereGeometry
                    args={[0.2, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2]}
                  />
                  <meshStandardMaterial
                    color="#89938d"
                    metalness={0.3}
                    roughness={0.5}
                  />
                </mesh>
              </group>
            ))}
          </group>
        )}
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <ringGeometry args={[4.65, 4.68, 64]} />
        <meshBasicMaterial color={blueprint ? "#d3fc9c" : "#115740"} />
      </mesh>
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

export function EngineeringLabScene({ configuration, view }: Props) {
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
      {supported === false ? (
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
              <FacilityModel configuration={configuration} view={view} />
            </Suspense>
            <OrbitControls
              makeDefault
              target={[0, 0.8, 0]}
              enablePan={false}
              minDistance={8}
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
