'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';
import CTA from '@/components/CTA';
import { projects, categories } from '@/data/projects';
import styles from './page.module.css';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.container}>
          <motion.div
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.heroSubtitle}>Our Portfolio</span>
            <h1 className={styles.heroTitle}>Featured Projects</h1>
            <p className={styles.heroDescription}>
              Explore our diverse portfolio of architectural projects spanning
              residential, commercial, cultural, and hospitality sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className={styles.projectsSection}>
        <div className={styles.container}>
          {/* Category Filter */}
          <div className={styles.filterContainer}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.filterBtn} ${activeCategory === category ? styles.active : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div
            className={styles.projectsGrid}
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className={styles.noResults}>
              <p>No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Project Detail */}
      <section className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Spotlight</span>
            <h2 className={styles.sectionTitle}>Project Highlights</h2>
          </div>

          <div className={styles.featuredGrid}>
            {projects.filter(p => p.featured).slice(0, 2).map((project, index) => (
              <motion.div
                key={project.id}
                className={styles.featuredCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className={styles.featuredImage}>
                  <img src={project.images[0]} alt={project.title} />
                </div>
                <div className={styles.featuredContent}>
                  <span className={styles.featuredCategory}>{project.category}</span>
                  <h3 className={styles.featuredTitle}>{project.title}</h3>
                  <p className={styles.featuredDescription}>{project.description}</p>

                  <div className={styles.featuredDetails}>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Location</span>
                      <span className={styles.detailValue}>{project.location}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Year</span>
                      <span className={styles.detailValue}>{project.year}</span>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Area</span>
                      <span className={styles.detailValue}>{project.area}</span>
                    </div>
                  </div>

                  <div className={styles.challengeSolution}>
                    <div className={styles.challengeBox}>
                      <h4>The Challenge</h4>
                      <p>{project.challenge}</p>
                    </div>
                    <div className={styles.solutionBox}>
                      <h4>Our Solution</h4>
                      <p>{project.solution}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA
        subtitle="Start Your Project"
        title="Ready to Build Something Amazing?"
        description="Let's discuss how we can bring your architectural vision to life. Our team is ready to help you create something extraordinary."
        primaryButton={{ text: "Contact Us", href: "/contact" }}
        secondaryButton={{ text: "Our Services", href: "/services" }}
      />
    </>
  );
}
