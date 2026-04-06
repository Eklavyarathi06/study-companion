import React from 'react';
import { useProgress } from '../hooks/useprogress';
import { useStudy } from '../context/StudyContext';
import { WeeklyChart, SubjectPieChart } from '../components/Progresschart';
import { FiBook, FiCheckCircle, FiClock, FiRefreshCw } from 'react-icons/fi';

export default function Dashboard() {
  const { total, completed, pending, revision, pct, bySubject, weekly } = useProgress();
  const { tasks, revisions, subjects } = useStudy();

  const overdueCount = tasks.filter(t => {
    if (t.status === 'Completed') return false;
    if (!t.deadline) return false;
    return new Date(t.deadline) < new Date();
  }).length;

  const upcomingRevisions = revisions.slice(0, 3);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-sub">Welcome back! Here's your study overview.</p>
      </div>

      <div className="page-body">
        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
          {[
            { icon: '📚', label: 'Total Tasks',     value: total,     color: '#6c63ff', bg: 'rgba(108,99,255,0.12)' },
            { icon: '✅', label: 'Completed',       value: completed, color: '#48ffa0', bg: 'rgba(72,255,160,0.12)' },
            { icon: '⏳', label: 'Pending',         value: pending,   color: '#ffd93d', bg: 'rgba(255,217,61,0.12)' },
            { icon: '🔁', label: 'Revision',        value: revision,  color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-icon" style={{ background: s.bg }}>
                <span style={{ fontSize: '1.2rem' }}>{s.icon}</span>
              </div>
              <div className="stat-info">
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
                {s.label === 'Total Tasks' && (
                  <div className="progress-bar-wrap">
                    <div className="progress-bar-fill" style={{ width: `${pct}%`, background: s.color }} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
         <div className="card">
  <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>
    📈 Weekly Productivity
  </div>

  {tasks.length === 0 ? (
    <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
      No productivity data yet 📉
    </p>
  ) : (
    <WeeklyChart data={weekly} />
  )}
</div>
        </div>

        {/* Subject progress bars + upcoming revisions */}
        <div className="grid-2">
          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>📊 Subject Completion</div>
            <div className="scroll-list">
              {bySubject.map(s => (
                <div key={s.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{s.name}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{s.completed}/{s.total} tasks · {s.pct}%</span>
                  </div>
                  <div className="progress-bar-wrap" style={{ marginBottom: '0.25rem' }}>
                    <div className="progress-bar-fill" style={{ width: `${s.pct}%`, background: s.color }} />
                  </div>
                </div>
              ))}
              {bySubject.length === 0 && <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Add subjects to see progress.</p>}
            </div>
          </div>

          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>🔁 Upcoming Revisions</div>
            {upcomingRevisions.length === 0 ? (
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>No revisions scheduled.</p>
            ) : (
              <div className="scroll-list">
                {upcomingRevisions.map(r => {
                  const sub = subjects.find(s => s.id === r.subjectId);
                  return (
                    <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', background: 'var(--surface2)', borderRadius: '8px' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{r.topicName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{sub?.name}</div>
                      </div>
                      <span className="badge badge-blue">{r.revisionDate}</span>
                    </div>
                  );
                })}
              </div>
            )}
            {overdueCount > 0 && (
              <div style={{ marginTop: '1rem', padding: '0.65rem', background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.2)', borderRadius: '10px', fontSize: '0.82rem', color: 'var(--danger)' }}>
                ⚠️ {overdueCount} overdue task{overdueCount > 1 ? 's' : ''} need attention!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}