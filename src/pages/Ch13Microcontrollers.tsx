import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { ButtonClampAndMicSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Atmega328MinimalSvg } from '../components/diagrams/PdfSupplementDiagrams';
import { McuInternalBlockSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch13Microcontrollers: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 13 · 微控制器（Scherz 13.1–13.5）"
        title="第13章 微控制器：内部架构、ATtiny85/PIC/32位、Arduino 脱板与五大总线/IO 接口"
        subtitle="1:1 对齐第 13 章全部 5 节：透视 MCU 内部 CPU/Flash/SRAM/定时器/中断，横评 8 位 AVR/PIC、ARM 32 位与 DSP，吃透 Arduino Uno 全引脚复用、ATmega328P 脱板 5 件套、五大串行总线与按键/ADC/大功率输出接口。"
        sources={['Scherz Ch.13.1–13.5 微控制器', 'SparkFun']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '13.1–13.2 MCU 内部架构与家族对比' },
          { id: 'sec-2', label: '13.3–13.4 Arduino 引脚与脱板最小系统' },
          { id: 'sec-3', label: '13.5 通信总线 UART/SPI/I²C/485/CAN' },
          { id: 'sec-4', label: '13.5 按键、模拟输入与大功率外设接口' },
        ]}
      />

      {/* 13.1 - 13.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          13.1–13.2 单片机内部架构、ATtiny85、PIC 哈佛架构与 32 位 / DSP（Scherz 13.1–13.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          单片机（MCU）是把 <strong>CPU、Flash 程序存储（掉电不丢）、SRAM 运行内存（掉电清空）、EEPROM 掉电配置区、硬件定时器/PWM、外部中断、UART/SPI/I²C 与 ADC</strong> 浓缩进同一颗硅片里的“单芯片电脑”。画原理图时切记按<strong>功能分区排列引脚</strong>（顶部电源、底部地、左侧时钟/复位/输入、右侧总线/功率输出），绝不要按物理引脚号 1~32 顺着绕圈连线！
        </p>

        <McuInternalBlockSvg />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">书中 13.2 节代表性单片机家族横评</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">系列与代表型号</th>
                <th className="py-1.5 pr-3">架构与存储规格</th>
                <th className="py-1.5">核心亮点与原理图工程细节</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['8 位极简派：ATtiny85', '8 脚 AVR · 8kB Flash / 512B SRAM / 512B EEPROM', '自带内部 8MHz RC 免晶振，休眠耗电低至 0.1µA；RESET 脚必接 10kΩ 上拉到 VCC，禁直连死到 VCC 以免 ICSP 无法下载锁死！'],
                ['8 位经典工业派：PIC16F / 18F', '哈佛架构（指令与数据总线分离，4 时钟一指令）', '抗干扰极强，需通过配置字（熔丝位）选择外部晶振/看门狗 WDT/欠压复位 BOR。'],
                ['32 位主流派：ARM Cortex-M / ESP32', '32 位流水线 · 数百 kB Flash + Wi-Fi/BLE', '全部为 3.3V 供电（GPIO 不耐受 5V！），跑 RTOS、高速彩屏与物联网主力。'],
                ['数字信号处理器 DSP (dsPIC)', '硬件单周期乘累加 MAC 指令集', '专做实时音频 FFT 滤波、电机矢量控制 FOC 与开关电源数字环路！'],
              ].map(([fam, arch, tip]) => (
                <tr key={fam} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{fam}</td>
                  <td className="py-2 pr-3 font-mono-tech">{arch}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="13.1"
          title="单片机端口总电流预算：为什么 8 颗 LED 同时亮不能每颗给 20mA？（Scherz 13.2）"
          problem="某 5V MCU 的 Port B (P0–P7) 驱动 8 颗红光 LED (Vf = 2.0V)。手册注明单脚上限 20mA，但 Port B 整组端口输出总上限仅 40mA！同时点亮时单颗允许最大电流与限流电阻多大？"
          steps={[
            '整组端口平分：40mA ÷ 8 = 5 mA（同时满足 < 20mA 单脚上限与总组上限）。',
            'R = (5.0V − 2.0V) ÷ 0.005A = 600 Ω ⇒ 圆整取 680Ω（单颗实测 4.4mA，合计 35.3mA < 40mA 安全！）。',
          ]}
          takeaway="核查负载必须检查三层天花板：① 单引脚极限；② 同组 Port 电流极限；③ 芯片 VCC/GND 总和电流极限。"
        />
      </section>

      {/* 13.3 - 13.4 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          13.3–13.4 评估板、Arduino Uno 全引脚复用与脱板最小系统（Scherz 13.3–13.4）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">Arduino Uno (ATmega328P) 引脚功能分组与常见“复用冲突坑”</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">引脚编号</th>
                <th className="py-1.5 pr-3">复用外设功能</th>
                <th className="py-1.5">原理图与插扩展板 (Shield) 避坑要点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['D0 (RX) / D1 (TX)', '硬件 UART 串口 + USB 桥接下载线', '插了蓝牙/GPS 在 D0/D1 上会导致烧录程序彻底报错！调试外设务必用跳线帽断开'],
                ['D3, D5, D6, D9, D10, D11', '硬件 PWM 输出（约 490Hz / 980Hz）', '带 “~” 波浪号的引脚才能发 PWM 调光调速（驱动舵机建议用 Servo 库配合定时器）'],
                ['D10(SS), D11(MOSI), D12(MISO), D13(SCK)', '硬件 SPI 高速总线（D13 并接板载 LED）', 'D10 必须保持输出模式以维持 SPI 主机状态；多 SPI 从机只需另找空 GPIO 当 CS'],
                ['A0–A5 (尤其 A4=SDA / A5=SCL)', '10 位模拟 ADC / 硬件 I²C 总线', 'A4/A5 一旦挂 I²C 模块就不能再当模拟口！ADC 参考脚 AREF 须接 100nF 到 GND'],
                ['6 针 ICSP 排针', 'MISO / VCC / SCK / MOSI / RESET / GND', '独立脱板画 PCB 时必须预留这 6 个焊盘，否则全新空白芯片根本烧不进 Bootloader！'],
              ].map(([pin, fn, tip]) => (
                <tr key={pin} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{pin}</td>
                  <td className="py-2 pr-3">{fn}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <p style={{ color: 'var(--text-secondary)' }}>异步点对点（115200bps），务必 TX↔RX 交叉且共地 GND，时钟误差必须 &lt; 2%。</p>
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
            <p style={{ color: 'var(--text-secondary)' }}>推挽全双工（10–80MHz），屏幕/Flash 首选，多从机各自占 1 根独立 CS。</p>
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
                ['UART', 'TX/RX+GND', '板内 <1m · ≤3Mbps', '调试打印、GPS、蓝牙透传（点对点 1 对 1；3.3V 与 5V 互联须加电平转换）'],
                ['I²C', 'SDA/SCL+上拉', '板内 <30cm · 100–400kHz', '接数十个传感器/OLED 屏（必须加 4.7k 上拉，防止漏上拉或并联过多模块）'],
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
          13.5 按键消抖、模拟输入源阻、大功率输出驱动与过压钳位（Scherz 13.5.1–13.5.7）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs leading-relaxed">
          <div className="technical-card p-3.5 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>13.5.1 按键消抖与矩阵键盘</div>
            <p style={{ color: 'var(--text-secondary)' }}>弹片弹跳 5–15ms：硬件 <code>10kΩ</code> 上拉 + <code>100nF</code> 滤尖峰；矩阵键盘在每个开关旁串联 <code>1N4148</code> 阻断回流串键实现“全键无冲”。</p>
          </div>
          <div className="technical-card p-3.5 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>13.5.2 模拟输入源阻与钳位</div>
            <p style={{ color: 'var(--text-secondary)' }}>MCU ADC 内部采样电容充电窗口极短，要求传感器源阻抗 <strong>≤ 10kΩ</strong>（高阻分压请先过运放跟随器，或并 100nF 蓄水电容）；串联 <code>1kΩ</code> + <code>BAT54S</code> 钳位防高压击穿。</p>
          </div>
          <div className="technical-card p-3.5 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>13.5.3 大功率输出与感性续流</div>
            <p style={{ color: 'var(--text-secondary)' }}>GPIO 只给逻辑信号，推继电器/电磁阀/大灯请用 <strong>低栅压逻辑 N-MOS（如 AO3400 / IRLZ44N）</strong> 或 7 路达林顿阵列 <strong><code>ULN2003</code></strong>（内置 7 颗续流二极管，专为推 12V 继电器和单极步进而生）。</p>
          </div>
          <div className="technical-card p-3.5 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>13.5.4–13.5.7 声音、电平与显示</div>
            <p style={{ color: 'var(--text-secondary)' }}>无源蜂鸣器靠 PWM 奏乐、有源蜂鸣器通电就叫；多颗 LED 用 <code>74HC595</code> 串转并或 <code>MAX7219</code> 扫 8 位点阵（仅占 MCU 3 根脚）或 <code>WS2812B</code> 单线级联全彩灯珠！</p>
          </div>
        </div>

        <ButtonClampAndMicSvg />

        <FormulaBox
          title="按键消抖 RC 时间常数与 ADC 源阻限制"
          formula="τ_debounce = R_pullup × C_debounce   |   R_source(ADC) ≤ 10 kΩ（否则多通道切换串扰失真）"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="13.2"
            title="对比按键消抖用 10kΩ + 100nF 还是 10kΩ + 1µF？"
            problem="微动开关机械弹跳约 10ms，比较 10kΩ+100nF 与 10kΩ+1µF 效果与副作用。"
            steps={[
              '10kΩ + 100nF：τ = 1ms（3τ = 3ms），可滤尖峰但需配软件延时；10kΩ + 1µF：τ = 10ms 硬件直接吞掉弹跳，但按钮串联 100Ω 限流保护触点防大电容放电打火！',
            ]}
            takeaway="最省料做法：硬件 10kΩ 上拉 + 100nF 防静电，软件做 15ms 定时器状态机。"
          />

          <WorkedExample
            number="13.3"
            title="用 1 颗 N-MOS 安全驱动 12V / 1.5A 电磁阀（含栅极全套保护电阻）（Scherz 13.5.3）"
            problem="3.3V 单片机 GPIO 控制一颗 12V / 1.5A 直流电磁阀，选用逻辑电平 N-MOS（V_GS(th) = 1.5V，3.3V 下 R_DS(on) = 30mΩ）。画出栅极两颗必加电阻与电磁阀续流管！"
            steps={[
              '紧挨 MCU IO 串联 100Ω 限流保护电阻进栅极 G（抑制 MOSFET 开关瞬间寄生电容充放电尖峰振铃）。',
              '在栅极 G 与 GND 之间加 10kΩ 下拉电阻（防止单片机上电复位瞬间引脚高阻浮空导致电磁阀自己乱跳吸合！）。',
              '在 12V 与漏极 D 之间的电磁阀线圈两端反向并联一颗 ≥2A 肖特基/快恢复续流二极管（如 SS34 / 1N5822），泄放断电瞬间上百伏感应反峰；MOS 发热仅为 1.5² × 0.03 = 0.068W，冰凉可靠！',
            ]}
            takeaway="“串联百欧限流 + 栅极万欧下拉 + 线圈反向续流管”是单片机安全开关一切直流感性大负载的黄金三件套！"
          />
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '原理图 UART 的 TX 接 TX、RX 接 RX 为什么收不到任何数据？',
            a: 'TX 是发、RX 是收！TX 对 TX 相当于两个推挽输出短接打架，必须 TX↔RX 交叉连接且共地！',
          },
          {
            q: '为什么不能用 1MΩ + 1MΩ 分压把 12V 电池电压直接喂进单片机 ADC？',
            a: '等效源阻抗高达 500kΩ 远超 10kΩ 上限！ADC 内部 14pF 采样保持电容在短短几微秒窗口根本充不满，读数严重偏低还受上一通道电压串扰！请换小阻值（或先过一颗轨到轨跟随器，或在 ADC 脚并一颗 100nF 蓄水电容）。',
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
          若原理图软件能对网络命名进行语义识别（检测到 <code>UART1_TX</code> 直连 <code>BT_TX</code> 时主动弹出交叉提示、检测到驱动线圈 MOS 栅极缺少下拉或负载缺少续流管、或高阻 ADC 网络未缓冲），能挽救海量初学者的第一块主板。
        </p>
      </DevInsightCallout>
    </div>
  );
};
