import React, { useMemo, useState } from 'react';
import { Flame, ShieldCheck } from 'lucide-react';

export const Timer555AndPowerLab: React.FC<{ defaultTab?: '555' | 'ldo' }> = ({ defaultTab = '555' }) => {
  const [tab, setTab] = useState<'555' | 'ldo'>(defaultTab);

  // 555 state
  const [r1, setR1] = useState(10); // kΩ
  const [r2, setR2] = useState(47); // kΩ
  const [capUf, setCapUf] = useState(10); // µF

  // LDO thermal + ripple state
  const [vin, setVin] = useState(12);
  const [vout, setVout] = useState(3.3);
  const [iLoad, setILoad] = useState(0.5); // A
  const [rThetaJa, setRThetaJa] = useState(120); // °C/W (SOT-223=120, TO-220=60)
  const [filterUf, setFilterUf] = useState(1000); // µF

  const calc555 = useMemo(() => {
    const r1o = r1 * 1000;
    const r2o = r2 * 1000;
    const cf = capUf * 1e-6;
    const tHighMs = 0.693 * (r1o + r2o) * cf * 1000;
    const tLowMs = 0.693 * r2o * cf * 1000;
    const periodMs = tHighMs + tLowMs;
    const freqHz = 1000 / periodMs;
    const dutyPct = (tHighMs / periodMs) * 100;
    return { tHighMs, tLowMs, periodMs, freqHz, dutyPct };
  }, [r1, r2, capUf]);

  const calcPower = useMemo(() => {
    const drop = Math.max(0, vin - vout);
    const pHeat = drop * iLoad;
    const tj = 25 + pHeat * rThetaJa;
    const eff = vin > 0 ? (vout / vin) * 100 : 0;
    const rippleV = iLoad / (2 * 50 * (filterUf * 1e-6)); // 50Hz mains full-wave -> 100Hz
    return { drop, pHeat, tj, eff, rippleV, overheat: tj > 125 };
  }, [vin, vout, iLoad, rThetaJa, filterUf]);

  // SVG 555 waveform points (2 cycles)
  const dutyFrac = calc555.dutyPct / 100;
  const c1x = 30;
  const cycleW = 115;

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互实验室：555 定时器振荡器 & LDO 热阻散热/纹波计算（Scherz Ch.2.8, 10.2, 11）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            切换标签页，分别计算经典 NE555 方波频率占空比，以及大压差下 LDO 芯片会不会“热到烧毁”
          </p>
        </div>
        <div className="flex rounded-lg border p-1 self-start" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
          <button
            onClick={() => setTab('555')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: tab === '555' ? 'var(--accent-cobalt)' : 'transparent',
              color: tab === '555' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            555 无稳态方波实验
          </button>
          <button
            onClick={() => setTab('ldo')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: tab === 'ldo' ? 'var(--accent-cobalt)' : 'transparent',
              color: tab === 'ldo' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            LDO 结温散热 & 纹波计算
          </button>
        </div>
      </div>

      {tab === '555' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 320 205" className="w-full h-auto">
              {/* Top: Capacitor voltage bouncing between 1/3 and 2/3 Vcc */}
              <text x="16" y="16" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">电容 C 两端三角波 (1/3 Vcc ↔ 2/3 Vcc)</text>
              <line x1="30" y1="30" x2="295" y2="30" stroke="var(--accent-red)" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="30" y1="78" x2="295" y2="78" stroke="var(--accent-cobalt)" strokeDasharray="3 3" strokeWidth="1" />
              <text x="25" y="34" textAnchor="end" fontSize="8" className="font-mono-tech" fill="var(--accent-red)">2/3</text>
              <text x="25" y="81" textAnchor="end" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">1/3</text>
              <polyline
                points={`${c1x},78 ${(c1x + cycleW * dutyFrac).toFixed(1)},30 ${c1x + cycleW},78 ${(c1x + cycleW * (1 + dutyFrac)).toFixed(1)},30 ${c1x + cycleW * 2},78`}
                fill="none"
                stroke="var(--accent-copper)"
                strokeWidth="2.4"
              />

              {/* Bottom: Pin 3 Output Square Wave */}
              <text x="16" y="112" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">Pin 3 输出方波 (频率 {calc555.freqHz.toFixed(2)} Hz)</text>
              <polyline
                points={`${c1x},168 ${c1x},126 ${(c1x + cycleW * dutyFrac).toFixed(1)},126 ${(c1x + cycleW * dutyFrac).toFixed(1)},168 ${c1x + cycleW},168 ${c1x + cycleW},126 ${(c1x + cycleW * (1 + dutyFrac)).toFixed(1)},126 ${(c1x + cycleW * (1 + dutyFrac)).toFixed(1)},168 ${c1x + cycleW * 2},168`}
                fill="none"
                stroke="var(--accent-emerald)"
                strokeWidth="2.5"
              />
              <text x="162" y="190" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-secondary)">
                高电平 {calc555.tHighMs.toFixed(1)}ms · 低电平 {calc555.tLowMs.toFixed(1)}ms · 占空比 {calc555.dutyPct.toFixed(1)}%
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs">
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>充电上电阻 R1</span><span>{r1} kΩ</span>
              </div>
              <input type="range" min={1} max={100} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>充放电共用 R2</span><span>{r2} kΩ</span>
              </div>
              <input type="range" min={1} max={100} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1">
                <span>定时电容 C</span><span>{capUf} µF</span>
              </div>
              <input type="range" min={1} max={100} value={capUf} onChange={(e) => setCapUf(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>

            <div className="p-3 rounded-lg border leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
              <div className="font-mono-tech text-[11px]">f = 1.44 / ((R1 + 2·R2)·C)</div>
              <div className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                注意看：传统 555 充电走 <code>R1+R2</code>、放电只走 <code>R2</code>，因此占空比永远<strong>大于 50%</strong>！想调出 ≤50% 方波需在 R2 旁并联二极管旁路。
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                <div className="flex justify-between font-mono-tech font-semibold mb-1"><span>输入 Vin</span><span>{vin}V</span></div>
                <input type="range" min={5} max={24} step={0.5} value={vin} onChange={(e) => setVin(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </label>
              <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                <div className="flex justify-between font-mono-tech font-semibold mb-1"><span>输出 Vout</span><span>{vout}V</span></div>
                <input type="range" min={1.8} max={12} step={0.1} value={vout} onChange={(e) => setVout(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
              </label>
            </div>
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1"><span>负载电流 Iload</span><span>{iLoad.toFixed(2)} A</span></div>
              <input type="range" min={0.05} max={1.5} step={0.05} value={iLoad} onChange={(e) => setILoad(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setRThetaJa(120)}
                className="p-2 rounded-lg border font-medium cursor-pointer"
                style={{
                  backgroundColor: rThetaJa === 120 ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                  borderColor: rThetaJa === 120 ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                }}
              >
                SOT-223 贴片 (120°C/W)
              </button>
              <button
                onClick={() => setRThetaJa(60)}
                className="p-2 rounded-lg border font-medium cursor-pointer"
                style={{
                  backgroundColor: rThetaJa === 60 ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                  borderColor: rThetaJa === 60 ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                }}
              >
                TO-220 带散热片 (60°C/W)
              </button>
            </div>
            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex justify-between font-mono-tech font-semibold mb-1"><span>整流滤波大电容 C (50Hz全波)</span><span>{filterUf} µF</span></div>
              <input type="range" min={100} max={4700} step={100} value={filterUf} onChange={(e) => setFilterUf(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
            </label>
          </div>

          <div className="space-y-3">
            <div
              className="p-4 rounded-xl border space-y-2"
              style={{
                backgroundColor: calcPower.overheat ? 'var(--accent-red-soft)' : 'var(--accent-emerald-soft)',
                borderColor: calcPower.overheat ? 'var(--accent-red)' : 'var(--accent-emerald)',
              }}
            >
              <div className="flex items-center gap-2 font-bold text-sm" style={{ color: calcPower.overheat ? 'var(--accent-red)' : 'var(--accent-emerald)' }}>
                {calcPower.overheat ? <Flame className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                <span>LDO 效率 {calcPower.eff.toFixed(1)}% · 发热功耗 {calcPower.pHeat.toFixed(2)}W · 芯片结温 {calcPower.tj.toFixed(0)}°C</span>
              </div>
              <p className="leading-relaxed">
                {calcPower.overheat
                  ? `严重过热！公式 TJ = 25°C + ${calcPower.pHeat.toFixed(2)}W × ${rThetaJa}°C/W = ${calcPower.tj.toFixed(0)}°C（远超硅芯片 125°C 极限），会立刻触发热关断或烧焦！请改用 Buck 开关降压电源！`
                  : `散热安全（结温低于 125°C）。注意：当 Vin ≤ Vout 时 LDO 无法正常工作，至少需保留 1V 压差（AMS1117）。`}
              </p>
            </div>

            <div className="p-4 rounded-xl border space-y-1.5" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
              <div className="font-semibold">全波整流电容峰峰值纹波估算（Scherz 11.6）</div>
              <div className="font-mono-tech text-sm font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                ΔVpp ≈ I / (2·f·C) = {calcPower.rippleV.toFixed(2)} V
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>
                滤波电容谷底电压绝不能低于稳压器所需的最小输入电压（如 7805 至少需要 7V 以上谷底电压），否则稳压器输出会跟着掉出 100Hz 嗡嗡声纹波！
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
