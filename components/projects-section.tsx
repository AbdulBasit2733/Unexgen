"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { projects as defaultProjects, type Project } from "@/lib/projects";

export function ProjectsSection({
  projects = defaultProjects,
}: {
  projects?: Project[];
}) {
  const [selection, setSelection] = useState<{
    projectId: string;
    index: number;
  } | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLElement | null>(null);
  const project = projects.find((p) => p.id === selection?.projectId),
    index = selection?.index ?? 0,
    photo = project?.images[index];
  const opened = !!project;
  useEffect(() => {
    const modal = dialog.current;
    if (!opened || !modal) return;
    const overflow = document.body.style.overflow,
      button = trigger.current;
    document.body.style.overflow = "hidden";
    modal.showModal();
    return () => {
      modal.close();
      document.body.style.overflow = overflow;
      requestAnimationFrame(() => button?.focus());
    };
  }, [opened]);
  const move = (delta: number) => {
    if (project)
      setSelection({
        projectId: project.id,
        index: (index + delta + project.images.length) % project.images.length,
      });
  };
  const button =
    "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-outline-variant px-3 py-2 transition-colors hover:bg-mint-surface hover:text-dark-slate";
  return (
    <section id="projects" className="bg-sage-surface py-16 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 md:px-8">
        <div className="max-w-prose">
          <h2 className="font-display text-display-md-mobile text-primary lg:text-display-md">
            Real engineering. Real applications.
          </h2>
          <p className="mt-4 text-on-surface-variant">
            Explore our engineering applications and their illustrative project
            views.
          </p>
        </div>
        <div className="grid gap-8">
          {projects
            .filter((p) => p.images.length > 0)
            .map((p) => (
              <article
                key={p.id}
                className="grid overflow-hidden rounded-lg bg-surface lg:grid-cols-2"
              >
                <div className="min-w-0">
                  <button
                    type="button"
                    aria-label={`View images of ${p.title}`}
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setSelection({ projectId: p.id, index: 0 });
                    }}
                    className="group relative block h-72 w-full overflow-hidden bg-neutral-card md:h-96"
                  >
                    {failed.includes(p.images[0].src) ? (
                      <span className="p-6 text-primary">
                        Image unavailable. Open the project gallery.
                      </span>
                    ) : (
                      <Image
                        src={p.images[0].src}
                        alt={p.images[0].alt}
                        fill
                        sizes="(min-width:1024px) 50vw, 100vw"
                        className="object-cover"
                        onError={() =>
                          setFailed((f) => [...f, p.images[0].src])
                        }
                      />
                    )}
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-on-primary">
                      <Expand size={16} />
                      View {p.images.length}{" "}
                      {p.images.length === 1 ? "image" : "images"}
                    </span>
                  </button>
                  {p.images.length > 1 && (
                    <div className="flex flex-wrap gap-2 p-3">
                      {p.images.map((image, i) => (
                        <button
                          type="button"
                          key={image.src}
                          aria-label={`Open image ${i + 1} of ${p.title}`}
                          onClick={(e) => {
                            trigger.current = e.currentTarget;
                            setSelection({ projectId: p.id, index: i });
                          }}
                          className="relative h-16 w-24 overflow-hidden rounded-lg border border-outline-variant bg-neutral-card"
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center gap-6 p-6 md:p-10">
                  <p className="text-sm text-on-surface-variant">
                    Featured engineering application (illustrative views)
                  </p>
                  <h3 className="font-headline text-headline-md text-primary">
                    {p.title}
                  </h3>
                  <p>{p.summary}</p>
                  <dl className="grid gap-4 sm:grid-cols-2">
                    {p.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="text-sm text-on-surface-variant">
                          {f.label}
                        </dt>
                        <dd className="mt-1 font-medium text-primary">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href="#contact"
                    className="inline-flex min-h-11 w-fit items-center rounded-full bg-lime-accent px-5 py-3 text-on-lime-accent transition-colors hover:bg-primary hover:text-on-primary"
                  >
                    Discuss a similar project
                  </a>
                </div>
              </article>
            ))}
        </div>
        <dialog
          ref={dialog}
          aria-labelledby="project-gallery-title"
          aria-describedby="project-gallery-description"
          onCancel={() => setSelection(null)}
          onClose={() => {
            if (!dialog.current?.open) setSelection(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              setSelection(null);
            } else if (
              project &&
              project.images.length > 1 &&
              (e.key === "ArrowLeft" || e.key === "ArrowRight")
            ) {
              e.preventDefault();
              move(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
          className="m-auto max-h-[92dvh] w-[96vw] max-w-[1440px] overflow-auto rounded-lg bg-surface p-4 text-on-surface backdrop:bg-dark-slate/75 md:p-6"
        >
          {project && photo && (
            <>
              <header className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="project-gallery-title"
                    className="text-xl font-semibold text-primary"
                  >
                    {project.title}
                  </h2>
                  <p
                    id="project-gallery-description"
                    className="mt-1 text-sm text-on-surface-variant"
                  >
                    Illustrative engineering images,{" "}
                    <span
                      className="whitespace-nowrap tabular-nums"
                      aria-live="polite"
                    >
                      {index + 1} / {project.images.length}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  className={button}
                  aria-label="Close project gallery"
                  onClick={() => setSelection(null)}
                >
                  <X size={20} />
                  Close
                </button>
              </header>
              <div className="relative flex h-60 min-h-60 items-center justify-center overflow-hidden rounded-lg bg-neutral-card sm:h-[55dvh]">
                {failed.includes(photo.src) ? (
                  <p role="status" className="p-6 text-center text-primary">
                    This image could not load. You can select another project
                    image.
                  </p>
                ) : (
                  <Image
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width:1280px) 1100px, 96vw"
                    className="object-contain"
                    onError={() => setFailed((f) => [...f, photo.src])}
                  />
                )}
              </div>
              <p className="my-3 text-sm text-on-surface-variant">
                {photo.caption}
              </p>
              {project.images.length > 1 && (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      className={button}
                      aria-label="Previous project image"
                      onClick={() => move(-1)}
                    >
                      <ChevronLeft size={18} />
                      Previous
                    </button>
                    <button
                      type="button"
                      className={button}
                      aria-label="Next project image"
                      onClick={() => move(1)}
                    >
                      Next
                      <ChevronRight size={18} />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.images.map((image, i) => (
                      <button
                        type="button"
                        key={image.src}
                        aria-label={`Select project image ${i + 1}`}
                        aria-pressed={index === i}
                        onClick={() =>
                          setSelection({ projectId: project.id, index: i })
                        }
                        className={`relative h-16 w-24 overflow-hidden rounded-lg border-2 ${index === i ? "border-primary" : "border-transparent"}`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </dialog>
      </div>
    </section>
  );
}
