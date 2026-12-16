import React, { useMemo, useState } from 'react';

const COLORS = [
  { name: '黑', val: 0, mult: 1, hex: '#1E293B', text: '#fff' },
  { name: '棕', val: 1, mult: 10, hex: '#78350F', text: '#fff' },
  { name: '红', val: 2, mult: 100, hex: '#DC2626', text: '#fff' },
  { name: '橙', val: 3, mult: 1e3, hex: '#EA580C', text: '#fff' },
  { name: '黄', val: 4, mult: 1e4, hex: '#EAB308', text: '#111' },
  { name: '绿', val: 5, mult: 1e5, hex: '#16A34A', text: '#fff' },
  { name: '蓝', val: 6, mult: 1e6, hex: '#2563EB', text: '#fff' },
  { name: '紫', val: 7, mult: 1e7, hex: '#9333EA', text: '#fff' },
  { name: '灰', val: 8, mult: 1e8, hex: '#64748B', text: '#fff' },
  { name: '白', val: 9, mult: 1e9, hex: '#F8FAFC', text: '#111' },
];

const TOLERANCES = [
  { name: '金 (±5%)', tol: '±5%', hex: '#D97706' },
  { name: '银 (±10%)', tol: '±10%', hex: '#94A3B8' },
  { name: '棕 (±1%)', tol: '±1%', hex: '#78350F' },
];

function formatOhms(ohms: number): string {
  if (ohms >= 1e6) return `${(ohms / 1e6).toFixed(ohms % 1e6 === 0 ? 0 : 2)} MΩ`;
  if (ohms >= 1e3) return `${(ohms / 1e3).toFixed(ohms % 1e3 === 0 ? 0 : 2)} kΩ`;
  return `${ohms.toFixed(ohms % 1 === 0 ? 0 : 2)} Ω`;
}

function decodeSmdResistor(code: string): string {
  const c = code.trim().toUpperCase();
  if (!c) return '请输入 3 位数字或 R 标记（如 103、472、4R7）';
  if (/^0+$/.test(c)) return '0 Ω（跨接跳线电阻 / 调试测试点）';
  if (/^\d*R\d+$/.test(c)) return `${c.replace('R', '.')} Ω`;
  if (/^\d{3}$/.test(c)) {
    const sig = Number(c.slice(0, 2));
    const mult = Math.pow(10, Number(c[2]));
    return formatOhms(sig * mult);
  }
  if (/^\d{4}$/.test(c)) {
    const sig = Number(c.slice(0, 3));
    const mult = Math.pow(10, Number(c[3]));
    return `${formatOhms(sig * mult)} (1% 高精度 4 位数码)`;
  }
  return '格式提示：试试 103、472、4R7、1002 或 000';
}

function decodeCapCode(code: string): string {
  const c = code.trim();
  if (!/^\d{3}$/.test(c)) return '请输入 3 位数字电容码（如 104、220、473）';
  const sig = Number(c.slice(0, 2));
  const exp = Number(c[2]);
  const pf = sig * Math.pow(10, exp);
  if (pf >= 1e6) return `${(pf / 1e6).toFixed(2)} µF (${(pf / 1e3).toFixed(0)} nF)`;
  if (pf >= 1e3) return `${(pf / 1e3).toFixed(pf % 1000 === 0 ? 0 : 2)} nF (${(pf / 1e6).toFixed(4)} µF)`;
  return `${pf} pF`;
}

