import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import RevisionList from '../components/revisionList';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { FiPlus, FiX } from 'react-icons/fi';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export default function Revision() {
  const { revisions, subjects, topics, addRevision } = useStudy();
  const [showForm, setShowForm]   = useState(false);
  const [calDate, setCalDate]     = useState(new Date());
  const [form, setForm]           = useState({ topicId: '', revisionDate: '' });

  const selectedTopic = topics.find(t => t.id === form.topicId);
  const dayRevisions  = revisions.filter(r => r.revisionDate === format(calDate, 'yyyy-MM-dd'));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.topicId || !form.revisionDate) return;
    const topic = topics.find(t => t.id === form.topicId);
    addRevision({
      topicId:      form.topicId,
      topicName:    topic?.name || '',
      subjectId:    topic?.subjectId || '',
      revisionDate: form.revisionDate,
    });
    setForm({ topicId: '', revisionDate: '' });
    setShowForm(false);
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">Revision Planner</h1>
            <p className="page-sub">Schedule and track your revision sessions.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            <FiPlus size={15} /> Schedule Revision
          </button>
        </div>
      </div>

      <div className="page-body">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Calendar */}
          <div>
            <div className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>📅 Revision Calendar</div>
              <Calendar onChange={setCalDate} value={calDate}
                tileContent={({ date }) => {
                  const hasRevision = revisions.some(r => r.revisionDate === format(date, 'yyyy-MM-dd'));
                  return hasRevision ? <div style={{ width: 6, height: 6, background: '#6c63ff', borderRadius: '50%', margin: '0 auto' }} /> : null;
                }}
              />
            </div>
            {dayRevisions.length > 0 && (
              <div className="card">
                <div style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.88rem' }}>
                  📌 Revisions on {format(calDate, 'MMM d, yyyy')}
                </div>
                <div className="scroll-list">
                  {dayRevisions.map(r => {
                    const sub = subjects.find(s => s.id === r.subjectId);
                    return (
                      <div key={r.id} style={{ padding: '0.5rem 0.75rem', background: 'var(--surface2)', borderRadius: '8px', fontSize: '0.85rem' }}>
                        <strong>{r.topicName}</strong>
                        <span style={{ color: 'var(--muted)', marginLeft: '0.5rem' }}>· {sub?.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* All revisions */}
          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>📋 All Scheduled Revisions</div>
            <RevisionList revisions={revisions} />
          </div>
        </div>
      </div>

      {/* Add Revision Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setShowForm(false)}>
            <motion.div className="modal" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}>
              <div className="modal-header">
                <span className="modal-title">Schedule Revision</span>
                <button className="modal-close" onClick={() => setShowForm(false)}><FiX /></button>
              </div>
              <form onSubmit={onSubmit}>
                <div className="form-group">
                  <label className="form-label">Select Topic</label>
                  <select className="form-control" value={form.topicId} onChange={e => setForm(p => ({ ...p, topicId: e.target.value }))}>
                    <option value="">Choose a topic…</option>
                    {subjects.map(s => (
                      <optgroup key={s.id} label={s.name}>
                        {topics.filter(t => t.subjectId === s.id).map(t => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Revision Date</label>
                  <input className="form-control" type="date" value={form.revisionDate}
                    onChange={e => setForm(p => ({ ...p, revisionDate: e.target.value }))} />
                </div>
                {selectedTopic && (
                  <div style={{ padding: '0.65rem', background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.2)', borderRadius: '10px', fontSize: '0.82rem', marginBottom: '1rem' }}>
                    📌 <strong>{selectedTopic.name}</strong> — {selectedTopic.difficulty} · {selectedTopic.status}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary"><FiPlus size={14} /> Schedule</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}