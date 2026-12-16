import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { DigitalLogicAndAdcLab } from '../components/diagrams/DigitalLogicAndAdcLab';

export const Module7DigitalLogic: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 07 · 数字逻辑门、时序寄存器与 ADC/DAC"
        title="从布尔门电路到 74HC595 扩展 IO 与模数转换"
        subtitle="建立数字电路积木体系：真值表逻辑门、时钟触发器与移位寄存器，以及 ADC 采样量化与 R-2R / PWM DAC。"
        sources={['Scherz Ch.12.1 - 12.12', 'All About Circuits']}
      />

      {/* 7.1 Interactive Logic Gates & ADC Quantization */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.1 逻辑门与 ADC 采样量化实验室（Scherz 12.2 & 12.10）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          数字世界只认高（<code>1</code>）低（<code>0</code>）两种电压状态。多个逻辑门组合就能搭出加法器、多路选择器（MUX）和记忆单元（触发器）；而 ADC 和 DAC 则是连接连续模拟世界与离散 0/1 芯片的唯一桥梁。
        </p>

        <DigitalLogicAndAdcLab />
      </section>

      {/* 7.2 Combinational vs Sequential & 74HC595 */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.2 组合逻辑 vs 时序逻辑，以及省引脚神器 74HC595（Scherz 12.6–12.8）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>组合逻辑 vs 时序逻辑 (D 触发器)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>组合逻辑（门电路 / MUX / 译码器）：</strong>没有记忆能力，输入一变输出立刻跟着变。</li>
              <li><strong>时序逻辑（SR 锁存器 / D 触发器 / 计数器）：</strong>拥有“1 bit 记忆力”，只有在时钟 <code>CLK</code> 上升沿那一瞬间才把输入 <code>D</code> 锁存进内部并保持输出，保证整块芯片步调一致不竞争冒险。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>单片机最爱：74HC595 串转并移位寄存器 (12.8)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              当你想用只有 8 个引脚的小单片机点亮 16 颗 LED 或数码管时，只需级联两颗 <strong>74HC595</strong>：
              只占用 MCU <strong>3 根线</strong>（<code>SER 数据</code> + <code>SRCLK 移位时钟</code> + <code>RCLK 锁存输出</code>），就能串行推入任意多位 0/1，然后拉高 <code>RCLK</code> 一瞬间并行刷新所有输出口！
            </p>
          </div>
        </div>
      </section>

      {/* 7.3 ADC/DAC Deep Dive */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.3 奈奎斯特采样、R-2R 电阻梯形 DAC 与 PWM 变模拟（Scherz 12.10）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>ADC 采样防混叠两大规则</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>奈奎斯特定理：</strong>采样频率必须大于信号最高频率的 <strong>2 倍</strong>（<span className="font-mono-tech">fs &gt; 2·fmax</span>），工程上通常取 5–10 倍，否则高频信号会“混叠”成假低频波形！</li>
              <li><strong>抗混叠滤波：</strong>进 MCU 的 ADC 引脚前，原理图上常加一级简单 RC 低通滤波砍掉无用高频杂波。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>低成本模拟输出：R-2R 梯形网络 vs PWM + RC</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>R-2R 梯形 DAC：</strong>只用 <code>R</code> 和 <code>2R</code> 两种阻值的精密电阻排成梯子，就能把 8 位数字口加权合成任意阶梯直流电压。</li>
              <li><strong>PWM + RC 低通滤波：</strong>最省钱的单片机 DAC！输出高频方波（如 50kHz），通过占空比控制平均能量，再经过一阶 RC 低通滤平，占空比 50% 就输出平稳的 <code>1.65V</code>！</li>
            </ul>
          </div>
        </div>

        <BookCallout source="Scherz 12.11 · 硬件扩展提示">
          <p>
            需要驱动多位数码管或点阵时，原理图里常采用“动态扫描复用 + 限流电阻阵列”或者直接挂接 74HC595 / TM1637 专用驱动芯片，大幅节省主控 GPIO 与功耗。
          </p>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          如果原理图里有 CMOS 逻辑芯片（如 74HC00 四路与非门，包含 A/B/C/D 四个单元），即便只用到了其中 2 个门，另外 2 个闲置门的输入引脚也绝不能悬空——规范原理图会显式把闲置输入连到 GND 或 VCC。
        </p>
      </DevInsightCallout>
    </div>
  );
};
