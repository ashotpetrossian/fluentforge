import type { ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { IconBook, IconSettings, IconUsers } from './Icons';

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'L';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

export function AppShell({ children }: { children: ReactNode }) {
  const { profile, quota, recap, openLearnerChooser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const isFullSheet =
    location.pathname === '/' ||
    location.pathname.startsWith('/week/') ||
    location.pathname.startsWith('/day/') ||
    location.pathname.startsWith('/quiz/');
  const isCourseRoute = location.pathname === '/' || location.pathname.startsWith('/week/');

  const aiOnline = quota?.aiMode === 'online';
  const recapDue = recap?.dueCount ?? 0;
  const recapTotal = recap?.totalCount ?? 0;

  const handleSwitchLearner = () => {
    openLearnerChooser();
    navigate('/');
  };

  return (
    <div className="ff-shell">
      <header className="ff-cloth-masthead">
        <div className="ff-cloth-masthead-inner">
          <div className="ff-row" style={{ gap: 22 }}>
            <NavLink to="/" className="ff-cloth-brand" style={{ textDecoration: 'none' }}>
              <span className="ff-cloth-mark" aria-hidden="true">
                <IconBook size={20} />
              </span>
              <div>
                <div className="ff-cloth-title">FluentForge</div>
                <div className="ff-cloth-sub">Local English Coursebook</div>
              </div>
            </NavLink>

            <nav className="ff-cloth-nav" aria-label="Primary navigation">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `ff-cloth-nav-link${isActive || isCourseRoute ? ' active' : ''}`}
                data-testid="nav-course"
              >
                <IconBook size={15} />
                <span>Course</span>
              </NavLink>
              <NavLink
                to="/recap"
                className={({ isActive }) => `ff-cloth-nav-link${isActive ? ' active' : ''}`}
                data-testid="nav-recap"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>Recap</span>
                {recapTotal > 0 && (
                  <span
                    className={`ff-cloth-nav-badge${recapDue > 0 ? ' due' : ''}`}
                    title={recapDue > 0 ? `${recapDue} ready for today's recap` : `${recapTotal} collected today`}
                    data-testid="nav-recap-badge"
                  >
                    {recapDue > 0 ? recapDue : recapTotal}
                  </span>
                )}
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) => `ff-cloth-nav-link${isActive ? ' active' : ''}`}
                data-testid="nav-profile"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 20V10" />
                  <path d="M12 20V4" />
                  <path d="M6 20v-6" />
                </svg>
                <span>Profile</span>
              </NavLink>
              <NavLink
                to="/settings"
                className={({ isActive }) => `ff-cloth-nav-link${isActive ? ' active' : ''}`}
                data-testid="nav-settings"
              >
                <IconSettings size={15} />
                <span>Settings</span>
              </NavLink>
            </nav>
          </div>

          <div className="ff-row" style={{ gap: 10 }}>
            <NavLink to="/settings" className="ff-cloth-status" data-testid="ai-status-pill">
              <span className={`ff-status-dot ${aiOnline ? 'online' : 'offline'}`} aria-hidden="true" />
              <span>{aiOnline ? 'AI Coach Ready' : 'AI Off · Add Free Key'}</span>
            </NavLink>

            {profile && (
              <>
                <NavLink
                  to="/profile"
                  className={({ isActive }) => `ff-cloth-user-pill${isActive ? ' active' : ''}`}
                  title="Open your Profile & Progress"
                  data-testid="active-learner-pill"
                >
                  <span className="ff-cloth-user-avatar" aria-hidden="true">
                    {initialsOf(profile.displayName)}
                  </span>
                  <span>{profile.displayName}</span>
                </NavLink>
                <button type="button" className="ff-cloth-btn" onClick={handleSwitchLearner} data-testid="switch-learner-btn">
                  <IconUsers size={15} />
                  <span>Switch Learner</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className={isFullSheet ? 'ff-workspace-main' : 'ff-main'}>{children}</main>
    </div>
  );
}
