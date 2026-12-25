"use client";

import { motion } from "motion/react";

import { desktopShot, hero, shots } from "@/content/site";
import { appear } from "@/lib/motion";

import Button from "./button";
import Device from "./device";
import Laptop from "./laptop";
import SplitHeading from "./split-heading";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.root}>
      <div className={`container ${styles.copy}`}>
        <SplitHeading lines={hero.title} className={styles.title} delay={0.1} />
        <motion.p className={styles.lead} {...appear(0.6)}>
          {hero.lead}
        </motion.p>
        <motion.div className={styles.actions} {...appear(0.75)}>
          <Button href={hero.primary.href} icon="apple">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="link" trailing="chevron">
            {hero.secondary.label}
          </Button>
        </motion.div>
      </div>
      <motion.div className={`container ${styles.visual}`} {...appear(0.9)}>
        <Laptop shot={desktopShot} sizes="(max-width: 1200px) 88vw, 1020px" priority />
        <motion.div className={styles.phone} {...appear(1.1)}>
          <Device shot={shots.chats} width="100%" priority />
        </motion.div>
      </motion.div>
    </section>
  );
}
