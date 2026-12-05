"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

const chapters = [
  {
    id: "challenge",
    label: "Industrial challenge",
    title: (
      <>
        Industrial challenges.
        <br />
        Intelligent solutions.
      </>
    ),
    description:
      "Industrial facilities face demanding cooling needs, rising energy requirements and complex operating conditions.",
  },
  {
    id: "hvac",
    label: "HVAC",
    title: (
      <>
        Intelligent cooling.
        <br />
        Engineered for performance.
      </>
    ),
    description:
      "A coordinated chilled-water system brings chillers, pumps, air handling units and ductwork together.",
  },
  {
    id: "solar",
    label: "Solar EPC",
    title: (
      <>
        Harness the sun.
        <br />
        Power your industry.
      </>
    ),
    description:
      "Rooftop solar and inverter connections add renewable electricity while the facility remains grid-connected.",
  },
  {
    id: "storage",
    label: "Thermal storage",
    title: (
      <>
        Store cooling.
        <br />
        Unlock flexibility.
      </>
    ),
    description:
      "Thermal storage connects to the cooling system to represent charging and discharging stored cooling.",
  },
  {
    id: "integrated",
    label: "Integrated solution",
    title: (
      <>
        Three technologies.
        <br />
        One integrated solution.
      </>
    ),
    description:
      "Intelligent cooling, renewable electricity and thermal energy storage work together in one facility.",
  },
];
const chapterProgress = [0, 0.15, 0.4, 0.65, 0.85];

type SceneParts = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  target: THREE.Vector3;
  building: THREE.Group;
  roof: THREE.Group;
  machines: THREE.Group;
  heat: THREE.Group;
  hvac: THREE.Group;
  solar: THREE.Group;
  storage: THREE.Group;
  flows: THREE.Group;
};

function material(
  color: string,
  roughness = 0.86,
  extra: THREE.MeshStandardMaterialParameters = {},
) {
  return new THREE.MeshStandardMaterial({ color, roughness, ...extra });
}

