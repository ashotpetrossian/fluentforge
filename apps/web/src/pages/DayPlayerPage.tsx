import { Navigate, useParams } from 'react-router-dom';
import { getLessonByDay } from '../lessons';
import { LessonPage } from './LessonPage';

/** Renders Day 1 and Day 2; any other day returns cleanly to Course Home. */
export function DayPlayerPage() {
  const { day } = useParams();
  const num = Number.parseInt(day ?? '', 10);
  const lesson = Number.isInteger(num) ? getLessonByDay(num) : null;
  if (lesson) return <LessonPage key={lesson.id} lesson={lesson} />;
  return <Navigate to="/" replace />;
}
