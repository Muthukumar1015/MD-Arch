'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HiOutlineOfficeBuilding,
  HiOutlineColorSwatch,
  HiOutlineMap,
  HiOutlineRefresh,
  HiOutlineSparkles,
  HiOutlineClipboardCheck,
  HiOutlineArrowRight
} from 'react-icons/hi';
import styles from './ServiceCard.module.css';

const iconMap = {
  HiOutlineOfficeBuilding,
  HiOutlineColorSwatch,
  HiOutlineMap,
  HiOutlineRefresh,
  HiOutlineSparkles,
  HiOutlineClipboardCheck,
};

export default function ServiceCard({ service, index, variant = 'default' }) {
  const IconComponent = iconMap[service.icon] || HiOutlineOfficeBuilding;

  if (variant === 'detailed') {
    return (
      <motion.div
        className={styles.detailedCard}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
      >
        <div className={styles.detailedImage}>
          <img src={service.image} alt={service.title} />
          <div className={styles.detailedOverlay}>
            <span className={styles.detailedNumber}>0{index + 1}</span>
          </div>
        </div>
        <div className={styles.detailedContent}>
          <div className={styles.detailedIcon}>
            <IconComponent />
          </div>
          <h3 className={styles.detailedTitle}>{service.title}</h3>
          <p className={styles.detailedDescription}>{service.description}</p>
          <ul className={styles.featureList}>
            {service.features.map((feature, idx) => (
              <li key={idx} className={styles.featureItem}>
                <span className={styles.featureDot} />
                {feature}
              </li>
            ))}
          </ul>
          <Link href="/contact" className={styles.detailedLink}>
            Get Started
            <HiOutlineArrowRight />
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className={styles.iconWrapper}>
        <IconComponent />
        <span className={styles.number}>0{index + 1}</span>
      </div>
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.description}>{service.description}</p>
      <Link href="/services" className={styles.link}>
        Learn More
        <HiOutlineArrowRight />
      </Link>
    </motion.div>
  );
}
