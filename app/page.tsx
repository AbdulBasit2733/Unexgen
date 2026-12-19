import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./about-preview.module.css";
import { Clients } from "@/components/clients";
import { Team } from "@/components/team";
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
      <Team />
      <Clients />
      <Contact />
    </main>
  );
}
