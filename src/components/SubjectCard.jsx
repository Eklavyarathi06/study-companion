import React, { useState } from 'react';
import { FiTrash2, FiPlus, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useStudy } from '../context/StudyContext';
import { getStatusBadge } from '../utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';

export default function SubjectCard({ subject, onAddTopic }) {
  const { deleteSubject, updateTopic, deleteTopic } = useStudy();
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ borderTop: `3px solid ${subject.color}` }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="color-dot" style={{ background: subject.color }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{subject.name}</h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginLeft: '1.25rem' }}>{subject.description}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button className="btn btn-ghost btn-sm btn-icon" onClick={() => onAddTopic(subject.id)} title="Add Topic">
            <FiPlus size={14} />
          </button>
          <button className="btn btn-danger btn-sm btn-icon" onClick={() => deleteSubject(subject.id)} title="Delete">
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>

      {/* Topic count + toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="badge badge-purple">{subject.topics.length} topics</span>
        {subject.topics.length > 0 && (
          <button className="btn btn-ghost btn-sm" style={{ gap: '0.3rem' }} onClick={() => setOpen(p => !p)}>
            {open ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
            {open ? 'Hide' : 'Show'} topics
          </button>
        )}
      </div>

      {/* Topics list */}
      <AnimatePresence>
        {open && subject.topics.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="divider" />
            <div className="scroll-list">
              {subject.topics.map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.75rem', background: 'var(--surface2)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.15rem' }}>{t.name}</div>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <span className={`badge badge-gray`}>{t.difficulty}</span>
                      <span className={`badge ${getStatusBadge(t.status)}`}>{t.status}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <select
                      value={t.status}
                      onChange={e => updateTopic(t.id, { status: e.target.value })}
                      style={{ fontSize: '0.75rem', background: 'var(--surface3)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px', padding: '0.2rem 0.4rem' }}
                    >
                      {['Not Started', 'In Progress', 'Completed', 'Needs Revision'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <button className="btn btn-danger btn-sm btn-icon" onClick={() => deleteTopic(t.id)}>
                      <FiTrash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}