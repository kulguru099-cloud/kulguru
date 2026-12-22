"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { BUSINESS_INFO } from "@/lib/constants";
import styles from "./HomeSections.module.css";

export default function ContactPreview() {
  const { lang, t } = useLanguage();

  return (
    <section className="section section-cream">
      <div className="container">
        <div className={styles.contactCard}>
          <div>
            <span className="eyebrow">{t.contactPreview.eyebrow}</span>
            <h2 className="section-title" style={{ marginBottom: 8 }}>
              {t.contactPreview.heading}
            </h2>

            <div className={styles.contactInfoGrid}>
              <div className={styles.contactItem}>
                <Phone
                  size={20}
                  className={styles.contactIcon}
                  aria-hidden="true"
                />
                <div>
                  <div className={styles.contactLabel}>
                    {t.contactPreview.phoneLabel}
                  </div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className={styles.contactValue}
                  >
                    +91 {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <MapPin
                  size={20}
                  className={styles.contactIcon}
                  aria-hidden="true"
                />
                <div>
                  <div className={styles.contactLabel}>
                    {t.contactPreview.addressLabel}
                  </div>
                  <p className={styles.contactValue}>
                    {lang === "hi"
                      ? BUSINESS_INFO.shortAddressHi
                      : BUSINESS_INFO.shortAddressEn}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactActions}>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn-primary">
              <Phone size={17} aria-hidden="true" />
              <span>
                {t.contactPreview.callNow}: {BUSINESS_INFO.phone}
              </span>
            </a>
            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>{t.contactPreview.chatWhatsApp}</span>
            </a>
            <Link href="/contact" className="btn btn-outline">
              <span>{t.contactPreview.contactPage}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
