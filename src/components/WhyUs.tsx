import React from 'react';
import styles from './WhyUs.module.css';
import { getContent } from '../lib/content';
import Image from 'next/image';

const icons = ['✅', '⏱️', '🔍', '💬', '📊', '⚡'];

export default async function WhyUs() {
  const locales = await getContent();
  const { title, items, image } = locales.why_us as any;
  const whyImage = image || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  
  return (
    <section className={styles.whyUs}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        
        <div className={styles.content}>
          <div className={styles.grid}>
            {(items as any[]).map((item: any, index: number) => (
              <div className={styles.card} key={index}>
                <div className={styles.icon}>{icons[index % icons.length]}</div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
              </div>
            ))}
          </div>
          
          <div className={styles.visual}>
            <div className={styles.visualInner}>
              <Image 
                src={whyImage} 
                alt="Team working together"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
