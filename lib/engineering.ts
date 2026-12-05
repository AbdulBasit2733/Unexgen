// Metric calculation and geometry data. Assumptions are documented in docs/engineering-sizing-audit.md.
export const KW_PER_TR = 3.517;
export const MODULE_GAP = 0.02;
export function solarLayout(
  length: number,
  width: number,
  setback = 0.5,
  watts = 550,
) {
  const a = length - 2 * setback,
    b = width - 2 * setback;
  const long = watts === 550 ? 2.28 : 1.72,
    short = 1.13;
  const fit = (span: number, panel: number) =>
    Math.max(0, Math.floor((span + MODULE_GAP + 1e-10) / (panel + MODULE_GAP)));
  const rotated = fit(a, short) * fit(b, long) > fit(a, long) * fit(b, short);
  const panelLength = rotated ? short : long,
    panelWidth = rotated ? long : short;
  const columns = fit(a, panelLength),
    rows = fit(b, panelWidth);
  return {
    length,
    width,
    setback,
    panelLength,
    panelWidth,
    columns,
    rows,
    count: columns * rows,
    kwp: (columns * rows * watts) / 1000,
  };
}
export function panelPositions(m: ReturnType<typeof solarLayout>) {
  return Array.from({ length: m.count }, (_, i) => ({
    x:
      -m.length / 2 +
      m.setback +
      m.panelLength / 2 +
      (i % m.columns) * (m.panelLength + MODULE_GAP),
    z:
      -m.width / 2 +
      m.setback +
      m.panelWidth / 2 +
      Math.floor(i / m.columns) * (m.panelWidth + MODULE_GAP),
    length: m.panelLength,
    width: m.panelWidth,
  }));
}
export type LabConfiguration = {
  length: number;
  width: number;
  height: number;
  floors: number;
  occupancy: number;
  equipment: number;
  storage: number;
  hvac: string;
  solar: boolean;
  tes: boolean;
  tankDiameter?: number;
  tankHeight?: number;
  tankDelta?: number;
};
export const initialLab: LabConfiguration = {
  length: 40,
  width: 25,
  height: 8,
  floors: 1,
  occupancy: 45,
  equipment: 6,
  storage: 20,
  hvac: "Chilled Water + AHU",
  solar: true,
  tes: true,
};
export const industryFactors: Record<string, number> = {
  "Industrial Manufacturing": 0.045,
  "Cold Storage": 0.075,
  "Food Processing": 0.06,
  "Pharmaceutical Clean Room": 0.08,
  "Warehouse & Logistics": 0.032,
  "Commercial Office": 0.04,
  Healthcare: 0.065,
  "Industrial Solar Plant": 0.025,
};
export function thermalStorage(
  diameter: number,
  height: number,
  delta: number,
) {
  const volumeM3 = ((Math.PI * diameter ** 2) / 4) * height;
  return {
    diameter,
    height,
    delta,
    volumeM3,
    energyKwh: (1000 * volumeM3 * 4.186 * delta) / 3600,
  };
}
export function calculateLab(
  c: LabConfiguration,
  industry = "Industrial Manufacturing",
) {
  const errors: string[] = [];
  const limits: [keyof LabConfiguration, number, number, boolean][] = [
    ["length", 10, 200, false],
    ["width", 10, 150, false],
    ["height", 3, 30, false],
    ["floors", 1, 10, true],
    ["occupancy", 1, 1000, true],
    ["equipment", 1, 100, true],
    ["storage", 0, 5000, false],
  ];
  for (const [key, min, max, whole] of limits) {
    const n = c[key];
    if (
      typeof n !== "number" ||
      !Number.isFinite(n) ||
      n < min ||
      n > max ||
      (whole && !Number.isInteger(n))
    )
      errors.push(
        `Check ${key}: enter ${whole ? "a whole number" : "a number"} from ${min} to ${max}.`,
      );
  }
  if (!(industry in industryFactors))
    errors.push("Select a supported industry.");
  if (
    ![
      "Chilled Water + AHU",
      "VRF Commissioning",
      "Industrial Refrigeration",
    ].includes(c.hvac)
  )
    errors.push("Select a supported HVAC system.");
  if (typeof c.solar !== "boolean" || typeof c.tes !== "boolean")
    errors.push("Select solar and TES integration options.");
  if (errors.length) return { valid: false as const, errors };
  const areaM2 = c.length * c.width * c.floors,
    volumeM3 = c.length * c.width * c.height;
  // Legacy empirical equation retained as TR, including its unverified occupant/equipment allowances.
  const coolingTr = Math.round(
    areaM2 * industryFactors[industry] + c.occupancy * 0.12 + c.equipment * 1.5,
  );
  const warnings = [
    "Cooling is an unverified empirical benchmark: area × industry factor + 0.12 TR/person + 1.5 TR/process equipment item. It is not an equipment selection.",
    "400 CFM/TR is a comfort-cooling benchmark only. Supply temperature, humidity, ventilation and zone loads are required to calculate airflow.",
    "Cooling zones, indoor/outdoor unit quantities and nominal capacities are not sized. Room loads and manufacturer selections are required; process equipment count is user entered.",
    "Cold-room mass is a requested metric-tonne capacity, not verified storage space or refrigeration capacity. Commodity, stacking density, temperatures, door traffic and pull-down time are required.",
  ];
  if (c.height / c.floors < 2.4)
    warnings.push(
      "Entered floors leave less than 2.4 m per floor before slabs/services; verify the building layout.",
    );
  if (
    c.hvac === "Industrial Refrigeration" ||
    industry === "Cold Storage" ||
    industry === "Pharmaceutical Clean Room" ||
    industry === "Healthcare"
  )
    warnings.push(
      "This industry/system needs specialist temperature, humidity, ventilation and process-load design. The area benchmark and comfort airflow cannot establish suitability.",
    );
  if (c.solar)
    warnings.push(
      "PV fit assumes a flat unobstructed roof, 550 W modules (2.28 × 1.13 m), 0.5 m edge clearance and 20 mm gaps; structural, shading, access and fire clearance reviews are pending.",
    );
  let tank: ReturnType<typeof thermalStorage> | null = null;
  if (c.tes) {
    if (
      [c.tankDiameter, c.tankHeight, c.tankDelta].some(
        (n) => n === undefined || !Number.isFinite(n) || n <= 0,
      ) ||
      c.tankDiameter! > 20 ||
      c.tankHeight! > 30 ||
      c.tankDelta! > 30
    )
      warnings.push(
        "TES unavailable: enter internal diameter (0–20 m), internal height (0–30 m) and usable water ΔT (0–30 K), all above zero.",
      );
    else {
      tank = thermalStorage(c.tankDiameter!, c.tankHeight!, c.tankDelta!);
      warnings.push(
        "TES assumes water at 1000 kg/m³ and 4.186 kJ/kg·K with fully usable volume. Losses, stratification, operating temperatures and charge/discharge power are unverified.",
      );
    }
    if (c.hvac !== "Chilled Water + AHU")
      warnings.push(
        "Water TES integration with the selected system requires a separately engineered heat exchanger/hydraulic design; no connection is implied.",
      );
  }
  return {
    valid: true as const,
    errors,
    configuration: c,
    areaM2,
    volumeM3,
    coolingTr,
    coolingKw: coolingTr * KW_PER_TR,
    airflowCfm: coolingTr * 400,
    solar: c.solar ? solarLayout(c.length, c.width) : null,
    tank,
    warnings,
  };
}
export type LabResult = ReturnType<typeof calculateLab>;
export function labGeometry(result: Extract<LabResult, { valid: true }>) {
  const c = result.configuration;
  // All dimensions remain metres; one group scale fits the complete bounds to the camera.
  const tank = result.tank
    ? { ...result.tank, x: c.length / 2 + result.tank.diameter / 2 + 1, z: 0 }
    : null;
  const extent = Math.max(
    c.length + (tank ? tank.diameter + 2 : 0),
    c.width,
    c.height,
    tank?.height ?? 0,
  );
  return {
    length: c.length,
    width: c.width,
    height: c.height,
    floors: c.floors,
    scale: 6 / extent,
    panels: result.solar ? panelPositions(result.solar) : [],
    tank,
  };
}
