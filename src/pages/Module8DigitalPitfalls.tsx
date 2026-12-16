import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { DigitalPitfallsLab } from '../components/diagrams/DigitalPitfallsLab';
import { Ex81I2cPullupWaveSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex83UartLevelShiftSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';

export const Module8DigitalPitfalls: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="实战专题 01 · 数字接口四大致命坑（衔接第 12 章）"
        title="TTL/CMOS 电平家族、I²C 上拉阻值推导与四大数字硬件大坑"
        subtitle="手算噪声容限看清为什么 74LS 推不动 74HC，通过“双人硬拽 vs 下拉弹簧门”彻底剖开推挽与开漏，推导 I²C 上拉区间，并掌握 3.3V ↔ 5V 跨压安全互连 4 大方案。"
        sources={['Scherz Ch.12.4.3–12.9', 'Ch.2.10 & 2.16', 'NXP AN10441']}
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.1 TTL vs CMOS 电平标准、噪声容限、拉灌电流与扇出（Scherz 12.4.3–12.4.5 &amp; 12.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          不同年代、不同电压的数字芯片对于“多少伏算 1、多少伏算 0”规定完全不同。把两颗电平门槛不匹配的芯片直连在一起，哪怕一根线没接错，板子也会间歇性抽风甚至烧毁！
        </p>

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

        <FormulaBox
          title="噪声容限（Noise Margin）计算公式——必须两边都大于 0 才算可靠互联！"
          formula="高电平容限 NM_H = V_OH(min) − V_IH(min)   |   低电平容限 NM_L = V_IL(max) − V_OL(max)"
          vars={[
            '物理含义：哪怕电线上混入了 ±0.4V 电磁毛刺干扰，接收端也不会把 1 误认成 0（或把 0 误认成 1）的安全垫！',
          ]}
        />

        <WorkedExample
          number="8.1"
          title="为什么 5V 的 74LS 直连同样 5V 的 74HC 会时灵时不灵？换 74HCT 秒解！"
          problem="查看上表：两颗芯片都是 5.0V 供电，一颗 74LS 芯片输出接入 74HC 芯片输入，算一下高电平噪声容限 NM_H 是正还是负？如果把接收端换成 74HCT 呢？"
          steps={[
            '74LS 最坏保证输出高电平 V_OH(min) = 2.7 V；而 5V 供电的 74HC 要求输入至少达到 V_IH(min) = 3.5 V 才认作高电平！',
            '计算高电平噪声容限：NM_H = 2.7V − 3.5V = −0.8 V（负数！！一旦 74LS 输出偏低就完全进不去 74HC 的识别区，系统随机抽风！）。',
            '把接收端换成 74HCT（TTL 兼容输入）：74HCT 的 VIH(min) 只有 2.0V ⇒ NM_H = 2.7V − 2.0V = +0.7 V，非常稳妥！同时 3.3V 单片机（VOH ≥ 2.4V）也能直接驱动 5V 的 74HCT 升压输出 5.0V！',
          ]}
          takeaway="只要名字里带个 T（如 74HCT / 74AHCT），就意味着输入门槛降到了 2.0V，是最便宜好用的 3.3V → 5V 单向高速电平升压神器（如驱动 WS2812 5V 彩灯）！"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>拉电流 (Source) vs 灌电流 (Sink) &amp; 扇出 (Fan-out)</div>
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.2 剖开芯片看本质：四大「致命坑」交互实验室
        </h2>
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.3 进阶工程计算：I²C 上拉电阻选值与 3.3V ↔ 5V 跨压转换全案
        </h2>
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
          number="8.2"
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

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">3.3V 与 5V 芯片跨电压互连 4 种方案速选表</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">方案</th>
                <th className="py-1.5 pr-3">方向与最高速度</th>
                <th className="py-1.5">适用总线与代表器件</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['两颗电阻分压 (如 1k+2k)', '5V → 3.3V 单向 · ≤2Mbps', '5V Arduino 串口 TX 降压进 3.3V ESP32 RX（最便宜！）'],
                ['74HCT / 74AHCT125', '3.3V → 5V 单向 · 高达 50MHz', '3.3V 单片机驱动 5V WS2812 彩灯或 5V 高速 SPI 屏幕'],
                ['BSS138 + 上拉电阻', '双向自动 · ≤400kHz (开漏)', '3.3V 与 5V 设备混挂同一条 I²C 总线'],
                ['专用双向转换芯片 (TXS0108E / SN74LVC8T245)', '双向 · 20–100MHz 推挽', '高速 1.8V↔3.3V SD 卡或大位宽并口总线转换'],
              ].map(([s, dir, app]) => (
                <tr key={s} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{s}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{dir}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="8.3"
          title="串口跨压实战：用 2 颗电阻安全把 5V Arduino 连上 3.3V ESP32"
          problem="手里要把 5V Arduino 的串口连接 3.3V 的 ESP32（ESP32 引脚严格不耐 5V！）。Arduino TX 发送最高 5.0V，用第 1 章的分压器选一对阻值把 Arduino TX 降到 3.33V 进 ESP32 RX；那么反向 ESP32 TX 发给 Arduino RX 也要接电路吗？"
          diagram={<Ex83UartLevelShiftSvg />}
          steps={[
            '5V → 3.3V 降压：选 R1 = 1.0kΩ 接在 Arduino TX，R2 = 2.0kΩ（或 2.2kΩ）接在 GND。',
            '核算分压电压：V_RX = 5.0V × 2.0k / (1.0k + 2.0k) = 3.33V（若用 2.2kΩ 则为 3.44V，建议用 1k+2k 得 3.33V 更安全），电流仅 5V / 3kΩ = 1.67mA，且阻值不大可轻松跑 115200 波特率！',
            '检查反向（ESP32 TX → Arduino RX）：ESP32 输出高电平约 3.3V；查阅 ATmega328P 手册，5V 下高电平门槛 VIH(min) = 0.6 × 5V = 3.0V！所以 3.3V 可直连进 5V Arduino RX，但为防万一也可加一颗 74HCT 缓冲！',
          ]}
          takeaway="串口 UART 两根线是各自单向传输的，所以降压方向只需要 2 颗电阻就能搞定，不必花钱买双向电平模块！"
        />
      </section>

      {/* 8.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.4 四大数字接口陷阱排雷速查表
        </h2>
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
          {
            q: '我在原理图里把两个串口模块并联接到单片机同一组 RX 引脚上能用吗？',
            a: '不能直接连！就算同一时间只有一个模块发数据，另一个闲着不发数据的模块 TX 脚（推挽输出）仍然死死输出高电平 3.3V，当正在发数据的模块输出低电平 0V 时，立刻触发“双输出短接”！多串口共用必须经电阻/二极管“线与”隔离或用 MUX 切换。',
          },
          {
            q: '如果外部模块（比如串口转 USB 线）先通电给了 3.3V 信号，但我的主板还没插电（VCC=0V），会怎样？',
            a: '这就是经典的“寄生供电倒灌（Phantom Powering）”！外部 3.3V 通过你主板芯片的内部上拉 ESD 二极管，反向冲进主板 VCC 电源轨里，主板灯还会幽幽地微亮，但芯片极易因上电时序混乱死机或烧毁 IO。解决办法是在信号线上串联 1kΩ 限流电阻或采用隔离芯片。',
          },
          {
            q: 'I²C 总线上挂了 3 个现成的传感器小模块（每个模块自己板上都焊了一颗 10kΩ 上拉电阻），我的底板还要再焊 4.7kΩ 吗？',
            a: '注意算并联电阻！3 颗 10kΩ 并联等效已经是 3.3kΩ 了！如果底板再并一颗 2.2kΩ，总阻会掉到约 1.3kΩ（3.3V 下拉低时灌电流约 2.2mA，已逼近 I²C 规范的 3mA 上限，低电平也被抬高）；模块再多几个就会彻底超标拉不低！多模块级联时只保留一组上拉（必要时把模块板上的上拉电阻焊掉），或算好所有模块并联后的等效阻值落在 2kΩ~5kΩ 之间。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          学完本章你就完全明白第 11 章 Mini-ERC 沙盒里每一条检查规则的物理依据了：引脚类型（<code>Output</code>、<code>Open-Drain</code>、<code>Input</code>、<code>Power_In</code>）与电压域标注，是原理图软件静态检查最宝贵的元数据。
        </p>
      </DevInsightCallout>
    </div>
  );
};
