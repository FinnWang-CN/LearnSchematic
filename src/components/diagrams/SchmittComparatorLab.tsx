import React, { useMemo, useState } from 'react';

export const SchmittComparatorLab: React.FC = () => {
  const [mode, setMode] = useState<'plain' | 'schmitt'>('plain');
  const [noisy, setNoisy] = useState(true);

  const traces = useMemo(() => {
    const inPts: string[] = [];
    const outPts: string[] = [];
    const n = 120;
    let stateHigh = false;
    const vMid = 2.5;
    const vTh = 3.1;
    const vTl = 1.9;

    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      // Smooth sine wave 0.5V .. 4.5V + deterministic high-freq noise around threshold
      const noise = noisy ? Math.sin(i * 1.9) * 0.42 + Math.cos(i * 3.1) * 0.22 : 0;
      const vIn = 2.5 + 1.85 * Math.sin(t - 0.3) + noise;

      if (mode === 'plain') {
        stateHigh = vIn > vMid;
      } else {
        if (!stateHigh && vIn > vTh) stateHigh = true;
        else if (stateHigh && vIn < vTl) stateHigh = false;
      }

      const x = 40 + (i / n) * 420;
      const yIn = 95 - (vIn / 5) * 76; // 0..5V -> y 95..19
      const yOut = stateHigh ? 118 : 162;

      inPts.push(`${x.toFixed(1)},${yIn.toFixed(1)}`);
      outPts.push(`${x.toFixed(1)},${yOut.toFixed(1)}`);
    }

    return { inPts: inPts.join(' '), outPts: outPts.join(' ') };
  }, [mode, noisy]);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互实验室：普通比较器 vs 施密特迟滞比较器防抖动（Scherz 8.13 & 12.4.8）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            真实传感器信号总带着毛刺噪声！切换普通单阈值与“双阈值迟滞窗口”，观察输出方波是否疯狂误触发毛刺
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setNoisy((v) => !v)}
            className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: noisy ? 'var(--accent-copper-soft)' : 'var(--bg-canvas)',
              borderColor: noisy ? 'var(--accent-copper)' : 'var(--border-hairline)',
              color: noisy ? 'var(--accent-copper)' : 'var(--text-primary)',
            }}
          >
            信号噪声：{noisy ? '● 已开启毛刺' : '○ 纯净理想波'}
          </button>
          <div className="flex rounded-lg border p-1" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
            <button
              onClick={() => setMode('plain')}
              className="px-2.5 py-1 rounded text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: mode === 'plain' ? 'var(--accent-red)' : 'transparent',
                color: mode === 'plain' ? '#fff' : 'var(--text-secondary)',
              }}
            >
              普通单阈值 (2.5V)
            </button>
            <button
              onClick={() => setMode('schmitt')}
              className="px-2.5 py-1 rounded text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: mode === 'schmitt' ? 'var(--accent-emerald)' : 'transparent',
                color: mode === 'schmitt' ? '#fff' : 'var(--text-secondary)',
              }}
            >
              施密特迟滞 (1.9V / 3.1V)
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <svg viewBox="0 0 490 185" className="w-full h-auto">
          {/* Top Analog Track */}
          <line x1="40" y1="95" x2="465" y2="95" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="34" y="25" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">5V</text>
          <text x="34" y="96" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">0V</text>

          {mode === 'plain' ? (
            <g>
              <line x1="40" y1="57" x2="465" y2="57" stroke="var(--accent-red)" strokeDasharray="4 3" strokeWidth="1.4" />
              <text x="462" y="53" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-red)">单一门槛 2.5V</text>
            </g>
          ) : (
            <g>
              <rect x="40" y="48" width="425" height="18" fill="var(--accent-emerald-soft)" />
              <line x1="40" y1="48" x2="465" y2="48" stroke="var(--accent-emerald)" strokeDasharray="4 3" strokeWidth="1.2" />
              <line x1="40" y1="66" x2="465" y2="66" stroke="var(--accent-cobalt)" strokeDasharray="4 3" strokeWidth="1.2" />
              <text x="462" y="44" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--accent-emerald)">上升门槛 VTH 3.1V</text>
              <text x="462" y="76" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">下降门槛 VTL 1.9V</text>
            </g>
          )}

          <polyline points={traces.inPts} fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />

          {/* Bottom Digital Output Track */}
          <text x="34" y="122" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">高</text>
          <text x="34" y="165" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">低</text>
          <polyline
            points={traces.outPts}
            fill="none"
            stroke={mode === 'plain' && noisy ? 'var(--accent-red)' : 'var(--accent-emerald)'}
            strokeWidth="2.4"
          />
          <text x="252" y="179" textAnchor="middle" fontSize="10" fontWeight="700" fill={mode === 'plain' && noisy ? 'var(--accent-red)' : 'var(--accent-emerald)'}>
            {mode === 'plain' && noisy
              ? '✗ 过阈值瞬间抖动产生一串假脉冲（Chatter 误触发!）'
              : '✓ 正反馈拉出迟滞死区窗口，输出方波干脆利落!'}
          </text>
        </svg>
      </div>
    </div>
  );
};
