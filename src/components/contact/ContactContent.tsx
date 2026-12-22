"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Building2,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { BUSINESS_INFO } from "@/lib/constants";
import styles from "./ContactContent.module.css";

export default function ContactContent() {
  const { lang, t } = useLanguage();
  const fullAddress =
    lang === "hi" ? BUSINESS_INFO.addressHi : BUSINESS_INFO.addressEn;

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t.contactPage.eyebrow}</span>
          <h1>{t.contactPage.title}</h1>
          <p>{t.contactPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.cardsGrid}>
            <div className={styles.card}>
              <div className={styles.iconBox}>
                <Building2 size={22} aria-hidden="true" />
              </div>
              <div className={styles.cardLabel}>
                {t.contactPage.businessNameLabel}
              </div>
              <div className={styles.cardValue}>
                {BUSINESS_INFO.name} –{" "}
                {lang === "hi"
                  ? BUSINESS_INFO.taglineHi
                  : BUSINESS_INFO.taglineEn}
              </div>
              <p className={styles.cardSubtext}>
                {lang === "hi"
                  ? "भुवाणा, उदयपुर, राजस्थान"
                  : "Bhuwana, Udaipur, Rajasthan"}
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.iconBox}>
                <Phone size={22} aria-hidden="true" />
              </div>
              <div className={styles.cardLabel}>
                {t.contactPage.phoneLabel}
              </div>
              <div className={styles.cardValue}>+91 {BUSINESS_INFO.phone}</div>
              <div className={styles.cardAction}>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>{t.contactPage.callNow}</span>
                </a>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.iconBox}>
                <MessageCircle size={22} aria-hidden="true" />
              </div>
              <div className={styles.cardLabel}>
                {t.contactPage.whatsappLabel}
              </div>
              <div className={styles.cardValue}>+91 {BUSINESS_INFO.phone}</div>
              <div className={styles.cardAction}>
                <a
                  href={buildGeneralWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ width: "100%" }}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{t.contactPage.chatWhatsApp}</span>
                </a>
              </div>
            </div>
          </div>

          <div className={styles.locationCard}>
            <div>
              <div className={styles.addressHeader}>
                <MapPin
                  size={20}
                  style={{ color: "var(--saffron)" }}
                  aria-hidden="true"
                />
                <span className={styles.cardLabel}>
                  {t.contactPage.addressLabel}
                </span>
              </div>

              <h2 className={styles.addressTitle}>
                {t.contactPage.locationHeading}
              </h2>
              <p className={styles.addressText}>{fullAddress}</p>
              <p className={styles.noteText}>
                {t.contactPage.availabilityNote}
              </p>
            </div>

            <div className={styles.bookingBox}>
              <h3 className={styles.bookingBoxTitle}>
                {t.bookingPage.eyebrow}
              </h3>
              <p className={styles.bookingBoxDesc}>
                {t.bookingPage.subtitle}
              </p>
              <Link href="/book" className="btn btn-maroon">
                <CalendarCheck size={17} aria-hidden="true" />
                <span>{t.contactPage.bookEnquiry}</span>
              </Link>
              <Link href="/services" className="btn btn-outline">
                <span>{t.hero.exploreServices}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
