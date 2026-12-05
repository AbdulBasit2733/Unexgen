"use client";
import { useId, useState } from "react";
import type { Model } from "@/lib/sizing";

// Orthographic projection of metric geometry keeps the diagram usable without WebGL.
export function SizingPreview({ model: m }: { model: Model }) {
  const [angle, setAngle] = useState(35);
  const id = useId().replace(/:/g, "");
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
  const grid =
    m.panelLength && m.panelWidth && m.rows && m.columns
      ? {
          x: m.setback!,
          y: m.setback!,
          l: m.columns * (m.panelLength + 0.02) - 0.02,
          w: m.rows * (m.panelWidth + 0.02) - 0.02,
        }
      : null;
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
        {grid && (
          <g stroke="var(--background)" strokeWidth=".55">
            <defs>
              <clipPath id={id}>
                <polygon points={top} />
              </clipPath>
            </defs>
            <g clipPath={"url(#" + id + ")"}>
              <polygon
                fill="var(--brand)"
                points={[
                  project(grid.x, grid.y, z),
                  project(grid.x + grid.l, grid.y, z),
                  project(grid.x + grid.l, grid.y + grid.w, z),
                  project(grid.x, grid.y + grid.w, z),
                ].join(" ")}
              />
              {Array.from({ length: m.columns! - 1 }, (_, i) => {
                const x = grid.x + (i + 1) * (m.panelLength! + 0.02);
                return (
                  <polyline
                    key={i}
                    points={[
                      project(x, grid.y, z),
                      project(x, grid.y + grid.w, z),
                    ].join(" ")}
                  />
                );
              })}
              {Array.from({ length: m.rows! - 1 }, (_, i) => {
                const y = grid.y + (i + 1) * (m.panelWidth! + 0.02);
                return (
                  <polyline
                    key={i}
                    points={[
                      project(grid.x, y, z),
                      project(grid.x + grid.l, y, z),
                    ].join(" ")}
                  />
                );
              })}
            </g>
          </g>
        )}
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
