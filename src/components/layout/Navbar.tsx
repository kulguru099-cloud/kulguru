"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, CalendarDays } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS_INFO } from "@/lib/constants";
import { CATEGORIES } from "@/data/categories";
import { KulguruEmblem } from "@/components/common/SacredMotifs";
import CategoryIcon from "@/components/common/CategoryIcon";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navLinkClass = (href: string) =>
    `${styles.navLink} ${isActive(href) ? styles.navLinkActive : ""}`;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="KULGURU Home">
          <span className={styles.emblem}>
            <KulguruEmblem size={64} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{BUSINESS_INFO.name}</span>
            <span className={styles.brandTagline}>
              {lang === "hi" ? BUSINESS_INFO.taglineHi : BUSINESS_INFO.taglineEn}
            </span>
          </span>
        </Link>

        <nav className={styles.navLinks} aria-label="Primary Navigation">
          <Link href="/" className={navLinkClass("/")}>
            {t.nav.home}
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            {t.nav.about}
          </Link>

          <div className={styles.dropdown}>
            <Link
              href="/services"
              className={navLinkClass("/services")}
              aria-haspopup="true"
            >
              {t.nav.services}
              <ChevronDown size={16} aria-hidden="true" className={styles.chevron} />
            </Link>
            <div className={styles.dropdownPanel}>
              <ul className={styles.dropdownList}>
                <li>
                  <Link href="/services" className={styles.dropdownAll}>
                    {t.nav.allServices}
                  </Link>
                </li>
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/services?category=${category.id}`}
                      className={styles.dropdownItem}
                    >
                      <CategoryIcon
                        category={category.id}
                        size={30}
                        idSuffix="-nav"
                      />
                      <span className={styles.dropdownText}>
                        <span className={styles.dropdownName}>
                          {lang === "hi" ? category.nameHi : category.nameEn}
                        </span>
                        <span className={styles.dropdownTagline}>
                          {lang === "hi" ? category.taglineHi : category.taglineEn}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link href="/contact" className={navLinkClass("/contact")}>
            {t.nav.contact}
          </Link>
        </nav>

        <div className={styles.actions}>
          <div
            className={styles.langSwitch}
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`${styles.langBtn} ${
                lang === "en" ? styles.langBtnActive : ""
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`${styles.langBtn} ${
                lang === "hi" ? styles.langBtnActive : ""
              }`}
              aria-pressed={lang === "hi"}
            >
              हिन्दी
            </button>
          </div>

          <Link href="/book" className={styles.bookBtn}>
            <CalendarDays size={19} aria-hidden="true" />
            <span>{t.nav.bookNow}</span>
          </Link>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileOpen}
        pathname={pathname}
        onClose={() => setOpenForPath(null)}
      />
    </header>
  );
}
