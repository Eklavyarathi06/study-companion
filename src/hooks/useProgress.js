import { useMemo } from 'react';
import { useStudy } from '../context/StudyContext';

export function useProgress() {
  const { tasks, topics, subjects } = useStudy();
    console.log("TASKS:", tasks);
  const stats = useMemo(() => {
    const total     = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending   = tasks.filter(t => t.status === 'Pending').length;
    const revision  = tasks.filter(t => t.status === 'Revision').length;
    const pct       = total ? Math.round((completed / total) * 100) : 0;

    const bySubject = subjects.map(s => {
      const subTasks  = tasks.filter(t => t.subject === s.id);
      const subDone   = subTasks.filter(t => t.status === 'Completed').length;
      const subTopics = topics.filter(t => t.subjectId === s.id);
      return {
        name: s.name,
        color: s.color,
        total: subTasks.length,
        completed: subDone,
        pct: subTasks.length ? Math.round((subDone / subTasks.length) * 100) : 0,
        topicsCount: subTopics.length,
      };
    });
const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]

const weekly = days.map(day => ({
  day,
  tasks: 0
}))

tasks.forEach(t => {
  if (t.status !== "Completed" || !t.deadline) return

  const d = new Date(t.deadline)
  const dayName = days[d.getDay()]

  const found = weekly.find(w => w.day === dayName)
  if (found) found.tasks += 1
})

    return { total, completed, pending, revision, pct, bySubject, weekly };
  }, [tasks, topics, subjects]);

  return stats;
}