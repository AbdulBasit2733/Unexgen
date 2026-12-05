import { solarLayout, KW_PER_TR } from "./engineering.ts";
import { sanitizePlainText } from "./form-security.ts";
import type { Kind } from "./catalogue";

type Field = {
  key: string;
  label: string;
  unit?: string;
  initial: string;
  min?: number;
  max?: number;
  whole?: boolean;
  choices?: string[];
};
const dimension = (key: string, initial: string): Field => ({
  key,
  label: key[0].toUpperCase() + key.slice(1),
  unit: "m",
  initial,
  min: 0.1,
  max: 200,
});
const length = dimension("length", "12"),
  width = dimension("width", "8"),
  height = dimension("height", "3");
const ambient: Field = {
  key: "ambient",
  label: "Outdoor design temperature",
  unit: "°C",
  initial: "35",
  min: 1,
  max: 55,
};
export const fields: Record<Kind, Field[]> = {
  solar: [
    length,
    width,
    {
      key: "setback",
      label: "Clearance on each edge",
      unit: "m",
      initial: "0.5",
      min: 0,
      max: 20,
    },
    {
      key: "panel",
      label: "Module specification",
      initial: "550 W · 2.28 × 1.13 m",
      choices: ["550 W · 2.28 × 1.13 m", "400 W · 1.72 × 1.13 m"],
    },
  ],
  hvac: [
    length,
    width,
    height,
    ambient,
    {
      key: "target",
      label: "Indoor design temperature",
      unit: "°C",
      initial: "24",
      min: 10,
      max: 32,
    },
    {
      key: "use",
      label: "Room use",
      initial: "Office",
      choices: ["Office", "Workshop"],
    },
    {
      key: "people",
      label: "Occupants",
      initial: "8",
      min: 0,
      max: 500,
      whole: true,
    },
  ],
  cold: [
    length,
    width,
    height,
    ambient,
    {
      key: "commodity",
      label: "Commodity",
      initial: "Fresh fruit",
      choices: ["Fresh fruit", "Fresh vegetables"],
    },
    {
      key: "mass",
      label: "Incoming product mass",
      unit: "kg",
      initial: "2000",
      min: 1,
      max: 100000,
    },
    {
      key: "incoming",
      label: "Incoming product temperature",
      unit: "°C",
      initial: "25",
      min: 1,
      max: 45,
    },
    {
      key: "target",
      label: "Storage temperature",
      unit: "°C",
      initial: "4",
      min: 0,
      max: 15,
    },
    {
      key: "hours",
      label: "Pull-down time",
      unit: "h",
      initial: "12",
      min: 1,
      max: 168,
    },
  ],
};
export type Values = Record<string, string>;
export function defaults(kind: Kind): Values {
  return Object.fromEntries(fields[kind].map((f) => [f.key, f.initial]));
}
export type Model = {
  length: number;
  width: number;
  height: number;
  rows?: number;
  columns?: number;
  panelLength?: number;
  panelWidth?: number;
  setback?: number;
};
type Result =
  | {
      model: Model;
      outputs: string[];
      assumptions: string;
      metrics: Record<string, number>;
      warnings: string[];
    }
  | { error: string };
const format = (n: number) =>
  n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
