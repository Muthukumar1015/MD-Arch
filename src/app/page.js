'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineArrowRight } from 'react-icons/hi';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import ProjectCard from '@/components/ProjectCard';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import styles from './page.module.css';

export default function HomePage() {
  const featuredServices = services.slice(0, 6);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Preview Section */}
      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <motion.div
              className={styles.aboutImages}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.imageMain}>
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600"
                  alt="Modern Architecture"
                />
              </div>
              <div className={styles.imageSecondary}>
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400"
                  alt="Interior Design"
                />
              </div>
              <div className={styles.experienceBadge}>
                <span className={styles.expNumber}>New</span>
                <span className={styles.expText}>Fresh & Creative</span>
              </div>
            </motion.div>

            <motion.div
              className={styles.aboutContent}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.sectionSubtitle}>About MD Styles</span>
              <h2 className={styles.sectionTitle}>
                Fresh Ideas, Modern Approach
              </h2>
              <p className={styles.aboutText}>
                MD Styles is a fresh architecture & design studio founded in 2024 by
                passionate graduates who believe in bringing new perspectives to design.
                We're young, ambitious, and ready to transform your spaces with
                contemporary ideas and creative solutions.
              </p>
              <p className={styles.aboutText}>
                Though we're new to the industry, our team brings fresh academic
                knowledge, modern design trends, and unbounded creativity. We specialize
                in residential designs, interiors, and 3D visualizations that help you
                see your dream space before it's built.
              </p>

              <div className={styles.aboutFeatures}>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>01</div>
                  <div>
                    <h4>Fresh Perspective</h4>
                    <p>Modern ideas without traditional constraints</p>
                  </div>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>02</div>
                  <div>
                    <h4>Affordable Quality</h4>
                    <p>Premium designs at competitive prices</p>
                  </div>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>03</div>
                  <div>
                    <h4>Personal Touch</h4>
                    <p>Direct collaboration with designers</p>
                  </div>
                </div>
              </div>

              <Link href="/about" className={styles.aboutLink}>
                Learn More About Us
                <HiOutlineArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Services</span>
            <h2 className={styles.sectionTitle}>What We Offer</h2>
            <p className={styles.sectionDescription}>
              Comprehensive architectural services tailored to bring your vision to life.
              From initial concept to final construction, we're with you every step of the way.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className={styles.sectionFooter}>
            <Link href="/services" className={styles.viewAllLink}>
              View All Services
              <HiOutlineArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats variant="dark" />

      {/* Featured Projects Section */}
      <section className={styles.projectsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Portfolio</span>
            <h2 className={styles.sectionTitle}>Featured Projects</h2>
            <p className={styles.sectionDescription}>
              Explore our diverse portfolio of residential, commercial, and cultural
              projects that showcase our commitment to design excellence.
            </p>
          </div>

          <div className={styles.projectsGrid}>
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                variant="featured"
              />
            ))}
          </div>

          <div className={styles.sectionFooter}>
            <Link href="/projects" className={styles.viewAllLink}>
              View All Projects
              <HiOutlineArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <CTA />
    </>
  );
}
