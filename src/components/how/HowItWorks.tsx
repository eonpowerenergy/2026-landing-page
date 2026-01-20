"use client";

import Image from "next/image";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    number: "01.",
    title: "Tell us about your energy needs",
    description: "Join the EONPower waitlist and share information about your household or business power needs.",
    image: "/images/how_it_works_image1.svg",
    bgColor: "#1D2D2D",
    textColor: "#FFFFFF",
    numberColor: "#02DD71",
  },
  {
    number: "02.",
    title: "Get matched with the right EONpower packs.",
    description: "Our team assesses your needs and recommends the best portable system and payment plan.",
    image: "/images/how_it_works_image2.svg",
    bgColor: "#02DD71",
    textColor: "#1D2D2D",
    numberColor: "#1D2D2D",
  },
  {
    number: "03.",
    title: "Receive and install your EONpower packs.",
    description: "We deliver the pack, it's easy to set it up, and you can start generating power immediately.",
    image: "/images/how_it_works_image3.svg",
    bgColor: "#FFFFFF",
    textColor: "#1D2D2D",
    numberColor: "#02DD71",
  },
  {
    number: "04.",
    title: "Monitor Your Energy Generation and trade Excess energy",
    description: "Use our mobile app to monitor usage and trade energy credits securely.",
    image: "/images/how_it_works_image4.svg",
    bgColor: "#EFEFEF",
    textColor: "#1D2D2D",
    numberColor: "#02DD71",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className={styles.howSection}>
      <div className={styles.header}>
        <h1>EONPower works in</h1>
        <h1 className={styles.highlight}>four simple steps</h1>
      </div>

      <div className={styles.stepsWrapper}>
        <div className={styles.stepsContainer}>
          {steps.map((step, index) => (
            // <div
            //   key={index}
            //   className={styles.stepCard}
            //   style={{
            //     backgroundColor: step.bgColor,
            //     color: step.textColor,
            //     zIndex: index + 1,
            //     top: `calc(60px + ${index * 30}px)`,
            //   }}
            // >
            <div
              key={index}
              className={styles.stepCard}
              style={{
                backgroundColor: step.bgColor,
                color: step.textColor,
                zIndex: index + 1,
                top: `calc(140px + ${index * 30}px)`, // Adjusted from 60px to 100px
              }}
            >
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <span className={styles.stepNumber} style={{ color: step.numberColor }}>
                    {step.number}
                  </span>
                  <h2 className={styles.stepTitle}>{step.title}</h2>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
                <div className={styles.imageContent}>
                  <Image src={step.image} alt={step.title} width={372} height={334} className={styles.stepImage} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <button
          className={styles.waitlistButton}
          onClick={() => {
            window.open("https://bit.ly/eonpowerenergy", "_blank", "noopener,noreferrer");
          }}
        >
          JOIN THE WAITLIST
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;
