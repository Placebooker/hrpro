import React from 'react';
import styles from './Hero.module.css';
import { getContent } from '../lib/content';
import Image from 'next/image';

export default async function Hero() {
  const locales = await getContent();
  const { title, year, company, image } = locales.hero as any;
  const heroImage = image || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <span>HRPRO</span> {company.replace('HRPRO ', '')}
        </div>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.year}>{year}</div>
      </div>
      
      <div className={styles.visual}>
        <div className={styles.bgShapes}>
          <div className={styles.yellowDiagonal}></div>
          <div className={styles.darkDiagonal}></div>
        </div>
        
        <div className={styles.hexagonWrapper}>
          <div className={styles.hexagonInner}>
            {/* Using a placeholder for the presentation image */}
            <Image 
              src={heroImage} 
              alt="HR Professional"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
