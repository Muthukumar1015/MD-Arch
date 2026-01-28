'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from '@/data/testimonials';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Testimonials</span>
          <h2 className={styles.title}>What Our Clients Say</h2>
        </div>

        <div className={styles.content}>
          <div className={styles.quoteIcon}>
            <FaQuoteLeft />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className={styles.testimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className={styles.quote}>{currentTestimonial.content}</p>

              <div className={styles.rating}>
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <FaStar key={i} className={styles.star} />
                ))}
              </div>

              <div className={styles.author}>
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  className={styles.authorImage}
                />
                <div className={styles.authorInfo}>
                  <h4 className={styles.authorName}>{currentTestimonial.name}</h4>
                  <span className={styles.authorRole}>{currentTestimonial.role}</span>
                  <span className={styles.project}>Project: {currentTestimonial.project}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.navigation}>
            <button
              className={styles.navBtn}
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <HiOutlineChevronLeft />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              className={styles.navBtn}
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <HiOutlineChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
