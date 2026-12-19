import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { solutionPath } from "@/lib/solar";
import styles from "./service-cards.module.css";

export function ServiceCards() {
  return (
    <section className={styles.section} aria-labelledby="sustainable">
      <div className="wrap">
        <h2 className="label" id="sustainable">
          Sustainability solutions
        </h2>
        <div className={styles.cards}>
          {services.map((service) => (
            <Link
              key={service.slug}
              href={solutionPath(service)}
              data-reveal=""
            >
              <Image
                fill
                src={"/images/" + service.image + ".webp"}
                sizes="(max-width:760px) 91vw, 30vw"
                alt=""
              />
              <div className={styles.copy}>
                <h3>
                  {service.type}
                  <ArrowUpRight aria-hidden="true" />
                </h3>
                <p>{service.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
