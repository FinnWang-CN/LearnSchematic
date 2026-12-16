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
        badge="MODULE 01 · 电路直觉、分压与读图语法"
        title="从水流类比出发：欧姆定律、分压器与原理图语法"
        subtitle="打通零基础的第一道关：弄明白电压/电流/电阻的物理直觉、为什么分压器带不动负载，以及看懂原理图的节点与接地。"
        sources={['Scherz Ch.2.2 - 2.17', 'Scherz 7.2.1', 'SparkFun 读图三步法']}
      />

      {/* 1.1 Three Views & Water Analogy */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.1 先建立直觉：电路就像闭环水管网</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          SparkFun 在经典教程《How to Read a Schematic》里把读懂原理图比喻成学一门外语：<strong>元器件符号是字母表，连线与节点是语法，按功能分块则是读段落</strong>。
          而 Paul Scherz 在第 2.3.5 节给了零基础最强大的物理武器——<strong>水流类比</strong>：把电压想象成水压、电流想象成水流量、电阻想象成管道变窄的地方。
        </p>

        <ThreeViewCircuitDemo />

        <BookCallout source="Scherz 2.3.5 & 2.16 · Open & Short Circuits">
          <p>
            <strong>开路（Open Circuit）</strong>就像水管中间阀门拧死或管子断裂，水压还在但水流为零；
            <strong>短路（Short Circuit）</strong>就像水泵出口不经任何负载直接粗管捅回入口，在理想模型下电流会冲向无穷大——在现实中会瞬间烧断保险丝或把电池和导线烧得滚烫（Scherz 2.16）。
          </p>
        </BookCallout>
      </section>

      {/* 1.2 Ohm's Law & Voltage Divider Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.2 原理图里最常算的电路：欧姆定律、发热功率与分压器</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在任意一份原理图里，至少一半的电阻不是在<strong>限流</strong>，就是在组成<strong>分压器（Voltage Divider）</strong>。
          Scherz 2.12 特别提醒两个新手最容易忽视的工程现实：① 电阻除了欧姆值，还有<strong>额定功率</strong>（常规贴片或直插色环电阻只有 1/8W 或 1/4W，算错功率会冒烟）；② 分压器只适合接高阻抗检测口，一旦带重负载，输出电压立刻暴跌！
        </p>

        <VoltageDividerLab />
      </section>

      {/* 1.3 Wire syntax & Grounds */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.3 导线语法与“接地 (GND)”的深水区</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          原理图上两根线交叉时，只有交叉处画了实心黑点（T 型节点）才代表电气连通；而用相同名字的 <strong>网络标号（Net Label）</strong> 就像代码里的同名变量，不需要画满屏长线也能暗中相连。至于“接地”，Scherz 第 2.10 节专门辟出大片篇幅提醒大家区分 4 种完全不同的地符号：
        </p>

        <WireAndGroundDemo />
      </section>

      {/* 1.4 Golden 7 Rules & Bad vs Good */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.4 优雅原理图黄金 7 法则（Scherz 7.2.1 & All About Circuits）</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { n: '01', t: '信号左进右出，电源上正下负', d: '输入源放左侧，输出负载放右侧；正电源轨在上方，参考地 GND 在下方，顺眼不绕脑。' },
            { n: '02', t: '按功能模块分块留白', d: '把电源稳压、传感采集、主控 MCU、驱动输出各自圈成小区域，读图与排障效率翻倍。' },
            { n: '03', t: '位号、数值、精度/功率标全', d: '写清 R1 / 10kΩ / 1% / 1/4W，电解电容和二极管务必清晰标出正负极性。' },
            { n: '04', t: '用 4k7 代替 4.7k 防打印丢小数点', d: '老工程习惯把小数点换成单位字母（如 4k7 = 4.7kΩ，0R1 = 0.1Ω），低分辨率打印也不看错。' },
          ].map((rule) => (
            <div key={rule.n} className="technical-card p-4 flex items-start gap-3">
              <span className="font-mono-tech text-xs font-bold px-2 py-1 rounded shrink-0" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
                #{rule.n}
              </span>
              <div>
                <div className="font-semibold text-sm">{rule.t}</div>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{rule.d}</p>
              </div>
            </div>
          ))}
        </div>

        <GoodVsBadSchematic />
      </section>

      {/* 1.5 Reference tables */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.5 常见位号与单位前缀速查表</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">常见位号前缀 (RefDes)</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5">前缀</th>
                  <th className="py-1.5">器件类型</th>
                  <th className="py-1.5">示例</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['R / RV', '电阻 / 电位器', 'R1, RV1'],
                  ['C', '电容器 (无极/电解)', 'C1 (100nF), C2 (10µF)'],
                  ['L / FB', '电感 / 磁珠', 'L1 (4.7µH), FB1'],
                  ['D / ZD', '二极管 / 稳压管 / LED', 'D1 (1N4148), D2 (LED)'],
                  ['Q', '三极管 / MOSFET', 'Q1 (AO3400)'],
                  ['U / IC', '集成芯片 (LDO/运放/MCU)', 'U1 (AMS1117), U2 (STM32)'],
                  ['SW / K / F', '开关 / 继电器 / 保险丝', 'SW1, K1, F1'],
                ].map(([prefix, name, ex]) => (
                  <tr key={prefix} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{prefix}</td>
                    <td className="py-1.5 font-sans">{name}</td>
                    <td className="py-1.5" style={{ color: 'var(--text-secondary)' }}>{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">工程单位数量级（Scherz 2.12 & Appendix C）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5">前缀</th>
                  <th className="py-1.5">乘数</th>
                  <th className="py-1.5">高频使用场景</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['p (皮)', '10⁻¹²', '22pF（晶振起振匹配电容）'],
                  ['n (纳)', '10⁻⁹', '100nF = 0.1µF（去耦标配）'],
                  ['µ (微)', '10⁻⁶', '10µF（稳压储能大电容）'],
                  ['m (毫)', '10⁻³', '50mΩ（电流采样电阻）'],
                  ['k (千)', '10³', '4.7kΩ（I²C 上拉常用值）'],
                  ['M (兆)', '10⁶', '1MΩ（SPICE 需写 MEG!）'],
                ].map(([pre, mult, note]) => (
                  <tr key={pre} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-bold" style={{ color: 'var(--accent-copper)' }}>{pre}</td>
                    <td className="py-1.5">{mult}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <DevInsightCallout>
        <p>
          从软件开发视角看：画布应开启网格吸附并自动在三线交汇处生成 T 型圆点；同时导出 SPICE 网表时要自动把 `1M` 转义为 `1MEG`，替用户避开大小写单位坑。
        </p>
      </DevInsightCallout>
    </div>
  );
};
