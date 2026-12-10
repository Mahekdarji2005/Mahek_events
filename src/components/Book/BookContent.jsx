"use client";

import { useState } from 'react';
import BookForm from './BookForm';
import BookSidebar from './BookSidebar';
import styles from '@/app/book/page.module.css';

export default function BookContent() {
  const [summary, setSummary] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    eventType: 'Birthday Decoration',
    eventDate: '',
    guests: '',
    venueType: 'Home',
    selectedServices: ['Balloon Decoration', 'LED Name Board'],
    budget: 12000,
  });

  return (
    <div className={`container ${styles.contentContainer}`}>
      <div className={styles.leftColumn}>
        <BookForm onSummaryChange={setSummary} />
      </div>
      <div className={styles.rightColumn}>
        <BookSidebar summary={summary} />
      </div>
    </div>
  );
}
