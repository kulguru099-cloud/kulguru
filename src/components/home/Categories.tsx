"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { LotusOrnament } from "@/components/common/SacredMotifs";
import CategoryIcon from "@/components/common/CategoryIcon";
import styles from "./Hero.module.css";

/**
 * "Our Service Categories" strip rendered at the foot of the hero.
 * Every card comes from src/data/categories.ts and links to the
 * services catalogue with that category pre-selected.
 */
export default function HeroCategories() {
  const { lang, t } = useLanguage();

  return (
    <div id="service-categories" className={styles.categories}>
      <div className="container">
        <div className={styles.catHeader}>
          <div className={styles.catTitleRow}>
            <span className={styles.catLine} aria-hidden="true" />
            <LotusOrnament size={34} className={styles.catLotus} />
            <h2 className={styles.catTitle}>{t.categories.heading}</h2>
            <LotusOrnament size={34} className={styles.catLotus} />
            <span
              className={`${styles.catLine} ${styles.catLineRight}`}
              aria-hidden="true"
            />
          </div>
          <p className={styles.catSubtitle}>{t.categories.subtitle}</p>
        </div>

        <ul className={styles.catGrid}>
          {CATEGORIES.map((category) => {
            const name = lang === "hi" ? category.nameHi : category.nameEn;
            const tagline =
              lang === "hi" ? category.taglineHi : category.taglineEn;
            const description =
              lang === "hi" ? category.descriptionHi : category.descriptionEn;

            return (
              <li key={category.id} className={styles.catItem}>
                <Link
                  href={`/services?category=${category.id}`}
                  className={styles.catCard}
                  title={description}
                >
                  <span className={styles.catIcon}>
                    <CategoryIcon category={category.id} size={66} />
                  </span>
                  <h3 className={styles.catName}>{name}</h3>
                  <span className={styles.catTagline}>{tagline}</span>
                  <span className={styles.catExplore}>
                    <span>{t.categories.explore}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
