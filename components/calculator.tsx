"use client";
import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import type { Kind } from "@/lib/catalogue";
import { defaults, fields, size, estimateText } from "@/lib/sizing";
import { whatsapp } from "@/lib/contact";
import { SizingPreview } from "./sizing-preview";

export function Calculator({ kind, name }: { kind: Kind; name: string }) {
  const [values, setValues] = useState(() => defaults(kind));
  const [contact, setContact] = useState("");
  const [copy, setCopy] = useState("");
  const result = size(kind, values);
  const message =
    "model" in result ? estimateText(name, kind, values, result, contact) : "";

  return (
    <section id="calculator" className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <h2>{name} calculator</h2>
            <p>
              Enter your site conditions in metric units for a preliminary
              engineering estimate.
            </p>
          </div>
        </div>

        <div className="calc">
          <div className="fields">
            {fields[kind].map((f) => (
              <label key={f.key}>
                <span>
                  {f.label}
                  {f.unit ? " (" + f.unit + ")" : ""}
                </span>
                {f.choices ? (
                  <select
                    value={values[f.key]}
                    onChange={(e) => {
                      setValues({ ...values, [f.key]: e.target.value });
                      setCopy("");
                    }}
                  >
                    {f.choices.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    inputMode={f.whole ? "numeric" : "decimal"}
                    step={f.whole ? 1 : "any"}
                    min={f.min}
                    max={f.max}
                    value={values[f.key]}
                    onChange={(e) => {
                      setValues({ ...values, [f.key]: e.target.value.slice(0, 16) });
                      setCopy("");
                    }}
                  />
                )}
              </label>
            ))}
            <label className="full">
              Contact or project details (optional)
              <textarea
                value={contact}
                maxLength={600}
                placeholder="Commodity details, site location or operating notes..."
                onChange={(e) => {
                  setContact(e.target.value);
                  setCopy("");
                }}
              />
            </label>
          </div>

          <div>
            {"error" in result ? (
              <p
                role="status"
                className="rounded-md border border-destructive/40 bg-secondary p-4 font-medium text-destructive"
              >
                {result.error}
              </p>
            ) : (
              <>
                <SizingPreview model={result.model} />
                <output aria-live="polite">{result.outputs.join(" | ")}</output>
                <p className="fine">{result.assumptions}</p>
                <ul className="fine list-disc pl-5">
                  {result.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <div className="actions">
                  <a
                    className="cta whitespace-nowrap"
                    href={whatsapp(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Send estimate via WhatsApp{" "}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:border-[var(--border-strong)]"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(message);
                        setCopy("Copied estimate.");
                      } catch {
                        setCopy("Select and copy the estimate below.");
                      }
                    }}
                  >
                    {copy === "Copied estimate." ? (
                      <Check size={15} aria-hidden="true" />
                    ) : (
                      <Copy size={15} aria-hidden="true" />
                    )}
                    Copy estimate
                  </button>
                </div>
                <small className="mt-3 block">
                  Press Send in WhatsApp to share this estimate with our
                  engineers.
                </small>
                {copy && (
                  <p role="status" className="mt-2 text-sm font-semibold">
                    {copy}
                  </p>
                )}
                {copy.startsWith("Select") && (
                  <textarea
                    readOnly
                    aria-label="Estimate to copy"
                    className="mt-2"
                    value={message}
                    onFocus={(e) => e.target.select()}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
