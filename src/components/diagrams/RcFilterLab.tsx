import React, { useMemo, useState } from 'react';

export const RcFilterLab: React.FC = () => {
  const [rKohm, setRKohm] = useState(10); // kΩ
  const [cNf, setCNf] = useState(100); // nF (0.1uF)

  const calc = useMemo(() => {
    const rOhm = rKohm * 1000;
    const cFarad = cNf * 1e-9;
    const tauMs = rOhm * cFarad * 1000; // ms
    const fcHz = 1 / (2 * Math.PI * rOhm * cFarad);
    return { tauMs, fcHz };
  }, [rKohm, cNf]);

  // Step response path (x: 45..265 maps t = 0..5*tau, y: 150..35 maps 0..100%)
  const stepPoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const tNorm = (i / 40) * 5; // 0 to 5 tau
      const vNorm = 1 - Math.exp(-tNorm);
      const x = 45 + (tNorm / 5) * 215;
      const y = 148 - vNorm * 112;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Bode magnitude response path (log frequency 10Hz..1MHz)
  const bodePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 45; i++) {
      const exp = 1 + (i / 45) * 5; // 10^1 (10Hz) .. 10^6 (1MHz)
      const f = Math.pow(10, exp);
      const gain = 1 / Math.sqrt(1 + Math.pow(f / calc.fcHz, 2));
      const x = 45 + (i / 45) * 215;
      const y = 148 - gain * 112;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [calc.fcHz]);

  const fcX = useMemo(() => {
    const exp = Math.log10(calc.fcHz);
    const norm = Math.max(0, Math.min(1, (exp - 1) / 5));
    return 45 + norm * 215;
  }, [calc.fcHz]);

  const formatFreq = (hz: number) => (hz >= 1000 ? `${(hz / 1000).toFixed(2)} kHz` : `${hz.toFixed(1)} Hz`);
  const formatTime = (ms: number) => (ms < 1 ? `${(ms * 1000).toFixed(0)} µs` : `${ms.toFixed(2)} ms`);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">交互实验室：RC 时间常数（充电延时）与无源低通滤波（Scherz 2.23.8 & Ch.9）</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          调节电阻 R 与电容 C，观察左图「复位/延时充电速度」和右图「高频毛刺过滤截止频率」如何联动变化
        </p>
      </div>

      {/* Sliders + Readouts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5 text-xs">
        <label className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
          <div className="flex justify-between font-mono-tech font-semibold mb-1">
            <span>电阻 R</span>
            <span>{rKohm} kΩ</span>
          </div>
          <input type="range" min={1} max={100} step={1} value={rKohm} onChange={(e) => setRKohm(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
        </label>

        <label className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
          <div className="flex justify-between font-mono-tech font-semibold mb-1">
            <span>电容 C</span>
            <span>{cNf >= 1000 ? `${(cNf / 1000).toFixed(1)} µF` : `${cNf} nF`}</span>
          </div>
          <input
            type="range"
            min={10}
            max={10000}
            step={10}
            value={cNf}
            onChange={(e) => setCNf(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>

        <div className="p-3 rounded-lg border flex flex-col justify-center" style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--border-hairline)' }}>
          <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>时间常数 τ = R×C（充至 63.2%）</div>
          <div className="font-mono-tech font-bold text-base mt-0.5" style={{ color: 'var(--accent-cobalt)' }}>
            {formatTime(calc.tauMs)} <span className="text-[11px] font-normal">(充满 5τ = {formatTime(calc.tauMs * 5)})</span>
          </div>
        </div>

        <div className="p-3 rounded-lg border flex flex-col justify-center" style={{ backgroundColor: 'var(--accent-emerald-soft)', borderColor: 'var(--border-hairline)' }}>
          <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>截止频率 fc = 1/(2πRC)</div>
          <div className="font-mono-tech font-bold text-base mt-0.5" style={{ color: 'var(--accent-emerald)' }}>
            {formatFreq(calc.fcHz)}
          </div>
        </div>
      </div>

      {/* Dual SVG Plots */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Step Response */}
        <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
          <div className="text-xs font-semibold mb-1">① 时域视角：电容充电曲线（用于按健消抖 / MCU 上电复位）</div>
          <svg viewBox="0 0 290 175" className="w-full h-auto">
            <line x1="45" y1="25" x2="45" y2="148" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="45" y1="148" x2="265" y2="148" stroke="var(--border-strong)" strokeWidth="1.5" />
            {/* 100% dashed line */}
            <line x1="45" y1="36" x2="260" y2="36" stroke="var(--border-hairline)" strokeDasharray="4 3" />
            <text x="40" y="39" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">100%</text>
            <text x="40" y="151" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">0V</text>

            {/* Curve */}
            <polyline points={stepPoints} fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.8" />

            {/* 1 tau point (x = 45 + 215/5 = 88, y = 148 - 0.632*112 = 77.2) */}
            <line x1="88" y1="77" x2="88" y2="148" stroke="var(--accent-copper)" strokeDasharray="3 3" />
            <circle cx="88" cy="77" r="4" fill="var(--accent-copper)" />
            <text x="93" y="75" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              1τ ({formatTime(calc.tauMs)} · 63.2%)
            </text>

            {/* 5 tau point */}
            <circle cx="258" cy="37" r="3.5" fill="var(--accent-emerald)" />
            <text x="255" y="164" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-emerald)">
              5τ 充满 ({formatTime(calc.tauMs * 5)})
            </text>
          </svg>
        </div>

        {/* Right: Low Pass Filter Bode */}
        <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
          <div className="text-xs font-semibold mb-1">② 频域视角：无源 RC 低通滤波（低频放行 · 高频杂波绕道接地）</div>
          <svg viewBox="0 0 290 175" className="w-full h-auto">
            <line x1="45" y1="25" x2="45" y2="148" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="45" y1="148" x2="265" y2="148" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="40" y="39" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">1.0</text>
            <text x="40" y="72" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-copper)">0.707</text>

            <polyline points={bodePoints} fill="none" stroke="var(--accent-emerald)" strokeWidth="2.8" />

            {/* fc marker */}
            <line x1={fcX} y1="69" x2={fcX} y2="148" stroke="var(--accent-copper)" strokeDasharray="3 3" />
            <circle cx={fcX} cy="69" r="4.5" fill="var(--accent-copper)" />
            <text x={Math.min(205, Math.max(55, fcX))} y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              fc = {formatFreq(calc.fcHz)} (-3dB)
            </text>

            <text x="50" y="164" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">10Hz (直流/低频放行)</text>
            <text x="262" y="164" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">1MHz (高频衰减)</text>
          </svg>
        </div>
      </div>
    </div>
  );
};
