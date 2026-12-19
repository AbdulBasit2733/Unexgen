import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./about-preview.module.css";
import { clients, departments } from "@/lib/solar";
import { companyProfile as co } from "@/lib/contact";
import { Showcase, Numbers } from "@/components/showcase";
import { Contact } from "@/components/contact";
export default function Home() {
  return (
    <main id="main">
      <Showcase />
      <section
        id="about"
        className={styles.preview}
        aria-labelledby="about-title"
      >
        <div className={"wrap " + styles.grid}>
          <div>
            <p className="label">About Unexgen</p>
            <h2 id="about-title">
              <span>From </span>
              <span>survey </span>
              <span>to </span>
              <br />
              <span>
                switch-on<em>.</em>
              </span>
            </h2>
            <p className={styles.copy}>
              Based in {co.address.city}, we design and install solar systems
              for homes, businesses and factories. We start with your
              electricity bills and a walk across your roof.
            </p>
            <Link className={"pill " + styles.button} href="/about">
              About us <ArrowUpRight />
            </Link>
          </div>
          <figure>
            <Image
              width={960}
              height={640}
              sizes="(max-width: 800px) 92vw, 51vw"
              src="/images/engineers.webp"
              alt="Illustration of solar engineers reviewing a roof plan"
            />
            <Image
              width={400}
              height={280}
              sizes="(max-width: 800px) 36vw, 19vw"
              src="/images/plant.webp"
              alt=""
            />
          </figure>
        </div>
      </section>
      <Numbers />
      <section id="team">
        <div className="wrap">
          <h2 className="label">Our team</h2>
          <div className="departments">
            {departments.map((d, i) => (
              <figure key={d}>
                <Image
                  src={"/images/team" + i + ".webp"}
                  alt=""
                  sizes="(max-width:740px) 92vw, 30vw"
                  width={640}
                  height={560}
                />
                <figcaption>{d}</figcaption>
              </figure>
            ))}
          </div>
          <small>Illustrative portraits of our departments</small>
        </div>
      </section>
      <section id="clients">
        <div className="wrap">
          <h2 className="label">Our clients</h2>
          <div className="logos">
            {clients.map(([file, name]) => (
              <div key={name}>
                <Image
                  src={"/images/clients/" + file}
                  alt={name}
                  width={172}
                  height={80}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}
