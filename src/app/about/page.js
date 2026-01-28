'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HiOutlineArrowRight,
  HiOutlineLightBulb,
  HiOutlineGlobe,
  HiOutlineStar,
  HiOutlineUserGroup
} from 'react-icons/hi';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';
import styles from './page.module.css';

const values = [
  {
    title: 'Fresh Perspective',
    description: 'We bring new ideas and modern approaches to every project, unbound by traditional constraints. Our fresh outlook helps us find creative solutions.',
    icon: HiOutlineLightBulb,
  },
  {
    title: 'Sustainability',
    description: 'Committed to eco-friendly and sustainable design practices from day one. We believe in responsible architecture for future generations.',
    icon: HiOutlineGlobe,
  },
  {
    title: 'Quality First',
    description: 'Though new, we strive for the highest quality in every design we create. Excellence is our standard, not an exception.',
    icon: HiOutlineStar,
  },
  {
    title: 'Collaboration',
    description: 'We work closely with clients to understand and realize their dream spaces. Your vision combined with our expertise creates magic.',
    icon: HiOutlineUserGroup,
  },
];

const timeline = [
  {
    year: '2024',
    title: 'The Beginning',
    description: 'MD Styles was founded by M. DevaDharshini and team of passionate architecture graduates.',
  },
  {
    year: '2024',
    title: 'First Designs',
    description: 'Completed our first residential and interior design concepts for clients in Tamil Nadu.',
  },
  {
    year: '2024',
    title: 'Growing Portfolio',
    description: 'Expanded services to include 3D visualization and commercial interior concepts.',
  },
  {
    year: 'Future',
    title: 'Our Vision',
    description: 'To become a leading design studio known for innovative, sustainable, and client-focused architecture.',
  },
];

export default function AboutPage() {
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
            <span className={styles.heroSubtitle}>About MD Styles</span>
            <h1 className={styles.heroTitle}>Young, Fresh & Creative</h1>
            <p className={styles.heroDescription}>
              A new generation architecture studio bringing modern ideas and
              youthful energy to transform your dream spaces into reality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className={styles.storySection}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <motion.div
              className={styles.storyContent}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.sectionSubtitle}>Our Story</span>
              <h2 className={styles.sectionTitle}>From Graduation to Innovation</h2>
              <p className={styles.storyText}>
                MD Styles was born from a simple dream - to bring fresh perspectives
                to architecture and design. Founded in 2024 by M. DevaDharshini, a
                passionate architecture graduate, our studio represents the new
                generation of designers who dare to think differently.
              </p>
              <p className={styles.storyText}>
                Fresh out of college, we realized that the industry needed new voices
                and modern approaches. Instead of waiting for opportunities, we decided
                to create them. Today, our small but dedicated team brings academic
                excellence, contemporary design knowledge, and unbounded creativity
                to every project.
              </p>
              <p className={styles.storyText}>
                We may be new, but our passion is timeless. We specialize in residential
                architecture, interior design, and stunning 3D visualizations that help
                you experience your space before it's built. Every design we create is
                a step towards establishing ourselves as innovators in the industry.
              </p>
            </motion.div>
            <motion.div
              className={styles.storyImages}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.storyImageMain}>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
                  alt="MD Styles Team"
                />
              </div>
              <div className={styles.storyImageSecondary}>
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400"
                  alt="Design Process"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Values</span>
            <h2 className={styles.sectionTitle}>What Drives Us</h2>
            <p className={styles.sectionDescription}>
              Our core values guide every decision we make and every design we create.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className={styles.valueCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={styles.valueIcon}>
                  <value.icon />
                </div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDescription}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Timeline Section */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Journey</span>
            <h2 className={styles.sectionTitle}>The MD Styles Story</h2>
          </div>

          <div className={styles.timeline}>
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={styles.timelineItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.timelineYear}>{item.year}</div>
                <div className={styles.timelineContent}>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineText}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.missionSection}>
        <div className={styles.missionOverlay} />
        <div className={styles.container}>
          <motion.div
            className={styles.missionContent}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.sectionSubtitle}>Our Mission</span>
            <h2 className={styles.missionTitle}>
              "To bring fresh ideas and modern design solutions that transform
              spaces and exceed expectations, making quality architecture
              accessible to everyone."
            </h2>
            <p className={styles.missionAuthor}>— M. DevaDharshini, Founder</p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Why Choose Us</span>
            <h2 className={styles.sectionTitle}>Fresh Company, Fresh Ideas</h2>
          </div>

          <div className={styles.whyGrid}>
            <motion.div
              className={styles.whyCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>Modern Design Approach</h3>
              <p>We bring the latest design trends and technologies directly from academia to your projects.</p>
            </motion.div>
            <motion.div
              className={styles.whyCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3>Affordable Pricing</h3>
              <p>As a growing studio, we offer competitive rates without compromising on quality.</p>
            </motion.div>
            <motion.div
              className={styles.whyCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3>Personal Attention</h3>
              <p>Work directly with our designers. No middlemen, just direct communication and collaboration.</p>
            </motion.div>
            <motion.div
              className={styles.whyCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3>Quick Turnaround</h3>
              <p>Our lean team structure means faster project completion and responsive communication.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA
        subtitle="Work With Us"
        title="Let's Create Something Amazing Together"
        description="Ready to bring your architectural vision to life? Our young team is here to help you every step of the way."
        primaryButton={{ text: "Start Your Project", href: "/contact" }}
        secondaryButton={{ text: "Meet Our Team", href: "/team" }}
      />
    </>
  );
}
