"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LotusDividerIcon } from "@/components/common/SacredMotifs";
import styles from "./HomeSections.module.css";

export default function WhyChoose() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.why.eyebrow}</span>
          <h2 className="section-title">{t.why.heading}</h2>
          <p className="section-subtitle">{t.why.subtitle}</p>
          <div className="sacred-divider">
            <LotusDividerIcon />
          </div>
        </div>

        <div className={styles.whyGrid}>
          {t.why.points.map((point) => (
            <div key={point.title} className={styles.whyCard}>
              <CheckCircle2
                size={22}
                className={styles.whyIcon}
                aria-hidden="true"
              />
              <div>
                <h3 className={styles.whyTitle}>{point.title}</h3>
                <p className={styles.whyDesc}>{point.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
