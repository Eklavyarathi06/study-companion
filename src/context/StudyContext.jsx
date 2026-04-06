import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const StudyContext = createContext();
const getData = (key) => {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function StudyProvider({ children }) {
   const [subjects, setSubjects] = useState(() => getData("sc_subjects"))
const [topics, setTopics] = useState(() => getData("sc_topics"))
const [tasks, setTasks] = useState(() => getData("sc_tasks"))
const [revisions, setRevisions] = useState(() => getData("sc_revisions"))

  useEffect(() => { localStorage.setItem('sc_subjects',  JSON.stringify(subjects));  }, [subjects]);
  useEffect(() => { localStorage.setItem('sc_topics',    JSON.stringify(topics));    }, [topics]);
  useEffect(() => { localStorage.setItem('sc_tasks',     JSON.stringify(tasks));     }, [tasks]);
  useEffect(() => { localStorage.setItem('sc_revisions', JSON.stringify(revisions)); }, [revisions]);

  // Subjects CRUD
const addSubject = (data) => {
  // 🔥 Prevent duplicate subjects
  if (subjects.some(s => s.name.toLowerCase() === data.name.toLowerCase())) {
    toast.error("Subject already exists")
    return
  }

  const s = { ...data, id: 's' + Date.now() }
  setSubjects(prev => [...prev, s])
  toast.success("Subject added!")
}
  const deleteSubject = (id) => {
    setSubjects(p => p.filter(s => s.id !== id));
    setTopics(p => p.filter(t => t.subjectId !== id));
    toast.success('Subject deleted.');
  };

  // Topics CRUD
  const addTopic = (data) => {
    const t = { ...data, id: 't' + Date.now() };
    setTopics(p => [...p, t]);
    toast.success('Topic added!');
  };
  const updateTopic = (id, data) => {
    setTopics(p => p.map(t => t.id === id ? { ...t, ...data } : t));
    toast.success('Topic updated!');
  };
  const deleteTopic = (id) => {
    setTopics(p => p.filter(t => t.id !== id));
    toast.success('Topic deleted.');
  };

  // Tasks CRUD
  const addTask = (data) => {
    const t = { ...data, id: 'tk' + Date.now() };
    setTasks(p => [...p, t]);
    toast.success('Task created!');
  };
  const updateTask = (id, data) => {
    setTasks(p => p.map(t => t.id === id ? { ...t, ...data } : t));
  };
  const deleteTask = (id) => {
    setTasks(p => p.filter(t => t.id !== id));
    toast.success('Task deleted.');
  };
  const completeTask = (id) => {
    setTasks(p => p.map(t => t.id === id ? { ...t, status: 'Completed' } : t));
    toast.success('Task completed! 🎉');
  };

  // Revisions CRUD
  const addRevision = (data) => {
    const r = { ...data, id: 'r' + Date.now() };
    setRevisions(p => [...p, r]);
    toast.success('Revision scheduled!');
  };
  const deleteRevision = (id) => {
    setRevisions(p => p.filter(r => r.id !== id));
    toast.success('Revision removed.');
  };

  return (
    <StudyContext.Provider value={{
      subjects, topics, tasks, revisions,
      addSubject, deleteSubject,
      addTopic, updateTopic, deleteTopic,
      addTask, updateTask, deleteTask, completeTask,
      addRevision, deleteRevision,
    }}>
      {children}
    </StudyContext.Provider>
  );
}

export const useStudy = () => useContext(StudyContext);