import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';
import { BuckBoostTopologySvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex61LinearPowerChainSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex62Lm317AdjSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { BatterySeriesParallelSvg, FusePlacementSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Module6OscillatorsPower: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 06 · 555 定时器、晶振与线性/开关电源"
        title="振荡器条件、NE555 全引脚、皮尔斯晶振与电源全链设计"
        subtitle="从小白认识方波周期与占空比开始，手算 1Hz NE555 闪灯与皮尔斯晶振 22pF，对比 LDO 与 Buck 效率发热差异，从零走完 220V→5V 线性电源全链。"
        sources={['Scherz Ch.3 电池/变压器/保险丝', 'Scherz Ch.10 振荡器与定时器', 'Scherz Ch.11 稳压器与电源']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '6.1 自激振荡与巴克豪森准则' },
          { id: 'sec-2', label: '6.2 NE555 全引脚与实验' },
          { id: 'sec-3', label: '6.3 皮尔斯晶振电路详析' },
          { id: 'sec-4', label: '6.4 线性电源全链设计例题' },
          { id: 'sec-5', label: '6.5 Buck/Boost 开关电源拓扑' },
          { id: 'sec-6', label: '6.6 电池化学体系、C 倍率与串并联' },
          { id: 'sec-7', label: '6.7 变压器原理、阻抗匹配与保险丝保护' },
        ]}
      />

      {/* 6.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.1 为什么电路能凭空产生正弦波/方波？巴克豪森准则（Scherz 10.1–10.5）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          把麦克风对准音响就会产生刺耳的啸叫——这就是<strong>正反馈自激振荡</strong>。电路通电瞬间电源内部天生带有微伏级热噪声，其中正好某个频率的微小波动被“选频网络 + 放大器”一圈一圈助推滚雪球，最终稳稳输出连续波形。Scherz 第 10 章总结了振荡器起振必须同时满足的<strong>巴克豪森准则</strong>：
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>条件 1：环路总增益 |A · β| ≥ 1</div>
            <p style={{ color: 'var(--text-secondary)' }}>信号在选频网络里损失的能量，必须被放大器完全补回来甚至略大一点（否则越震越小直到停振）。</p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>条件 2：环路总相移 = 0° 或 360°</div>
            <p style={{ color: 'var(--text-secondary)' }}>返回来叠加在输入端的信号必须与原信号“同相助推”（比如反相放大器天生相移 180°，再加三级 RC 或晶体相移 180° 就凑够 360°）。</p>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">四大类常见振荡器精度、波形与适用场景对比</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">振荡器类型</th>
                <th className="py-1.5 pr-3">输出波形</th>
                <th className="py-1.5 pr-3">频率精度与温漂</th>
                <th className="py-1.5">典型应用场景</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['RC 弛张 / NE555', '方波 / 三角波', '一般 (±2%~5%，受电容温漂影响)', 'LED 闪烁、PWM 电机调速、蜂鸣器发声、毫秒/秒级延时'],
                ['文氏电桥 (Wien Bridge)', '极纯净正弦波', '中等 (±1%)', '实验室音频信号发生器、电桥正弦激励源'],
                ['LC 谐振 (哈特莱/考毕兹)', '高频正弦波', '较高 (±0.1%，数百 kHz~GHz)', '无线电射频本振、无线充电发射端、感应金属探测器'],
                ['石英晶振 (Crystal)', '极精准方波/正弦', '惊人 (±10~50 ppm! 一天仅差1秒)', '单片机主时钟、RTC 电子表 32.768kHz、USB/串口通信同步'],
              ].map(([t, w, acc, app]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3">{w}</td>
                  <td className="py-2 pr-3 font-mono-tech">{acc}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.2 经典神片 NE555：8 个引脚定义与单稳态/无稳态应用（Scherz 10.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          NE555 内部用 3 颗 5kΩ 电阻切出 <code>1/3 Vcc</code> 与 <code>2/3 Vcc</code> 门槛，支持宽至 <code>4.5V~16V</code> 供电且输出脚（Pin 3）能直接拉灌高达 <code>200mA</code> 电流！
          <strong>先认准方波的两个核心词：</strong>方波完整闪一次的时间叫<strong>周期 T</strong>，1 秒闪几次叫<strong>频率 f = 1/T</strong>，而高电平亮起时间占整圈的比例叫<strong>占空比（Duty = t_high / T）</strong>——例如占空比 20% 就是亮 20% 时间、灭 80% 时间。背熟它的 8 个引脚，看到任何 555 原理图都不怵：
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">脚号</th>
                <th className="py-1.5 pr-3">英文标识</th>
                <th className="py-1.5">核心作用与原理图常见接法</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['1', 'GND', '芯片电源负极参考地。'],
                ['2', 'TRIG (触发)', '低电平有效（电压跌破 1/3 Vcc 时触发输出变高！）。'],
                ['3', 'OUT (输出)', '推挽强输出脚（±200mA，可直接推小继电器或大 LED）。'],
                ['4', 'RESET (复位)', '低电平强制复位输出变低；不用时必须接 VCC 防悬空误复位！'],
                ['5', 'CTRL (控制)', '直接挂 2/3 Vcc 基准点；不调压时必接一颗 10nF 电容到 GND 抗干扰！'],
                ['6', 'THRES (阈值)', '电压冲过 2/3 Vcc 时让输出翻转回低电平。'],
                ['7', 'DISCH (放电)', '内部开漏三极管集电极，在输出变低时导通把定时电容对地放光。'],
                ['8', 'VCC', '正电源输入（4.5V–16V；低功耗 CMOS 版 LMC555 可低至 1.5V）。'],
              ].map(([p, name, desc]) => (
                <tr key={p} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-1.5 pr-3 font-bold" style={{ color: 'var(--accent-cobalt)' }}>Pin {p}</td>
                  <td className="py-1.5 pr-3 font-semibold">{name}</td>
                  <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FormulaBox
          title="NE555 无稳态（连续方波）与单稳态（定时延时）计算公式"
          formula="t_high = 0.693·(R1 + R2)·C  |  t_low = 0.693·R2·C  |  f = 1.44 / ((R1 + 2R2)·C)"
          vars={[
            '常规无稳态电路中充电走 R1+R2、放电只走 R2，因此占空比一定 > 50%',
            '单稳态定时模式（楼道延迟灯）：T = 1.1 × R × C',
          ]}
        />

        <Timer555AndPowerLab />

        <WorkedExample
          number="6.1"
          title="手算设计一颗 1Hz（每秒闪一次）的 NE555 LED 呼吸警示灯"
          problem="手里有一颗 C = 10µF 电容和 R1 = 10kΩ 电阻，想用 NE555 做出约 1Hz（周期 1.0 秒）的闪灯频率且占空比尽量接近 50%。求 R2 的标准阻值以及真实亮灭时间！"
          steps={[
            '反推目标 R2：因为 f ≈ 1Hz，令 (R1 + 2·R2) × C ≈ 1.44。代入 C = 10×10⁻⁶ F 得 R1 + 2·R2 ≈ 144 kΩ。',
            '扣掉 R1 = 10kΩ 得 2·R2 ≈ 134 kΩ ⇒ R2 ≈ 67 kΩ，选用最接近的标准 E12/E24 值 R2 = 68kΩ！',
            '代入公式精确验算：t_high (亮) = 0.693 × (10k + 68k) × 10µF ≈ 0.54 秒；t_low (灭) = 0.693 × 68k × 10µF ≈ 0.47 秒。',
            '总周期 T = 0.54 + 0.47 = 1.01 秒（f ≈ 0.99 Hz），占空比 0.54 / 1.01 ≈ 53.5%，几乎对称！',
          ]}
          takeaway="想突破 50% 占空比下限，只要给 R2 并联一颗正向导通的 1N4148 二极管，充电抄近道只走 R1、放电走 R2，就能调出 1%~99% 任意占空比！"
        />
      </section>

      {/* 6.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.3 单片机的心脏：皮尔斯晶振（无源 vs 有源）与 22pF 计算（Scherz 10.6–10.7）
        </h2>
        <div className="technical-card p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 280 145" className="w-full h-auto">
              <rect x="20" y="25" width="75" height="95" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <text x="57" y="70" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">MCU</text>
              <text x="88" y="48" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">XTAL_IN</text>
              <text x="88" y="102" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">XTAL_OUT</text>

              <line x1="95" y1="45" x2="185" y2="45" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="95" y1="98" x2="185" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="185" y1="45" x2="185" y2="58" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="185" y1="85" x2="185" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
              <rect x="174" y="62" width="22" height="19" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
              <line x1="170" y1="58" x2="200" y2="58" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <line x1="170" y1="85" x2="200" y2="85" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="206" y="76" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">Y1 8MHz</text>

              <circle cx="135" cy="45" r="3" fill="var(--svg-wire)" />
              <line x1="135" y1="45" x2="135" y2="62" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="62" x2="144" y2="62" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="126" y1="67" x2="144" y2="67" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="135" y1="67" x2="135" y2="80" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="80" x2="144" y2="80" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="148" y="70" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C1 22pF</text>

              <circle cx="135" cy="98" r="3" fill="var(--svg-wire)" />
              <line x1="135" y1="98" x2="135" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="112" x2="144" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="126" y1="117" x2="144" y2="117" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="135" y1="117" x2="135" y2="130" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="126" y1="130" x2="144" y2="130" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="148" y="121" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C2 22pF</text>
            </svg>
          </div>
          <div className="md:col-span-7 text-xs space-y-2.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <p>
              <strong>两脚/四脚无源晶振（Crystal）vs 四脚有源晶振（Oscillator）：</strong><br />
              无源晶振内部只是一片需要外部反相放大器推动才能起振的石英晶片（配两颗 C0G 负载电容，有时还并联 1MΩ 偏置电阻）；而<strong>有源晶振</strong>自带电源 VCC 与内部振荡电路，通电就从单一输出脚稳定喷出方波（绝对不能接到有源晶振两端加 22pF！）。
            </p>
            <FormulaBox
              title="无源晶振负载电容匹配公式"
              formula="C1 = C2 ≈ 2 × (CL − C_stray)   (PCB 引脚杂散电容 C_stray 约 3~5pF)"
            />
            <p>
              例：晶振标称负载电容 <code>CL = 15pF</code>，PCB 杂散约 4pF ⇒ <code>C1 = C2 ≈ 2 × (15 − 4) = 22pF</code>。
              <strong className="ml-1">画板 3 条铁律：</strong>① 晶振与 22pF 紧贴 MCU 引脚；② 下方禁止走高频/大电流信号线；③ 外壳金属脚明确接地（4 脚 SMD 晶振常有 2 个 GND 屏蔽脚）。
            </p>
          </div>
        </div>
      </section>

      {/* 6.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.4 线性稳压器（LM317 / 7805 / LDO）与 220V→5V 电源全链设计（Scherz 11.1–11.7）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          线性稳压器家族包括固定三端（<code>7805/7812</code>，压差需 &gt;2V）、可调三端（<code>LM317</code>：<span className="font-mono-tech">Vout = 1.25(1 + R2/R1)</span>）与<strong>低压差 LDO（如 AMS1117 / RT9013 / ME6211，仅需 0.2V–1.1V 压差即可工作！）</strong>。它的本质就像一颗“自动实时调阻值的智能可变电阻”：输入多出来的电压全部变成热量耗散在自己身上！
        </p>

        <WorkedExample
          number="6.2"
          title="用可调经典神片 LM317 配出干净的 3.3V 输出"
          problem="手头只有一颗 LM317 可调线性稳压器和一堆常用电阻，需要把 5V~12V 直流电降成接近 3.3V。已知 LM317 在 OUT 和 ADJ 脚之间死死维持 1.25V 恒定基准压差，一般固定取 R1 = 240Ω。求 R2 应该选多大的标准电阻？"
          diagram={<Ex62Lm317AdjSvg />}
          steps={[
            '套用 LM317 输出公式：Vout ≈ 1.25V × (1 + R2 / R1)（忽略约 50µA 极小调整电流）。',
            '令目标 Vout = 3.3V，R1 = 240Ω：3.3 / 1.25 = 2.64 ⇒ R2 / 240Ω = 1.64 ⇒ R2 ≈ 393.6 Ω。',
            '选取最接近的标准 E24 电阻 R2 = 390Ω（此时实际输出 = 1.25 × (1 + 390/240) = 3.28 V，加上 ADJ 脚微弱电流刚好约 3.30V，稳稳落在 3.3V±1% 内！）。',
          ]}
          takeaway="LM317 最小负载电流约 5~10mA，R1 取 120Ω~240Ω 正好充当内置保底泄放电阻（如果 R1 选成 10kΩ，空载时输出电压就会飘高失控！）。"
        />

        <WorkedExample
          number="6.3"
          title="从零设计一台输出 5.0V / 0.5A 的 220V 线性稳压电源（Scherz 11.6–11.7）"
          problem="需要用 220V/50Hz 交流电通过“工频变压器 → 全波整流桥 → 滤波大电容 → 7805 稳压芯片”输出干净的 5V/0.5A 直流。请依次确定变压器次级电压、滤波电容最小值与 7805 散热需求！"
          diagram={<Ex61LinearPowerChainSvg />}
          steps={[
            '确定 7805 最低输入底线：7805 要求输入电压在任何纹波谷底都不能低于 7.2V（最小压差 2.2V）。',
            '选择变压器次级 RMS 电压：如果选 9V AC 变压器，整流峰值 Vp = 9 × 1.414 = 12.7V；减去全波整流桥两颗硅二极管压降 1.4V，空载直流峰值到达 11.3V（高于 7.2V 约 4.1V 余量）。',
            '计算所需最小滤波电容（允许最大纹波谷底跌落 ΔVpp ≤ 2.5V，全波整流频率 2f = 100Hz）：C ≥ I / (2·f·ΔVpp) = 0.5A / (100Hz × 2.5V) = 2000 µF！工程上选取标准 2200 µF / 25V 铝电解电容（且在 7805 紧邻输入输出端各并一颗 100nF 陶瓷电容防自激！）。',
            '核算 7805 最坏发热功耗：平均直流输入约 10V，压差 10V - 5V = 5V，P = 5V × 0.5A = 2.5W。必须给 TO-220 封装的 7805 拧上一块铝散热片！',
          ]}
          takeaway="如果选用 6V 变压器，峰值只有 8.5V − 1.4V = 7.1V，根本扛不住满载纹波直接掉稳压；而如果选 15V 变压器，7805 发热会飙升到 7W 以上！"
        />
      </section>

      {/* 6.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.5 高效开关电源三大拓扑、LDO vs Buck 对比与混合架构（Scherz 11.8）
        </h2>
        <BuckBoostTopologySvg />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>Buck 降压 (Vout = D·Vin)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              开关闭合时给电感充电并供向负载；开关断开时<strong>续流肖特基二极管（或同步下管 MOS）</strong>接力让电感继续放磁流向输出。效率 88%~96%，是 12V/24V 降 5V/3.3V 主力。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>Boost 升压 (Vout = Vin/(1−D))</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              开关闭合先把电感直接接地猛蓄磁能；开关瞬间断开时电感产生高反电动势，叠加输入电压一起推过二极管冲进输出大电容！可将 3.7V 锂电池升到 5V/12V（注意空载不能跑极限占空比防过压炸容）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>Buck-Boost / SEPIC 升降压</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              单节锂电池满电 4.2V、快没电时跌到 3.0V，想要始终稳稳输出 3.3V 给系统供电，就需要 Buck-Boost 拓扑自动在降压与升压之间无缝切换。
            </p>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">小白终极决策表：什么时候选 LDO，什么时候必须上 Buck 开关电源？</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">对比指标</th>
                <th className="py-1.5 pr-3">LDO 线性稳压 (如 AMS1117 / RT9013)</th>
                <th className="py-1.5">Buck 开关降压 (如 MP1584 / TPS5430)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['外围复杂度与成本', '极简！1 颗芯片 + 2 颗小电容（¥0.2）', '较复杂：需芯片 + 功率电感 + 续流管 + 自举电容'],
                ['输出电源纯净度', '极度纯净（几乎零高频纹波）', '存在 20~50mV 高频开关纹波与 EMI 辐射'],
                ['大压差/大电流发热', '极烫！(Vin − Vout) × Iout 全变成热量', '极凉快！内部靠电感搬运能量，效率常达 90%+'],
                ['选型黄金分界线', '5V→3.3V 且电流 <300mA、或给精密运放/ADC 供电', '压差 ≥3V 或电流 ≥0.5A（如 12V→3.3V 必选 Buck!）'],
              ].map(([k, ldo, buck]) => (
                <tr key={k} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{k}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{ldo}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{buck}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="6.4"
          title="12V 汽车电瓶降到 3.3V / 1A 给 ESP32 供电：LDO 为什么会瞬间烧烫？"
          problem="一台带屏幕的 ESP32 模块需要 3.3V / 1.0A（输出功率 3.3W）供电，前级是 12V 车载电源。分别计算使用 AMS1117-3.3 LDO 与使用 90% 效率 Buck 开关芯片的效率与发热量！"
          steps={[
            '若用 LDO 线性降压：输入电流等于输出电流 1.0A，输入总功率 = 12V × 1A = 12W。有效输出仅 3.3W，效率只有 3.3 / 12 = 27.5%！剩下 (12 − 3.3) × 1A = 8.7 W 全耗在 LDO 上直接烧毁！',
            '若用 90% 效率 Buck 降压：输出 3.3W 时输入总功率仅需 3.3W / 0.90 = 3.67W（12V 输入端仅吸取 0.31A！），芯片自身发热仅 3.67 − 3.3 = 0.37 W，温温地稳稳工作！',
          ]}
          takeaway="记死一条硬件铁律：12V / 24V 降 5V / 3.3V 只要电流超过 150mA，一律直接用 Buck 开关稳压，千万别拿 AMS1117 硬扛！"
        />

        <BookCallout source="Scherz 11.8 · 混合供电架构">
          <p>
            开关电源虽凉快省电，但存在几十毫伏的开关纹波。精密仪器或音频板最经典的供电架构是：<strong>12V 输入 → Buck 高效降压到 4.0V/5.0V（省掉 80% 热量）→ 后级再接一颗超低噪声 LDO 稳压到 3.3V</strong>，兼顾效率与极致纯净！
          </p>
        </BookCallout>
      </section>

      {/* 6.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.6 电池化学体系、容量 C 倍率与串并联法则（Scherz 3.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          便携设备离开插座后，全靠电池或超级电容撑腰。画电池供电原理图时最常忽略三件事：<strong>单体标称电压不同</strong>（1.2V 镍氢 4 节串联只有 4.8V，代替不了 6V 碱性电池）、<strong>电池有内阻</strong>（大电流瞬间会把端电压拉垮让单片机复位）、以及<strong>锂电池必须配备保护电路与专用限压充电芯片</strong>。
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见一次电池 / 二次电池 / 超级电容对比（Scherz 3.2.3–3.2.4）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">体系与分类</th>
                <th className="py-1.5 pr-3">单体标称电压</th>
                <th className="py-1.5 pr-3">充放电特性</th>
                <th className="py-1.5">实战选型与避坑要点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['碱性电池 (一次)', '1.5 V', '轻载续航长，重负载电压掉得快', '便宜通用；1A 大电流时 AA 碱性仅撑约 0.8 小时'],
                ['一次锂电池 (如 CR2032)', '3.0 V', '电压平坦，自放电极低（可存 ~10 年）', '最适合主板 RTC 实时时钟备份、烟雾报警器'],
                ['锂-二硫化铁 Li-FeS₂ (一次)', '1.5 V', '耐低温、重负载（1A 可用 ~2.1h）且更轻', '可直接替代高耗电设备里的 AA 碱性电池'],
                ['密封铅酸 SLA (二次)', '2 V/格 (6V/12V)', '恒压限压充电，月自放电仅 ~5%', '汽车/UPS 备用；绝不能亏电久放（会硫化报废）'],
                ['镍镉 NiCd (二次)', '1.2 V', '恒流充电（慢充 C/10），耐过充但有记忆效应', '正极活性物质耐大电流，含重金属镉已逐步淘汰'],
                ['镍氢 NiMH (二次)', '1.2 V', '能量密度比 NiCd 高 30–40%，记忆效应轻', 'AA 常见 2300mAh；充电需检测温度/ΔV 拐点停充'],
                ['锂离子 / 锂聚 Li-ion (二次)', '3.6–3.7 V (满电 4.2V)', '高能量密度、无记忆效应；1C 充电约 3 小时', '正极铝箔涂钴酸锂等、负极铜箔涂石墨；必须配保护板/BMS，禁止涓流浮充！'],
                ['超级电容 (EDLC)', '约 2.7 V / 5.5V 模组', '电压随电量线性跌落到 0，极速充放数万次', '自放电较大；适合短时掉电保存或与电池并联扛脉冲大电流'],
              ].map(([n, v, c, tip]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3 font-mono-tech">{v}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{c}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="technical-card p-5 space-y-2">
          <h3 className="font-semibold text-base">电池串联 vs 并联：电压和容量各自怎么变？（Scherz 3.2）</h3>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            原理图画电池符号时记住：<strong>长竖线代表正极（+），短粗线代表负极（−）</strong>。多节电池串联抬高总电压，并联叠加总容量。
          </p>
          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <BatterySeriesParallelSvg />
          </div>
        </div>

        <FormulaBox
          title="电池续航时间、C 倍率与内阻端电压公式（Scherz 3.2.5–3.2.6）"
          formula="t(h) ≈ 容量(mAh) / 负载电流(mA)   |   1C 电流(A) = 容量(Ah)   |   V_load = V_oc × R_load / (R_in + R_load)"
          vars={[
            'C 倍率：比如 1000mAh 电池以 2C 放电就是 2000mA（约 0.5h 放完）；以 0.2C 放电就是 200mA（约 5h 放完）',
            'V_oc 为开路电压，R_in 为电池内阻（新 AA 碱性约 0.1–0.15Ω，9V 方块碱性约 1–2Ω，越放空内阻越大）',
          ]}
        />

        <WorkedExample
          number="6.5"
          title="估算电池续航与 9V 电池内阻带载塌陷（Scherz 3.2 书中参数）"
          problem="（1）用一节 1800mAh 电池给平均耗电 120mA 的电路供电，理想能用几小时？（2）一节 9V 碱性电池内阻 R_in = 2Ω，分别接入 50Ω 轻负载和 10Ω 重负载时，实际端子电压跌成多少？"
          steps={[
            '（1）理想续航计算：t = 1800 mAh ÷ 120 mA = 15 小时（大电流或低温下实际容量缩水，工程常按 70%–80% 折减估算 ≈ 11–12 小时）。',
            '（2）接入 50Ω 负载时：电流 I = 9V ÷ (2Ω + 50Ω) ≈ 0.173A；输出端电压 V_load = 9V × 50 ÷ 52 ≈ 8.65 V（压降 0.35V）。',
            '（2）改接 10Ω 负载时：电流 I = 9V ÷ (2Ω + 10Ω) = 0.75A；输出端电压暴跌到 V_load = 9V × 10 ÷ 12 = 7.50 V！',
            '此时电池内部自身白白消耗热量 P_in = I² × R_in = 0.75² × 2 = 1.125W，不仅电量迅速榨干，电池还会严重发烫！',
          ]}
          takeaway="小体积 9V 层叠方块电池内阻高达 1–2Ω，千万别拿它直接带电机或大功率发射模块；大电流供电优先选低内阻锂电或并联磷酸铁锂/AA 电池组。"
        />
      </section>

      {/* 6.7 */}
      <section id="sec-7" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.7 变压器原理、阻抗匹配与保险丝安全保护（Scherz 3.8–3.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          变压器靠<strong>变化的磁通</strong>在初级和次级绕组间传递能量，因此<strong>只能用于交流电（或开关脉冲），绝不能长时间直接通直流电</strong>（直流没有磁通变化，线圈电阻极小会立刻过流烧毁）。保险丝和断路器则是整机的最后一道安全防线——家里墙插 16A 空气开关只保护墙壁电线，绝不会管你桌面电路板冒烟！
        </p>

        <FormulaBox
          title="理想变压器电压、电流与阻抗反射三大比值公式（Scherz 3.8.1）"
          formula="V_S / V_P = N_S / N_P   |   I_S / I_P = N_P / N_S   |   Z_P = (N_P / N_S)² × Z_S"
          vars={[
            'N_P / N_S：初级与次级匝数；同名端黑点画在同一侧表示初/次级同相（0°），反侧则反相 180°',
            '实用口诀：匝比 1:a 时，电压比 1:a、电流比 a:1、阻抗折算比 1:a²（实际效率约 65%–99%）',
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>常见变压器分类与原理图细节（3.8）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>EI 叠片铁芯 vs 环形变压器：</strong>硅钢叠片抑制涡流；环形变压器漏磁少、嗡嗡声小、体积重量约只有同功率 EI 的一半，效率可达 ~95%。</li>
              <li><strong>铁粉芯 / 铁氧体：</strong>高频开关电源（几十 kHz–MHz）必须用高阻铁氧体磁芯，工频铁芯一上高频立刻发烫。</li>
              <li><strong>中心抽头 (Center Tap)：</strong>如 18V-0-18V 次级，配桥式整流就能一次输出对称 ±12V 给运放供电。</li>
              <li><strong>隔离变压器 vs 自耦调压器 (Variac)：</strong>Variac 只有一个共用绕组<strong>没有任何隔离</strong>！维修带电“热底盘”设备时，<strong>1:1 隔离变压器必须接在调压器前面</strong>。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>保险丝 F / T 选型与火线位置铁律（3.9）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>快熔型 (F) vs 慢熔延时型 (T)：</strong>快熔适合娇贵半导体；电机启动和大滤波电容上电有几倍瞬间浪涌，必须选<strong>慢熔型（T）</strong>防开机误熔断。</li>
              <li><strong>1.5 倍选型经验：</strong>额定电流 ≈ 正常工作电流 × 1.5（如 5×20mm 玻璃管、汽车插片或 USB 口常见的 <strong>PPTC 自恢复保险丝</strong>）。</li>
              <li><strong>交流直流耐压不能混用：</strong>直流电弧不会过零自灭，普通 AC 保险丝直接用于高压直流可能拉弧炸裂。</li>
              <li><strong>强电位置铁律：</strong>单相交流保险丝<strong>必须串联在火线（L）最前端入口，开关之前</strong>；现代安全规范禁止在零线（N）单独放熔断器（双线同时断开需用联动双极断路器）。</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="6.6"
          title="变压器升压计算与扬声器阻抗匹配（Scherz 3.8 书中例）"
          problem="（1）一只初级 200 匝、次级 1200 匝的变压器，初级接入 120V AC、次级电流 0.10A，求次级电压与初级理想电流。（2）某音频功放级最佳负载为 Z_P = 500Ω，而喇叭只有 Z_S = 8Ω，音频匹配变压器匝比应是多少？"
          steps={[
            '（1）电压按匝数比正比例放大：V_S = 120V × (1200 / 200) = 120 × 6 = 720 V AC（升压变压器）。',
            '（1）功率守恒决定电流按匝比反比例变化：I_P = I_S × (N_S / N_P) = 0.10A × 6 = 0.60 A（实际还要加上空载励磁电流）。',
            '（2）阻抗匹配公式：N_P / N_S = √(Z_P / Z_S) = √(500 / 8) = √62.5 ≈ 7.91，工程取约 8:1 降压音频变压器即可让功放发挥最大输出功率！',
          ]}
          takeaway="画变压器原理图时，务必标出同名端黑点、铁芯两道竖线（空心射频变压器不画竖线）、绕组电压与 VA 视在功率额定值。"
        />

        <WorkedExample
          number="6.7"
          title="0.8A 电机设备怎么选保险丝、画在哪里？（Scherz 3.9）"
          problem="一台 220V AC 小型电钻/电机设备，稳态工作电流 0.8A，启动瞬间有较大冲击电流。请确定保险丝规格并在原理图标注正确串联位置。"
          diagram={
            <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <FusePlacementSvg />
            </div>
          }
          steps={[
            '按 1.5 倍工程留余原则计算额定电流：0.8A × 1.5 = 1.2 A，向上圆整到标准规格 1.25 A（或 1.5 A）。',
            '因为电机启动有约 1 秒以内的浪涌冲击电流，选慢熔（延时）型“T”，耐压选 ≥ 250V AC（常用 5×20mm 玻璃管或陶瓷管，在图纸旁标全“F1 1.25A T 250V”）。',
            '对照上图：必须串联在火线（L）电源插座入口第一站（开关和变压器之前）；如果误装在零线（N）上，即使故障熔断，整台机器内部电路依然对着大地带着致命 220V 电压！',
          ]}
          takeaway="故障短路时电流飙升几十上百倍，发热量 P = I²R 会成千上万倍暴涨；选对“电流 × 1.5 倍 + F/T 特性 + 火线最前端”才算真正保护电路。"
        />
      </section>

      <FaqList
        items={[
          {
            q: '原理图里无源晶振旁边有时候并联着一颗 1MΩ 大电阻，它是干嘛的？',
            a: '用来给芯片内部反相放大器提供直流偏置，确保它一上电就处在最容易放大振荡的线性区中心（不少现代 MCU 如 STM32 内部已经集成了这颗反馈电阻，具体以 MCU 手册推荐电路为准）。',
          },
          {
            q: '为什么不能用两颗串联的普通 1N4007 二极管从 5V 降压出 3.6V 当电源？',
            a: '二极管压降会随电流与温度漂移，而且 MCU 休眠时电流降到微安级，二极管几乎没有压降直接把 4.8V 怼进 3.3V 芯片导致烧毁！降压供电务必用稳压芯片。',
          },
          {
            q: 'LDO 芯片（比如 AMS1117）如果忘了在输出端焊接推荐的 10µF 电容会怎样？',
            a: '很多老式或低压差 LDO 依赖输出电容的容值与 ESR 来稳定内部负反馈环路！如果漏焊或容值太小，LDO 输出电压就会变成几百 kHz 的锯齿波高频震荡，甚至把芯片烧毁。',
          },
          {
            q: '为什么 Buck 开关电源里的输入/输出大电容要紧贴芯片，而且有的电路加了“自举电容 BST”？',
            a: 'Buck 高速开关管在几十纳秒内开关大电流，若输入电容离得太远，长走线电感会产生几伏尖峰电压直接击穿开关管！至于接在 SW 和 BST 脚之间的 100nF 自举电容，是因为 Buck 上管用的是效率更高的 N-MOS，必须靠自举电容把栅极电压抬到比输入 Vin 还要高出 5V 才能彻底导通。',
          },
          {
            q: '有源晶振 4 个脚和无源晶振 4 个脚外观很像，原理图里怎么区分？',
            a: '4 脚无源贴片晶振其实只有 2 个脚真正接石英片（对角线互为振荡脚），另外 2 个脚只接金属顶盖壳接地 GND；而 4 脚有源晶振包含完整的电源体系：OE/使能、GND、OUT 频率输出、VCC 供电，通电就会独立吐出方波！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图检查若能内置“LDO 压差功耗估算器”（读取 <code>Vin</code> 与 <code>Vout</code> 网络名里的电压数值，例如检测到 <code>+12V</code> 接入 <code>AMS1117-3.3</code> 时发出高功耗警告），能帮新手瞬间避开最常见的高发热烧板坑。
        </p>
      </DevInsightCallout>
    </div>
  );
};
