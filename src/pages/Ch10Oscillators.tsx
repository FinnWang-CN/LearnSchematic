import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';
import { LcOscillatorsCompareSvg } from '../components/diagrams/BookmarkSupplementDiagrams';

export const Ch10Oscillators: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 10 · 振荡器和定时器（Scherz 10.1–10.7）"
        title="第10章 振荡器和定时器：RC 弛张、NE555、VCO、文氏电桥/LC 正弦与晶振"
        subtitle="1:1 对齐第 10 章全部 7 节：从巴克豪森起振准则、74HC14 施密特 RC 弛张振荡，到 NE555 全引脚实验、VCO/CD4046 锁相环、文氏电桥/哈特莱/考毕兹正弦波与皮尔斯晶振。"
        sources={['Scherz Ch.10.1–10.7 振荡器与定时器']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '10.1 巴克豪森准则与 RC 间歇振荡器' },
          { id: 'sec-2', label: '10.2 555 定时器全引脚与实验' },
          { id: 'sec-3', label: '10.3 压控振荡器 VCO 与锁相环' },
          { id: 'sec-4', label: '10.4–10.5 文氏电桥与 LC 正弦波' },
          { id: 'sec-5', label: '10.6–10.7 晶体振荡与 MCU 时钟' },
        ]}
      />

      {/* 10.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.1 自激起振巴克豪森准则与最简 RC 弛张振荡器（Scherz 10.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          正反馈回路同时满足 <strong>环路总增益 |A·β| ≥ 1</strong> 与 <strong>环路总相移 = 0° / 360°</strong>（巴克豪森准则）就能凭空自激起振。不需要 NE555，只需一颗带施密特触发器的反相器（如 <code>74HC14</code>）+ 1 颗电阻 + 1 颗电容，就能做成只需 3 分钱的方波发生器！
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
            problem="把 74HC14 施密特反相器的输出端经反馈电阻 R 接回输入端，输入端接电容 C 到地（5V 下 74HC14 翻转门限约 1.8V / 3.1V，近似公式 f ≈ 1 / (0.8 · R · C)）。取 C = 100nF，求 1kHz 所需电阻 R。"
            steps={[
              '原理直觉：输出高时通过 R 给 C 充电到 3.1V → 反相器瞬间翻低，再通过 R 给 C 放电跌回 1.8V → 周而复始输出 50% 左右方波！',
              '反推 R ≈ 1 / (0.8 × f × C) = 1 / (0.8 × 1000 × 10⁻⁷) = 12,500 Ω（取标准 12kΩ，实测极接近 1kHz！注意不用普通 74HC04 而必选施密特 74HC14！）。',
            ]}
            takeaway="74HC14 一颗芯片里面有 6 路反相器——花 1 路做振荡器、另外 5 路还能串联做输出缓冲或按键消抖！"
          />
        </div>
      </section>

      {/* 10.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.2 经典神片 NE555：8 个引脚定义与无稳态/单稳态应用（Scherz 10.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          NE555 内部用 3 颗 5kΩ 电阻切出 <code>1/3 Vcc</code> 与 <code>2/3 Vcc</code> 门槛，支持 <code>4.5V~16V</code> 供电且输出脚（Pin 3）可拉灌高达 <code>200mA</code>！方波闪一次叫周期 <code>T</code>，1 秒几次叫频率 <code>f = 1/T</code>，亮起占比叫占空比 <code>Duty = t_high / T</code>。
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
                ['5', 'CTRL (控制)', '挂 2/3 Vcc 基准点；不用作调频时必接 10nF 电容到 GND 抗干扰！'],
                ['6', 'THRES (阈值)', '电压冲过 2/3 Vcc 时让输出翻转回低电平。'],
                ['7', 'DISCH (放电)', '内部开漏三极管集电极，在输出变低时把定时电容对地放光。'],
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
          title="NE555 无稳态（连续方波）与单稳态（延时）公式"
          formula="t_high = 0.693·(R1 + R2)·C  |  t_low = 0.693·R2·C  |  f = 1.44 / ((R1 + 2R2)·C)"
          vars={[
            '常规无稳态充电走 R1+R2、放电只走 R2，占空比必然 > 50%（给 R2 并一颗 1N4148 可突破限制）',
            '单稳态定时模式（楼道延迟灯）：T = 1.1 × R × C',
          ]}
        />

        <Timer555AndPowerLab defaultTab="555" />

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
      </section>

      {/* 10.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.3 压控振荡器（VCO）与锁相环（PLL）（Scherz 10.3）
        </h2>
        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>用一个控制电压实时“拧”出不同频率：555 Pin 5 与 CD4046 锁相环</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            当需要用模拟电压控制音高（电子琴）或进行 FM 调频时，就要用<strong>压控振荡器（VCO）</strong>。最简单的方案是向 NE555 的 <code>Pin 5 (CTRL)</code> 送入外部变化电压（改变 <code>2/3 Vcc</code> 翻转天花板）；更专业则用经典芯片 <strong><code>CD4046</code> 锁相环（PLL）</strong>——它把 1 个 VCO 与鉴相器打包在一起，能把低频精准晶振锁定倍频出任意更高的同步频率，是无线电调频与通信同步的核心积木。
          </p>
        </div>
      </section>

      {/* 10.4 - 10.5 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.4–10.5 文氏电桥、双 T 与 LC 正弦波振荡器（Scherz 10.4–10.5）
        </h2>
        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>10.4 音频纯净正弦波之王：文氏电桥振荡器（Wien Bridge）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            在同相运放正反馈里接上“串联 RC + 并联 RC”桥臂，在 <code>f₀ = 1 / (2π·R·C)</code> 处正反馈相移精准为 <code>0°</code>、衰减恰好为 <code>1/3</code>，只要负反馈放大倍数精确等于 <strong>3 倍</strong>（<code>Rf = 2 · R_in</code>）就能起振输出纯净正弦波！经典稳幅妙招是在负反馈回路放一颗小灯丝或双向并联二极管自动微调增益到 3.000 倍，保证波形不削顶平直！
          </p>
        </div>

        <LcOscillatorsCompareSvg />
      </section>

      {/* 10.6 - 10.7 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.6–10.7 晶体振荡器（无源 vs 有源）与微控制器时钟（Scherz 10.6–10.7）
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
              <strong>无源晶振 vs 有源晶振：</strong>无源晶振只是一片石英晶片，需要 MCU 内部反相器 + 两颗 C0G 负载电容起振；有源晶振自带 VCC 电源与放大器，通电就吐方波（禁止加 22pF！）。10.7 节中 MCU 常见三种时钟源：内部 RC（免零件但有 ±2% 温漂）、三脚内置电容的<strong>陶瓷谐振器</strong>（便宜耐震 ±0.5%），以及高精度<strong>石英晶振</strong>（跑 USB/串口强烈推荐！）。
            </p>
            <FormulaBox title="无源晶振负载电容公式" formula="C1 = C2 ≈ 2 × (CL − C_stray)   (C_stray ≈ 3~5pF)" />
            <p>例：<code>CL = 15pF</code>、杂散 4pF ⇒ <code>2 × (15 − 4) = 22pF</code>。画板务必紧贴 MCU 引脚且下方净空禁走其它信号线！</p>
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
