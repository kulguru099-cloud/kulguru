"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import {
  MandalaWatermark,
  WhatsAppIcon,
} from "@/components/common/SacredMotifs";
import HeroCategories from "./Categories";
import styles from "./Hero.module.css";

const SLIDES = [
  {
    src: "/images/hero-havan.jpg",
    alt: "Sacred Vedic Havan Kund with ritual fire, kalash and marigold offerings in a temple courtyard",
  },
  {
    src: "/images/puja-kalash.jpg",
    alt: "Brass puja kalash with coconut, mango leaves, lotus flowers and a lit diya",
  },
  {
    src: "/images/temple-diya.jpg",
    alt: "Brass diyas and a tall deepa stambha glowing inside a stone temple",
  },
  {
    src: "/images/vedic-yagya.jpg",
    alt: "Copper havan kund with samidha wood, diya, bell and puja samagri",
  },
] as const;

const AUTOPLAY_MS = 6500;

function OmMark() {
  return (
    <span className={styles.om} aria-hidden="true">
      ॐ
    </span>
  );
}

export default function Hero() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: 1 | -1) => {
    setActive((i) => (i + dir + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, go]);

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div
        className={styles.stage}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className={styles.slides}
          role="group"
          aria-roledescription="carousel"
          aria-label={t.hero.carouselLabel}
        >
          {SLIDES.map((slide, i) => (
            <div
              key={slide.src}
              className={`${styles.slide} ${i === active ? styles.slideActive : ""}`}
              aria-hidden={i !== active}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                preload={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
                sizes="(min-width: 900px) 72vw, 100vw"
                className={styles.slideImage}
              />
            </div>
          ))}
        </div>

        <div className={styles.wash} aria-hidden="true" />
        <MandalaWatermark className={styles.mandalaTop} />
        <MandalaWatermark className={styles.mandalaBottom} />

        <div className={`container ${styles.content}`}>
          <div className={styles.badge}>
            <OmMark />
            <span>{t.hero.badge}</span>
            <OmMark />
          </div>

          <h1 id="hero-title" className={styles.title}>
            {t.hero.title}
          </h1>

          <p className={styles.altTitle}>
            <span className={styles.flourish} aria-hidden="true" />
            <span>{t.hero.altTitle}</span>
            <span
              className={`${styles.flourish} ${styles.flourishRight}`}
              aria-hidden="true"
            />
          </p>

          <p className={styles.subtitle}>{t.hero.subtitle}</p>

          <div className={styles.actions}>
            <Link href="/services" className={styles.primaryBtn}>
              <span>{t.hero.exploreServices}</span>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ghostBtn}
            >
              <WhatsAppIcon size={22} />
              <span>{t.hero.bookWhatsApp}</span>
            </a>
          </div>
        </div>

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={() => go(-1)}
          aria-label={t.hero.prevSlide}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={() => go(1)}
          aria-label={t.hero.nextSlide}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>

        <a
          href="#service-categories"
          className={styles.scrollHint}
          aria-label={t.hero.scrollHint}
        >
          <span className={styles.mouse} aria-hidden="true">
            <span className={styles.wheel} />
          </span>
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </div>

      <HeroCategories />
    </section>
  );
}
