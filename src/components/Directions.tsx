import React from 'react';
import styles from './Directions.module.css';
import { getContent } from '../lib/content';
import Image from 'next/image';

export default async function Directions() {
  const locales = await getContent();
  const { title, subtitle, items, footer, image } = locales.directions as any;
  const dirImage = image || "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  
  return (
    <section className={styles.directions}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
        </div>
        <div>
          <div className={styles.subtitle}>{subtitle}</div>
        </div>
        
        <div className={styles.content}>
          <div className={styles.hexagonGrid}>
            {(items as string[]).map((item: any, index: number) => (
              <div className={styles.hexItem} key={index}>
                <span className={styles.hexText}>{item}</span>
              </div>
            ))}
          </div>
          
          <div className={styles.visual}>
            <div className={styles.visualInner}>
              <Image 
                src={dirImage} 
                alt="Directions Visual"
                fill
                style={{ objectFit: 'cover', opacity: 0.7 }}
              />
            </div>
          </div>
        </div>
        
        <div className={styles.footer}>
          {footer}
        </div>
      </div>
    </section>
  );
}
