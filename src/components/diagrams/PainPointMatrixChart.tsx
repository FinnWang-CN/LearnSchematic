import React from 'react';
import { UNIVERSAL_PAIN_POINTS, UniversalPainPoint } from '../../data/painPoints';

interface Props {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const PainPointMatrixChart: React.FC<Props> = ({ selectedId, onSelect }) => {
  // Coordinates mapped cleanly to SVG chart space (x: frequency 1..5, y: severity 1..5)
  // Slight deterministic offsets so overlapping points like (4,5) and (5,4) stay distinct & clickable
  const positions: Record<string, { cx: number; cy: number; r: number }> = {
    'p-library': { cx: 475, cy: 62, r: 22 },
    'p-git-diff': { cx: 465, cy: 132, r: 19 },
    'p-shallow-erc': { cx: 350, cy: 56, r: 20 },
    'p-eco': { cx: 398, cy: 84, r: 19 },
    'p-bom': { cx: 365, cy: 138, r: 17 },
    'p-review': { cx: 320, cy: 185, r: 16 },
    'p-wiring': { cx: 485, cy: 192, r: 17 },
  };

  const selected: UniversalPainPoint =
    UNIVERSAL_PAIN_POINTS.find((p) => p.id === selectedId) || UNIVERSAL_PAIN_POINTS[0];

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">痛点评估象限图：发生频率 vs 返工/经济损失</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          点击任意气泡查看该痛点的软件破局机会（越靠近右上角，代表做软件工具的商业价值越高）
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div
          className="lg:col-span-7 rounded-lg border p-3"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <svg viewBox="0 0 560 270" className="w-full h-auto">
            {/* Quadrant Shading: Top-Right Opportunity Zone */}
            <rect x="295" y="25" width="235" height="115" rx="6" fill="var(--accent-copper-soft)" />
            <text x="520" y="42" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--accent-copper)">
              高价值软件破局区 (高频 × 重损失)
            </text>

            {/* Axes */}
            <line x1="65" y1="225" x2="535" y2="225" stroke="var(--border-strong)" strokeWidth="1.8" />
            <line x1="65" y1="225" x2="65" y2="25" stroke="var(--border-strong)" strokeWidth="1.8" />
            {/* Midlines */}
            <line x1="295" y1="25" x2="295" y2="225" stroke="var(--border-hairline)" strokeDasharray="4 4" />
            <line x1="65" y1="140" x2="535" y2="140" stroke="var(--border-hairline)" strokeDasharray="4 4" />

            <text x="300" y="252" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
              日常开发发生频率 (低 → 高)
            </text>
            <text
              x="24"
              y="125"
              textAnchor="middle"
              fontSize="11"
              fill="var(--text-secondary)"
              transform="rotate(-90 24 125)"
            >
              踩坑损失 / 返工成本 (低 → 高)
            </text>

            {/* Bubbles */}
            {UNIVERSAL_PAIN_POINTS.map((p) => {
              const pos = positions[p.id];
              const active = p.id === selected.id;
              return (
                <g
                  key={p.id}
                  onClick={() => onSelect(p.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pos.cx}
                    cy={pos.cy}
                    r={active ? pos.r + 3 : pos.r}
                    fill={active ? 'var(--accent-copper)' : 'var(--accent-cobalt)'}
                    opacity={active ? 0.92 : 0.72}
                    stroke="var(--bg-surface)"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pos.cx}
                    y={pos.cy + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    className="font-mono-tech"
                    fill="#fff"
                  >
                    #{p.rank}
                  </text>
                  <text
                    x={pos.cx}
                    y={pos.cy + pos.r + 13}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight={active ? '700' : '500'}
                    fill={active ? 'var(--accent-copper)' : 'var(--text-primary)'}
                  >
                    {p.stage}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Card Preview */}
        <div
          className="lg:col-span-5 rounded-xl border p-4 space-y-3"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded"
              style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}
            >
              痛点 #{selected.rank} · {selected.stage}阶段
            </span>
            <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
              频率 {selected.frequency}/5 · 损失 {selected.severity}/5
            </span>
          </div>
          <h4 className="font-bold text-base">{selected.title}</h4>
          <blockquote
            className="text-xs italic p-2.5 rounded border-l-2"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--accent-copper)',
              color: 'var(--text-secondary)',
            }}
          >
            {selected.quote}
          </blockquote>
          <div className="text-xs space-y-1.5 leading-relaxed">
            <p>
              <strong>技术根因：</strong>
              <span style={{ color: 'var(--text-secondary)' }}>{selected.rootCause}</span>
            </p>
            <p
              className="p-2.5 rounded border"
              style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--border-hairline)' }}
            >
              <strong style={{ color: 'var(--accent-cobalt)' }}>软件突破口：</strong>
              {selected.softwareOpportunity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
