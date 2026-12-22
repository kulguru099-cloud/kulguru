"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CalendarCheck, MessageCircle } from "lucide-react";
import { ServiceItem } from "@/types";
import { getCategoryById } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { buildServiceWhatsAppUrl, formatPrice } from "@/lib/whatsapp";
import ServiceCard from "./ServiceCard";
import styles from "./ServiceDetailView.module.css";

interface ServiceDetailViewProps {
  service: ServiceItem;
  relatedServices: ServiceItem[];
}

export default function ServiceDetailView({
  service,
  relatedServices,
}: ServiceDetailViewProps) {
  const { lang, t } = useLanguage();
  const category = getCategoryById(service.category);

  const primaryTitle = lang === "hi" ? service.nameHi : service.nameEn;
  const secondaryTitle = lang === "hi" ? service.nameEn : service.nameHi;
  const categoryName = category
    ? lang === "hi"
      ? category.nameHi
      : category.nameEn
    : "";
  const priceText = formatPrice(service.price, lang);
  const whatsappUrl = buildServiceWhatsAppUrl(lang === "hi" ? service.nameHi : service.nameEn, lang);

  return (
    <>
      <section className="section">
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/services" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t.serviceDetail.backToServices}</span>
            </Link>
          </div>

          <div className={styles.detailGrid}>
            <div className={styles.imageBox}>
              <Image
                src={service.image}
                alt={primaryTitle}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 45vw"
                className={styles.image}
              />
            </div>

            <div className={styles.infoCard}>
              {categoryName && (
                <Link
                  href={`/services?category=${service.category}`}
                  className={styles.categoryTag}
                >
                  {t.serviceDetail.categoryLabel}: {categoryName}
                </Link>
              )}

              <h1 className={styles.title}>{primaryTitle}</h1>
              <p className={styles.altTitle}>{secondaryTitle}</p>

              <div className={styles.priceBox}>
                <span className={styles.priceLabel}>
                  {t.serviceDetail.priceLabel}
                </span>
                <span className={styles.priceValue}>{priceText}</span>
              </div>

              <div className={styles.ctaRow}>
                <Link
                  href={`/book?service=${service.slug}`}
                  className="btn btn-primary"
                >
                  <CalendarCheck size={18} aria-hidden="true" />
                  <span>{t.serviceDetail.bookService}</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{t.serviceDetail.enquireWhatsApp}</span>
                </a>
              </div>

              <p className={styles.note}>{t.serviceDetail.enquiryNote}</p>
            </div>
          </div>

          <div className={styles.descSection}>
            <div className={styles.descBox}>
              <h2>{t.serviceDetail.englishDescLabel}</h2>
              <p>{service.descriptionEn}</p>
            </div>

            <div className={styles.descBox}>
              <h2>{t.serviceDetail.hindiDescLabel}</h2>
              <p>{service.descriptionHi}</p>
            </div>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{t.serviceDetail.relatedHeading}</h2>
            </div>

            <div className={styles.relatedGrid}>
              {relatedServices.map((rel) => (
                <ServiceCard key={rel.id} service={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
