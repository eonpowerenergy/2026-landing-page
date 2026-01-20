"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.ctaBanner}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to bring sustainable power to your community?</h2>
          <p className={styles.ctaDescription}>Join our waitlist today and be part of the Eonpower movement..</p>
          <button
            className={styles.ctaButton}
            onClick={() => {
              window.open("https://bit.ly/eonpowerenergy", "_blank", "noopener,noreferrer");
            }}
          >
            JOIN THE WAITLIST
          </button>
        </div>
      </div>

      <div className={styles.footerLinks}>
        <div className={styles.copyright}>©{new Date().getFullYear()} EON Power & Energy. All Right Reserved</div>
        {/* https://resources.eonpower.energy/introducing-eonpower-energies */}
        <div className={styles.legalLinks}>


          <a href="https://resources.eonpower.energy/introducing-eonpower-energies" target="_blank" rel="noopener noreferrer" className={styles.link}>
            Litepaper
          </a>

          <a href="https://resources.eonpower.energy/privacy-policy" target="_blank" rel="noopener noreferrer" className={styles.link}>
            Privacy policy
          </a>

          <a href="https://resources.eonpower.energy/terms-of-use" target="_blank" rel="noopener noreferrer" className={styles.link}>
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