export const ResistorCapDecoderLab: React.FC = () => {
  const [tab, setTab] = useState<'color' | 'smd'>('color');
  const [b1, setB1] = useState(4); // 黄 4
  const [b2, setB2] = useState(7); // 紫 7
  const [b3, setB3] = useState(2); // 红 ×100 -> 4.7k
  const [tolIdx, setTolIdx] = useState(0);

  const [smdResCode, setSmdResCode] = useState('472');
  const [capCode, setCapCode] = useState('104');

  const resistanceText = useMemo(() => {
    const ohms = (b1 * 10 + b2) * COLORS[b3].mult;
    return `${formatOhms(ohms)} ${TOLERANCES[tolIdx].tol}`;
  }, [b1, b2, b3, tolIdx]);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">实战解码器：色环电阻、贴片 SMD 电阻与电容丝印读数（Scherz 3.5 & 3.6）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            实物板子上不写“4.7kΩ”或“100nF”，而是印着彩色环或三位数码 <code>472 / 104</code>——在这里亲手解码
          </p>
        </div>
        <div className="flex rounded-lg border p-1 self-start" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
          <button
            onClick={() => setTab('color')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: tab === 'color' ? 'var(--accent-cobalt)' : 'transparent',
              color: tab === 'color' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            4 环色环电阻解码
          </button>
          <button
            onClick={() => setTab('smd')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: tab === 'smd' ? 'var(--accent-cobalt)' : 'transparent',
              color: tab === 'smd' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            贴片电阻 / 电容丝印码
          </button>
        </div>
      </div>

      {tab === 'color' ? (
        <div className="space-y-4">
          <div className="rounded-lg border p-4 flex flex-col items-center" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 420 110" className="w-full max-w-md h-auto">
              {/* Leads */}
              <line x1="20" y1="50" x2="105" y2="50" stroke="#94A3B8" strokeWidth="6" />
              <line x1="315" y1="50" x2="400" y2="50" stroke="#94A3B8" strokeWidth="6" />
              {/* Resistor Tan Body */}
              <path d="M 105 26 Q 125 26 140 31 L 280 31 Q 295 26 315 26 L 325 32 L 325 68 L 315 74 Q 295 74 280 69 L 140 69 Q 125 74 105 74 L 95 68 L 95 32 Z" fill="#E7D3B0" stroke="#A68B60" strokeWidth="2" />
              {/* Band 1 */}
              <rect x="132" y="29" width="16" height="42" fill={COLORS[b1].hex} />
              {/* Band 2 */}
              <rect x="168" y="31" width="16" height="38" fill={COLORS[b2].hex} />
              {/* Band 3 */}
              <rect x="204" y="31" width="16" height="38" fill={COLORS[b3].hex} />
              {/* Band 4 Tolerance */}
              <rect x="266" y="29" width="16" height="42" fill={TOLERANCES[tolIdx].hex} />

              <text x="140" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">十位:{b1}</text>
              <text x="176" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">个位:{b2}</text>
              <text x="212" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">×10^{b3}</text>
              <text x="274" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">精度</text>
            </svg>
            <div className="font-mono-tech text-xl font-bold mt-1" style={{ color: 'var(--accent-cobalt)' }}>
              读数结果：{resistanceText}
            </div>
            <div className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
              记忆口诀：黑0 棕1 红2 橙3 黄4 绿5 蓝6 紫7 灰8 白9（金±5% 银±10%）
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { label: '第 1 环 (十位)', val: b1, set: setB1, min: 1 },
              { label: '第 2 环 (个位)', val: b2, set: setB2, min: 0 },
              { label: '第 3 环 (倍率 10ⁿ)', val: b3, set: setB3, min: 0 },
            ].map((band) => (
              <label key={band.label} className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                <div className="font-semibold mb-1.5">{band.label}</div>
                <select
                  value={band.val}
                  onChange={(e) => band.set(Number(e.target.value))}
                  className="w-full p-1.5 rounded border text-xs bg-transparent"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                >
                  {COLORS.filter((c) => c.val >= band.min).map((c) => (
                    <option key={c.val} value={c.val} style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}>
                      {c.name} ({c.val})
                    </option>
                  ))}
                </select>
              </label>
            ))}

            <label className="p-2.5 rounded-lg border block" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="font-semibold mb-1.5">第 4 环 (误差精度)</div>
              <select
                value={tolIdx}
                onChange={(e) => setTolIdx(Number(e.target.value))}
                className="w-full p-1.5 rounded border text-xs bg-transparent"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              >
                {TOLERANCES.map((t, i) => (
                  <option key={t.name} value={i} style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg border space-y-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>贴片 SMD 电阻数字码（前两位有效数字 + 尾零个数）</div>
            <input
              type="text"
              value={smdResCode}
              onChange={(e) => setSmdResCode(e.target.value)}
              maxLength={5}
              className="w-full px-3 py-2 rounded-lg border font-mono-tech text-base font-bold outline-none"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              placeholder="输入如 103, 472, 4R7"
            />
            <div className="font-mono-tech text-sm font-bold" style={{ color: 'var(--accent-emerald)' }}>
              ⇒ {decodeSmdResistor(smdResCode)}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['103', '472', '102', '331', '4R7', '000', '1002'].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setSmdResCode(preset)}
                  className="px-2 py-1 rounded border font-mono-tech cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg border space-y-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>瓷片/薄膜电容 3 位数码（基准单位为 pF！）</div>
            <input
              type="text"
              value={capCode}
              onChange={(e) => setCapCode(e.target.value)}
              maxLength={3}
              className="w-full px-3 py-2 rounded-lg border font-mono-tech text-base font-bold outline-none"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              placeholder="输入如 104, 220, 473"
            />
            <div className="font-mono-tech text-sm font-bold" style={{ color: 'var(--accent-emerald)' }}>
              ⇒ {decodeCapCode(capCode)}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['220', '102', '103', '473', '104', '105', '106'].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setCapCode(preset)}
                  className="px-2 py-1 rounded border font-mono-tech cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
