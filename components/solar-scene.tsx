"use client";
import {
  Component,
  useEffect,
  useMemo,
  useRef,
  type ComponentRef,
  type ReactNode,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import type {
  CameraSnapshot,
  SolarFacilityLayout,
  SolarSceneControlState,
  SolarView,
  Vec3,
} from "@/lib/solar-facility";

export type SolarSceneProps = {
  layout: SolarFacilityLayout;
  view: SolarView;
  controls: SolarSceneControlState;
  floor: number;
  row: number | null;
  zoom: number;
  reset: number;
  interact: boolean;
  cameraState: RefObject<CameraSnapshot | null>;
  onPick: (text: string) => void;
  onFailure: () => void;
};
const colors = {
  slab: "#d8e6db",
  wall: "#eaf4ec",
  partition: "#caede1",
  column: "#89938d",
  glass: "#072e29",
  door: "#132529",
  desk: "#115740",
  inverter: "#caede1",
};
function Segment({
  a,
  b,
  duct = false,
  color,
}: {
  a: Vec3;
  b: Vec3;
  duct?: boolean;
  color: string;
}) {
  const direction = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize(),
  );
  return (
    <mesh
      position={new THREE.Vector3(...a)
        .add(new THREE.Vector3(...b))
        .multiplyScalar(0.5)}
      quaternion={quaternion}
    >
      {duct ? (
        <boxGeometry args={[0.28, direction.length(), 0.22]} />
      ) : (
        <cylinderGeometry args={[0.035, 0.035, direction.length(), 8]} />
      )}
      <meshStandardMaterial color={color} roughness={0.65} />
    </mesh>
  );
}
function RoomLabel({
  text,
  position,
  width,
}: {
  text: string;
  position: Vec3;
  width: number;
}) {
  const sprite = useRef<THREE.Sprite>(null);
  const vectors = useMemo(
    () => ({ position: new THREE.Vector3(), scale: new THREE.Vector3() }),
    [],
  );
  useFrame(({ camera, size }) => {
    const label = sprite.current;
    if (!label) return;
    label.getWorldPosition(vectors.position);
    const distance = camera.position.distanceTo(vectors.position);
    const parentScale = label.parent?.getWorldScale(vectors.scale).x || 1;
    const worldHeight =
      (distance *
        2 *
        Math.tan(
          THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov / 2),
        ) *
        ((width * 96) / 512)) /
      size.height;
    label.scale.set(
      (worldHeight * 512) / 96 / parentScale,
      worldHeight / parentScale,
      1,
    );
  });
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 96;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#072e29";
    context.fillRect(0, 0, 512, 96);
    context.fillStyle = "#fdfdfd";
    context.font = "56px Poppins, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 256, 48, 480);
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    return result;
  }, [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite
      ref={sprite}
      position={position}
      scale={[width, (width * 96) / 512, 1]}
      renderOrder={20}
    >
      <spriteMaterial map={texture} depthTest={false} depthWrite={false} />
    </sprite>
  );
}
function Facility(p: SolarSceneProps) {
  const { layout: l, controls: c, view, floor, row } = p,
    invalidate = useThree((s) => s.invalidate);
  const roof = useRef<THREE.Group>(null),
    blueprint = view === "Blueprint",
    inside = view === "Interior" || view === "Cutaway";
  const cellTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#132529";
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = "#607b76";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 128; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y <= 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(128, y);
      ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => () => cellTexture.dispose(), [cellTexture]);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        normal: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        if (!roof.current) return;
        gsap.to(roof.current.position, {
          y: view === "Exploded" ? l.configuration.height * 0.3 : 0,
          duration: ctx.conditions?.reduce ? 0 : 0.6,
          ease: "power2.out",
          onUpdate: invalidate,
        });
      },
    );
    return () => mm.revert();
  }, [view, l, invalidate]);
  const solarMatrices = (mesh: THREE.InstancedMesh | null, inset = 0) => {
    if (!mesh) return;
    const matrix = new THREE.Matrix4();
    l.panels.forEach((panel, i) => {
      matrix
        .makeScale(
          panel.length - inset,
          inset ? 0.012 : 0.045,
          panel.width - inset,
        )
        .setPosition(
          panel.x,
          l.configuration.height + (inset ? 0.19 : 0.16),
          panel.z,
        );
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(
        i,
        new THREE.Color(
          row !== null && Math.floor(i / l.pv.columns) === row
            ? "#d3fc9c"
            : "#ffffff",
        ),
      );
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingBox();
    mesh.computeBoundingSphere();
  };
  const roomVisible = (f: number) => !inside || f <= floor;
  return (
    <group scale={l.scale}>
      {l.boxes.map((b) => {
        if (!roomVisible(b.floor)) return null;
        const contextual = b.kind === "desk" || b.kind === "partition";
        if (contextual && !inside && view !== "Exploded" && !blueprint)
          return null;
        if (
          (b.kind === "wall" || b.kind === "glass" || b.kind === "partition") &&
          !c.walls
        )
          return null;
        if (
          inside &&
          (b.id.startsWith("front") ||
            b.kind === "glass" ||
            b.id.startsWith("pier") ||
            (view === "Cutaway" && b.id.startsWith("right")))
        )
          return null;
        if (b.kind === "inverter" && !c.connections) return null;
        const offset =
          view === "Exploded" && b.floor >= 0 ? b.floor * l.storey * 0.22 : 0;
        return (
          <mesh
            key={b.id}
            position={[b.position[0], b.position[1] + offset, b.position[2]]}
            castShadow
            receiveShadow
            onClick={(e) => {
              e.stopPropagation();
              p.onPick(
                b.kind === "inverter"
                  ? "Illustrative inverter — selection pending"
                  : `${b.id}: illustrative ${b.kind}`,
              );
            }}
          >
            <boxGeometry args={b.size} />
            <meshStandardMaterial
              color={colors[b.kind]}
              roughness={b.kind === "glass" ? 0.25 : 0.85}
              metalness={b.kind === "column" ? 0.25 : 0}
              wireframe={blueprint}
            />
          </mesh>
        );
      })}
      <group ref={roof} visible={c.roof && !inside}>
        <mesh
          position={[0, l.configuration.height + 0.05, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[l.configuration.length, 0.1, l.configuration.width]}
          />
          <meshStandardMaterial color="#fdfdfd" wireframe={blueprint} />
        </mesh>
        {c.pv && l.panels.length > 0 && (
          <group>
            <instancedMesh
              args={[undefined, undefined, l.panels.length]}
              ref={(m) => solarMatrices(m)}
              castShadow
              onClick={(e) => {
                e.stopPropagation();
                if (e.instanceId !== undefined)
                  p.onPick(
                    `Module ${e.instanceId + 1} · physical row ${Math.floor(e.instanceId / l.pv.columns) + 1} · ${l.configuration.watts} W DC nameplate`,
                  );
              }}
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#89938d" wireframe={blueprint} />
            </instancedMesh>
            <instancedMesh
              args={[undefined, undefined, l.panels.length]}
              ref={(m) => solarMatrices(m, 0.045)}
              onClick={(e) => {
                e.stopPropagation();
                if (e.instanceId !== undefined)
                  p.onPick(
                    `Module ${e.instanceId + 1} · row ${Math.floor(e.instanceId / l.pv.columns) + 1} · ${l.configuration.watts} W DC`,
                  );
              }}
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial
                map={cellTexture}
                roughness={0.55}
                wireframe={blueprint}
              />
            </instancedMesh>
            {Array.from({ length: l.pv.rows }, (_, i) =>
              [0.25, 0.75].map((f) => (
                <mesh
                  key={`${i}-${f}`}
                  position={[
                    -l.configuration.length / 2 +
                      l.pv.setback +
                      (l.pv.columns * (l.pv.panelLength + 0.02) - 0.02) / 2,
                    l.configuration.height + 0.115,
                    -l.configuration.width / 2 +
                      l.pv.setback +
                      i * (l.pv.panelWidth + 0.02) +
                      l.pv.panelWidth * f,
                  ]}
                >
                  <boxGeometry
                    args={[
                      l.pv.columns * (l.pv.panelLength + 0.02) - 0.02,
                      0.025,
                      0.04,
                    ]}
                  />
                  <meshStandardMaterial color="#89938d" />
                </mesh>
              )),
            )}
          </group>
        )}
      </group>
      {l.routes
        .filter((r) =>
          r.kind === "cable"
            ? c.connections
            : c.services &&
              (inside || view === "Exploded") &&
              roomVisible(r.floor),
        )
        .map((r) => (
          <group
            key={r.id}
            position={[
              0,
              view === "Exploded" && r.floor >= 0
                ? r.floor * l.storey * 0.22
                : 0,
              0,
            ]}
          >
            {r.points.slice(1).map((b, i) => (
              <Segment
                key={i}
                a={r.points[i]}
                b={b}
                duct={r.kind === "duct"}
                color={
                  r.kind === "cable"
                    ? "#115740"
                    : r.kind === "pipe"
                      ? "#425b58"
                      : "#89938d"
                }
              />
            ))}
          </group>
        ))}
      {c.people &&
        (inside || view === "Exploded") &&
        l.people
          .filter((person) => roomVisible(person.floor))
          .map((person) => (
            <group
              key={person.id}
              position={[
                person.position[0],
                person.position[1] +
                  (view === "Exploded" ? person.floor * l.storey * 0.22 : 0),
                person.position[2],
              ]}
              onClick={(e) => {
                e.stopPropagation();
                p.onPick(
                  "Illustrative 1.7 m figure for scale; workforce is not calculated.",
                );
              }}
            >
              <mesh position={[0, 1.5, 0]}>
                <sphereGeometry args={[0.16, 10, 8]} />
                <meshStandardMaterial color="#89938d" />
              </mesh>
              <mesh position={[0, 1.05, 0]}>
                <boxGeometry args={[0.42, 0.6, 0.24]} />
                <meshStandardMaterial color="#115740" />
              </mesh>
              {[-0.12, 0.12].map((x) => (
                <mesh key={x} position={[x, 0.4, 0]}>
                  <boxGeometry args={[0.15, 0.8, 0.18]} />
                  <meshStandardMaterial color="#132529" />
                </mesh>
              ))}
            </group>
          ))}
      {c.labels &&
        inside &&
        l.rooms
          .filter((room) => room.floor === floor)
          .map((room) => (
            <RoomLabel
              key={room.id}
              position={[room.center[0], room.center[1] + 1.3, room.center[2]]}
              text={room.name}
              width={128}
            />
          ))}
    </group>
  );
}
function CameraRig(p: SolarSceneProps) {
  const onFailure = p.onFailure;
  const { camera, size, invalidate, gl } = useThree(),
    orbit = useRef<ComponentRef<typeof OrbitControls>>(null),
    first = useRef(true);
  useEffect(() => {
    gl.domElement.style.setProperty(
      "touch-action",
      p.interact ? "none" : "pan-y",
    );
  }, [gl, p.interact]);
  useEffect(() => {
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    gl.domElement.addEventListener("webglcontextlost", lost);
    return () => gl.domElement.removeEventListener("webglcontextlost", lost);
  }, [gl, onFailure]);
  useEffect(() => {
    const controls = orbit.current;
    if (!controls) return;
    const c = p.layout.configuration,
      scale = p.layout.scale;
    const center = new THREE.Vector3(0, c.height * scale * 0.5, 0);
    const radius =
      Math.hypot(
        (c.length + 2) * scale,
        c.width * scale,
        c.height * scale * (p.view === "Exploded" ? 1.55 : 1),
      ) / 2;
    const fov = THREE.MathUtils.degToRad(40),
      angle = Math.min(
        fov,
        2 * Math.atan((Math.tan(fov / 2) * size.width) / size.height),
      );
    const direction = new THREE.Vector3(
      ...((p.view === "Blueprint"
        ? [0, 1, 0.001]
        : p.view === "Interior"
          ? [0.7, 1, 1]
          : p.view === "Cutaway"
            ? [1, 0.8, 1]
            : [1, 0.85, 1.1]) as Vec3),
    ).normalize();
    const fit = direction
      .multiplyScalar((radius / Math.sin(angle / 2)) * 1.12)
      .add(center);
    const saved = first.current ? p.cameraState.current : null;
    if (saved) {
      camera.position.set(...saved.position);
      controls.target.set(...saved.target);
      controls.update();
      invalidate();
    } else {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      gsap.to(camera.position, {
        x: fit.x,
        y: fit.y,
        z: fit.z,
        duration: first.current || reduce ? 0 : 0.6,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          controls.update();
          invalidate();
        },
      });
      gsap.to(controls.target, {
        x: center.x,
        y: center.y,
        z: center.z,
        duration: first.current || reduce ? 0 : 0.6,
        overwrite: true,
        onUpdate: () => {
          controls.update();
          invalidate();
        },
      });
    }
    first.current = false;
    return () => {
      gsap.killTweensOf(camera.position);
      gsap.killTweensOf(controls.target);
    };
  }, [
    p.layout,
    p.view,
    p.reset,
    size.width,
    size.height,
    camera,
    invalidate,
    p.cameraState,
  ]);
  const previousZoom = useRef(p.zoom);
  useEffect(() => {
    if (p.zoom === previousZoom.current || !orbit.current) return;
    const delta = p.zoom - previousZoom.current;
    previousZoom.current = p.zoom;
    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(orbit.current.target);
    const target = orbit.current.target;
    const offset = camera.position.clone().sub(target);
    offset.multiplyScalar(delta > 0 ? 0.85 : 1.18);
    offset.clampLength(1, 70);
    camera.position.copy(target).add(offset);
    orbit.current.update();
    invalidate();
  }, [p.zoom, camera, invalidate]);
  useEffect(() => {
    const controls = orbit.current;
    return () => {
      if (controls)
        p.cameraState.current = {
          position: camera.position.toArray() as Vec3,
          target: controls.target.toArray() as Vec3,
        };
    };
  }, [camera, p.cameraState]);
  return (
    <OrbitControls
      ref={orbit}
      makeDefault
      enabled={p.interact}
      enablePan={false}
      enableZoom={p.interact}
      enableRotate={p.interact}
      minDistance={1}
      maxDistance={70}
      onStart={() => {
        gsap.killTweensOf(camera.position);
        if (orbit.current) gsap.killTweensOf(orbit.current.target);
      }}
      onChange={() => invalidate()}
    />
  );
}
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function SolarScene(p: SolarSceneProps) {
  return (
    <SceneBoundary onFailure={p.onFailure}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        shadows
        camera={{ position: [10, 10, 10], fov: 40, near: 0.01, far: 300 }}
        gl={{ antialias: true, powerPreference: "low-power" }}
        aria-label="Solar facility concept model"
        onCreated={({ gl }) =>
          gl.setClearColor(p.view === "Blueprint" ? "#eaf4ec" : "#f2f2f2")
        }
        style={{ touchAction: p.interact ? "none" : "pan-y" }}
      >
        <color attach="background" args={["#f2f2f2"]} />
        <ambientLight intensity={1.5} />
        <directionalLight
          position={[5, 10, 8]}
          intensity={2.3}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <Facility {...p} />
        <CameraRig {...p} />
      </Canvas>
    </SceneBoundary>
  );
}
