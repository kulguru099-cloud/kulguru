"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CATEGORIES } from "@/data/categories";
import { SERVICES } from "@/data/services";
import {
  LotusOrnament,
  MandalaWatermark,
} from "@/components/common/SacredMotifs";
import CategoryIcon from "@/components/common/CategoryIcon";
import styles from "./About.module.css";

const COUNTS = SERVICES.reduce<Record<string, number>>((acc, service) => {
  acc[service.category] = (acc[service.category] ?? 0) + 1;
  return acc;
}, {});

export default function AboutCategories() {
  const { lang, t } = useLanguage();

  return (
    <section className={styles.offer} aria-labelledby="about-offer-title">
      <Image
        src="/images/temple-diya.jpg"
        alt=""
        fill
        sizes="100vw"
        className={styles.offerBg}
      />
      <div className={styles.offerOverlay} aria-hidden="true" />
      <MandalaWatermark className={styles.offerMandala} />

      <div className={`container ${styles.offerInner}`}>
        <header className={styles.sectionHead}>
          <span className={styles.eyebrowLight}>
            <LotusOrnament size={22} />
            {t.aboutPage.servicesEyebrow}
          </span>
          <h2 id="about-offer-title" className={styles.h2Light}>
            {t.aboutPage.servicesHeading}
          </h2>
          <p className={styles.leadLight}>{t.aboutPage.servicesP1}</p>
        </header>

        <ul className={styles.offerGrid}>
          {CATEGORIES.map((category) => {
            const name = lang === "hi" ? category.nameHi : category.nameEn;
            const tagline =
              lang === "hi" ? category.taglineHi : category.taglineEn;
            const description =
              lang === "hi" ? category.descriptionHi : category.descriptionEn;

            return (
              <li key={category.id} className={styles.offerItem}>
                <Link
                  href={`/services?category=${category.id}`}
                  className={styles.offerCard}
                >
                  <span className={styles.offerIcon}>
                    <CategoryIcon
                      category={category.id}
                      size={48}
                      idSuffix="-about"
                    />
                  </span>
                  <h3 className={styles.offerName}>{name}</h3>
                  <span className={styles.offerTagline}>{tagline}</span>
                  <p className={styles.offerDesc}>{description}</p>
                  <span className={styles.offerFoot}>
                    <span className={styles.offerCount}>
                      {COUNTS[category.id] ?? 0} {t.aboutPage.servicesCountLabel}
                    </span>
                    <span className={styles.offerLink}>
                      {t.aboutPage.viewCategory}
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
