import React from 'react';
import { BookCallout } from '../../components/InfoCallouts';
import { FormulaBox, WorkedExample } from '../../components/TextbookWidgets';
import {
  KirchhoffAndTheveninDiagram,
  OhmsLawTriangleDiagram,
  SeriesParallelComparisonDiagram,
  VoltageDividerAnatomyDiagram,
} from '../../components/diagrams/DcFundamentalsDiagrams';
import { VoltageDividerLab } from '../../components/diagrams/VoltageDividerLab';
import { WireAndGroundDemo } from '../../components/diagrams/WireAndGroundDemo';
import { GoodVsBadSchematic } from '../../components/diagrams/GoodVsBadSchematic';
import {
  Ex11OhmsBurnSvg,
  Ex12MixedResistorsSvg,
  Ex13LoadedDividerSvg,
  Ex14AdcDividerSvg,
  Ex17ThermalModelSvg,
} from '../../components/diagrams/WorkedExampleDiagrams';

export const Ch02DcPart: React.FC = () => (
  <>
    {/* 2.1 - 2.4 */}
    <section id="sec-1" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.1–2.4 电子学概论、电流、电压与导体微观结构（Scherz 2.1–2.4）
      </h2>
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        一切电子电路的起点只有三个基本物理量：<strong>电荷（Q，单位库仑 C）</strong>、<strong>电流（I，单位安培 A）</strong> 和{' '}
        <strong>电压（V，单位伏特 V）</strong>。你可以把金属铜线想象成一根装满玻璃弹珠（自由电子）的透明水管：
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
            电流 I = 单位时间流过的电荷（2.2）
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            1 安培（1A）代表每秒有 <code>1 库仑</code>（约 6.24×10¹⁸ 个电子）流过导线截面。物理上金属里真正跑动的是带负电的电子（负极→正极），但历史上规定
            <strong>“常规电流方向”从正极流向负极</strong>——全世界所有原理图箭头（二极管、三极管）都遵循这个习惯！
          </p>
        </div>
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
            电压 V = 推动电荷的“水压差”（2.3）
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            电压永远是<strong>两点之间的相对电位差</strong>（1V = 每库仑电荷携带 1 焦耳能量）。说“某点是 5V”，潜台词永远是“它比全板 0V 参考地（GND）高出 5V”。小鸟双脚站在同一根 10kV 高压线上时两脚压差几乎为 0，就不会触电。
          </p>
        </div>
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
            导体微观真相：电子蜗牛爬 vs 信号光速（2.4）
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            Scherz 2.4 给出惊人对比：普通细铜线跑 0.1A 电流时，自由电子平均<strong>漂移速度只有约 0.002 mm/s</strong>（像蜗牛一样慢！）；但之所以一按开关灯立刻亮，是因为电源建立的<strong>电场推动力以接近光速</strong>沿着整排电子瞬间传递——就像装满弹珠的水管这头一推，那头立刻掉出一颗弹珠！
          </p>
        </div>
      </div>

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
            现实电子工程常见电压等级（Scherz 2.3）
          </div>
          <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><code>1.8V / 3.3V / 5V</code>：现代芯片与数字逻辑供电（CPU 核、STM32、USB）</li>
            <li><code>12V / 24V</code>：汽车电瓶、路由器电源、工业 PLC 与步进电机供电</li>
            <li><code>36V</code>：干燥环境下人体安全直流电压参考上限</li>
            <li><code>220V AC (峰值 311V)</code>：墙插市电——具有致命触电风险，严禁直接手触！</li>
          </ul>
        </div>
      </div>
    </section>

    {/* 2.5 - 2.8 */}
    <section id="sec-2" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.5–2.8 电阻率、绝缘体/半导体、热功与热阻模型（Scherz 2.5–2.8）
      </h2>
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        在微观物理上（Scherz 2.5–2.6），电阻来自电子穿行晶格碰撞原子核散失动能：<strong>导体</strong>自由电子多（铜、银、铝），<strong>绝缘体</strong>电子被死死束缚（聚氯乙烯、陶瓷），<strong>半导体</strong>（硅、锗）电阻率介于中间且可被电场掺杂精确调控。芯片烧毁十有八九不是电压瞬间打穿，而是<strong>热量散不出去导致结温突破 125°C–150°C</strong>（Scherz 2.7–2.8）。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormulaBox
          title="电阻率物理公式 & 焦耳热功率公式（2.5 & 2.7）"
          formula="R = ρ · L / A   |   P = V × I = I² × R = V² / R"
          vars={[
            'ρ：材料电阻率（铜极低、碳较高）；L 越长电阻越大，截面积 A 越粗电阻越小',
            'P：功率（1 瓦 W = 每秒散发 1 焦耳热量）；电流翻倍时发热 P = I²R 会暴涨 4 倍！',
          ]}
        />
        <FormulaBox
          title="三级串联热阻散热模型（Scherz 2.8）"
          formula="T_J = T_A + P × (R_θJC + R_θCS + R_θSA)"
          vars={[
            'T_J：硅芯片内部结温（安全上限通常 ≤ 125°C）；T_A：封闭盒内环境温度（按 45–50°C 算）',
            'R_θJC + R_θCS + R_θSA 分别对应“芯片内→外壳”、“导热硅脂”和“散热片→空气”热阻',
          ]}
        />
      </div>

      <WorkedExample
        number="2.1"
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
    </section>

    {/* 2.9 - 2.11 */}
    <section id="sec-3" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.9–2.11 导线规格 AWG、4 种接地辨析与电路规范（Scherz 2.9–2.11 &amp; 7.2.1）
      </h2>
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
                <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{awg}</td>
                <td className="py-1.5">{dia}</td>
                <td className="py-1.5">{res}</td>
                <td className="py-1.5" style={{ color: 'var(--accent-emerald)' }}>{amp}</td>
                <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <WireAndGroundDemo />
      <GoodVsBadSchematic />
    </section>

    {/* 2.12 */}
    <section id="sec-4" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.12 欧姆定律、电阻串并联分流与分压器带载塌陷（Scherz 2.12）
      </h2>
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        1827 年欧姆证明：对固定阻值电阻，在温度不变时<strong>流过它的电流 I 与两端电压 V 成正比</strong>，即 <code className="font-mono-tech font-bold">V = I × R</code>。盯紧串联“同电流”、并联“同电压”这两条物理事实，串并联与分压器就能现场秒推。
      </p>

      <OhmsLawTriangleDiagram />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>工程师心算单位捷径（免去满纸小数点！）</div>
          <ul className="space-y-1 font-mono-tech" style={{ color: 'var(--text-primary)' }}>
            <li>• V ÷ Ω = A &nbsp;&nbsp;（例：12V ÷ 4Ω = 3 A）</li>
            <li>• V ÷ kΩ = mA（例：5V ÷ 2kΩ = 2.5 mA）</li>
            <li>• V ÷ MΩ = µA（例：3.3V ÷ 1MΩ = 3.3 µA）</li>
            <li>• mA × kΩ = V（例：2mA × 4.7kΩ = 9.4 V）</li>
          </ul>
        </div>
        <BookCallout title="重要边界：什么器件不能直接套固定电阻 R？" source="Scherz 2.12">
          <p>
            欧姆定律 <code>V/I = 常数 R</code> 只对<strong>线性欧姆器件</strong>（电阻器、纯铜导线）成立。而<strong>二极管、LED、热敏电阻、白炽灯丝</strong>都是非线性器件：白炽灯冷态 20Ω、发热后涨到 240Ω；LED 超过 Vf 后电流指数狂飙，因此 LED 必须串联限流电阻！
          </p>
        </BookCallout>
      </div>

      <div className="technical-card p-4 overflow-x-auto">
        <h3 className="font-semibold text-sm mb-2">常见贴片 / 直插电阻额定功率与降额选型参考（2 倍余量铁律 · 2.12.1）</h3>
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
                <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{pkg}</td>
                <td className="py-1.5">{rated}</td>
                <td className="py-1.5" style={{ color: 'var(--accent-emerald)' }}>{safe}</td>
                <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <WorkedExample
        number="2.2"
        title="欧姆定律入门：12V 接 100Ω 电阻会烧毁吗？（Scherz 2.12 Fig 2.39）"
        problem="手里只有一套常见的 1/4W (0.25W) 直插色环电阻包。若把一颗 100Ω 电阻直接横跨接在 12V 汽车电瓶正负极之间，流过它的电流是多少？这颗 1/4W 电阻会怎样？"
        diagram={<Ex11OhmsBurnSvg />}
        steps={[
          '求电流：I = V ÷ R = 12V ÷ 100Ω = 0.12 A = 120 mA。',
          '求电阻实时发热功率：P = V × I = 12V × 0.12A = 1.44 W（或 P = V²/R = 144/100 = 1.44 W）。',
          '对比额定极限：1.44 W 是手里 1/4W (0.25W) 电阻额定极限的将近 6 倍！几秒钟内就会冒青烟碳化。',
          '结论与修正：按“2 倍余量法则”必须改用至少 3W 以上的金属膜或水泥功率电阻！',
        ]}
        takeaway="“阻值对”只保证电流对，能不能活下来取决于“功率够不够”。原理图大压降电阻旁务必顺手标出封装/瓦数（如 100Ω / 3W）。"
      />

      <SeriesParallelComparisonDiagram />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormulaBox
          title="串联电路公式（2.12.3）"
          formula="R_total = R1 + R2 + R3 + ..."
          vars={[
            '所有串联电阻流过同一股电流 I = Vin / R_total',
            '单颗压降 V_k = I × R_k（谁阻值大，谁吃走更多电压）',
          ]}
        />
        <FormulaBox
          title="并联与分流公式（2.12.2）"
          formula="R_total = (R1 × R2) / (R1 + R2)   |   I1 = I_total × R2 / (R1 + R2)"
          vars={[
            '多电阻通用式：1/R_total = 1/R1 + 1/R2 + ...；n 颗相同 R 并联 = R / n',
            '分流公式分子是对面电阻 R2——阻力越小，抢走的总电流比例越大！',
          ]}
        />
      </div>

      <WorkedExample
        number="2.3"
        title="混联电阻网络的逐层化简与分流交叉验证（Scherz 2.12.4）"
        problem="12V 直流电源先串联一颗 R1 = 2kΩ 到达节点 A，之后分出并联支路 R2 = 3kΩ 和 R3 = 6kΩ 回到 GND。求总电流 I_total、节点电压 VA 及 R3 电流 I3。"
        diagram={<Ex12MixedResistorsSvg />}
        steps={[
          '先化简并联后半段：R23 = (3kΩ × 6kΩ) / (3kΩ + 6kΩ) = 18 / 9 = 2kΩ。',
          '简化为 R1 (2kΩ) 与 R23 (2kΩ) 串联：总阻 R_total = 2kΩ + 2kΩ = 4kΩ，总电流 I_total = 12V / 4kΩ = 3.0 mA。',
          '算节点电压：VA = I_total × R23 = 3mA × 2kΩ = 6.0V。',
          '求 R3 支路电流：I3 = VA / R3 = 6.0V / 6kΩ = 1.0 mA（或分流公式 3mA × 3k/(3k+6k) = 1.0 mA，R2 支路 2.0 mA，合计 3.0mA 完美自洽）。',
        ]}
        takeaway="复杂电阻网永远“从最远端把明显串联或并联的小组团合并成等效电阻，逐层剥洋葱”。"
      />

      <FormulaBox
        title="空载分压公式（Scherz 2.12.3 & 2.12.5）"
        formula="① I = Vin / (R1 + R2)   ⟹   ② Vout = Vin × R2 / (R1 + R2)"
        vars={[
          'R1 为上桥电阻，R2 为下桥电阻；物理含义是下桥 R2 占总阻 (R1+R2) 的百分比',
          '带载分压时，负载 R_L 与 R2 并联使 R2_eff = (R2·R_L)/(R2+R_L) 减小，Vout 必向下塌陷！',
        ]}
      />

      <VoltageDividerAnatomyDiagram />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {[
          { ratio: 'R1 = R2（相等）', result: 'Vout = 1/2 × Vin', desc: '上下对半平分（两颗 10kΩ 把 5V 分成 2.5V）。', color: 'var(--accent-cobalt)' },
          { ratio: 'R1 = 3 × R2', result: 'Vout = 1/4 × Vin', desc: '下桥占 1/(3+1) = 1/4，12V 刚好分成 3.0V。', color: 'var(--accent-emerald)' },
          { ratio: 'R2 ≫ R1', result: 'Vout ≈ Vin', desc: '几乎全在下桥，输出近似等于输入。', color: 'var(--accent-copper)' },
          { ratio: 'R1 ≫ R2', result: 'Vout ≈ 0V', desc: '电压几乎全被上桥吃掉，输出接近地电位。', color: 'var(--text-secondary)' },
        ].map((c) => (
          <div key={c.ratio} className="technical-card p-3.5 space-y-1">
            <div className="font-mono-tech font-bold" style={{ color: c.color }}>{c.ratio}</div>
            <div className="font-mono-tech text-sm font-bold">{c.result}</div>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="technical-card p-4 overflow-x-auto">
        <h3 className="font-semibold text-sm mb-2">5V 分出 2.5V：选 100Ω、10kΩ 还是 1MΩ？</h3>
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
              <th className="py-1.5">选值组合</th>
              <th className="py-1.5">静态电流</th>
              <th className="py-1.5">总发热</th>
              <th className="py-1.5">带载稳与抗干扰</th>
              <th className="py-1.5">工程评价</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <td className="py-1.5 font-mono-tech font-bold">100Ω + 100Ω</td>
              <td className="py-1.5 font-mono-tech" style={{ color: 'var(--accent-red)' }}>25 mA</td>
              <td className="py-1.5 font-mono-tech" style={{ color: 'var(--accent-red)' }}>125 mW</td>
              <td className="py-1.5">带载稳，但太费电</td>
              <td className="py-1.5" style={{ color: 'var(--accent-red)' }}>❌ 浪费电能发热</td>
            </tr>
            <tr className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <td className="py-1.5 font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>10kΩ + 10kΩ</td>
              <td className="py-1.5 font-mono-tech">0.25 mA</td>
              <td className="py-1.5 font-mono-tech">1.25 mW</td>
              <td className="py-1.5">内阻仅 5kΩ，稳喂运放/ADC</td>
              <td className="py-1.5" style={{ color: 'var(--accent-emerald)' }}>✅ 首选区间 (1k–47kΩ)</td>
            </tr>
            <tr>
              <td className="py-1.5 font-mono-tech font-bold">1MΩ + 1MΩ</td>
              <td className="py-1.5 font-mono-tech">2.5 µA</td>
              <td className="py-1.5 font-mono-tech">0.0125 mW</td>
              <td className="py-1.5">内阻高达 500kΩ，一接表笔/ADC 就塌陷飘移</td>
              <td className="py-1.5" style={{ color: 'var(--accent-copper)' }}>⚠️ 仅限低功耗睡眠采样</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-1.5" style={{ borderLeft: '4px solid var(--accent-emerald)' }}>
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>✅ 允许用电阻分压的场景</div>
          <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li>给运放同相端、电压比较器提供静态参考阈值。</li>
            <li>给 MCU ADC 采样电池电压（遵守 <code>R2 ≤ R_ADC / 10</code>）。</li>
            <li>单向静态数字信号降压（如 5V 慢信号降到 3.3V IO）。</li>
          </ul>
        </div>
        <div className="technical-card p-4 space-y-1.5" style={{ borderLeft: '4px solid var(--accent-red)' }}>
          <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>❌ 严禁用电阻分压当电源 VCC！</div>
          <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li>芯片耗电 1mA–80mA 跳变时，<code>VCC</code> 会跟着剧烈塌陷无限重启！</li>
            <li>供电降压必须使用 <strong>LDO 或 Buck 稳压芯片</strong>（第 11 章详解）。</li>
          </ul>
        </div>
      </div>

      <VoltageDividerLab />

      <WorkedExample
        number="2.4"
        title="定量算清带载塌陷：为什么不能用分压给负载供电？（Scherz 2.12.5）"
        problem="两颗 1kΩ 把 Vin = 10V 分压成 5.0V，然后接上等效阻抗 R_L = 1kΩ 的负载。实际加到负载两端的电压还剩多少？"
        diagram={<Ex13LoadedDividerSvg />}
        steps={[
          '空载时：Vout = 10V × 1k / (1k + 1k) = 5.00 V。',
          '接上负载 R_L = 1kΩ 后，R2 与 R_L 并联成新下桥：R2_eff = (1k × 1k)/(1k + 1k) = 500 Ω。',
          '代回分压公式：Vout_带载 = 10V × 0.5k / (1k + 0.5k) ≈ 3.33 V！相比目标 5V 暴跌 33.3%！',
        ]}
        takeaway="带载误差想压在 1%–10% 以内，必须满足“10 倍刚度法则”（R2 ≤ R_L / 10），或者加运放电压跟随器缓冲。"
      />

      <WorkedExample
        number="2.5"
        title="实战设计：为 100kΩ 输入阻抗的 ADC 采集 12V 汽车电瓶电压"
        problem="STM32 ADC 最高测 3.3V，内部等效输入阻抗约 R_load = 100kΩ。请设计分压器把 12V 降到 3.0V 送入 ADC，且塌陷误差 < 1%。"
        diagram={<Ex14AdcDividerSvg />}
        steps={[
          '目标比例：R2/(R1+R2) = 3.0/12 = 1/4 ⇒ R1 = 3 × R2。',
          '按 100 倍防塌陷原则（R_load = 100kΩ）：选 R2 = 1.0 kΩ（1kΩ // 100kΩ = 0.990kΩ，误差仅 ~0.74% < 1%）。',
          '由此得 R1 = 3 × 1.0kΩ = 3.0 kΩ（实战考虑车充最高 14.4V，常取 3.6kΩ 留余量）；功耗 P1 = 3mA² × 3k = 27mW 安全。',
        ]}
        takeaway="经验法则：流过分压支路的静态电流最好至少是后级取用电流的 10–100 倍。"
      />
    </section>

    {/* 2.13 - 2.16 */}
    <section id="sec-5" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.13–2.16 电压源/电流源、测量加载误差、电池串并联与开/短路（Scherz 2.13–2.16）
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>理想电压源 vs 理想电流源互换（2.13）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            <strong>真实电压源：</strong>理想恒压源 <code>V_oc</code> 串联内阻 <code>R_in</code>；<strong>电流源：</strong>不管负载怎么变都硬塞出恒定电流 <code>I_s</code>（真实电流源则是 <code>I_s</code> 并联内阻 <code>R_in</code>）。两者对外彻底等价互换（戴维南 ↔ 诺顿）：<code>I_s = V_oc / R_in</code>。
          </p>
        </div>
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>开路 vs 短路 &amp; 电池串并联（2.15–2.16）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            <strong>开路：</strong>断线电阻 ∞，电流 0A；<strong>短路：</strong>正负直连，电流按 <code>V/R_内阻</code> 狂飙烧线。电池<strong>串联加电压、并联加容量</strong>，严禁把不同电量/型号电池直接并联互相倒灌！
          </p>
        </div>
      </div>

      <BookCallout title="为什么旧干电池万用表空载还有 1.48V，装进玩具却一动不动？" source="Scherz 2.13 & 2.15">
        <p>
          真实电池输出端满足 <code className="font-mono-tech font-bold">V_out = V_open − I × R_int</code>：空载拿万用表测时电流几乎为 0，看似满电；一旦带载抽走几百毫安，旧电池变大的内阻（几欧到几十欧）自己吃掉几伏压降，端子电压瞬间塌陷！
        </p>
      </BookCallout>

      <WorkedExample
        number="2.6"
        title="测量误差陷阱（Scherz 2.14）：为什么拿普通万用表测 1MΩ 分压电路电压会少了一截？"
        problem="电路板上有两颗 R1 = R2 = 1.0 MΩ 的分压电阻接在 10.0V 电源上（理论中点电压 5.00V）。你拿一台输入内阻仅有 R_meter = 1.0 MΩ 的廉价万用表去测中点电压，表头会显示多少伏？换用 10 MΩ 高档数字表呢？"
        steps={[
          '万用表测电压时相当于把它的输入内阻 R_meter 并联到下桥 R2 上！',
          '使用 1.0 MΩ 表头：1MΩ // 1MΩ = 0.5 MΩ，实际测出 V = 10V × 0.5 / (1.0 + 0.5) = 3.33 V！（真实值 5V，被表笔硬生生拉低了 33%！）',
          '改用标准 10 MΩ 数字万用表：1MΩ // 10MΩ = 0.909 MΩ，测出 V = 10V × 0.909 / 1.909 = 4.76 V（仍有近 5% 误差，可见测兆欧高阻回路必须选极高阻抗表或运放跟随）。',
        ]}
        takeaway="Scherz 2.14 提醒：测量行为本身也会变成并联负载（“仪表加载效应”），电压表内阻至少要比被测支路大 10 倍以上才算准！"
      />
    </section>

    {/* 2.17 - 2.19 */}
    <section id="sec-6" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.17–2.19 基尔霍夫定律、叠加原理与戴维南/诺顿定理（Scherz 2.17–2.19）
      </h2>
      <KirchhoffAndTheveninDiagram />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-2">
          <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>基尔霍夫两大定律 (2.17)</div>
          <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>KCL 电流定律：</strong>任一节点流入总电流 = 流出总电流（<code>∑I_in = ∑I_out</code>）。</li>
            <li><strong>KVL 电压定律：</strong>任何闭合回路绕一圈，电压升减去压降恒等于 <code>0V</code>。</li>
          </ul>
        </div>
        <div className="technical-card p-4 space-y-2">
          <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>叠加原理 (2.18)</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            多个独立电源在线性网络中共存时，每次只保留 1 个电源（电压源短路、电流源开路），算完各自贡献后<strong>代数相加</strong>即可。
          </p>
        </div>
        <div className="technical-card p-4 space-y-2">
          <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-copper)' }}>戴维南 / 诺顿与最大功率 (2.19)</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            任意含源线性网络等效为 <code>Vth</code> 串 <code>Rth</code>（戴维南），或 <code>In = Vth/Rth</code> 并 <code>Rth</code>（诺顿）。当 <code>R_load = Rth</code> 时功率传输最大（效率 50%）。
          </p>
        </div>
      </div>

      <WorkedExample
        number="2.7"
        title="用 KCL + KVL 方程组手算双电源双回路网格（配套上方图 A）"
        problem="左侧 V1 = 12V 串 R1 = 2kΩ 接入节点 A；右侧 V2 = 8V 串 R2 = 2kΩ 也接入节点 A；节点 A 经 R3 = 1kΩ 接地。求 I1、I2、I3 与 VA。"
        steps={[
          '节点 A KCL：I3 = I1 + I2。',
          '左回路 KVL：12 − 2I1 − (I1+I2) = 0 ⇒ 3I1 + I2 = 12；右回路 KVL：8 − 2I2 − (I1+I2) = 0 ⇒ I1 + 3I2 = 8。',
          '联立解得 I1 = 3.5 mA，I2 = 1.5 mA，I3 = 5.0 mA，节点电压 VA = 5.0 mA × 1kΩ = 5.0 V。',
        ]}
        takeaway="这正是 2.37 节 SPICE 电路仿真器后台求解成千上万个节点电压的数学本质。"
      />

      <WorkedExample
        number="2.8"
        title="用戴维南定理三步化简电桥前级（配套上方图 B）"
        problem="12V 电池经 R1 = 4kΩ 和 R2 = 4kΩ 分压，再串 R3 = 1kΩ 输出。外部接上 R_load = 3kΩ 负载时，负载两端电压是多少？"
        steps={[
          '空载开路电压：Vth = 12V × 4k/(4k+4k) = 6.0V（空载 R3 无电流）。',
          '等效内阻：12V 短路，R1//R2 = 2kΩ 再串 R3 = 1kΩ ⇒ Rth = 3.0kΩ。',
          '接回负载分压：V_load = 6.0V × 3k/(3k+3k) = 3.0 V！',
        ]}
        takeaway="分压器本质上是“带内阻的电源”——两颗 10kΩ 分压器的戴维南内阻就是 10k // 10k = 5kΩ！"
      />
    </section>
  </>
);
