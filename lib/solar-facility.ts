import { solarLayout, panelPositions } from "./engineering.ts";

export type SolarLabConfiguration = {
  length: number;
  width: number;
  height: number;
  floors: number;
  setback: number;
  watts: number;
};
export const solarDefaults: SolarLabConfiguration = {
  length: 40,
  width: 25,
  height: 8,
  floors: 1,
  setback: 0.5,
  watts: 550,
};
export type Vec3 = [number, number, number];
export type FacilityBox = {
  id: string;
  position: Vec3;
  size: Vec3;
  kind:
    | "slab"
    | "wall"
    | "partition"
    | "column"
    | "glass"
    | "door"
    | "desk"
    | "inverter";
  floor: number;
};
export type FacilityRoute = {
  id: string;
  points: Vec3[];
  kind: "duct" | "pipe" | "cable";
  floor: number;
};
export function calculateSolar(c: SolarLabConfiguration) {
  const errors: string[] = [];
  const bounds: [keyof SolarLabConfiguration, number, number][] = [
    ["length", 10, 200],
    ["width", 10, 150],
    ["height", 3, 30],
    ["floors", 1, 10],
    ["setback", 0, 20],
  ];
  for (const [key, min, max] of bounds)
    if (
      !Number.isFinite(c[key]) ||
      c[key] < min ||
      c[key] > max ||
      (key === "floors" && !Number.isInteger(c[key]))
    )
      errors.push(
        `Enter ${key} ${key === "floors" ? "as a whole number " : ""}from ${min} to ${max}.`,
      );
  if (![550, 400].includes(c.watts))
    errors.push("Choose a supported module specification.");
  if (c.length <= 2 * c.setback || c.width <= 2 * c.setback)
    errors.push("Roof clearance leaves no usable roof area.");
  if (errors.length) return { valid: false as const, errors };
  const pv = solarLayout(c.length, c.width, c.setback, c.watts);
  const warnings = [
    "Flat, unobstructed roof; uniform module orientation and 20 mm module gaps. Tilt, shade, roof access/fire clearances and structural capacity require site review.",
    "Rooms, people, construction details and service routes are illustrative. Inverter selection, electrical strings, cable sizing and HVAC design are pending.",
  ];
  if (c.height / c.floors < 2.4)
    warnings.push(
      "Less than 2.4 m per floor before services: sample rooms, people and services are omitted. Verify floor heights.",
    );
  if (pv.count === 0)
    warnings.push("No complete modules fit inside the entered roof clearance.");
  return {
    valid: true as const,
    errors,
    configuration: { ...c },
    pv,
    footprint: c.length * c.width,
    area: c.length * c.width * c.floors,
    volume: c.length * c.width * c.height,
    usableArea: (c.length - 2 * c.setback) * (c.width - 2 * c.setback),
    warnings,
  };
}
export type SolarLayoutResult = ReturnType<typeof calculateSolar>;
export type ValidSolarResult = Extract<SolarLayoutResult, { valid: true }>;
export function generateSolarFacilityLayout(r: ValidSolarResult) {
  const c = r.configuration,
    storey = c.height / c.floors,
    boxes: FacilityBox[] = [],
    routes: FacilityRoute[] = [],
    rooms: {
      id: string;
      name: string;
      floor: number;
      center: Vec3;
      size: Vec3;
    }[] = [],
    people: { id: string; position: Vec3; floor: number }[] = [];
  const add = (
    id: string,
    position: Vec3,
    size: Vec3,
    kind: FacilityBox["kind"],
    floor = -1,
  ) => boxes.push({ id, position, size, kind, floor });
  const t = 0.16,
    clearL = c.length - 2 * t,
    roomWidth = clearL / 3,
    roomDepth = Math.min(c.width * 0.35, 8),
    front = -c.width / 2 + t + roomDepth;
  add(
    "foundation",
    [0, -0.14, 0],
    [c.length + 0.6, 0.28, c.width + 0.6],
    "slab",
  );
  for (let f = 0; f < c.floors; f++) {
    const base = f * storey;
    add(`floor-${f}`, [0, base + 0.05, 0], [c.length, 0.1, c.width], "slab", f);
    add(
      `back-${f}`,
      [0, base + storey / 2, -c.width / 2 + t / 2],
      [c.length, storey, t],
      "wall",
      f,
    );
    if (f === 0) {
      const doorWidth = 2.4,
        doorHeight = Math.min(2.4, storey - 0.2),
        side = (c.width - doorWidth) / 2;
      for (const dir of [-1, 1])
        add(
          `left-pier-${dir}`,
          [-c.length / 2 + t / 2, storey / 2, dir * (doorWidth / 2 + side / 2)],
          [t, storey, side],
          "wall",
          f,
        );
      add(
        "left-door-head",
        [-c.length / 2 + t / 2, doorHeight + (storey - doorHeight) / 2, 0],
        [t, storey - doorHeight, doorWidth],
        "wall",
        f,
      );
      add(
        "loading-door",
        [-c.length / 2 - 0.01, doorHeight / 2, 0],
        [0.04, doorHeight, doorWidth],
        "door",
        f,
      );
    } else
      add(
        `left-${f}`,
        [-c.length / 2 + t / 2, base + storey / 2, 0],
        [t, storey, c.width],
        "wall",
        f,
      );
    add(
      `right-${f}`,
      [c.length / 2 - t / 2, base + storey / 2, 0],
      [t, storey, c.width],
      "wall",
      f,
    );
    // Front facade: actual glazed openings framed by solid upper/lower bands and piers.
    const sill = Math.min(0.7, storey * 0.2),
      opening = Math.min(2.1, storey * 0.6),
      head = storey - sill - opening;
    add(
      `front-sill-${f}`,
      [0, base + sill / 2, c.width / 2 - t / 2],
      [c.length, sill, t],
      "wall",
      f,
    );
    add(
      `front-head-${f}`,
      [0, base + sill + opening + head / 2, c.width / 2 - t / 2],
      [c.length, head, t],
      "wall",
      f,
    );
    for (let j = 0; j < 3; j++) {
      const x = -clearL / 2 + roomWidth * (j + 0.5);
      add(
        `window-${f}-${j}`,
        [x, base + sill + opening / 2, c.width / 2 - t / 2],
        [roomWidth - 0.22, opening, 0.035],
        "glass",
        f,
      );
      add(
        `pier-${f}-${j}`,
        [-clearL / 2 + roomWidth * j, base + storey / 2, c.width / 2 - t / 2],
        [0.18, storey, t],
        "wall",
        f,
      );
    }
    if (storey < 2.4) continue;
    const wallH = Math.min(storey - 0.5, 2.8),
      doorW = 1,
      doorH = Math.min(2.1, wallH - 0.2);
    for (let j = 0; j < 3; j++) {
      const x = -clearL / 2 + roomWidth * (j + 0.5),
        z = -c.width / 2 + t + roomDepth / 2;
      rooms.push({
        id: `room-${f}-${j}`,
        name: ["Sample office", "Sample service room", "Sample work area"][j],
        floor: f,
        center: [x, base + 0.12, z],
        size: [roomWidth, wallH, roomDepth],
      });
      const side = (roomWidth - doorW) / 2;
      for (const dir of [-1, 1])
        add(
          `room-front-${f}-${j}-${dir}`,
          [x + dir * (doorW / 2 + side / 2), base + 0.1 + wallH / 2, front],
          [side, wallH, 0.12],
          "partition",
          f,
        );
      add(
        `door-head-${f}-${j}`,
        [x, base + 0.1 + doorH + (wallH - doorH) / 2, front],
        [doorW, wallH - doorH, 0.12],
        "partition",
        f,
      );
      if (j > 0)
        add(
          `partition-${f}-${j}`,
          [-clearL / 2 + roomWidth * j, base + 0.1 + wallH / 2, z],
          [0.12, wallH, roomDepth],
          "partition",
          f,
        );
      if (j !== 1)
        add(
          `desk-${f}-${j}`,
          [x, base + 0.5, z - 0.65],
          [Math.min(1.6, roomWidth * 0.5), 0.8, 0.7],
          "desk",
          f,
        );
      if (f < 2)
        people.push({
          id: `person-${f}-${j}`,
          position: [x, base + 0.1, front - 1.1],
          floor: f,
        });
      routes.push({
        id: `duct-branch-${f}-${j}`,
        points: [
          [x, base + storey - 0.2, 1],
          [x, base + storey - 0.2, z],
        ],
        kind: "duct",
        floor: f,
      });
    }
    routes.push({
      id: `duct-${f}`,
      points: [
        [-clearL / 2 + 0.4, base + storey - 0.2, 1],
        [clearL / 2 - 0.4, base + storey - 0.2, 1],
      ],
      kind: "duct",
      floor: f,
    });
    for (const offset of [0, 0.18])
      routes.push({
        id: `pipe-${f}-${offset}`,
        points: [
          [-clearL / 2 + 0.4, base + storey - 0.2, 1.6 + offset],
          [clearL / 2 - 0.4, base + storey - 0.2, 1.6 + offset],
        ],
        kind: "pipe",
        floor: f,
      });
  }
  // Low-detail structural context is separate from dimensioned PV geometry.
  const bays = Math.ceil(c.length / 6);
  for (let i = 0; i <= bays; i++)
    for (const side of [-1, 1])
      add(
        `column-${i}-${side}`,
        [
          -c.length / 2 + 0.25 + ((c.length - 0.5) * i) / bays,
          c.height / 2,
          side * (c.width / 2 - 0.25),
        ],
        [0.18, c.height, 0.18],
        "column",
      );
  add(
    "inverter",
    [c.length / 2 + 0.65, 0.9, -c.width * 0.3],
    [0.5, 1.5, 0.4],
    "inverter",
  );
  routes.push({
    id: "solar-cable",
    kind: "cable",
    floor: -1,
    points: [
      [c.length / 2 - 0.3, c.height + 0.2, -c.width * 0.3],
      [c.length / 2 + 0.7, c.height + 0.2, -c.width * 0.3],
      [c.length / 2 + 0.7, 1.5, -c.width * 0.3],
    ],
  });
  return {
    configuration: c,
    pv: r.pv,
    panels: panelPositions(r.pv),
    boxes,
    routes,
    rooms,
    people,
    scale: 6 / Math.max(c.length + 2, c.width + 1, c.height * 1.35),
    storey,
  };
}
export type SolarFacilityLayout = ReturnType<
  typeof generateSolarFacilityLayout
>;
export type SolarView =
  "Exterior" | "Interior" | "Cutaway" | "Exploded" | "Blueprint" | "Isometric";
export const solarViews: SolarView[] = [
  "Exterior",
  "Interior",
  "Cutaway",
  "Exploded",
  "Blueprint",
  "Isometric",
];
export type SolarSceneControlState = {
  walls: boolean;
  roof: boolean;
  labels: boolean;
  pv: boolean;
  people: boolean;
  services: boolean;
  connections: boolean;
};
export const solarControlDefaults: SolarSceneControlState = {
  walls: true,
  roof: true,
  labels: true,
  pv: true,
  people: true,
  services: true,
  connections: false,
};
export type CameraSnapshot = { position: Vec3; target: Vec3 };
