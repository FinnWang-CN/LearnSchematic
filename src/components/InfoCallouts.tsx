import React from 'react';
import { BookOpen, Code2 } from 'lucide-react';

export const BookCallout: React.FC<{ title?: string; source?: string; children: React.ReactNode }> = ({
  title = '教材原著精粹',
  source,
  children,
}) => (
  <div className="book-callout-box p-4 sm:p-5 my-5">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
      <div className="flex items-center gap-2 font-semibold text-sm" style={{ color: 'var(--accent-copper)' }}>
        <BookOpen className="w-4 h-4 shrink-0" />
        <span>{title}</span>
      </div>
      {source && (
        <span
          className="font-mono-tech text-xs px-2 py-0.5 rounded border"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-secondary)',
          }}
        >
          {source}
        </span>
      )}
    </div>
    <div className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
      {children}
    </div>
  </div>
);

export const DevInsightCallout: React.FC<{ title?: string; children: React.ReactNode }> = ({
  title = '给原理图软件开发者的架构启示',
  children,
}) => (
  <div className="dev-insight-box p-4 sm:p-5 my-5">
    <div className="flex items-center gap-2 font-semibold text-sm mb-2" style={{ color: 'var(--accent-cobalt)' }}>
      <Code2 className="w-4 h-4 shrink-0" />
      <span>{title}</span>
    </div>
    <div className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
      {children}
    </div>
  </div>
);

export const SectionHeader: React.FC<{
  badge: string;
  title: string;
  subtitle: string;
  sources?: string[];
}> = ({ badge, title, subtitle, sources }) => (
  <header className="mb-8 pb-6 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <span
        className="font-mono-tech text-xs font-semibold tracking-wider px-2.5 py-1 rounded"
        style={{
          backgroundColor: 'var(--accent-cobalt-soft)',
          color: 'var(--accent-cobalt)',
        }}
      >
        {badge}
      </span>
      {sources?.map((s) => (
        <span
          key={s}
          className="font-mono-tech text-xs px-2 py-0.5 rounded border"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {s}
        </span>
      ))}
    </div>
    <h1 className="font-serif-display text-2xl sm:text-3xl font-bold tracking-tight mb-2">{title}</h1>
    <p className="text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
      {subtitle}
    </p>
  </header>
);
