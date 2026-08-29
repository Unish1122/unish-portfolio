"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import styles from "./MobileNav.module.css";
import { identity } from "@/data/content";
import { NAV_LINKS } from "@/data/nav";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    // Move focus into the panel when it opens
    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className={styles.wrap}>
      <button
        ref={toggleBtnRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.bars} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      {open && (
        <div className={styles.overlay}>
          <div
            id={panelId}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className={styles.panelHead}>
              <span className={styles.panelTitle}>Menu</span>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.closeBtn}
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <nav aria-label="Primary" className={styles.nav}>
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={styles.link}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className={styles.panelFooter}>
              <Link href="/recruiter" className={styles.footerLink} onClick={() => setOpen(false)}>
                Recruiter mode
              </Link>
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                GitHub
              </a>
              <a
                href="#contact"
                className={styles.footerCta}
                onClick={() => setOpen(false)}
              >
                Resume &amp; Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
