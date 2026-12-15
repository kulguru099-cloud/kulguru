"use client";

import React from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CATEGORIES } from "@/data/categories";
import CategoryIcon from "@/components/common/CategoryIcon";
import styles from "./Navbar.module.css";

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  pathname,
  onClose,
}: MobileMenuProps) {
  const { lang, t } = useLanguage();

  if (!isOpen) return null;

  const linkClass = (href: string) => {
    const active =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`;
  };

  return (
    <nav className={styles.mobileMenu} aria-label="Mobile Navigation">
      <Link href="/" onClick={onClose} className={linkClass("/")}>
        {t.nav.home}
      </Link>
      <Link href="/about" onClick={onClose} className={linkClass("/about")}>
        {t.nav.about}
      </Link>
      <Link
        href="/services"
        onClick={onClose}
        className={linkClass("/services")}
      >
        {t.nav.services}
      </Link>
      <ul className={styles.mobileSubList}>
        {CATEGORIES.map((category) => (
          <li key={category.id}>
            <Link
              href={`/services?category=${category.id}`}
              onClick={onClose}
              className={styles.mobileSubLink}
            >
              <CategoryIcon
                category={category.id}
                size={24}
                idSuffix="-mnav"
              />
              <span>{lang === "hi" ? category.nameHi : category.nameEn}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        onClick={onClose}
        className={linkClass("/contact")}
      >
        {t.nav.contact}
      </Link>
      <Link
        href="/book"
        onClick={onClose}
        className={`btn btn-primary ${styles.mobileBookBtn}`}
      >
        <CalendarDays size={18} aria-hidden="true" />
        {t.nav.bookNow}
      </Link>
    </nav>
  );
}
