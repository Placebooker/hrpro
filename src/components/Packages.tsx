import React from 'react';
import styles from './Packages.module.css';
import { getContent } from '../lib/content';

export default async function Packages() {
  const locales = await getContent();
  const { title, items } = locales.packages;
  
  return (
    <section className={styles.packages}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        
        <div className={styles.grid}>
          {items.map((pkg: any, index: number) => (
            <div className={styles.card} key={index}>
              <div className={styles.header}>{pkg.name}</div>
              <div className={styles.content}>
                <div className={styles.guarantee}>{pkg.guarantee}</div>
                <div className={styles.description}>{pkg.description}</div>
                <div className={styles.vacancies}>{pkg.vacancies}</div>
                {pkg.english && <div className={styles.english}>{pkg.english}</div>}
              </div>
              <div className={styles.price}>{pkg.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
