"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import styles from "./About.module.css";

const WordHighlight = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const color = useTransform(progress, range, ["#bababa", "#2a2a2a"]);

  return (
    <motion.span style={{ opacity, color }} className={styles.word}>
      {children}{" "}
    </motion.span>
  );
};

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "start 0.2"],
  });

  const text1 = "EONpower delivers portable";
  const text2 = "power stations designed specifically for off-grid Africa. Our solar power solutions provide clean, reliable energy for homes, businesses, and remote communities";
  const text3 = "where access to electricity is limited or unavailable. Built for durability and performance, EONpower helps power a more sustainable future across Africa.";

  const words1 = text1.split(" ");
  const words2 = text2.split(" ");
  const words3 = text3.split(" ");

  const totalWords = words1.length + 1 + words2.length + words3.length; // +1 for the solar pill

  return (
    <section ref={containerRef} className={styles.aboutContainer}>
      <div className={styles.aboutContent}>
        <div className={styles.aboutHeaderText}>
          <div className={styles.wordGroup}>
            {words1.map((word, i) => {
              const start = i / totalWords;
              const end = (i + 1) / totalWords;
              return (
                <WordHighlight key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </WordHighlight>
              );
            })}
          </div>
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [words1.length / totalWords, (words1.length + 1) / totalWords], [0.3, 1]),
            }}
            className={styles.aboutSolar}
          >
            <p>solar</p>
            <Image src={"/images/sun.svg"} alt="Sun" width={44} height={44} />
          </motion.div>
        </div>
        <div className={styles.aboutText}>
          <p>
            {words2.map((word, i) => {
              const baseIndex = words1.length + 1 + i;
              const start = baseIndex / totalWords;
              const end = (baseIndex + 1) / totalWords;
              return (
                <WordHighlight key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </WordHighlight>
              );
            })}
            {words3.map((word, i) => {
              const baseIndex = words1.length + 1 + words2.length + i;
              const start = baseIndex / totalWords;
              const end = (baseIndex + 1) / totalWords;
              return (
                <WordHighlight key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </WordHighlight>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
