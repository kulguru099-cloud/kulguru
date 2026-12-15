"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, RotateCcw } from "lucide-react";
import { SERVICES } from "@/data/services";
import { CATEGORIES, getCategoryById } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryId } from "@/types";
import ServiceCard from "./ServiceCard";
import styles from "./ServicesCatalog.module.css";

export default function ServicesCatalog() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramCat = searchParams.get("category");
  const selectedCategory =
    paramCat && CATEGORIES.some((c) => c.id === paramCat) ? paramCat : "all";
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === "all") {
      router.replace("/services", { scroll: false });
    } else {
      router.replace(`/services?category=${categoryId}`, { scroll: false });
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    handleCategoryChange("all");
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === "all" || service.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      const cat = getCategoryById(service.category);
      const catEn = cat ? cat.nameEn.toLowerCase() : "";
      const catHi = cat ? cat.nameHi.toLowerCase() : "";

      return (
        service.nameEn.toLowerCase().includes(q) ||
        service.nameHi.toLowerCase().includes(q) ||
        catEn.includes(q) ||
        catHi.includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== "all" || searchQuery.trim().length > 0;

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t.servicesPage.eyebrow}</span>
          <h1>{t.servicesPage.title}</h1>
          <p>{t.servicesPage.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.controls}>
            <div className={styles.searchRow}>
              <Search
                size={18}
                className={styles.searchIcon}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.servicesPage.searchPlaceholder}
                aria-label={t.servicesPage.searchPlaceholder}
                className={styles.searchInput}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className={styles.clearInputBtn}
                  aria-label={t.servicesPage.clearFilters}
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div
              className={styles.filterScroll}
              role="group"
              aria-label="Service Categories"
            >
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`${styles.filterBtn} ${
                  selectedCategory === "all" ? styles.filterBtnActive : ""
                }`}
              >
                {t.servicesPage.allCategories} ({SERVICES.length})
              </button>

              {CATEGORIES.map((cat) => {
                const count = SERVICES.filter(
                  (s) => s.category === (cat.id as CategoryId)
                ).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`${styles.filterBtn} ${
                      selectedCategory === cat.id ? styles.filterBtnActive : ""
                    }`}
                  >
                    {lang === "hi" ? cat.nameHi : cat.nameEn} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.metaRow}>
            <p className={styles.countText}>
              {t.servicesPage.showingCount} {filteredServices.length}{" "}
              {t.servicesPage.servicesWord}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="btn btn-outline"
                style={{ padding: "8px 14px", fontSize: "0.86rem" }}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>{t.servicesPage.clearFilters}</span>
              </button>
            )}
          </div>

          {filteredServices.length === 0 ? (
            <div className={styles.emptyState}>
              <Search size={36} className={styles.emptyIcon} aria-hidden="true" />
              <h2>{t.servicesPage.emptyTitle}</h2>
              <p>{t.servicesPage.emptyDesc}</p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="btn btn-primary"
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>{t.servicesPage.clearFilters}</span>
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
