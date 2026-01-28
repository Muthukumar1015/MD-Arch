'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Stats.module.css';

const stats = [
  { number: 2024, suffix: '', label: 'Year Founded', isYear: true },
  { number: 10, suffix: '+', label: 'Design Concepts', isYear: false },
  { number: 100, suffix: '%', label: 'Dedication', isYear: false },
  { text: 'Fresh', label: 'Perspective', isText: true },
];

function AnimatedNumber({ value, suffix, isYear, text }) {
  const [count, setCount] = useState(isYear ? value : 0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && !isYear && !text) {
      const duration = 2000;
      const steps = 60;
      const stepValue = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value, isYear, text]);

  if (text) {
    return <span ref={ref}>{text}</span>;
  }

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function Stats({ variant = 'default' }) {
  if (variant === 'dark') {
    return (
      <section className={`${styles.statsSection} ${styles.dark}`}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className={styles.statItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className={styles.number}>
                  <AnimatedNumber value={stat.number} suffix={stat.suffix} isYear={stat.isYear} text={stat.text} />
                </span>
                <span className={styles.label}>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.statsSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={styles.statItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span className={styles.number}>
                <AnimatedNumber value={stat.number} suffix={stat.suffix} isYear={stat.isYear} />
              </span>
              <span className={styles.label}>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
