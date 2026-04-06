import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useStudy } from '../context/StudyContext';
import { useSubjects } from '../hooks/useSubjects';
import { useDebounce } from '../hooks/useDebounce';
import SubjectCard from '../components/SubjectCard';
import SearchBar from '../components/SearchBar';
import { FiPlus, FiX } from 'react-icons/fi';
import { SUBJECT_COLORS } from '../utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';

const subjectSchema = yup.object({
  name: yup.string().required('Subject name is required').min(2, 'Too short'),
  description: yup.string(),
  color: yup.string().required(),
});

const topicSchema = yup.object({
  name: yup.string().required('Topic name is required'),
  difficulty: yup.string().required(),
  status: yup.string().required(),
  notes: yup.string(),
});

export default function Subjects() {
  const { addSubject, addTopic } = useStudy();
  const [search, setSearch]         = useState('');
  const [showSubForm, setShowSubForm] = useState(false);
  const [topicSubjectId, setTopicSubjectId] = useState(null);
  const debouncedSearch = useDebounce(search);
  const { filtered } = useSubjects(debouncedSearch);

  const { register: regSub, handleSubmit: hsSub, reset: resetSub, watch: watchSub, setValue: setSub, formState: { errors: errSub } } =
    useForm({ resolver: yupResolver(subjectSchema), defaultValues: { color: SUBJECT_COLORS[0] } });

  const { register: regTop, handleSubmit: hsTop, reset: resetTop, formState: { errors: errTop } } =
    useForm({ resolver: yupResolver(topicSchema), defaultValues: { difficulty: 'Medium', status: 'Not Started' } });

  const selectedColor = watchSub('color');

  const onSubSubmit = (data) => { addSubject(data); resetSub({ color: SUBJECT_COLORS[0] }); setShowSubForm(false); };
  const onTopSubmit = (data) => { addTopic({ ...data, subjectId: topicSubjectId }); resetTop({ difficulty: 'Medium', status: 'Not Started' }); setTopicSubjectId(null); };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">Subjects</h1>
            <p className="page-sub">Manage your subjects and topics.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowSubForm(true)}>
            <FiPlus size={15} /> Add Subject
          </button>
        </div>
      </div>

      <div className="page-body">
        <div style={{ marginBottom: '1.5rem' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search subjects or topics…" />
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h3>No subjects found</h3>
            <p>Add your first subject to get started.</p>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map(s => (
              <SubjectCard key={s.id} subject={s} onAddTopic={(id) => setTopicSubjectId(id)} />
            ))}
          </div>
        )}
      </div>

      {/* Add Subject Modal */}
      <AnimatePresence>
        {showSubForm && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setShowSubForm(false)}>
            <motion.div className="modal" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}>
              <div className="modal-header">
                <span className="modal-title">Add New Subject</span>
                <button className="modal-close" onClick={() => setShowSubForm(false)}><FiX /></button>
              </div>
              <form onSubmit={hsSub(onSubSubmit)}>
                <div className="form-group">
                  <label className="form-label">Subject Name</label>
                  <input className="form-control" placeholder="e.g. Data Structures" {...regSub('name')} />
                  {errSub.name && <p className="form-error">{errSub.name.message}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input className="form-control" placeholder="Brief description…" {...regSub('description')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Color Label</label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {SUBJECT_COLORS.map(c => (
                      <button type="button" key={c} onClick={() => setSub('color', c)}
                        style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: selectedColor === c ? '3px solid white' : '3px solid transparent', cursor: 'pointer' }} />
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setShowSubForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary"><FiPlus size={14} /> Add Subject</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Topic Modal */}
      <AnimatePresence>
        {topicSubjectId && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setTopicSubjectId(null)}>
            <motion.div className="modal" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}>
              <div className="modal-header">
                <span className="modal-title">Add New Topic</span>
                <button className="modal-close" onClick={() => setTopicSubjectId(null)}><FiX /></button>
              </div>
              <form onSubmit={hsTop(onTopSubmit)}>
                <div className="form-group">
                  <label className="form-label">Topic Name</label>
                  <input className="form-control" placeholder="e.g. Binary Trees" {...regTop('name')} />
                  {errTop.name && <p className="form-error">{errTop.name.message}</p>}
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Difficulty</label>
                    <select className="form-control" {...regTop('difficulty')}>
                      {['Easy', 'Medium', 'Hard'].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select className="form-control" {...regTop('status')}>
                      {['Not Started', 'In Progress', 'Completed', 'Needs Revision'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Notes</label>
                  <textarea className="form-control" rows={3} placeholder="Any notes…" {...regTop('notes')} />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setTopicSubjectId(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary"><FiPlus size={14} /> Add Topic</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}