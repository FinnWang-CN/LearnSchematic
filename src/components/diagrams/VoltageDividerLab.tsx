import React, { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, Flame, Zap } from 'lucide-react';

export const VoltageDividerLab: React.FC = () => {
  const [vin, setVin] = useState(5.0);
  const [r1, setR1] = useState(1000);
  const [r2, setR2] = useState(1000);
  const [hasLoad, setHasLoad] = useState(false);
  const [rLoad, setRLoad] = useState(500);

  const loadPresets = [
    { value: 500, label: '500Ω 重载 (芯片/LED)' },
    { value: 10000, label: '10kΩ 轻载 (传感器)' },
    { value: 100000, label: '100kΩ 高阻 (MCU ADC)' },
  ];

  const calc = useMemo(() => {
    const r2Eff = hasLoad ? (r2 * rLoad) / (r2 + rLoad) : r2;
    const totalR = r1 + r2Eff;
    const iTotalMa = (vin / totalR) * 1000;
    const vOutNoLoad = vin * (r2 / (r1 + r2));
    const vOutLoaded = vin * (r2Eff / totalR);
    const dropPct = vOutNoLoad > 0 ? ((vOutNoLoad - vOutLoaded) / vOutNoLoad) * 100 : 0;
    const iR1 = vin / totalR;
    const pR1 = iR1 * iR1 * r1; // Watts
    const overheated = pR1 > 0.25;
    return { r2Eff, iTotalMa, vOutNoLoad, vOutLoaded, dropPct, pR1, overheated };
  }, [vin, r1, r2, hasLoad, rLoad]);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互实验室：欧姆定律、功率发热与分压带载塌陷（Scherz 2.12）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            拖动电阻与电源滑块，并点击“挂载芯片负载”，直观理解为什么<strong>电阻分压不能直接拿来当电源给芯片供电</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setHasLoad((v) => !v)}
            className="px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-all self-start"
            style={{
              backgroundColor: hasLoad ? 'var(--accent-copper-soft)' : 'var(--bg-canvas)',
              borderColor: hasLoad ? 'var(--accent-copper)' : 'var(--border-strong)',
              color: hasLoad ? 'var(--accent-copper)' : 'var(--text-primary)',
            }}
          >
            {hasLoad ? `✓ 已挂载负载 (${rLoad >= 1000 ? `${rLoad / 1000}kΩ` : `${rLoad}Ω`})` : '+ 尝试挂载后级负载'}
          </button>

          {hasLoad && (
            <div className="flex flex-wrap gap-1.5">
              {loadPresets.map((preset) => {
                const active = rLoad === preset.value;
                return (
                  <button
                    key={preset.value}
                    onClick={() => setRLoad(preset.value)}
                    className="px-2.5 py-1.5 rounded-md border text-[11px] font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                      borderColor: active ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                      color: active ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* SVG Circuit */}
        <div
          className="lg:col-span-7 rounded-lg border p-3"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <svg viewBox="-40 0 540 245" className="w-full h-auto">
            {/* Vin Battery */}
            <path d="M 75 95 L 75 40 L 220 40 L 220 62" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
            <path d="M 220 198 L 220 212 L 75 212 L 75 138" fill="none" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <line x1="56" y1="95" x2="94" y2="95" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="65" y1="107" x2="85" y2="107" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="56" y1="119" x2="94" y2="119" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="65" y1="131" x2="85" y2="131" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="48" y="110" textAnchor="end" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vin = {vin.toFixed(1)}V
            </text>

            {/* R1 */}
            <rect
              x="204"
              y="62"
              width="32"
              height="48"
              rx="3"
              fill={calc.overheated ? 'var(--accent-red-soft)' : 'var(--bg-surface)'}
              stroke={calc.overheated ? 'var(--accent-red)' : 'var(--svg-wire)'}
              strokeWidth="2.2"
            />
            <text x="220" y="90" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1
            </text>
            <text x="194" y="84" textAnchor="end" fontSize="10.5" className="font-mono-tech" fill="var(--text-secondary)">
              {r1}Ω
            </text>
            <text x="194" y="98" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill={calc.overheated ? 'var(--accent-red)' : 'var(--text-muted)'}>
              {calc.pR1.toFixed(2)}W
            </text>

            {/* Vout Node */}
            <line x1="220" y1="110" x2="220" y2="150" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <circle cx="220" cy="130" r="4.5" fill="var(--accent-cobalt)" />
            <line x1="220" y1="130" x2="360" y2="130" stroke="var(--accent-cobalt)" strokeWidth="2.4" className="wire-flow-active" />

            {/* R2 */}
            <rect x="204" y="150" width="32" height="48" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="220" y="178" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R2
            </text>
            <text x="194" y="178" textAnchor="end" fontSize="10.5" className="font-mono-tech" fill="var(--text-secondary)">
              {r2}Ω
            </text>

            {/* Optional Load Branch */}
            {hasLoad ? (
              <g>
                <circle cx="360" cy="130" r="4" fill="var(--accent-copper)" />
                <line x1="360" y1="130" x2="360" y2="150" stroke="var(--accent-copper)" strokeWidth="2.2" />
                <rect x="336" y="150" width="48" height="46" rx="4" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
                <text x="360" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">负载 R_L</text>
                <text x="360" y="185" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
                  {rLoad >= 1000 ? `${rLoad / 1000}kΩ` : `${rLoad}Ω`}
                </text>
                <path d="M 360 196 L 360 212 L 220 212" fill="none" stroke="var(--svg-wire)" strokeWidth="2.2" />
              </g>
            ) : (
              <g>
                <circle cx="360" cy="130" r="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                <text x="372" y="134" fontSize="10.5" className="font-mono-tech" fill="var(--text-muted)">空载开路输出</text>
              </g>
            )}

            {/* Voltage Meter Readout */}
            <rect x="315" y="42" width="165" height="62" rx="8" fill="var(--bg-surface)" stroke={hasLoad ? 'var(--accent-copper)' : 'var(--accent-cobalt)'} strokeWidth="2" />
            <text x="397" y="64" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
              实测输出电压 Vout
            </text>
            <text x="397" y="90" textAnchor="middle" fontSize="20" fontWeight="700" className="font-mono-tech" fill={hasLoad ? 'var(--accent-copper)' : 'var(--accent-cobalt)'}>
              {calc.vOutLoaded.toFixed(2)} V
            </text>

            {/* GND */}
            <circle cx="145" cy="212" r="3.5" fill="var(--svg-wire)" />
            <line x1="145" y1="212" x2="145" y2="225" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="133" y1="225" x2="157" y2="225" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="138" y1="230" x2="152" y2="230" stroke="var(--svg-wire)" strokeWidth="1.8" />
          </svg>
        </div>

        {/* Controls & Readouts */}
        <div className="lg:col-span-5 space-y-3">
          <div className="space-y-2.5 text-xs">
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>输入电压 Vin</span>
                <span>{vin.toFixed(1)} V</span>
              </div>
              <input type="range" min={3} max={15} step={0.5} value={vin} onChange={(e) => setVin(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>

            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>上电阻 R1</span>
                <span>{r1} Ω</span>
              </div>
              <input type="range" min={100} max={10000} step={100} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>

            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>下电阻 R2</span>
                <span>{r2} Ω</span>
              </div>
              <input type="range" min={100} max={10000} step={100} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>
          </div>

          <div className="p-3 rounded-lg border text-xs space-y-1.5" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
            <div className="font-mono-tech">
              总电流 I = {calc.iTotalMa.toFixed(2)} mA · 空载分压 = {calc.vOutNoLoad.toFixed(2)} V
            </div>
            {hasLoad && (
              <div className="space-y-1">
                <div className="font-mono-tech text-[11px]" style={{ color: 'var(--accent-cobalt)' }}>
                  等效下桥：R2 // R_L = {calc.r2Eff.toFixed(1)} Ω · 电压塌陷 {calc.dropPct.toFixed(1)}%
                </div>
                <div className="flex items-start gap-1.5" style={{ color: 'var(--accent-copper)' }}>
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    负载与 R2 并联拉低了下半桥阻值，输出从 <strong>{calc.vOutNoLoad.toFixed(2)}V</strong> 跌到{' '}
                    <strong>{calc.vOutLoaded.toFixed(2)}V</strong>！切换上方 100kΩ 负载并对比 R2 取 1kΩ vs 10kΩ 的误差差异。
                  </span>
                </div>
              </div>
            )}
            {calc.overheated && (
              <div className="flex items-start gap-1.5" style={{ color: 'var(--accent-red)' }}>
                <Flame className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  过热警告（Scherz 2.12.1）：R1 功耗达 <strong>{calc.pR1.toFixed(2)}W</strong>，已超出常规 1/4W (0.25W) 电阻极限，电阻会迅速冒烟变色！
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] pt-1">
            <span className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
              <Zap className="w-3.5 h-3.5" />
              公式：Vout = Vin × R2 / (R1 + R2)
            </span>
            <a
              href="https://www.falstad.com/circuit/circuitjs.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:underline"
              style={{ color: 'var(--accent-cobalt)' }}
            >
              <span>去 Falstad 动态仿真</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
