import React, { useMemo, useState } from 'react';

type GateType = 'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR';

const GATE_META: Record<GateType, { label: string; expr: string; useCase: string; fn: (a: number, b: number) => number }> = {
  AND: { label: '与门 AND', expr: 'Y = A · B', useCase: '条件使能控制（开关与安全门都闭合才启动）', fn: (a, b) => a & b },
  OR: { label: '或门 OR', expr: 'Y = A + B', useCase: '多路报警信号汇总（任意传感器报警即触发）', fn: (a, b) => a | b },
  NAND: { label: '与非门 NAND', expr: 'Y = ¬(A · B)', useCase: '数字电路“万能积木”（任何门电路都能用与非门搭出）', fn: (a, b) => (a & b) ^ 1 },
  NOR: { label: '或非门 NOR', expr: 'Y = ¬(A + B)', useCase: '构成基础 SR 锁存器的核心', fn: (a, b) => (a | b) ^ 1 },
  XOR: { label: '异或门 XOR', expr: 'Y = A ⊕ B', useCase: '二进制半加器求和、奇偶校验与可控反相器', fn: (a, b) => a ^ b },
};

export const DigitalLogicAndAdcLab: React.FC = () => {
  const [tab, setTab] = useState<'gate' | 'adc'>('gate');
  const [gate, setGate] = useState<GateType>('NAND');
  const [inA, setInA] = useState(1);
  const [inB, setInB] = useState(0);

  const [bits, setBits] = useState(3);
  const vref = 3.3;

  const outY = GATE_META[gate].fn(inA, inB);
  const levels = Math.pow(2, bits);
  const lsbMv = (vref / levels) * 1000;

  const adcWave = useMemo(() => {
    const analogPts: string[] = [];
    const quantPts: string[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const vNorm = 0.5 + 0.45 * Math.sin(t); // 0.05..0.95
      const qVal = Math.min(levels - 1, Math.floor(vNorm * levels)) / (levels - 1);
      const x = 35 + (i / steps) * 355;
      const yA = 140 - vNorm * 105;
      const yQ = 140 - qVal * 105;
      analogPts.push(`${x.toFixed(1)},${yA.toFixed(1)}`);
      if (i > 0) {
        const prevY = quantPts[quantPts.length - 1].split(',')[1];
        quantPts.push(`${x.toFixed(1)},${prevY}`);
      }
      quantPts.push(`${x.toFixed(1)},${yQ.toFixed(1)}`);
    }
    return { analogPts: analogPts.join(' '), quantPts: quantPts.join(' ') };
  }, [levels]);

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互实验室：基本逻辑门真值表 & ADC 量化位数阶梯（Scherz Ch.12）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            一边拨动数字输入体验布尔逻辑，一边观察 2-bit 到 12-bit ADC 如何把连续模拟波形切成离散数字台阶
          </p>
        </div>
        <div className="flex rounded-lg border p-1 self-start" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
          <button
            onClick={() => setTab('gate')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: tab === 'gate' ? 'var(--accent-cobalt)' : 'transparent',
              color: tab === 'gate' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            逻辑门真值实验
          </button>
          <button
            onClick={() => setTab('adc')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: tab === 'adc' ? 'var(--accent-cobalt)' : 'transparent',
              color: tab === 'adc' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            ADC 量化位数可视化
          </button>
        </div>
      </div>

      {tab === 'gate' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(GATE_META) as GateType[]).map((g) => (
              <button
                key={g}
                onClick={() => setGate(g)}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: gate === g ? 'var(--accent-cobalt)' : 'var(--bg-canvas)',
                  borderColor: gate === g ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                  color: gate === g ? '#fff' : 'var(--text-primary)',
                }}
              >
                {GATE_META[g].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6 rounded-lg border p-4 space-y-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <div className="flex gap-2">
                <button
                  onClick={() => setInA((v) => v ^ 1)}
                  className="px-3 py-1.5 rounded border text-xs font-mono-tech font-bold cursor-pointer"
                  style={{ backgroundColor: inA ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)', borderColor: inA ? 'var(--accent-emerald)' : 'var(--border-strong)' }}
                >
                  输入 A = {inA}
                </button>
                <button
                  onClick={() => setInB((v) => v ^ 1)}
                  className="px-3 py-1.5 rounded border text-xs font-mono-tech font-bold cursor-pointer"
                  style={{ backgroundColor: inB ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)', borderColor: inB ? 'var(--accent-emerald)' : 'var(--border-strong)' }}
                >
                  输入 B = {inB}
                </button>
              </div>

              <svg viewBox="0 0 280 110" className="w-full h-auto">
                <line x1="25" y1="36" x2="90" y2="36" stroke={inA ? 'var(--accent-emerald)' : 'var(--svg-wire)'} strokeWidth="2.6" />
                <line x1="25" y1="74" x2="90" y2="74" stroke={inB ? 'var(--accent-emerald)' : 'var(--svg-wire)'} strokeWidth="2.6" />
                <text x="16" y="40" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">A={inA}</text>
                <text x="16" y="78" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">B={inB}</text>

                <rect x="90" y="20" width="82" height="70" rx="14" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.4" />
                <text x="131" y="59" textAnchor="middle" fontSize="14" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                  {gate}
                </text>
                {(gate === 'NAND' || gate === 'NOR') && (
                  <circle cx="178" cy="55" r="5" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.2" />
                )}
                <line x1={gate === 'NAND' || gate === 'NOR' ? 183 : 172} y1="55" x2="235" y2="55" stroke={outY ? 'var(--accent-emerald)' : 'var(--svg-wire)'} strokeWidth="3" />
                <circle cx="248" cy="55" r="10" fill={outY ? 'var(--accent-emerald)' : 'var(--bg-elevated)'} stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="248" y="59" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill={outY ? '#fff' : 'var(--text-primary)'}>
                  {outY}
                </text>
              </svg>

              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                <strong>布尔表达式：</strong><span className="font-mono-tech">{GATE_META[gate].expr}</span> · {GATE_META[gate].useCase}
              </div>
            </div>

            {/* Live Truth Table */}
            <div className="md:col-span-6 rounded-lg border p-4" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
              <div className="text-xs font-bold mb-2">{GATE_META[gate].label} 真值表</div>
              <table className="w-full text-xs text-center font-mono-tech">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                    <th className="py-1.5">A</th>
                    <th className="py-1.5">B</th>
                    <th className="py-1.5">输出 Y</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [0, 0],
                    [0, 1],
                    [1, 0],
                    [1, 1],
                  ].map(([a, b]) => {
                    const active = a === inA && b === inB;
                    return (
                      <tr
                        key={`${a}${b}`}
                        className="border-b"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: active ? 'var(--accent-cobalt-soft)' : 'transparent',
                          fontWeight: active ? 700 : 400,
                        }}
                      >
                        <td className="py-2">{a}</td>
                        <td className="py-2">{b}</td>
                        <td className="py-2" style={{ color: GATE_META[gate].fn(a, b) ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                          {GATE_META[gate].fn(a, b)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {[2, 3, 4, 8, 12].map((b) => (
              <button
                key={b}
                onClick={() => setBits(b)}
                className="px-3 py-1.5 rounded-lg border text-xs font-mono-tech font-semibold cursor-pointer"
                style={{
                  backgroundColor: bits === b ? 'var(--accent-cobalt)' : 'var(--bg-canvas)',
                  borderColor: bits === b ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                  color: bits === b ? '#fff' : 'var(--text-primary)',
                }}
              >
                {b}-bit ({Math.pow(2, b)} 级)
              </button>
            ))}
            <span className="text-xs font-mono-tech ml-2" style={{ color: 'var(--accent-emerald)' }}>
              基准 Vref = 3.3V ⇒ 每级分辨率 (1 LSB) = {lsbMv.toFixed(2)} mV
            </span>
          </div>

          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 420 165" className="w-full h-auto">
              <line x1="35" y1="25" x2="35" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="35" y1="142" x2="395" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="30" y="32" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">3.3V</text>
              <text x="30" y="144" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">0V</text>
              <polyline points={adcWave.analogPts} fill="none" stroke="var(--accent-cobalt)" strokeWidth="1.8" strokeDasharray="4 3" />
              <polyline points={adcWave.quantPts} fill="none" stroke="var(--accent-copper)" strokeWidth="2.4" />
              <text x="215" y="158" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                蓝色虚线 = 真实模拟信号 · 橙色阶梯 = {bits}-bit ADC 量化数字还原（位数越高越细腻！）
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
