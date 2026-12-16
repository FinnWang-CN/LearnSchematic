import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { ThreeViewCircuitDemo } from '../components/diagrams/ThreeViewCircuitDemo';
import { VoltageDividerLab } from '../components/diagrams/VoltageDividerLab';
import { WireAndGroundDemo } from '../components/diagrams/WireAndGroundDemo';
import { GoodVsBadSchematic } from '../components/diagrams/GoodVsBadSchematic';

export const Module1Basics: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 01 · 直流理论、基尔霍夫与读图规范"
        title="直流核心理论、戴维南等效、热阻散热与原理图语法"
        subtitle="打通零基础的第一道关：从物理电荷到欧姆定律、混联化简、KVL/KCL 方程、戴维南等效、三级热阻散热，再到标准原理图读图语法。"
        sources={['Scherz Ch.2.1 - 2.19', 'Scherz 7.2.1', 'SparkFun 读图指南']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '1.1 电荷/电流/电压与水流类比' },
          { id: 'sec-2', label: '1.2 电阻率、串并联与分压例题' },
          { id: 'sec-3', label: '1.3 基尔霍夫与戴维南等效' },
          { id: 'sec-4', label: '1.4 热阻散热与 AWG 线规' },
          { id: 'sec-5', label: '1.5 导线语法、接地与制图规范' },
        ]}
      />

      {/* 1.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.1 电荷、电流与电压的物理本质（Scherz 2.2–2.4 & 2.16）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          一切电子电路的起点只有三个基本物理量：<strong>电荷（Q，单位库仑 C）</strong>、<strong>电流（I，单位安培 A）</strong> 和 <strong>电压（V，单位伏特 V）</strong>。
          你可以把金属铜线想象成一根装满玻璃弹珠（自由电子）的透明水管：
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>电流 I = 单位时间流过的电荷</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              1 安培（1A）代表每秒有 <code>1 库仑</code>（约 6.24×10¹⁸ 个电子）流过导线截面。注意一个历史乌龙：物理上金属里真正跑动的是带负电的电子（从负极推向正极），但 18 世纪富兰克林早早规定<strong>“常规电流方向（Conventional Current）”从正极流向负极</strong>——全世界所有原理图箭头（包括二极管和三极管）都遵循这个习惯！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>电压 V = 推动电荷的“水压差”</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电压永远是<strong>两点之间的相对电位差</strong>（1V = 每库仑电荷携带 1 焦耳能量）。说“某点是 5V”，潜台词永远是“它比全板 0V 参考地（GND）高出 5V”。如果一只小鸟双脚同时站在 10kV 高压电同一根线上，两脚之间压差几乎为 0，就不会触电。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>开路 vs 短路（Scherz 2.16）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>开路（Open）：</strong>导线断了，阻力无穷大，无论水泵压力多大电流也是 <code>0A</code>；<br />
              <strong>短路（Short）：</strong>电源正负直接被低阻铜线接在一起，由于电源和导线内阻极小，电流瞬间飙升到几十上百安培，导致电线起火或烧断保险丝。
            </p>
          </div>
        </div>

        <ThreeViewCircuitDemo />
      </section>

      {/* 1.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.2 电阻物理、串并联化简与分压器设计实战（Scherz 2.5 & 2.12）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          金属导体的电阻并不是天生的魔法，而是电子在晶格间穿行不断碰撞原子核产生的阻力：<strong>导线越长电阻越大、截面积越粗电阻越小</strong>（<span className="font-mono-tech">R = ρ · L / A</span>，这解释了为什么大电流电源 PCB 铜箔要画得很宽）。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormulaBox
            title="串联与并联电阻总阻值公式"
            formula="串联：R_total = R1 + R2 + ...   |   并联：1/R_total = 1/R1 + 1/R2"
            vars={[
              '串联特点：流过每颗电阻的电流相等，总电阻越串越大',
              '并联双电阻速算：R_total = (R1 × R2) / (R1 + R2)（越并越小，必小于最小那颗！）',
            ]}
          />
          <FormulaBox
            title="欧姆定律与焦耳热功率公式"
            formula="V = I × R   |   P = V × I = I² × R = V² / R"
            vars={[
              '工程铁律：算电阻阻值后必须立刻算一遍 P，选型时至少留 2 倍功率余量（如算得 0.15W 至少选 1/4W=0.25W 甚至 0.5W）',
            ]}
          />
        </div>

        <VoltageDividerLab />

        <WorkedExample
          number="1.1"
          title="混联电阻网络的逐层化简与电流分配（Scherz 2.12.4）"
          problem="一个 12V 直流电源先串联一颗 R1 = 2kΩ 电阻到达节点 A，节点 A 之后分出两条并联支路分别通过 R2 = 3kΩ 和 R3 = 6kΩ 回到 GND。求总电流 I_total、节点 A 电压 VA 以及 R3 支路分得的电流 I3。"
          steps={[
            '先把并联的后半段化简成等效电阻 R23 = (3kΩ × 6kΩ) / (3kΩ + 6kΩ) = 18 / 9 = 2kΩ。',
            '此时电路简化为 R1 (2kΩ) 与 R23 (2kΩ) 串联：总电阻 R_total = 2kΩ + 2kΩ = 4kΩ。',
            '由欧姆定律求总电流：I_total = 12V / 4kΩ = 3 mA。',
            '算节点 A 对地电压：VA = I_total × R23 = 3mA × 2kΩ = 6.0V（也可直接看作 2k 与 2k 对半分压）。',
            '最后算 R3 支路电流：I3 = VA / R3 = 6.0V / 6kΩ = 1.0 mA（同理 R2 支路 I2 = 6V/3kΩ = 2.0 mA，1+2=3mA 完美验证）。',
          ]}
          takeaway="面对看似复杂的电阻网，原则永远是“从最远端把明显串联或并联的小组团合并成等效电阻，逐层剥洋葱”。"
        />

        <WorkedExample
          number="1.2"
          title="实战设计：为 100kΩ 输入阻抗的 ADC 采集 12V 汽车电瓶电压"
          problem="STM32 单片机的 ADC 脚最高只能测 3.3V，内部等效对地输入阻抗约 R_load = 100kΩ。请设计一个分压器把 12V 降到 3.0V 送入 ADC，并保证带载塌陷误差小于 1%！"
          steps={[
            '目标空载比例：R2 / (R1 + R2) = 3.0V / 12V = 1 / 4，即需要 R1 = 3 × R2。',
            '防塌陷黄金“10倍刚度法则”（Scherz 2.12.5）：下分压电阻 R2 必须至少比后级负载 R_load 小 10 倍以上！这里 R_load = 100kΩ，所以 R2 必须 ≤ 10kΩ（若更严格取 1kΩ）。',
            '为了省电同时误差小，我们取标准值 R2 = 1.0 kΩ（此时 1kΩ 并联 100kΩ 仅掉到 0.99kΩ，误差 < 1%）。',
            '由此确定 R1 = 3 × 1.0kΩ = 3.0 kΩ（标准 E24 序列刚好有 3.0kΩ，或用 3.3kΩ 留余量防 14V 汽车满电过压）。',
            '最后务必核对功耗：总电流 I = 12V / (3k+1k) = 3mA，R1 功耗 P1 = (3mA)² × 3kΩ = 27mW（远小于 0805 电阻的 125mW，非常安全！）。',
          ]}
          takeaway="选分压电阻永远要在“阻值太大容易被后级负载拉塌”和“阻值太小静态耗电发热”之间取折中——经验法则是流过分压支路的电流至少是后级取用电流的 10 倍。"
        />
      </section>

      {/* 1.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.3 基尔霍夫定律（KVL/KCL）与戴维南/诺顿等效（Scherz 2.17–2.19）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          当电路里出现<strong>两个以上电池或桥式结构</strong>时，光靠串并联已经合并不了，必须请出电路分析的两大终极定理：基尔霍夫定律（列方程）和戴维南等效（把复杂前级黑盒化）。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              基尔霍夫两大定律 (Scherz 2.17)
            </div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>KCL 电流定律（电荷不灭）：</strong>任一交汇节点，流入总电流 = 流出总电流（<code>∑I_in = ∑I_out</code>）。这是第 10 章 SPICE 仿真器的数学根基。</li>
              <li><strong>KVL 电压定律（能量守恒）：</strong>顺着任何闭合回路绕一圈回到起点，沿途所有电压升（电源）减去所有电压降（电阻 I×R）恒等于 <code>0V</code>。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-copper)' }}>
              戴维南等效与最大功率传输 (Scherz 2.19)
            </div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>戴维南 (Thevenin)：</strong>任何线性含源网络对外两端子等效为“理想电压源 <code>Vth</code> 串联内阻 <code>Rth</code>”。</li>
              <li><strong>诺顿互转 (Norton)：</strong>等价转换为“恒流源 <code>In = Vth/Rth</code> 并联内阻 <code>Rth</code>”。</li>
              <li><strong>最大功率传输定理：</strong>当负载电阻恰好等于前级戴维南内阻（<code>R_load = Rth</code>）时，负载获得最大功率（效率 50%），这是射频天线与音频 8Ω 喇叭追求<strong>阻抗匹配</strong>的根源！</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="1.3"
          title="用戴维南定理三步化简电桥前级"
          problem="某前级电路：12V 电池经 R1 = 4kΩ 和 R2 = 4kΩ 分压，再通过一颗串联保护电阻 R3 = 1kΩ 输出到外部端子。如果外部接上一个 R_load = 3kΩ 的负载，负载上能拿到多大电压？"
          steps={[
            '第一步（算空载开路电压 Vth）：拆掉 3kΩ 负载，R3 上没有电流（压降=0V），所以输出端空载电压就是 R1/R2 分压点电压：Vth = 12V × 4k/(4k+4k) = 6.0V。',
            '第二步（算等效内阻 Rth）：把 12V 理想电压源视为短路（直接连到 GND），从输出端往里看：R1 和 R2 变成了并联（4k//4k = 2kΩ），再与 R3 (1kΩ) 串联，所以 Rth = 2kΩ + 1kΩ = 3kΩ。',
            '第三步（接回负载算结果）：现在整个复杂前级变成了一个简单的“6.0V 电源串联 3kΩ 内阻”！接上 3kΩ 负载后，对半分压得 V_load = 6.0V × 3k/(3k+3k) = 3.0V！',
          ]}
          takeaway="注意看这个例题里 R_load (3kΩ) 正好等于 Rth (3kΩ)，此时负载获得的功率达到峰值 (3V)²/3k = 3mW。"
        />
      </section>

      {/* 1.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.4 三级热阻散热模型与导线规格 AWG（Scherz 2.8–2.9）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          芯片烧毁十有八九不是电压瞬间打穿，而是<strong>热量散不出去导致内部硅片结温突破 125°C~150°C 上限</strong>。Scherz 第 2.8 节把热传导直接类比成串联欧姆定律：
        </p>

        <FormulaBox
          title="三级串联热阻模型（Scherz 2.8）"
          formula="T_J = T_A + P × (R_θJC + R_θCS + R_θSA)"
          vars={[
            'T_J：硅芯片内部结温（一般安全上限 125°C）',
            'T_A：机箱内部环境温度（高温环境常按 45°C~50°C 算！）',
            'R_θJC：芯片内部晶圆到金属外壳热阻（查 Datasheet）',
            'R_θCS：外壳到散热片之间的硅脂/绝缘垫热阻（约 0.5–1.5 °C/W）',
            'R_θSA：散热片到空气的热阻（不装散热片时直接看芯片 R_θJA）',
          ]}
        />

        <WorkedExample
          number="1.4"
          title="核算 7805 稳压芯片是否必须加装散热片（Scherz 2.8.1）"
          problem="夏天气温较高，封闭塑料盒内环境温度 TA = 45°C。TO-220 封装的 7805 稳压芯片内部散发功率 P = 3.5W，其不加散热片时的自然散热热阻 RθJA = 65°C/W；若加一块铝散热片（RθJC = 5°C/W，导热硅脂 RθCS = 1°C/W，散热片 RθSA = 10°C/W），结果如何？"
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
      </section>

      {/* 1.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">1.5 导线语法、4 种接地辨析与原理图制图规范（Scherz 2.10 & 7.2.1）</h2>
        <WireAndGroundDemo />
        <GoodVsBadSchematic />
      </section>

      <FaqList
        items={[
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
          原理图软件里，除了校验连通性，若能把戴维南内阻告警与功率/载流计算内嵌进属性面板（例如电阻功率超 0.125W 自动标黄提示），新手几乎不会再犯烧电阻的低级错。
        </p>
      </DevInsightCallout>
    </div>
  );
};
