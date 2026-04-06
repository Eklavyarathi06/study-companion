import React from 'react';
import { FiTrash2, FiCalendar } from 'react-icons/fi';
import { useStudy } from '../context/StudyContext';
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns';

function getRevisionBadge(dateStr) {
  const d = parseISO(dateStr);
  if (isToday(d))    return { label: 'Today', cls: 'badge-red' };
  if (isTomorrow(d)) return { label: 'Tomorrow', cls: 'badge-yellow' };
  if (isPast(d))     return { label: 'Overdue', cls: 'badge-red' };
  return { label: format(d, 'MMM d'), cls: 'badge-blue' };
}

export default function RevisionList({ revisions }) {
  const { subjects, deleteRevision } = useStudy();

  if (!revisions.length) return (
    <div className="empty-state">
      <div className="empty-icon">📅</div>
      <h3>No revisions scheduled</h3>
      <p>Schedule a revision from the Subjects page.</p>
    </div>
  );

  return (
    <div className="scroll-list">
      {revisions.map(r => {
        const subject = subjects.find(s => s.id === r.subjectId);
        const badge   = getRevisionBadge(r.revisionDate);
        return (
          <div key={r.id} className="card card-sm" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', borderLeft: `3px solid ${subject?.color || '#6c63ff'}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
              <FiCalendar size={16} color="var(--muted)" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.2rem' }}>{r.topicName}</div>
                <div style={{ fontSize: '0.77rem', color: 'var(--muted)' }}>{subject?.name || ''}</div>
              </div>
            </div>
            <span className={`badge ${badge.cls}`}>{badge.label}</span>
            <button className="btn btn-danger btn-sm btn-icon" onClick={() => deleteRevision(r.id)}>
              <FiTrash2 size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
}