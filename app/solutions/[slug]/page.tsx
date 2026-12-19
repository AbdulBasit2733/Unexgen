import { serviceName } from "@/lib/services";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Contact } from "@/components/contact";
import { solutions, solutionPath } from "@/lib/solar";

import styles from "./solution.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}
async function selected(params: Props["params"]) {
  const { slug } = await params;
  return solutions.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await selected(params);
  const title = "steps" in s ? s.type : s.type + " Rooftop Solar Installation";
  const url = solutionPath(s);
  const social = {
    title: title + " | Unexgen",
    description: s.description,
    images: ["/images/" + s.image + ".webp"],
  };
  return {
    title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { ...social, url, locale: "en_IN", type: "website" },
    twitter: { ...social, card: "summary_large_image" },
  };
}

export default async function Solution({ params }: Props) {
  const s = await selected(params);
  const index = solutions.indexOf(s);
  const prev = solutions[(index + solutions.length - 1) % solutions.length];
  const next = solutions[(index + 1) % solutions.length];
  const steps =
    "steps" in s
      ? s.steps
      : [
          ["Review electricity use", s.assessment],
          ["Map the roof", s.challenge],
          ["Choose a system", s.system],
          ["Install and commission", s.handover],
        ];
  return (
    <main id="main">
      <div className={styles.cover} data-service={"steps" in s || undefined}>
        <Image
          src={"/images/" + s.image + ".webp"}
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className={"wrap " + styles.frame}>
          <div className={"steps" in s ? styles.feature : styles.solar}>
            <div className={styles.intro}>
              <Link href="/#solutions" className="label">
                <ArrowLeft size={18} /> All solutions
              </Link>
              <h1>
                {"lines" in s ? s.lines[0] : s.type}
                <br />
                {"lines" in s ? s.lines[1] : "solar"}
                <em>.</em>
              </h1>
              <p>{s.description}</p>
              <a className="pill" href="#contact">
                Get a quote <ArrowUpRight />
              </a>
            </div>
          </div>
          <div
            className={styles.controls}
            role="navigation"
            aria-label="Solutions"
          >
            <Link href={solutionPath(prev)} rel="prev">
              <ArrowLeft />
              <span>
                <small>Previous</small>
                {prev.type}
              </span>
            </Link>
            <span className={styles.count}>
              0{index + 1} <em>/</em> 0{solutions.length}
            </span>
            <Link href={solutionPath(next)} rel="next">
              <span>
                <small>Next</small>
                {next.type}
              </span>
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
      <section>
        <div className={"wrap " + styles.plan}>
          <div>
            <p className="label">
              {"steps" in s ? "Our approach" : "Installation plan"}
            </p>
            <h2>{s.heading}</h2>
            {"steps" in s ? (
              <aside className={styles.brief} data-reveal="">
                <h3>For your first conversation</h3>
                <p>{s.prompt}</p>
                <a href="#contact" className="link">
                  Start an enquiry <ArrowUpRight />
                </a>
              </aside>
            ) : (
              <>
                <Image
                  data-reveal=""
                  src={"/images/" + s.detailImage + ".webp"}
                  width={800}
                  height={540}
                  sizes="(max-width: 800px) 92vw, 44vw"
                  alt={"Illustrative " + s.slug + " rooftop array"}
                />
                <small>Illustrative rooftop design</small>
              </>
            )}
          </div>
          <ol>
            {steps.map(([title, body], i) => (
              <li key={title} data-reveal="">
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={styles.questions}>
        <div className="wrap split" data-reveal="">
          <div>
            <p className="label">{serviceName(s.type)}</p>
            <h2>
              Common questions<em>.</em>
            </h2>
          </div>
          <div>
            {s.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Contact key={s.slug} solution={s} />
      <div className={styles.more} data-reveal="">
        {[prev, next].map((item, i) => (
          <Link
            key={item.slug}
            href={solutionPath(item)}
            rel={i ? "next" : "prev"}
          >
            <Image
              fill
              sizes="50vw"
              src={"/images/" + item.image + ".webp"}
              alt=""
            />
            <span>
              <small>{i ? "Next solution" : "Previous solution"}</small>
              {item.type}
            </span>
            {i ? <ArrowRight /> : <ArrowLeft />}
          </Link>
        ))}
      </div>
    </main>
  );
}
