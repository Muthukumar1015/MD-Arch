'use client';

import { motion } from 'framer-motion';
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineClock,
  HiOutlineChat,
  HiOutlineVideoCamera,
  HiOutlineUserGroup
} from 'react-icons/hi';
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import ContactForm from '@/components/ContactForm';
import styles from './page.module.css';

const contactInfo = [
  {
    icon: HiOutlinePhone,
    title: 'Call Us',
    details: ['+91 8148835997'],
    link: 'tel:+918148835997',
    linkText: 'Call Now',
  },
  {
    icon: HiOutlineMail,
    title: 'Email Us',
    details: ['info@mdarchitect.in', 'design@mdarchitect.in'],
    link: 'mailto:info@mdarchitect.in',
    linkText: 'Send Email',
  },
  {
    icon: FaWhatsapp,
    title: 'WhatsApp',
    details: ['+91 8148835997'],
    link: 'https://wa.me/918148835997',
    linkText: 'Chat Now',
  },
  {
    icon: HiOutlineClock,
    title: 'Working Hours',
    details: ['Monday - Saturday: 10AM - 7PM', 'Sunday: By Appointment'],
    link: null,
    linkText: null,
  },
];

const howItWorks = [
  {
    icon: HiOutlineChat,
    step: '01',
    title: 'Initial Contact',
    description: 'Reach out via call, email, or WhatsApp. Share your requirements and we\'ll respond within 24 hours.',
  },
  {
    icon: HiOutlineVideoCamera,
    step: '02',
    title: 'Virtual Consultation',
    description: 'We\'ll schedule a video call to understand your vision, discuss ideas, and explain our process.',
  },
  {
    icon: HiOutlineUserGroup,
    step: '03',
    title: 'Site Visit (If Needed)',
    description: 'For projects that require it, we\'ll arrange an in-person site visit to take measurements and assess the space.',
  },
];

export default function ContactPage() {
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
            <span className={styles.heroSubtitle}>Contact Us</span>
            <h1 className={styles.heroTitle}>Let's Connect Online</h1>
            <p className={styles.heroDescription}>
              We work remotely to serve you better. Reach out through any channel
              and let's start designing your dream space together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className={styles.infoSection}>
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className={styles.infoCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.infoIcon}>
                  <info.icon />
                </div>
                <h3 className={styles.infoTitle}>{info.title}</h3>
                <div className={styles.infoDetails}>
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
                {info.link && (
                  <a href={info.link} className={styles.infoLink} target="_blank" rel="noopener noreferrer">
                    {info.linkText}
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={styles.howItWorksSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Process</span>
            <h2 className={styles.sectionTitle}>How We Work Together</h2>
            <p className={styles.sectionDescription}>
              No office visits needed! We work efficiently online and meet in person only when necessary.
            </p>
          </div>

          <div className={styles.howItWorksGrid}>
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                className={styles.processCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className={styles.processStep}>{item.step}</span>
                <div className={styles.processIcon}>
                  <item.icon />
                </div>
                <h3 className={styles.processTitle}>{item.title}</h3>
                <p className={styles.processDescription}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <motion.div
              className={styles.formWrapper}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.formHeader}>
                <span className={styles.sectionSubtitle}>Get In Touch</span>
                <h2 className={styles.sectionTitle}>Send Us a Message</h2>
                <p className={styles.formDescription}>
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>
              <ContactForm />
            </motion.div>

            <motion.div
              className={styles.socialWrapper}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.socialCard}>
                <h3>Connect With Us</h3>
                <p>Follow us on social media for design inspiration and updates.</p>
                <div className={styles.socialLinks}>
                  <a href="https://wa.me/918148835997" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp />
                    <span>WhatsApp</span>
                  </a>
                  <a href="#" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                    <span>Instagram</span>
                  </a>
                  <a href="#" className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <FaLinkedinIn />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className={styles.quickContactCard}>
                <h3>Quick Contact</h3>
                <p>Prefer to talk directly? We're just a call away!</p>
                <a href="tel:+918148835997" className={styles.quickCallBtn}>
                  <HiOutlinePhone />
                  Call +91 8148835997
                </a>
                <a href="https://wa.me/918148835997" className={styles.whatsappBtn} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp />
                  Chat on WhatsApp
                </a>
              </div>

              <div className={styles.noteCard}>
                <h4>Why Online First?</h4>
                <p>
                  As a fresh startup, we keep our costs low by working remotely - and pass
                  those savings to you! We'll visit your site when the project requires it.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>FAQs</span>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          </div>

          <div className={styles.faqGrid}>
            <motion.div
              className={styles.faqItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>How do I start a project with MD Styles?</h3>
              <p>
                Simply fill out the contact form, call us, or message on WhatsApp. We offer
                a free initial consultation to discuss your vision and requirements.
              </p>
            </motion.div>

            <motion.div
              className={styles.faqItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3>Do you have a physical office?</h3>
              <p>
                We work remotely to keep costs low and pass savings to you. We conduct
                consultations via video call and visit your site when needed for measurements.
              </p>
            </motion.div>

            <motion.div
              className={styles.faqItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3>What areas do you serve?</h3>
              <p>
                We serve clients across Tamil Nadu, Karnataka, and South India. For design
                and 3D visualization, we can work with clients anywhere in India!
              </p>
            </motion.div>

            <motion.div
              className={styles.faqItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3>How do site visits work?</h3>
              <p>
                Once you approve our proposal, we'll schedule a site visit to take
                measurements and understand the space. We then meet again to present designs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
