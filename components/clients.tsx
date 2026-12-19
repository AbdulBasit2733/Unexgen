"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { clients } from "@/lib/solar";
import styles from "./clients.module.css";

export function Clients() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="clients"
      className={styles.section}
      aria-labelledby="clients-title"
    >
      <div className="wrap">
        <div className={styles.heading}>
          <h2 className="label" id="clients-title">
            Our clients
          </h2>
          <button
            type="button"
            aria-label={paused ? "Resume client logos" : "Pause client logos"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
        <div className={styles.window}>
          <div className={styles.track} data-paused={paused}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy}>
                {clients.map(([file, name]) => (
                  <li key={file}>
                    <Image
                      src={"/images/clients/" + file}
                      alt={name}
                      width={184}
                      height={100}
                      unoptimized
                    />
                    <span aria-hidden="true">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
