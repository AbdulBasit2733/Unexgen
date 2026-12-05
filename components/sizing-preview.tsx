"use client";
import { useState } from "react";
import { panelPositions } from "@/lib/engineering";
import type { Model } from "@/lib/sizing";

// Orthographic projection of metric geometry keeps the diagram usable without WebGL.
export function SizingPreview({ model: m }: { model: Model }) {
  const [angle, setAngle] = useState(35);
  const a = (angle * Math.PI) / 180,
    scale = 200 / Math.max(Math.hypot(m.length, m.width), m.height);
  const project = (x: number, y: number, z: number) => {
    x -= m.length / 2;
    y -= m.width / 2;
    return [
      160 + (x * Math.cos(a) - y * Math.sin(a)) * scale,
      130 +
        ((x * Math.sin(a) + y * Math.cos(a)) * 0.42 -
          (z - m.height / 2) * 0.82) *
          scale,
    ].join(",");
  };
  const z = m.height,
    l = m.length,
    w = m.width;
  const face = (x: number, y: number, dx: number, dy: number) =>
    [
      project(x, y, 0),
      project(x + dx, y + dy, 0),
      project(x + dx, y + dy, z),
      project(x, y, z),
    ].join(" ");
  const top = [
    project(0, 0, z),
    project(l, 0, z),
    project(l, w, z),
    project(0, w, z),
  ].join(" ");
  const panels =
    m.panelLength && m.panelWidth && m.rows && m.columns
      ? panelPositions({
          ...m,
          setback: m.setback ?? 0,
          panelLength: m.panelLength,
          panelWidth: m.panelWidth,
          rows: m.rows,
          columns: m.columns,
          count: m.rows * m.columns,
          kwp: 0,
        })
      : [];
  return (
    <figure className="preview">
      <svg
        viewBox="0 0 320 260"
        role="img"
        aria-label={"Dimensioned model, " + l + " by " + w + " metres"}
      >
        <polygon
          points={face(Math.sin(a) >= 0 ? l : 0, 0, 0, w)}
          fill="var(--brand)"
          stroke="var(--background)"
        />
        <polygon
          points={face(0, Math.cos(a) >= 0 ? w : 0, l, 0)}
          fill="var(--muted-foreground)"
          stroke="var(--background)"
        />
        <polygon points={top} fill="var(--accent)" stroke="var(--brand)" />
        <g stroke="var(--background)" strokeWidth=".2">
          {panels.map((p, i) => {
            const x = p.x + l / 2 - p.length / 2,
              y = p.z + w / 2 - p.width / 2;
            return (
              <polygon
                key={i}
                fill="var(--brand)"
                points={[
                  project(x, y, z),
                  project(x + p.length, y, z),
                  project(x + p.length, y + p.width, z),
                  project(x, y + p.width, z),
                ].join(" ")}
              />
            );
          })}
        </g>
      </svg>
      <figcaption>
        {l} m × {w} m{m.columns === undefined ? " × " + z + " m" : ""}
      </figcaption>
      <label>
        Rotate model{" "}
        <input
          type="range"
          min="0"
          max="360"
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
        />
      </label>
    </figure>
  );
}