function box(
  parent: THREE.Object3D,
  size: [number, number, number],
  position: [number, number, number],
  color: string,
  mat?: THREE.Material,
) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(...size),
    mat ?? material(color),
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cylinder(
  parent: THREE.Object3D,
  radius: number,
  height: number,
  position: [number, number, number],
  color: string,
  segments = 24,
) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height, segments),
    material(color),
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function pipe(
  parent: THREE.Object3D,
  points: [number, number, number][],
  color: string,
  radius = 0.045,
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  );
  const mesh = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 32, radius, 8, false),
    material(color, 0.5, { metalness: 0.12 }),
  );
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function createFacility(
  canvas: HTMLCanvasElement,
  onFailure: () => void,
): SceneParts {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      onFailure();
    },
    { once: true },
  );
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = null;
  const camera = new THREE.PerspectiveCamera(
    32,
    canvas.clientWidth / Math.max(1, canvas.clientHeight),
    0.1,
    100,
  );
  camera.position.set(18, 13, 21);
  const target = new THREE.Vector3(0, 2, 0);
  camera.lookAt(target);

  scene.add(new THREE.HemisphereLight("#ffffff", "#89938d", 2.1));
  const key = new THREE.DirectionalLight("#ffffff", 2.7);
  key.position.set(-8, 16, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  const fill = new THREE.DirectionalLight("#eaf4ec", 0.8);
  fill.position.set(10, 8, -12);
  scene.add(fill);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    material("#f2f2f2"),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.04;
  ground.receiveShadow = true;
  scene.add(ground);

  const foundation = new THREE.Group();
  scene.add(foundation);
  box(foundation, [12, 0.6, 8], [0, 0.1, 0], "#d8e6db");
  box(foundation, [11.4, 0.14, 7.4], [0, 0.47, 0], "#fdfdfd");
  box(foundation, [3.6, 0.08, 1.2], [0, 0.58, 4.1], "#89938d");

  const building = new THREE.Group();
  scene.add(building);
  // Insulated shell, framed openings, office glazing and loading bays.
  box(building, [10.4, 4.5, 0.25], [0, 2.85, -3.55], "#eaf4ec");
  box(building, [0.25, 4.5, 7.1], [-5.1, 2.85, 0], "#d8e6db");
  box(building, [0.25, 4.5, 7.1], [5.1, 2.85, 0], "#eaf4ec");
  const steel = material("#89938d", 0.55, { metalness: 0.25 });
  for (const x of [-4.8, -2.4, 0, 2.4, 4.8]) {
    box(building, [0.12, 4.5, 0.12], [x, 2.85, 3.5], "#89938d", steel);
    box(building, [0.12, 0.12, 7], [x, 5.1, 0], "#89938d", steel);
  }
  box(building, [3, 2.2, 0.12], [-3.5, 1.65, 3.55], "#072e29");
  box(
    building,
    [2.7, 2.1, 0.08],
    [-3.5, 1.65, 3.64],
    "#caede1",
    material("#caede1", 0.25, {
      metalness: 0.1,
      transparent: true,
      opacity: 0.75,
    }),
  );
  for (const x of [-1.1, 1.2, 3.3]) {
    box(building, [1.35, 2.4, 0.12], [x, 1.6, 3.55], "#89938d");
    box(building, [1.15, 1.75, 0.08], [x, 1.6, 3.64], "#132529");
    for (let y = 0.85; y < 2.45; y += 0.32)
      box(building, [1.14, 0.035, 0.04], [x, y, 3.7], "#89938d", steel);
  }
  // Interior production equipment and a visible factory floor.
  box(building, [9.8, 0.08, 6.5], [0, 0.62, 0], "#fdfdfd");
  const machines = new THREE.Group();
  building.add(machines);
  for (const [x, z] of [
    [-3, -1],
    [-0.2, -1],
    [2.6, -1],
    [-2, 1.6],
    [1, 1.6],
  ] as [number, number][]) {
    box(machines, [1.3, 1.35, 1], [x, 1.35, z], "#d8e6db");
    box(machines, [0.9, 0.16, 0.75], [x, 2.1, z], "#115740");
    box(machines, [0.45, 0.46, 0.06], [x + 0.2, 1.35, z + 0.54], "#132529");
  }
  const heat = new THREE.Group();
  building.add(heat);
  for (const [x, z] of [
    [-3, -1],
    [-0.2, -1],
    [2.6, -1],
  ] as [number, number][]) {
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 16, 12),
      new THREE.MeshBasicMaterial({
        color: "#e9a36e",
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
    );
    glow.position.set(x, 2.5, z);
    heat.add(glow);
  }

  const roof = new THREE.Group();
  scene.add(roof);
  box(roof, [11.1, 0.3, 7.8], [0, 5.25, 0], "#fdfdfd");
  for (let x = -4.7; x <= 4.7; x += 2.35)
    box(roof, [0.08, 0.5, 7.1], [x, 4.98, 0], "#89938d", steel);

  const hvac = new THREE.Group();
  scene.add(hvac);
  // Outdoor chiller, paired fans, chilled-water headers, pumps, AHU, ducts and diffusers.
  box(hvac, [2.2, 1.5, 1.55], [7.2, 1.35, -1.7], "#eaf4ec");
  for (const x of [6.55, 7.85]) {
    cylinder(hvac, 0.43, 0.08, [x, 2.15, -1.7], "#132529", 32);
    cylinder(hvac, 0.3, 0.1, [x, 2.21, -1.7], "#115740", 32);
  }
  box(hvac, [1.9, 1.2, 1.5], [2.8, 1.25, -1.4], "#caede1");
  for (const x of [1.9, 2.5, 3.1])
    cylinder(hvac, 0.2, 0.42, [x, 0.9, -0.5], "#89938d");
  pipe(
    hvac,
    [
      [3.8, 1.55, -1.7],
      [4.6, 1.55, -1.7],
      [4.6, 2.9, -1.7],
      [0, 2.9, -1.7],
      [0, 2.9, 1.4],
    ],
    "#115740",
    0.07,
  );
  pipe(
    hvac,
    [
      [3.8, 1.2, -1.35],
      [4.3, 1.2, -1.35],
      [4.3, 2.65, -1.35],
      [-0.5, 2.65, -1.35],
      [-0.5, 2.65, 1.4],
    ],
    "#89938d",
    0.06,
  );
  box(hvac, [2.4, 0.75, 1.1], [0.5, 2.1, 1.6], "#d8e6db");
  box(hvac, [6.2, 0.22, 0.28], [0, 3.25, 0.5], "#f2f2f2");
  for (const x of [-2, 0, 2]) {
    box(hvac, [1.05, 0.3, 0.28], [x, 3.05, 0.5], "#89938d");
    box(hvac, [0.68, 0.07, 0.68], [x, 2.84, 0.5], "#caede1");
  }
  const flows = new THREE.Group();
  scene.add(flows);
  pipe(
    flows,
    [
      [3.8, 1.55, -1.7],
      [4.6, 1.55, -1.7],
      [4.6, 2.9, -1.7],
      [0, 2.9, -1.7],
    ],
    "#7dbcd2",
    0.025,
  );

  const solar = new THREE.Group();
  scene.add(solar);
  for (const x of [-3.9, -1.3, 1.3, 3.9])
    for (const z of [-2.2, 0, 2.2]) {
      const panel = box(solar, [2.25, 0.07, 1.8], [x, 5.64, z], "#072e29");
      panel.rotation.x = -0.12;
      for (const dx of [-0.55, 0, 0.55])
        box(solar, [0.025, 0.035, 1.7], [x + dx, 5.685, z], "#89938d", steel);
    }
  box(solar, [0.72, 1.1, 0.42], [5.5, 1.15, 1.1], "#115740");
  pipe(
    solar,
    [
      [5.5, 1.7, 1.1],
      [5.5, 2.8, 1.1],
      [4.6, 3.2, 1.1],
      [4.6, 4.8, 1.1],
    ],
    "#d3fc9c",
    0.035,
  );

  const storage = new THREE.Group();
  scene.add(storage);
  const tank = cylinder(storage, 0.95, 2.8, [7.5, 1.85, 2.5], "#caede1", 48);
  tank.material = material("#caede1", 0.72);
  cylinder(storage, 0.95, 0.16, [7.5, 3.27, 2.5], "#d8e6db", 48);
  cylinder(storage, 0.95, 0.16, [7.5, 0.43, 2.5], "#d8e6db", 48);
  cylinder(storage, 0.22, 0.7, [6.1, 0.85, 2.2], "#89938d");
  cylinder(storage, 0.22, 0.7, [6.1, 0.85, 2.9], "#89938d");
  pipe(
    storage,
    [
      [6.1, 1.2, 2.2],
      [6.1, 1.4, 2.2],
      [6.6, 1.4, 2.2],
    ],
    "#7dbcd2",
    0.06,
  );
  pipe(
    storage,
    [
      [6.1, 1.2, 2.9],
      [6.1, 2.2, 2.9],
      [6.6, 2.2, 2.9],
    ],
    "#115740",
    0.06,
  );

  for (const group of [hvac, solar, storage, flows])
    group.scale.setScalar(0.001);
  hvac.visible = solar.visible = storage.visible = flows.visible = false;
  roof.position.set(0, 0, 0);

  return {
    renderer,
    scene,
    camera,
    target,
    building,
    roof,
    machines,
    heat,
    hvac,
    solar,
    storage,
    flows,
  };
}

