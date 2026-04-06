import { useMemo } from 'react';
import { useStudy } from '../context/StudyContext';
import { isPast, parseISO } from 'date-fns';

export function useTasks(search = '', filters = {}) {
  const { tasks, subjects } = useStudy();

  const enriched = useMemo(() => tasks.map(t => {
    const isOverdue = t.status !== 'Completed' && t.deadline && isPast(parseISO(t.deadline));
    return { ...t, isOverdue };
  }), [tasks]);

  const filtered = useMemo(() => {
    return enriched.filter(t => {
      if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (filters.subject && t.subject !== filters.subject) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.status && t.status !== filters.status) return false;
      return true;
    });
  }, [enriched, search, filters]);

  const byTab = (tab) => {
    if (tab === 'All')      return filtered;
    if (tab === 'Pending')  return filtered.filter(t => t.status === 'Pending' && !t.isOverdue);
    if (tab === 'Completed')return filtered.filter(t => t.status === 'Completed');
    if (tab === 'Overdue')  return filtered.filter(t => t.isOverdue);
    if (tab === 'Revision') return filtered.filter(t => t.status === 'Revision');
    return filtered;
  };

  return { tasks: enriched, filtered, byTab };
}