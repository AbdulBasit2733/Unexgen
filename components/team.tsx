import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { departments } from "@/lib/solar";
import styles from "./team.module.css";

export function Team() {
  return (
    <section id="team" aria-labelledby="team-heading">
      <div className="wrap">
        <p className="label">Our team</p>
        <div className={styles.heading}>
          <h2 id="team-heading">
            The people behind your power<em>.</em>
          </h2>
          <Link className="link" href="/about">
            About Unexgen <ArrowUpRight />
          </Link>
        </div>
        <div className={styles.grid}>
          {departments.map(({ name, role, image, work }) => (
            <details className={styles.profile} key={image} data-reveal="">
              <summary>
                <Image
                  src={"/images/" + image + ".webp"}
                  fill
                  sizes="(max-width: 760px) 92vw, 30vw"
                  alt=""
                />
                <span className={styles.title}>
                  <span className={styles.department}>{name}</span>
                  <span>{role}</span>
                </span>
                <Plus aria-hidden="true" />
              </summary>
              <p>{work}</p>
            </details>
          ))}
        </div>
        <small>Illustrative portraits of the roles on a solar project.</small>
      </div>
    </section>
  );
}
