'use client';

import Link from 'next/link';
import {
  HiOutlineMail,
  HiOutlinePhone
} from 'react-icons/hi';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP
} from 'react-icons/fa';
import styles from './Footer.module.css';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Our Team' },
  { href: '/contact', label: 'Contact' },
];

const services = [
  'Architectural Design',
  'Interior Design',
  'Urban Planning',
  'Renovation',
  'Landscape Architecture',
  'Project Management',
];

const socialLinks = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaPinterestP, href: '#', label: 'Pinterest' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.mainFooter}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Brand Column */}
            <div className={styles.brandColumn}>
              <Link href="/" className={styles.logo}>
                <span className={styles.logoMd}>
                  <span className={styles.logoM}>M</span>
                  <span className={styles.logoD}>D</span>
                </span>
                <span className={styles.logoDivider}></span>
                <span className={styles.logoText}>
                  <span className={styles.logoStylesText}>STYLES</span>
                  <span className={styles.logoTagline}>Architecture & Design</span>
                </span>
              </Link>
              <p className={styles.description}>
                A fresh, young architecture studio bringing innovative design solutions
                and modern perspectives to transform your dream spaces into reality.
              </p>
              <div className={styles.socialLinks}>
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className={styles.socialLink}
                    aria-label={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Quick Links</h4>
              <ul className={styles.linkList}>
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Services</h4>
              <ul className={styles.linkList}>
                {services.map((service) => (
                  <li key={service}>
                    <Link href="/services" className={styles.link}>
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Contact Us</h4>
              <ul className={styles.contactList}>
                <li className={styles.contactItem}>
                  <HiOutlinePhone className={styles.contactIcon} />
                  <div>
                    <p>8148835997</p>
                    <p>WhatsApp Available</p>
                  </div>
                </li>
                <li className={styles.contactItem}>
                  <HiOutlineMail className={styles.contactIcon} />
                  <div>
                    <p>hello@mdstyles.in</p>
                    <p>designs@mdstyles.in</p>
                  </div>
                </li>
              </ul>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-400)', marginTop: '1rem' }}>
                We work remotely across India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.container}>
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              &copy; {currentYear} MD Styles Architecture. All rights reserved.
            </p>
            <div className={styles.bottomLinks}>
              <Link href="/privacy" className={styles.bottomLink}>Privacy Policy</Link>
              <Link href="/terms" className={styles.bottomLink}>Terms of Service</Link>
              <Link href="/sitemap" className={styles.bottomLink}>Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
