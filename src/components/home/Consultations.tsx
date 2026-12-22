"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck, Info } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import { buildServiceWhatsAppUrl, formatPrice } from "@/lib/whatsapp";
import {
  LotusOrnament,
  MandalaWatermark,
  WhatsAppIcon,
} from "@/components/common/SacredMotifs";
import CategoryIcon, { PalmIcon } from "@/components/common/CategoryIcon";
import styles from "./Consultations.module.css";

const CONSULTATIONS = SERVICES.filter((s) => s.category === "consultation");

function ConsultationIcon({ slug }: { slug: string }) {
  if (slug.startsWith("palmistry")) return <PalmIcon size={58} idSuffix="-cons" />;
  if (slug.startsWith("vastu"))
    return <CategoryIcon category="vastu" size={58} idSuffix="-cons" />;
  return <CategoryIcon category="consultation" size={58} idSuffix="-cons" />;
}

export default function Consultations() {
  const { lang, t } = useLanguage();

  return (
    <section className={styles.section} aria-labelledby="consultation-title">
      <MandalaWatermark className={`${styles.mandala} ${styles.mandalaLeft}`} />
      <MandalaWatermark className={`${styles.mandala} ${styles.mandalaRight}`} />

      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            <LotusOrnament size={22} />
            {t.consultation.eyebrow}
          </span>
          <h2 id="consultation-title" className={styles.heading}>
            {t.consultation.heading}
          </h2>
          <p className={styles.subtitle}>{t.consultation.subtitle}</p>
        </header>

        <ul className={styles.grid}>
          {CONSULTATIONS.map((service) => {
            const name = lang === "hi" ? service.nameHi : service.nameEn;
            const altName = lang === "hi" ? service.nameEn : service.nameHi;
            const description =
              lang === "hi" ? service.descriptionHi : service.descriptionEn;
            const hasPrice = service.price !== null;

            return (
              <li key={service.id} className={styles.item}>
                <article className={styles.card}>
                  <span className={styles.iconRing}>
                    <ConsultationIcon slug={service.slug} />
                  </span>

                  <h3 className={styles.name}>
                    <Link href={`/services/${service.slug}`}>{name}</Link>
                  </h3>
                  <span className={styles.altName}>{altName}</span>
                  <p className={styles.desc}>{description}</p>

                  <div className={styles.price}>
                    <span className={styles.priceLabel}>
                      {t.consultation.feeLabel}
                    </span>
                    <span
                      className={`${styles.priceValue} ${
                        hasPrice ? "" : styles.priceValueText
                      }`}
                    >
                      {formatPrice(service.price, lang)}
                    </span>
                  </div>

                  <div className={styles.actions}>
                    <Link
                      href={`/book?service=${service.slug}`}
                      className={styles.bookBtn}
                      aria-label={`${t.consultation.bookButton}: ${name}`}
                    >
                      <CalendarCheck size={18} aria-hidden="true" />
                      <span>{t.consultation.bookButton}</span>
                    </Link>
                    <a
                      href={buildServiceWhatsAppUrl(lang === "hi" ? service.nameHi : service.nameEn, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waBtn}
                      aria-label={`${t.consultation.enquireWhatsApp}: ${name}`}
                    >
                      <WhatsAppIcon size={18} />
                      <span>{t.consultation.enquireWhatsApp}</span>
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className={styles.note}>
          <Info size={17} aria-hidden="true" />
          <span>{t.consultation.note}</span>
        </p>
      </div>
    </section>
  );
}
