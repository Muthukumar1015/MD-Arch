'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight, HiOutlinePlay } from 'react-icons/hi';
import styles from './Hero.module.css';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920',
    title: 'Fresh Ideas, Modern Designs',
    subtitle: 'New generation architecture',
  },
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920',
    title: 'Where Dreams Take Shape',
    subtitle: 'Transforming visions into reality',
  },
  {
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920',
    title: 'Design Your Future',
    subtitle: 'Contemporary spaces for modern living',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}

      {/* Overlay */}
      <div className={styles.overlay} />

      {/* Content */}
      <div className={styles.content}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.textContent}
        >
          <span className={styles.subtitle}>
            {heroSlides[currentSlide].subtitle}
          </span>
          <h1 className={styles.title}>
            {heroSlides[currentSlide].title}
          </h1>
          <p className={styles.description}>
            Welcome to MD Styles - a fresh architecture & design studio founded by
            passionate graduates. We bring modern ideas, creative solutions, and
            youthful energy to transform your spaces into stunning realities.
          </p>
          <div className={styles.buttons}>
            <Link href="/projects" className={styles.primaryBtn}>
              View Our Designs
              <HiOutlineArrowRight />
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              <span className={styles.playIcon}>
                <HiOutlinePlay />
              </span>
              Get Free Consultation
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>2024</span>
            <span className={styles.statLabel}>Founded</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>10+</span>
            <span className={styles.statLabel}>Design Concepts</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Client Satisfaction</span>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className={styles.indicators}>
        {heroSlides.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <span>Scroll Down</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollDot} />
        </div>
      </div>
    </section>
  );
}
