"use client";

import React from "react";
import { BUSINESS_INFO } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/common/SacredMotifs";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <div className={styles.floatingWrap}>
      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.floatingBtn}
        aria-label={t.floatingWhatsApp.label}
        title={t.floatingWhatsApp.label}
      >
        <WhatsAppIcon size={26} />
        <span className={styles.label}>{t.floatingWhatsApp.label}</span>
      </a>
    </div>
  );
}
