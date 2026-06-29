import React from 'react';
import styles from './admin.module.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HRPRO Admin',
  robots: 'noindex, nofollow',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.adminContainer}>
      {children}
    </div>
  );
}
