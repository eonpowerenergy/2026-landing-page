"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Faq.module.css";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    id: 1,
    question: "How do the portable solar packs work?",
    answer: "Each pack includes solar panels and a built-in battery. They're designed for easy installation and use in remote areas, providing clean and sustainable electricity without any technical expertise.",
  },
  {
    id: 2,
    question: "What makes EONpower different from other providers?",
    answer: "We combine portable solar solutions with blockchain technology and energy generation gamification on a secure platform. Our approach keeps costs low and incentivises our users to generate and consume clean energy.",
  },
  {
    id: 3,
    question: "What do I get by joining the waitlist?",
    answer: "Early access to pilot programmes, product updates, and opportunities to participate in investment or volunteering. You'll also help us tailor our offerings to your community's needs.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <div className={styles.faqLeft}>
          <div>
            <h2 className={styles.faqTitle}>Frequently</h2>
            <h2 className={styles.faqTitle}>Asked Questions</h2>
            <p className={styles.faqSubtitle}>Don't see the answer you're looking for? Get in touch.</p>
          </div>
        </div>

        <div className={styles.faqRight}>
          <div className={styles.accordionContainer}>
            {faqData.map((item, index) => (
              <div key={item.id} className={`${styles.accordionItem} ${openIndex === index ? styles.active : ""}`}>
                <button className={styles.accordionHeader} onClick={() => toggleAccordion(index)} aria-expanded={openIndex === index}>
                  <h3 className={styles.question}>{item.question}</h3>
                  <span className={styles.icon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9L12 15L18 9" stroke="#1D2D2D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div className={styles.accordionContent} style={{ maxHeight: openIndex === index ? "200px" : "0" }}>
                  <p className={styles.answer}>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.illustrationContainer}>
        <Image src="/images/faq.svg" alt="Solar Panel Illustration" fill className={styles.illustration} priority />
      </div>
    </section>
  );
};

export default Faq;
