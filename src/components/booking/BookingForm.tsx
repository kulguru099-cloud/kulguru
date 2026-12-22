"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, Info, Phone, ExternalLink } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS_INFO } from "@/lib/constants";
import {
  buildBookingWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  formatPrice,
} from "@/lib/whatsapp";
import styles from "./BookingForm.module.css";

interface FormErrors {
  fullName?: string;
  mobile?: string;
  serviceSlug?: string;
  preferredDate?: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  const normalized = cleaned.replace(/^(\+91|91|0)/, "");
  return /^[6-9]\d{9}$/.test(normalized);
}

export default function BookingForm() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();

  const today = useMemo(() => getTodayDateString(), []);
  const queryService = searchParams.get("service") || "";

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(
    null
  );
  const serviceSlug =
    selectedServiceSlug ?? (getServiceBySlug(queryService)?.slug || "");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = t.bookingPage.errors.fullNameRequired;
    }

    if (!mobile.trim()) {
      nextErrors.mobile = t.bookingPage.errors.mobileRequired;
    } else if (!isValidIndianMobile(mobile)) {
      nextErrors.mobile = t.bookingPage.errors.mobileInvalid;
    }

    if (!serviceSlug) {
      nextErrors.serviceSlug = t.bookingPage.errors.serviceRequired;
    }

    if (preferredDate && preferredDate < today) {
      nextErrors.preferredDate = t.bookingPage.errors.pastDate;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selected = getServiceBySlug(serviceSlug);
    const serviceDisplayName = selected
      ? `${lang === "hi" ? selected.nameHi : selected.nameEn} (${formatPrice(selected.price, lang)})`
      : serviceSlug;

    const url = buildBookingWhatsAppUrl({
      fullName,
      mobile,
      serviceName: serviceDisplayName,
      preferredDate,
      preferredTime,
      location,
      message,
    }, lang);

    setGeneratedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t.bookingPage.eyebrow}</span>
          <h1>{t.bookingPage.title}</h1>
          <p>{t.bookingPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.bookingGrid}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className={styles.formCard}
            >
              <p className={styles.requiredNote}>
                {t.bookingPage.requiredNote}
              </p>

              <div className={styles.rowTwo}>
                <div className={styles.field}>
                  <label htmlFor="fullName" className={styles.label}>
                    <span>
                      {t.bookingPage.fullNameLabel}
                      <span className={styles.reqStar}>*</span>
                    </span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder={t.bookingPage.fullNamePlaceholder}
                    className={`${styles.input} ${
                      errors.fullName ? styles.inputError : ""
                    }`}
                  />
                  {errors.fullName && (
                    <p className={styles.errorMsg} role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="mobile" className={styles.label}>
                    <span>
                      {t.bookingPage.mobileLabel}
                      <span className={styles.reqStar}>*</span>
                    </span>
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    inputMode="tel"
                    required
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      if (errors.mobile) {
                        setErrors((prev) => ({ ...prev, mobile: undefined }));
                      }
                    }}
                    placeholder={t.bookingPage.mobilePlaceholder}
                    className={`${styles.input} ${
                      errors.mobile ? styles.inputError : ""
                    }`}
                  />
                  {errors.mobile && (
                    <p className={styles.errorMsg} role="alert">
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="serviceSlug" className={styles.label}>
                  <span>
                    {t.bookingPage.serviceLabel}
                    <span className={styles.reqStar}>*</span>
                  </span>
                </label>
                <select
                  id="serviceSlug"
                  required
                  value={serviceSlug}
                  onChange={(e) => {
                    setSelectedServiceSlug(e.target.value);
                    if (errors.serviceSlug) {
                      setErrors((prev) => ({
                        ...prev,
                        serviceSlug: undefined,
                      }));
                    }
                  }}
                  className={`${styles.select} ${
                    errors.serviceSlug ? styles.inputError : ""
                  }`}
                >
                  <option value="">{t.bookingPage.servicePlaceholder}</option>
                  {CATEGORIES.map((category) => {
                    const catServices = SERVICES.filter(
                      (s) => s.category === category.id
                    );
                    const catLabel =
                      lang === "hi" ? category.nameHi : category.nameEn;

                    return (
                      <optgroup key={category.id} label={catLabel}>
                        {catServices.map((s) => (
                          <option key={s.id} value={s.slug}>
                            {lang === "hi" ? s.nameHi : s.nameEn} —{" "}
                            {formatPrice(s.price, lang)}
                          </option>
                        ))}
                      </optgroup>
                    );
                  })}
                </select>
                {errors.serviceSlug && (
                  <p className={styles.errorMsg} role="alert">
                    {errors.serviceSlug}
                  </p>
                )}
              </div>

              <div className={styles.rowTwo}>
                <div className={styles.field}>
                  <label htmlFor="preferredDate" className={styles.label}>
                    <span>{t.bookingPage.dateLabel}</span>
                    <span className={styles.optionalTag}>
                      {t.bookingPage.optional}
                    </span>
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={today}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      if (errors.preferredDate) {
                        setErrors((prev) => ({
                          ...prev,
                          preferredDate: undefined,
                        }));
                      }
                    }}
                    className={`${styles.input} ${
                      errors.preferredDate ? styles.inputError : ""
                    }`}
                  />
                  {errors.preferredDate && (
                    <p className={styles.errorMsg} role="alert">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="preferredTime" className={styles.label}>
                    <span>{t.bookingPage.timeLabel}</span>
                    <span className={styles.optionalTag}>
                      {t.bookingPage.optional}
                    </span>
                  </label>
                  <input
                    id="preferredTime"
                    type="time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="location" className={styles.label}>
                  <span>{t.bookingPage.locationLabel}</span>
                  <span className={styles.optionalTag}>
                    {t.bookingPage.optional}
                  </span>
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t.bookingPage.locationPlaceholder}
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>
                  <span>{t.bookingPage.messageLabel}</span>
                  <span className={styles.optionalTag}>
                    {t.bookingPage.optional}
                  </span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.bookingPage.messagePlaceholder}
                  className={styles.textarea}
                />
              </div>

              <button
                type="submit"
                className={`btn btn-whatsapp ${styles.submitBtn}`}
              >
                <MessageCircle size={19} aria-hidden="true" />
                <span>{t.bookingPage.submitBtn}</span>
              </button>

              <p className={styles.helperNote}>{t.bookingPage.whatsappNote}</p>

              {generatedUrl && (
                <div className={styles.redirectBanner} role="status">
                  <span>{t.bookingPage.redirectNotice}</span>
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.fallbackLink}
                  >
                    WhatsApp <ExternalLink size={13} style={{ display: "inline" }} />
                  </a>
                </div>
              )}
            </form>

            <aside className={styles.infoCard}>
              <h2 className={styles.infoTitle}>{t.bookingPage.infoTitle}</h2>
              <ul className={styles.infoList}>
                {t.bookingPage.infoPoints.map((point) => (
                  <li key={point}>
                    <Info
                      size={18}
                      className={styles.infoIcon}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.directBox}>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className={styles.directPhone}
                >
                  <Phone size={17} aria-hidden="true" />
                  <span>+91 {BUSINESS_INFO.phone}</span>
                </a>
                <a
                  href={buildGeneralWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ width: "100%" }}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>WhatsApp: {BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
