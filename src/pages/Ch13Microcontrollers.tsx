import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { ButtonClampAndMicSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Atmega328MinimalSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Ch13Microcontrollers: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 13 · 微控制器（Scherz 13.1–13.5）"
        title="第13章 微控制器：内部架构、ATtiny85/Arduino 脱板、五大通信总线与端口接口"
        subtitle="1:1 对齐第 13 章全部 5 节：搞懂 MCU 内部 Flash/SRAM/EEPROM 与 ATtiny85/ATmega328P 脱板最小系统，横评 UART/SPI/I²C/RS-485/CAN，吃透按键消抖、防鬼键与钳位保护。"
        sources={['Scherz Ch.13.1–13.5 微控制器', 'SparkFun']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '13.1–13.2 MCU 结构与 ATtiny85/PIC' },
          { id: 'sec-2', label: '13.3–13.4 开发板、Arduino 与脱板' },
          { id: 'sec-3', label: '13.5 通信总线 UART/SPI/I²C/485/CAN' },
          { id: 'sec-4', label: '13.5 按键消抖、防鬼键与过压保护' },
        ]}
      />

      {/* 13.1 - 13.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          13.1–13.2 单片机内部结构、ATtiny85 与 PIC 哈佛架构（Scherz 13.1–13.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          单片机（MCU）是把 <strong>CPU、Flash 程序存储（掉电不丢）、SRAM 运行内存（掉电清空）、EEPROM 数据区、定时器/PWM、中断、UART/SPI/I²C 与 ADC</strong> 浓缩进同一颗硅片里的“芯片上的电脑”。画原理图时切记按<strong>功能分区排列引脚</strong>（电源、复位、晶振、总线、GPIO），绝不要照芯片封装脚号乱连！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>8 脚小钢炮 ATtiny85 与 RESET 铁律（13.2.1）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>8 脚封装含 8kB Flash、512B EEPROM、512B SRAM（原书偶作 256B，以 Microchip 官方手册为准），所有 IO 可用 ADC/USI，休眠耗电低至 <strong>0.1µA</strong>。</li>
              <li><strong>RESET 死命令：</strong>必须经 <code>10kΩ</code> 电阻上拉到 VCC，<strong>绝不能直接连死到 VCC！</strong>否则 ICSP 烧录器无法把 RESET 拉低而锁死芯片！</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>PIC 哈佛架构、编译/解释与 Bootloader（13.2.2）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>哈佛架构（PIC）：</strong>指令与数据各自独立总线，执行本条同时预取下条（20MHz 跑出 5 MIPS）。</li>
              <li><strong>编译器（C/C++）最快，解释器（MicroPython/PBASIC）适合快速调试；Bootloader</strong> 驻留 Flash 让芯片插 USB 即可直传固件免买专用烧录器！</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="13.1"
          title="单片机端口总电流预算：为什么 8 颗 LED 同时亮不能每颗给 20mA？（Scherz 13.2）"
          problem="某 5V MCU 的 Port B (P0–P7) 驱动 8 颗红光 LED (Vf = 2.0V)。手册注明单脚上限 20mA，但 Port B 整组端口输出总上限仅 40mA！同时点亮时单颗允许最大电流与限流电阻多大？"
          steps={[
            '整组端口平分：40mA ÷ 8 = 5 mA（满足 < 20mA 单脚上限与总组上限）。',
            'R = (5.0V − 2.0V) ÷ 0.005A = 600 Ω ⇒ 圆整取 680Ω（单颗实测 4.4mA，合计 35.3mA < 40mA 安全！）。',
          ]}
          takeaway="核查负载必须检查三层天花板：① 单引脚极限；② 同组 Port 电流极限；③ 芯片 VCC/GND 总和电流极限。"
        />
      </section>

      {/* 13.3 - 13.4 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          13.3–13.4 开发板、Arduino Uno 与 ATmega328P 脱板最小系统（Scherz 13.3–13.4）
        </h2>
        <div className="technical-card p-4 text-xs leading-relaxed space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>Arduino Uno (ATmega328P) 最常踩的引脚与功率坑（13.4）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            Uno（32kB Flash / 2kB SRAM / 16MHz）自带 USB 转串口和 Bootloader，叠插扩展板方便，但量产做产品时会像下图一样把烧好固件的 <strong>ATmega328P “脱板 (Taking Offboard)”</strong> 做进自家小 PCB。<strong>两个高频坑：</strong><code>D0(RX)/D1(TX)</code> 与 USB 下载串口复用，接传感模块会害得程序下载报错；<code>A4/A5</code> 与硬件 I²C 共用；全芯片总电流 <strong>≤ 200mA</strong>（单脚建议 ≤ 20mA，通用手册数据）。
          </p>
        </div>

        <Atmega328MinimalSvg />
      </section>

      {/* 13.5 总线 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          13.5 单片机通信总线全对比：UART / SPI / I²C 与长距离 RS-485 / CAN（Scherz 13.5.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>UART (串口 · 2 根线)</div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <rect x="8" y="14" width="54" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="35" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="158" y="14" width="54" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="185" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">模块</text>
              <line x1="62" y1="28" x2="158" y2="54" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <line x1="62" y1="54" x2="158" y2="28" stroke="var(--accent-copper)" strokeWidth="2" />
              <text x="110" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-red)">TX 必须交叉接 RX!</text>
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>异步点对点（115200bps），务必 TX↔RX 交叉且共地 GND。</p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>SPI (高速总线 · 4 根线)</div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <rect x="8" y="10" width="54" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="35" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="158" y="10" width="54" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="185" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">Flash/屏</text>
              {[20, 34, 48, 62].map((y, idx) => (
                <g key={y}>
                  <line x1="62" y1={y} x2="158" y2={y} stroke="var(--accent-emerald)" strokeWidth="1.7" />
                  <text x="110" y={y - 2} textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">
                    {['MOSI', 'MISO', 'SCK', 'CS (片选)'][idx]}
                  </text>
                </g>
              ))}
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>推挽全双工（10–80MHz），屏幕/Flash 首选，多从机各自占 1 根 CS。</p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>I²C (省线总线 · 2 根线+上拉)</div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="110" y="14" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+3.3V 经 4.7k 上拉!</text>
              <line x1="20" y1="42" x2="200" y2="42" stroke="var(--accent-copper)" strokeWidth="2" />
              <line x1="20" y1="62" x2="200" y2="62" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <rect x="20" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="42" y="52" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="92" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="114" y="52" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">传感器</text>
              <rect x="158" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="180" y="52" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">OLED</text>
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>开漏多主共享（100k–400kHz），SDA 对接、必接上拉电阻、查 7 位地址冲突。</p>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">五大硬件通信总线一站式选型对照表</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">总线名</th>
                <th className="py-1.5 pr-3">信号线</th>
                <th className="py-1.5 pr-3">典型距离 &amp; 速度</th>
                <th className="py-1.5">首选用途与原理图细节</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['UART', 'TX/RX+GND', '板内 <1m · ≤3Mbps', '调试打印、GPS、蓝牙透传（点对点 1 对 1）'],
                ['I²C', 'SDA/SCL+上拉', '板内 <30cm · 100–400kHz', '接数十个传感器/OLED 屏（必须加 4.7k 上拉）'],
                ['SPI', '4+N 根', '板内 <30cm · 10–80MHz', '彩屏刷新、SPI Flash、高速 ADC'],
                ['RS-485', '2 根差分 A/B', '工业 1200m · ≤10Mbps', '工厂 Modbus（总线首末两端并联 120Ω 终端电阻！）'],
                ['CAN', '差分 CANH/L', '车载 40m–1km · 1Mbps', '汽车电控/无人机电调（差分相减免疫共模干扰）'],
              ].map(([bus, wires, dist, app]) => (
                <tr key={bus} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{bus}</td>
                  <td className="py-2 pr-3">{wires}</td>
                  <td className="py-2 pr-3 font-mono-tech">{dist}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 13.5 接口 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          13.5 人机交互与端口保护：按键消抖、矩阵防鬼键与钳位保护（Scherz 13.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>机械按键消抖</div>
            <p style={{ color: 'var(--text-secondary)' }}>弹片弹跳 5–15ms：硬件并联 <code>100nF</code> + <code>10kΩ</code> 上拉抑制干扰，具体长消抖常交软件定时。</p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>矩阵键盘防鬼键 (13.5.1)</div>
            <p style={{ color: 'var(--text-secondary)' }}>每个矩阵按键旁串联 <code>1N4148</code> 二极管阻断回流串键，实现全键无冲！</p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>ADC 过压钳位保护</div>
            <p style={{ color: 'var(--text-secondary)' }}>串联 <code>1kΩ</code> + 肖特基双二极管 <code>BAT54S</code> 钳位到 <code>3.3V/GND</code>，防外部高压打穿引脚。</p>
          </div>
        </div>

        <ButtonClampAndMicSvg />

        <FormulaBox
          title="按键消抖 RC 时间常数"
          formula="τ = R_pullup × C_debounce   (一般需 2τ ~ 3τ 覆盖 5~15ms 抖动)"
        />

        <WorkedExample
          number="13.2"
          title="对比按键消抖用 10kΩ + 100nF 还是 10kΩ + 1µF？"
          problem="微动开关机械弹跳约 10ms，比较 10kΩ+100nF 与 10kΩ+1µF 效果与副作用。"
          steps={[
            '10kΩ + 100nF：τ = 1ms（3τ = 3ms），可滤尖峰但需配软件延时；10kΩ + 1µF：τ = 10ms 硬件直接吞掉弹跳，但按钮串联 100Ω 限流保护触点防大电容放电打火！',
          ]}
          takeaway="最省料做法：硬件 10kΩ 上拉 + 100nF 防静电，软件做 15ms 定时器状态机。"
        />
      </section>

      <FaqList
        items={[
          {
            q: '原理图 UART 的 TX 接 TX、RX 接 RX 为什么收不到任何数据？',
            a: 'TX 是发、RX 是收！TX 对 TX 相当于两个推挽输出短接打架，必须 TX↔RX 交叉连接且共地！',
          },
          {
            q: 'ATmega328P 脱板画到自己 PCB 上，为什么一定还要留一个 6 针 ICSP 接口？',
            a: '因为出厂空白芯片里还没有 Arduino Bootloader！没有 6 针 ICSP 接口你就只能靠外部适配器先插进去烧好 Bootloader 再焊，焊完出问题也无法重写熔丝位。',
          },
          {
            q: '为什么 RS-485 或 CAN 总线长距离布线时要在最两头加 120Ω 电阻？',
            a: '双绞线特性阻抗约 120Ω，首末两端并联 120Ω 终端电阻可以吸收高速脉冲反射波（记住只能加在物理线最两头，中间节点绝不能全加上！）。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          若原理图软件能对网络命名进行语义识别（检测到 <code>UART1_TX</code> 直连 <code>BT_TX</code> 时主动弹出交叉提示，或提醒 <code>RS485 A/B</code> 预留 <code>120Ω</code> 终端位），能挽救海量初学者的第一块主板。
        </p>
      </DevInsightCallout>
    </div>
  );
};
