import React, { useMemo, useState } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { ELECTRONIC_SYMBOLS, SYMBOL_CATEGORIES, SymbolCategory } from '../../data/symbols';
import { SymbolGlyph } from './SymbolGlyph';

export const SymbolExplorer: React.FC = () => {
  const [category, setCategory] = useState<SymbolCategory>('all');
  const [standard, setStandard] = useState<'ansi' | 'iec'>('ansi');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>('resistor');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ELECTRONIC_SYMBOLS.filter((s) => {
      const catOk = category === 'all' || s.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        s.nameZh.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.designator.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const selected = ELECTRONIC_SYMBOLS.find((s) => s.id === selectedId) || filtered[0] || ELECTRONIC_SYMBOLS[0];

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="font-semibold text-base">交互式元器件符号百科（{ELECTRONIC_SYMBOLS.length} 种核心符号）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            点击任意卡片查看「水流类比」、引脚电气类型以及一线工程师最容易踩的极性/映射坑
          </p>
        </div>

        {/* ANSI vs IEC toggle */}
        <div
          className="flex items-center rounded-lg border p-1 self-start"
          style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}
        >
          <button
            onClick={() => setStandard('ansi')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: standard === 'ansi' ? 'var(--accent-cobalt)' : 'transparent',
              color: standard === 'ansi' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            美标 IEEE/ANSI (锯齿形)
          </button>
          <button
            onClick={() => setStandard('iec')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: standard === 'iec' ? 'var(--accent-cobalt)' : 'transparent',
              color: standard === 'iec' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            欧标/国标 IEC (矩形框)
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5 flex-1">
          {SYMBOL_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className="px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all"
              style={{
                backgroundColor: category === c.id ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                borderColor: category === c.id ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                color: category === c.id ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border sm:w-56"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜器件/位号(如 Q, MOSFET)..."
            className="w-full bg-transparent outline-none text-xs"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
      </div>

      {/* Grid + Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5 content-start">
          {filtered.map((sym) => {
            const active = sym.id === selected.id;
            return (
              <button
                key={sym.id}
                onClick={() => setSelectedId(sym.id)}
                className="p-3 rounded-lg border text-left cursor-pointer transition-all hover:opacity-95"
                style={{
                  backgroundColor: active ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className="font-mono-tech text-[11px] font-bold px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: active ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
                    }}
                  >
                    {sym.designator}
                  </span>
                  {sym.hasIecVariant && (
                    <span className="text-[10px]" style={{ color: 'var(--accent-copper)' }}>
                      双标准
                    </span>
                  )}
                </div>
                <SymbolGlyph id={sym.id} standard={standard} />
                <div className="text-xs font-semibold truncate mt-1">{sym.nameZh}</div>
                <div className="text-[10px] truncate font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                  {sym.nameEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Detail Panel */}
        <div
          className="lg:col-span-5 rounded-xl border p-4 sm:p-5 flex flex-col justify-between"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
        >
          <div>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                  位号前缀：{selected.designator} · {selected.scherzRef}
                </span>
                <h4 className="text-lg font-bold mt-0.5">{selected.nameZh}</h4>
                <div className="text-xs font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                  {selected.nameEn}
                </div>
              </div>
            </div>

            <div
              className="rounded-lg border p-3 mb-4"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
            >
              <SymbolGlyph id={selected.id} standard={standard} />
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div>
                <div className="font-semibold mb-0.5">核心功能</div>
                <p style={{ color: 'var(--text-secondary)' }}>{selected.summary}</p>
              </div>

              <div
                className="p-2.5 rounded-lg border"
                style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--border-hairline)' }}
              >
                <div className="font-semibold mb-0.5" style={{ color: 'var(--accent-cobalt)' }}>
                  通俗类比（水流/机械直觉）
                </div>
                <p>{selected.waterAnalogy}</p>
              </div>

              <div
                className="p-2.5 rounded-lg border flex items-start gap-2"
                style={{ backgroundColor: 'var(--accent-red-soft)', borderColor: 'var(--border-hairline)' }}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                <div>
                  <div className="font-semibold mb-0.5" style={{ color: 'var(--accent-red)' }}>
                    常见画图与选型踩坑
                  </div>
                  <p>{selected.pitfall}</p>
                </div>
              </div>

              <div>
                <div className="font-semibold mb-1.5">引脚列表与 ERC 电气属性</div>
                <div className="space-y-1">
                  {selected.pinInfo.map((p) => (
                    <div
                      key={p.pin}
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border"
                      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                    >
                      <span className="font-mono-tech font-semibold">Pin {p.pin}</span>
                      <span className="flex-1 truncate" style={{ color: 'var(--text-secondary)' }}>
                        {p.desc}
                      </span>
                      <span
                        className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-cobalt-soft)',
                          color: 'var(--accent-cobalt)',
                        }}
                      >
                        {p.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
