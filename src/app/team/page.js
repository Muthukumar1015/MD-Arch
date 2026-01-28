'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiOutlineArrowRight } from 'react-icons/hi';
import { FaLinkedinIn, FaTwitter, FaInstagram } from 'react-icons/fa';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';
import { team, values } from '@/data/team';
import styles from './page.module.css';

export default function TeamPage() {
  const founder = team[0];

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
            <span className={styles.heroSubtitle}>Meet the Founder</span>
            <h1 className={styles.heroTitle}>The Vision Behind MD Styles</h1>
            <p className={styles.heroDescription}>
              A passionate architect bringing fresh ideas and modern designs
              to transform your dream spaces into reality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder Section */}
      <section className={styles.founderSection}>
        <div className={styles.container}>
          <div className={styles.founderGrid}>
            <motion.div
              className={styles.founderImage}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src={founder.image} alt={founder.name} />
              <div className={styles.founderSocial}>
                <a href={founder.social.linkedin} className={styles.socialLink} aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href={founder.social.instagram} className={styles.socialLink} aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href={founder.social.twitter} className={styles.socialLink} aria-label="Twitter">
                  <FaTwitter />
                </a>
              </div>
            </motion.div>

            <motion.div
              className={styles.founderContent}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.sectionSubtitle}>Founder & Lead Architect</span>
              <h2 className={styles.founderName}>{founder.name}</h2>
              <p className={styles.founderEducation}>{founder.education}</p>

              <p className={styles.founderBio}>{founder.bio}</p>

              <div className={styles.expertiseSection}>
                <h3>Areas of Expertise</h3>
                <div className={styles.expertiseList}>
                  {founder.expertise.map((skill, idx) => (
                    <span key={idx} className={styles.expertiseTag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <Link href="/contact" className={styles.contactBtn}>
                Work With Me
                <HiOutlineArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>My Values</span>
            <h2 className={styles.sectionTitle}>What I Stand For</h2>
            <p className={styles.sectionDescription}>
              These core values guide every project and every design decision I make.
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
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className={styles.valueNumber}>0{index + 1}</span>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDescription}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats variant="dark" />

      {/* Why Work With Me Section */}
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
              <span className={styles.sectionSubtitle}>Why Work With Me</span>
              <h2 className={styles.sectionTitle}>Personal Attention, Professional Results</h2>
              <p className={styles.whyText}>
                When you work with MD Styles, you work directly with me - no middlemen,
                no communication gaps. I personally handle every aspect of your project
                from the first consultation to the final design delivery.
              </p>

              <ul className={styles.whyList}>
                <li>
                  <strong>Direct Communication:</strong> You'll always speak directly
                  with the designer working on your project.
                </li>
                <li>
                  <strong>Fresh Perspective:</strong> Recent academic training means
                  I bring the latest design trends and technologies.
                </li>
                <li>
                  <strong>Affordable Pricing:</strong> As a solo practitioner, I keep
                  overhead low and pass savings to you.
                </li>
                <li>
                  <strong>Dedicated Focus:</strong> I take limited projects to ensure
                  each client gets my full attention.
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
        subtitle="Let's Connect"
        title="Ready to Start Your Project?"
        description="I'd love to hear about your vision and help bring it to life. Let's create something beautiful together."
        primaryButton={{ text: "Get in Touch", href: "/contact" }}
        secondaryButton={{ text: "View My Work", href: "/projects" }}
      />
    </>
  );
}
