'use client';
import { useState, useCallback } from 'react';
import CalendarHeader from './CalendarHeader';
import HeroImage from './HeroImage';
import CalendarGrid from './CalendarGrid';
import SelectionInfo from './SelectionInfo';
import NotesPanel from './NotesPanel';
import { isSameDay } from '@/utils/calendarHelpers';
import styles from './WallCalendar.module.css';

export default function WallCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [hoverDate, setHoverDate] = useState(null);
  const [slideDirection, setSlideDirection] = useState('');

  // Navigation
  const goToPrevMonth = useCallback(() => {
    setSlideDirection('left');
    if (month === 0) {
      setMonth(11);
      setYear(y => y - 1);
    } else {
      setMonth(m => m - 1);
    }
  }, [month]);

  const goToNextMonth = useCallback(() => {
    setSlideDirection('right');
    if (month === 11) {
      setMonth(0);
      setYear(y => y + 1);
    } else {
      setMonth(m => m + 1);
    }
  }, [month]);

  const goToToday = useCallback(() => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
    setSlideDirection('');
  }, []);

  // Day click handler — range selection logic
  const handleDayClick = useCallback((cell) => {
    if (!cell.isCurrentMonth) return;

    if (!startDate || (startDate && endDate)) {
      // Start new selection
      setStartDate(cell.date);
      setEndDate(null);
      setIsSelecting(true);
      setHoverDate(null);
    } else if (isSelecting) {
      // Complete selection
      if (isSameDay(cell.date, startDate)) {
        // Clicked the same date — single select
        setEndDate(cell.date);
      } else if (cell.date < startDate) {
        setEndDate(startDate);
        setStartDate(cell.date);
      } else {
        setEndDate(cell.date);
      }
      setIsSelecting(false);
      setHoverDate(null);
    }
  }, [startDate, endDate, isSelecting]);

  // Hover handler for range preview
  const handleDayHover = useCallback((cell) => {
    if (isSelecting && cell.isCurrentMonth) {
      setHoverDate(cell.date);
    }
  }, [isSelecting]);

  // Clear selection
  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setIsSelecting(false);
    setHoverDate(null);
  }, []);

  // Keyboard nav
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowLeft') goToPrevMonth();
    if (e.key === 'ArrowRight') goToNextMonth();
    if (e.key === 'Escape') clearSelection();
  }, [goToPrevMonth, goToNextMonth, clearSelection]);

  return (
    <div className={styles.wrapper} onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Title Bar */}
      <div className={styles.titleBar}>
        <div className={styles.titleLeft}>
          <div className={styles.logo}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>Wall Calendar</h1>
            <p className={styles.subtitle}>Interactive · Range Selection · Notes</p>
          </div>
        </div>
        <div className={styles.titleRight}>
          <span className={styles.selectionHint}>
            {isSelecting ? (
              <>
                <span className={styles.pulsingDot}></span>
                Click end date to complete range
              </>
            ) : (
              'Click any date to start selecting'
            )}
          </span>
        </div>
      </div>

      <div className={styles.calendarLayout}>
        {/* Calendar Panel */}
        <div className={styles.calendarPanel}>
          <div className={styles.calendarCard}>
            {/* Shadow / depth effect */}
            <div className={styles.cardShadow}></div>
            
            <CalendarHeader
              year={year}
              month={month}
              onPrev={goToPrevMonth}
              onNext={goToNextMonth}
              onToday={goToToday}
            />
            
            <HeroImage month={month} year={year} />
            
            {/* Selection info */}
            <SelectionInfo
              startDate={startDate}
              endDate={endDate}
              onClear={clearSelection}
            />
            
            <CalendarGrid
              year={year}
              month={month}
              startDate={startDate}
              endDate={endDate}
              isSelecting={isSelecting}
              onDayClick={handleDayClick}
              onDayHover={handleDayHover}
              hoverDate={hoverDate}
            />
          </div>
        </div>

        {/* Notes Panel */}
        <div className={styles.notesPanel}>
          <NotesPanel
            month={month}
            year={year}
            startDate={startDate}
            endDate={endDate}
            onClearSelection={clearSelection}
          />
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.legend}>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--accent-primary)', boxShadow: '0 0 6px rgba(129,140,248,0.4)' }}></span>
            <span>Today</span>
          </div>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--holiday-color)', boxShadow: '0 0 6px rgba(244,114,182,0.4)' }}></span>
            <span>Holiday</span>
          </div>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--weekend-color)', opacity: 0.7 }}></span>
            <span>Weekend</span>
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles.rangeLegend}`}></span>
            <span>Selected Range</span>
          </div>
        </div>
        <div className={styles.footerRight}>
          <span className={styles.keys}>
            <kbd>←</kbd> <kbd>→</kbd> Navigate
          </span>
          <span className={styles.keys}>
            <kbd>Esc</kbd> Clear
          </span>
        </div>
      </div>
    </div>
  );
}