export function ScrollFacilityHero({
  targetRef,
}: {
  targetRef: RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneHostRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  const chapterSelectionTweenRef = useRef<ReturnType<typeof gsap.to> | null>(
    null,
  );
  const [activeChapter, setActiveChapter] = useState(0);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = sceneHostRef.current;
    const section = targetRef.current;
    if (!canvas || !host || !section || sceneFailed) return;
    gsap.registerPlugin(ScrollTrigger);

    let parts: SceneParts;
    try {
      parts = createFacility(canvas, () => setSceneFailed(true));
    } catch {
      const frame = requestAnimationFrame(() => setSceneFailed(true));
      return () => cancelAnimationFrame(frame);
    }

    const {
      renderer,
      scene,
      camera,
      target,
      roof,
      heat,
      hvac,
      solar,
      storage,
      flows,
    } = parts;
    const readyFrame = requestAnimationFrame(() => setSceneReady(true));
    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, width < 600 ? 1.15 : 1.5),
      );
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      ScrollTrigger.refresh();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const render = () => renderer.render(scene, camera);
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting ? render : null);
      },
      { rootMargin: "120px" },
    );
    visibilityObserver.observe(host);

    const query = gsap.matchMedia();
    query.add(
      {
        desktop:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        compact:
          "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        mobile:
          "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const conditions = context.conditions as {
          desktop: boolean;
          compact: boolean;
          mobile: boolean;
          reduce: boolean;
        };
        const sequence = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: conditions.mobile || conditions.reduce
            ? undefined
            : {
                trigger: section,
                start: "top top+=72",
                end: () =>
                  conditions.desktop
                    ? `+=${window.innerHeight * 2.8}`
                    : "bottom bottom",
                pin: conditions.desktop,
                scrub: 0.8,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const next = chapterProgress.reduce(
                    (active, point, index) =>
                      self.progress >= point ? index : active,
                    0,
                  );
                  setActiveChapter((current) =>
                    current === next ? current : next,
                  );
                },
              },
          onUpdate: () => {
            camera.lookAt(target);
            render();
          },
        });
        timelineRef.current = sequence;

        {
          sequence
            .set(roof.position, { y: 0 })
            .set(heat, { visible: true })
            .to(parts.building.rotation, { y: -0.09, duration: 0.5 }, 0)
            .to(parts.building.rotation, { y: 0, duration: 0.5 }, 0.5)
            .to(
              heat.children.map((item) => (item as THREE.Mesh).material),
              { opacity: 0.36, duration: 0.15 },
              0.08,
            )
            .to(roof.position, { y: 3.2, duration: 0.5 }, 0.15)
            .to(camera.position, { x: 15, y: 10, z: 17, duration: 0.7 }, 0.15)
            .to(target, { x: 0, y: 1.6, z: 0, duration: 0.7 }, 0.15)
            .to(
              heat.children.map((item) => (item as THREE.Mesh).material),
              { opacity: 0.08, duration: 0.3 },
              0.62,
            )
            .set(hvac, { visible: true }, 0.15)
            .fromTo(
              hvac.scale,
              { x: 0.001, y: 0.001, z: 0.001 },
              { x: 1, y: 1, z: 1, duration: 0.9 },
              0.15,
            )
            .to(camera.position, { x: 14, y: 11, z: 16, duration: 0.6 }, 0.42)
            .set(solar, { visible: true }, 0.4)
            .fromTo(
              solar.scale,
              { x: 0.001, y: 0.001, z: 0.001 },
              { x: 1, y: 1, z: 1, duration: 0.8 },
              0.4,
            )
            .to(roof.position, { y: 0, duration: 0.25 }, 0.4)
            .set(flows, { visible: true }, 0.55)
            .fromTo(
              flows.scale,
              { x: 0.001, y: 0.001, z: 0.001 },
              { x: 1, y: 1, z: 1, duration: 0.4 },
              0.55,
            )
            .to(camera.position, { x: 20, y: 9, z: 15, duration: 0.65 }, 0.65)
            .set(storage, { visible: true }, 0.65)
            .fromTo(
              storage.scale,
              { x: 0.001, y: 0.001, z: 0.001 },
              { x: 1, y: 1, z: 1, duration: 0.7 },
              0.65,
            )
            .to(camera.position, { x: 18, y: 13, z: 21, duration: 0.45 }, 0.85)
            .to(target, { x: 0, y: 2, z: 0, duration: 0.45 }, 0.85);
          const masterDuration = sequence.duration();
          sequence.to(
            progressRef.current,
            {
              scaleX: 1,
              transformOrigin: "left center",
              duration: masterDuration,
            },
            0,
          );
          chapterRefs.current.forEach((element, index) => {
            if (!element || index === 0) return;
            const position = masterDuration * chapterProgress[index];
            sequence.fromTo(
              element,
              { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0, duration: 0.12 },
              position,
            );
            sequence.to(
              chapterRefs.current[index - 1],
              { autoAlpha: 0, y: -8, duration: 0.12 },
              position,
            );
          });
        }
        if (conditions.mobile) sequence.pause(0);
        if (conditions.reduce) {
          sequence.progress(1);
          setActiveChapter(4);
        }
        return () => {
          chapterSelectionTweenRef.current?.kill();
          chapterSelectionTweenRef.current = null;
          sequence.scrollTrigger?.kill();
          if (timelineRef.current === sequence) timelineRef.current = null;
        };
      },
      host,
    );

    return () => {
      observer.disconnect();
      visibilityObserver.disconnect();
      cancelAnimationFrame(readyFrame);
      query.revert();
      chapterSelectionTweenRef.current?.kill();
      chapterSelectionTweenRef.current = null;
      renderer.setAnimationLoop(null);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach((item) => item.dispose());
      });
      renderer.dispose();
    };
  }, [targetRef, sceneFailed]);

  function goToChapter(index: number) {
    chapterSelectionTweenRef.current?.kill();
    chapterSelectionTweenRef.current = null;
    const trigger = ScrollTrigger.getAll().find(
      (item) => item.trigger === targetRef.current,
    );
    if (!trigger) {
      const timeline = timelineRef.current;
      if (timeline) {
        if (reducedMotion) {
          timeline.progress(chapterProgress[index]);
        } else {
          chapterSelectionTweenRef.current = gsap.to(timeline, {
            progress: chapterProgress[index],
            duration: 0.7,
            ease: "power2.out",
            overwrite: true,
          });
        }
      }
      setActiveChapter(index);
      return;
    }
    const progress = chapterProgress[index];
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="hero-experience-grid">
      <div className="hero-story-copy" aria-live="polite">
        <span className="hero-story-eyebrow">
          Industrial engineering &amp; advanced technology
        </span>
        {chapters.map((chapter, index) => (
          <div
            key={chapter.id}
            ref={(element) => {
              chapterRefs.current[index] = element;
            }}
            className={`hero-chapter-copy${index === 0 ? " is-active" : ""}`}
            aria-hidden={activeChapter !== index}
            inert={activeChapter !== index}
          >
            <span className="hero-chapter-kicker">
              0{index + 1} / 05 · {chapter.label}
            </span>
            {index === 0 ? <h1>{chapter.title}</h1> : <h2>{chapter.title}</h2>}
            <p>{chapter.description}</p>
            {index === 0 && (
              <div className="hero-final-actions">
                <a className="hero-primary-action" href="#solutions">
                  Explore Our Solutions
                </a>
                <a className="hero-secondary-action" href="#contact">
                  Talk to an Engineer
                </a>
              </div>
            )}
            {index === 4 && (
              <div className="hero-final-actions">
                <a className="hero-primary-action" href="#contact">
                  Request a Consultation
                </a>
                <a className="hero-secondary-action" href="#solutions">
                  Explore Engineering Solutions
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="hero-mobile-intro">
        <h1>Industrial challenges. Intelligent solutions.</h1>
        <p className="hero-mobile-stage" aria-live="polite">
          0{activeChapter + 1} / 05 · {chapters[activeChapter].label}
        </p>
        <p className="sr-only" aria-live="polite">
          {chapters[activeChapter].description}
        </p>
        <a className="hero-primary-action" href="#contact">
          Talk to an Engineer
        </a>
      </div>
      <div
        ref={sceneHostRef}
        className={`hero-scene-frame${sceneFailed ? " is-fallback" : sceneReady ? " is-ready" : " is-loading"}`}
      >
        <Image
          src="/images/4.png"
          alt="Conceptual integrated industrial facility with rooftop solar and energy systems"
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="hero-scene-fallback-image object-contain"
        />
        {!sceneFailed && (
          <canvas
            ref={canvasRef}
            aria-label="Interactive conceptual industrial facility showing HVAC, solar and thermal storage systems"
          />
        )}
        <div className="hero-scene-caption">
          Conceptual engineering visualization
        </div>
      </div>
      <div className="hero-story-progress">
        <div className="hero-story-progress-track">
          <span ref={progressRef} />
        </div>
        <nav aria-label="Engineering transformation stages">
          {chapters.map((chapter, index) => (
            <button
              key={chapter.id}
              type="button"
              aria-label={`Show ${chapter.label} stage`}
              aria-current={activeChapter === index ? "step" : undefined}
              onClick={() => goToChapter(index)}
            >
              <span>0{index + 1}</span>
              <span className="hero-step-label">{chapter.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <p className="hero-scroll-prompt">
        Scroll or select a stage to explore the transformation
      </p>
    </div>
  );
}
