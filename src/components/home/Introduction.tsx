"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LotusDividerIcon } from "@/components/common/SacredMotifs";
import styles from "./HomeSections.module.css";

export default function Introduction() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <div className={styles.introGrid}>
          <div className={styles.introText}>
            <span className="eyebrow">
              <LotusDividerIcon size={16} />
              <span>{t.intro.eyebrow}</span>
            </span>
            <h2 className="section-title">{t.intro.heading}</h2>
            <p>{t.intro.p1}</p>
            <p>{t.intro.p2}</p>
            <Link href="/about" className="btn btn-outline">
              <span>{t.intro.learnMore}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.introImageWrap}>
            <Image
              src="/images/puja-kalash.jpg"
              alt="Traditional Indian Puja arrangement with brass Kalash, lotus, and lit diya"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              className={styles.introImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
