import { Suspense, lazy, useEffect, useState } from 'react';
import { RouteId, MODULES } from './data/curriculum';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';

const Module1Basics = lazy(() => import('./pages/Module1Basics').then((m) => ({ default: m.Module1Basics })));
const Module2AcPassive = lazy(() => import('./pages/Module2AcPassive').then((m) => ({ default: m.Module2AcPassive })));
const Module3Semiconductors = lazy(() => import('./pages/Module3Semiconductors').then((m) => ({ default: m.Module3Semiconductors })));
const Module4OptoSensors = lazy(() => import('./pages/Module4OptoSensors').then((m) => ({ default: m.Module4OptoSensors })));
const Module5AnalogFilters = lazy(() => import('./pages/Module5AnalogFilters').then((m) => ({ default: m.Module5AnalogFilters })));
const Module6OscillatorsPower = lazy(() => import('./pages/Module6OscillatorsPower').then((m) => ({ default: m.Module6OscillatorsPower })));
const Module7DigitalLogic = lazy(() => import('./pages/Module7DigitalLogic').then((m) => ({ default: m.Module7DigitalLogic })));
const Module8DigitalPitfalls = lazy(() => import('./pages/Module8DigitalPitfalls').then((m) => ({ default: m.Module8DigitalPitfalls })));
const Module9McuMotorsAudio = lazy(() => import('./pages/Module9McuMotorsAudio').then((m) => ({ default: m.Module9McuMotorsAudio })));
const Module10LabTroubleshooting = lazy(() => import('./pages/Module10LabTroubleshooting').then((m) => ({ default: m.Module10LabTroubleshooting })));
const Module11EdaBridge = lazy(() => import('./pages/Module11EdaBridge').then((m) => ({ default: m.Module11EdaBridge })));

const VALID_ROUTES = new Set<RouteId>(MODULES.map((m) => m.id));
const PROGRESS_KEY = 'learnschematic_completed_modules_v3';
const THEME_KEY = 'learnschematic_theme_v1';

function parseHashRoute(): RouteId {
  const hash = window.location.hash.replace(/^#\/?/, '') as RouteId;
  return VALID_ROUTES.has(hash) ? hash : 'overview';
}

export function App() {
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [completedModules, setCompletedModules] = useState<RouteId[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? (JSON.parse(raw) as RouteId[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedModules));
    } catch {
      // ignore
    }
  }, [completedModules]);

  const navigate = (next: RouteId) => {
    window.location.hash = `/${next}`;
    setRoute(next);
  };

  const toggleComplete = (mod: RouteId) => {
    setCompletedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  return (
    <Layout
      currentRoute={route}
      onNavigate={navigate}
      completedModules={completedModules}
      onToggleComplete={toggleComplete}
      theme={theme}
      onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
    >
      <Suspense
        fallback={
          <div className="technical-card p-8 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
            正在加载章节电路图解...
          </div>
        }
      >
        {route === 'overview' && (
          <OverviewPage onNavigate={navigate} completedModules={completedModules} />
        )}
        {route === 'basics' && <Module1Basics />}
        {route === 'ac-passive' && <Module2AcPassive />}
        {route === 'semiconductors' && <Module3Semiconductors />}
        {route === 'opto-sensors' && <Module4OptoSensors />}
        {route === 'analog-filters' && <Module5AnalogFilters />}
        {route === 'oscillators-power' && <Module6OscillatorsPower />}
        {route === 'digital-logic' && <Module7DigitalLogic />}
        {route === 'digital-pitfalls' && <Module8DigitalPitfalls />}
        {route === 'mcu-motors-audio' && <Module9McuMotorsAudio />}
        {route === 'lab-troubleshooting' && <Module10LabTroubleshooting />}
        {route === 'eda-bridge' && <Module11EdaBridge />}
      </Suspense>
    </Layout>
  );
}

export default App;
