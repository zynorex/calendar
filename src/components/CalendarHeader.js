'use client';
import { MONTH_NAMES } from '@/utils/calendarHelpers';
import styles from './CalendarHeader.module.css';

export default function CalendarHeader({ year, month, onPrev, onNext, onToday }) {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <button className={styles.todayBtn} onClick={onToday} title="Go to today">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>Today</span>
        </button>
      </div>
      
      <div className={styles.center}>
        <button className={styles.navBtn} onClick={onPrev} aria-label="Previous month">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        
        <div className={styles.monthYear}>
          <span className={styles.month} key={`${month}-${year}`}>{MONTH_NAMES[month]}</span>
          <span className={styles.year}>{year}</span>
        </div>
        
        <button className={styles.navBtn} onClick={onNext} aria-label="Next month">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
      
      <div className={styles.right}>
        <div className={styles.yearBadge}>{year}</div>
      </div>
    </div>
  );
}
