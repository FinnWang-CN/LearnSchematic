import React, { useState } from 'react';

type SolveTarget = 'V' | 'I' | 'R';

export const OhmsLawTriangleDiagram: React.FC = () => {
  const [target, setTarget] = useState<SolveTarget>('V');

  const meta: Record<
    SolveTarget,
    {
      label: string;
      formula: string;
      cue: string;
      example: string;
    }
  > = {
    V: {
      label: '求电压 V',
      formula: 'V = I × R',
      cue: '用手遮住顶部的 V，下面 I 和 R 左右并排，表示“相乘”：电压 = 电流 × 电阻。',
      example: '例：让 20mA (0.02A) 电流流过 250Ω 电阻，电阻两端会产生 0.02 × 250 = 5.0V 压降。',
    },
    I: {
      label: '求电流 I',
      formula: 'I = V ÷ R',
      cue: '用手遮住左下角的 I，剩下 V 在横线上方、R 在下方，表示“相除”：电流 = 电压 ÷ 电阻。',
      example: '例：把 5V 电源接到 1kΩ (1000Ω) 电阻两端，电流 I = 5V ÷ 1kΩ = 5 mA。',
    },
    R: {
      label: '求电阻 R',
      formula: 'R = V ÷ I',
      cue: '用手遮住右下角的 R，剩下 V 在上、I 在下，表示“相除”：所需电阻 = 电压 ÷ 目标电流。',
      example: '例：想让 3.3V 下某个引脚限流在 1mA 左右，需串联约 R = 3.3V ÷ 1mA = 3.3 kΩ。',
    },
  };

  const active = meta[target];

  return (
    <div className="technical-card p-5 sm:p-6 my-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互图解：欧姆定律记忆三角与线性/非欧姆器件（Scherz 2.12）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            点击下方三个按钮切换你想求的物理量；右侧对比“服从欧姆定律的电阻”和“不服从的二极管/LED”
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['V', 'I', 'R'] as SolveTarget[]).map((k) => {
            const isSelected = target === k;
            return (
              <button
                key={k}
                onClick={() => setTarget(k)}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                  borderColor: isSelected ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                  color: isSelected ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
                }}
              >
                {meta[k].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Ohm Triangle */}
        <div
          className="lg:col-span-6 rounded-lg border p-4 space-y-3"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <svg viewBox="0 0 380 215" className="w-full max-w-[360px] mx-auto h-auto">
            {/* Outer triangle */}
            <polygon
              points="190,18 45,192 335,192"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Top sector highlight for V */}
            <polygon
              points="190,18 118,104 262,104"
              fill={target === 'V' ? 'var(--accent-cobalt-soft)' : 'transparent'}
            />
            {/* Bottom-left sector highlight for I */}
            <polygon
              points="118,104 190,104 190,192 45,192"
              fill={target === 'I' ? 'var(--accent-copper-soft)' : 'transparent'}
            />
            {/* Bottom-right sector highlight for R */}
            <polygon
              points="190,104 262,104 335,192 190,192"
              fill={target === 'R' ? 'var(--accent-emerald-soft)' : 'transparent'}
            />

            {/* Dividing lines */}
            <line x1="118" y1="104" x2="262" y2="104" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <line x1="190" y1="104" x2="190" y2="192" stroke="var(--svg-wire)" strokeWidth="2.4" />

            {/* Labels */}
            <text
              x="190"
              y="76"
              textAnchor="middle"
              fontSize="26"
              fontWeight="800"
              className="font-mono-tech"
              fill={target === 'V' ? 'var(--accent-cobalt)' : 'var(--text-primary)'}
            >
              V
            </text>
            <text x="190" y="95" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              电压 (伏特)
            </text>

            <text
              x="136"
              y="156"
              textAnchor="middle"
              fontSize="26"
              fontWeight="800"
              className="font-mono-tech"
              fill={target === 'I' ? 'var(--accent-copper)' : 'var(--text-primary)'}
            >
              I
            </text>
            <text x="132" y="177" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              电流 (安培)
            </text>

            <text
              x="244"
              y="156"
              textAnchor="middle"
              fontSize="26"
              fontWeight="800"
              className="font-mono-tech"
              fill={target === 'R' ? 'var(--accent-emerald)' : 'var(--text-primary)'}
            >
              R
            </text>
            <text x="248" y="177" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              电阻 (欧姆)
            </text>

            {/* Multiply & Divide cues */}
            <circle cx="190" cy="148" r="11" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
            <text x="190" y="153" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-secondary)">
              ×
            </text>
            <text x="285" y="108" fontSize="11" className="font-mono-tech" fill="var(--text-muted)">
              ÷ 除号横线
            </text>
          </svg>

          <div
            className="p-3 rounded-lg border text-xs space-y-1.5"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            <div className="font-mono-tech text-base font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              {active.formula}
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>{active.cue}</p>
            <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {active.example}
            </p>
          </div>
        </div>

        {/* Right: V-I Curve (Ohmic vs Non-Ohmic) */}
        <div
          className="lg:col-span-6 rounded-lg border p-4 space-y-3"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <svg viewBox="0 0 400 215" className="w-full max-w-[400px] mx-auto h-auto">
            {/* Subtle grid */}
            {[60, 100, 140].map((y) => (
              <line
                key={y}
                x1="50"
                y1={y}
                x2="355"
                y2={y}
                stroke="var(--border-hairline)"
                strokeDasharray="3 3"
              />
            ))}
            {[120, 190, 260, 330].map((x) => (
              <line
                key={x}
                x1={x}
                y1="25"
                x2={x}
                y2="180"
                stroke="var(--border-hairline)"
                strokeDasharray="3 3"
              />
            ))}

            {/* Axes */}
            <line x1="50" y1="180" x2="360" y2="180" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="50" y1="180" x2="50" y2="20" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="355" y="198" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text-primary)">
              电压 V →
            </text>
            <text x="44" y="24" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text-primary)">
              电流 I ↑
            </text>
            <text x="44" y="195" textAnchor="end" fontSize="10" className="font-mono-tech" fill="var(--text-muted)">
              0
            </text>

            {/* Linear Ohmic 100 ohm (steep) */}
            <line x1="50" y1="180" x2="175" y2="30" stroke="var(--accent-cobalt)" strokeWidth="2.8" />
            <text x="178" y="42" fontSize="10.5" fontWeight="700" fill="var(--accent-cobalt)">
              100Ω 电阻（斜率大）
            </text>

            {/* Linear Ohmic 1k ohm (gentle) */}
            <line
              x1="50"
              y1="180"
              x2="345"
              y2="120"
              stroke="var(--accent-emerald)"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
            <text x="235" y="116" fontSize="10.5" fontWeight="700" fill="var(--accent-emerald)">
              1kΩ 电阻（线性欧姆器件）
            </text>

            {/* Non-ohmic LED / Diode curve */}
            <path
              d="M 50 180 Q 175 180 215 162 T 265 32"
              fill="none"
              stroke="var(--accent-red)"
              strokeWidth="2.8"
            />
            <circle cx="195" cy="170" r="4" fill="var(--accent-red)" />
            <text x="200" y="170" fontSize="10" fontWeight="700" fill="var(--accent-red)">
              导通门槛 (~0.7V / 2V)
            </text>
            <text x="268" y="46" fontSize="10.5" fontWeight="700" fill="var(--accent-red)">
              非欧姆器件：二极管 / LED
            </text>
          </svg>

          <div
            className="p-3 rounded-lg border text-xs leading-relaxed"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
          >
            <strong style={{ color: 'var(--text-primary)' }}>欧姆定律的适用边界：</strong>
            普通碳膜/贴片电阻是<strong>线性欧姆器件</strong>，电压翻倍、电流也严格翻倍（直线斜率固定为 <code>1/R</code>）。而二极管、LED、三极管属于<strong>非欧姆器件</strong>——电压没到门槛前几乎不导通，一旦跨过门槛电流指数飙升，因此不能给 LED 直接套一个“固定内阻”来算！
          </div>
        </div>
      </div>
    </div>
  );
};

