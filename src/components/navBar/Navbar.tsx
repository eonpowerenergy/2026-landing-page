"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div
        onClick={() => window.location.reload()}
        style={{ cursor: "pointer" }}
        title="Refresh Page"
      >
        <Image
          src={"/images/eon_logo.svg"}
          alt="Eon Power Logo"
          width={120}
          height={47}
          priority={true}
        />
      </div>

      {/* Desktop Navigation */}
      <div className={styles.desktopNav}>
        <ul className={styles.navbarLinks}>
          <li>
            <a href="#home">HOME</a>
          </li>
          <li>
            <a href="#how-it-works">HOW IT WORKS</a>
          </li>
          <li>
            <a href="#faq">FAQS</a>
          </li>
        </ul>
      </div>

      <button className={`${styles.navbarButton} ${styles.desktopButton}`}
        onClick={() => {
          window.open("https://linktr.ee/eonpowerenergy", "_blank", "noopener,noreferrer");
        }}
      >Learn more</button>

      {/* Hamburger Menu Button */}
      <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
        <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen1 : ""}`}></span>
        <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen2 : ""}`}></span>
        <span className={`${styles.hamburgerLine} ${isMenuOpen ? styles.hamburgerLineOpen3 : ""}`}></span>
      </button>

      {/* Mobile Dropdown Menu */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}>
        <ul className={styles.mobileNavLinks}>
          <li onClick={toggleMenu}>
            <a href="#home">HOME</a>
          </li>
          <li onClick={toggleMenu}>
            <a href="#how-it-works">HOW IT WORKS</a>
          </li>
          <li onClick={toggleMenu}>
            <a href="#faq">FAQS</a>
          </li>
        </ul>
        <button className={styles.mobileButton}
          onClick={() => {
            window.open("https://linktr.ee/eonpowerenergy", "_blank", "noopener,noreferrer");
          }}
        >
          Learn more
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
