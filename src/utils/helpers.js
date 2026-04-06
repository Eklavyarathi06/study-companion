import { format, isPast, isToday, isTomorrow, parseISO } from 'date-fns';

export const PRIORITY_COLORS = { High: 'red', Medium: 'yellow', Low: 'green' };
export const STATUS_COLORS   = {
  'Not Started':    'gray',
  'In Progress':    'blue',
  'Completed':      'green',
  'Needs Revision': 'yellow',
};

export const SUBJECT_COLORS = [
  '#6c63ff', '#48ffa0', '#ffd93d', '#ff6b6b',
  '#60a5fa', '#f472b6', '#34d399', '#fb923c',
];

export function formatDeadline(dateStr) {
  if (!dateStr) return '';
  const d = parseISO(dateStr);
  if (isToday(d))    return 'Due Today';
  if (isTomorrow(d)) return 'Due Tomorrow';
  if (isPast(d))     return `Overdue (${format(d, 'MMM d')})`;
  return `Due ${format(d, 'MMM d')}`;
}

export function getPriorityBadge(priority) {
  return `badge-${PRIORITY_COLORS[priority] || 'gray'}`;
}

export function getStatusBadge(status) {
  return `badge-${STATUS_COLORS[status] || 'gray'}`;
}

export function uid() {
  return Math.random().toString(36).slice(2, 9);
}