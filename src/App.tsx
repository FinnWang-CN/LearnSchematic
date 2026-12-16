import { Suspense, lazy, useEffect, useState } from 'react';
import { RouteId, MODULES } from './data/curriculum';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';

const Ch01Intro = lazy(() => import('./pages/Ch01Intro').then((m) => ({ default: m.Ch01Intro })));
const Ch02Theory = lazy(() => import('./pages/Ch02Theory').then((m) => ({ default: m.Ch02Theory })));
const Ch03Components = lazy(() => import('./pages/Ch03Components').then((m) => ({ default: m.Ch03Components })));
const Module3Semiconductors = lazy(() => import('./pages/Module3Semiconductors').then((m) => ({ default: m.Module3Semiconductors })));
const Ch05Optoelectronics = lazy(() => import('./pages/Ch05Optoelectronics').then((m) => ({ default: m.Ch05Optoelectronics })));
const Ch06Sensors = lazy(() => import('./pages/Ch06Sensors').then((m) => ({ default: m.Ch06Sensors })));
const Module10LabTroubleshooting = lazy(() => import('./pages/Module10LabTroubleshooting').then((m) => ({ default: m.Module10LabTroubleshooting })));
const Ch08OpAmps = lazy(() => import('./pages/Ch08OpAmps').then((m) => ({ default: m.Ch08OpAmps })));
const Ch09Filters = lazy(() => import('./pages/Ch09Filters').then((m) => ({ default: m.Ch09Filters })));
const Ch10Oscillators = lazy(() => import('./pages/Ch10Oscillators').then((m) => ({ default: m.Ch10Oscillators })));
const Ch11PowerSupplies = lazy(() => import('./pages/Ch11PowerSupplies').then((m) => ({ default: m.Ch11PowerSupplies })));
const Module7DigitalLogic = lazy(() => import('./pages/Module7DigitalLogic').then((m) => ({ default: m.Module7DigitalLogic })));
const Ch13Microcontrollers = lazy(() => import('./pages/Ch13Microcontrollers').then((m) => ({ default: m.Ch13Microcontrollers })));
const Ch14Motors = lazy(() => import('./pages/Ch14Motors').then((m) => ({ default: m.Ch14Motors })));
const Ch15Audio = lazy(() => import('./pages/Ch15Audio').then((m) => ({ default: m.Ch15Audio })));
const Ch16Modular = lazy(() => import('./pages/Ch16Modular').then((m) => ({ default: m.Ch16Modular })));
const AppendixAPowerWiring = lazy(() => import('./pages/AppendixAPowerWiring').then((m) => ({ default: m.AppendixAPowerWiring })));
const AppendixBErrorAnalysis = lazy(() => import('./pages/AppendixBErrorAnalysis').then((m) => ({ default: m.AppendixBErrorAnalysis })));
const AppendixCFormulas = lazy(() => import('./pages/AppendixCFormulas').then((m) => ({ default: m.AppendixCFormulas })));
const Module8DigitalPitfalls = lazy(() => import('./pages/Module8DigitalPitfalls').then((m) => ({ default: m.Module8DigitalPitfalls })));
const Module11EdaBridge = lazy(() => import('./pages/Module11EdaBridge').then((m) => ({ default: m.Module11EdaBridge })));

const VALID_ROUTES = new Set<RouteId>(MODULES.map((m) => m.id));
const LEGACY_ROUTE_ALIASES: Record<string, RouteId> = {
  basics: 'ch02',
  'ac-passive': 'ch03',
  semiconductors: 'ch04',
  'opto-sensors': 'ch05',
  'analog-filters': 'ch08',
  'oscillators-power': 'ch10',
  'digital-logic': 'ch12',
  'mcu-motors-audio': 'ch13',
  'lab-troubleshooting': 'ch07',
};
const PROGRESS_KEY = 'learnschematic_completed_modules_v4';
const THEME_KEY = 'learnschematic_theme_v1';

function parseHashRoute(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (raw in LEGACY_ROUTE_ALIASES) {
    return LEGACY_ROUTE_ALIASES[raw];
  }
  const hash = raw as RouteId;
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
        {route === 'ch01' && <Ch01Intro />}
        {route === 'ch02' && <Ch02Theory />}
        {route === 'ch03' && <Ch03Components />}
        {route === 'ch04' && <Module3Semiconductors />}
        {route === 'ch05' && <Ch05Optoelectronics />}
        {route === 'ch06' && <Ch06Sensors />}
        {route === 'ch07' && <Module10LabTroubleshooting />}
        {route === 'ch08' && <Ch08OpAmps />}
        {route === 'ch09' && <Ch09Filters />}
        {route === 'ch10' && <Ch10Oscillators />}
        {route === 'ch11' && <Ch11PowerSupplies />}
        {route === 'ch12' && <Module7DigitalLogic />}
        {route === 'ch13' && <Ch13Microcontrollers />}
        {route === 'ch14' && <Ch14Motors />}
        {route === 'ch15' && <Ch15Audio />}
        {route === 'ch16' && <Ch16Modular />}
        {route === 'appendix-a' && <AppendixAPowerWiring />}
        {route === 'appendix-b' && <AppendixBErrorAnalysis />}
        {route === 'appendix-c' && <AppendixCFormulas />}
        {route === 'digital-pitfalls' && <Module8DigitalPitfalls />}
        {route === 'eda-bridge' && <Module11EdaBridge />}
      </Suspense>
    </Layout>
  );
}

export default App;
