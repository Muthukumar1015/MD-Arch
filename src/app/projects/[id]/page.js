'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import {
  HiOutlineArrowLeft,
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlineTemplate,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineX,
  HiOutlineLightBulb,
  HiOutlineCheckCircle,
  HiOutlineArrowRight
} from 'react-icons/hi';
import { projects } from '@/data/projects';
import CTA from '@/components/CTA';
import styles from './page.module.css';

export default function ProjectDetailPage() {
  const params = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = projects.find(p => p.id === parseInt(params.id));

  if (!project) {
    notFound();
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const relatedProjects = projects
    .filter(p => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img
          src={project.images[0]}
          alt={project.title}
          className={styles.heroImage}
        />
        <div className={styles.container}>
          <motion.div
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/projects" className={styles.backLink}>
              <HiOutlineArrowLeft />
              Back to Projects
            </Link>
            <span className={styles.heroCategory}>{project.category}</span>
            <h1 className={styles.heroTitle}>{project.title}</h1>
            <div className={styles.heroMeta}>
              <span>
                <HiOutlineLocationMarker />
                {project.location}
              </span>
              <span>
                <HiOutlineCalendar />
                {project.year}
              </span>
              <span>
                <HiOutlineTemplate />
                {project.area}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Details Section */}
      <section className={styles.detailsSection}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>
            {/* Gallery */}
            <motion.div
              className={styles.gallery}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.mainImage} onClick={() => openLightbox(currentImageIndex)}>
                <img
                  src={project.images[currentImageIndex]}
                  alt={`${project.title} - View ${currentImageIndex + 1}`}
                />
                <div className={styles.imageOverlay}>
                  <span>Click to enlarge</span>
                </div>
              </div>
              <div className={styles.thumbnails}>
                {project.images.map((image, index) => (
                  <div
                    key={index}
                    className={`${styles.thumbnail} ${index === currentImageIndex ? styles.active : ''}`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img src={image} alt={`Thumbnail ${index + 1}`} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              className={styles.info}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.statusBadge}>
                {project.status}
              </div>

              <h2 className={styles.infoTitle}>About This Project</h2>
              <p className={styles.infoDescription}>{project.description}</p>

              <div className={styles.infoCard}>
                <div className={styles.infoCardIcon}>
                  <HiOutlineLightBulb />
                </div>
                <div>
                  <h3>The Challenge</h3>
                  <p>{project.challenge}</p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoCardIcon}>
                  <HiOutlineCheckCircle />
                </div>
                <div>
                  <h3>Our Solution</h3>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className={styles.projectSpecs}>
                <h3>Project Specifications</h3>
                <div className={styles.specsGrid}>
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Category</span>
                    <span className={styles.specValue}>{project.category}</span>
                  </div>
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Location</span>
                    <span className={styles.specValue}>{project.location}</span>
                  </div>
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Year</span>
                    <span className={styles.specValue}>{project.year}</span>
                  </div>
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Area</span>
                    <span className={styles.specValue}>{project.area}</span>
                  </div>
                </div>
              </div>

              <Link href="/contact" className={styles.ctaButton}>
                Discuss Similar Project
                <HiOutlineArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionSubtitle}>Explore More</span>
              <h2 className={styles.sectionTitle}>Related Projects</h2>
            </div>

            <div className={styles.relatedGrid}>
              {relatedProjects.map((relProject, index) => (
                <motion.div
                  key={relProject.id}
                  className={styles.relatedCard}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={`/projects/${relProject.id}`}>
                    <div className={styles.relatedImage}>
                      <img src={relProject.images[0]} alt={relProject.title} />
                      <div className={styles.relatedOverlay}>
                        <span>View Project</span>
                      </div>
                    </div>
                    <div className={styles.relatedContent}>
                      <span className={styles.relatedCategory}>{relProject.category}</span>
                      <h3>{relProject.title}</h3>
                      <p>{relProject.location}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <button className={styles.lightboxClose} onClick={() => setLightboxOpen(false)}>
              <HiOutlineX />
            </button>
            <button
              className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <HiOutlineChevronLeft />
            </button>
            <motion.img
              key={currentImageIndex}
              src={project.images[currentImageIndex]}
              alt={`${project.title} - View ${currentImageIndex + 1}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className={`${styles.lightboxNav} ${styles.lightboxNext}`}
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <HiOutlineChevronRight />
            </button>
            <div className={styles.lightboxCounter}>
              {currentImageIndex + 1} / {project.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <CTA
        subtitle="Start Your Project"
        title="Like What You See?"
        description="Let's discuss how we can bring your architectural vision to life with our fresh, innovative approach."
        primaryButton={{ text: "Get in Touch", href: "/contact" }}
        secondaryButton={{ text: "View All Projects", href: "/projects" }}
      />
    </>
  );
}