export const SeriesParallelComparisonDiagram: React.FC = () => {
  return (
    <div className="technical-card p-5 sm:p-6 my-5">
      <h3 className="font-semibold text-base mb-1">图解对比：串联分压 vs 并联分流（Scherz 2.12.2–2.12.3）</h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
        掌握电阻串并联不要死背公式，只要抓住一句话：<strong>串联看“同电流”，并联看“同电压”</strong>。
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Series */}
        <div
          className="rounded-lg border p-3.5 space-y-2.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
              串联电路 (Series)
            </span>
            <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              R_total = R1 + R2
            </span>
          </div>

          <svg viewBox="0 0 400 175" className="w-full h-auto">
            {/* Wire loop */}
            <path d="M 55 70 L 55 45 L 125 45" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
            <line x1="185" y1="45" x2="235" y2="45" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <path d="M 295 45 L 350 45 L 350 135 L 55 135 L 55 108" fill="none" stroke="var(--svg-wire)" strokeWidth="2.4" />

            {/* Source */}
            <line x1="40" y1="70" x2="70" y2="70" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="47" y1="82" x2="63" y2="82" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="40" y1="95" x2="70" y2="95" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="47" y1="107" x2="63" y2="107" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="34" y="92" textAnchor="end" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vin
            </text>

            {/* R1 */}
            <rect x="125" y="30" width="60" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
            <text x="155" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1
            </text>
            <text x="155" y="78" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">
              V1 = I · R1
            </text>

            {/* R2 */}
            <rect x="235" y="30" width="60" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
            <text x="265" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R2
            </text>
            <text x="265" y="78" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">
              V2 = I · R2
            </text>

            {/* Single current arrow */}
            <line x1="90" y1="22" x2="310" y2="22" stroke="var(--accent-copper)" strokeWidth="2" strokeDasharray="5 3" />
            <polygon points="310,17 322,22 310,27" fill="var(--accent-copper)" />
            <text x="205" y="15" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-copper)">
              同一股电流 I 依次穿过 R1 和 R2（绝不分开）
            </text>

            {/* GND */}
            <circle cx="205" cy="135" r="3.5" fill="var(--svg-wire)" />
            <line x1="205" y1="135" x2="205" y2="148" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="193" y1="148" x2="217" y2="148" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="198" y1="154" x2="212" y2="154" stroke="var(--svg-wire)" strokeWidth="1.8" />
          </svg>

          <ul className="text-xs space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>单通道无岔路：</strong>流过 R1 和 R2 的电流完全相同（<code>I = Vin / (R1 + R2)</code>）。</li>
            <li><strong>总电阻越串越大：</strong>等效于把电阻丝加长，总阻必大于最大的那颗电阻。</li>
            <li><strong>大电阻吃大电压：</strong>谁阻值越大，就分走越多的电压（这就是<strong>分压器</strong>的源头）。</li>
          </ul>
        </div>

        {/* Parallel */}
        <div
          className="rounded-lg border p-3.5 space-y-2.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}>
              并联电路 (Parallel)
            </span>
            <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-emerald)' }}>
              R_total = (R1×R2)/(R1+R2)
            </span>
          </div>

          <svg viewBox="0 0 400 175" className="w-full h-auto">
            {/* Rails */}
            <path d="M 55 70 L 55 32 L 295 32" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
            <path d="M 295 135 L 55 135 L 55 108" fill="none" stroke="var(--svg-wire)" strokeWidth="2.4" />

            {/* Source */}
            <line x1="40" y1="70" x2="70" y2="70" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="47" y1="82" x2="63" y2="82" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="40" y1="95" x2="70" y2="95" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="47" y1="107" x2="63" y2="107" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="34" y="92" textAnchor="end" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vin
            </text>

            {/* Total current I */}
            <text x="112" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              总电流 I = I1 + I2 →
            </text>

            {/* Branch 1: R1 */}
            <circle cx="175" cy="32" r="4" fill="var(--accent-red)" />
            <line x1="175" y1="32" x2="175" y2="55" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <rect x="155" y="55" width="40" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2.2" />
            <text x="175" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1
            </text>
            <line x1="175" y1="109" x2="175" y2="135" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <circle cx="175" cy="135" r="4" fill="var(--svg-wire)" />
            <text x="145" y="85" textAnchor="end" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              I1 ↓
            </text>

            {/* Branch 2: R2 */}
            <line x1="295" y1="32" x2="295" y2="55" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <rect x="275" y="55" width="40" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2.2" />
            <text x="295" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R2
            </text>
            <line x1="295" y1="109" x2="295" y2="135" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="325" y="85" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              ↓ I2
            </text>

            {/* Same Voltage label */}
            <text x="235" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
              两端同压 Vin
            </text>

            {/* GND */}
            <circle cx="115" cy="135" r="3.5" fill="var(--svg-wire)" />
            <line x1="115" y1="135" x2="115" y2="148" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="103" y1="148" x2="127" y2="148" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="108" y1="154" x2="122" y2="154" stroke="var(--svg-wire)" strokeWidth="1.8" />
          </svg>

          <ul className="text-xs space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>双车道并排：</strong>R1 与 R2 上下都连到同一对节点，承受完全相同的电压 <code>Vin</code>。</li>
            <li><strong>总电阻越并越小：</strong>多开一条通道更畅通，总电阻必<strong>小于最小那颗电阻</strong>！</li>
            <li><strong>小电阻抢大电流（分流公式）：</strong><code>I1 = I × R2 / (R1 + R2)</code>，分子是“对面”电阻。</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export const VoltageDividerAnatomyDiagram: React.FC = () => {
  return (
    <div className="technical-card p-5 sm:p-6 my-5 space-y-4">
      <div>
        <h3 className="font-semibold text-base">全景图解：分压器的两步推导、多抽头/电位器与带载塌陷（Scherz 2.12.3 & 2.12.5）</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          分压器本质上就是“两颗串联电阻按阻值占比瓜分总电压”——下面三幅图一次性拆清它的数学推导、变形用法与带载陷阱
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Panel A: Unloaded derivation */}
        <div
          className="rounded-lg border p-3.5 space-y-2.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
            A. 空载分压：两步用欧姆定律推出来
          </div>
          <svg viewBox="0 0 280 215" className="w-full h-auto">
            {/* Vin node */}
            <circle cx="95" cy="24" r="4.5" fill="var(--accent-red)" />
            <text x="110" y="28" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vin（输入高压）
            </text>
            <line x1="95" y1="28" x2="95" y2="48" stroke="var(--accent-red)" strokeWidth="2.3" />

            {/* R1 upper */}
            <rect x="75" y="48" width="40" height="44" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="95" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1
            </text>
            <text x="66" y="73" textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
              上桥
            </text>
            <text x="124" y="73" fontSize="9.5" className="font-mono-tech" fill="var(--accent-red)">
              V1 = I·R1
            </text>

            {/* Vout tap */}
            <line x1="95" y1="92" x2="95" y2="128" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <circle cx="95" cy="110" r="5" fill="var(--accent-cobalt)" />
            <line x1="95" y1="110" x2="178" y2="110" stroke="var(--accent-cobalt)" strokeWidth="2.3" />
            <circle cx="178" cy="110" r="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <text x="188" y="106" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
              Vout
            </text>
            <text x="188" y="120" fontSize="9.5" fill="var(--text-muted)">
              空载（I_out = 0）
            </text>

            {/* R2 lower */}
            <rect x="75" y="128" width="40" height="44" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
            <text x="95" y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R2
            </text>
            <text x="66" y="153" textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
              下桥
            </text>
            <text x="124" y="153" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
              Vout = I·R2
            </text>

            {/* GND */}
            <line x1="95" y1="172" x2="95" y2="190" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <line x1="81" y1="190" x2="109" y2="190" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <line x1="86" y1="196" x2="104" y2="196" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="115" y="195" fontSize="10" className="font-mono-tech" fill="var(--text-muted)">
              GND (0V)
            </text>

            {/* Current I indicator */}
            <line x1="36" y1="45" x2="36" y2="172" stroke="var(--accent-copper)" strokeWidth="1.8" strokeDasharray="4 3" />
            <polygon points="31,168 36,178 41,168" fill="var(--accent-copper)" />
            <text x="28" y="112" textAnchor="end" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              I
            </text>
          </svg>
          <div className="text-[11.5px] leading-relaxed p-2.5 rounded border space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
            <div>① 无支路漏电时，串联总流 <code>I = Vin / (R1 + R2)</code></div>
            <div>② 输出点就是 <code>R2</code> 两端压降：<code>Vout = I × R2 = Vin × R2 / (R1 + R2)</code></div>
          </div>
        </div>

        {/* Panel B: Multi-tap & Potentiometer */}
        <div
          className="rounded-lg border p-3.5 space-y-2.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-xs font-bold" style={{ color: 'var(--accent-emerald)' }}>
            B. 变形用法：多抽头分压 &amp; 电位器
          </div>
          <svg viewBox="0 0 280 215" className="w-full h-auto">
            {/* Multi-tap divider on left */}
            <text x="72" y="18" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              12V
            </text>
            <line x1="72" y1="22" x2="72" y2="34" stroke="var(--accent-red)" strokeWidth="2" />
            <rect x="56" y="34" width="32" height="30" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="72" y="53" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
              1kΩ
            </text>

            {/* Tap 9V */}
            <line x1="72" y1="64" x2="72" y2="82" stroke="var(--svg-wire)" strokeWidth="2" />
            <circle cx="72" cy="73" r="3.5" fill="var(--accent-emerald)" />
            <line x1="72" y1="73" x2="108" y2="73" stroke="var(--accent-emerald)" strokeWidth="2" />
            <text x="112" y="77" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
              9.0V
            </text>

            <rect x="56" y="82" width="32" height="30" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="72" y="101" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
              1kΩ
            </text>

            {/* Tap 6V */}
            <line x1="72" y1="112" x2="72" y2="130" stroke="var(--svg-wire)" strokeWidth="2" />
            <circle cx="72" cy="121" r="3.5" fill="var(--accent-emerald)" />
            <line x1="72" y1="121" x2="108" y2="121" stroke="var(--accent-emerald)" strokeWidth="2" />
            <text x="112" y="125" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
              6.0V
            </text>

            <rect x="56" y="130" width="32" height="38" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="72" y="153" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
              2kΩ
            </text>
            <line x1="72" y1="168" x2="72" y2="188" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="60" y1="188" x2="84" y2="188" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="72" y="203" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">
              总阻4kΩ (I=3mA)
            </text>

            {/* Divider line */}
            <line x1="152" y1="20" x2="152" y2="195" stroke="var(--border-hairline)" strokeDasharray="3 3" />

            {/* Potentiometer on right */}
            <text x="215" y="18" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vin
            </text>
            <line x1="202" y1="24" x2="202" y2="48" stroke="var(--accent-red)" strokeWidth="2" />
            <rect x="188" y="48" width="28" height="114" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <text x="202" y="84" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">
              R上
            </text>
            <text x="202" y="138" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">
              R下
            </text>
            {/* Wiper */}
            <line x1="216" y1="106" x2="255" y2="106" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
            <polygon points="216,106 226,101 226,111" fill="var(--accent-cobalt)" />
            <text x="242" y="96" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
              Vout
            </text>
            <text x="242" y="122" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              滑片可调
            </text>
            <line x1="202" y1="162" x2="202" y2="188" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="190" y1="188" x2="214" y2="188" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="215" y="203" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">
              电位器(旋钮分压)
            </text>
          </svg>
          <div className="text-[11.5px] leading-relaxed p-2.5 rounded border space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
            <div>• 多颗电阻串联可同时取出多个参考电压（如 <code>9V / 6V</code>）。</div>
            <div>• <strong>电位器</strong>就是把一根总阻固定的碳膜分成可滑动的 <code>R上</code> 和 <code>R下</code>，旋钮一拧就能在 <code>0~Vin</code> 连续分压。</div>
          </div>
        </div>

        {/* Panel C: Loaded sag */}
        <div
          className="rounded-lg border p-3.5 space-y-2.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-xs font-bold" style={{ color: 'var(--accent-copper)' }}>
            C. 带载塌陷：接上负载后发生了什么？
          </div>
          <svg viewBox="0 0 280 215" className="w-full h-auto">
            <circle cx="82" cy="24" r="4.5" fill="var(--accent-red)" />
            <text x="95" y="28" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vin
            </text>
            <line x1="82" y1="28" x2="82" y2="44" stroke="var(--accent-red)" strokeWidth="2.2" />

            {/* R1 */}
            <rect x="64" y="44" width="36" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="82" y="68" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1
            </text>
            <text x="56" y="68" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--accent-red)">
              I_总 ↓
            </text>

            {/* Parallel dashed box around R2 and R_L */}
            <rect
              x="44"
              y="108"
              width="190"
              height="74"
              rx="8"
              fill="var(--accent-copper-soft)"
              stroke="var(--accent-copper)"
              strokeWidth="1.6"
              strokeDasharray="5 3"
            />
            <text x="139" y="198" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              等效下桥 R2_eff = R2 // R_L （必然小于 R2！）
            </text>

            {/* Vout node splitting current */}
            <line x1="82" y1="84" x2="82" y2="122" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <circle cx="82" cy="100" r="4.5" fill="var(--accent-copper)" />
            <line x1="82" y1="100" x2="188" y2="100" stroke="var(--accent-copper)" strokeWidth="2.2" />
            <text x="136" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              I_L 被负载抽走 →
            </text>

            {/* R2 */}
            <rect x="64" y="122" width="36" height="42" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="82" y="147" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R2
            </text>

            {/* R_L */}
            <line x1="188" y1="100" x2="188" y2="122" stroke="var(--accent-copper)" strokeWidth="2.2" />
            <rect x="164" y="122" width="48" height="42" rx="4" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2" />
            <text x="188" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">
              负载
            </text>
            <text x="188" y="155" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R_L
            </text>

            {/* Return */}
            <line x1="82" y1="164" x2="82" y2="178" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="188" y1="164" x2="188" y2="178" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="82" y1="178" x2="188" y2="178" stroke="var(--svg-wire)" strokeWidth="2" />
          </svg>
          <div className="text-[11.5px] leading-relaxed p-2.5 rounded border space-y-1" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
            <div>• 负载 <code>R_L</code> 直接<strong>并联</strong>到了 <code>R2</code> 两端，把下桥拖轻成 <code>R2_eff</code>。</div>
            <div>• 更直观地看：流过 <code>R1</code> 的电流变大，<code>R1</code> 自己吃掉更多压降，<code>Vout</code> 必然往下掉！</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KirchhoffAndTheveninDiagram: React.FC = () => {
  return (
    <div className="technical-card p-5 sm:p-6 my-5">
      <h3 className="font-semibold text-base mb-1">例题配套电路图：基尔霍夫双电源网格 &amp; 戴维南黑盒等效（Scherz 2.17 &amp; 2.19）</h3>
      <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
        左图对应例题 1.5（无法用串并联化简的双电源网络，必须列 KCL/KVL）；右图对应例题 1.6（把复杂前级揉成 Vth + Rth）
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: KCL + KVL Two-loop */}
        <div
          className="rounded-lg border p-3.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-xs font-bold mb-2" style={{ color: 'var(--accent-cobalt)' }}>
            图 A：KCL 节点电流 + KVL 双回路（配套例题 1.5）
          </div>
          <svg viewBox="0 0 420 215" className="w-full h-auto">
            {/* Left source V1 */}
            <path d="M 55 82 L 55 42 L 105 42" fill="none" stroke="var(--accent-red)" strokeWidth="2.3" />
            <path d="M 55 128 L 55 178 L 365 178 L 365 128" fill="none" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <line x1="40" y1="82" x2="70" y2="82" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="47" y1="94" x2="63" y2="94" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="40" y1="108" x2="70" y2="108" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="47" y1="120" x2="63" y2="120" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="36" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              V1
            </text>
            <text x="36" y="140" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              12V
            </text>

            {/* R1 */}
            <rect x="105" y="28" width="56" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="133" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1=2kΩ
            </text>
            <line x1="161" y1="42" x2="210" y2="42" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <text x="184" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              I1 →
            </text>

            {/* Node A */}
            <circle cx="210" cy="42" r="5.5" fill="var(--accent-cobalt)" />
            <text x="217" y="68" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
              节点 A
            </text>

            {/* Right source V2 & R2 */}
            <path d="M 365 82 L 365 42 L 315 42" fill="none" stroke="var(--accent-red)" strokeWidth="2.3" />
            <line x1="350" y1="82" x2="380" y2="82" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="357" y1="94" x2="373" y2="94" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="350" y1="108" x2="380" y2="108" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="357" y1="120" x2="373" y2="120" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="386" y="102" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              V2=8V
            </text>

            <rect x="259" y="28" width="56" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="287" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R2=2kΩ
            </text>
            <line x1="210" y1="42" x2="259" y2="42" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <text x="236" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
              ← I2
            </text>

            {/* Center R3 */}
            <line x1="210" y1="47" x2="210" y2="82" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <rect x="184" y="82" width="52" height="48" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
            <text x="210" y="103" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R3
            </text>
            <text x="210" y="118" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-secondary)">
              1kΩ
            </text>
            <line x1="210" y1="130" x2="210" y2="178" stroke="var(--svg-wire)" strokeWidth="2.3" />
            <text x="242" y="156" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
              ↓ I3 = I1+I2
            </text>

            {/* Loop arcs */}
            <rect x="86" y="75" width="76" height="72" rx="14" fill="none" stroke="var(--accent-cobalt)" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="124" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
              左回路 1 ↻
            </text>
            <rect x="262" y="75" width="76" height="72" rx="14" fill="none" stroke="var(--accent-cobalt)" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="300" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
              ↺ 右回路 2
            </text>

            {/* GND */}
            <circle cx="210" cy="178" r="3.5" fill="var(--svg-wire)" />
            <line x1="210" y1="178" x2="210" y2="192" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="198" y1="192" x2="222" y2="192" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="203" y1="198" x2="217" y2="198" stroke="var(--svg-wire)" strokeWidth="1.8" />
          </svg>
        </div>

        {/* Right: Thevenin Black Box */}
        <div
          className="rounded-lg border p-3.5"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-xs font-bold mb-2" style={{ color: 'var(--accent-copper)' }}>
            图 B：戴维南等效化简前后对比（配套例题 1.6）
          </div>
          <svg viewBox="0 0 420 215" className="w-full h-auto">
            {/* Left original network box */}
            <rect x="12" y="22" width="182" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeDasharray="4 3" />
            <text x="103" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
              原始前级网络
            </text>

            {/* 12V + R1 4k + R2 4k + R3 1k */}
            <text x="36" y="54" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              12V
            </text>
            <line x1="36" y1="58" x2="88" y2="58" stroke="var(--accent-red)" strokeWidth="2" />
            <rect x="68" y="64" width="38" height="30" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="87" y="83" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
              4kΩ
            </text>
            <line x1="87" y1="58" x2="87" y2="64" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="87" y1="94" x2="87" y2="118" stroke="var(--svg-wire)" strokeWidth="2" />
            <circle cx="87" cy="106" r="3.5" fill="var(--accent-cobalt)" />
            <line x1="87" y1="106" x2="122" y2="106" stroke="var(--svg-wire)" strokeWidth="2" />

            <rect x="68" y="118" width="38" height="30" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="87" y="137" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
              4kΩ
            </text>
            <line x1="87" y1="148" x2="87" y2="165" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="76" y1="165" x2="98" y2="165" stroke="var(--svg-wire)" strokeWidth="2" />

            {/* R3 1k series */}
            <rect x="122" y="92" width="42" height="28" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="143" y="110" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
              1kΩ
            </text>
            <line x1="164" y1="106" x2="188" y2="106" stroke="var(--svg-wire)" strokeWidth="2" />
            <circle cx="188" cy="106" r="3.5" fill="var(--accent-copper)" />

            {/* Arrow between */}
            <line x1="198" y1="106" x2="232" y2="106" stroke="var(--accent-copper)" strokeWidth="2.5" />
            <polygon points="230,100 242,106 230,112" fill="var(--accent-copper)" />
            <text x="218" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">
              戴维南
            </text>

            {/* Right simplified Thevenin box */}
            <rect x="246" y="22" width="162" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
            <text x="327" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">
              等效串联模型 + 3kΩ 负载
            </text>

            {/* Vth */}
            <circle cx="278" cy="106" r="16" fill="var(--bg-canvas)" stroke="var(--accent-red)" strokeWidth="2" />
            <text x="278" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
              Vth
            </text>
            <text x="278" y="116" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-red)">
              6.0V
            </text>
            <path d="M 278 90 L 278 58 L 298 58" fill="none" stroke="var(--accent-red)" strokeWidth="2" />

            {/* Rth = 3k */}
            <rect x="298" y="45" width="44" height="26" rx="3" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="2" />
            <text x="320" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              Rth 3k
            </text>
            <line x1="342" y1="58" x2="378" y2="58" stroke="var(--svg-wire)" strokeWidth="2" />
            <circle cx="378" cy="58" r="3.5" fill="var(--accent-emerald)" />

            {/* R_load = 3k */}
            <line x1="378" y1="58" x2="378" y2="85" stroke="var(--svg-wire)" strokeWidth="2" />
            <rect x="357" y="85" width="42" height="44" rx="4" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="2" />
            <text x="378" y="104" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">
              负载
            </text>
            <text x="378" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              3kΩ
            </text>
            <path d="M 378 129 L 378 158 L 278 158 L 278 122" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />

            <text x="327" y="175" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
              V_load = 6V×3k/6k = 3.0V
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};
