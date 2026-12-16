import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Cpu,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { MODULES, RouteId, SEARCH_ENTRIES } from '../data/curriculum';

interface LayoutProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  completedModules: RouteId[];
  onToggleComplete: (route: RouteId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentRoute,
  onNavigate,
  completedModules,
  onToggleComplete,
  theme,
  onToggleTheme,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => ({
    [currentRoute]: true,
  }));
  const [activeSectionId, setActiveSectionId] = useState<string>('sec-1');
  const [pendingScroll, setPendingScroll] = useState<{ route: RouteId; sectionId: string } | null>(null);

  useEffect(() => {
    setExpandedChapters((prev) => ({ ...prev, [currentRoute]: true }));
    setActiveSectionId('sec-1');
  }, [currentRoute]);

  useEffect(() => {
    if (!pendingScroll || pendingScroll.route !== currentRoute) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      const el = document.getElementById(pendingScroll.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSectionId(pendingScroll.sectionId);
        setPendingScroll(null);
        window.clearInterval(timer);
      } else if (attempts >= 30) {
        setPendingScroll(null);
        window.clearInterval(timer);
      }
    }, 60);
    return () => window.clearInterval(timer);
  }, [pendingScroll, currentRoute]);

  useEffect(() => {
    const onScroll = () => {
      const sectionEls = Array.from(document.querySelectorAll<HTMLElement>('section[id^="sec-"]'));
      if (sectionEls.length === 0) return;
      let current = sectionEls[0].id;
      for (const el of sectionEls) {
        if (el.getBoundingClientRect().top <= 130) {
          current = el.id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentRoute]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const sectionSearchEntries = useMemo(
    () =>
      MODULES.flatMap((m) =>
        (m.sections ?? []).map((sec) => ({
          id: `${m.id}-${sec.id}`,
          title: sec.label,
          category: `${m.code} · 小节直达`,
          route: m.id,
          sectionId: sec.id as string | undefined,
          keywords: `${sec.label} ${m.title}`,
          summary: `所属章节：${m.title}`,
        }))
      ),
    []
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const chapterEntries = SEARCH_ENTRIES.map((e) => ({ ...e, sectionId: undefined as string | undefined }));
    if (!q) return chapterEntries;
    const match = (item: { title: string; keywords: string; summary: string }) =>
      item.title.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return [...sectionSearchEntries.filter(match), ...chapterEntries.filter(match)];
  }, [query, sectionSearchEntries]);

  const parts = useMemo(() => {
    const seen: string[] = [];
    MODULES.forEach((m) => {
      if (!seen.includes(m.part)) seen.push(m.part);
    });
    return seen;
  }, []);

  const currentIndex = MODULES.findIndex((m) => m.id === currentRoute);
  const currentMeta = MODULES[currentIndex] || MODULES[0];
  const prevModule = currentIndex > 0 ? MODULES[currentIndex - 1] : null;
  const nextModule = currentIndex < MODULES.length - 1 ? MODULES[currentIndex + 1] : null;

  const trackableModules = MODULES.filter((m) => m.id !== 'overview');
  const completedCount = trackableModules.filter((m) => completedModules.includes(m.id)).length;
  const progressPct = Math.round((completedCount / trackableModules.length) * 100);
  const isCurrentCompleted = completedModules.includes(currentRoute);

  const handleSelectRoute = (route: RouteId) => {
    setPendingScroll(null);
    setExpandedChapters((prev) => ({ ...prev, [route]: true }));
    onNavigate(route);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (route: RouteId, sectionId: string) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setQuery('');
    setExpandedChapters((prev) => ({ ...prev, [route]: true }));
    if (route === currentRoute) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSectionId(sectionId);
      }
    } else {
      onNavigate(route);
      setPendingScroll({ route, sectionId });
    }
  };

  const toggleExpandChapter = (route: RouteId, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedChapters((prev) => ({ ...prev, [route]: !prev[route] }));
  };

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div
        className="px-5 py-4 border-b flex items-center justify-between"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <button
          onClick={() => handleSelectRoute('overview')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center border shrink-0"
            style={{
              backgroundColor: 'var(--accent-cobalt-soft)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--accent-cobalt)',
            }}
          >
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="font-mono-tech font-bold text-sm tracking-tight">LearnSchematic</div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              全书电路百科 × 原理图实战
            </div>
          </div>
        </button>
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-md hover:opacity-80 cursor-pointer"
          aria-label="关闭导航"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Progress */}
      <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span style={{ color: 'var(--text-secondary)' }}>全书学习进度</span>
          <span className="font-mono-tech font-semibold" style={{ color: 'var(--accent-emerald)' }}>
            {completedCount}/{trackableModules.length} ({progressPct}%)
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
          <div
            className="h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent-emerald)' }}
          />
        </div>
      </div>

      {/* Grouped Nav Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {parts.map((part) => (
          <div key={part}>
            <div
              className="px-2.5 mb-1.5 text-[10.5px] font-bold tracking-wider uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              {part}
            </div>
            <div className="space-y-1">
              {MODULES.filter((m) => m.part === part).map((mod) => {
                const active = mod.id === currentRoute;
                const done = completedModules.includes(mod.id);
                const hasSections = Boolean(mod.sections && mod.sections.length > 0);
                const expanded = Boolean(expandedChapters[mod.id]);
                return (
                  <div key={mod.id}>
                    <div
                      className="w-full rounded-lg flex items-center gap-1 transition-all border"
                      style={{
                        backgroundColor: active ? 'var(--accent-cobalt-soft)' : 'transparent',
                        borderColor: active ? 'var(--accent-cobalt)' : 'transparent',
                      }}
                    >
                      <button
                        onClick={() => handleSelectRoute(mod.id)}
                        className="flex-1 min-w-0 text-left px-2.5 py-2 flex items-start gap-2 cursor-pointer"
                        style={{
                          color: active ? 'var(--accent-cobalt)' : 'var(--text-primary)',
                        }}
                      >
                        <span className="mt-0.5 shrink-0">
                          {mod.id === 'overview' ? (
                            <span
                              className="inline-block w-2 h-2 rounded-full mt-1.5 ml-0.5 mr-0.5"
                              style={{ backgroundColor: active ? 'var(--accent-cobalt)' : 'var(--text-muted)' }}
                            />
                          ) : done ? (
                            <CheckCircle2 className="w-3.5 h-3.5 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
                          ) : (
                            <Circle className="w-3.5 h-3.5 mt-0.5" style={{ color: 'var(--text-muted)' }} />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold leading-snug truncate">{mod.shortTitle}</span>
                          <span className="block text-[10px] font-mono-tech mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            {mod.code} · {mod.readTime}
                          </span>
                        </span>
                      </button>

                      {hasSections && (
                        <button
                          onClick={(e) => toggleExpandChapter(mod.id, e)}
                          className="p-1.5 mr-1 rounded-md cursor-pointer hover:opacity-80 shrink-0"
                          style={{ color: active ? 'var(--accent-cobalt)' : 'var(--text-muted)' }}
                          aria-label={expanded ? `收起 ${mod.code} 小节目录` : `展开 ${mod.code} 小节目录`}
                          title={expanded ? '收起小节' : '展开小节'}
                        >
                          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>

                    {hasSections && expanded && (
                      <div
                        className="ml-4 pl-2.5 border-l-2 space-y-0.5 mt-1 mb-1.5"
                        style={{ borderColor: active ? 'var(--accent-cobalt)' : 'var(--border-hairline)' }}
                      >
                        {mod.sections!.map((sec) => {
                          const isSecActive = active && activeSectionId === sec.id;
                          return (
                            <button
                              key={sec.id}
                              onClick={() => handleSelectSection(mod.id, sec.id)}
                              className="w-full text-left px-2 py-1 rounded-md text-[11.5px] leading-snug flex items-center gap-1.5 cursor-pointer transition-colors"
                              style={{
                                backgroundColor: isSecActive ? 'var(--accent-cobalt-soft)' : 'transparent',
                                color: isSecActive ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
                                fontWeight: isSecActive ? 600 : 400,
                              }}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{
                                  backgroundColor: isSecActive ? 'var(--accent-cobalt)' : 'var(--border-strong)',
                                }}
                              />
                              <span className="truncate">{sec.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div
        className="px-5 py-3 border-t text-[11px] leading-relaxed"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
      >
        <div>《实用电子元器件与电路基础》16 章 + 附录 A–C</div>
        <div className="font-mono-tech mt-0.5">LearnSchematic.onepeak.cn</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen drafting-grid flex flex-col lg:flex-row">
      <aside
        className="hidden lg:flex lg:w-80 lg:flex-col lg:fixed lg:inset-y-0 border-r z-30"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
      >
        {SidebarContent}
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <div
            className="relative w-80 max-w-[85vw] h-full border-r z-10"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            {SidebarContent}
          </div>
        </div>
      )}

      <div className="flex-1 lg:pl-80 flex flex-col min-h-screen">
        <header
          className="sticky top-0 z-20 backdrop-blur-md border-b px-4 sm:px-8 h-14 flex items-center justify-between gap-3"
          style={{
            backgroundColor: theme === 'light' ? 'rgba(247, 245, 240, 0.88)' : 'rgba(11, 19, 32, 0.88)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border cursor-pointer"
              style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
              aria-label="打开菜单"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="font-mono-tech text-xs px-2 py-0.5 rounded border shrink-0"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-cobalt)',
                }}
              >
                {currentMeta.code}
              </span>
              <span className="text-sm font-medium truncate">{currentMeta.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">搜全书知识点</span>
              <kbd
                className="hidden md:inline font-mono-tech text-[10px] px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                Ctrl+K
              </kbd>
            </button>

            <button
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" style={{ color: 'var(--accent-cobalt)' }} />
                  <span className="hidden sm:inline">蓝图暗色</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent-copper)' }} />
                  <span className="hidden sm:inline">绘图纸</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-8 animate-reveal" key={currentRoute}>
          {children}

          <footer
            className="mt-14 pt-6 border-t flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex items-center gap-2">
              {prevModule && (
                <button
                  onClick={() => handleSelectRoute(prevModule.id)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>上一章：{prevModule.shortTitle}</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              {currentRoute !== 'overview' && (
                <button
                  onClick={() => onToggleComplete(currentRoute)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-all"
                  style={{
                    backgroundColor: isCurrentCompleted ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                    borderColor: isCurrentCompleted ? 'var(--accent-emerald)' : 'var(--border-hairline)',
                    color: isCurrentCompleted ? 'var(--accent-emerald)' : 'var(--text-primary)',
                  }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCurrentCompleted ? '本章已掌握' : '标记本章已学'}</span>
                </button>
              )}

              {nextModule && (
                <button
                  onClick={() => handleSelectRoute(nextModule.id)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent-cobalt)' }}
                >
                  <span>下一章：{nextModule.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </footer>
        </main>
      </div>

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setSearchOpen(false)} />
          <div
            className="relative w-full max-w-xl rounded-xl border shadow-2xl overflow-hidden z-10"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜全书知识点：戴维南、555、光耦、惠斯通、H桥、示波器、I2C上拉..."
                className="w-full bg-transparent outline-none text-sm"
                style={{ color: 'var(--text-primary)' }}
              />
              <button onClick={() => setSearchOpen(false)} className="p-1 rounded cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-2 space-y-1">
              {searchResults.length === 0 ? (
                <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                  未找到匹配词条，试试搜索“分压”、“555”、“光耦”、“H桥”或“10X探头”
                </div>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() =>
                      item.sectionId ? handleSelectSection(item.route, item.sectionId) : handleSelectRoute(item.route)
                    }
                    className="w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer hover:opacity-90"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-sm">{item.title}</span>
                      <span
                        className="font-mono-tech text-[11px] px-2 py-0.5 rounded shrink-0"
                        style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
                      >
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs mt-1 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                      {item.summary}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
