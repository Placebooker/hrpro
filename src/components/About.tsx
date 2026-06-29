import React from 'react';
import styles from './About.module.css';
import { getContent } from '../lib/content';
import Image from 'next/image';

export default async function About() {
  const locales = await getContent();
  const { title, description_1, description_2, description_3, founder_title, founder_quote, image } = locales.about as any;
  const ceoImage = image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
  
  return (
    <section className={styles.about}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        
        <div className={styles.content}>
          <div className={styles.textContent}>
            <p>{description_1}</p>
            <p>{description_2}</p>
            <p>{description_3}</p>
          </div>
          
          <div className={styles.ceoSection}>
            <div className={styles.ceoImageWrapper}>
              <div className={styles.ceoImageInner}>
                <Image 
                  src={ceoImage} 
                  alt="CEO"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className={styles.ceoInfo}>
              <h3>{founder_title}</h3>
              <p>{founder_quote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
