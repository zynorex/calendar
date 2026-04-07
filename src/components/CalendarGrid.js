'use client';
import { useMemo, useCallback } from 'react';
import { DAY_NAMES, generateCalendarGrid, isSameDay, isInRange } from '@/utils/calendarHelpers';
import styles from './CalendarGrid.module.css';

export default function CalendarGrid({
  year,
  month,
  startDate,
  endDate,
  isSelecting,
  onDayClick,
  onDayHover,
  hoverDate,
}) {
  const grid = useMemo(() => generateCalendarGrid(year, month), [year, month]);

  const getEffectiveEnd = useCallback(() => {
    if (isSelecting && hoverDate) return hoverDate;
    return endDate;
  }, [isSelecting, hoverDate, endDate]);

  const getDayClasses = useCallback((cell) => {
    const classes = [styles.day];
    const effectiveEnd = getEffectiveEnd();

    if (!cell.isCurrentMonth) classes.push(styles.otherMonth);
    if (cell.isToday) classes.push(styles.today);
    if (cell.holiday) classes.push(styles.holiday);

    // Weekend check (Sat = index 5, Sun = index 6 in grid)
    const dayOfWeek = cell.date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) classes.push(styles.weekend);

    // Selection states
    if (startDate && isSameDay(cell.date, startDate)) {
      classes.push(styles.rangeStart);
    }
    if (effectiveEnd && isSameDay(cell.date, effectiveEnd)) {
      classes.push(styles.rangeEnd);
    }
    if (startDate && effectiveEnd && isInRange(cell.date, startDate, effectiveEnd)) {
      classes.push(styles.inRange);
    }
    if (startDate && effectiveEnd && isSameDay(startDate, effectiveEnd) && isSameDay(cell.date, startDate)) {
      classes.push(styles.singleSelect);
    }

    return classes.join(' ');
  }, [startDate, endDate, hoverDate, isSelecting, getEffectiveEnd]);

  return (
    <div className={styles.gridContainer}>
      {/* Day headers */}
      <div className={styles.dayHeaders}>
        {DAY_NAMES.map((day, i) => (
          <div
            key={day}
            className={`${styles.dayHeader} ${i >= 5 ? styles.weekendHeader : ''}`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className={styles.grid}>
        {grid.map((cell, index) => (
          <button
            key={`${cell.date.toISOString()}-${index}`}
            className={getDayClasses(cell)}
            onClick={() => onDayClick(cell)}
            onMouseEnter={() => onDayHover && onDayHover(cell)}
            disabled={!cell.isCurrentMonth}
            title={cell.holiday || undefined}
            style={{ animationDelay: `${(index % 7) * 20}ms` }}
          >
            <span className={styles.dayNumber}>{cell.day}</span>
            {cell.isToday && <span className={styles.todayDot}></span>}
            {cell.holiday && <span className={styles.holidayDot} title={cell.holiday}></span>}
          </button>
        ))}
      </div>
    </div>
  );
}
