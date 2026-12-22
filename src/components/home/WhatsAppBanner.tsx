"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./HomeSections.module.css";

export default function WhatsAppBanner() {
  const { lang, t } = useLanguage();

  return (
    <section className="section" style={{ paddingTop: 12 }}>
      <div className="container">
        <div className={styles.ctaBanner}>
          <h2>{t.whatsappBanner.heading}</h2>
          <p>{t.whatsappBanner.description}</p>
          <a
            href={buildGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={19} aria-hidden="true" />
            <span>{t.whatsappBanner.button}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
