import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { DigitalLogicAndAdcLab } from '../components/diagrams/DigitalLogicAndAdcLab';
import { ShiftReg74hc595Svg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex71AdcVrefSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex71Decoder138Svg, Ex73PwmDacSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';

export const Module7DigitalLogic: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 07 · 数字逻辑门、时序寄存器、ADC/DAC 与存储器"
        title="从布尔代数与 74HC595 时序扩展到 ADC/DAC 模数桥梁"
        subtitle="手把手入门二进制与十六进制、看懂组合与时序逻辑区别、用 74HC138 和 74HC595 解决 MCU 引脚不够用，并精通 ADC 精度换算、PWM DAC 与存储器选型。"
        sources={['Scherz Ch.12.1–12.12', 'All About Circuits']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '7.1 进制补码、布尔代数与逻辑门' },
          { id: 'sec-2', label: '7.2 组合逻辑高频芯片' },
          { id: 'sec-3', label: '7.3 时序触发器与 74HC595' },
          { id: 'sec-4', label: '7.4 ADC/DAC 架构与计算例题' },
          { id: 'sec-5', label: '7.5 存储器 SRAM/DRAM/Flash' },
        ]}
      />

      {/* 7.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          7.1 进制换算、二进制补码、德摩根定律与逻辑门实验室（Scherz 12.1–12.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          数字芯片眼里没有“0~9”十进制，每根铜线只有<strong>有电（1 / HIGH）</strong>或<strong>没电（0 / LOW）</strong>两种状态。
          因为一长串 <code>10101100</code> 人类实在看花眼，工程师约定每 4 根二进制线打包成一个<strong>十六进制（Hex，用 0–9 和 A–F 表示）</strong>，例如 <code>1111 = 0xF = 15</code>，<code>1111_1111 = 0xFF = 255</code>。负数则采用<strong>二进制补码（Two&apos;s Complement：正数按位取反再加 1）</strong>，让硬件只靠加法器就能同时算减法！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              德摩根定律（读懂芯片脚上的小圆圈“取反气泡”）
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              两条核心等式：<code>¬(A·B) = ¬A + ¬B</code>（与非门等价于负输入或门）与 <code>¬(A+B) = ¬A · ¬B</code>。看到原理图里器件引脚外画着一个小圆圈 <code>○</code> 或文字上方带横线 <code>/CS</code>、<code>nRST</code>，代表该引脚是<strong>低电平有效（0V 才激活工作）</strong>！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              0x / 0b 前缀与常见位宽容量速记
            </div>
            <ul className="space-y-1 font-mono-tech" style={{ color: 'var(--text-secondary)' }}>
              <li>• 4 bit (半字节)：2⁴ = 16 种状态 (0x0 ~ 0xF)</li>
              <li>• 8 bit (1 Byte 字节)：2⁸ = 256 种状态 (0x00 ~ 0xFF)</li>
              <li>• 10 bit / 12 bit ADC：2¹⁰ = 1024 / 2¹² = 4096 级</li>
              <li>• 16 bit：2¹⁶ = 65,536（常见定时器与工业寄存器位宽）</li>
            </ul>
          </div>
        </div>

        <DigitalLogicAndAdcLab />
      </section>

      {/* 7.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          7.2 组合逻辑高频芯片速查：MUX、译码器与比较器（Scherz 12.3）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">芯片类型 (代表型号)</th>
                <th className="py-1.5 pr-3">核心原理</th>
                <th className="py-1.5">原理图实战用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['多路复用器 MUX (74HC4051)', '3 根地址线从 8 路模拟/数字通道中选 1 路接通公共端', '单片机只有 1 个 ADC 引脚却要轮流采集 8 路温度传感器！'],
                ['3-8 译码器 (74HC138)', '输入 3 位二进制 (0~7)，对应的那 1 根输出脚立刻变低', '用 3 根 MCU IO 扩展生成 8 路 SPI 片选信号 (CS0~CS7)。'],
                ['优先编码器 (74HC148)', '把 8 路按键/中断请求压缩成 3 位二进制编号输出', '节省外部中断输入引脚。'],
                ['半加器 / 全加器 (XOR + AND)', '用异或门算本位和，用与门算进位 Carry', 'CPU 内部 ALU 算术运算器的最底层积木。'],
              ].map(([n, p, app]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{p}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="7.1"
          title="引脚不够用怎么办？用 74HC138 3-8 译码器拿 3 个 IO 控制 8 路 SPI 从机片选"
          problem="你的主板要外挂 8 个 SPI 存储芯片/传感器，但单片机只剩下 3 个闲置 GPIO（分别接 74HC138 的地址输入 A2、A1、A0）。某时刻程序想单独选中第 6 颗从机（对应 Y5 引脚变低电平 0V，其余全为高电平 3.3V），单片机这三个脚该输出什么电平？"
          diagram={<Ex71Decoder138Svg />}
          steps={[
            '把输出序号 5 写成 3 位二进制数：5 = 4 + 0 + 1 = (1 0 1)₂。',
            '对应设置地址线：A2 = 1 (3.3V)、A1 = 0 (0V)、A0 = 1 (3.3V)。',
            '确保使能脚（G1=VCC, /G2A=/G2B=GND）处于激活状态：74HC138 瞬间只把 Y5 拉到 0V，其余 Y0~Y4、Y6~Y7 全保持 3.3V 高电平，完美防止多个 SPI 从机同时抢线！',
          ]}
          takeaway="这就是组合逻辑的魅力——输入组合一变，输出立刻唯一对应切换，广泛用于主板地址译码与多设备片选！"
        />
      </section>

      {/* 7.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          7.3 时序电路核心：建立/保持时间、D 触发器与 74HC595（Scherz 12.6–12.8）
        </h2>
        <div className="p-3.5 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>小白秒懂“组合逻辑”vs“时序逻辑”：</strong>
          7.2 节的门电路、MUX 译码器都是<strong>组合逻辑</strong>（就像计算器按键，没有记忆，输入一变输出立刻跟着变）；而本节的触发器、计数器、移位寄存器是<strong>时序逻辑</strong>（自带记忆！只听时钟心跳 <code>CLK</code> 的“上升沿 ↑”或“下降沿 ↓”口令才动作，平时输入怎么晃动都稳如泰山）。
        </div>
        <ShiftReg74hc595Svg />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>建立时间 (Setup)、保持时间 (Hold) 与二分频</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>D 触发器</strong>只在时钟 <code>CLK</code> 上升沿（符号上画一个小三角 <code>▷</code>）那一瞬间拍照锁存输入 <code>D</code>。就像用相机拍飞奔的运动员：快门按下前数据必须提前站稳（<strong>建立时间 t_su</strong>），按下后还得停留片刻（<strong>保持时间 t_h</strong>），否则拍糊产生亚稳态！<br />
              <strong>经典小技巧：</strong>把 D 触发器的反相输出 <code>/Q</code> 直接连回输入 <code>D</code>，每来一次时钟上升沿输出就翻转一次——瞬间做成一台硬件<strong>二分频器</strong>！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>74HC595 串入并出 3 线扩 8/16/32 口实战 (12.8)</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><code>SER (Pin 14)</code>：串行数据输入；<code>SRCLK (Pin 11)</code>：移位时钟（每来一个上升沿推进 1 bit）。</li>
              <li><code>RCLK (Pin 12)</code>：锁存时钟（8 位全推完后拉高一下，QA~QH 8 个脚同步无闪烁更新输出！）。</li>
              <li><code>QH&apos; (Pin 9)</code>：溢出级联脚！直接连到下一颗 595 的 <code>SER</code>，只用 3 根 MCU 线就能无限串联控制上百颗灯！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          7.4 模数与数模转换：三大 ADC 架构、R-2R DAC 与量化例题（Scherz 12.10）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">ADC 架构</th>
                <th className="py-1.5 pr-3">典型精度与速度</th>
                <th className="py-1.5">工作原理与典型应用</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['SAR 逐次逼近型', '10~16 bit · 几百 kSPS~数 MSPS', '像二分猜数字一样逐位比较逼近（STM32/Arduino 内置 ADC 几乎全是它！）。'],
                ['Sigma-Delta (Σ-Δ)', '16~24 bit · 几十 SPS~几十 kSPS', '靠极高过采样与数字噪声整形换取惊人精度（电子秤 HX711、高精度万用表）。'],
                ['Flash 并行比较型', '4~8 bit · 数 GSPS (超高速!)', '用 2ⁿ−1 颗比较器同时比对一步出结果（数字示波器、高速雷达）。'],
              ].map(([n, sp, d]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3 font-mono-tech">{sp}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FormulaBox
          title="ADC 采样与 R-2R / PWM DAC 关键公式"
          formula="1 LSB = V_ref / 2^N   |   采样定理：f_s > 2 × f_max (工程常取 5~10 倍)"
          vars={[
            'R-2R 梯形 DAC：仅用 R 和 2R 两种阻值就能精确加权出 2^N 个模拟台阶电压',
            'PWM + RC DAC：占空比 D × Vcc 经低通滤波后得平滑直流（权衡：截止频率低则纹波小但响应慢）',
          ]}
        />

        <WorkedExample
          number="7.2"
          title="STM32 12-bit ADC 原始整数读数换算成真实电压，并理解参考源的重要性"
          problem="某 STM32 单片机内置 12-bit ADC，参考电压脚 VREF+ 直接连到了存在 ±50mV 波动的 3.30V 主电源上。某次读取传感器通道寄存器得到整数值 Code = 2048，请问算出来的电压是多少？如果主电源突然跌落到 3.10V 会怎样？"
          diagram={<Ex71AdcVrefSvg />}
          steps={[
            '12-bit ADC 总共分成 2¹² = 4096 级（数值范围 0 ~ 4095）。',
            '在标准 VREF+ = 3.300V 下：每级最小分辨率 1 LSB = 3.300V / 4096 ≈ 0.806 mV。',
            '读数 2048 对应计算电压 = (2048 / 4096) × 3.300V = 1.650 V（换算公式：V = Code × V_ref / 2¹²）。',
            '隐患暴露：如果真实输入是恒定的 1.650V，但此时电源因为电机启动跌到了 3.10V，ADC 会误以为输入占了满量程的 1.65 / 3.10 = 53.2%（读数飙升到 2180），程序仍按 3.3V 换算就变成 2180 / 4096 × 3.3V ≈ 1.756V，平白多出 106mV 误差！',
          ]}
          takeaway="精密模拟采集原理图上，VDDA / VREF+ 绝对不能随便直连脏数字 3.3V！至少经过磁珠 FB + 100nF/1µF 滤波，或使用独立 2.500V/3.000V 精密基准源芯片（如 TL431 / REF3030）。"
        />

        <WorkedExample
          number="7.3"
          title="没有 DAC 引脚？用 PWM + 2 颗无源元件造出 0.99V 模拟电压！"
          problem="许多低成本单片机根本没有专用 DAC 引脚，需要给风扇/背光驱动芯片输出一个平滑的 0~3.3V 模拟调速电压。如果 MCU 输出 20kHz、占空比 D = 30% 的 3.3V PWM 方波，后级接 R = 10kΩ 与 C = 100nF 一阶低通滤波器，能得到多少伏直流？纹波大吗？"
          diagram={<Ex73PwmDacSvg />}
          steps={[
            '计算输出直流平均值：V_dc = Vcc × D = 3.3V × 30% = 0.99 V。',
            '核算低通滤波截止频率：fc = 1 / (2π · R · C) = 1 / (2 × 3.1416 × 10kΩ × 100nF) ≈ 159.2 Hz。',
            '估算残余纹波：因为 PWM 基频 20kHz 远高于 159Hz，纹波峰峰值 ≈ Vcc × D × (1−D) × T / (R·C) = 3.3 × 0.3 × 0.7 × 50µs / 1ms ≈ 35 mVpp（约 ±17mV，只占 0.99V 的 3.5%）。若需要更干净，可把 C 加大到 1µF（纹波降到 ≈3.5mVpp，但响应变慢 10 倍）或再串一级 RC。',
          ]}
          takeaway="因为 RC 滤波器内阻是 10kΩ，这个 PWM DAC 只适合送给高阻抗控制端或接运放电压跟随器，依然遵循第 1 章不直接带重载的铁律！"
        />
      </section>

      {/* 7.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          7.5 存储器全家桶：SRAM / DRAM / NOR / NAND / EEPROM（Scherz 12.12）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">存储器类型</th>
                <th className="py-1.5 pr-3">掉电保存？</th>
                <th className="py-1.5">底层结构与典型用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['SRAM (静态内存)', '否 (易失)', '6 颗晶体管构成锁存器，速度极快无需刷新，用作 MCU 内存和 CPU 高速缓存。'],
                ['DRAM / DDR (动态内存)', '否 (易失)', '1 管 + 1 微小电容存 1 bit，容量极大但必须每几毫秒刷新充电，用于电脑/Linux 内存条。'],
                ['EEPROM (如 AT24C02)', '是 (非易失)', '支持按单个字节擦写（寿命 100 万次），I²C 接口用来存用户配置参数、校准值。'],
                ['NOR Flash (如 W25Q128)', '是 (非易失)', '支持随机快速读取甚至芯片内直接运行代码 (XIP)，常接在 SPI 口存程序或字库图片。'],
                ['NAND Flash / eMMC / SD卡', '是 (非易失)', '按块/页读写，容量达数 GB 至 TB 级，存放操作系统、音视频与海量日志。'],
              ].map(([t, nv, u]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{nv}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>小白单片机项目外挂存储怎么选？</strong>
          只需存几十字节开关机状态/校准值 → 选 <strong>AT24C02 (I²C EEPROM，两根线极简)</strong>；需要存几 MB 彩屏字体、开机 Logo、语音包 → 选 <strong>W25Q64/W25Q128 (SPI NOR Flash，仅几毛钱一颗)</strong>；需要存几百 MB CSV 日志或音视频且方便电脑读取 → 焊一个 <strong>TF (MicroSD) 卡座</strong>！
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '74HC595 的 /OE 引脚如果不小心悬空了，输出 LED 会不亮吗？',
            a: '是的！/OE（Pin 13）是低电平有效的输出使能脚。如果悬空或被拉高，QA~QH 会全部进入高阻态彻底关闭。不用 PWM 调亮度时务必在原理图里把它明确接到 GND。',
          },
          {
            q: '8-bit 与 12-bit ADC 看起来只差 4 个比特，精度差很多吗？',
            a: '差 16 倍！8-bit 只有 256 个台阶（3.3V 下每步粗糙到 12.9mV）；而 12-bit 有 4096 个台阶（每步精细到 0.81mV），对于测温度或压力传感器来说质感天壤之别。',
          },
          {
            q: '为什么不能用 74HC595 去直接点亮 8 颗大功率 100mA LED 灯珠？',
            a: '单个 74HC595 引脚只能安全流出 6~20mA，整颗芯片总 VCC/GND 电流上限只有 70mA！如果 8 个口全亮大电流直接烧坏芯片！要直接推 100mA+ 负载请换用带内置大功率 MOSFET 的替代品 TPIC6B595，或在 74HC595 后加 ULN2803 达林顿阵列。',
          },
          {
            q: '什么叫“混叠（Aliasing）”？为什么 ADC 前面经常放一颗低通滤波器？',
            a: '看电影里快速旋转的车轮有时看起来在倒转，这就是采样频率不够导致的“混叠假象”。根据奈奎斯特采样定理，如果传感器线里混进了高于采样率一半的高频干扰，ADC 采样后它们会变成无法消除的虚假低频漂移！所以 ADC 脚前放一颗抗混叠 RC 低通滤波器非常关键。',
          },
          {
            q: 'W25Q128 叫“128Mbit” Flash，为什么插上去电脑格式化容量只有 16MB？',
            a: '注意大小写 b！存储芯片厂商习惯用小写的 bit（比特）标称，而文件系统用大写的 Byte（字节，1 Byte = 8 bits）。128 Mbit ÷ 8 = 16 MByte！画原理图选型时务必除以 8 核对！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图软件里对存储器和逻辑芯片做 ERC 时，最常漏掉的是低电平有效控制脚（<code>/OE</code>、<code>/SRCLR</code>、<code>/WP</code>、<code>/HOLD</code>）：如果发现带有上划线/前缀 <code>/</code> 的输入脚悬空未连接，软件应在交付打板前重点弹出提醒！
        </p>
      </DevInsightCallout>
    </div>
  );
};
