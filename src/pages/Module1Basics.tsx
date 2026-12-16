import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { ThreeViewCircuitDemo } from '../components/diagrams/ThreeViewCircuitDemo';
import {
  KirchhoffAndTheveninDiagram,
  OhmsLawTriangleDiagram,
  SeriesParallelComparisonDiagram,
  VoltageDividerAnatomyDiagram,
} from '../components/diagrams/DcFundamentalsDiagrams';
import { VoltageDividerLab } from '../components/diagrams/VoltageDividerLab';
import { WireAndGroundDemo } from '../components/diagrams/WireAndGroundDemo';
import { GoodVsBadSchematic } from '../components/diagrams/GoodVsBadSchematic';
import {
  Ex11OhmsBurnSvg,
  Ex12MixedResistorsSvg,
  Ex13LoadedDividerSvg,
  Ex14AdcDividerSvg,
  Ex17ThermalModelSvg,
} from '../components/diagrams/WorkedExampleDiagrams';

export const Module1Basics: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 01 · 直流理论、欧姆定律、分压与读图规范"
        title="直流理论、欧姆定律、分压推导、KVL/KCL 与读图规范"
        subtitle="手把手打通零基础第一关：从电荷与电池内阻，到欧姆定律与功率选型、串并联分流、分压器推导与带载塌陷、KVL/KCL 双回路方程、戴维南等效与三级热阻散热。"
        sources={['Scherz Ch.2.1–2.19', 'Scherz 7.2.1', 'SparkFun 读图指南']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '1.1 电流、电压与电池内阻' },
          { id: 'sec-2', label: '1.2 欧姆定律与功率选型' },
          { id: 'sec-3', label: '1.3 串联、并联与分流' },
          { id: 'sec-4', label: '1.4 分压器原理与带载塌陷' },
          { id: 'sec-5', label: '1.5 基尔霍夫与戴维南' },
          { id: 'sec-6', label: '1.6 热阻散热与 AWG 线规' },
          { id: 'sec-7', label: '1.7 导线语法、接地与制图规范' },
        ]}
      />

      {/* 1.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.1 电荷、电流、电压、现实数量级与电池内阻（Scherz 2.2–2.4, 2.13, 2.15–2.16）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          一切电子电路的起点只有三个基本物理量：<strong>电荷（Q，单位库仑 C）</strong>、<strong>电流（I，单位安培 A）</strong> 和{' '}
          <strong>电压（V，单位伏特 V）</strong>。你可以把金属铜线想象成一根装满玻璃弹珠（自由电子）的透明水管：
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              电流 I = 单位时间流过的电荷
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              1 安培（1A）代表每秒有 <code>1 库仑</code>（约 6.24×10¹⁸ 个电子）流过导线截面。注意一个历史乌龙：物理上金属里真正跑动的是带负电的电子（从负极推向正极），但 18 世纪富兰克林早早规定
              <strong>“常规电流方向（Conventional Current）”从正极流向负极</strong>——全世界所有原理图箭头（包括二极管和三极管）都遵循这个习惯！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              电压 V = 推动电荷的“水压差”
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电压永远是<strong>两点之间的相对电位差</strong>（1V = 每库仑电荷携带 1 焦耳能量）。说“某点是 5V”，潜台词永远是“它比全板 0V 参考地（GND）高出 5V”。如果一只小鸟双脚同时站在 10kV 高压电同一根线上，两脚之间压差几乎为 0，就不会触电。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              开路 vs 短路（Scherz 2.16）
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>开路（Open）：</strong>导线断了，阻力无穷大，无论水泵压力多大电流也是 <code>0A</code>；<br />
              <strong>短路（Short）：</strong>电源正负直接被低阻铜线接在一起，由于电源和导线内阻极小，电流瞬间飙升到几十上百安培，导致电线起火或烧断保险丝。
            </p>
          </div>
        </div>

        {/* Common voltage & current magnitudes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              现实电子工程常见电流数量级（Scherz 2.2.1）
            </div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><code>1 µA ~ 100 µA</code>：单片机深度休眠、传感器微弱信号、人体静电感应</li>
              <li><code>1 mA ~ 20 mA</code>：普通指示灯 LED、单片机 GPIO 引脚安全拉灌电流</li>
              <li><code>100 mA ~ 500 mA</code>：树莓派 / ESP32 Wi-Fi 发射峰值、小型继电器线圈</li>
              <li><code>2 A ~ 10 A</code>：手机快充线、直流有刷电机堵转、桌面 LED 灯带</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              现实电子工程常见电压等级
            </div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><code>1.8V / 3.3V / 5V</code>：现代芯片与数字逻辑供电（CPU 核、STM32、USB）</li>
              <li><code>12V / 24V</code>：汽车电瓶、路由器电源、工业 PLC 与步进电机供电</li>
              <li><code>36V</code>：干燥环境下人体安全直流电压参考上限</li>
              <li><code>220V AC (峰值 311V)</code>：墙插市电——具有致命触电风险，严禁直接手触！</li>
            </ul>
          </div>
        </div>

        <BookCallout title="理想电压源 vs 真实电池内阻 & 电池串并联禁忌" source="Scherz 2.13 & 2.15">
          <p className="mb-2">
            新手最常困惑：<strong>“万用表测一节旧 5 号干电池明明还有 1.48V，为什么装进遥控器或小马达就完全转不动？”</strong>
            答案是真实电池并不是理想电压源，内部相当于串联了一颗“隐形内阻 <code>R_int</code>”（新电池约 0.1–0.3Ω，快没电的旧电池可达几欧甚至几十欧）。
            输出端真实电压为 <code className="font-mono-tech font-bold">V_out = V_open - I × R_int</code>：空载拿万用表测时电流 <code>I ≈ 0</code>，所以看似“满电”；一旦带载抽走 500mA，内阻自己就吃掉几伏压降，端子电压瞬间塌陷！
          </p>
          <p>
            <strong>电池串并联原则：</strong>串联升高总电压（如 4 节 1.5V 串联得 6V，容量 mAh 不变）；并联增加总电流与续航容量（电压不变）。但
            <strong>绝对禁止把不同电压、不同新旧或不同电量的电池直接并联</strong>——高电压电池会直接向低电压电池倒灌大电流，轻则发热漏液，重则锂电鼓包起火！
          </p>
        </BookCallout>

        <ThreeViewCircuitDemo />
      </section>

      {/* 1.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.2 欧姆定律（Ohm&apos;s Law）与焦耳热功率选型（Scherz 2.5 &amp; 2.12.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          1827 年乔治·欧姆用实验证明了一个贯穿整个电子学最核心的规律：对于同一段金属导体或固定阻值的电阻器，在温度不变时，
          <strong>流过它的电流 I 与加在它两端的电压 V 严格成正比，比例常数的倒数就是电阻 R</strong>，即 <code className="font-mono-tech font-bold">V = I × R</code>（1 Ω 的定义是“两端加 1V 电压时恰好流过 1A 电流的阻力”）。
        </p>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在微观物理上（Scherz 2.5），电阻来自电子在晶格间穿行不断碰撞原子核散失动能：<strong>导线越长电阻越大、截面积越粗电阻越小</strong>（
          <span className="font-mono-tech">R = ρ · L / A</span>，其中 <code>ρ</code> 为材料电阻率），这也是为什么大电流电源在 PCB 上铜箔必须画得又宽又短。
        </p>

        <OhmsLawTriangleDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              工程师心算单位捷径（免去满纸小数点！）
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              真实电路里电流经常是毫安（mA），电阻经常是千欧（kΩ），千万不要傻傻全换成 0.001 和 1000 再按计算器。记住这组“数量级对消”口诀：
            </p>
            <ul className="space-y-1 font-mono-tech" style={{ color: 'var(--text-primary)' }}>
              <li>• V ÷ Ω = A &nbsp;&nbsp;（例：12V ÷ 4Ω = 3 A）</li>
              <li>• V ÷ kΩ = mA（例：5V ÷ 2kΩ = 2.5 mA）</li>
              <li>• V ÷ MΩ = µA（例：3.3V ÷ 1MΩ = 3.3 µA）</li>
              <li>• mA × kΩ = V（例：2mA × 4.7kΩ = 9.4 V）</li>
            </ul>
          </div>

          <BookCallout title="重要边界：什么器件不能直接套固定电阻 R？" source="Scherz 2.12">
            <p>
              欧姆定律 <code>V/I = 常数 R</code> 只对<strong>线性欧姆器件</strong>（电阻器、纯铜导线）成立。而<strong>二极管、LED、热敏电阻、白炽灯丝</strong>都是非线性器件：例如一颗白炽灯冷态电阻只有 20Ω，通电发热到 2500°C 后电阻暴涨十倍到 240Ω；LED 在 1.8V 之前几乎不导电，到 2.0V 之后电流急剧飙升——这就是为什么 LED 必须额外串联限流电阻！
            </p>
          </BookCallout>
        </div>

        <FormulaBox
          title="焦耳热与电功率定律（算完阻值后必须紧接着算发热！）"
          formula="P = V × I   |   P = I² × R   |   P = V² / R"
          vars={[
            '知道电压 V 和电流 I → 用 P = V × I（单位：瓦特 W，1W = 每秒散发 1 焦耳热量）',
            '只知道电流 I 和阻值 R → 用 P = I² × R（注意：电流翻倍，电阻发热量暴涨 4 倍！）',
            '只知道两端压降 V 和阻值 R → 用 P = V² / R（例如 12V 直接加在 100Ω 上）',
          ]}
        />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见贴片 / 直插电阻额定功率与降额选型参考（2 倍余量铁律）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5">常见封装类型</th>
                <th className="py-1.5">标称额定功率</th>
                <th className="py-1.5">工程安全上限 (≤50% 降额)</th>
                <th className="py-1.5">典型应用场景</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['0402 贴片', '1/16 W (0.0625 W)', '≤ 0.03 W', '高密度手机主板信号上拉/下拉、端接电阻'],
                ['0603 贴片', '1/10 W (0.10 W)', '≤ 0.05 W', '绝大多数单片机普通外围电阻（最常用）'],
                ['0805 贴片', '1/8 W (0.125 W)', '≤ 0.06 W', 'LED 限流、ADC 分压、中等功耗滤波'],
                ['1206 贴片', '1/4 W (0.25 W)', '≤ 0.125 W', '电源反馈、CAN 总线 120Ω 终端电阻'],
                ['直插色环碳膜', '1/4 W / 1/2 W', '≤ 0.125 W / 0.25 W', '面包板实验、洞洞板原型搭建'],
                ['水泥 / 绕线电阻', '5 W ~ 20 W+', '≤ 2.5 W ~ 10 W', '功率负载测试、电机放电/预充电电阻'],
              ].map(([pkg, rated, safe, use]) => (
                <tr key={pkg} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                    {pkg}
                  </td>
                  <td className="py-1.5">{rated}</td>
                  <td className="py-1.5" style={{ color: 'var(--accent-emerald)' }}>
                    {safe}
                  </td>
                  <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>
                    {use}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="1.1"
          title="欧姆定律入门：12V 接 100Ω 电阻会烧毁吗？（Scherz 2.12 Fig 2.39）"
          problem="你手里只有一套常见的 1/4W (0.25W) 直插色环电阻包。如果顺手拿一颗 100Ω 电阻直接横跨接在 12V 汽车电瓶正负极之间，流过它的电流是多少？这颗 1/4W 电阻会怎样？"
          diagram={<Ex11OhmsBurnSvg />}
          steps={[
            '第一步（由欧姆定律求电流）：已知两端电压 V = 12V，电阻 R = 100Ω，则 I = V ÷ R = 12V ÷ 100Ω = 0.12 A = 120 mA。',
            '第二步（求电阻实时发热功率）：P = V × I = 12V × 0.12A = 1.44 W（或者直接用 P = V² / R = 144 / 100 = 1.44 W）。',
            '第三步（对比额定功率极限）：1.44 W 是手里这颗 1/4W (0.25W) 电阻额定极限的将近 6 倍！',
            '结论与选型修正：通电几秒钟内，电阻表面就会冒青烟、变黑碳化甚至开裂起火。若电路确实需要 12V 加在 100Ω 上，必须按照“2 倍余量法则”选用至少 3W 以上的金属膜或水泥功率电阻！',
          ]}
          takeaway="“阻值对”只保证电流对，能不能活下来取决于“功率够不够”。在原理图 BOM 里给电阻标注 100Ω 时，大压降处务必顺手标出封装/瓦数（如 100Ω / 3W）。"
        />
      </section>

      {/* 1.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.3 电阻串联、并联、分流公式与混联化简（Scherz 2.12.2–2.12.4）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          当两颗以上电阻连成一串或并成一排时，我们不需要分别背十几套规律——只需要盯紧<strong>串联“同电流”、并联“同电压”</strong>这两个物理事实，所有公式都可以现场推出来：
        </p>

        <SeriesParallelComparisonDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormulaBox
            title="串联电路公式（电流相同，按电阻比例分电压）"
            formula="R_total = R1 + R2 + R3 + ..."
            vars={[
              '所有串联电阻流过同一股电流 I = Vin / R_total',
              '单颗压降 V_k = I × R_k（谁阻值大，谁吃走更多电压）',
              '各电阻压降之和恰好等于总电源电压：V1 + V2 + ... = Vin',
            ]}
          />
          <FormulaBox
            title="并联电路与分流公式（电压相同，总阻必小于最小电阻）"
            formula="R_total = (R1 × R2) / (R1 + R2)   |   I1 = I_total × R2 / (R1 + R2)"
            vars={[
              '多电阻通用式：1/R_total = 1/R1 + 1/R2 + 1/R3 + ...',
              '相同阻值特例：n 颗相同电阻 R 并联，总阻 = R / n（如两颗 10kΩ 并联 = 5kΩ）',
              '分流注意：算 R1 电流 I1 时分子是对面电阻 R2——阻力越小，抢走的总电流比例越大！',
            ]}
          />
        </div>

        <WorkedExample
          number="1.2"
          title="混联电阻网络的逐层化简与分流交叉验证（Scherz 2.12.4）"
          problem="一个 12V 直流电源先串联一颗 R1 = 2kΩ 电阻到达节点 A，节点 A 之后分出两条并联支路分别通过 R2 = 3kΩ 和 R3 = 6kΩ 回到 GND。求总电流 I_total、节点 A 电压 VA 以及 R3 支路分得的电流 I3。"
          diagram={<Ex12MixedResistorsSvg />}
          steps={[
            '先把并联的后半段化简成等效电阻 R23 = (3kΩ × 6kΩ) / (3kΩ + 6kΩ) = 18 / 9 = 2kΩ。',
            '此时电路简化为 R1 (2kΩ) 与 R23 (2kΩ) 串联：总电阻 R_total = 2kΩ + 2kΩ = 4kΩ。',
            '由欧姆定律求总电流：I_total = 12V / 4kΩ = 3.0 mA。',
            '算节点 A 对地电压：VA = I_total × R23 = 3mA × 2kΩ = 6.0V（也可直接看作 2k 与 2k 对半分压）。',
            '用两种方法算 R3 支路电流：方法① 直接欧姆定律 I3 = VA / R3 = 6.0V / 6kΩ = 1.0 mA；方法② 并联分流公式 I3 = I_total × R2 / (R2 + R3) = 3mA × 3k / (3k + 6k) = 1.0 mA（同理 R2 支路 I2 = 2.0 mA，1+2=3mA 完美验证）。',
          ]}
          takeaway="面对看似复杂的电阻网，原则永远是“从最远端把明显串联或并联的小组团合并成等效电阻，逐层剥洋葱”。"
        />
      </section>

      {/* 1.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.4 分压器完全精通：从公式推导到选值权衡与带载塌陷（Scherz 2.12.3 &amp; 2.12.5）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在实际电路里，我们经常遇到手头只有 <code>12V</code> 或 <code>5V</code> 电源，但需要给传感器比较器一个 <code>2.5V</code> 参考基准，或者把 <code>12V</code> 汽车电瓶电压缩小到单片机 ADC 能承受的 <code>0–3.3V</code> 范围内。最廉价、最核心的电路就是由两颗串联电阻组成的<strong>分压器（Voltage Divider）</strong>。
        </p>

        <FormulaBox
          title="空载分压公式（从欧姆定律两步严格推出）"
          formula="① I = Vin / (R1 + R2)   ⟹   ② Vout = I × R2 = Vin × R2 / (R1 + R2)"
          vars={[
            'R1 为接在输入端 Vin 侧的“上桥电阻”，R2 为接在 GND 侧的“下桥电阻”',
            '物理含义：Vout 拿走的是“下桥 R2 占总电阻 (R1 + R2) 的百分比”',
            '前提条件：输出端 Vout 空载（不向外输出任何电流，或后级取流极小可忽略）',
          ]}
        />

        <VoltageDividerAnatomyDiagram />

        {/* 4 intuitive divider ratios */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            {
              ratio: 'R1 = R2（相等）',
              result: 'Vout = 1/2 × Vin',
              desc: '上桥下桥一样大，正好对半平分（例如两颗 10kΩ 把 5V 分成 2.5V）。',
              color: 'var(--accent-cobalt)',
            },
            {
              ratio: 'R1 = 3 × R2',
              result: 'Vout = 1/4 × Vin',
              desc: '下桥只占总阻的 1/(3+1) = 1/4，12V 刚好被分成 3.0V。',
              color: 'var(--accent-emerald)',
            },
            {
              ratio: 'R2 ≫ R1（如 100k vs 10Ω）',
              result: 'Vout ≈ Vin',
              desc: '几乎全部电阻都在下桥，上桥压降微乎其微，输出几乎等于输入。',
              color: 'var(--accent-copper)',
            },
            {
              ratio: 'R1 ≫ R2（如 100k vs 10Ω）',
              result: 'Vout ≈ 0V',
              desc: '绝大部分电压都被上桥拦住吃掉，下桥分不到电压，输出接近地电位。',
              color: 'var(--text-secondary)',
            },
          ].map((c) => (
            <div key={c.ratio} className="technical-card p-3.5 space-y-1">
              <div className="font-mono-tech font-bold" style={{ color: c.color }}>
                {c.ratio}
              </div>
              <div className="font-mono-tech text-sm font-bold">{c.result}</div>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Resistor magnitude tradeoff table */}
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">
            灵魂拷问：同样把 5V 对半分出 2.5V，选两颗 100Ω、10kΩ 还是 1MΩ？
          </h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5">选值组合</th>
                <th className="py-1.5">空载静态电流 I</th>
                <th className="py-1.5">两颗电阻总发热</th>
                <th className="py-1.5">带载稳定性 / 抗干扰能力</th>
                <th className="py-1.5">工程评价</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <td className="py-1.5 font-mono-tech font-bold">100Ω + 100Ω</td>
                <td className="py-1.5 font-mono-tech" style={{ color: 'var(--accent-red)' }}>
                  25 mA
                </td>
                <td className="py-1.5 font-mono-tech" style={{ color: 'var(--accent-red)' }}>
                  125 mW（白白发热）
                </td>
                <td className="py-1.5">带载稳，但太费电，电池几小时耗光</td>
                <td className="py-1.5" style={{ color: 'var(--accent-red)' }}>
                  ❌ 浪费电能、易发热
                </td>
              </tr>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <td className="py-1.5 font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>
                  10kΩ + 10kΩ
                </td>
                <td className="py-1.5 font-mono-tech">0.25 mA</td>
                <td className="py-1.5 font-mono-tech">1.25 mW（几乎不发热）</td>
                <td className="py-1.5">戴维南内阻仅 5kΩ，能稳稳喂给运放或 MCU ADC</td>
                <td className="py-1.5" style={{ color: 'var(--accent-emerald)' }}>
                  ✅ 通用首选黄金区间（1kΩ–47kΩ）
                </td>
              </tr>
              <tr>
                <td className="py-1.5 font-mono-tech font-bold">1MΩ + 1MΩ</td>
                <td className="py-1.5 font-mono-tech">2.5 µA</td>
                <td className="py-1.5 font-mono-tech">0.0125 mW（超省电）</td>
                <td className="py-1.5">内阻高达 500kΩ！稍微被万用表/ADC/潮湿漏电或空间电磁干扰一碰就严重飘移</td>
                <td className="py-1.5" style={{ color: 'var(--accent-copper)' }}>
                  ⚠️ 仅限低功耗睡眠采样且需并联小电容稳压
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Loaded voltage divider derivation + when allowed vs forbidden */}
        <FormulaBox
          title="带载分压公式（为什么接上负载后输出电压一定会往下掉？）"
          formula="R2_eff = (R2 × R_L) / (R2 + R_L)   ⟹   Vout_loaded = Vin × R2_eff / (R1 + R2_eff)"
          vars={[
            '一旦 Vout 接上负载 R_L（连到 GND），R_L 在物理上恰好和下桥 R2 并联，等效下桥阻值 R2_eff 必然变小',
            '下桥电阻变小 → 它在总阻里占的比例缩水 → 输出电压 Vout 必然塌陷（而且负载越重、R_L 越小，掉得越惨）',
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div
            className="technical-card p-4 space-y-1.5"
            style={{ borderLeft: '4px solid var(--accent-emerald)' }}
          >
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              ✅ 这些场合可以放心用电阻分压
            </div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>给<strong>运放同相端、电压比较器</strong>提供静态参考电压（输入阻抗 MΩ 级，几乎不取流）。</li>
              <li>给<strong>单片机 ADC 脚</strong>做电池电压采样（满足 <code>R2 ≤ R_ADC / 10</code>，误差可压到 1% 内）。</li>
              <li>单向<strong>静态信号降压</strong>（例如把慢速的 5V 控制信号降到 3.3V 输入口）。</li>
            </ul>
          </div>
          <div
            className="technical-card p-4 space-y-1.5"
            style={{ borderLeft: '4px solid var(--accent-red)' }}
          >
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>
              ❌ 严禁直接用电阻分压当电源供电！
            </div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>绝不能用两颗电阻把 5V 分压成 3.3V 去接单片机的 <code>VCC</code> 引脚！</li>
              <li>芯片工作电流在 <code>1mA ~ 80mA</code> 剧烈跳变，等价于 <code>R_L</code> 时刻变化，<code>VCC</code> 会跟着疯狂上下抖动，芯片会不断掉电重启或根本开不了机。</li>
              <li><strong>正确做法：</strong>供电降压必须使用 <strong>LDO 线性稳压器</strong> 或 <strong>Buck 开关稳压器</strong>（第 6 章详解）。</li>
            </ul>
          </div>
        </div>

        <VoltageDividerLab />

        <WorkedExample
          number="1.3"
          title="定量算清带载塌陷：为什么不能用分压给负载供电？（Scherz 2.12.5）"
          problem="用两颗相等的 R1 = 1kΩ、R2 = 1kΩ 把 Vin = 10V 直流电分压成 5.0V，然后尝试接上一个等效阻抗为 R_L = 1kΩ 的小负载。实际加到负载两端的电压还剩多少？误差有多大？"
          diagram={<Ex13LoadedDividerSvg />}
          steps={[
            '空载时（未接负载）：Vout_空载 = 10V × 1kΩ / (1kΩ + 1kΩ) = 5.00 V。',
            '接上负载 R_L = 1kΩ 后，R2 与 R_L 并联形成新的等效下桥：R2_eff = (1kΩ × 1kΩ) / (1kΩ + 1kΩ) = 500 Ω（0.5 kΩ）。',
            '代回分压公式求带载输出：Vout_带载 = 10V × 0.5kΩ / (1kΩ + 0.5kΩ) = 10V × (1 / 3) ≈ 3.33 V！',
            '核算电压塌陷误差：(5.00V - 3.33V) / 5.00V = 33.3%——本来想要 5V，一接负载直接暴跌三分之一！',
          ]}
          takeaway="想让带载误差小于 10%（工程更常要求 <1%），就必须遵守“10倍刚度法则”：让下桥 R2 远小于负载 R_L（或者干脆加一颗运放电压跟随器做缓冲隔离，见第 5 章）。"
        />

        <WorkedExample
          number="1.4"
          title="实战设计：为 100kΩ 输入阻抗的 ADC 采集 12V 汽车电瓶电压"
          problem="STM32 单片机的 ADC 脚最高只能测 3.3V，内部等效对地输入阻抗约 R_load = 100kΩ。请设计一个分压器把 12V 降到 3.0V 送入 ADC，并保证带载塌陷误差小于 1%！"
          diagram={<Ex14AdcDividerSvg />}
          steps={[
            '目标空载比例：R2 / (R1 + R2) = 3.0V / 12V = 1 / 4，即需要 R1 = 3 × R2。',
            '防塌陷黄金“10倍刚度法则”（Scherz 2.12.5）：下分压电阻 R2 必须至少比后级负载 R_load 小 10 倍以上！这里 R_load = 100kΩ，所以 R2 必须 ≤ 10kΩ（若要求误差 <1%，则按 100 倍原则取 1kΩ）。',
            '我们取标准值 R2 = 1.0 kΩ（此时 1kΩ 并联 100kΩ 等效为 0.9901 kΩ，分压误差仅约 0.74% < 1%）。',
            '由此确定 R1 = 3 × 1.0kΩ = 3.0 kΩ（标准 E24 序列刚好有 3.0kΩ；真实汽车发电机充电可达 14.4V，实战常取 R1 = 3.6kΩ 或 3.9kΩ 留出防过压余量）。',
            '最后核对功耗：总电流 I = 12V / (3k + 1k) = 3.0 mA，R1 功耗 P1 = (3mA)² × 3kΩ = 27 mW（远小于 0805 贴片 125mW 额定上限，非常安全！）。',
          ]}
          takeaway="选分压电阻永远要在“阻值太大容易被后级负载拉塌”和“阻值太小静态耗电发热”之间取折中——经验法则是流过分压支路的电流至少是后级取用电流的 10~100 倍。"
        />
      </section>

      {/* 1.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.5 基尔霍夫定律（KVL/KCL）、叠加原理与戴维南等效（Scherz 2.17–2.19）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          当电路里出现<strong>两个以上不同电压源，或惠斯通电桥等三角交叉网格</strong>时，既找不到纯串联也找不到纯并联，这时必须请出电路分析的两大终极工具：基尔霍夫定律（列方程硬解）与戴维南等效（把复杂前级揉成黑盒）。
        </p>

        <KirchhoffAndTheveninDiagram />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              基尔霍夫两大定律 (Scherz 2.17)
            </div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <strong>KCL 电流定律（电荷不灭）：</strong>任一交汇节点，流入总电流 = 流出总电流（<code>∑I_in = ∑I_out</code>）。水不会在三通管路口凭空消失或冒出来。
              </li>
              <li>
                <strong>KVL 电压定律（能量守恒）：</strong>顺着任何闭合回路绕一圈回到起点，沿途所有电压升（电源）减去所有电压降（电阻 I×R）恒等于 <code>0V</code>。好比爬山绕环线回原地，总海拔变化必为 0。
              </li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>
              叠加原理 (Scherz 2.18)
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              对于完全由线性电阻和多个独立电源组成的电路，可以<strong>一次只保留一个电源工作</strong>（把其他电压源视为短路导线、电流源视为断开），分别算出每个电源单独贡献的电流/电压，最后全部<strong>代数相加</strong>。这在多路音频混音与加法运放里极好用。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-copper)' }}>
              戴维南 / 诺顿与最大功率传输 (Scherz 2.19)
            </div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <strong>戴维南 (Thevenin)：</strong>任何线性含源网络对外两端子等效为“理想电压源 <code>Vth</code> 串联内阻 <code>Rth</code>”。
              </li>
              <li>
                <strong>诺顿互转 (Norton)：</strong>等价转换为“恒流源 <code>In = Vth/Rth</code> 并联内阻 <code>Rth</code>”。
              </li>
              <li>
                <strong>最大功率传输：</strong>当 <code>R_load = Rth</code> 时，负载拿到最大功率（效率 50%），这是天线与 8Ω 喇叭追求<strong>阻抗匹配</strong>的根源。
              </li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="1.5"
          title="用 KCL + KVL 方程组手算双电源双回路网格（配套上方图 A）"
          problem="两个直流电源共同给一颗中心负载电阻 R3 = 1kΩ 供电：左侧为 V1 = 12V 串联 R1 = 2kΩ 接入节点 A；右侧为 V2 = 8V 串联 R2 = 2kΩ 也接入节点 A；节点 A 经 R3 = 1kΩ 接地。求各支路电流 I1、I2、I3 以及节点电压 VA。"
          steps={[
            '标定电流参考方向（见图 A）：设 I1 从左侧流进节点 A，I2 从右侧流进节点 A，I3 从节点 A 向下经 R3 流出到地。',
            '列节点 A 的 KCL 方程：流入 = 流出 ⟹ I3 = I1 + I2。',
            '列左回路 1 的 KVL 方程（用 mA 和 kΩ 对消单位，顺时针绕一圈）：电压升 12V 减去 R1 压降 2·I1，再减去 R3 压降 1·I3 = 0。把 I3 = I1 + I2 代入得：12 - 2I1 - (I1 + I2) = 0 ⟹ 3I1 + I2 = 12。',
            '列右回路 2 的 KVL 方程（逆时针绕一圈）：8 - 2I2 - 1·(I1 + I2) = 0 ⟹ I1 + 3I2 = 8。',
            '联立解方程：由左式得 I2 = 12 - 3I1，代入右式得 I1 + 3(12 - 3I1) = 8 ⟹ 36 - 8I1 = 8 ⟹ 8I1 = 28 ⟹ I1 = 3.5 mA。',
            '回代算出其余量：I2 = 12 - 3×3.5 = 1.5 mA；I3 = I1 + I2 = 5.0 mA；节点电压 VA = I3 × 1kΩ = 5.0 V。顺手验算：(12V - 5V)/2kΩ = 3.5mA，(8V - 5V)/2kΩ = 1.5mA，左右完美自洽！',
          ]}
          takeaway="这正是第 10 章 SPICE 电路仿真器的数学本质——不管电路有一百个还是十万个节点，仿真软件都是在后台自动列 KCL 节点方程组求解每一个节点电压。"
        />

        <WorkedExample
          number="1.6"
          title="用戴维南定理三步化简电桥前级（配套上方图 B）"
          problem="某前级电路：12V 电池经 R1 = 4kΩ 和 R2 = 4kΩ 分压，再通过一颗串联保护电阻 R3 = 1kΩ 输出到外部端子。如果外部接上一个 R_load = 3kΩ 的负载，负载上能拿到多大电压？"
          steps={[
            '第一步（算空载开路电压 Vth）：拆掉 3kΩ 负载，R3 上没有电流（压降=0V），所以输出端空载电压就是 R1/R2 分压点电压：Vth = 12V × 4k/(4k+4k) = 6.0V。',
            '第二步（算等效内阻 Rth）：把 12V 理想电压源视为短路（直接连到 GND），从输出端往里看：R1 和 R2 变成了并联（4k//4k = 2kΩ），再与 R3 (1kΩ) 串联，所以 Rth = 2kΩ + 1kΩ = 3kΩ。',
            '第三步（接回负载算结果）：现在整个复杂前级变成了一个简单的“6.0V 电源串联 3kΩ 内阻”！接上 3kΩ 负载后，对半分压得 V_load = 6.0V × 3k/(3k+3k) = 3.0V！',
          ]}
          takeaway="注意看这个例题里 R_load (3kΩ) 正好等于 Rth (3kΩ)，此时负载获得的功率达到峰值 (3V)²/3k = 3mW；同时你也能用戴维南一眼看出分压器为何怕带重载——两颗 10kΩ 分压的戴维南内阻就是 10k//10k = 5kΩ！"
        />
      </section>

      {/* 1.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.6 三级热阻散热模型与导线规格 AWG（Scherz 2.8–2.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          芯片烧毁十有八九不是电压瞬间打穿，而是<strong>热量散不出去导致内部硅片结温突破 125°C~150°C 上限</strong>。Scherz 第 2.8 节把热传导直接类比成串联欧姆定律（温差对应电压，散发热功率对应电流，热阻对应电阻）：
        </p>

        <FormulaBox
          title="三级串联热阻模型（Scherz 2.8）"
          formula="T_J = T_A + P × (R_θJC + R_θCS + R_θSA)"
          vars={[
            'T_J：硅芯片内部结温（一般安全上限 125°C）',
            'T_A：机箱内部环境温度（高温封闭环境常按 45°C~50°C 算！）',
            'R_θJC：芯片内部晶圆到金属外壳热阻（查 Datasheet）',
            'R_θCS：外壳到散热片之间的硅脂/绝缘垫热阻（约 0.5–1.5 °C/W）',
            'R_θSA：散热片到空气的热阻（不装散热片时直接看芯片 R_θJA）',
          ]}
        />

        <WorkedExample
          number="1.7"
          title="核算 7805 稳压芯片是否必须加装散热片（Scherz 2.8.1）"
          problem="夏天气温较高，封闭塑料盒内环境温度 TA = 45°C。TO-220 封装的 7805 稳压芯片内部散发功率 P = 3.5W，其不加散热片时的自然散热热阻 RθJA = 65°C/W；若加一块铝散热片（RθJC = 5°C/W，导热硅脂 RθCS = 1°C/W，散热片 RθSA = 10°C/W），结果如何？"
          diagram={<Ex17ThermalModelSvg />}
          steps={[
            '裸奔不装散热片时：结温 TJ = 45°C + 3.5W × 65°C/W = 45 + 227.5 = 272.5°C！芯片瞬间触发过热关断或直接烧脱焊锡。',
            '加装散热片后总热阻 = 5 + 1 + 10 = 16°C/W。',
            '此时结温 TJ = 45°C + 3.5W × 16°C/W = 45 + 56 = 101°C（低于 125°C 极限，安全通过！但散热片外壳温度也会高达 45 + 3.5×10 = 80°C 烫手）。',
          ]}
          takeaway="千万记住：塑料盒密闭空间里的 TA 不是室温 25°C，而是 45°C–60°C！设计散热必须按最坏机内温度核算。"
        />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">美标线规 AWG 与铜线安全载流参考（Scherz 2.9 · Table 2.5）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5">AWG 规格</th>
                <th className="py-1.5">导体直径</th>
                <th className="py-1.5">每米电阻 (mΩ)</th>
                <th className="py-1.5">封闭线束安全载流</th>
                <th className="py-1.5">典型工程用途</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['28 AWG', '0.32 mm', '213 mΩ/m', '~0.23 A', '排线、杜邦信号跳线（绝不能走大电流！）'],
                ['24 AWG', '0.51 mm', '84 mΩ/m', '~0.58 A', '网线、USB2.0 普通数据线'],
                ['20 AWG', '0.81 mm', '33 mΩ/m', '~1.5 A', '开发板 5V/12V 常规供电线'],
                ['16 AWG', '1.29 mm', '13 mΩ/m', '~3.7 A', '电源适配器主线、中小电机'],
                ['12 AWG', '2.05 mm', '5.2 mΩ/m', '~9.3 A', '高功率锂电池航模主供电线'],
              ].map(([awg, dia, res, amp, use]) => (
                <tr key={awg} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                    {awg}
                  </td>
                  <td className="py-1.5">{dia}</td>
                  <td className="py-1.5">{res}</td>
                  <td className="py-1.5" style={{ color: 'var(--accent-emerald)' }}>
                    {amp}
                  </td>
                  <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>
                    {use}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 1.7 */}
      <section id="sec-7" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.7 导线语法、4 种接地辨析与原理图制图规范（Scherz 2.10 &amp; 7.2.1）
        </h2>
        <WireAndGroundDemo />
        <GoodVsBadSchematic />
      </section>

      <FaqList
        items={[
          {
            q: '既然空载分压公式只看 R2/(R1+R2) 的比例，那用两颗 100Ω、10kΩ 还是 1MΩ 有啥区别？',
            a: '区别非常大！两颗 100Ω 在 5V 下会白白流过 25mA 静态电流耗电发热；两颗 1MΩ 戴维南内阻高达 500kΩ，只要后级 ADC 吸一点电流或周围有电磁干扰，电压就会剧烈飘移甚至测不准。所以传感器/ADC 分压最常落在 1kΩ–47kΩ 的黄金折中区间。',
          },
          {
            q: '为什么绝对不能用两颗电阻分压把 5V 降成 3.3V 给单片机供电？',
            a: '芯片不是恒定纯电阻负载！单片机睡眠时消耗 1mA，打开 Wi-Fi 或点亮屏幕瞬间暴涨到 80mA。由于分压器输出端等效内阻（R1 // R2）很大，负载电流只要一跳变，输出电压就会瞬间崩塌掉电，导致芯片无限重启。供电必须用 LDO 或 DC-DC 稳压器！',
          },
          {
            q: '“接地（GND）”在原理图里是插进地球泥土里吗？便携式电池设备没有接地线怎么办？',
            a: '不是！Scherz 2.10 明确指出：绝大多数原理图里的 GND 三角符号只是“全电路约定的 0V 公共回流基准点（Common）”。比如 5V 充电宝供电的单片机板子完全浮空不连地球，它的电池负极就是整个电路的 0V GND。只有接市电的三孔插头外壳或防雷系统才需要真正接大地（Earth Ground）。',
          },
          {
            q: '两颗电阻标着 10kΩ，为什么有的用 0402 有的用大块头色环或水泥电阻？',
            a: '阻值只决定“按比例怎么拦住电流”，封装体积决定“能不能把发热散掉”。同样阻值下，0402 贴片额定功率只有 1/16W (0.0625W)，而大型水泥电阻能扛 5W–20W 不会烧裂。',
          },
          {
            q: '原理图里看到“4k7”、“1R5”是什么意思？',
            a: '这是工程防错写法（RKM 标法）：用单位字母替代小数点！例如 4k7 = 4.7kΩ，1R5 = 1.5Ω，0R1 = 0.1Ω，2M2 = 2.2MΩ。这样可以彻底避免电路图打印或复印时微小的“.”点丢失，把 4.7k 看成 47k。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图软件里，除了校验连通性，若能把戴维南内阻告警、电阻分压带载塌陷预警与功率/载流计算内嵌进属性面板（例如电阻功率超 0.125W 自动标黄提示），新手几乎不会再犯“分压给 VCC 供电”或“烧电阻”的低级错。
        </p>
      </DevInsightCallout>
    </div>
  );
};
