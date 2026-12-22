"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { BUSINESS_INFO } from "@/lib/constants";
import { KulguruEmblem } from "@/components/common/SacredMotifs";
import styles from "./Footer.module.css";

export default function Footer() {
  const { lang, t } = useLanguage();
  const currentYear = 2026;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Link href="/" className={styles.brandRow}>
              <KulguruEmblem size={36} />
              <span className={styles.brandName}>{BUSINESS_INFO.name}</span>
            </Link>
            <p className={styles.brandDesc}>{t.footer.description}</p>
          </div>

          <div>
            <h3 className={styles.colTitle}>{t.footer.quickLinks}</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/" className={styles.footerLink}>
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.footerLink}>
                  {t.footer.allServices}
                </Link>
              </li>
              <li>
                <Link href="/book" className={styles.footerLink}>
                  {t.nav.bookNow}
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{t.footer.contactTitle}</h3>
            <div className={styles.contactItem}>
              <Phone size={17} className={styles.contactIcon} aria-hidden="true" />
              <a href={BUSINESS_INFO.phoneHref} className={styles.footerLink}>
                +91 {BUSINESS_INFO.phone}
              </a>
            </div>
            <div className={styles.contactItem}>
              <MessageCircle
                size={17}
                className={styles.contactIcon}
                aria-hidden="true"
              />
              <a
                href={buildGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                WhatsApp: {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>

          <div>
            <h3 className={styles.colTitle}>{t.footer.addressTitle}</h3>
            <div className={styles.contactItem}>
              <MapPin size={18} className={styles.contactIcon} aria-hidden="true" />
              <span>
                {lang === "hi"
                  ? BUSINESS_INFO.addressHi
                  : BUSINESS_INFO.addressEn}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>
            &copy; {currentYear} {t.footer.rights}
          </p>
          <p>
            {lang === "hi" ? BUSINESS_INFO.taglineHi : BUSINESS_INFO.taglineEn}
          </p>
        </div>
      </div>
    </footer>
  );
}
