"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/common/SacredMotifs";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const { lang, t } = useLanguage();

  return (
    <div className={styles.floatingWrap}>
      <a
        href={buildGeneralWhatsAppUrl(lang)}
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
