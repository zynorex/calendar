'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { formatDate, getDateKey, getRangeKey, MONTH_NAMES } from '@/utils/calendarHelpers';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import styles from './NotesPanel.module.css';

export default function NotesPanel({ month, year, startDate, endDate, onClearSelection }) {
  const [notes, setNotes, isLoaded] = useLocalStorage('calendar-notes', {});
  const [currentNote, setCurrentNote] = useState('');
  const [editingKey, setEditingKey] = useState(null);
  const [showSaved, setShowSaved] = useState(false);
  const textareaRef = useRef(null);
  const monthKey = `month-${year}-${month}`;

  // Get context key for the notes
  const getContextKey = useCallback(() => {
    if (startDate && endDate) {
      return getRangeKey(startDate, endDate);
    }
    return monthKey;
  }, [startDate, endDate, monthKey]);

  // Load note for current context
  useEffect(() => {
    if (!isLoaded) return;
    const key = getContextKey();
    if (notes[key]) {
      setCurrentNote(notes[key].text || '');
    } else {
      setCurrentNote('');
    }
    setEditingKey(key);
  }, [getContextKey, isLoaded, notes]);

  // Save note
  const handleSave = useCallback(() => {
    const key = getContextKey();
    if (currentNote.trim()) {
      setNotes(prev => ({
        ...prev,
        [key]: {
          text: currentNote,
          updatedAt: new Date().toISOString(),
          label: startDate && endDate
            ? `${formatDate(startDate)} → ${formatDate(endDate)}`
            : `${MONTH_NAMES[month]} ${year}`,
        }
      }));
    } else {
      // Remove empty notes
      setNotes(prev => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  }, [currentNote, getContextKey, setNotes, startDate, endDate, month, year]);

  // Auto-save on blur
  const handleBlur = useCallback(() => {
    handleSave();
  }, [handleSave]);

  // Get context label
  const getContextLabel = () => {
    if (startDate && endDate) {
      return `${formatDate(startDate)} → ${formatDate(endDate)}`;
    }
    return `${MONTH_NAMES[month]} ${year} — General Notes`;
  };

  // Get all notes for current month
  const monthNotes = Object.entries(notes).filter(([key, note]) => {
    return key.startsWith(`month-${year}-${month}`) || key.includes(`${year}-${month + 1}-`);
  }).sort((a, b) => new Date(b[1].updatedAt) - new Date(a[1].updatedAt));

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <div className={styles.headerLeft}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <line x1="10" y1="9" x2="8" y2="9"/>
          </svg>
          <span className={styles.headerTitle}>Notes</span>
        </div>
        {showSaved && (
          <span className={styles.savedBadge}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Saved
          </span>
        )}
      </div>

      {/* Context indicator */}
      <div className={styles.context}>
        <span className={styles.contextDot}></span>
        <span className={styles.contextLabel}>{getContextLabel()}</span>
        {startDate && endDate && (
          <button className={styles.clearBtn} onClick={onClearSelection} title="Clear selection">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        )}
      </div>

      {/* Text area */}
      <div className={styles.editorWrapper}>
        <textarea
          ref={textareaRef}
          className={styles.editor}
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          onBlur={handleBlur}
          placeholder={startDate ? 'Add notes for this date range...' : 'Add notes for this month...'}
          spellCheck={false}
        />
      </div>

      {/* Save button */}
      <div className={styles.actions}>
        <button className={styles.saveBtn} onClick={handleSave}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
            <polyline points="17 21 17 13 7 13 7 21"/>
            <polyline points="7 3 7 8 15 8"/>
          </svg>
          Save Note
        </button>
      </div>

      {/* Recent notes */}
      {monthNotes.length > 0 && (
        <div className={styles.recentNotes}>
          <div className={styles.recentHeader}>
            <span>Recent Notes</span>
            <span className={styles.noteCount}>{monthNotes.length}</span>
          </div>
          <div className={styles.notesList}>
            {monthNotes.slice(0, 5).map(([key, note]) => (
              <div key={key} className={styles.noteItem}>
                <div className={styles.noteLabel}>{note.label}</div>
                <div className={styles.notePreview}>
                  {note.text.length > 80 ? note.text.substring(0, 80) + '...' : note.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
