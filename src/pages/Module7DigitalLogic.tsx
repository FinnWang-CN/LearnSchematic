import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { DigitalLogicAndAdcLab } from '../components/diagrams/DigitalLogicAndAdcLab';
import { ShiftReg74hc595Svg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex71AdcVrefSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex71Decoder138Svg, Ex73PwmDacSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { SevenSegmentCommonSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Module7DigitalLogic: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 12 · 数字电路（Scherz 12.1–12.12）"
        title="第12章 数字电路：逻辑门、逻辑家族、触发器/计数器/三态总线、ADC/DAC、LCD 与存储器"
        subtitle="1:1 对齐第 12 章全部 12 节：从布尔代数、74HC138、74LS/HC/HCT 电平互连、D 触发器与 74HC595，到 7490 计数器、74HC245 三态总线、ADC/DAC、数码管/1602 LCD 与存储器。"
        sources={['Scherz Ch.12.1–12.12 数字电路', 'All About Circuits']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '12.1–12.2 进制补码与逻辑门' },
          { id: 'sec-2', label: '12.3 组合器件（MUX / 74HC138）' },
          { id: 'sec-3', label: '12.4–12.5 逻辑系列、去耦与测试' },
          { id: 'sec-4', label: '12.6 & 12.8 时序触发与 74HC595' },
          { id: 'sec-5', label: '12.7 计数器 IC（异步与同步分频）' },
          { id: 'sec-6', label: '12.9 三态缓冲器、锁存器与收发器' },
          { id: 'sec-7', label: '12.10 模拟/数字接口（ADC/DAC）' },
          { id: 'sec-8', label: '12.11 显示器件（数码管与 LCD）' },
          { id: 'sec-9', label: '12.12 存储器件（SRAM/Flash）' },
        ]}
      />

      {/* 12.1 - 12.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.1–12.2 进制换算、二进制补码、德摩根定律与逻辑门实验室（Scherz 12.1–12.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          数字芯片眼里每根铜线只有<strong>有电（1 / HIGH）</strong>或<strong>没电（0 / LOW）</strong>。每 4 根二进制线打包成一个<strong>十六进制（Hex，0–9 与 A–F）</strong>（<code>1111 = 0xF = 15</code>，<code>1111_1111 = 0xFF = 255</code>）；负数采用<strong>二进制补码（按位取反再加 1）</strong>。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              德摩根定律（读懂芯片脚上的小圆圈“取反气泡”）
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              两条核心等式：<code>¬(A·B) = ¬A + ¬B</code> 与 <code>¬(A+B) = ¬A · ¬B</code>。看到引脚外画小圆圈 <code>○</code> 或文字带前缀 <code>/CS</code>、<code>nRST</code>，代表该引脚是<strong>低电平有效（0V 才激活）</strong>！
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
              <li>• 16 bit：2¹⁶ = 65,536（常见定时器与寄存器位宽）</li>
            </ul>
          </div>
        </div>

        <DigitalLogicAndAdcLab />
      </section>

      {/* 12.3 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.3 组合器件：MUX 多路复用器、译码器、编码器与加法器（Scherz 12.3）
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
                ['多路复用器 MUX (74HC4051)', '3 根地址线从 8 路模拟/数字通道选 1 路接通公共端', 'MCU 只有 1 个 ADC 引脚却要轮流采集 8 路温度！'],
                ['3-8 译码器 (74HC138)', '输入 3 位二进制 (0~7)，对应那 1 根输出脚变低', '用 3 根 IO 扩展生成 8 路 SPI 片选信号 (CS0~CS7)。'],
                ['优先编码器 (74HC148)', '把 8 路按键/中断请求压缩成 3 位二进制编号', '节省外部中断输入引脚。'],
                ['半加器 / 全加器 (XOR + AND)', '异或算本位和，与门算进位 Carry', 'CPU 内部 ALU 算术运算器的最底层积木。'],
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
          number="12.1"
          title="引脚不够用怎么办？用 74HC138 3-8 译码器拿 3 个 IO 控制 8 路 SPI 从机片选"
          problem="主板要外挂 8 个 SPI 从机，只剩 3 个 GPIO 接 74HC138 地址输入 A2、A1、A0。程序想单独选中第 6 颗从机（Y5 变 0V），三个脚输出什么电平？"
          diagram={<Ex71Decoder138Svg />}
          steps={[
            '把输出序号 5 写成 3 位二进制数：5 = 4 + 0 + 1 = (1 0 1)₂ ⇒ A2 = 1 (3.3V)、A1 = 0 (0V)、A0 = 1 (3.3V)。',
            '确保使能脚（G1=VCC, /G2A=/G2B=GND）有效：74HC138 瞬间只把 Y5 拉低，其余全保持高电平，完美防多从机抢线！',
          ]}
          takeaway="组合逻辑没有记忆，输入地址一变输出立刻唯一切换。"
        />
      </section>

      {/* 12.4 - 12.5 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.4–12.5 逻辑器件系列互连、电源去耦与逻辑 IC 测试（Scherz 12.4–12.5）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">74 系列与 4000 系列家族互连与供电速查（12.4–12.5）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">系列代号</th>
                <th className="py-1.5 pr-3">工艺与电压范围</th>
                <th className="py-1.5">混搭互连陷阱与测试要点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['74LS / 74F (TTL)', '双极型，严格 5V ± 5%', '高电平输出 VOH 最低仅约 2.4–3.4V；静态耗电远高于 CMOS！'],
                ['74HC / 74AC (CMOS)', '2V–6V（常见 3.3V 或 5V）', '5V 下输入高门槛 V_IH ≥ 3.5V！若拿老式 74LS 2.4V 去推 74HC 往往认不出高电平！'],
                ['74HCT / 74ACT', '专门兼容 TTL 门槛的 CMOS', '5V 供电下输入门槛降回 ≥ 2.0V，直接完美充当 3.3V MCU / 74LS → 5V 电平桥梁！'],
                ['CD4000B (老经典 CMOS)', '超宽压 3V–15V，速度慢', '静态功耗微瓦级；所有未用的输入引脚必须接 VDD 或 GND 禁悬空！'],
              ].map(([fam, v, tip]) => (
                <tr key={fam} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-semibold">{fam}</td>
                  <td className="py-2 pr-3 font-mono-tech">{v}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[11px] mt-2" style={{ color: 'var(--text-secondary)' }}>
            <strong>12.5 测试规则：</strong>每颗数字芯片 VCC–GND 旁必配 <code>100nF</code> 陶瓷去耦电容吸收切换电流尖峰；排障时可用<strong>逻辑笔</strong>直接戳引脚亮红(1)/绿(0)/闪(脉冲)一眼判断死活！
          </p>
        </div>
      </section>

      {/* 12.6 & 12.8 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.6 &amp; 12.8 时序逻辑电路、触发器与 74HC595 移位寄存器（Scherz 12.6 &amp; 12.8）
        </h2>
        <div className="p-3.5 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>时序逻辑与组合逻辑区别：</strong>
          触发器、计数器与移位寄存器自带“记忆”，只在时钟 <code>CLK</code> 上升沿/下降沿才拍照更新输出，其余时间输入晃动也稳如泰山。
        </div>
        <ShiftReg74hc595Svg />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>建立/保持时间与二分频 (12.6)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>D 触发器</strong>在时钟沿前必须提前站稳（建立时间 <code>t_su</code>）、沿后保持片刻（保持时间 <code>t_h</code>），否则产生亚稳态。把 <code>/Q</code> 接回 <code>D</code> 瞬间做成硬件<strong>二分频器</strong>！
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>74HC595 三线扩百口实战 (12.8)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <code>SER (14)</code> 喂数据、<code>SRCLK (11)</code> 逐位推入、<code>RCLK (12)</code> 一次拉高同步更新 QA~QH 无闪烁、<code>QH&apos; (9)</code> 级联下一片！注意 <code>/OE (13)</code> 必须接地、<code>/SRCLR (10)</code> 必须接 VCC。
            </p>
          </div>
        </div>
      </section>

      {/* 12.7 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.7 计数器 IC：异步纹波分频与同步级联（Scherz 12.7）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>异步纹波计数器</strong>前级输出 Q 推后级 CLK，结构极简但高位有累计延迟；<strong>同步计数器</strong>全芯片共享同一个 CLK 同拍翻转无毛刺，靠进位 <code>TC / RCO</code> 多位级联。公式：<span className="font-mono-tech">f_out = f_in / N</span>。
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">74 系列经典计数器 IC 对照表（已校正原书 7492 / 74160 印刷勘误）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">芯片型号</th>
                <th className="py-1.5 pr-3">架构类型</th>
                <th className="py-1.5 pr-3">计数模数 (MOD)</th>
                <th className="py-1.5">引脚功能与原理图接线细节</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['7490 (74LS90)', '异步纹波', 'MOD-2 + MOD-5 → MOD-10 (BCD)', '须将 Q0 接 Cp1；MR1/MR2 同高清零（禁悬空）；MS 置 9 优先于清零'],
                ['7492 (74LS92)', '异步纹波', 'MOD-2 + MOD-6 → MOD-12', '适合 12 小时/60 进制电子钟分频（注：原书误印为同步/MOD-8，实为异步 MOD-12）'],
                ['7493 (74LS93)', '异步纹波', 'MOD-2 + MOD-8 → MOD-16 (4 位)', 'Q0–Q3 对应 ÷2、÷4、÷8、÷16；MR1 与 MR2 相与控制清零'],
                ['74190 / 74191', '同步可逆', '十进制 BCD / 16 进制可逆', '单时钟 CLK + 方向 U/D（低加/高减），低有效 /CE，带 /RC 纹波与并行预置'],
                ['74192 / 74193', '同步可逆', '十进制 BCD / MOD-16 可逆', 'CpU 加、CpD 减双时钟分开（数一边另一脚保高）；/PL 拉低预置'],
                ['74160 / 74163', '同步高级联', 'BCD (160) / MOD-16 (163)', 'CEP 与 CET 同高才计数，同步清零；用 TC 串联下级使能实现真正全同步级联'],
              ].map(([m, t, mod, note]) => (
                <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-semibold">{m}</td>
                  <td className="py-2 pr-3">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{mod}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="12.2"
          title="把 50Hz / 60Hz 交流市电分频成精准 1Hz 秒脉冲（Scherz 12.7 书中例）"
          problem="不用单片机，只用计数器把市电变成 1Hz 秒脉冲。60Hz 与国内 50Hz 分别怎么分频？"
          steps={[
            '前端先经 12V 变压器 + 稳压管削波 + 施密特反相器整形成干净 50Hz/60Hz 方波。',
            '60Hz 方案：7492 的 MOD-6 段做 ÷6 得 10Hz → 再进 7490 MOD-10 做 ÷10 得 1 Hz！',
            '国内 50Hz 方案：第一级 7490 的 MOD-5 段做 ÷5 得 10Hz → 第二级 7490 MOD-10 做 ÷10 得 1 Hz！',
          ]}
          takeaway="清零/置位脚就算不用也必须接固定无效抑制电平，绝不能悬空！"
        />
      </section>

      {/* 12.9 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.9 三态缓冲器、锁存器与总线收发器（Scherz 12.9）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">多芯片共享一根数据总线的法宝：高阻态 Hi-Z（Scherz 12.9）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">代表型号</th>
                <th className="py-1.5 pr-3">类型与控制脚</th>
                <th className="py-1.5">核心原理与总线作用</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['74HC244 / 74HC240', '8 路单向三态缓冲器 (/OE 使能)', '/OE=0 时畅通透传且增强驱动电流；/OE=1 时输出彻底进入“高阻断开 (Hi-Z)”，绝不跟总线其他芯片短接打架！'],
                ['74HC245', '8 路双向总线收发器 (DIR + /OE)', 'DIR 决定数据从 A→B 还是 B→A；早期微机系统与彩屏并行总线的电平隔离/方向切换神器！'],
                ['74HC373 / 74HC573', '8 位透明锁存器 (LE + /OE)', 'LE 高电平时数据透传、一变低就把当时 8 位值死锁存住（74HC573 引脚排布左进右出最方便画 PCB）。'],
              ].map(([chip, tp, desc]) => (
                <tr key={chip} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{chip}</td>
                  <td className="py-2 pr-3 font-mono-tech">{tp}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 12.10 */}
      <section id="sec-7" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.10 模拟/数字接口：三大 ADC 架构、R-2R DAC 与量化例题（Scherz 12.10）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">ADC 架构</th>
                <th className="py-1.5 pr-3">精度与速度</th>
                <th className="py-1.5">原理与典型应用</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['SAR 逐次逼近型', '10~16 bit · kSPS~MSPS', '像二分猜数逐位逼近（STM32/Arduino 内置 ADC 主力！）'],
                ['Sigma-Delta (Σ-Δ)', '16~24 bit · 高精度', '极高过采样与噪声整形（电子秤 HX711、高精度万用表）'],
                ['Flash 并行比较型', '4~8 bit · 数 GSPS', '2ⁿ−1 颗比较器同时比对一步出数（高速数字示波器）'],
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
          title="ADC 分辨率与采样定理"
          formula="1 LSB = V_ref / 2^N   |   采样频率 f_s > 2 × f_max (工程常取 5~10 倍)"
          vars={['R-2R 梯形 DAC 只用 R 和 2R 两种阻值即可精确输出 2^N 个电压台阶']}
        />

        <WorkedExample
          number="12.3"
          title="STM32 12-bit ADC 原始整数换算成电压与参考源重要性"
          problem="12-bit ADC 参考 VREF+ 直接挂在 3.30V 主电源上，读得整数 Code = 2048，电压多少？电源瞬间跌到 3.10V 会怎样？"
          diagram={<Ex71AdcVrefSvg />}
          steps={[
            '12-bit 共 4096 级，VREF+ = 3.300V 下 1 LSB ≈ 0.806 mV；Code 2048 = (2048/4096) × 3.300V = 1.650 V。',
            '若 3.3V 主电源被电机拉垮跌到 3.10V，输入恒为 1.650V 却算出 1.756V，平白跳出 106mV 假波动！',
          ]}
          takeaway="精密采集 VDDA / VREF+ 必须过磁珠 + 电容滤波或使用独立 TL431 / REF3030 基准源！"
        />

        <WorkedExample
          number="12.4"
          title="没有 DAC 引脚？用 PWM + RC 造出 0.99V 模拟电压"
          problem="20kHz、占空比 D = 30% 的 3.3V PWM 接 R = 10kΩ 与 C = 100nF，求直流电压与残余纹波。"
          diagram={<Ex73PwmDacSvg />}
          steps={[
            'V_dc = 3.3V × 30% = 0.99 V；低通截止点 fc = 1/(2π × 10k × 100n) ≈ 159.2 Hz。',
            '残余纹波 ≈ 3.3 × 0.3 × 0.7 × 50µs / 1ms ≈ 35 mVpp（±17mV）；若要更干净可把 C 增大到 1µF。',
          ]}
          takeaway="10kΩ RC 输出只能喂给高阻抗运放跟随器或高阻控制口。"
        />
      </section>

      {/* 12.11 */}
      <section id="sec-8" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.11 显示器件：共阳/共阴数码管、动态扫描与 HD44780 LCD（Scherz 12.11）
        </h2>
        <SevenSegmentCommonSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>动态扫描省线诀窍（12.11.1）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              所有位数码管 <code>a–g</code> 并联成共享段线，只轮流切开各位公共端（刷新率 &gt; 60Hz 利用视觉暂留）。注意公共端电流是各段之和，<strong>位选脚必须加三极管驱动</strong>！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>为什么 LCD 必须用交流方波？（12.11.2）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              裸液晶加直流会电化学老化损坏！必须给背板 BP 加 25–200Hz 对称方波，段脚用 <strong>XOR 门</strong>控制：同相电压差=0 透明，反相=±V 变黑，净直流永远为 0V！
            </p>
          </div>
        </div>

        <WorkedExample
          number="12.5"
          title="4 位数码管省几根线？段限流电阻放在哪里？（Scherz 12.11.1）"
          problem="4 位七段数码管（不含小数点）：静态 vs 动态扫描各需几根线？5V 驱动红光（Vf=2V）每段 10mA，电阻放哪、选多大？"
          steps={[
            '静态 = 7 × 4 + 4 = 32 根；动态扫描 = 7 + 4 = 11 根，立省 21 根引脚！',
            '段限流电阻 = (5 − 2) / 0.010 = 300Ω（选 300/330Ω，必须每段各自独立串 1 颗，不能仅在公共端放 1 颗总电阻！）。',
          ]}
          takeaway="共阳配 74LS47（低有效/开路），共阴配 74HC4511（高有效），配反全部乱亮或熄火！"
        />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">1602/2004 字符屏 HD44780 引脚速查（Scherz 12.11.2）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">脚号 &amp; 名称</th>
                <th className="py-1.5 pr-3">作用</th>
                <th className="py-1.5">新手高频踩坑点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['1 VSS / 2 VDD', 'GND / +5V 供电', '反接瞬间烧黑控制芯'],
                ['3 VEE (V0)', '对比度调节', '必接 5kΩ–10kΩ 电位器！悬空或硬接 5V 往往屏幕完全空白误以为坏了'],
                ['4 RS / 5 R/W / 6 E', '指令数据切换 / 读写 / 下降沿锁存', '只写不读时 R/W 直接接地省 1 个 IO；E 下降沿锁存字节'],
                ['7–14 D0–D7 & 15/16 A/K', '数据总线 / LED 背光', '省 IO 可切 4-bit 模式只接 D4–D7；定位指令 = 0x80 + DD RAM 地址（第 2 行起点 0x40）'],
              ].map(([p, f, trap]) => (
                <tr key={p} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-semibold">{p}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{f}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{trap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 12.12 */}
      <section id="sec-9" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          12.12 存储器件全家桶：SRAM / DRAM / EEPROM / Flash（Scherz 12.12）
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
                ['SRAM (静态内存)', '否 (易失)', '6 管锁存，极快无需刷新，作 MCU 运行内存与 CPU 缓存'],
                ['DRAM / DDR (动态内存)', '否 (易失)', '1 管 + 1 微电容存 1 bit，容量极大但须每隔几毫秒刷新充电'],
                ['EEPROM (如 AT24C02)', '是 (非易失)', '按单字节擦写百万次，I²C 两线存参数/校准值'],
                ['NOR Flash (如 W25Q128)', '是 (非易失)', '随机快读支持片内直接运行 (XIP)，SPI 口存字库图片固件（注意 128Mbit = 16MB！）'],
                ['NAND / eMMC / SD卡', '是 (非易失)', '按页块读写达 GB–TB 级，存放操作系统与大文件日志'],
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
            a: '是的！/OE（Pin 13）低电平有效，悬空或飘高会进高阻态彻底关闭。不用 PWM 调亮度时务必在原理图连到 GND。',
          },
          {
            q: '8-bit 与 12-bit ADC 只差 4 个比特，精度差很多吗？',
            a: '差 16 倍！8-bit 仅 256 级（3.3V 下每格 12.9mV）；12-bit 有 4096 级（每格 0.81mV），细腻度天壤之别。',
          },
          {
            q: '为什么不能用 74HC595 直接点亮 8 颗大功率 100mA LED？',
            a: '74HC595 整颗芯片总 VCC/GND 电流上限仅 70mA！推大电流请改 TPIC6B595 或后接 ULN2803 达林顿阵列。',
          },
          {
            q: 'W25Q128 标“128Mbit” Flash，为什么电脑格式化只有 16MB？',
            a: '小写 bit 与大写 Byte（1 Byte = 8 bits）之差：128 Mbit ÷ 8 = 16 MByte！画原理图 BOM 选型必除 8 核对！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          数字逻辑 ERC 应重点检查低有效控制脚（<code>/OE</code>、<code>/SRCLR</code>、<code>/MR</code>）是否悬空、未用 CMOS 输入是否直连固定电平，以及 74LS 与 74HC 混搭电平警告。
        </p>
      </DevInsightCallout>
    </div>
  );
};
