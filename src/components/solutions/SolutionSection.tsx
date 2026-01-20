"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Solution.module.css";

interface AccordionItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const accordionData: AccordionItem[] = [
  {
    id: 1,
    icon: "/images/solution_icon1.svg",
    title: "Portable solar packs that work out of the box",
    description: "EONPower systems come with compact solar panels and an integrated battery pack for plug-and-play installation. They power lights, phones, refrigerators, and other essentials, no grid required.",
  },
  {
    id: 2,
    icon: "/images/solution_icon2.svg",
    title: "Easy financing & community energy trading",
    description: "With flexible payment plans to lower the access barrier and you can also earn redeemable credits through our app and even trade surplus energy.",
  },
  {
    id: 3,
    icon: "/images/solution_icon3.svg",
    title: "A commitment to sustainable development",
    description: "By replacing generators and kerosene lamps, the EONPower solution reduces carbon emissions, improves health, and unlocks new opportunities for basic education and business growth.",
  },
];

const SolutionSection = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const AUTO_PLAY_DURATION = 10000;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % accordionData.length);
    }, AUTO_PLAY_DURATION);

    return () => clearInterval(timer);
  }, [activeIndex]);

  const toggleAccordion = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className={styles.solutionSection}>
      <div className={styles.solutionContainer}>
        <div className={styles.solutionLeft}>
          <div className={styles.solutionHeader}>
            <h2>Solutions built for</h2>
            <h2 className={styles.solutionHeaderGray}>off-grid communities</h2>
          </div>

          <div className={styles.accordionContainer}>
            {accordionData.map((item, index) => (
              <div key={item.id} className={`${styles.accordionItem} ${activeIndex === index ? styles.accordionItemActive : ""}`}>
                <div className={styles.accordionHeader} onClick={() => toggleAccordion(index)}>
                  <div className={styles.accordionTitle}>
                    {activeIndex === index && (
                      <div className={styles.accordionIcon}>
                        <Image src={item.icon} alt={item.title} width={24} height={24} />
                      </div>
                    )}
                    <h3>{item.title}</h3>
                  </div>
                </div>

                <div className={`${styles.accordionContent} ${activeIndex === index ? styles.accordionContentActive : ""}`}>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.solutionRight}>
          <div className={styles.imageContainer}>
            <Image src="/images/solutions_image.svg" alt="EONPower Solution" width={582} height={100} className={styles.solutionImage} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
