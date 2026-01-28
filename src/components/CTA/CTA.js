'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';
import styles from './CTA.module.css';

export default function CTA({
  title = "Ready to Start Your Project?",
  subtitle = "Let's Create Something Extraordinary Together",
  description = "Contact us today to discuss your architectural vision. Our team is ready to bring your dream project to life.",
  primaryButton = { text: "Start Your Project", href: "/contact" },
  secondaryButton = { text: "View Our Work", href: "/projects" },
  variant = 'default'
}) {
  return (
    <section className={`${styles.cta} ${variant === 'dark' ? styles.dark : ''}`}>
      <div className={styles.background}>
        <div className={styles.overlay} />
      </div>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.subtitle}>{subtitle}</span>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <div className={styles.buttons}>
            <Link href={primaryButton.href} className={styles.primaryBtn}>
              {primaryButton.text}
              <HiOutlineArrowRight />
            </Link>
            {secondaryButton && (
              <Link href={secondaryButton.href} className={styles.secondaryBtn}>
                {secondaryButton.text}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
