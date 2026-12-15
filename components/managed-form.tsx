"use client";

import { useEffect, useRef, useState } from "react";
import { resolvePrefill } from "@/lib/catalogue";
import { trackGaEvent, whatsapp } from "@/lib/contact";
import {
  ALLOWED_INDUSTRIES,
  ALLOWED_SERVICES,
  FORM_COOLDOWN_MS,
  SERVICE_SLUG_TO_OPTION,
  validateConsultationForm,
  type ConsultationField,
} from "@/lib/form-security";

const fieldIds: Record<ConsultationField, string> = {
  fullName: "contact-name",
  company: "contact-company",
  email: "contact-email",
  phone: "contact-phone",
  industry: "contact-industry",
  service: "contact-service",
  location: "contact-location",
  requirements: "contact-message",
};

export function ManagedForm({ id = "contact-form" }: { id?: string }) {
  const [selectedService, setSelectedService] = useState<string>(
    ALLOWED_SERVICES[0],
  );
  const [requirementsPrefill, setRequirementsPrefill] = useState("");
  const [errors, setErrors] = useState<
    Partial<Record<ConsultationField, string>>
  >({});
  const [status, setStatus] = useState<{
    tone: "success" | "error";
    message: string;
  } | null>(null);
  const lastSubmittedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const applyPrefill = () => {
      const { service, product } = resolvePrefill(window.location.search);
      const mapped = service ? SERVICE_SLUG_TO_OPTION[service] : undefined;
      if (mapped) setSelectedService(mapped);
      if (product) {
        setRequirementsPrefill((current) =>
          current.trim() ? current : `Product enquiry: ${product}`,
        );
      }
    };
    applyPrefill();
    window.addEventListener("popstate", applyPrefill);
    return () => window.removeEventListener("popstate", applyPrefill);
  }, []);

  const clearFieldError = (field: ConsultationField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const inputBorder = (field: ConsultationField) =>
    errors[field]
      ? "border-destructive focus:border-destructive focus:ring-destructive"
      : "border-outline-variant focus:border-primary focus:ring-primary";

  return (
    <form
      ref={formRef}
      id={id}
      noValidate
      autoComplete="on"
      className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
      onSubmit={(event) => {
        event.preventDefault();
        const now = Date.now();
        if (now - lastSubmittedAt.current < FORM_COOLDOWN_MS) {
          setStatus({
            tone: "error",
            message:
              "Please wait a few seconds before submitting another request.",
          });
          return;
        }

        const formData = new FormData(event.currentTarget);
        const validation = validateConsultationForm({
          fullName: formData.get("Full name"),
          company: formData.get("Company"),
          email: formData.get("Email"),
          phone: formData.get("Phone"),
          industry: formData.get("Industry"),
          service: formData.get("Required service"),
          location: formData.get("Project location"),
          requirements: formData.get("Project requirements"),
          website: formData.get("website"),
        });

        if (!validation.ok) {
          if (validation.spam) {
            // Silently ignore automated honeypot submissions
            setErrors({});
            setStatus({
              tone: "success",
              message: "Thank you. Your request has been recorded.",
            });
            return;
          }
          setErrors(validation.errors);
          setStatus({ tone: "error", message: validation.generalError });
          const firstInvalid = (Object.keys(
            validation.errors,
          ) as ConsultationField[])[0];
          if (firstInvalid) {
            document.getElementById(fieldIds[firstInvalid])?.focus();
          }
          return;
        }

        lastSubmittedAt.current = now;
        setErrors({});
        trackGaEvent("generate_lead", {
          service: validation.data.service,
          industry: validation.data.industry,
        });
        window.open(
          whatsapp(validation.whatsappMessage),
          "_blank",
          "noopener,noreferrer",
        );
        setStatus({
          tone: "success",
          message:
            "Your enquiry is ready in WhatsApp. Review it there and tap Send to contact our team.",
        });
      }}
    >
      {/* Visually hidden honeypot field for bot filtering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-website">
          Company Website
          <input
            type="text"
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <label
        data-component-id="input-field-text"
        data-component-type="input-field"
        data-component-variant="text"
        className="flex flex-col gap-gutter-xs"
      >
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Full Name <span aria-hidden="true">*</span>
        </span>
        <input
          type="text"
          id="contact-name"
          name="Full name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "contact-name-error" : undefined}
          onChange={() => clearFieldError("fullName")}
          placeholder="Rajesh Kulkarni"
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant ${inputBorder("fullName")}`}
        />
        {errors.fullName && (
          <span
            id="contact-name-error"
            className="text-xs font-normal text-destructive"
          >
            {errors.fullName}
          </span>
        )}
      </label>

      <label
        data-component-id="input-field-text"
        data-component-type="input-field"
        data-component-variant="text"
        className="flex flex-col gap-gutter-xs"
      >
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Company Name <span aria-hidden="true">*</span>
        </span>
        <input
          type="text"
          id="contact-company"
          name="Company"
          autoComplete="organization"
          required
          minLength={2}
          maxLength={120}
          aria-invalid={Boolean(errors.company)}
          aria-describedby={
            errors.company ? "contact-company-error" : undefined
          }
          onChange={() => clearFieldError("company")}
          placeholder="Organization or Plant Name"
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant ${inputBorder("company")}`}
        />
        {errors.company && (
          <span
            id="contact-company-error"
            className="text-xs font-normal text-destructive"
          >
            {errors.company}
          </span>
        )}
      </label>

      <label
        data-component-id="input-field-text"
        data-component-type="input-field"
        data-component-variant="text"
        className="flex flex-col gap-gutter-xs"
      >
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Email Address <span aria-hidden="true">*</span>
        </span>
        <input
          type="email"
          id="contact-email"
          name="Email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={254}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          onChange={() => clearFieldError("email")}
          placeholder="name@company.in"
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant ${inputBorder("email")}`}
        />
        {errors.email && (
          <span
            id="contact-email-error"
            className="text-xs font-normal text-destructive"
          >
            {errors.email}
          </span>
        )}
      </label>

      <label
        data-component-id="input-field-text"
        data-component-type="input-field"
        data-component-variant="text"
        className="flex flex-col gap-gutter-xs"
      >
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Phone Number
        </span>
        <input
          type="tel"
          id="contact-phone"
          name="Phone"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          onChange={() => clearFieldError("phone")}
          placeholder="+91 98XXX XXXXX"
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant ${inputBorder("phone")}`}
        />
        {errors.phone && (
          <span
            id="contact-phone-error"
            className="text-xs font-normal text-destructive"
          >
            {errors.phone}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Industry
        </span>
        <select
          id="contact-industry"
          name="Industry"
          aria-invalid={Boolean(errors.industry)}
          onChange={() => clearFieldError("industry")}
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface ${inputBorder("industry")}`}
        >
          {ALLOWED_INDUSTRIES.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Required Service
        </span>
        <select
          id="contact-service"
          name="Required service"
          value={selectedService}
          aria-invalid={Boolean(errors.service)}
          onChange={(e) => {
            setSelectedService(e.target.value);
            clearFieldError("service");
          }}
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface ${inputBorder("service")}`}
        >
          {ALLOWED_SERVICES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label
        data-component-id="input-field-text"
        data-component-type="input-field"
        data-component-variant="text"
        className="sm:col-span-2 flex flex-col gap-gutter-xs"
      >
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Project Location
        </span>
        <input
          type="text"
          id="contact-location"
          name="Project location"
          maxLength={120}
          aria-invalid={Boolean(errors.location)}
          aria-describedby={
            errors.location ? "contact-location-error" : undefined
          }
          onChange={() => clearFieldError("location")}
          placeholder="City, Industrial Area / MIDC, State"
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant ${inputBorder("location")}`}
        />
        {errors.location && (
          <span
            id="contact-location-error"
            className="text-xs font-normal text-destructive"
          >
            {errors.location}
          </span>
        )}
      </label>

      <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md text-dark-slate"
        >
          Project Requirements
        </span>
        <textarea
          id="contact-message"
          name="Project requirements"
          rows={3}
          maxLength={1000}
          value={requirementsPrefill}
          aria-invalid={Boolean(errors.requirements)}
          aria-describedby={
            errors.requirements ? "contact-requirements-error" : undefined
          }
          onChange={(e) => {
            setRequirementsPrefill(e.target.value);
            clearFieldError("requirements");
          }}
          placeholder="Describe capacity, dimensions, cooling load, or technical specifications..."
          className={`rounded-lg border bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant ${inputBorder("requirements")}`}
        />
        {errors.requirements && (
          <span
            id="contact-requirements-error"
            className="text-xs font-normal text-destructive"
          >
            {errors.requirements}
          </span>
        )}
      </label>

      <div className="sm:col-span-2 flex flex-wrap items-center gap-gutter-sm pt-2">
        <button
          type="submit"
          data-component-id="button-primary-forest"
          data-component-type="button"
          data-component-variant="primary"
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-primary hover:text-on-primary"
        >
          Request a Consultation
        </button>

        <a
          href={whatsapp()}
          target="_blank"
          rel="noopener noreferrer"
          data-component-id="button-secondary"
          data-component-type="button"
          data-component-variant="secondary"
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-surface-variant text-on-surface-variant px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
        >
          Connect on WhatsApp
        </a>
      </div>

      {status && (
        <p
          id="contact-status"
          role={status.tone === "error" ? "alert" : "status"}
          className={`sm:col-span-2 mt-1 text-sm font-medium ${
            status.tone === "error" ? "text-destructive" : "text-primary"
          }`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
