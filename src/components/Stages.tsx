import React from 'react';
import styles from './Stages.module.css';
import { getContent } from '../lib/content';

export default async function Stages() {
  const locales = await getContent();
  const { title, items } = locales.stages;
  
  return (
    <section className={styles.stages}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        
        <div className={styles.list}>
          {items.map((item: any, index: number) => (
            <div className={styles.item} key={index}>
              <div className={styles.numberWrapper}>
                <div className={styles.numberInner}>{item.step}</div>
              </div>
              <div className={styles.content}>
                <div className={styles.itemTitle}>{item.title}</div>
                <p className={styles.itemDescription}>{item.description}</p>
                <div className={styles.itemResult}>
                  <span>Результат:</span> {item.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
