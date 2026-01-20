"use client";

import styles from "./HeroSection.module.css";

const HeroSection = () => {
  return (
    <>
      <section id="home" className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h2>Portable Solar Power Stations Built for Off-Grid Africa</h2>
          <div className={styles.heroButtons}>
            <button
              onClick={() => {
                window.open("https://bit.ly/eonpowerenergy", "_blank", "noopener,noreferrer");
              }}
            >
              JOIN WAITLIST
            </button>
            <div className={styles.heroDivider} />
            <div className={styles.heroBottomText}>
              <p>
                Stay informed and engaged.{" "}
                <span>
                  <a href="https://x.com/eonpowerenergy" target="_blank" rel="noopener noreferrer">
                    Follow us on X
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.heroFooter}>
        <p>Be among the first to pilot our portable solar packs, receive launch updates, and shape the future of clean energy access.</p>

        <p>
          <a href="https://bit.ly/eonpowerenergy" target="_blank" rel="noopener noreferrer">
            Join our waitlist
          </a>
        </p>
      </div>
    </>
  );
};

export default HeroSection;