export function size(kind: Kind, v: Values): Result {
  for (const f of fields[kind]) {
    const raw = v[f.key],
      value = Number(raw);
    if (
      f.choices
        ? !f.choices.includes(raw)
        : !raw?.trim() ||
          !Number.isFinite(value) ||
          value < f.min! ||
          value > f.max! ||
          (f.whole && !Number.isInteger(value))
    )
      return {
        error:
          "Check " +
          f.label.toLowerCase() +
          (f.choices
            ? "."
            : " (" + f.min + "–" + f.max + " " + (f.unit || "") + ")."),
      };
  }
  const l = Number(v.length),
    w = Number(v.width),
    h = Number(v.height);
  if (kind === "solar") {
    const setback = Number(v.setback),
      a = l - 2 * setback,
      b = w - 2 * setback;
    if (Math.min(a, b) <= 0)
      return { error: "Edge clearance leaves no usable roof area." };
    const watts = parseInt(v.panel);
    const layout = solarLayout(l, w, setback, watts);
    const { panelLength, panelWidth, columns, rows, count } = layout;
    return {
      model: {
        length: l,
        width: w,
        height: 0.2,
        columns,
        rows,
        setback,
        panelLength,
        panelWidth,
      },
      metrics: { panelCount: count, dcKwp: layout.kwp },
      warnings: [
        "Geometric fit only: roof obstacles, shading, tilt, fire/access clearances and structure are unverified.",
      ],
      outputs: [count + " panels", format((count * watts) / 1000) + " kWp DC"],
      assumptions:
        "Flat rectangular roof, uniform orientation, 20 mm module gaps and entered edge clearance. Shading, tilt, obstacles and structural capacity require site review.",
    };
  }
  const delta = Number(v.ambient) - Number(v.target);
  if (delta <= 0)
    return {
      error: "Outdoor temperature must exceed the design target for cooling.",
    };
  const volume = l * w * h,
    envelope = 2 * (l * w + l * h + w * h),
    model = { length: l, width: w, height: h };
  if (kind === "hvac") {
    const gains = v.use === "Office" ? 15 : 35;
    const kw =
      (1.5 * envelope * delta +
        0.33 * volume * delta +
        120 * Number(v.people) +
        gains * l * w) /
      1000;
    return {
      model,
      metrics: { coolingKw: kw, coolingTr: kw / KW_PER_TR, volumeM3: volume },
      warnings: [
        "Sensible heat-gain estimate only. Solar, glazing, humidity, ventilation design, thermal storage and schedules are missing. Zones, airflow and equipment quantities are not sized.",
      ],
      outputs: [format(kw) + " kW cooling", format(kw / KW_PER_TR) + " TR"],
      assumptions:
        "Preliminary sensible load. Envelope U = 1.5 W/m²K, one air change/hour, 120 W/person and " +
        gains +
        " W/m² internal gains. Solar and latent loads require detailed design.",
    };
  }
  const pullDown = Number(v.incoming) - Number(v.target);
  if (pullDown < 0)
    return {
      error:
        "Incoming product temperature must be at least the storage temperature.",
    };
  const cp = v.commodity === "Fresh fruit" ? 3.7 : 3.9;
  const kw =
    1.15 *
    ((0.25 * envelope * delta + 0.33 * 0.5 * volume * delta) / 1000 +
      (Number(v.mass) * cp * pullDown) / (Number(v.hours) * 3600));
  return {
    model,
    metrics: {
      refrigerationKw: kw,
      volumeM3: volume,
      incomingMassKg: Number(v.mass),
    },
    warnings: [
      "Incoming mass is a batch load, not verified storage capacity. Respiration, doors, moisture, packaging, fans, defrost and operating hours need detailed design.",
    ],
    outputs: [
      format(volume) + " m³ internal volume",
      format(kw) + " kW refrigeration",
    ],
    assumptions:
      "Chilled produce only. U = 0.25 W/m²K, 0.5 air changes/hour, product heat capacity " +
      cp +
      " kJ/kgK, 15% allowance. Door traffic, humidity and respiration require engineering review.",
  };
}
export function estimateText(
  service: string,
  kind: Kind,
  values: Values,
  result: Extract<Result, { model: Model }>,
  contact: string,
) {
  const safeContact = sanitizePlainText(contact, 600, true);
  return [
    "Unexgen | Preliminary sizing enquiry",
    service,
    ...fields[kind].map(
      (f) => f.label + ": " + values[f.key] + (f.unit ? " " + f.unit : ""),
    ),
    ...result.outputs,
    result.assumptions,
    ...result.warnings,
    safeContact,
  ]
    .filter(Boolean)
    .join("\n");
}
