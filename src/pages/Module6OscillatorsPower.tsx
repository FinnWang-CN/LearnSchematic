import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';

export const Module6OscillatorsPower: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 06 · 555 定时器、晶振与线性/开关电源"
        title="心脏与粮食：555 振荡器、皮尔斯晶振与稳压电源拓扑"
        subtitle="拆解长寿神片 NE555 内部结构、计算 MCU 晶振两侧 22pF 负载电容、评估 LDO 发热结温并看懂 Buck/Boost 开关电源。"
        sources={['Scherz Ch.10 振荡器与定时器', 'Scherz Ch.11 稳压器与电源']}
      />

      {/* 6.1 555 Timer Anatomy */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.1 为什么 555 定时器能畅销 50 年？内部原理极简拆解（Scherz 10.2）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          之所以叫 <strong>555</strong>，是因为它内部串联了 <strong>三颗精准的 5kΩ 电阻</strong>把电源电压精准切出 <code>1/3 Vcc</code> 与 <code>2/3 Vcc</code> 两条基准线，再搭配 2 个比较器 + 1 个 SR 锁存器 + 1 颗放电三极管（Pin 7 DISCH）。外接电容 C 从 1/3 充到 2/3 时比较器触发锁存器把电容放回 1/3，周而复始输出精准方波或单次脉冲！
        </p>

        <Timer555AndPowerLab />
      </section>

      {/* 6.2 Pierce Crystal Oscillator */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.2 单片机的心脏：皮尔斯晶振电路与 22pF 电容计算（Scherz 10.6–10.7）</h2>
        <div className="technical-card p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 280 145" className="w-full h-auto">
              <rect x="20" y="25" width="75" height="95" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <text x="57" y="70" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">MCU</text>
              <text x="88" y="48" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">XTAL_IN</text>
              <text x="88" y="102" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">XTAL_OUT</text>

              <line x1="95" y1="45" x2="185" y2="45" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="95" y1="98" x2="185" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="185" y1="45" x2="185" y2="58" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="185" y1="85" x2="185" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
              {/* Crystal Y1 */}
              <rect x="174" y="62" width="22" height="19" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
              <line x1="170" y1="58" x2="200" y2="58" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <line x1="170" y1="85" x2="200" y2="85" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="206" y="76" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">Y1 8MHz</text>

              {/* C1 & C2 to GND */}
              <circle cx="135" cy="45" r="3" fill="var(--svg-wire)" />
              <line x1="135" y1="45" x2="135" y2="62" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="62" x2="144" y2="62" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="126" y1="67" x2="144" y2="67" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="135" y1="67" x2="135" y2="80" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="80" x2="144" y2="80" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="148" y="70" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C1 22pF</text>

              <circle cx="135" cy="98" r="3" fill="var(--svg-wire)" />
              <line x1="135" y1="98" x2="135" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="112" x2="144" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="126" y1="117" x2="144" y2="117" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="135" y1="117" x2="135" y2="130" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="130" x2="144" y2="130" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="148" y="121" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C2 22pF</text>
            </svg>
          </div>
          <div className="md:col-span-7 text-xs space-y-2.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
              晶振两侧为什么必须配两颗 pF 级陶瓷电容？
            </div>
            <p>
              MCU 内部在 <code>XTAL_IN</code> 和 <code>XTAL_OUT</code> 之间藏着一个反相放大器，与外部石英晶体组成 <strong>皮尔斯（Pierce）谐振环路</strong>。晶振手册会写明一个关键参数：<strong>负载电容 CL</strong>（如 <code>15pF</code> 或 <code>18pF</code>）。
            </p>
            <div className="p-2.5 rounded font-mono-tech font-bold" style={{ backgroundColor: 'var(--bg-code)', color: 'var(--text-primary)' }}>
              C1 = C2 ≈ 2 × (CL − C_stray) （其中 PCB 杂散电容 C_stray ≈ 3~5pF）
            </div>
            <p>
              实战例题：买了一颗标称 <code>CL = 15pF</code> 的 8MHz 晶振，假设板子杂散电容 4pF，则 <code>C1 = C2 ≈ 2 × (15 - 4) = 22pF</code>（必须用温度稳定的 C0G/NP0 材质）！
            </p>
          </div>
        </div>
      </section>

      {/* 6.3 Power Supply Family: Linear vs Buck/Boost/Buck-Boost */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.3 稳压电源全家桶：LM317 可调线性 vs 三大开关电源拓扑（Scherz Ch.11）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>线性稳压经典：7805 / LM317 / LDO (11.1–11.5)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>78xx 系列（如 7805）：</strong>经典三端固定稳压，需输入比输出至少高 2V（7V 以上才能出 5V）。</li>
              <li><strong>LM317 可调线性稳压：</strong>靠调整脚与输出端之间恒定的 <code>1.25V</code> 基准建立比例分压：
                <code className="block my-1 p-1.5 rounded font-mono-tech" style={{ backgroundColor: 'var(--bg-code)' }}>
                  Vout ≈ 1.25V × (1 + R2 / R1)
                </code>
              </li>
              <li><strong>LDO（如 AMS1117 / XC6206）：</strong>低压差线性稳压，压差只需 0.2V–1.1V，但大电流下依然靠“发热”消耗多余压差。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>开关电源三大拓扑（高效率 85%~95% · 11.8）</div>
            <p style={{ color: 'var(--text-secondary)' }}>利用高频 MOSFET 开关占空比 <span className="font-mono-tech">D (0~1)</span> 配合电感储能实现几乎无损变速：</p>
            <ul className="space-y-1.5 font-mono-tech" style={{ color: 'var(--text-secondary)' }}>
              <li>• <strong className="font-sans" style={{ color: 'var(--text-primary)' }}>Buck 降压：</strong> Vout = D × Vin（12V→3.3V 主力）</li>
              <li>• <strong className="font-sans" style={{ color: 'var(--text-primary)' }}>Boost 升压：</strong> Vout = Vin / (1 − D)（3.7V 锂电→5V/12V）</li>
              <li>• <strong className="font-sans" style={{ color: 'var(--text-primary)' }}>Buck-Boost / SEPIC：</strong> 电池电压从 4.2V 降到 3.0V 时依然死死稳出 3.3V！</li>
            </ul>
          </div>
        </div>

        <BookCallout source="Scherz 11.8 · 开关电源 EMI 警告">
          <p>
            开关电源虽凉快省电，但高速开关电流环路会辐射强高频噪声。因此在高精度音频放大或微弱传感器板子上，工程师常采用<strong>“前级 Buck 高效降压到 5V → 后级 LDO 安静稳到 3.3V”</strong>的两级黄金架构！
          </p>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          原理图里如果包含无源晶振，提醒软件检查两颗负载电容是否漏接或误用了 µF 级别电容（常见手误把 22pF 写成 22µF 导致不起振），极具实战价值。
        </p>
      </DevInsightCallout>
    </div>
  );
};
