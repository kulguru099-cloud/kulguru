"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ArrowRight } from "lucide-react";
import { ServiceItem } from "@/types";
import { getCategoryById } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { buildServiceWhatsAppUrl, formatPrice } from "@/lib/whatsapp";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  service: ServiceItem;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const { lang, t } = useLanguage();
  const category = getCategoryById(service.category);

  const title = lang === "hi" ? service.nameHi : service.nameEn;
  const description =
    lang === "hi" ? service.descriptionHi : service.descriptionEn;
  const categoryLabel = category
    ? lang === "hi"
      ? category.nameHi
      : category.nameEn
    : "";
  const priceText = formatPrice(service.price, lang);
  const whatsappHref = buildServiceWhatsAppUrl(lang === "hi" ? service.nameHi : service.nameEn, lang);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={service.image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
        {categoryLabel && (
          <span className={styles.categoryBadge}>{categoryLabel}</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>

        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>
            {lang === "hi" ? "दक्षिणा / शुल्क" : "Dakshina / Fee"}
          </span>
          <span className={styles.priceValue}>{priceText}</span>
        </div>

        <div className={styles.actions}>
          <Link
            href={`/services/${service.slug}`}
            className={`btn btn-outline ${styles.actionBtn}`}
          >
            <span>{t.servicesPage.viewDetails}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-whatsapp ${styles.actionBtn}`}
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>{t.servicesPage.enquireWhatsApp}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
