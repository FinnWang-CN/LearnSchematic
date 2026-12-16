import React, { useMemo, useState } from 'react';

export const WheatstoneBridgeLab: React.FC = () => {
  const [rxOhm, setRxOhm] = useState(10200); // Sensor resistor around 10kΩ
  const vin = 5.0;
  const rFixed = 10000;

  const calc = useMemo(() => {
    const va = vin * (rFixed / (rFixed + rFixed)); // 2.500V
    const vb = vin * (rxOhm / (rFixed + rxOhm));
    const vDiffMv = (vb - va) * 1000;
    const balanced = Math.abs(vDiffMv) < 0.5;
    return { va, vb, vDiffMv, balanced };
  }, [rxOhm]);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">交互实验：惠斯通电桥 (Wheatstone Bridge) 测微弱传感器变化（Scherz Ch.6）</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          热敏电阻或应变片阻值往往只变化几百欧。把传感器放进 4 臂电桥里，就能把微小的电阻变化精确变成“以 0mV 为中心”的差分电压输出！
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
          <svg viewBox="0 0 440 230" className="w-full h-auto">
            {/* Top +5V */}
            <text x="220" y="20" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              +5.0V 激励源
            </text>
            <circle cx="220" cy="32" r="4" fill="var(--accent-red)" />
            {/* Diamond bridge wires */}
            <line x1="220" y1="32" x2="105" y2="115" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="220" y1="32" x2="335" y2="115" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="105" y1="115" x2="220" y2="198" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="335" y1="115" x2="220" y2="198" stroke="var(--svg-wire)" strokeWidth="2.2" />

            {/* R1, R2, R3, Rx labels */}
            <rect x="135" y="54" width="44" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="157" y="69" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R1 10k</text>

            <rect x="135" y="148" width="44" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="157" y="163" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R2 10k</text>

            <rect x="260" y="54" width="44" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="282" y="69" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R3 10k</text>

            <rect x="255" y="146" width="60" height="26" rx="4" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
            <text x="285" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              Rx {(rxOhm / 1000).toFixed(2)}k
            </text>

            {/* Nodes A & B */}
            <circle cx="105" cy="115" r="5" fill="var(--accent-cobalt)" />
            <text x="90" y="112" textAnchor="end" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">VA</text>
            <text x="90" y="126" textAnchor="end" fontSize="10" className="font-mono-tech" fill="var(--text-secondary)">{calc.va.toFixed(3)}V</text>

            <circle cx="335" cy="115" r="5" fill="var(--accent-emerald)" />
            <text x="350" y="112" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">VB</text>
            <text x="350" y="126" fontSize="10" className="font-mono-tech" fill="var(--text-secondary)">{calc.vb.toFixed(3)}V</text>

            {/* Center Differential Meter */}
            <line x1="105" y1="115" x2="170" y2="115" stroke="var(--accent-cobalt)" strokeWidth="1.8" strokeDasharray="4 2" />
            <line x1="270" y1="115" x2="335" y2="115" stroke="var(--accent-emerald)" strokeWidth="1.8" strokeDasharray="4 2" />
            <rect x="170" y="96" width="100" height="38" rx="6" fill="var(--bg-surface)" stroke={calc.balanced ? 'var(--accent-emerald)' : 'var(--accent-copper)'} strokeWidth="2" />
            <text x="220" y="112" textAnchor="middle" fontSize="9" fill="var(--text-muted)">差分输出 VB - VA</text>
            <text x="220" y="127" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill={calc.balanced ? 'var(--accent-emerald)' : 'var(--accent-copper)'}>
              {calc.vDiffMv >= 0 ? '+' : ''}{calc.vDiffMv.toFixed(1)} mV
            </text>

            {/* GND */}
            <circle cx="220" cy="198" r="3.5" fill="var(--svg-wire)" />
            <line x1="220" y1="198" x2="220" y2="212" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="205" y1="212" x2="235" y2="212" stroke="var(--svg-wire)" strokeWidth="2" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <label className="p-3 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <div className="flex justify-between font-mono-tech font-semibold mb-1.5">
              <span>传感器阻值 Rx (基准 10.00 kΩ)</span>
              <span style={{ color: 'var(--accent-copper)' }}>{(rxOhm / 1000).toFixed(2)} kΩ</span>
            </div>
            <input
              type="range"
              min={8000}
              max={12000}
              step={50}
              value={rxOhm}
              onChange={(e) => setRxOhm(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="flex justify-between mt-1.5">
              <button
                onClick={() => setRxOhm(10000)}
                className="px-2 py-0.5 rounded border font-mono-tech cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
              >
                恢复电桥平衡 (10.00kΩ)
              </button>
              <span style={{ color: 'var(--text-muted)' }}>偏差：{((rxOhm - 10000) / 100).toFixed(1)}%</span>
            </div>
          </label>

          <div className="p-3.5 rounded-lg border leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
            <strong>为什么不直接单臂分压而要用电桥？</strong>
            <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
              因为单臂直接分压出来的电压在 <code>2.500V</code> 上下只跳动几毫伏，直接送进 ADC 会被 2.5V 背景偏置淹没；电桥把 <code>VA</code> 和 <code>VB</code> 同时拉到 <code>2.5V</code> 再做差，得到一个干净的 <code>{calc.vDiffMv.toFixed(1)} mV</code> 零中心信号，再交给下章的<strong>仪表放大器</strong>放大 100 倍即可精确测量！
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
