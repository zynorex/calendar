'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { MONTH_THEMES, MONTH_NAMES } from '@/utils/calendarHelpers';
import styles from './HeroImage.module.css';

export default function HeroImage({ month, year }) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [displayMonth, setDisplayMonth] = useState(month);
  const [displayYear, setDisplayYear] = useState(year);
  const theme = MONTH_THEMES[displayMonth];

  useEffect(() => {
    if (month !== displayMonth || year !== displayYear) {
      setIsFlipping(true);
      const timer = setTimeout(() => {
        setDisplayMonth(month);
        setDisplayYear(year);
        setTimeout(() => setIsFlipping(false), 50);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [month, year, displayMonth, displayYear]);

  return (
    <div className={styles.heroContainer}>
      {/* Calendar binding holes */}
      <div className={styles.binding}>
        <div className={styles.hole}></div>
        <div className={styles.hole}></div>
      </div>
      
      <div className={`${styles.imageWrapper} ${isFlipping ? styles.flipping : ''}`}>
        <Image
          src={theme.image}
          alt={`${MONTH_NAMES[displayMonth]} ${displayYear}`}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          priority
          className={styles.image}
        />
        
        {/* Overlay gradient */}
        <div className={styles.overlay}></div>
        
        {/* Month/Year overlay badge */}
        <div className={styles.badge}>
          <span className={styles.badgeYear}>{displayYear}</span>
          <span className={styles.badgeMonth}>{MONTH_NAMES[displayMonth]}</span>
        </div>

        {/* Season indicator */}
        <div className={styles.seasonTag}>
          {getSeason(displayMonth)}
        </div>
      </div>
    </div>
  );
}

function getSeason(month) {
  if (month >= 2 && month <= 4) return '🌸 Spring';
  if (month >= 5 && month <= 7) return '☀️ Summer';
  if (month >= 8 && month <= 10) return '🍂 Autumn';
  return '❄️ Winter';
}
