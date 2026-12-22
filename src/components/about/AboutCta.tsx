"use client";

import React from "react";
import Link from "next/link";
import { ClipboardList, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { BUSINESS_INFO } from "@/lib/constants";
import {
  LotusOrnament,
  MandalaWatermark,
  WhatsAppIcon,
} from "@/components/common/SacredMotifs";
import styles from "./About.module.css";

export default function AboutCta() {
  const { lang, t } = useLanguage();

  return (
    <section className={styles.ctaSection} aria-labelledby="about-cta-title">
      <div className="container">
        <div className={styles.cta}>
          <MandalaWatermark className={styles.ctaMandala} />

          <div className={styles.ctaText}>
            <span className={styles.eyebrowLight}>
              <LotusOrnament size={22} />
              {t.aboutPage.ctaEyebrow}
            </span>
            <h2 id="about-cta-title" className={styles.h2Light}>
              {t.aboutPage.ctaHeading}
            </h2>
            <p className={styles.leadLight}>{t.aboutPage.ctaDesc}</p>

            <div className={styles.ctaActions}>
              <a
                href={buildGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waBtn}
              >
                <WhatsAppIcon size={20} />
                <span>{t.aboutPage.ctaButton}</span>
              </a>
              <Link href="/book" className={styles.lightBtn}>
                <ClipboardList size={18} aria-hidden="true" />
                <span>{t.aboutPage.bookButton}</span>
              </Link>
            </div>
          </div>

          <div className={styles.ctaCard}>
            <a href={BUSINESS_INFO.phoneHref} className={styles.ctaRow}>
              <span className={styles.ctaIcon}>
                <Phone size={18} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.ctaRowLabel}>
                  {t.aboutPage.callButton}
                </span>
                <span className={styles.ctaRowValue}>{BUSINESS_INFO.phone}</span>
              </span>
            </a>
            <div className={styles.ctaRow}>
              <span className={styles.ctaIcon}>
                <MapPin size={18} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.ctaRowLabel}>
                  {t.aboutPage.addressLabel}
                </span>
                <span className={styles.ctaRowAddress}>
                  {lang === "hi"
                    ? BUSINESS_INFO.shortAddressHi
                    : BUSINESS_INFO.shortAddressEn}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
