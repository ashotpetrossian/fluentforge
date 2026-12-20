import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppShell } from './components/AppShell';
import { UnlockPage } from './pages/UnlockPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { WeekPage } from './pages/WeekPage';
import { DayPlayerPage } from './pages/DayPlayerPage';
import { KeySetupPage } from './pages/KeySetupPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuizPlayerPage } from './pages/QuizPlayerPage';
import { RecapPage } from './pages/RecapPage';
import { SettingsPage } from './pages/SettingsPage';
import { ConnectionGuard } from './components/ConnectionGuard';

function AppRoutes() {
  const { loading, locked, sessionConfirmed, profile, quota, error, refreshBootstrap } = useApp();
  const [choosingOnLock, setChoosingOnLock] = useState(false);

  useEffect(() => {
    if (!locked) setChoosingOnLock(false);
  }, [locked]);

  if (loading) {
    return (
      <div className="ff-auth-wrap" style={{ alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="ff-blank-band" style={{ maxWidth: 420, width: '100%', textAlign: 'center', alignItems: 'center' }}>
          <h2>Opening FluentForge…</h2>
          <p className="ff-muted">Loading your saved learner profiles.</p>
        </div>
      </div>
    );
  }

  if (error && !locked && !profile) {
    return (
      <div className="ff-auth-wrap" style={{ alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="ff-blank-band" style={{ maxWidth: 460, width: '100%' }}>
          <h2>Could not reach local FluentForge server</h2>
          <p className="ff-muted">{error}</p>
          <div>
            <button type="button" className="ff-btn ff-btn-primary" onClick={() => void refreshBootstrap()}>
              Retry Connection
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (locked) {
    return choosingOnLock ? <OnboardingPage /> : <UnlockPage onSwitchLearner={() => setChoosingOnLock(true)} />;
  }

  if (!profile || !profile.onboarded || !sessionConfirmed) {
    return <OnboardingPage />;
  }

  // KEY-01: a free Gemini key is required once per laptop before the course opens
  if (quota && quota.aiMode !== 'online') {
    return <KeySetupPage />;
  }

  return (
    <Routes>
      <Route path="/welcome" element={<OnboardingPage />} />
      <Route
        path="*"
        element={
          <AppShell>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/week/:week" element={<WeekPage />} />
              <Route path="/day/:day" element={<DayPlayerPage />} />
              <Route path="/quiz/:week" element={<QuizPlayerPage />} />
              <Route path="/quiz/final" element={<Navigate to="/exam" replace />} />
              <Route path="/exam" element={<QuizPlayerPage isFinalExam />} />
              <Route path="/recap" element={<RecapPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppShell>
        }
      />
    </Routes>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppProvider>
          <ConnectionGuard />
          <AppRoutes />
        </AppProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
