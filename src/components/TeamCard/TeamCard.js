'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaTwitter, FaInstagram } from 'react-icons/fa';
import styles from './TeamCard.module.css';

export default function TeamCard({ member, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageWrapper}>
        <img src={member.image} alt={member.name} />
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.socialLinks}>
            <a href={member.social.linkedin} className={styles.socialLink} aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={member.social.twitter} className={styles.socialLink} aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href={member.social.instagram} className={styles.socialLink} aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </motion.div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{member.name}</h3>
        <span className={styles.role}>{member.role}</span>
        <p className={styles.bio}>{member.bio}</p>
        <div className={styles.expertise}>
          {member.expertise.map((skill, idx) => (
            <span key={idx} className={styles.skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
