import React, { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';

type OpAmpMode = 'noninverting' | 'inverting' | 'follower';

export const OpAmpLab: React.FC = () => {
  const [mode, setMode] = useState<OpAmpMode>('noninverting');
  const [vin, setVin] = useState(1.2); // Volts
  const [rf, setRf] = useState(20); // kΩ
  const [rin, setRin] = useState(10); // kΩ

  const rail = 5.0; // ±5V supply

  const calc = useMemo(() => {
    const gain =
      mode === 'noninverting' ? 1 + rf / rin : mode === 'inverting' ? -(rf / rin) : 1;
    const idealOut = vin * gain;
    const actualOut = Math.max(-rail, Math.min(rail, idealOut));
    const clipped = Math.abs(idealOut) > rail;
    return { gain, idealOut, actualOut, clipped };
  }, [mode, vin, rf, rin]);

  // Mini sine wave path showing clipping when amplitude > 5V
  const wavePaths = useMemo(() => {
    const inPts: string[] = [];
    const outPts: string[] = [];
    const ampIn = Math.abs(vin);
    const ampIdeal = Math.abs(vin * calc.gain);
    const sign = calc.gain < 0 ? -1 : 1;

    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * Math.PI * 2;
      const x = 15 + (i / 60) * 190;
      const yIn = 55 - Math.sin(t) * (ampIn / 5) * 38;
      const rawOut = sign * Math.sin(t) * ampIdeal;
      const clampedOut = Math.max(-rail, Math.min(rail, rawOut));
      const yOut = 55 - (clampedOut / 5) * 38;
      inPts.push(`${x.toFixed(1)},${yIn.toFixed(1)}`);
      outPts.push(`${x.toFixed(1)},${yOut.toFixed(1)}`);
    }
    return { inPts: inPts.join(' '), outPts: outPts.join(' ') };
  }, [vin, calc.gain]);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互实验室：运放三大经典负反馈电路与削顶饱和（Scherz Ch.8）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            设定电源轨为 <strong>±5V</strong>：调节输入与反馈电阻比例，观察虚短/虚断公式结果与超限时的“削顶失真”
          </p>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: 'noninverting' as const, label: '① 同相放大 (Av = 1 + Rf/Rin)' },
          { id: 'inverting' as const, label: '② 反相放大 (Av = -Rf/Rin)' },
          { id: 'follower' as const, label: '③ 电压跟随器 (Av = 1 · 隔离缓冲)' },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: mode === m.id ? 'var(--accent-cobalt)' : 'var(--bg-canvas)',
              borderColor: mode === m.id ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
              color: mode === m.id ? '#fff' : 'var(--text-primary)',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Topology SVG */}
        <div className="lg:col-span-7 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
          <svg viewBox="0 0 460 220" className="w-full h-auto">
            {/* Op-amp Triangle */}
            <polygon points="195,70 195,165 305,117" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.5" />
            {/* + and - labels depending on mode */}
            <text x="205" y="102" fontSize="14" fontWeight="700" fill="var(--svg-wire)">
              {mode === 'inverting' ? '−' : '+'}
            </text>
            <text x="205" y="148" fontSize="14" fontWeight="700" fill="var(--svg-wire)">
              {mode === 'inverting' ? '+' : '−'}
            </text>

            {/* Power rails */}
            <line x1="245" y1="50" x2="245" y2="92" stroke="var(--accent-red)" strokeWidth="2" />
            <text x="245" y="42" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+5V</text>
            <line x1="245" y1="142" x2="245" y2="185" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <text x="245" y="198" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">-5V</text>

            {/* Output wire */}
            <line x1="305" y1="117" x2="405" y2="117" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <circle cx="345" cy="117" r="4" fill="var(--accent-emerald)" />
            <text x="410" y="114" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill={calc.clipped ? 'var(--accent-red)' : 'var(--accent-emerald)'}>
              Vout
            </text>
            <text x="410" y="130" fontSize="12" fontWeight="700" className="font-mono-tech" fill={calc.clipped ? 'var(--accent-red)' : 'var(--accent-emerald)'}>
              {calc.actualOut.toFixed(2)}V
            </text>

            {mode === 'follower' ? (
              <g>
                <line x1="70" y1="96" x2="195" y2="96" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
                <text x="35" y="100" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                  Vin {vin.toFixed(1)}V
                </text>
                {/* Direct wire feedback */}
                <path d="M 345 117 L 345 190 L 155 190 L 155 142 L 195 142" fill="none" stroke="var(--accent-copper)" strokeWidth="2.2" />
                <text x="250" y="212" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
                  输入高阻不取电流（虚断），输出强力驱动负载！
                </text>
              </g>
            ) : (
              <g>
                {/* Feedback Resistor Rf */}
                <path d="M 345 117 L 345 48 L 285 48" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
                <rect x="215" y="39" width="70" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2" />
                <text x="250" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
                  Rf {rf}kΩ
                </text>
                <path
                  d={mode === 'inverting' ? 'M 215 48 L 150 48 L 150 96' : 'M 215 48 L 150 48 L 150 142'}
                  fill="none"
                  stroke="var(--accent-copper)"
                  strokeWidth="2"
                />
                <circle cx="150" cy={mode === 'inverting' ? 96 : 142} r="3.5" fill="var(--accent-copper)" />

                {/* Rin */}
                <line x1="75" y1={mode === 'inverting' ? 96 : 142} x2="95" y2={mode === 'inverting' ? 96 : 142} stroke="var(--svg-wire)" strokeWidth="2" />
                <rect x="95" y={(mode === 'inverting' ? 96 : 142) - 9} width="44" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="117" y={(mode === 'inverting' ? 96 : 142) + 4} textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">
                  Rin {rin}k
                </text>
                <line x1="139" y1={mode === 'inverting' ? 96 : 142} x2="195" y2={mode === 'inverting' ? 96 : 142} stroke="var(--svg-wire)" strokeWidth="2" />

                {mode === 'noninverting' ? (
                  <g>
                    {/* Vin to + */}
                    <line x1="70" y1="96" x2="195" y2="96" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
                    <text x="32" y="100" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                      Vin {vin.toFixed(1)}V
                    </text>
                    {/* Rin to GND */}
                    <line x1="75" y1="142" x2="75" y2="165" stroke="var(--svg-wire)" strokeWidth="2" />
                    <line x1="63" y1="165" x2="87" y2="165" stroke="var(--svg-wire)" strokeWidth="2" />
                  </g>
                ) : (
                  <g>
                    {/* Vin to Rin */}
                    <text x="32" y="100" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                      Vin {vin.toFixed(1)}V
                    </text>
                    {/* + to GND */}
                    <path d="M 195 142 L 155 142 L 155 168" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
                    <line x1="143" y1="168" x2="167" y2="168" stroke="var(--svg-wire)" strokeWidth="2" />
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Right: Sliders & Clipping Waveform */}
        <div className="lg:col-span-5 space-y-3">
          <div className="space-y-2 text-xs">
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>输入峰值 Vin</span>
                <span>{vin.toFixed(1)} V</span>
              </div>
              <input type="range" min={-3} max={3} step={0.2} value={vin} onChange={(e) => setVin(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>

            {mode !== 'follower' && (
              <div className="grid grid-cols-2 gap-2">
                <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                  <div className="flex justify-between font-mono-tech font-semibold mb-1">
                    <span>Rf</span>
                    <span>{rf}kΩ</span>
                  </div>
                  <input type="range" min={5} max={50} step={5} value={rf} onChange={(e) => setRf(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </label>
                <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                  <div className="flex justify-between font-mono-tech font-semibold mb-1">
                    <span>Rin</span>
                    <span>{rin}kΩ</span>
                  </div>
                  <input type="range" min={5} max={30} step={5} value={rin} onChange={(e) => setRin(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </label>
              </div>
            )}
          </div>

          {/* Mini Oscilloscope */}
          <div className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span>虚拟示波器 (虚线=输入 · 实线=输出)</span>
              <span className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                增益 Av = {calc.gain.toFixed(2)}×
              </span>
            </div>
            <svg viewBox="0 0 220 110" className="w-full h-auto">
              <line x1="15" y1="17" x2="205" y2="17" stroke="var(--accent-red)" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="15" y1="55" x2="205" y2="55" stroke="var(--border-hairline)" strokeWidth="1" />
              <line x1="15" y1="93" x2="205" y2="93" stroke="var(--accent-cobalt)" strokeDasharray="3 3" strokeWidth="1" />
              <text x="12" y="20" textAnchor="end" fontSize="8" className="font-mono-tech" fill="var(--accent-red)">+5</text>
              <text x="12" y="96" textAnchor="end" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">-5</text>
              <polyline points={wavePaths.inPts} fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
              <polyline points={wavePaths.outPts} fill="none" stroke={calc.clipped ? 'var(--accent-red)' : 'var(--accent-emerald)'} strokeWidth="2.4" />
            </svg>
          </div>

          {calc.clipped && (
            <div className="p-2.5 rounded-lg border flex items-start gap-2 text-xs" style={{ backgroundColor: 'var(--accent-red-soft)', borderColor: 'var(--border-hairline)' }}>
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
              <span>
                <strong style={{ color: 'var(--accent-red)' }}>削顶失真警告：</strong>
                理论输出 ({calc.idealOut.toFixed(1)}V) 已超出 ±5V 供电轨！运放无法凭空变出更高电压，波形顶部被硬生生削平。
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
