import React from 'react';
import styles from './Footer.module.css';
import { getContent } from '../lib/content';

export default async function Footer() {
  const locales = await getContent();
  const { title, phone, telegram, email } = locales.contact;
  
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            <div className={styles.contacts}>
              <div className={styles.contactItem}>
                <div className={styles.icon}>📞</div>
                <a href={`tel:${phone}`} className={styles.contactLink}>{phone}</a>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.icon}>✈️</div>
                <a href={`https://t.me/${telegram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>{telegram}</a>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.icon}>✉️</div>
                <a href={`mailto:${email}`} className={styles.contactLink}>{email}</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.bottomBar}>
          <div className={styles.logo}>
            <span>HRPRO</span> CONSULTING
          </div>
          <div>© {new Date().getFullYear()} All rights reserved.</div>
        </div>
      </div>
      <div className={styles.visual}></div>
    </footer>
  );
}
