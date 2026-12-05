"use client";
import { useState, type ComponentProps } from "react";
import { salesEmail, trackGaEvent, whatsapp } from "@/lib/contact";
export function ManagedForm({
  kind,
  children,
  ...props
}: Omit<ComponentProps<"form">, "onSubmit"> & {
  kind: "contact" | "newsletter";
}) {
  const [status, setStatus] = useState("");
  return (
    <form
      {...props}
      onSubmit={(event) => {
        event.preventDefault();
        if (kind === "newsletter") {
          setStatus(
            `Newsletter sign-up is not available yet. Email ${salesEmail} to stay in touch.`,
          );
          return;
        }
        const formData = new FormData(event.currentTarget);
        const lines = ["Unexgen | Engineering consultation request"];
        formData.forEach((value, key) => {
          if (String(value).trim()) lines.push(`${key}: ${value}`);
        });
        trackGaEvent("generate_lead", {
          service: String(formData.get("Required service") || ""),
          industry: String(formData.get("Industry") || ""),
        });
        window.open(
          whatsapp(lines.join("\n")),
          "_blank",
          "noopener,noreferrer",
        );
        setStatus(
          "Your enquiry is ready in WhatsApp. Review it there and tap Send to contact our team.",
        );
      }}
    >
      {children}
      {status && (
        <p
          id={`${kind}-status`}
          role="status"
          className={`col-span-full mt-3 text-sm ${kind === "newsletter" ? "text-on-dark-slate" : "text-primary"}`}
        >
          {status}
        </p>
      )}
    </form>
  );
}
