import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useStudy } from '../context/StudyContext';
import { useTasks } from '../hooks/useTasks';
import { useDebounce } from '../hooks/useDebounce';
import TaskCard from '../components/TaskCard';
import SearchBar from '../components/SearchBar';
import { FiPlus, FiX, FiFilter } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = ['All', 'Pending', 'Completed', 'Overdue', 'Revision'];

const schema = yup.object({
  title:    yup.string().required('Title is required'),
  subject:  yup.string().required('Subject is required'),
  topic:    yup.string(),
  deadline: yup.string(),
  priority: yup.string().required(),
  status:   yup.string().required(),
});

export default function Tasks() {
  const { addTask, subjects, topics } = useStudy();
  const [search, setSearch]     = useState('');
  const [tab, setTab]           = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters]   = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const debouncedSearch = useDebounce(search);
  const { byTab } = useTasks(debouncedSearch, filters);
  const displayed = byTab(tab);

  const { register, handleSubmit, reset, watch, formState: { errors } } =
    useForm({ resolver: yupResolver(schema), defaultValues: { priority: 'Medium', status: 'Pending' } });

  const selectedSubject = watch('subject');
  const subjectTopics = topics.filter(t => t.subjectId === selectedSubject);

  const onSubmit = (data) => { addTask(data); reset({ priority: 'Medium', status: 'Pending' }); setShowForm(false); };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">Tasks</h1>
            <p className="page-sub">Manage your study tasks.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-ghost" onClick={() => setShowFilters(p => !p)}>
              <FiFilter size={14} /> Filters
            </button>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              <FiPlus size={15} /> Add Task
            </button>
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Search + Filter bar */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search tasks…" />
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden', marginBottom: '1rem' }}>
              <div className="card card-sm" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <select className="form-control" style={{ width: 'auto', minWidth: 140 }}
                  value={filters.subject || ''} onChange={e => setFilters(p => ({ ...p, subject: e.target.value || undefined }))}>
                  <option value="">All Subjects</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <select className="form-control" style={{ width: 'auto', minWidth: 130 }}
                  value={filters.priority || ''} onChange={e => setFilters(p => ({ ...p, priority: e.target.value || undefined }))}>
                  <option value="">All Priorities</option>
                  {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                </select>
                <select className="form-control" style={{ width: 'auto', minWidth: 140 }}
                  value={filters.status || ''} onChange={e => setFilters(p => ({ ...p, status: e.target.value || undefined }))}>
                  <option value="">All Statuses</option>
                  {['Pending', 'Completed', 'Revision'].map(s => <option key={s}>{s}</option>)}
                </select>
                <button className="btn btn-ghost btn-sm" onClick={() => setFilters({})}>Clear</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="tabs">
          {TABS.map(t => (
            <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {/* Task List */}
        {displayed.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No tasks here</h3>
            <p>{tab === 'All' ? 'Add your first task to get started!' : `No ${tab.toLowerCase()} tasks.`}</p>
          </div>
        ) : (
          <div className="scroll-list">
            {displayed.map(task => <TaskCard key={task.id} task={task} />)}
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setShowForm(false)}>
            <motion.div className="modal" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}>
              <div className="modal-header">
                <span className="modal-title">Add New Task</span>
                <button className="modal-close" onClick={() => setShowForm(false)}><FiX /></button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-group">
                  <label className="form-label">Task Title</label>
                  <input className="form-control" placeholder="e.g. Solve 10 Binary Tree problems" {...register('title')} />
                  {errors.title && <p className="form-error">{errors.title.message}</p>}
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select className="form-control" {...register('subject')}>
                      <option value="">Select subject</option>
                      {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                    {errors.subject && <p className="form-error">{errors.subject.message}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Topic</label>
                    <select className="form-control" {...register('topic')}>
                      <option value="">Select topic</option>
                      {subjectTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Priority</label>
                    <select className="form-control" {...register('priority')}>
                      {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select className="form-control" {...register('status')}>
                      {['Pending', 'Revision'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Deadline</label>
                  <input className="form-control" type="date" {...register('deadline')} />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary"><FiPlus size={14} /> Add Task</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}