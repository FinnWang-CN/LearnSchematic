import React from 'react';
import { SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { DigitalLogicAndAdcLab } from '../components/diagrams/DigitalLogicAndAdcLab';
import { ShiftReg74hc595Svg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex71AdcVrefSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module7DigitalLogic: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 07 · 数字逻辑门、时序寄存器、ADC/DAC 与存储器"
        title="从布尔代数与 74HC595 时序扩展到 ADC/DAC 模数桥梁"
        subtitle="掌握二进制补码与逻辑门真值表、常见组合/时序芯片、74HC595 3线扩 IO 原理、SAR/Σ-Δ ADC 对比、奈奎斯特采样与半导体存储器分类。"
        sources={['Scherz Ch.12.1 - 12.12', 'All About Circuits']}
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.1 二进制补码、德摩根定律与逻辑门实验室（Scherz 12.1–12.2）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          芯片里没有十进制，只有十六进制（<code>0xFF = 255</code>）和<strong>二进制补码（Two&apos;s Complement：负数取反加 1，让减法直接用加法器硬件完成）</strong>。
          化简复杂逻辑门原理图时，最重要的两条是<strong>德摩根定律</strong>：<code>¬(A·B) = ¬A + ¬B</code>（与非门等价于负输入或门）与 <code>¬(A+B) = ¬A · ¬B</code>——这就是为什么原理图上有时会把与非门画成带两个小圆圈输入泡的或门，方便一眼看出低电平有效逻辑！
        </p>

        <DigitalLogicAndAdcLab />
      </section>

      {/* 7.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.2 组合逻辑高频芯片速查：MUX、译码器与比较器（Scherz 12.3）</h2>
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
      </section>

      {/* 7.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.3 时序电路核心：建立/保持时间、D 触发器与 74HC595（Scherz 12.6–12.8）</h2>
        <div className="p-3.5 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>小白秒懂“组合逻辑”vs“时序逻辑”：</strong>
          7.2 节的门电路、MUX 译码器都是<strong>组合逻辑</strong>（就像计算器按键，没有记忆，输入一变输出立刻跟着变）；而本节的触发器、计数器、移位寄存器是<strong>时序逻辑</strong>（自带记忆！只听时钟心跳 <code>CLK</code> 的“上升沿 ↑”或“下降沿 ↓”口令才动作，平时输入怎么晃动都稳如泰山）。
        </div>
        <ShiftReg74hc595Svg />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>建立时间 (Setup) 与保持时间 (Hold)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>D 触发器</strong>只在时钟 <code>CLK</code> 上升沿（符号上画一个小三角 <code>▷</code>）那一瞬间拍照锁存输入 <code>D</code>。就像用相机拍飞奔的运动员：快门按下前数据必须提前站稳（<strong>建立时间 t_su</strong>），按下后还得停留片刻（<strong>保持时间 t_h</strong>），否则拍糊产生亚稳态！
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.4 模数与数模转换：三大 ADC 架构、R-2R DAC 与量化例题（Scherz 12.10）</h2>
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
          vars={['R-2R 梯形 DAC：仅用 R 和 2R 两种阻值就能精确加权出 2^N 个模拟台阶电压', 'PWM + RC DAC：占空比 D × Vcc 经低通滤波后得平滑直流（权衡：截止频率低则纹波小但响应慢）']}
        />

        <WorkedExample
          number="7.1"
          title="STM32 12-bit ADC 原始整数读数换算成真实电压，并理解参考源的重要性"
          problem="某 STM32 单片机内置 12-bit ADC，参考电压脚 VREF+ 直接连到了存在 ±50mV 波动的 3.30V 主电源上。某次读取传感器通道寄存器得到整数值 Code = 2048，请问算出来的电压是多少？如果主电源突然跌落到 3.10V 会怎样？"
          diagram={<Ex71AdcVrefSvg />}
          steps={[
            '12-bit ADC 总共分成 2¹² = 4096 级（数值范围 0 ~ 4095）。',
            '在标准 VREF+ = 3.300V 下：每级最小分辨率 1 LSB = 3.300V / 4096 ≈ 0.806 mV。',
            '读数 2048 对应计算电压 = (2048 / 4095) × 3.300V ≈ 1.650 V。',
            '隐患暴露：如果真实输入是恒定的 1.650V，但此时电源因为电机启动跌到了 3.10V，ADC 会误以为输入占了满量程的 1.65 / 3.10 = 53.2%（读数飙升到 2179），计算结果虚高变成 1.756V，平白多出 106mV 误差！',
          ]}
          takeaway="精密模拟采集原理图上，VDDA / VREF+ 绝对不能随便直连脏数字 3.3V！至少经过磁珠 FB + 100nF/1µF 滤波，或使用独立 2.500V/3.000V 精密基准源芯片（如 TL431 / REF3030）。"
        />
      </section>

      {/* 7.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.5 存储器全家桶：SRAM / DRAM / NOR / NAND / EEPROM（Scherz 12.12）</h2>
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
        ]}
      />
    </div>
  );
};
