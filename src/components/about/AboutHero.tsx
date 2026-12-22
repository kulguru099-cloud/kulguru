"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import {
  LotusOrnament,
  MandalaWatermark,
  TempleBell,
  WhatsAppIcon,
} from "@/components/common/SacredMotifs";
import styles from "./About.module.css";

export default function AboutHero() {
  const { lang, t } = useLanguage();

  return (
    <section className={styles.hero} aria-labelledby="about-title">
      <MandalaWatermark className={styles.heroMandala} />
      <TempleBell className={`${styles.heroBell} ${styles.heroBell1}`} />
      <TempleBell className={`${styles.heroBell} ${styles.heroBell2}`} />

      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">{t.aboutPage.breadcrumbHome}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{t.aboutPage.title}</span>
          </nav>

          <span className={styles.badge}>
            <span className={styles.om} aria-hidden="true">
              ॐ
            </span>
            {t.aboutPage.eyebrow}
            <span className={styles.om} aria-hidden="true">
              ॐ
            </span>
          </span>

          <h1 id="about-title" className={styles.heroTitle}>
            {t.aboutPage.title}
          </h1>

          <p className={styles.altTitle}>
            <span className={styles.flourish} aria-hidden="true" />
            <span>{t.aboutPage.altTitle}</span>
            <span
              className={`${styles.flourish} ${styles.flourishRight}`}
              aria-hidden="true"
            />
          </p>

          <p className={styles.heroSubtitle}>{t.aboutPage.subtitle}</p>

          <div className={styles.heroActions}>
            <Link href="/services" className={styles.primaryBtn}>
              <span>{t.aboutPage.exploreButton}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ghostBtn}
            >
              <WhatsAppIcon size={20} />
              <span>{t.aboutPage.ctaButton}</span>
            </a>
          </div>
        </div>

        <figure className={styles.archWrap}>
          <div className={styles.arch}>
            <Image
              src="/images/hero-havan.jpg"
              alt="Vedic havan kund with sacred fire, kalash and marigold offerings in a temple courtyard"
              fill
              preload
              sizes="(min-width: 960px) 440px, 80vw"
              className={styles.archImage}
            />
          </div>
          <figcaption className={styles.archCaption}>
            <LotusOrnament size={22} />
            <span>{t.aboutPage.archCaption}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
