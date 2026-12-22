"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Coins,
  ShieldCheck,
} from "lucide-react";
import { getFeaturedServices } from "@/data/services";
import { getCategoryById } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { buildServiceWhatsAppUrl, formatPrice } from "@/lib/whatsapp";
import {
  LotusFlower,
  LotusOrnament,
  TempleBell,
  TempleSilhouette,
  WhatsAppIcon,
} from "@/components/common/SacredMotifs";
import CategoryIcon from "@/components/common/CategoryIcon";
import { ServiceItem } from "@/types";
import styles from "./FeaturedServices.module.css";

function FeaturedCard({ service }: { service: ServiceItem }) {
  const { lang, t } = useLanguage();
  const category = getCategoryById(service.category);
  const title = lang === "hi" ? service.nameHi : service.nameEn;
  const description =
    lang === "hi" ? service.descriptionHi : service.descriptionEn;
  const categoryName = category
    ? lang === "hi"
      ? category.nameHi
      : category.nameEn
    : "";

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={service.image}
          alt={title}
          fill
          sizes="(min-width: 1180px) 380px, (min-width: 768px) 48vw, 86vw"
          className={styles.image}
        />
        {categoryName && (
          <span className={styles.pill}>
            <span className={styles.pillOm} aria-hidden="true">
              ॐ
            </span>
            {categoryName}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link href={`/services/${service.slug}`}>{title}</Link>
        </h3>
        <p className={styles.desc}>{description}</p>

        <div className={styles.divider} aria-hidden="true">
          <LotusOrnament size={20} />
        </div>

        <div className={styles.price}>
          <span className={styles.feeLabel}>
            <Coins size={17} aria-hidden="true" />
            {t.featured.feeLabel}
          </span>
          <span
            className={`${styles.feeValue} ${
              service.price === null ? styles.feeValueText : ""
            }`}
          >
            {formatPrice(service.price, lang)}
          </span>
        </div>

        <div className={styles.actions}>
          <Link
            href={`/services/${service.slug}`}
            className={styles.detailsBtn}
            aria-label={`${t.featured.viewDetails}: ${title}`}
          >
            <span>{t.featured.viewDetails}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={buildServiceWhatsAppUrl(lang === "hi" ? service.nameHi : service.nameEn, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
            aria-label={`${t.featured.enquireWhatsApp}: ${title}`}
          >
            <WhatsAppIcon size={17} />
            <span>{t.featured.enquireWhatsApp}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

const HIGHLIGHT_ICONS = [
  <LotusOrnament key="lotus" size={34} />,
  <ShieldCheck key="shield" size={28} aria-hidden="true" />,
  <WhatsAppIcon key="wa" size={28} />,
  <CategoryIcon key="diya" category="shanti-nivaran" size={34} idSuffix="-hl" />,
];

export default function FeaturedServices() {
  const { t } = useLanguage();
  const featured = getFeaturedServices();
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    el.addEventListener("scroll", updateArrows, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateArrows);
    };
  }, [updateArrows]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * (first.offsetWidth + gap),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section className={styles.section} aria-labelledby="featured-title">
      {/* Decorative backdrop */}
      <TempleSilhouette className={`${styles.temple} ${styles.templeLeft}`} />
      <TempleSilhouette className={`${styles.temple} ${styles.templeRight}`} />
      <TempleBell className={`${styles.bell} ${styles.bellL1}`} />
      <TempleBell className={`${styles.bell} ${styles.bellL2}`} />
      <TempleBell className={`${styles.bell} ${styles.bellR1}`} />
      <TempleBell className={`${styles.bell} ${styles.bellR2}`} />
      <LotusFlower className={styles.cornerLotus} />

      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <div className={styles.badgeRow}>
            <span className={styles.badgeLine} aria-hidden="true" />
            <span className={styles.badge}>
              <LotusOrnament size={24} />
              <span>{t.featured.eyebrow}</span>
            </span>
            <span
              className={`${styles.badgeLine} ${styles.badgeLineRight}`}
              aria-hidden="true"
            />
          </div>
          <h2 id="featured-title" className={styles.heading}>
            {t.featured.heading}
          </h2>
          <p className={styles.subtitle}>{t.featured.subtitle}</p>
          <div className={styles.headDivider} aria-hidden="true">
            <LotusOrnament size={30} />
          </div>
        </header>

        <div className={styles.carousel}>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowPrev}`}
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label={t.featured.prev}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <ul className={styles.track} ref={trackRef}>
            {featured.map((service) => (
              <li key={service.id} className={styles.slide}>
                <FeaturedCard service={service} />
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label={t.featured.next}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <ul className={styles.highlights}>
          {t.featured.highlights.map((label, i) => (
            <li key={label} className={styles.highlight}>
              <span className={styles.highlightIcon}>{HIGHLIGHT_ICONS[i]}</span>
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <div className={styles.viewAllWrap}>
          <Link href="/services" className={styles.viewAll}>
            <span>{t.featured.viewAll}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
