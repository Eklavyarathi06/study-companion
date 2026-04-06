import { useMemo } from 'react';
import { useStudy } from '../context/StudyContext';

export function useSubjects(search = '') {
  const { subjects, topics } = useStudy();

  const withTopics = useMemo(() => subjects.map(s => ({
    ...s,
    topics: topics.filter(t => t.subjectId === s.id),
  })), [subjects, topics]);

  const filtered = useMemo(() => {
    if (!search) return withTopics;
    return withTopics.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.topics.some(t => t.name.toLowerCase().includes(search.toLowerCase()))
    );
  }, [withTopics, search]);

  return { subjects: withTopics, filtered };
}