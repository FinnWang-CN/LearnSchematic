import { useEffect, useState } from 'react';
import { RouteId, MODULES } from './data/curriculum';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { Module1Basics } from './pages/Module1Basics';
import { Module2Passive } from './pages/Module2Passive';
import { Module3Semiconductors } from './pages/Module3Semiconductors';
import { Module4AnalogPower } from './pages/Module4AnalogPower';
import { Module5DigitalPitfalls } from './pages/Module5DigitalPitfalls';
import { Module6RealSchematic } from './pages/Module6RealSchematic';
import { Module7EdaBridge } from './pages/Module7EdaBridge';

const VALID_ROUTES = new Set<RouteId>(MODULES.map((m) => m.id));
const PROGRESS_KEY = 'learnschematic_completed_modules_v2';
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
      {route === 'overview' && (
        <OverviewPage onNavigate={navigate} completedModules={completedModules} />
      )}
      {route === 'basics' && <Module1Basics />}
      {route === 'passive' && <Module2Passive />}
      {route === 'semiconductors' && <Module3Semiconductors />}
      {route === 'analog-power' && <Module4AnalogPower />}
      {route === 'digital-pitfalls' && <Module5DigitalPitfalls />}
      {route === 'real-schematic' && <Module6RealSchematic />}
      {route === 'eda-bridge' && <Module7EdaBridge />}
    </Layout>
  );
}

export default App;
