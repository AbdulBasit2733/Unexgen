import { serviceName } from "@/lib/services";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { companyProfile as co, whatsapp } from "@/lib/contact";
import type { solutions } from "@/lib/solar";
import { Quote } from "./forms";
import styles from "./contact.module.css";

export function Contact({
  solution,
}: {
  solution?: (typeof solutions)[number];
}) {
  const chat = whatsapp(
    solution ? "I’m interested in " + serviceName(solution.type) + "." : "",
  );
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className={"wrap " + styles.grid}>
        <div className={styles.panel} data-reveal="">
          <Image
            src={
              solution && "steps" in solution
                ? "/images/" + solution.image + ".webp"
                : "/images/plant.webp"
            }
            alt=""
            fill
            sizes="(max-width: 900px) 92vw, 40vw"
          />
          <div>
            <p className="label">Contact us</p>
            <h2 id="contact-heading">
              {solution && !("steps" in solution) ? (
                <>
                  Ready to go
                  <br />
                  solar<em>?</em>
                </>
              ) : (
                <>
                  Tell us about your project<em>.</em>
                </>
              )}
            </h2>
            <p className={styles.intro}>
              {solution?.prompt ??
                "Choose a solution or talk to our team directly."}
            </p>
          </div>
          <address>
            <a href={co.phoneHref}>
              <Phone />
              {co.phoneDisplay}
              <ArrowUpRight />
            </a>
            <a href={chat}>
              <MessageCircle />
              Chat on WhatsApp
              <ArrowUpRight />
            </a>
            <a href={"mailto:" + co.email}>
              <Mail />
              <span>
                {co.email.split("@")[0]}
                <wbr />@{co.email.split("@")[1]}
              </span>
              <ArrowUpRight />
            </a>
            <a
              href={
                "https://maps.google.com/?q=" +
                encodeURIComponent(co.address.fullLine)
              }
            >
              <MapPin />
              <span>{co.address.fullLine}</span>
              <ArrowUpRight />
            </a>
            <p>
              <Clock3 />
              {co.hoursDisplay}
            </p>
          </address>
        </div>
        <Quote property={solution?.type} />
      </div>
    </section>
  );
}
