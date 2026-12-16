import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { DigitalPitfallsLab } from '../components/diagrams/DigitalPitfallsLab';
import { Ex81I2cPullupWaveSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module8DigitalPitfalls: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 08 · 数字接口底层物理与四大「致命坑」"
        title="TTL/CMOS 电平家族、I²C 上拉阻值推导与四大数字硬件大坑"
        subtitle="全面读懂 74LS/74HC/LVCMOS 电平容限与拉灌电流、三态门，手把手推导 I²C 上拉阻值上下限和 BSS138 双向电平转换，并彻底解剖四大经典坑。"
        sources={['Scherz Ch.12.4.3 - 12.9', 'Ch.2.10 & 2.16', 'NXP AN10441']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '8.1 逻辑家族电平、拉灌电流与扇出' },
          { id: 'sec-2', label: '8.2 四大数字坑交互实验室' },
          { id: 'sec-3', label: '8.3 I²C 上拉范围推导与 BSS138 转换' },
          { id: 'sec-4', label: '8.4 排雷速查与 FAQ' },
        ]}
      />

      {/* 8.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.1 TTL vs CMOS 电平标准、拉灌电流与扇出计算（Scherz 12.4.3–12.4.5 & 12.9）</h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">逻辑系列</th>
                <th className="py-1.5 pr-3">供电 VCC</th>
                <th className="py-1.5 pr-3">输出 VOH / VOL</th>
                <th className="py-1.5 pr-3">输入识别 VIH / VIL</th>
                <th className="py-1.5">兼容与实战提示</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['74LS (老式 TTL)', '5.0V ±5%', '≥2.7V / ≤0.5V', '≥2.0V / ≤0.8V', '输出高只有 ~3.4V！直接推 5V 74HC 会不稳（需加上拉）。'],
                ['74HC (高速 CMOS)', '2.0V ~ 6.0V', '≥4.4V / ≤0.1V', '≥3.5V / ≤1.5V (5V时)', '极低静态功耗，最常用的通用逻辑扩展系列。'],
                ['74HCT (TTL 兼容)', '4.5V ~ 5.5V', '≥4.4V / ≤0.1V', '≥2.0V / ≤0.8V', '完美充当 3.3V MCU 输出升压到 5V 外设的桥梁！'],
                ['3.3V LVCMOS (MCU)', '3.3V', '≥2.4V / ≤0.4V', '≥2.0V / ≤0.8V', '当代 STM32/ESP32 主流标准，注意绝大多数引脚不耐 5V！'],
              ].map(([fam, vcc, vo, vi, note]) => (
                <tr key={fam} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-sans font-semibold">{fam}</td>
                  <td className="py-2 pr-3">{vcc}</td>
                  <td className="py-2 pr-3">{vo}</td>
                  <td className="py-2 pr-3">{vi}</td>
                  <td className="py-2 font-sans" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>拉电流 (Source) vs 灌电流 (Sink) & 扇出 (Fan-out)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>拉电流（Source）：</strong>引脚输出高电平时向外推电流；<strong>灌电流（Sink）：</strong>引脚输出低电平时把外部电流吸进芯片内部接地。很多芯片<strong>灌电流能力强于拉电流</strong>，因此原理图上常见把 LED 正极接 3.3V、负极串电阻接 MCU 引脚（低电平点亮）！一颗输出最多能同时带多少颗同系列输入脚叫<strong>扇出（Fan-out）</strong>，计算公式为 <span className="font-mono-tech">min(I_OH/I_IH, I_OL/I_IL)</span>。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>三态门 (Tri-State Buffer · 12.9)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              除了 <code>1</code> 和 <code>0</code>，三态输出还有第三种状态——<strong>高阻态 (Hi-Z，内部上下管全断开彻底隐身)</strong>。多颗存储器挂在同一条数据总线时，靠片选 CS 信号每次只允许 1 颗退出高阻态发言，彻底避免“双输出短接”。
            </p>
          </div>
        </div>
      </section>

      {/* 8.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.2 剖开芯片看本质：四大「致命坑」交互实验室</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-3.5 space-y-1">
            <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>推挽输出（Push-Pull）= 双人硬拽</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              内部上面有一颗开关管接 VCC（负责拉高），下面有一颗开关管接 GND（负责拉低）。平时干脆利落、带载力强；但如果把两颗推挽输出直连，一个拉高、一个拉低，直接内部死短路烧芯片！
            </p>
          </div>
          <div className="technical-card p-3.5 space-y-1">
            <div className="font-bold" style={{ color: 'var(--accent-emerald)' }}>开漏输出（Open-Drain）= 下拉弹簧门</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              芯片刻意拔掉了上面的开关管，只剩下面一根下拉管：只能主动把线扯到 0V，想输出高电平时只能“松手”——如果外面忘了接上拉电阻这根“回弹弹簧”，总线就永远悬在空中爬不上高电平！
            </p>
          </div>
        </div>
        <DigitalPitfallsLab />

        <BookCallout source="Scherz 12.4.7 & 12.4.9 · Open-Collector / Logic Interfacing">
          <p>
            Scherz 第 12.4.7 节（p.835–836）明确对比了推挽（Totem-Pole）与开漏（Open-Drain）：两个推挽输出相碰，一高一低即电源对地死短路；而开漏输出只保留下拉开关，配合外部上拉电阻实现安全的“线与（Wired-AND）”总线共享。
          </p>
        </BookCallout>
      </section>

      {/* 8.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.3 进阶工程计算：I²C 上拉电阻怎么选？BSS138 双向电平转换电路</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          知道了 I²C 必须加上拉电阻，下一个问题就是：<strong>到底接 1kΩ、4.7kΩ 还是 100kΩ？</strong>
          阻值太小（如 100Ω），拉低时耗电巨大甚至烧坏开漏下拉管；阻值太大（如 100kΩ），它和总线寄生电容构成的 RC 充电太慢，方波上升沿变成圆弧斜坡，高速 400kHz I²C 直接通信出错！
        </p>

        <FormulaBox
          title="I²C 上拉电阻 Rp 精确设计上下限公式"
          formula="R_min = (V_DD − V_OL_max) / I_OL_max   |   R_max = t_r / (0.8473 × C_bus)"
          vars={[
            '标准 I²C 规范：最大灌电流 I_OL_max = 3mA (V_OL ≤ 0.4V)',
            '400kHz 快速模式要求最大上升时间 t_r ≤ 300 ns；典型板内总线电容 C_bus ≈ 50 pF ~ 200 pF',
          ]}
        />

        <WorkedExample
          number="8.1"
          title="计算 3.3V / 400kHz I²C 总线的合理上拉电阻范围"
          problem="系统供电 VDD = 3.3V，跑 400kHz 快速模式（允许最大上升时间 t_r = 300ns），板子上挂了 3 个芯片估算总线电容 C_bus = 100pF。求上拉电阻 Rp 的合法区间！"
          diagram={<Ex81I2cPullupWaveSvg />}
          steps={[
            '下限 Rp_min（防止拉低电流超过 3mA 烧管/抬高低电平）：Rp_min = (3.3V - 0.4V) / 0.003A = 2.9V / 3mA = 967 Ω（所以至少选 ≥ 1kΩ）。',
            '上限 Rp_max（保证 RC 在 300ns 内充过逻辑 1 门槛）：Rp_max = 300×10⁻⁹ s / (0.8473 × 100×10⁻¹² F) ≈ 3,540 Ω（3.5kΩ）。',
            '结论：在 400kHz + 100pF 下，10kΩ 会因为太慢导致通信丢包！必须选 1.5kΩ ~ 3.3kΩ（例如 2.2kΩ）；若是 100kHz 低速模式（tr ≤ 1000ns），上限放宽到 11.8kΩ，经典的 4.7kΩ 就完美胜任！',
          ]}
          takeaway="经验速记：100kHz I²C 默认选 4.7kΩ；400kHz 高速或挂了很多器件电容较大时，改用 2.2kΩ！"
        />

        <div className="technical-card p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-6 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 380 145" className="w-full h-auto">
              <text x="80" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">+3.3V</text>
              <text x="295" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">+5.0V</text>
              <line x1="80" y1="28" x2="80" y2="48" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <rect x="70" y="48" width="20" height="32" rx="2" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
              <text x="64" y="68" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">10k</text>
              <line x1="80" y1="80" x2="80" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />

              <line x1="295" y1="28" x2="295" y2="48" stroke="var(--accent-copper)" strokeWidth="2" />
              <rect x="285" y="48" width="20" height="32" rx="2" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
              <text x="310" y="68" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">10k</text>
              <line x1="295" y1="80" x2="295" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />

              {/* BSS138 N-MOS in center */}
              <line x1="20" y1="112" x2="165" y2="112" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
              <line x1="215" y1="112" x2="360" y2="112" stroke="var(--accent-copper)" strokeWidth="2.4" />
              <circle cx="190" cy="108" r="24" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="190" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">BSS138</text>
              <text x="190" y="120" textAnchor="middle" fontSize="8" fill="var(--text-muted)">S(左) · D(右)</text>
              <polyline points="190,84 190,34 80,34" fill="none" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
              <circle cx="80" cy="34" r="3" fill="var(--accent-cobalt)" />
              <text x="140" y="29" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">G 固定接 3.3V!</text>

              <text x="36" y="130" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">3.3V_SDA</text>
              <text x="320" y="130" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">5.0V_SDA</text>
            </svg>
          </div>

          <div className="md:col-span-6 text-xs space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
              全网最经典的零成本双向电平转换：1 颗 N-MOS + 2 颗电阻 (AN10441)
            </div>
            <p>
              I²C 是双向通信，分压电阻没法从 3.3V 反向传回 5V！只需把一颗小 N-MOS（<code>BSS138</code>）的栅极 <code>G</code> 死死接在 <code>3.3V</code>：
            </p>
            <ul className="space-y-1 list-disc list-inside">
              <li>两边都松手时，MOS 管截止，两边各自靠上拉电阻安静停在 <code>3.3V</code> 和 <code>5.0V</code>。</li>
              <li>左边 3.3V 芯片拉低到 0V：<code>VGS = 3.3 - 0 = 3.3V</code> 立刻导通，把右边 5V 线也一起拉低到 0V！</li>
              <li>右边 5V 芯片拉低到 0V：MOS 内部寄生体二极管先导通把左边拉低，随即彻底开启双向导通！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.4 四大数字接口陷阱排雷速查表</h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2 pr-3">坑点名称</th>
                <th className="py-2 pr-3">底层物理原因</th>
                <th className="py-2 pr-3">板子上的表现</th>
                <th className="py-2">正确画法</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['双输出短接', '两颗推挽引脚一高(接VCC)一低(接GND)同时导通形成死短路', '芯片发烫冒烟、电源被瞬间拉垮重启', '严禁把两个普通输出直连；共用总线改用开漏+上拉或三态门'],
                ['漏掉 I²C 上拉电阻', '开漏引脚没有接向 VCC 的内部上管，只能拉低或释放', '总线释放后悬空卡在低电压或杂波里，通信完全无响应', 'SDA/SCL 分别接 2.2kΩ~4.7kΩ 电阻上拉到 3.3V'],
                ['电源 / 输入悬空', '电源漏连无闭环；CMOS 输入悬空变成接收 50Hz 干扰的天线', '芯片不工作，或按键未按下时程序误触发、内部半导通发热', '电源逐脚核对；输入引脚配 10kΩ 上拉/下拉锁死默认电平'],
                ['5V 直连 3.3V IO', '3.3V 引脚内部 ESD 保护二极管正向导通 (5V-3.3V=1.7V > 0.7V)', '大电流倒灌烧坏 IO 口，甚至顶高 3.3V 电源轨', '用 5V-Tolerant 口、分压电阻或 BSS138 双向电平转换'],
              ].map(([name, reason, symptom, fix]) => (
                <tr key={name} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2.5 pr-3 font-bold" style={{ color: 'var(--accent-copper)' }}>{name}</td>
                  <td className="py-2.5 pr-3" style={{ color: 'var(--text-secondary)' }}>{reason}</td>
                  <td className="py-2.5 pr-3" style={{ color: 'var(--accent-red)' }}>{symptom}</td>
                  <td className="py-2.5 font-medium">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <a
            href="https://www.falstad.com/circuit/circuitjs.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--accent-cobalt)' }}
          >
            <span>去 Falstad 在线搭建“开漏 + 上拉电阻”仿真验证</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '如果我用的单片机在 Datasheet 里把 I²C 引脚内部开启了“内部弱上拉（约 40kΩ）”，原理图里还要外加 4.7kΩ 上拉吗？',
            a: '工程上强烈建议外加！因为单片机内置的弱上拉通常高达 30kΩ~50kΩ，结合上面刚算过的公式，40kΩ 给总线电容充电太慢，稍微跑快一点（比如 100kHz~400kHz）或线稍长就会波形畸变通信丢包！',
          },
          {
            q: '怎么判断一个 3.3V 芯片引脚能不能直接承受 5V 信号？',
            a: '翻开 MCU Datasheet 的 Pin Definitions 引脚表，找标注为 FT (Five-volt Tolerant) 的引脚——这类特殊引脚去掉了接向 3.3V VDD 的上拉保护二极管。凡是没标 FT（尤其是带 ADC 模拟功能的引脚），一律不准直接输入 5V！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          学完本章你就完全明白第 11 章 Mini-ERC 沙盒里每一条检查规则的物理依据了。
        </p>
      </DevInsightCallout>
    </div>
  );
};
