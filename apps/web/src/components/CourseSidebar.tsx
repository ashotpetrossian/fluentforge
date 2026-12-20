import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LESSONS, SECTION_COUNT } from '../lessons';
import { COURSE_WEEKS } from '../lib/weeks';
import { IconArrowRight, IconSettings, IconShield, IconSpark } from './Icons';

interface CourseSidebarProps {
  totalDone: number;
  ready?: boolean;
}

export function CourseSidebar({ totalDone, ready = true }: CourseSidebarProps) {
  const { profile, quota } = useApp();
  const interests = profile?.interests ?? [];
  const aiOnline = quota?.aiMode === 'online';
  const totalSections = LESSONS.length * SECTION_COUNT;
  const pct = totalSections > 0 ? Math.round((totalDone / totalSections) * 100) : 0;

  return (
    <aside className="ff-course-aside">
      <div className="ff-stack-sm" style={{ gap: 6 }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ff-cloth)' }}>Active Course</div>
        <h2 style={{ fontSize: '1.22rem', letterSpacing: '-0.02em' }}>Pre-Intermediate → Intermediate</h2>
        <p className="ff-muted" style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
          CEFR A2 to B1 · American English · About 40 minutes a day.
        </p>
      </div>

      <div className="ff-setup-section" style={{ paddingTop: 18 }}>
        <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ff-ink)' }}>Your Progress</div>
        <div className="ff-muted" style={{ fontSize: '0.86rem' }}>
          <strong style={{ color: 'var(--ff-ink)' }}>
            {totalDone} / {totalSections}
          </strong>{' '}
          sections finished across {COURSE_WEEKS.length} weeks ({LESSONS.length} lessons)
        </div>
        <div className="ff-bar-track" style={{ height: 7 }}>
          {ready && <div className="ff-bar-fill" style={{ width: `${pct}%` }} />}
        </div>
        <div>
          <Link to="/profile" className="ff-btn ff-btn-sm" data-testid="dashboard-profile-link">
            <span>View Profile &amp; Charts</span>
            <IconArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="ff-setup-section" style={{ paddingTop: 18 }}>
        <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ff-ink)' }}>Your Topics of Enjoyment</div>
        {interests.length > 0 ? (
          <div className="ff-row" style={{ gap: 7 }} data-testid="dashboard-topics">
            {interests.map((topic) => (
              <span key={topic} className="ff-topic-tag">
                {topic}
              </span>
            ))}
          </div>
        ) : (
          <p className="ff-muted" style={{ fontSize: '0.84rem' }}>
            No topics yet. Add some in Settings so your AI coach uses examples you enjoy.
          </p>
        )}
        <div>
          <Link to="/settings" className="ff-btn ff-btn-sm">
            <IconSettings size={14} />
            <span>Edit Profile &amp; Topics</span>
          </Link>
        </div>
      </div>

      <div className="ff-setup-section" style={{ paddingTop: 18, marginTop: 'auto' }}>
        <ul className="ff-launch-checklist">
          <li>
            <IconShield size={16} />
            <span>Your answers save automatically on this laptop as you work.</span>
          </li>
          <li>
            <IconSpark size={16} />
            <span>{aiOnline ? 'Your free AI coach is connected.' : 'Add your free Gemini key in Settings to turn on the AI coach.'}</span>
          </li>
        </ul>
      </div>
    </aside>
  );
}
