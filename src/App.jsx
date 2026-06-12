import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from './store/useStore';

// Components
import Layout from './components/Layout/Layout';
import OnboardingPage from './pages/Onboarding/OnboardingPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import RiskMapping from './components/ISO9001/RiskMapping';
import EnvImpact from './components/ISO14001/EnvImpact';
import RiskMatrix from './components/ISO45001/RiskMatrix';
import RegulatoryRadar from './components/Alerts/RegulatoryRadar';
import DailyPatrol from './components/Mobile/DailyPatrol';
import Surveillance from './components/Dashboard/Surveillance';

// Router Guard Component
function RouterGuard({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { enableSandbox, setTheme, theme } = useStore();

  useEffect(() => {
    // Initial theme setup on mount
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');

    // Check Sandbox Param
    const params = new URLSearchParams(location.search);
    if (params.get('sandbox') === 'true') {
      enableSandbox();
      // Remove query param from URL without reloading
      navigate(location.pathname, { replace: true });
    }
  }, [location, enableSandbox, navigate, theme]);

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <RouterGuard>
        <Routes>
          <Route path="/onboarding" element={<OnboardingPage />} />
          
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            
            <Route path="iso-9001/risk-mapping" element={<RiskMapping />} />
            <Route path="iso-14001/env-impact" element={<EnvImpact />} />
            <Route path="iso-45001/risk-matrix" element={<RiskMatrix />} />

            <Route path="alerts/regulatory-radar" element={<RegulatoryRadar />} />
            <Route path="mobile/daily-patrol" element={<DailyPatrol />} />
            <Route path="dashboard/surveillance" element={<Surveillance />} />
          </Route>
        </Routes>
      </RouterGuard>
    </BrowserRouter>
  );
}

export default App;
