"use client";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  LoaderCircle,
} from "lucide-react";
import { serviceNames } from "@/lib/services";
import {
  solarSolutions as solutions,
  estimate,
  assumptions,
} from "@/lib/solar";
import { enquiry, fieldLimits, type Enquiry } from "@/lib/enquiry";
import { whatsapp, trackGaEvent } from "@/lib/contact";
export type Draft = Partial<Enquiry>;
const options = solutions.map((s) => <option key={s.type}>{s.type}</option>);
const fields = {
  name: "Full name",
  phone: "Phone",
  email: "Email (optional)",
  city: "City",
  property: "Solution",
  bill: "Monthly bill (optional)",
  message: "Message",
};
const hints = {
  name: "Your full name",
  phone: "10 digit mobile number",
  email: "you@example.com",
  city: "Your city",
  bill: "₹  Enter amount",
};
const autocomplete = {
  name: "name",
  phone: "tel",
  email: "email",
  city: "address-level2",
  bill: "off",
};
export function Quote({ property }: { property?: Enquiry["property"] }) {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver: zodResolver(enquiry),
    mode: "onTouched",
    defaultValues: { website: "", property },
  });
  const [status, set] = useState<
    "idle" | "success" | "limited" | "failed" | "invalid"
  >("idle");
  useEffect(() => {
    function fill(event: Event) {
      const draft = (event as CustomEvent<Draft>).detail;
      for (const [key, value] of Object.entries(draft))
        setValue(key as keyof Enquiry, value, { shouldValidate: true });
      set("idle");
      document
        .getElementById("quote-title")
        ?.scrollIntoView({ block: "start" });
      document.getElementById("name")?.focus({ preventScroll: true });
    }
    window.addEventListener("quote", fill);
    return () => window.removeEventListener("quote", fill);
  }, [setValue]);
  async function send(data: Enquiry) {
    set("idle");
    try {
      const r = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (r.status === 429) return set("limited");
      if (r.status === 400) {
        const { errors: issues } = await r.json();
        let focus = true;
        for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
          if (typeof issues?.[key] !== "string") continue;
          setError(
            key,
            { type: "server", message: issues[key] },
            { shouldFocus: focus },
          );
          focus = false;
        }
        return set("invalid");
      }
      if (!r.ok || !(await r.json()).ok) throw Error();
      reset();
      set("success");
      trackGaEvent("generate_lead");
    } catch {
      set("failed");
    }
  }
  return (
    <form
      className="quote-form"
      onSubmit={handleSubmit(send)}
      noValidate
      onChange={() => set("idle")}
      aria-busy={isSubmitting}
      aria-labelledby="quote-title"
    >
      <h3 id="quote-title" className="wide">
        Request a quote<em>.</em>
      </h3>
      <input type="hidden" {...register("website")} />
      {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => {
        const props = {
          ...register(k),
          id: k,
          required: k !== "email" && k !== "bill",
          "aria-invalid": !!errors[k],
          "aria-describedby": errors[k] ? k + "Error" : undefined,
        };
        return (
          <label key={k} className={k === "message" ? "wide" : ""}>
            <span className="field-name">{fields[k]}</span>
            {k === "property" ? (
              <span className="select-field">
                <select {...props}>
                  <option value="">Choose a solution</option>
                  <optgroup label="Rooftop solar">
                    {solutions.map((s) => (
                      <option key={s.type} value={s.type}>
                        {s.type} solar
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Sustainability">
                    {serviceNames.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown aria-hidden="true" />
              </span>
            ) : k === "message" ? (
              <textarea
                rows={4}
                maxLength={fieldLimits.message}
                placeholder="Tell us about your project and any questions."
                {...props}
              />
            ) : (
              <input
                type={k === "phone" ? "tel" : k === "email" ? "email" : "text"}
                inputMode={k === "bill" ? "decimal" : undefined}
                maxLength={fieldLimits[k]}
                placeholder={hints[k]}
                autoComplete={autocomplete[k]}
                {...props}
              />
            )}
            {errors[k] && (
              <span className="error" role="alert" id={k + "Error"}>
                <CircleAlert aria-hidden="true" size={15} />
                {errors[k]?.message}
              </span>
            )}
          </label>
        );
      })}
      <small className="wide">
        We’ll use these details to respond to your request.{" "}
        <a href="/privacy-policy">Privacy policy</a>
      </small>
      <button
        className="pill wide"
        disabled={isSubmitting || status === "success"}
      >
        {isSubmitting ? (
          <>
            Sending… <LoaderCircle className="sending" />
          </>
        ) : status === "success" ? (
          <>
            Request sent <CheckCircle2 />
          </>
        ) : (
          <>
            Request a quote <ArrowUpRight />
          </>
        )}
      </button>
      <div className="wide feedback" role="status">
        {status === "invalid" && "Please check your details and try again."}
        {status === "success" &&
          "Thank you. Our team has received your request."}
        {status === "limited" &&
          "Too many requests. Please try again in ten minutes."}
        {status === "failed" && (
          <>
            We couldn’t send your request. Please try again or{" "}
            <a href={whatsapp("I would like to discuss a project.")}>
              contact us on WhatsApp ↗
            </a>
          </>
        )}
      </div>
    </form>
  );
}
const fmt = (n: number) =>
  n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
export function Calculator({
  index,
  quote,
}: {
  index: number;
  quote: (draft: Draft) => void;
}) {
  const [result, set] = useState<{
    draft: Draft;
    rows: string[];
    bill: number;
    savings: number;
  } | null>(null);
  const summary = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (result) summary.current?.focus();
  }, [result]);
  return (
    <>
      <form
        onChange={() => set(null)}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget),
            bill = Number(f.get("bill")),
            tariff = Number(f.get("tariff")),
            offset = Number(f.get("offset")),
            area = Number(f.get("area"));
          const { consumption, capacity, generation, savings, required } =
            estimate(bill, tariff, area, offset);
          const rows = [
            "Monthly consumption: " + fmt(consumption) + " kWh",
            "Solar capacity: " + fmt(capacity) + " kWp",
            "Generation: " +
              fmt(generation) +
              " kWh/month · " +
              fmt(generation * 12) +
              " kWh/year",
            "Savings: ₹" +
              fmt(savings) +
              "/month · ₹" +
              fmt(savings * 12) +
              "/year",
            "Roof required: " + fmt(required) + " m²",
          ];
          set({
            draft: {
              bill: String(bill),
              city: String(f.get("city")),
              property: f.get("property") as Enquiry["property"],
              message: [
                "Please review my rooftop estimate.",
                area +
                  " m² available, ₹" +
                  tariff +
                  "/kWh, target " +
                  offset +
                  "%.",
                ...rows,
              ].join("\n"),
            },
            rows,
            bill,
            savings,
          });
        }}
      >
        <label>
          Property type
          <span className="select-field">
            <select name="property" defaultValue={solutions[index].type}>
              {options}
            </select>
            <ChevronDown aria-hidden="true" />
          </span>
        </label>
        <label>
          City
          <input required pattern=".*\S.*" name="city" maxLength={100} />
        </label>
        {[
          ["bill", "Monthly bill (₹)", 1000000000],
          ["tariff", "Tariff (₹ per kWh)", 1000],
          ["area", "Clear roof area (m²)", 1000000],
          ["offset", "Desired offset (%)", 100],
        ].map(([k, l, m]) => (
          <label key={k}>
            {l}
            <input
              required
              type="number"
              name={String(k)}
              min={k === "offset" ? 1 : 0.01}
              step="0.01"
              max={m}
              defaultValue={k === "offset" ? 80 : undefined}
            />
          </label>
        ))}
        <small className="wide">
          Indicative only. We assume {assumptions.yieldPerDay} kWh per kWp each
          day, {assumptions.areaPerKW} m² per kWp and full use of generated
          power at your tariff. City is for follow up. Local sun, shade, fixed
          charges and export rates can change savings. A site survey is
          required.
        </small>
        <button className="pill wide">Calculate savings</button>
      </form>
      {result && (
        <div className="results" aria-live="polite" ref={summary} tabIndex={-1}>
          <h3>
            ₹{fmt(result.bill)} → ₹{fmt(result.bill - result.savings)} / month
          </h3>
          <meter
            aria-label="Estimated share saved"
            value={result.savings}
            max={result.bill}
          />
          {result.rows.map((r) => (
            <div key={r}>{r}</div>
          ))}
          <button className="pill" onClick={() => quote(result.draft)}>
            Request a personalised quote <ArrowUpRight />
          </button>
        </div>
      )}
    </>
  );
}
