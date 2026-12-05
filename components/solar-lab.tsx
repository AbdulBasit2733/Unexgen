"use client";
import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Maximize2, Minus, Plus, RotateCcw, X, Move3d } from "lucide-react";
import {
  calculateSolar,
  generateSolarFacilityLayout,
  solarControlDefaults,
  solarDefaults,
  solarViews,
  type CameraSnapshot,
  type SolarLabConfiguration,
  type SolarSceneControlState,
  type SolarView,
  type ValidSolarResult,
} from "@/lib/solar-facility";
const Scene = dynamic(() => import("./solar-scene").then((m) => m.SolarScene), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full items-center justify-center bg-neutral-card text-primary"
      role="status"
    >
      Preparing solar model…
    </div>
  ),
});
const fmt = (n: number) =>
  n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
function RoofPlan({ result }: { result: ValidSolarResult }) {
  const id = useId().replace(/:/g, ""),
    p = result.pv,
    c = result.configuration;
  return (
    <figure className="flex h-full flex-col items-center justify-center gap-3 p-6 text-dark-slate">
      <svg
        viewBox={`-1 -1 ${c.length + 2} ${c.width + 2}`}
        className="min-h-0 w-full flex-1"
        role="img"
        aria-label={`Roof plan ${c.length} by ${c.width} metres, ${p.count} modules`}
      >
        <defs>
          <pattern
            id={id}
            width={p.panelLength + 0.02}
            height={p.panelWidth + 0.02}
            patternUnits="userSpaceOnUse"
            x={p.setback}
            y={p.setback}
          >
            <rect
              width={p.panelLength}
              height={p.panelWidth}
              fill="var(--primary)"
              stroke="var(--mint-surface)"
              strokeWidth=".025"
            />
          </pattern>
        </defs>
        <rect
          width={c.length}
          height={c.width}
          fill="var(--surface-variant)"
          stroke="var(--outline)"
          strokeWidth=".06"
        />
        <rect
          x={p.setback}
          y={p.setback}
          width={Math.max(0, c.length - 2 * p.setback)}
          height={Math.max(0, c.width - 2 * p.setback)}
          fill="none"
          stroke="var(--primary)"
          strokeWidth=".05"
          strokeDasharray=".2 .15"
        />
        {p.count > 0 && (
          <rect
            x={p.setback}
            y={p.setback}
            width={p.columns * (p.panelLength + 0.02) - 0.02}
            height={p.rows * (p.panelWidth + 0.02) - 0.02}
            fill={`url(#${id})`}
          />
        )}
      </svg>
      <figcaption className="text-center text-sm tabular-nums">
        Calculated roof plan: {p.count} modules ({fmt(p.kwp)} kWp DC)
      </figcaption>
    </figure>
  );
}
export function SolarLab() {
  const [configuration, setConfiguration] =
      useState<SolarLabConfiguration>(solarDefaults),
    [controls, setControls] =
      useState<SolarSceneControlState>(solarControlDefaults),
    [view, setView] = useState<SolarView>("Exterior"),
    [floor, setFloor] = useState(0),
    [row, setRow] = useState<number | null>(null),
    [inspection, setInspection] = useState(
      "Select a physical PV row or a model element to inspect it.",
    ),
    [zoom, setZoom] = useState(0),
    [reset, setReset] = useState(0),
    [expanded, setExpanded] = useState(false),
    [failed, setFailed] = useState(false),
    [retry, setRetry] = useState(0),
    [near, setNear] = useState(false),
    [interact, setInteract] = useState(false);
  const cameraState = useRef<CameraSnapshot | null>(null),
    dialog = useRef<HTMLDialogElement>(null),
    host = useRef<HTMLDivElement>(null),
    expandButton = useRef<HTMLButtonElement>(null);
  const result = useMemo(() => calculateSolar(configuration), [configuration]);
  const layout = useMemo(
    () => (result.valid ? generateSolarFacilityLayout(result) : null),
    [result],
  );
  const fail = useCallback(() => setFailed(true), []);
  useEffect(() => {
    if (!host.current) return;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const modal = dialog.current;
    if (!modal) return;
    const previous = document.body.style.overflow;
    const trigger = expandButton.current;
    document.body.style.overflow = "hidden";
    modal.showModal();
    return () => {
      modal.close();
      document.body.style.overflow = previous;
      requestAnimationFrame(() => trigger?.focus());
    };
  }, [expanded]);
  const update = (key: keyof SolarLabConfiguration, value: number) => {
    cameraState.current = null;
    setConfiguration((c) => ({ ...c, [key]: value }));
    setRow(null);
    setInspection(
      "Configuration updated. Select a row to inspect its modules.",
    );
    if (key === "floors") setFloor(0);
  };
  const resetViewer = () => {
    cameraState.current = null;
    setControls({ ...solarControlDefaults });
    setView("Exterior");
    setFloor(0);
    setRow(null);
    setInspection("Viewer restored to exterior view.");
    setReset((n) => n + 1);
  };
  const chooseRow = (value: number | null) => {
    setRow(value);
    if (result.valid && value !== null)
      setInspection(
        `Physical row ${value + 1}: ${result.pv.columns} modules × ${configuration.watts} W = ${fmt((result.pv.columns * configuration.watts) / 1000)} kWp DC. Physical rows are not electrical strings.`,
      );
  };
  const button =
    "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-outline-variant px-3 py-2 text-sm transition-colors hover:bg-mint-surface hover:text-dark-slate";
  const moduleSelect = (onDark = false) => (
    <label
      className={`flex flex-wrap items-center gap-2 text-sm ${onDark ? "text-on-deep-pine" : "text-primary"}`}
    >
      Module
      <select
        aria-label="Module specification"
        value={configuration.watts}
        onChange={(e) => update("watts", Number(e.target.value))}
        className="rounded-lg bg-surface px-2 py-2 text-dark-slate"
      >
        <option value={550}>550 W (2.28 × 1.13 m)</option>
        <option value={400}>400 W (1.72 × 1.13 m)</option>
      </select>
    </label>
  );
  function viewer(full = false) {
    return (
      <div
        className={`flex min-h-0 flex-col rounded-lg bg-deep-pine text-on-deep-pine ${full ? "min-h-full" : "overflow-hidden"}`}
      >
        <header
          className={`flex flex-wrap items-center justify-between gap-3 border-b border-on-deep-pine/15 bg-deep-pine p-4 ${full ? "sticky top-0 z-20" : ""}`}
        >
          <div>
            <p className="font-medium">3D solar facility preview</p>
            <p className="mt-1 text-sm text-mint-surface">
              {result.valid
                ? `${configuration.length} × ${configuration.width} × ${configuration.height} m · ${configuration.floors} floor${configuration.floors === 1 ? "" : "s"}`
                : "Check configuration inputs"}
            </p>
          </div>
          <p className="text-sm tabular-nums">
            {result.valid
              ? `${result.pv.count} modules · ${fmt(result.pv.kwp)} kWp DC`
              : "Unavailable"}
          </p>
          {full && (
            <button
              type="button"
              className={button}
              onClick={() => setExpanded(false)}
              aria-label="Close expanded solar preview"
            >
              <X size={18} />
              Close
            </button>
          )}
        </header>
        <div
          className="flex flex-wrap gap-2 bg-surface p-3 text-primary"
          role="group"
          aria-label="Solar viewer layers and camera controls"
        >
          {(
            Object.entries({
              walls: "Walls",
              roof: "Roof assembly",
              labels: "Room labels",
              pv: "PV modules",
              people: "People",
              services: "Building services",
              connections: "Schematic connections",
            }) as [keyof SolarSceneControlState, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={controls[key]}
              className={`${button} ${controls[key] ? "bg-mint-surface" : "bg-surface"}`}
              onClick={() => setControls((c) => ({ ...c, [key]: !c[key] }))}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className={button}
            aria-label="Zoom in"
            onClick={() => setZoom((n) => n + 1)}
          >
            <Plus size={18} />
          </button>
          <button
            type="button"
            className={button}
            aria-label="Zoom out"
            onClick={() => setZoom((n) => n - 1)}
          >
            <Minus size={18} />
          </button>
          <button
            type="button"
            className={button}
            onClick={() => {
              cameraState.current = null;
              setReset((n) => n + 1);
            }}
          >
            <RotateCcw size={16} />
            Reset camera
          </button>
          <button type="button" className={button} onClick={resetViewer}>
            Reset viewer
          </button>
          {!full && (
            <button
              ref={expandButton}
              type="button"
              className={button}
              onClick={() => setExpanded(true)}
            >
              <Maximize2 size={16} />
              Expand preview
            </button>
          )}
        </div>
        <div
          className="flex flex-wrap items-center gap-2 p-3"
          role="group"
          aria-label="Facility views"
        >
          {solarViews.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              className={`${button} ${view === v ? "bg-lime-accent text-dark-slate" : ""}`}
              onClick={() => setView(v)}
            >
              {v}
            </button>
          ))}
          {configuration.floors > 1 &&
            Number.isInteger(configuration.floors) &&
            configuration.floors <= 10 && (
              <label className="text-sm text-on-deep-pine">
                Inspect floor{" "}
                <select
                  value={floor}
                  onChange={(e) => setFloor(Number(e.target.value))}
                  className="rounded-lg bg-surface p-2 text-dark-slate"
                >
                  {Array.from({ length: configuration.floors }, (_, f) => (
                    <option key={f} value={f}>
                      Floor {f + 1}
                    </option>
                  ))}
                </select>
              </label>
            )}
          {full && moduleSelect(true)}
        </div>
        <div
          className={`relative bg-neutral-card ${full ? "h-[55dvh] min-h-[280px]" : "h-[360px] sm:h-[480px] xl:h-[560px]"}`}
        >
          {expanded && !full ? (
            <div className="flex h-full items-center justify-center p-6 text-dark-slate">
              Preview is open in the expanded viewer.
            </div>
          ) : !result.valid ? (
            <div className="p-6 text-dark-slate" role="status">
              Correct the configuration inputs to view the facility.
            </div>
          ) : failed ? (
            <>
              <RoofPlan result={result} />
              <button
                type="button"
                onClick={() => {
                  setFailed(false);
                  setRetry((n) => n + 1);
                }}
                className="absolute right-3 top-3 rounded-full bg-primary px-4 py-2 text-sm text-on-primary"
              >
                Retry 3D
              </button>
            </>
          ) : layout && (near || full) ? (
            <Scene
              key={retry}
              layout={layout}
              view={view}
              controls={controls}
              floor={floor}
              row={row}
              zoom={zoom}
              reset={reset}
              interact={interact || full}
              cameraState={cameraState}
              onPick={setInspection}
              onFailure={fail}
            />
          ) : (
            <RoofPlan result={result} />
          )}
          {result.valid && !failed && (
            <button
              type="button"
              aria-pressed={interact || full}
              className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-deep-pine px-3 py-2 text-sm text-on-deep-pine"
              onClick={() => setInteract((n) => !n)}
            >
              <Move3d size={16} />
              {full
                ? "Drag to orbit · scroll to zoom"
                : interact
                  ? "Stop interaction to scroll page"
                  : "Enable 3D interaction"}
            </button>
          )}
        </div>
        <div className="space-y-3 p-4">
          <p className="text-sm text-mint-surface" role="status">
            {failed
              ? "3D unavailable. The calculated roof plan remains available."
              : !near && !full
                ? "Calculated roof plan · 3D loads near the viewport."
                : "Room layouts, people, ducts and pipes are illustrative context. Interior and cutaway views reveal these layers."}
          </p>
          {result.valid && (
            <>
              <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
                {[
                  ["Modules", result.pv.count],
                  ["DC nameplate", `${fmt(result.pv.kwp)} kWp`],
                  [
                    "Physical layout",
                    `${result.pv.rows} × ${result.pv.columns}`,
                  ],
                  ["Usable roof", `${fmt(result.usableArea)} m²`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-primary p-3">
                    <p className="text-xs text-mint-surface">{label}</p>
                    <p className="mt-1 font-medium tabular-nums">{value}</p>
                  </div>
                ))}
              </div>
              <div>
                <label className="flex flex-wrap items-center gap-2 text-sm text-on-deep-pine">
                  Inspect physical PV row
                  <select
                    value={row ?? "all"}
                    onChange={(e) =>
                      chooseRow(
                        e.target.value === "all"
                          ? null
                          : Number(e.target.value),
                      )
                    }
                    className="rounded-lg bg-surface p-2 text-dark-slate"
                  >
                    <option value="all">All rows</option>
                    {Array.from({ length: result.pv.rows }, (_, i) => (
                      <option key={i} value={i}>
                        Row {i + 1}: {result.pv.columns} modules (
                        {fmt((result.pv.columns * configuration.watts) / 1000)}{" "}
                        kWp)
                      </option>
                    ))}
                  </select>
                </label>
                <p className="mt-2 text-xs text-mint-surface">
                  Physical rows describe geometry; electrical string design is
                  pending.
                </p>
              </div>
            </>
          )}
          <p className="rounded-lg bg-primary p-3 text-sm" aria-live="polite">
            {inspection}
          </p>
        </div>
      </div>
    );
  }
  return (
    <section
      id="engineering-lab"
      data-scroll-state="interactive-engineering-calculator"
      className="bg-sage-surface py-16 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 md:px-8">
        <div className="max-w-prose">
          <h2 className="font-display text-display-md-mobile text-primary lg:text-display-md">
            Configure your 3D solar facility.
          </h2>
          <p className="mt-4 text-lg text-on-surface">
            Size a rooftop array and explore the building around it. Switch
            views to see the floors, sample rooms and illustrative building
            services.
          </p>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <details open className="rounded-lg bg-surface p-5 lg:col-span-3">
            <summary className="cursor-pointer font-medium text-primary">
              Facility configuration
            </summary>
            <div className="mt-4 space-y-4">
              {(
                [
                  ["length", "Building length (m)", 10, 200],
                  ["width", "Building width (m)", 10, 150],
                  ["height", "Total exterior height (m)", 3, 30],
                  ["floors", "Number of floors", 1, 10],
                  ["setback", "Clearance on each edge (m)", 0, 20],
                ] as const
              ).map(([key, label, min, max]) => (
                <label
                  key={key}
                  className="flex flex-col gap-1 text-sm text-dark-slate"
                >
                  {label}
                  <input
                    id={`solar-${key}`}
                    type="number"
                    inputMode={key === "floors" ? "numeric" : "decimal"}
                    aria-invalid={!result.valid}
                    value={
                      Number.isNaN(configuration[key]) ? "" : configuration[key]
                    }
                    min={min}
                    max={max}
                    step={key === "floors" ? 1 : "any"}
                    onChange={(e) => update(key, e.target.valueAsNumber)}
                    className="min-h-11 rounded-lg border border-outline-variant bg-surface px-3 py-2"
                  />
                </label>
              ))}
              {moduleSelect()}
              <button
                type="button"
                className={`${button} w-full text-primary`}
                onClick={() => {
                  cameraState.current = null;
                  setConfiguration({ ...solarDefaults });
                  setRow(null);
                  setFloor(0);
                  setReset((n) => n + 1);
                }}
              >
                Reset inputs
              </button>
              <p className="text-xs text-on-surface-variant">
                Height covers the entire building. Floor count affects floor
                area and sample slabs.
              </p>
            </div>
          </details>
          <div ref={host} className="min-w-0 lg:col-span-6">
            {viewer()}
          </div>
          <aside className="space-y-4 rounded-lg bg-surface p-5 lg:col-span-3">
            <h3 className="font-medium text-primary">
              Preliminary solar layout
            </h3>
            {result.valid ? (
              <>
                <dl className="space-y-3">
                  {[
                    ["Footprint", `${fmt(result.footprint)} m²`],
                    ["Total floor area", `${fmt(result.area)} m²`],
                    ["Building volume", `${fmt(result.volume)} m³`],
                    [
                      "Roof after edge clearance",
                      `${fmt(result.usableArea)} m²`,
                    ],
                    ["PV modules", result.pv.count],
                    ["DC nameplate", `${fmt(result.pv.kwp)} kWp`],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg bg-neutral-card p-3">
                      <dt className="text-sm text-on-surface-variant">
                        {label}
                      </dt>
                      <dd className="mt-1 font-medium tabular-nums text-primary">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <details>
                  <summary className="cursor-pointer text-sm font-medium text-primary">
                    Assumptions and warnings
                  </summary>
                  <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-on-surface-variant">
                    {result.warnings.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </details>
              </>
            ) : (
              <ul role="status" className="space-y-2 text-sm text-destructive">
                {result.errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}
            <a
              href="#contact"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-4 py-3 text-center text-sm font-medium text-on-primary"
            >
              Request a solar layout review
            </a>
          </aside>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="solar-dialog-title"
        onCancel={() => setExpanded(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setExpanded(false);
          }
        }}
        onClose={() => {
          if (!dialog.current?.open) setExpanded(false);
        }}
        className="m-auto h-[92dvh] max-h-[92dvh] w-[96vw] max-w-[1440px] overflow-auto rounded-lg bg-deep-pine p-3 text-on-deep-pine backdrop:bg-dark-slate/70 sm:p-5"
      >
        <h2 id="solar-dialog-title" className="mb-3 text-lg font-medium">
          Expanded solar facility preview
        </h2>
        {expanded && viewer(true)}
      </dialog>
    </section>
  );
}
