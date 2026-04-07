'use client';
import { formatDate, isSameDay } from '@/utils/calendarHelpers';
import styles from './SelectionInfo.module.css';

export default function SelectionInfo({ startDate, endDate, onClear }) {
  if (!startDate) return null;

  const getDayCount = () => {
    if (!endDate) return 1;
    const diff = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
  };

  const isSingle = !endDate || isSameDay(startDate, endDate);

  return (
    <div className={styles.bar}>
      <div className={styles.info}>
        <div className={styles.dates}>
          <span className={styles.dateChip}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            {formatDate(startDate)}
          </span>
          {!isSingle && (
            <>
              <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
              <span className={styles.dateChip}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {formatDate(endDate)}
              </span>
            </>
          )}
        </div>
        <span className={styles.count}>
          {getDayCount()} {getDayCount() === 1 ? 'day' : 'days'} selected
        </span>
      </div>
      <button className={styles.clearBtn} onClick={onClear} title="Clear selection">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
        Clear
      </button>
    </div>
  );
}
