import React from 'react';
import { FiCheck, FiTrash2, FiClock, FiFlag } from 'react-icons/fi';
import { useStudy } from '../context/StudyContext';
import { formatDeadline, getPriorityBadge } from '../utils/helpers';
import { motion } from 'framer-motion';

export default function TaskCard({ task }) {
  const { completeTask, deleteTask, subjects } = useStudy();
  const subject = subjects.find(s => s.id === task.subject);
  const isOverdue = task.isOverdue;

  return (
    <motion.div
      className="card card-sm"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        borderLeft: `3px solid ${subject?.color || '#6c63ff'}`,
        opacity: task.status === 'Completed' ? 0.65 : 1,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        {/* Complete button */}
        <button
          className={`btn btn-sm btn-icon ${task.status === 'Completed' ? 'btn-success' : 'btn-ghost'}`}
          style={{ marginTop: '2px', flexShrink: 0 }}
          onClick={() => task.status !== 'Completed' && completeTask(task.id)}
          disabled={task.status === 'Completed'}
        >
          <FiCheck size={13} />
        </button>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: '0.9rem', textDecoration: task.status === 'Completed' ? 'line-through' : 'none', marginBottom: '0.35rem' }}>
            {task.title}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {subject && (
              <span className="badge" style={{ background: `${subject.color}22`, color: subject.color }}>
                {subject.name}
              </span>
            )}
            <span className={`badge ${getPriorityBadge(task.priority)}`}>
              <FiFlag size={9} style={{ marginRight: '3px' }} />{task.priority}
            </span>
            {task.deadline && (
              <span className={`badge ${isOverdue ? 'badge-red' : 'badge-gray'}`}>
                <FiClock size={9} style={{ marginRight: '3px' }} />
                {formatDeadline(task.deadline)}
              </span>
            )}
            <span className={`badge badge-gray`}>{task.status}</span>
          </div>
        </div>

        <button className="btn btn-danger btn-sm btn-icon" onClick={() => deleteTask(task.id)} style={{ flexShrink: 0 }}>
          <FiTrash2 size={13} />
        </button>
      </div>
    </motion.div>
  );
}