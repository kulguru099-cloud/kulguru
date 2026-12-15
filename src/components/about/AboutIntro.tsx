"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LotusOrnament } from "@/components/common/SacredMotifs";
import styles from "./About.module.css";

export default function AboutIntro() {
  const { t } = useLanguage();

  return (
    <section className={styles.intro} aria-labelledby="about-intro-title">
      <div className={`container ${styles.introGrid}`}>
        <div className={styles.collage}>
          <div className={styles.collageMain}>
            <Image
              src="/images/vedic-yagya.jpg"
              alt="Copper havan kund with samidha wood, brass bell, diya and puja samagri"
              fill
              sizes="(min-width: 960px) 460px, 90vw"
              className={styles.coverImage}
            />
          </div>
          <div className={styles.collageSmall}>
            <Image
              src="/images/puja-kalash.jpg"
              alt="Brass puja kalash with coconut, mango leaves and lotus flowers"
              fill
              sizes="220px"
              className={styles.coverImage}
            />
          </div>
          <span className={styles.collageOm} aria-hidden="true">
            ॐ
          </span>
        </div>

        <div className={styles.introText}>
          <span className={styles.eyebrowPill}>
            <LotusOrnament size={20} />
            {t.aboutPage.introEyebrow}
          </span>
          <h2 id="about-intro-title" className={styles.h2}>
            {t.aboutPage.introHeading}
          </h2>
          <p className={styles.body}>{t.aboutPage.introP1}</p>
          <p className={styles.body}>{t.aboutPage.introP2}</p>

          <ul className={styles.facts}>
            {t.aboutPage.facts.map((fact) => (
              <li key={fact.label} className={styles.fact}>
                <span className={styles.factValue}>{fact.value}</span>
                <span className={styles.factLabel}>{fact.label}</span>
              </li>
            ))}
          </ul>

          <Link href="/services" className={styles.primaryBtn}>
            <span>{t.aboutPage.exploreButton}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
