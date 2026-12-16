import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ThreeViewCircuitDemo } from '../components/diagrams/ThreeViewCircuitDemo';
import { WireAndGroundDemo } from '../components/diagrams/WireAndGroundDemo';
import { GoodVsBadSchematic } from '../components/diagrams/GoodVsBadSchematic';

export const Module1Basics: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 01 · 原理图本质与基础语法"
        title="原理图到底是什么？怎么看懂和画好它"
        subtitle="理解原理图与 PCB 的本质区别，掌握导线节点、网络标号、接地语义与教科书级制图黄金法则。"
        sources={['Scherz 2.3.5 水流类比', 'Scherz 2.10 接地', 'Scherz 7.2.1 制图规范']}
      />

      {/* Section 1.1 */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.1 原理图 = 电路的“逻辑拓扑蓝图”</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          初学硬件时最容易混淆两个概念：<strong>原理图（Schematic）</strong> 和 <strong>PCB 版图（Printed Circuit Board Layout）</strong>。
          Scherz 在第 7.2.1 节指出，原理图的核心使命是让任何人都能看懂：<em>需要买什么零件、零件之间在电气上怎么相连、以及期待电路输出什么波形</em>。
          它只关心<strong>逻辑连接关系（Connectivity）</strong>，完全不关心芯片实际上有多大、焊在板子的左上角还是右下角。
        </p>

        <ThreeViewCircuitDemo />

        <BookCallout source="Scherz 2.3.5 · Water Analogies">
          <p>
            如何向零基础解释电路？Scherz 给出了最经典的<strong>水流类比</strong>：
            <strong>电压（V）</strong>就像水泵制造的水压差，<strong>电流（I）</strong>就像管道中流过的水流量，
            <strong>电阻（Ω）</strong>是管道中一段变窄的阻力段，而 <strong>地（GND）</strong> 则是所有水流最终汇回的统一蓄水池。
            没有完整闭合的回流路径，水轮机（LED/负载）就不会转动。
          </p>
        </BookCallout>
      </section>

      {/* Section 1.2 */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.2 导线语法与“接地”的深水区</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          原理图之所以比普通手绘草图更严谨，是因为它有一套清晰的连接语法。哪怕两根线在视觉上画在了一起，只要没形成合法节点，软件就不会认为它们连通；反过来，哪怕隔着十万八千里，只要贴上相同的<strong>网络标号（Net Label）</strong>，它们在电气上就瞬间变成同一根导线。
        </p>

        <WireAndGroundDemo />
      </section>

      {/* Section 1.3 */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.3 原理图绘制黄金 7 法则（Scherz 7.2.1）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          就像软件代码有 Clean Code 与 PEP8 规范，一份让人赏心悦目的原理图也有公认的版面纪律。结合 Scherz 第 7.2.1 节，总结出 7 条最实用的原则：
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { n: '01', t: '左进右出，上正下负', d: '信号输入放左侧、输出放右侧；正电源轨放上方、参考地放下方。符合人类顺时针阅读流向。' },
            { n: '02', t: '按功能模块清晰分区', d: '电源稳压、信号放大、滤波器、MCU 主控各自成块留白，方便调试排障（隔离问题域）。' },
            { n: '03', t: '完整标注位号与关键参数', d: '每个零件必须有唯一位号（R1、C3、U1）和精确数值（100kΩ 1%），高功耗电阻和电容还需标明功率/耐压！' },
            { n: '04', t: '善用工程单位缩写', d: '写 100kΩ 而不是 100,000Ω，写 0.1µF（100nF）而不是 0.0000001F，减少数错零的低级失误。' },
            { n: '05', t: 'IC 引脚编号外置、芯片名内置', d: '物理引脚数字（1, 2, 3...）标在芯片外框外侧贴近导线处，芯片型号（如 LM358）写在方框内部。' },
            { n: '06', t: '关键测试点标注预期波形', d: '在振荡器、开关电源、逻辑关键节点旁附带期望波形或电压标注，将来拿示波器维修时事半功倍。' },
            { n: '07', t: '实战必须显式画电源与去耦', d: '教材为简略常隐藏运放或数字芯片电源脚，但工程原理图强烈建议显式画出供电脚并紧邻放置 100nF 去耦电容。' },
          ].map((rule) => (
            <div key={rule.n} className="technical-card p-4 flex items-start gap-3">
              <span
                className="font-mono-tech text-xs font-bold px-2 py-1 rounded shrink-0"
                style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
              >
                #{rule.n}
              </span>
              <div>
                <div className="font-semibold text-sm">{rule.t}</div>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {rule.d}
                </p>
              </div>
            </div>
          ))}
        </div>

        <GoodVsBadSchematic />
      </section>

      {/* Section 1.4 Reference tables */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.4 常见位号前缀与单位缩写速查</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">常见元器件位号 (Reference Designators)</h3>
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
                  ['R / RV', '电阻 / 电位器', 'R1, R12, RV1'],
                  ['C', '电容器 (极性/无极性)', 'C1 (100nF), C4 (10µF)'],
                  ['L / FB', '电感 / 磁珠', 'L1 (4.7µH), FB1'],
                  ['D / ZD', '二极管 / 稳压管 / LED', 'D1 (1N4148), D2 (LED)'],
                  ['Q', '晶体管 (BJT / MOSFET)', 'Q1 (AO3400)'],
                  ['U / IC', '集成电路 (运放 / MCU / LDO)', 'U1 (STM32), U2 (AMS1117)'],
                  ['SW / K / F', '开关 / 继电器 / 保险丝', 'SW1, K1, F1'],
                  ['J / P / Y', '接插件 / 晶振', 'J1 (USB-C), Y1 (8MHz)'],
                ].map(([prefix, name, ex]) => (
                  <tr key={prefix} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{prefix}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-primary)' }}>{name}</td>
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
                  <th className="py-1.5">电路高频写法（防坑点）</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['p (皮)', '10⁻¹²', '22pF（晶振匹配电容，千万别写成22uF）'],
                  ['n (纳)', '10⁻⁹', '100nF = 0.1µF（电源去耦标配）'],
                  ['µ (微)', '10⁻⁶', '10µF（常用 uF 替代，防字体乱码）'],
                  ['m (毫)', '10⁻³', '50mΩ（采样电阻）；小心 m 与 M 混淆！'],
                  ['k (千)', '10³', '4.7kΩ 常简写为 4k7（防小数点打印丢失）'],
                  ['M (兆)', '10⁶', '1MΩ（高阻偏置；SPICE 中 M 表示毫，Mega 需写 MEG!）'],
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
        <ul className="space-y-1.5 list-disc list-inside">
          <li>
            <strong>绝对不要用“像素坐标相等”粗暴判定连接：</strong> 原理图软件画布必须强制开启网格吸附（如 1.27mm / 50mil），当导线端点落在引脚端点容差范围内时自动高亮吸附靶心，避免用户“肉眼看着连上了，其实差 0.1mm 没通电”。
          </li>
          <li>
            <strong>自动插入/消除 T 型圆点：</strong> 用户拖线穿过另一根导线时默认<strong>不相连</strong>；只有当一根导线的起点或终点落在另一根导线的中间线段上时，编辑器才应自动分裂线段并渲染 T 型节点圆点！
          </li>
          <li>
            <strong>SPICE 单位陷阱提醒：</strong> 传统 SPICE 引擎不区分大小写，因此 `1M` 会被当成 `1m (0.001Ω)` 而不是 `1兆欧 (1MEG)`。你的软件在导出网表时自动做单位标准化，能帮用户避开无数隐形仿真坑。
          </li>
        </ul>
      </DevInsightCallout>
    </div>
  );
};
