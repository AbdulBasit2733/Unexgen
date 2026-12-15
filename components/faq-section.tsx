"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/faqs";
export function FaqSection() {
  const [opened, setOpened] = useState<number[]>([0]);
  return (
    <section id="faq" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-display-md-mobile text-primary lg:text-display-md">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-on-surface-variant">
            Clear answers on how Unexgen Technology Pvt. Ltd. approaches
            engineering, consultancy and manufacturing.
          </p>
        </div>
        <div className="space-y-3 lg:col-span-7">
          {faqs.map((faq, i) => {
            const open = opened.includes(i);
            return (
              <article
                key={faq.question}
                data-open={open}
                className={`overflow-hidden rounded-lg border transition-colors duration-250 motion-reduce:transition-none ${open ? "border-primary bg-surface" : "border-outline-variant bg-neutral-card"}`}
              >
                <h3 className="m-0">
                  <button
                    id={`faq-question-${i + 1}`}
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-answer-${i + 1}`}
                    onClick={() =>
                      setOpened((list) =>
                        list.includes(i)
                          ? list.filter((n) => n !== i)
                          : [...list, i],
                      )
                    }
                    className="flex min-h-16 w-full items-center justify-between gap-4 rounded-lg bg-transparent p-4 text-left text-primary focus-visible:-outline-offset-4 sm:min-h-[68px] sm:px-6"
                  >
                    <span className="min-w-0 flex-1 font-title text-title-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-250 motion-reduce:transition-none ${open ? "border-lime-accent bg-lime-accent text-on-lime-accent" : "border-outline-variant bg-sage-surface text-primary"}`}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        size={20}
                        className={`transition-transform duration-250 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${i + 1}`}
                  role="region"
                  aria-labelledby={`faq-question-${i + 1}`}
                  aria-hidden={!open}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="m-0 px-4 pb-5 font-body text-body-md text-on-surface sm:px-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
