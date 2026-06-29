import React from 'react';
import styles from './Terms.module.css';
import { getContent } from '../lib/content';

export default async function Terms() {
  const locales = await getContent();
  const { terms, guarantees } = locales;
  
  return (
    <div className={styles.container}>
      <div className="container">
        
        {/* Terms Section */}
        <section className={styles.section}>
          <h2 className={styles.title}>{terms.title}</h2>
          <div className={styles.termsList}>
            {terms.items.map((item: any, idx: number) => (
              <div className={styles.termItem} key={idx}>
                <div className={styles.checkIcon}>✓</div>
                <div className={styles.termText}>{item}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Guarantees Section */}
        <section className={styles.section}>
          <h2 className={styles.title}>{guarantees.title}</h2>
          
          <div className={styles.guaranteeDesc}>
            {guarantees.description}
          </div>
          
          <div className={styles.metricsGrid}>
            <div className={styles.metricsBox}>
              <div className={styles.boxTitle}>{guarantees.metrics_title}</div>
              <ul>
                {guarantees.metrics.map((item: any, idx: number) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
            
            <div className={styles.compensationBox}>
              <div className={styles.boxTitle}>{guarantees.compensation_title}</div>
              <ul>
                {guarantees.compensation_items.map((item: any, idx: number) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
          </div>
          
          <div className={styles.refundText}>
            {guarantees.refund}
          </div>
          
          <div className={styles.clientObligations}>
            {guarantees.client_obligations}
          </div>
          
          <div className={styles.stopConditions}>
            <div className={styles.boxTitle}>{guarantees.stop_conditions_title}</div>
            <ul>
              {guarantees.stop_conditions.map((item: any, idx: number) => <li key={idx}>{item}</li>)}
            </ul>
          </div>

        </section>
      </div>
    </div>
  );
}
