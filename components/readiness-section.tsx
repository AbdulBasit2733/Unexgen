"use client";
import { useState } from "react";
export function ReadinessSection() {
  const [feedback, setFeedback] = useState("");
  return (
    <section id="bilan" className="py-16 lg:py-24 bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2
            data-design-text-token="display-lg"
            className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance"
          >
            Ready to engineer your facility?
          </h2>

          <p
            data-design-text-token="headline-sm"
            className="font-headline text-headline-sm text-lime-accent"
          >
            Engineering the Next Generation of Industry.
          </p>

          <div className="pt-2">
            <a
              href="#contact"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center rounded-full bg-lime-accent text-on-lime-accent px-6 py-3 font-label text-label-lg transition-colors duration-state-change hover:bg-mint-surface"
            >
              <span data-design-text-token="label-lg">
                Request a Consultation
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg bg-deep-pine p-gutter-xl flex flex-col gap-gutter-md">
          <p
            data-design-text-token="title-lg"
            className="font-title text-title-lg text-on-deep-pine"
          >
            Where are you in your project?
          </p>

          <p
            id="bilan-feedback"
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-mint-surface"
          >
            {feedback ||
              "Start with an initial consultation and facility assessment with our engineering team."}
          </p>

          <div className="flex flex-wrap gap-gutter-sm">
            <button
              type="button"
              data-bilan-msg="Share your technical specifications. We will validate feasibility and prepare an engineering proposal."
              className="bilan-choice rounded-full bg-lime-accent text-on-lime-accent px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-mint-surface"
              onClick={(e) =>
                setFeedback(e.currentTarget.dataset.bilanMsg || "")
              }
            >
              <span data-design-text-token="label-md">I know what I need</span>
            </button>

            <button
              type="button"
              data-bilan-msg="Start with an initial consultation and facility assessment with our engineering team."
              className="bilan-choice rounded-full border border-outline text-on-deep-pine px-4 py-2 font-label text-label-md transition-colors duration-state-change hover:bg-primary"
              onClick={(e) =>
                setFeedback(e.currentTarget.dataset.bilanMsg || "")
              }
            >
              <span data-design-text-token="label-md">I need guidance</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
