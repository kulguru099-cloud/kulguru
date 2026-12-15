"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LotusDividerIcon } from "@/components/common/SacredMotifs";
import styles from "./HomeSections.module.css";

export default function BookingSteps() {
  const { t } = useLanguage();

  return (
    <section className="section section-cream">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.steps.eyebrow}</span>
          <h2 className="section-title">{t.steps.heading}</h2>
          <p className="section-subtitle">{t.steps.subtitle}</p>
          <div className="sacred-divider">
            <LotusDividerIcon />
          </div>
        </div>

        <div className={styles.stepsGrid}>
          {t.steps.items.map((item) => (
            <div key={item.step} className={styles.stepCard}>
              <span className={styles.stepBadge}>{item.step}</span>
              <h3 className={styles.stepTitle}>{item.title}</h3>
              <p className={styles.stepDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
