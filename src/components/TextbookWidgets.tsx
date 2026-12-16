import React, { useState } from 'react';
import { Calculator, ChevronDown, ChevronRight, HelpCircle, List } from 'lucide-react';

export const ChapterToc: React.FC<{ items: { id: string; label: string }[] }> = ({ items }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="technical-card p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-2.5"
      style={{ backgroundColor: 'var(--bg-elevated)' }}
    >
      <div className="flex items-center gap-1.5 text-xs font-bold shrink-0" style={{ color: 'var(--accent-cobalt)' }}>
        <List className="w-4 h-4" />
        <span>本章小节直达</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export const FormulaBox: React.FC<{
  title: string;
  formula: string;
  vars?: string[];
}> = ({ title, formula, vars }) => (
  <div
    className="p-3.5 rounded-lg border my-3 space-y-1.5"
    style={{ backgroundColor: 'var(--bg-code)', borderColor: 'var(--border-strong)' }}
  >
    <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-cobalt)' }}>
      {title}
    </div>
    <div className="font-mono-tech text-sm sm:text-base font-bold" style={{ color: 'var(--text-primary)' }}>
      {formula}
    </div>
    {vars && vars.length > 0 && (
      <div className="text-[11px] leading-relaxed pt-1 border-t" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
        {vars.map((v) => (
          <span key={v} className="inline-block mr-3">
            • {v}
          </span>
        ))}
      </div>
    )}
  </div>
);

export const WorkedExample: React.FC<{
  number: string;
  title: string;
  problem: string;
  diagram?: React.ReactNode;
  steps: string[];
  takeaway: string;
}> = ({ number, title, problem, diagram, steps, takeaway }) => (
  <div
    className="rounded-xl border p-4 sm:p-5 my-4 space-y-3"
    style={{
      backgroundColor: 'var(--bg-surface)',
      borderColor: 'var(--accent-emerald)',
      borderLeftWidth: '4px',
    }}
  >
    <div className="flex flex-wrap items-center gap-2">
      <span
        className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1"
        style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
      >
        <Calculator className="w-3.5 h-3.5" />
        <span>例题实战 {number}</span>
      </span>
      <h4 className="font-bold text-sm sm:text-base">{title}</h4>
    </div>

    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
      <strong>题目条件：</strong>
      {problem}
    </p>

    {diagram && (
      <div
        className="rounded-lg border p-3 space-y-1.5"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
      >
        <div className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
          配套电路 / 原理示意图：
        </div>
        {diagram}
      </div>
    )}

    <div
      className="p-3 rounded-lg border space-y-1.5 text-xs leading-relaxed"
      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
    >
      <div className="font-semibold" style={{ color: 'var(--accent-cobalt)' }}>
        分步推导计算：
      </div>
      <ol className="list-decimal list-inside space-y-1">
        {steps.map((s) => (
          <li key={s} style={{ color: 'var(--text-secondary)' }}>
            {s}
          </li>
        ))}
      </ol>
    </div>

    <div className="text-xs leading-relaxed font-medium" style={{ color: 'var(--accent-emerald)' }}>
      💡 工程结论：{takeaway}
    </div>
  </div>
);

export const FaqList: React.FC<{ items: { q: string; a: string }[] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="space-y-3 pt-2">
      <h2 className="font-serif-display text-xl font-bold flex items-center gap-2">
        <HelpCircle className="w-5 h-5" style={{ color: 'var(--accent-copper)' }} />
        <span>本章自学常见疑问 (FAQ)</span>
      </h2>
      <div className="space-y-2">
        {items.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-lg border overflow-hidden"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
            >
              <button
                onClick={() => setOpenIdx(open ? null : idx)}
                className="w-full text-left px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>{item.q}</span>
                {open ? (
                  <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-cobalt)' }} />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                )}
              </button>
              {open && (
                <div
                  className="px-4 pb-3.5 pt-1 text-xs leading-relaxed border-t"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
