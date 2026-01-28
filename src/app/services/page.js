'use client';

import { motion } from 'framer-motion';
import ServiceCard from '@/components/ServiceCard';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';
import { services } from '@/data/services';
import styles from './page.module.css';

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Consultation',
    description: 'We begin by understanding your vision, requirements, and aspirations through in-depth consultations.',
  },
  {
    number: '02',
    title: 'Concept Development',
    description: 'Our team develops initial concepts and design directions based on your brief and site analysis.',
  },
  {
    number: '03',
    title: 'Design Refinement',
    description: 'Through collaborative iterations, we refine the design to perfection with your feedback.',
  },
  {
    number: '04',
    title: 'Documentation',
    description: 'We prepare comprehensive construction documents and specifications for seamless execution.',
  },
  {
    number: '05',
    title: 'Construction Support',
    description: 'Our team provides ongoing support throughout construction to ensure design integrity.',
  },
  {
    number: '06',
    title: 'Project Delivery',
    description: 'We oversee final inspections and handover, ensuring your complete satisfaction.',
  },
];

export default function ServicesPage() {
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
            <span className={styles.heroSubtitle}>Our Services</span>
            <h1 className={styles.heroTitle}>Comprehensive Architectural Solutions</h1>
            <p className={styles.heroDescription}>
              From initial concept to final construction, we offer a complete range
              of architectural and design services tailored to your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List Section */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>What We Do</span>
            <h2 className={styles.sectionTitle}>Our Expertise</h2>
            <p className={styles.sectionDescription}>
              We offer a comprehensive range of services designed to meet all your
              architectural and design needs.
            </p>
          </div>

          <div className={styles.servicesList}>
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                variant="detailed"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Process</span>
            <h2 className={styles.sectionTitle}>How We Work</h2>
            <p className={styles.sectionDescription}>
              Our streamlined design process ensures transparency, collaboration,
              and exceptional results at every stage.
            </p>
          </div>

          <div className={styles.processGrid}>
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                className={styles.processCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className={styles.processNumber}>{step.number}</span>
                <h3 className={styles.processTitle}>{step.title}</h3>
                <p className={styles.processDescription}>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats variant="dark" />

      {/* Why Choose Us Section */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyGrid}>
            <motion.div
              className={styles.whyContent}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.sectionSubtitle}>Why Choose Us</span>
              <h2 className={styles.sectionTitle}>Excellence in Every Detail</h2>
              <p className={styles.whyText}>
                Choosing the right architectural partner is crucial to the success
                of your project. Here's why clients trust MD Styles for their most
                important projects.
              </p>

              <ul className={styles.whyList}>
                <li>
                  <strong>Award-Winning Design:</strong> Over 50 international design
                  awards recognizing our innovative approach.
                </li>
                <li>
                  <strong>Experienced Team:</strong> 35+ skilled professionals with
                  diverse expertise and backgrounds.
                </li>
                <li>
                  <strong>Sustainable Focus:</strong> LEED-certified projects and
                  commitment to environmental responsibility.
                </li>
                <li>
                  <strong>Client-Centered:</strong> Transparent communication and
                  collaborative design process.
                </li>
                <li>
                  <strong>Full-Service Solutions:</strong> From concept to completion,
                  we handle every aspect of your project.
                </li>
              </ul>
            </motion.div>

            <motion.div
              className={styles.whyImage}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
                alt="Architecture Design"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA
        subtitle="Ready to Start?"
        title="Let's Bring Your Vision to Life"
        description="Contact us today to discuss your project and discover how MD Styles can help you achieve your architectural goals."
        primaryButton={{ text: "Get in Touch", href: "/contact" }}
        secondaryButton={{ text: "View Projects", href: "/projects" }}
      />
    </>
  );
}
