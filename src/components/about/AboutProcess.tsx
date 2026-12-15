"use client";

import React from "react";
import { Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LotusOrnament } from "@/components/common/SacredMotifs";
import styles from "./About.module.css";

export default function AboutProcess() {
  const { t } = useLanguage();

  return (
    <section className={styles.process} aria-labelledby="about-process-title">
      <div className="container">
        <header className={styles.sectionHead}>
          <span className={styles.eyebrowPill}>
            <LotusOrnament size={20} />
            {t.aboutPage.processEyebrow}
          </span>
          <h2 id="about-process-title" className={styles.h2}>
            {t.aboutPage.processHeading}
          </h2>
          <p className={styles.lead}>{t.aboutPage.processSubtitle}</p>
        </header>

        <ol className={styles.timeline}>
          {t.steps.items.map((item, i) => (
            <li key={item.step} className={styles.step}>
              <span className={styles.stepNode} aria-hidden="true">
                {i + 1}
              </span>
              <div className={styles.stepBody}>
                <span className={styles.stepLabel}>{item.step}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.processNote}>
          <Info size={18} aria-hidden="true" />
          <span>{t.aboutPage.processNote}</span>
        </p>
      </div>
    </section>
  );
}
