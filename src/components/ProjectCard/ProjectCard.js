'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlineArrowRight,
  HiOutlineEye
} from 'react-icons/hi';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index, variant = 'default' }) {
  const [isHovered, setIsHovered] = useState(false);

  if (variant === 'featured') {
    return (
      <motion.div
        className={styles.featuredCard}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={styles.featuredImage}>
          <img src={project.images[0]} alt={project.title} />
          <motion.div
            className={styles.featuredOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link href={`/projects/${project.id}`} className={styles.viewBtn}>
              <HiOutlineEye />
              View Project
            </Link>
          </motion.div>
        </div>
        <div className={styles.featuredContent}>
          <span className={styles.category}>{project.category}</span>
          <h3 className={styles.featuredTitle}>{project.title}</h3>
          <p className={styles.featuredDescription}>{project.description}</p>
          <div className={styles.featuredMeta}>
            <span className={styles.metaItem}>
              <HiOutlineLocationMarker />
              {project.location}
            </span>
            <span className={styles.metaItem}>
              <HiOutlineCalendar />
              {project.year}
            </span>
          </div>
          <Link href={`/projects/${project.id}`} className={styles.featuredLink}>
            View Details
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageWrapper}>
        <img src={project.images[0]} alt={project.title} />
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link href={`/projects/${project.id}`} className={styles.overlayBtn}>
            <HiOutlineEye />
          </Link>
        </motion.div>
        <span className={styles.cardCategory}>{project.category}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <HiOutlineLocationMarker />
            {project.location}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
