/**
 * Calendar utility functions
 */

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const MONTH_THEMES = {
  0: { image: '/hero-winter.png', accent: '#64B5F6', gradient: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)' },
  1: { image: '/hero-winter.png', accent: '#90CAF9', gradient: 'linear-gradient(135deg, #1a237e 0%, #283593 100%)' },
  2: { image: '/hero-spring.png', accent: '#F48FB1', gradient: 'linear-gradient(135deg, #880e4f 0%, #ad1457 100%)' },
  3: { image: '/hero-spring.png', accent: '#CE93D8', gradient: 'linear-gradient(135deg, #4a148c 0%, #6a1b9a 100%)' },
  4: { image: '/hero-spring.png', accent: '#A5D6A7', gradient: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)' },
  5: { image: '/hero-summer.png', accent: '#80DEEA', gradient: 'linear-gradient(135deg, #006064 0%, #00838f 100%)' },
  6: { image: '/hero-summer.png', accent: '#FFE082', gradient: 'linear-gradient(135deg, #e65100 0%, #f57c00 100%)' },
  7: { image: '/hero-summer.png', accent: '#FFCC80', gradient: 'linear-gradient(135deg, #bf360c 0%, #d84315 100%)' },
  8: { image: '/hero-autumn.png', accent: '#FFAB91', gradient: 'linear-gradient(135deg, #3e2723 0%, #5d4037 100%)' },
  9: { image: '/hero-autumn.png', accent: '#FFE0B2', gradient: 'linear-gradient(135deg, #e65100 0%, #ff6d00 100%)' },
  10: { image: '/hero-autumn.png', accent: '#BCAAA4', gradient: 'linear-gradient(135deg, #3e2723 0%, #4e342e 100%)' },
  11: { image: '/hero-winter.png', accent: '#B3E5FC', gradient: 'linear-gradient(135deg, #01579b 0%, #0277bd 100%)' },
};

// US holidays
export const HOLIDAYS = {
  '1-1': 'New Year\'s Day',
  '2-14': 'Valentine\'s Day',
  '3-17': 'St. Patrick\'s Day',
  '7-4': 'Independence Day',
  '10-31': 'Halloween',
  '12-25': 'Christmas Day',
  '12-31': 'New Year\'s Eve',
  '1-26': 'Republic Day',
  '8-15': 'Independence Day',
  '10-2': 'Gandhi Jayanti',
};

/**
 * Get the number of days in a month
 */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Get the day of week for the first day of a month (0 = Monday, 6 = Sunday)
 */
export function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Convert Sunday=0 to Monday-based index
}

/**
 * Generate calendar grid data for a month
 */
export function generateCalendarGrid(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month === 0 ? 11 : month - 1);

  const grid = [];

  // Previous month's trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    grid.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      isPrevMonth: true,
      date: new Date(year, month - 1, daysInPrevMonth - i),
    });
  }

  // Current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i);
    const holidayKey = `${month + 1}-${i}`;
    grid.push({
      day: i,
      isCurrentMonth: true,
      isPrevMonth: false,
      isToday: isToday(date),
      holiday: HOLIDAYS[holidayKey] || null,
      date,
    });
  }

  // Next month's leading days
  const remaining = 42 - grid.length; // 6 rows * 7 cols
  for (let i = 1; i <= remaining; i++) {
    grid.push({
      day: i,
      isCurrentMonth: false,
      isPrevMonth: false,
      date: new Date(year, month + 1, i),
    });
  }

  return grid;
}

/**
 * Check if a date is today
 */
export function isToday(date) {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if a date is within a range
 */
export function isInRange(date, startDate, endDate) {
  if (!startDate || !endDate) return false;
  const time = date.getTime();
  const start = Math.min(startDate.getTime(), endDate.getTime());
  const end = Math.max(startDate.getTime(), endDate.getTime());
  return time >= start && time <= end;
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1, date2) {
  if (!date1 || !date2) return false;
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
}

/**
 * Format a date for display
 */
export function formatDate(date) {
  if (!date) return '';
  return `${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

/**
 * Get a date key for localStorage
 */
export function getDateKey(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/**
 * Get range key for notes
 */
export function getRangeKey(start, end) {
  return `${getDateKey(start)}_${getDateKey(end)}`;
}
