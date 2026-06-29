import React from 'react';
import styles from './Team.module.css';
import { getContent } from '../lib/content';
import Image from 'next/image';

const faceImages = [
  "1560250097-0b93528c311a", // Maksim
  "1573496359142-b8d87734a5a2", // Karina
  "1580489944761-15a19d654956", // Alina
  "1534528741775-53994a69daeb", // Anna
  "1598550874176-c987579a10aa"  // Viktoria
];

export default async function Team() {
  const locales = await getContent();
  const { title, members } = locales.team;
  
  return (
    <section className={styles.team}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        
        <div className={styles.grid}>
          {members.map((member: any, index: number) => (
            <div className={styles.member} key={index}>
              <div className={styles.imageWrapper}>
                <div className={styles.imageInner}>
                  {/* Image for team members */}
                  <Image 
                    src={(member as any).image || `https://images.unsplash.com/photo-${faceImages[index % faceImages.length]}?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`} 
                    alt={member.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </div>
              <div className={styles.name}>{member.name}</div>
              <div className={styles.role}>{member.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
