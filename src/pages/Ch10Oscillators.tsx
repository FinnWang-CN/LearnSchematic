import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';
import { LcOscillatorsCompareSvg } from '../components/diagrams/BookmarkSupplementDiagrams';
import { PllAndWienBridgeSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch10Oscillators: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 10 · 振荡器和定时器（Scherz 10.1–10.7）"
        title="第10章 振荡器和定时器：RC 弛张、NE555 单稳态/PWM、锁相环、文氏电桥/LC 与晶振"
        subtitle="1:1 对齐第 10 章全部 7 节：从巴克豪森起振准则与运放/74HC14 弛张振荡，到 NE555 全引脚/单稳态/二极管突破 50% 占空比，再到 CD4046 锁相环倍频、文氏电桥稳幅、哈特莱/考毕兹/克拉泼正弦波与皮尔斯晶振。"
        sources={['Scherz Ch.10.1–10.7 振荡器与定时器']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '10.1 巴克豪森准则与 RC 弛张振荡器' },
          { id: 'sec-2', label: '10.2 555 定时器全引脚、单稳态与占空比' },
          { id: 'sec-3', label: '10.3 压控振荡器 VCO 与锁相环 PLL' },
          { id: 'sec-4', label: '10.4–10.5 文氏电桥与 LC 正弦波' },
          { id: 'sec-5', label: '10.6–10.7 晶体振荡与 MCU 时钟' },
        ]}
      />

      {/* 10.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.1 自激起振巴克豪森准则与 RC 弛张振荡器（Scherz 10.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          正反馈回路同时满足 <strong>环路总增益 |A·β| ≥ 1</strong> 与 <strong>环路总相移 = 0° / 360°</strong>（巴克豪森准则）就能凭空自激起振。除用运放构成对称滞回比较器（<code>f = 1 / [2RC · ln((1+β)/(1−β))]</code>，当反馈分压 <code>R1=R2 ⇒ β=0.5</code> 时精准等于 <code>1 / (2.2·R·C)</code>）外，最省钱方案是一颗带施密特触发器的 CMOS 反相器（<code>74HC14</code>）+ 1 电阻 + 1 电容，就能做成只需几分钱的方波发生器！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>四大振荡器精度、波形与场景速览</div>
            <table className="w-full text-xs text-left">
              <tbody>
                {[
                  ['RC 弛张 / 74HC14 / 555', '方波 · ±2%–5%', '闪灯、PWM 调速、蜂鸣器'],
                  ['文氏电桥 / 双 T', '极净音频正弦波 · ±1%', '音频信号源、谐波失真测试'],
                  ['LC 谐振 (哈特莱/考毕兹)', 'MHz 高频正弦 · ±0.1%', '无线电本振、RFID、无线充电'],
                  ['石英晶振', '±10–50 ppm (日差<1秒)', 'MCU 主时钟、USB/串口同步'],
                ].map(([t, w, app]) => (
                  <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-semibold">{t}</td>
                    <td className="py-1.5 font-mono-tech">{w}</td>
                    <td className="py-1.5" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <WorkedExample
            number="10.1"
            title="极简 74HC14 RC 弛张振荡器：3 个零件造出 1kHz 方波（Scherz 10.1）"
            problem="把 74HC14 施密特反相器的输出端经反馈电阻 R 接回输入端，输入端接电容 C 到地（5V 下 74HC14 近似公式 f ≈ 1 / (0.8 · R · C)）。取 C = 100nF，求 1kHz 所需电阻 R。"
            steps={[
              '原理直觉：输出高时通过 R 给 C 充电到正向门槛约 3.1V → 反相器瞬间翻低，再通过 R 给 C 放电跌回约 1.8V → 周而复始输出 50% 左右方波！',
              '反推 R ≈ 1 / (0.8 × f × C) = 1 / (0.8 × 1000 × 10⁻⁷) = 12,500 Ω（取标准 12kΩ，注意普通无施密特 74HC04 容易停振卡死在中点，必须用 74HC14！）。',
            ]}
            takeaway="74HC14 一颗芯片里面有 6 路反相器——花 1 路做振荡器、另外 5 路还能串联做输出缓冲或按键消抖！"
          />
        </div>
      </section>

      {/* 10.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.2 经典神片 NE555：8 个引脚、单稳态延时与二极管独立调占空比（Scherz 10.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          NE555 内部用 3 颗 5kΩ 电阻切出 <code>1/3 Vcc</code> 与 <code>2/3 Vcc</code> 门槛，支持 <code>4.5V~16V</code> 供电且输出脚（Pin 3）可拉灌高达 <code>200mA</code>！<strong>硬件避坑细节（Scherz 10.2.5）：</strong>双极型老版 NE555 内部图腾柱输出在高低电平切换瞬间会出现长达十纳秒的<strong>400mA 电源直通尖峰电流</strong>，极易拉垮数字芯片导致 MCU 莫名重启！务必紧贴 Pin 8 与 Pin 1 并联 <code>100nF + 10µF</code> 去耦，或者改用低功耗无尖峰的 CMOS 版本 <strong>LMC555 / TLC555</strong>。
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
                ['2', 'TRIG (触发)', '低电平有效（电压跌破 1/3 Vcc 时触发输出变高！单稳态靠按键下拉它触发一次）。'],
                ['3', 'OUT (输出)', '推挽强输出脚（±200mA，可直接推小继电器、蜂鸣器或大电流 LED）。'],
                ['4', 'RESET (复位)', '低电平强制复位输出变低；不用时必须接 VCC 防悬空误复位！'],
                ['5', 'CTRL (控制)', '挂 2/3 Vcc 基准点；不用作调频时必接 10nF 电容到 GND 抗干扰！'],
                ['6', 'THRES (阈值)', '电压冲过 2/3 Vcc 时让输出翻转回低电平。'],
                ['7', 'DISCH (放电)', '内部开漏三极管集电极，在输出变低时把定时电容对地放光。'],
                ['8', 'VCC', '正电源输入（4.5V–16V；低功耗 CMOS 版 LMC555 可低至 1.5V 且无换向尖峰）。'],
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
          title="NE555 无稳态、二极管分离占空比（突破 50% 限制）与单稳态公式"
          formula="标准：f = 1.44 / ((R1 + 2R2)C)  |  并二极管 PWM：t_H=0.693·R1·C, t_L=0.693·R2·C  |  单稳态：T = 1.1·R·C"
          vars={[
            '给 R2 并联一颗小信号二极管 1N4148（阳极接 Pin7、阴极接 Pin6）：充电只走 R1 绕过 R2，放电只走 R2 ⇒ 占空比可在 5%–95% 自由设置！',
            '单稳态接法：Pin 6 短接 Pin 7 接 RC 中点，Pin 2 接 10kΩ 上拉与触发开关（注意开关脉冲必须比 T 短）',
          ]}
        />

        <Timer555AndPowerLab defaultTab="555" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="10.2"
            title="手算设计一颗 1Hz（每秒闪一次）的 NE555 LED 呼吸警示灯"
            problem="手里有 C = 10µF 与 R1 = 10kΩ，用 NE555 做出约 1Hz（周期 1.0 秒）闪灯且占空比尽量近 50%，求 R2！"
            steps={[
              '令 (R1 + 2·R2) × 10⁻⁵ ≈ 1.44 ⇒ R1 + 2·R2 ≈ 144kΩ ⇒ R2 ≈ 67kΩ，选用标准 E12 阻值 R2 = 68kΩ！',
              '验算：t_high = 0.693 × (10k + 68k) × 10µF ≈ 0.54s，t_low = 0.693 × 68k × 10µF ≈ 0.47s，周期 1.01s（占空比 53.5%）！',
            ]}
            takeaway="若需要极稳定精确秒脉冲，RC 电容会随温度漂移——电子钟表请改用 32.768kHz 石英晶振 + 第 12 章计数器分频！"
          />

          <WorkedExample
            number="10.3"
            title="用 555 单稳态做“楼道 5 秒定时灯”+ 用 1N4148 实现 25% 占空比 PWM（Scherz 10.2.4）"
            problem="（1）取 C = 47µF，设计按下按钮后点亮 5.0 秒自动熄灭的 555 单稳态定时器；（2）另在无稳态模式给 R2 并上 1N4148，若 C = 100nF、频率 1kHz、占空比仅 25%，求 R1 与 R2。"
            steps={[
              '单稳态电阻：T = 1.1 × R × C ⇒ R = 5.0s ÷ (1.1 × 47×10⁻⁶F) ≈ 96.7 kΩ ⇒ 选用标准 100 kΩ（实测约 5.17 秒）。',
              '25% 占空比 PWM：周期 T = 1ms ⇒ t_high = 0.25ms，t_low = 0.75ms。',
              '算电阻：R1 = 0.25ms ÷ (0.693 × 100nF) ≈ 3.6kΩ；R2 = 0.75ms ÷ (0.693 × 100nF) ≈ 10.8kΩ（串联两颗反向二极管接成电位器即可做成单旋钮无级 PWM 电机调速器！）。',
            ]}
            takeaway="没有二极管旁路时，标准 555 永远做不出低于 50% 占空比的方波；加上两颗 1N4148 和一个电位器就能在 1%–99% 流畅调速！"
          />
        </div>
      </section>

      {/* 10.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.3 压控振荡器（VCO）与 CD4046 锁相环（PLL）（Scherz 10.3）
        </h2>
        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>用电压调频、用闭环倍频：555 Pin 5 与 CD4046 锁相环</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            当需要用模拟电压控制音高（合成器/FM 调制）时就要用<strong>压控振荡器（VCO）</strong>。简易法是向 NE555 的 <code>Pin 5 (CTRL)</code> 灌入外部控制电压改变翻转阈值；而在现代通信与数字时钟倍频里核心积木是 <strong><code>CD4046</code> 锁相环（PLL）</strong>：它内部把鉴相器（比较参考信号与反馈信号的相位误差）→ 环路低通滤波 → VCO 闭环扣死。只要在反馈线插一颗 <code>÷N</code> 计数器，就能把精确低频晶振稳稳倍频出 N 倍高频！
          </p>
        </div>

        <PllAndWienBridgeSvg />
      </section>

      {/* 10.4 - 10.5 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.4–10.5 文氏电桥、哈特莱、考毕兹与克拉泼正弦波振荡器（Scherz 10.4–10.5）
        </h2>
        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>10.4–10.5 为什么 LC 谐振与文氏电桥能吐出丝滑正弦波？</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            音频测量靠<strong>文氏电桥（<code>f₀ = 1/(2πRC)</code>）</strong>：起振时要求同相增益略大于 3，但放大器一旦撞上电源轨就会把正弦波削平变成失真方波！因此实际电路在负反馈下臂放一颗<strong>小功率白炽灯（PTC 正温度系数灯丝）</strong>或反向并联二极管自动把增益微调回精准的 <code>3.000</code> 倍。而到了 MHz 无线电高频段，运放早已力不从心，改用单颗 JFET/BJT 配合电感电容谐振槽：<strong>哈特莱（电感抽头分压反馈）</strong>、<strong>考毕兹（双电容抽头分压，高频更稳）</strong>，以及串联微调电容消除晶体管结电容温漂的<strong>克拉泼（Clapp）振荡器</strong>！
          </p>
        </div>

        <LcOscillatorsCompareSvg />

        <WorkedExample
          number="10.4"
          title="手算高频考毕兹（Colpitts）LC 正弦波振荡器的谐振频率与反馈分压（Scherz 10.5）"
          problem="某考毕兹振荡槽采用 L = 10µH 电感，串联双反馈电容 C1 = 100pF、C2 = 470pF（晶体管输出与输入抽头接在 C1 与 C2 之间）。求等效电容 C_eq、振荡频率 f₀ 及反馈电压比！"
          steps={[
            '考毕兹两颗电容对交流谐振回路相当于“串联”：C_eq = (C1 × C2) ÷ (C1 + C2) = (100 × 470) ÷ 570 ≈ 82.46 pF。',
            '谐振频率 f₀ = 1 / (2π · √(L · C_eq)) = 1 / (2π · √(10×10⁻⁶ × 82.46×10⁻¹²)) ≈ 5.54 MHz。',
            '反馈比例大致为 C1 / C2 = 100 / 470 ≈ 0.21（晶体管跨导增益只需轻松大于 4.7 倍即可可靠起振，且 C2 较大能顺便吸收晶体管杂散寄生电容减少频率漂移！）。',
          ]}
          takeaway="如果嫌考毕兹频率还不够稳，可在电感支路上再串联一颗小得多的 C3，就升级成了频率极其精准的克拉泼（Clapp）振荡器。"
        />
      </section>

      {/* 10.6 - 10.7 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.6–10.7 晶体振荡器（串联/并联谐振、有源 vs 无源）与 MCU 时钟（Scherz 10.6–10.7）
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
              <strong>压电石英晶体等效于品质因数 Q 高达 10⁴–10⁶ 的超级谐振器：</strong>它存在极靠近的<strong>串联谐振点 <code>fs</code></strong>（阻抗极低）与<strong>并联谐振点 <code>fp</code></strong>（呈感性与外接两颗负载电容 <code>C1/C2</code> 谐振——MCU 皮尔斯电路正是工作在此区！）。大于 30MHz 的晶体常工作在 3 次/5 次机械<strong>泛音（Overtone）</strong>模式。
            </p>
            <p>
              <strong>MCU 时钟三选一（10.7）：</strong>内部 RC 振荡器（零外部元件，但 ±1%–2% 温漂易导致高波特率串口乱码）；三脚内建电容<strong>陶瓷谐振器</strong>（耐摔便宜 ±0.5%）；<strong>无源/有源石英晶振</strong>（±20ppm，跑 USB、CAN、精准毫秒计时必选，且有源晶振自带电路禁加 22pF！）。
            </p>
            <FormulaBox title="无源晶振负载电容公式" formula="C1 = C2 ≈ 2 × (CL − C_stray)   (C_stray ≈ 3~5pF)" />
            <p>例：<code>CL = 15pF</code>、杂散 4pF ⇒ <code>2 × (15 − 4) = 22pF</code>。画板务必紧贴 MCU 引脚且下方禁走其它高速信号！</p>
          </div>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '原理图里无源晶振旁边有时候并联着一颗 1MΩ 大电阻，它是干嘛的？',
            a: '给芯片内部反相放大器提供直流偏置让它一上电就处在最易放大起振的线性区中心（很多现代 MCU 已内部集成，可省掉外挂）。',
          },
          {
            q: '有源晶振 4 个脚和无源晶振 4 个脚外观很像，原理图怎么区分？',
            a: '4 脚无源贴片晶振其实只有对角 2 个脚真正接石英片，另外 2 个脚接金属壳体连 GND；4 脚有源晶振则包含完整供电 OE/使能、GND、OUT 频率输出与 VCC！',
          },
          {
            q: 'NE555 的 Pin 5 (CTRL) 不用调压，直接悬空行不行？',
            a: '室内干扰小看似能跑，但一旦附近继电器或电机开关，内部 2/3 Vcc 分压门槛会被毛刺震歪导致闪烁忽快忽慢！标准画法必须接一颗 10nF 电容对地滤波。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图检查若能识别“4 脚有源晶振误加 22pF 负载电容”或“555 芯片 Pin 4 (RESET) 悬空未接 VCC”，能迅速帮新手扫清上电不起振的疑难杂症。
        </p>
      </DevInsightCallout>
    </div>
  );
};
