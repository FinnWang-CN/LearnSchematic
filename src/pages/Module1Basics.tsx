import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ThreeViewCircuitDemo } from '../components/diagrams/ThreeViewCircuitDemo';
import { VoltageDividerLab } from '../components/diagrams/VoltageDividerLab';
import { WireAndGroundDemo } from '../components/diagrams/WireAndGroundDemo';
import { GoodVsBadSchematic } from '../components/diagrams/GoodVsBadSchematic';

export const Module1Basics: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 01 · 直流理论、基尔霍夫与读图规范"
        title="直流核心理论、戴维南等效与原理图语法"
        subtitle="打通零基础的第一道关：掌握水流类比、欧姆定律、分压带载塌陷、KVL/KCL、戴维南化简、热阻散热与导线线径。"
        sources={['Scherz Ch.2.1 - 2.19', 'Scherz 7.2.1', 'SparkFun 读图三步法']}
      />

      {/* 1.1 Three Views & Water Analogy */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.1 建立直觉：电路就是闭环水管网（Scherz 2.3.5 & 2.16）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          SparkFun 教程《How to Read a Schematic》指出：读原理图就像学外语，<strong>符号是字母、节点标号是语法、分块阅读是读段落</strong>。
          而 Scherz 在第 2.3.5 节给出了最传神的物理直觉：<strong>电压（V）</strong>就是水泵制造的水压差，<strong>电流（I）</strong>是管道水流量，<strong>电阻（Ω）</strong>是管道变窄段，<strong>GND 地</strong>则是统一蓄水池。
        </p>

        <ThreeViewCircuitDemo />

        <BookCallout source="Scherz 2.16 · Open & Short Circuits">
          <p>
            <strong>开路（Open Circuit）</strong>：管道阀门拧死或电线断开，电压还在但电流为零；
            <strong>短路（Short Circuit）</strong>：水泵出口不经负载直接捅回入口，理想电流冲向无穷大——现实中会瞬间烧断保险丝或引燃细导线。
          </p>
        </BookCallout>
      </section>

      {/* 1.2 Voltage Divider Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.2 欧姆定律、发热功率与分压带载塌陷（Scherz 2.12）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          公式 <span className="font-mono-tech">V = I × R</span> 与功率 <span className="font-mono-tech">P = I·V = I²R = V²/R</span> 是原理图计算每天都要用的基础。千万别忘了核对电阻功率（常见 0805 贴片仅 <code>1/8W</code>，色环直插仅 <code>1/4W</code>），更别用电阻分压直接给大电流芯片供电！
        </p>

        <VoltageDividerLab />
      </section>

      {/* 1.3 Kirchhoff & Thevenin */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.3 分析复杂电路的两把手术刀：基尔霍夫定律与戴维南定理（Scherz 2.17–2.19）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-5 space-y-2.5">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              KIRCHHOFF'S LAWS · 基尔霍夫定律 (2.17)
            </div>
            <h3 className="font-bold text-base">KCL 节点电流守恒 & KVL 回路电压守恒</h3>
            <ul className="text-xs space-y-2 list-disc list-inside leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <strong>KCL（水流分叉不漏水）：</strong> 任何节点上，所有流入电流之和严格等于流出电流之和（<code>∑I_in = ∑I_out</code>）。这是 SPICE 仿真列矩阵方程的核心基础！
              </li>
              <li>
                <strong>KVL（爬山绕一圈回到原点海拔差为 0）：</strong> 沿着电路任意闭合回路走一圈，电源升高的电压加上所有电阻消耗的压降，代数和恒等于 <code>0</code>。
              </li>
            </ul>
          </div>

          <div className="technical-card p-5 space-y-2.5">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-copper)' }}>
              THEVENIN'S THEOREM · 戴维南等效定理 (2.19)
            </div>
            <h3 className="font-bold text-base">再复杂的前级电路，也能化简成“1 个电池 + 1 个电阻”</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              把黑盒外负载拆掉：① 测出两个输出端子之间的空载电压即为等效电压 <code>Vth</code>；② 把内部独立电压源短接（电流源断开），算出从输出端往里看的总电阻即为等效内阻 <code>Rth</code>。
            </p>
            <div className="p-2.5 rounded border text-xs font-mono-tech" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              实战例题：10V 经 1kΩ+1kΩ 分压 ⇒ Vth = 5.0V，Rth = 1k//1k = 500Ω！这立刻解释了为什么它带不动 500Ω 负载（会再分压掉一半到 2.5V）！
            </div>
          </div>
        </div>
      </section>

      {/* 1.4 Thermal Resistance & Wire Gauges */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.4 硬件工程师的隐形杀手：热阻散热与导线载流规格（Scherz 2.8–2.9）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>热传导与热阻公式（Scherz 2.8）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              芯片散热和欧姆定律一模一样！温差就像电压，发热功率 <code>P (W)</code> 就像电流，封装热阻 <code>RθJA (°C/W)</code> 就像电阻：
            </p>
            <div className="p-2 rounded font-mono-tech font-bold" style={{ backgroundColor: 'var(--bg-code)' }}>
              芯片内部结温 TJ = 环境温度 TA + P × RθJA
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              例：环境 25°C 下芯片发热 1.5W，小封装 RθJA = 80°C/W，则结温 = 25 + 120 = <strong>145°C</strong>（超过 125°C 安全红线，必须贴散热片或扩大 PCB 铺铜！）。
            </p>
          </div>

          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">美标线规 AWG 与铜线安全载流参考（Scherz 2.9）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1">AWG 规格</th>
                  <th className="py-1">直径 (mm)</th>
                  <th className="py-1">典型安全载流</th>
                  <th className="py-1">常见用途</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['28 AWG', '0.32 mm', '~0.2 A', '杜邦信号线 / 排线'],
                  ['24 AWG', '0.51 mm', '~0.58 A', '网线 / 传感器细线'],
                  ['20 AWG', '0.81 mm', '~1.5 A', '一般小功率 5V/12V 供电'],
                  ['16 AWG', '1.29 mm', '~3.7 A', '电源适配器主线 / 电机'],
                  ['12 AWG', '2.05 mm', '~9.3 A', '大功率电池航模线'],
                ].map(([awg, dia, amp, use]) => (
                  <tr key={awg} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{awg}</td>
                    <td className="py-1">{dia}</td>
                    <td className="py-1" style={{ color: 'var(--accent-emerald)' }}>{amp}</td>
                    <td className="py-1 font-sans" style={{ color: 'var(--text-secondary)' }}>{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 1.5 Wire syntax & Grounds */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.5 导线节点语法与 4 种接地符号（Scherz 2.10）</h2>
        <WireAndGroundDemo />
      </section>

      {/* 1.6 Golden 7 Rules & Bad vs Good */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.6 优雅原理图黄金法则（Scherz 7.2.1）</h2>
        <GoodVsBadSchematic />
      </section>

      <DevInsightCallout>
        <p>
          原理图软件中，在用户放置负载电阻或电源走线时，若能基于戴维南等效与 AWG/PCB 线宽公式自动给出“分压带载警告”或“大电流线宽建议”，体验将远超传统纯静态画图工具。
        </p>
      </DevInsightCallout>
    </div>
  );
};
