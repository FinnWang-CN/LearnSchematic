import React from 'react';
import { BookCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';
import { BuckBoostTopologySvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex61LinearPowerChainSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module6OscillatorsPower: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 06 · 555 定时器、晶振与线性/开关电源"
        title="振荡器条件、NE555 全引脚、皮尔斯晶振与电源全链设计"
        subtitle="看懂自激振荡的巴克豪森准则、555 占空比改造技巧、晶振 22pF 精准计算，并从零完成一次 220V→5V 线性电源和 Buck/Boost 开关电源对比。"
        sources={['Scherz Ch.10 振荡器与定时器', 'Scherz Ch.11 稳压器与电源']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '6.1 自激振荡与巴克豪森准则' },
          { id: 'sec-2', label: '6.2 NE555 全引脚与实验' },
          { id: 'sec-3', label: '6.3 皮尔斯晶振电路详析' },
          { id: 'sec-4', label: '6.4 线性电源全链设计例题' },
          { id: 'sec-5', label: '6.5 Buck/Boost 开关电源拓扑' },
        ]}
      />

      {/* 6.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.1 为什么电路能凭空产生正弦波/方波？巴克豪森准则（Scherz 10.1–10.5）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          把麦克风对准音响就会产生刺耳的啸叫——这就是<strong>正反馈自激振荡</strong>。Scherz 第 10 章总结，任何振荡器（文氏电桥、RC 相移、LC 考毕兹、石英晶振）能够持续起振且振幅不熄灭，必须同时满足两条<strong>巴克豪森准则</strong>：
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
      </section>

      {/* 6.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.2 经典神片 NE555：8 个引脚定义与单稳态/无稳态应用（Scherz 10.2）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          NE555 内部用 3 颗 5kΩ 电阻切出 <code>1/3 Vcc</code> 与 <code>2/3 Vcc</code> 门槛，支持宽至 <code>4.5V~16V</code> 供电且输出脚（Pin 3）能直接拉灌高达 <code>200mA</code> 电流！
          <strong>先认准方波的两个核心词：</strong>方波完整闪一次的时间叫<strong>周期 T</strong>，1 秒闪几次叫<strong>频率 f = 1/T</strong>，而高电平亮起时间占整圈的比例叫<strong>占空比（Duty = t_high / T）</strong>——例如占空比 20% 就是亮 20% 时间、灭 80% 时间（用来控制 LED 亮度或电机转速）。背熟它的 8 个引脚，看到任何 555 原理图都不怵：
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

        <Timer555AndPowerLab />

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
          <strong>工程小妙招：</strong>
          ① <strong>单稳态模式（楼道延迟灯）：</strong>把 Pin 6 与 Pin 7 短接连向定时电容 C，按一下 Pin 2 低脉冲，Pin 3 就亮起精准时间 <span className="font-mono-tech">T = 1.1 × R × C</span> 后自动熄灭。<br />
          ② <strong>突破 50% 占空比下限：</strong>在无稳态模式下给 R2 并联一颗正向导通的 1N4148 二极管，充电电流直接抄二极管近道绕开 R2（只走 R1），放电才走 R2，就能调出 1%~99% 任意占空比方波！
        </div>
      </section>

      {/* 6.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.3 单片机的心脏：皮尔斯晶振（无源 vs 有源）与 22pF 计算（Scherz 10.6–10.7）</h2>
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
            </p>
          </div>
        </div>
      </section>

      {/* 6.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.4 从头设计一台 220V→5V 线性稳压电源全流程（Scherz 11.1–11.7）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          线性稳压器家族包括固定三端（<code>7805/7812</code>）、可调三端（<code>LM317</code>：<span className="font-mono-tech">Vout = 1.25(1 + R2/R1)</span>）与低压差（<code>AMS1117</code>）。把 220V 交流电变成稳稳当当的 5V 直流，每一步都有严格的定量核算：
        </p>

        <WorkedExample
          number="6.1"
          title="从零设计一台输出 5.0V / 0.5A 的线性稳压电源（Scherz 11.6–11.7）"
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.5 高效开关电源三大拓扑与“Buck + LDO”黄金架构（Scherz 11.8）</h2>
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

        <BookCallout source="Scherz 11.8 · 混合供电架构">
          <p>
            开关电源虽凉快省电，但存在几十毫伏的开关纹波。精密仪器或音频板最经典的供电架构是：<strong>12V 输入 → Buck 高效降压到 4.0V/5.0V（省掉 80% 热量）→ 后级再接一颗超低噪声 LDO 稳压到 3.3V</strong>，兼顾效率与极致纯净！
          </p>
        </BookCallout>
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
        ]}
      />
    </div>
  );
};
