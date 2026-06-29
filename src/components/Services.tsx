import React from 'react';
import styles from './Services.module.css';
import { getContent } from '../lib/content';

export default async function Services() {
  const locales = await getContent();
  const { title, items } = locales.services;
  
  return (
    <section className={styles.services}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        
        <div className={styles.grid}>
          {items.map((item: any, index: number) => (
            <div className={styles.card} key={index}>
              <div className={styles.iconWrapper}>
                <div className={styles.iconInner}>
                  {/* Generic icon placeholder (e.g. standard emoji or icon) */}
                  <span role="img" aria-label="icon">⚙️</span>
                </div>
              </div>
              <div className={styles.cardContent}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
