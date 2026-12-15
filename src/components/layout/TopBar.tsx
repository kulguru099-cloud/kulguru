"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LotusOrnament } from "@/components/common/SacredMotifs";
import styles from "./TopBar.module.css";

export default function TopBar() {
  const { t } = useLanguage();

  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.mantra} lang="sa">
          <span className={styles.om} aria-hidden="true">
            ॐ
          </span>
          <span>|| सर्वे भवन्तु सुखिनः ||</span>
        </p>

        <div className={styles.centerOrnament} aria-hidden="true">
          <span className={styles.line} />
          <LotusOrnament size={26} />
          <span className={`${styles.line} ${styles.lineRight}`} />
        </div>

        <ul className={styles.values}>
          {t.topBar.values.map((value, i) => (
            <li key={value} className={styles.value}>
              {i > 0 && (
                <span className={styles.dot} aria-hidden="true">
                  •
                </span>
              )}
              {value}
            </li>
          ))}
          <li aria-hidden="true" className={styles.valueLotus}>
            <LotusOrnament size={24} />
          </li>
        </ul>
      </div>
    </div>
  );
}
