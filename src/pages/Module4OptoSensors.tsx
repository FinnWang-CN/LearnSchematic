import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { WheatstoneBridgeLab } from '../components/diagrams/WheatstoneBridgeLab';
import { Ex41LedSeriesVsParallelSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex42LdrDividerSvg, Ex44WheatstoneCalcSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';

export const Module4OptoSensors: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 04 · 光电子、光耦隔离与传感器接口"
        title="LED 串并联禁忌、光耦 CTR 隔离计算与传感器采集原理"
        subtitle="从小白分清 LED 极性与限流开始，掌握光敏分压、PC817 与高速隔离器选型，最后用惠斯通电桥和三线制把毫欧级传感器变化放大进单片机。"
        sources={['Scherz Ch.5 光电子技术', 'Scherz Ch.6 传感器']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '4.1 LED 伏安特性与串并联禁忌' },
          { id: 'sec-2', label: '4.2 光敏传感器家族对比' },
          { id: 'sec-3', label: '4.3 PC817 光耦与 CTR 计算例题' },
          { id: 'sec-4', label: '4.4 传感器指标与惠斯通电桥' },
        ]}
      />

      {/* 4.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.1 LED 限流计算、正负极辨认与“千万别直接并联”铁律（Scherz 5.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          LED 本质上依然是一颗发光二极管，电压一旦超过开启压降 <code>Vf</code>，电流会呈指数级狂飙。因此它必须被<strong>限制电流</strong>而不是简单限制电压！
          <strong>极常踩的新手坑：</strong>把 3 颗 LED 直接并联后共用同一颗限流电阻！由于每颗 LED 制造工艺有微小差异（比如一颗 2.0V 导通，另一颗 2.1V），电流会几乎全部抢着流过 2.0V 那一颗，把它烧坏后剩下电流再逐一烧毁另外两颗（雪崩连锁烧毁）。正确做法是<strong>“先串联共享同一股电流”</strong>，或者<strong>“每条并联支路各自配一颗独立限流电阻”</strong>！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 space-y-3">
            <FormulaBox
              title="LED 串联限流电阻与功率计算公式"
              formula="R = (V_supply − N × V_f) / I_f   |   P_R = I_f² × R"
              vars={[
                'N：串联的同色 LED 颗数',
                'V_supply 必须留足余量，否则电源微小波动会导致亮度剧烈闪烁',
              ]}
            />
            <div className="technical-card p-3.5 text-xs space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                实物辨认 LED 正负极 3 招 + 调光秘诀
              </div>
              <p>
                ① 直插 LED 长脚正、短脚负（或塑料边有切平处为负极）；② 贴片 LED 背面绿点/缺角/T 字竖杠指负；③ 调节 LED 亮度请用 <strong>PWM 快速闪烁（&gt;200Hz 人眼看不出频闪）</strong>，不要用降低电压方式（低电压一低于 Vf 直接熄灭，颜色还会偏）。
              </p>
            </div>
          </div>

          <div className="md:col-span-6 technical-card p-4 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1">LED 颜色 / 材料</th>
                  <th className="py-1">正向压降 Vf</th>
                  <th className="py-1">反向耐压</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['红外发射管 (GaAs)', '1.2V – 1.5V', '通常仅 5V!'],
                  ['标准红光 / 橙光', '1.8V – 2.0V', '5V'],
                  ['黄光 / 普通黄绿', '2.0V – 2.2V', '5V'],
                  ['高亮度蓝 / 白 / 翠绿', '2.9V – 3.4V', '5V (易反穿!)'],
                ].map(([c, vf, vr]) => (
                  <tr key={c} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-sans font-semibold">{c}</td>
                    <td className="py-1.5" style={{ color: 'var(--accent-copper)' }}>{vf}</td>
                    <td className="py-1.5" style={{ color: 'var(--accent-red)' }}>{vr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <WorkedExample
          number="4.1"
          title="用 12V 直流电源串联点亮 3 颗高亮度白光 LED（Scherz 5.3.4）"
          problem="每颗高亮度白光 LED 正向压降 Vf = 3.2V，额定工作电流 If = 20mA (0.02A)。需要用 12V 适配器驱动 3 颗串联，请计算限流电阻与功耗。"
          diagram={<Ex41LedSeriesVsParallelSvg />}
          steps={[
            '3 颗串联总压降 = 3 × 3.2V = 9.6V（留给电阻的压降 = 12V - 9.6V = 2.4V）。',
            '限流电阻 R = 2.4V / 0.020A = 120 Ω（刚好是标准 E12 阻值！）。',
            '核算电阻发热：P_R = (0.02A)² × 120Ω = 0.048W（常规 1/8W 或 1/4W 电阻完全胜任）。',
            '对比如果只用 1 颗白光接 12V：电阻要分走 8.8V，白白浪费 8.8×0.02 = 0.176W 热量，效率极低；多颗串联后再限流能大幅省电！',
          ]}
          takeaway="注意看表格最后一列：LED 的反向耐压通常只有区区 5V，绝不像普通 1N4007 二极管能扛 1000V，接反高压立刻击穿死灯。"
        />
      </section>

      {/* 4.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.2 光敏探测器件全家桶对比（Scherz 5.4–5.8）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">光电器件</th>
                <th className="py-1.5 pr-3">输出特性</th>
                <th className="py-1.5 pr-3">响应速度</th>
                <th className="py-1.5">典型原理图场景</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['光敏电阻 (LDR / CdS)', '无极性可变电阻：越亮阻值越小（1MΩ→几百Ω）', '极慢 (几十毫秒)', '楼梯声光控夜灯、自动窗帘光强检测（与固定电阻分压进 ADC）。'],
                ['光电二极管 (Photodiode)', '反向偏置工作，产生线性微安级光电流', '极快 (纳秒级!)', '遥控器红外接收头、光纤高速通信、激光测距（需跨阻运放放大）。'],
                ['光电三极管 (Phototransistor)', '自带 β 倍放大，光照直接输出毫安级电流', '中等 (微秒级)', '槽型光电开关（测电机转速码盘）、光耦内部接收端。'],
                ['光电可控硅 (LASCR / MOC3021)', '见光触发导通交流负载', '毫秒级', '过零触发型光耦驱动 220V 双向可控硅继电器。'],
              ].map(([n, o, s, app]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{o}</td>
                  <td className="py-2 pr-3 font-mono-tech">{s}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="4.2"
          title="分压器联动：用 10kΩ 固定电阻 + 光敏电阻 LDR 设计天黑自动亮灯阈值"
          problem="把 10kΩ 固定电阻接在 +5V 上桥，光敏电阻 LDR 接在下桥到 GND。已知手头这颗 LDR 在白天阳光下阻值降到 1kΩ，黑夜里阻值升到 100kΩ。分别算出白天和黑夜的输出电压 Vout！"
          diagram={<Ex42LdrDividerSvg />}
          steps={[
            '套用第 1 章分压公式：Vout = 5.0V × R_LDR / (10kΩ + R_LDR)。',
            '白天强光（R_LDR = 1kΩ）：Vout = 5.0 × 1 / (10 + 1) ≈ 0.45 V（低电平）。',
            '黑夜无光（R_LDR = 100kΩ）：Vout = 5.0 × 100 / (10 + 100) ≈ 4.55 V（高电平！）。',
            '把 Vout 送进单片机 ADC 或第 5 章的施密特比较器（门槛设在 2.5V）：天一黑电压跨过 2.5V 就稳稳点亮夜灯！',
          ]}
          takeaway="如果想要“越亮电压越高”，只需要在原理图里把 10kΩ 电阻和 LDR 上下互换位置即可！这就是第 1 章分压器的直接实战用法。"
        />
      </section>

      {/* 4.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.3 强弱电防火墙：PC817 光耦、高速隔离器与 CTR 计算（Scherz 5.9）
        </h2>
        <div className="technical-card p-5 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <svg viewBox="0 0 380 155" className="w-full h-auto">
                <rect x="110" y="15" width="160" height="120" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                <line x1="190" y1="15" x2="190" y2="135" stroke="var(--accent-copper)" strokeWidth="2" strokeDasharray="5 3" />
                <text x="190" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">5000V 电气隔离屏障 (两边GND完全分离)</text>

                <text x="16" y="54" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">3.3V_IO</text>
                <line x1="65" y1="50" x2="80" y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
                <rect x="80" y="42" width="24" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
                <text x="92" y="38" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">R_in</text>
                <line x1="104" y1="50" x2="145" y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
                <polygon points="135,50 155,50 145,74" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
                <line x1="135" y1="74" x2="155" y2="74" stroke="var(--accent-copper)" strokeWidth="2.2" />
                <polyline points="145,74 145,105 70,105" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="18" y="108" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">GND_弱电</text>

                <path d="M 164 60 L 204 60 M 198 56 L 204 60 L 198 64" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
                <path d="M 164 72 L 204 72 M 198 68 L 204 72 L 198 76" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />

                <text x="295" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">24V_工业</text>
                <line x1="235" y1="45" x2="235" y2="98" stroke="var(--svg-wire)" strokeWidth="2.2" />
                <line x1="235" y1="62" x2="215" y2="48" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="235" y1="80" x2="215" y2="96" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="235" y1="45" x2="290" y2="45" stroke="var(--accent-red)" strokeWidth="2" />
                <line x1="235" y1="98" x2="310" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="315" y="102" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">GND_强电</text>
              </svg>
            </div>

            <div className="md:col-span-6 text-xs space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                <strong>光耦选型最核心参数——CTR（电流传输比）：</strong>输出侧三极管最大能吸走的集电极电流 <code>IC</code>，除以输入侧发光二极管灌入的电流 <code>IF</code>（即 <code>CTR = IC / IF × 100%</code>）。
              </p>
              <p>
                普通 PC817 的 CTR 范围在 <code>50% ~ 600%</code>，且随着工作几年 LED 光衰和高温，CTR 会明显下降！<strong>老工程师铁律：永远按手册最保守的下限 CTR（例如 50%）再打个对折来算输入限流电阻！</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">隔离器件三剑客：什么时候用 PC817，什么时候必须换高速隔离芯片？</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">型号分类</th>
                <th className="py-1.5 pr-3">最高速度</th>
                <th className="py-1.5">特点与选型建议</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['普通晶体管光耦 (PC817 / EL817)', '≤ 20 kHz', '极便宜！只适合按钮隔离、继电器反馈、电源反馈（跑 115200 串口波形直接糊死！）'],
                ['高速逻辑光耦 (6N137)', '10 Mbps', '内部集成光电二极管+高速比较器，可隔离 UART / 常规 SPI（输出需上拉电阻及 5V/3.3V 供电）'],
                ['数字磁耦/容耦 (ADuM1201 / CA-IS3722)', '50–150 Mbps', '无 LED 光衰问题、双向通道多、功耗极低，隔离 SPI / CAN / USB 首选'],
              ].map(([m, sp, note]) => (
                <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{m}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{sp}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="4.3"
          title="3.3V MCU 经 PC817 光耦可靠驱动 24V 侧负载"
          problem="PC817 最低保证 CTR = 50% (0.5)。24V 工业端需要输出晶体管导通饱和提供 IC = 5mA（或拉低 4.7kΩ 上拉电阻），MCU 3.3V IO 经输入电阻 R_in 驱动 PC817 内部红外 LED（Vf = 1.2V）。求 R_in 的最大值！"
          steps={[
            '按最低 CTR = 50% 核算所需最小输入电流：IF_min = IC / 0.5 = 5mA / 0.5 = 10mA。',
            '考虑 LED 多年光衰及低温余量（乘以 1.5 倍安全系数）：取 IF = 15mA（确保 3.3V MCU 引脚能输出 15mA，否则先加一颗小三极管扩流）。',
            '计算输入限流电阻：R_in = (3.3V - 1.2V) / 0.015A = 2.1V / 0.015A = 140 Ω（选用 120Ω 或 150Ω）。',
          ]}
          takeaway="如果忽略 CTR 直接按 1kΩ 接 3.3V（只有 2mA 驱动），高温或老化后光耦输出侧根本无法完全饱和，导致开关半死不活发热或误触发！"
        />
      </section>

      {/* 4.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.4 传感器指标、消除导线误差（三线制）与惠斯通电桥（Scherz Ch.6）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>五大指标与“观察者效应” (6.1)</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>准确度 vs 精密度：</strong>打靶中靶心叫准确度高；10 枪全打在同一个偏离靶心的点上叫精密度高（可通过软件校准消除系统偏移）。</li>
              <li><strong>分辨率与迟滞：</strong>能分辨的最小增量叫分辨率；升温曲线与降温曲线不重合叫迟滞。</li>
              <li><strong>观察者效应：</strong>测量电路本身从传感器抽走了能量（例如测温 NTC 通电电流太大导致自己发热升温！）。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>常见传感器原理图必知技巧 (6.2–6.7)</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>三线制 PT100 铂电阻：</strong>如果热电阻用 10 米长线接到电桥，导线自身电阻会引入几度误差！三线制把两根长线分别对称放进电桥的两个相邻桥臂，<strong>线阻互相抵消</strong>。</li>
              <li><strong>热电偶冷端补偿：</strong>两种金属焊接温差产生微伏电压，芯片必须同时测出接线端子处室温做冷端补偿。</li>
              <li><strong>霍尔与超声波：</strong>霍尔开关（A3144）输出开漏需接 <code>10kΩ</code> 上拉；HC-SR04 超声波用发脉冲到回波时间乘以声速 340m/s ÷ 2 算距离。</li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>小白融会贯通：为什么电子秤非要用“惠斯通电桥”而不是简单分压？</strong>
          <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
            光敏电阻或 NTC 阻值变化成千上万倍，简单分压就能看出几伏变化；但电子秤金属应变片用力压弯时，<code>1000Ω</code> 往往只变成 <code>1001Ω</code>（只变千分之一！）。直接用分压器只能得到“<code>2.500V</code> 变成 <code>2.5012V</code>”——想放大 100 倍就会把 2.5V 背景一起放大到 250V 爆表！而<strong>惠斯通电桥</strong>把两路分压器对着减，把共同的 <code>2.5V</code> 抵消归零，只把纯纯的 <code>1.2mV</code> 微弱差值干净送去放大！
          </p>
        </div>

        <FormulaBox
          title="惠斯通电桥差分输出公式（两组独立分压器之差！）"
          formula="V_diff = VB − VA = Vin × [ R_x / (R2 + R_x) − R3 / (R1 + R3) ]"
          vars={[
            '当四臂全相等（如全为 1kΩ）时，V_diff = 0.000 V（电桥平衡）',
          ]}
        />

        <WorkedExample
          number="4.4"
          title="手算电桥灵敏度：应变片仅仅增加 1%（10Ω），电桥输出几毫伏？"
          problem="电桥采用 5.00V 激励供电，左桥臂为 R1 = 1kΩ、R3 = 1kΩ，右桥臂上端 R2 = 1kΩ，下端应变片无受力时为 1kΩ，踩上一件物体后阻值增加 1% 变成 Rx = 1010Ω。求差分输出电压 ΔV！"
          diagram={<Ex44WheatstoneCalcSvg />}
          steps={[
            '先算左臂参考点电压 VA：VA = 5.00V × 1000 / (1000 + 1000) = 2.5000 V。',
            '再算右臂被测点电压 VB：VB = 5.00V × 1010 / (1000 + 1010) = 5050 / 2010 ≈ 2.5124 V。',
            '两臂相减得纯差分信号：ΔV = VB - VA = 2.5124V - 2.5000V = +12.4 mV！',
            '此时把这个干净的 12.4mV 送进第 5 章的仪表放大器放大 100 倍，就变成单片机最爱读的 1.24V 清晰电压！',
          ]}
          takeaway="如果电源稍微波动从 5V 变成 4.8V，VA 和 VB 会一起等比例缩水；若把 ADC 的参考电压 VREF+ 也接在同一个激励电源上（比率式测量），电源误差甚至能自动抵消！"
        />

        <WheatstoneBridgeLab />
      </section>

      <FaqList
        items={[
          {
            q: '原理图里光耦两边为什么要画成两种不同的地符号（GND 和 PGND）？',
            a: '因为光耦的全部意义就是“隔离两套互不相通的地线”！如果在原理图里一不小心把光耦两侧的地全连到了同一个 GND 符号上，那光耦就彻底白加了——强电地上的几百伏浪涌会直接顺着公共地线烧进单片机！',
          },
          {
            q: '为什么不能用普通白色照明 LED 接一个 10Ω 电阻直接通 5V 当手电筒？',
            a: '电源内阻或 LED 压降哪怕有 0.3V 的微小误差，电流就会暴增 (0.3V/10Ω=30mA) 引起严重光衰甚至烧毁。大功率照明 LED（如 1W/3W）务必使用专用恒流驱动芯片而不是简单串联电阻限流。',
          },
          {
            q: 'NTC 热敏电阻为什么需要查“B 值”和对照表，不能像电压那样线性换算温度？',
            a: '因为 NTC（负温度系数）阻值随温度是指数下降的（比如 25°C 时 10kΩ，85°C 时仅剩 1kΩ），非常不线性！在程序里需要用 Steinhart-Hart 公式（带 B 值如 3950）或查表插值换算温度；若需要全温区极其线性的输出，可以改用 IC 温度传感器（如 TMP36 / LM75 / DS18B20）。',
          },
          {
            q: '为什么不能把光耦 PC817 直接拿来传递来自 115200 波特率串口的数据？',
            a: 'PC817 内部光电三极管的开关上升/下降时间长达 4~18 微秒，而 115200bps 每一位只有 8.7 微秒！用 PC817 跑高速串口方波会严重畸变成三角波全丢包。串口、SPI 等高速数字通信必须改用 6N137（10Mbps）或磁耦/容耦数字隔离器！',
          },
          {
            q: '四线制称重传感器（红黑绿白四根线）接进电路板怎么认？',
            a: '这正是标准的全桥惠斯通电桥！通常是红/黑接激励电源（E+ / E-，如 5V 和 GND），绿/白是极其微弱的毫伏差分输出信号（S+ / S-），必须进专门的 24-bit 桥式 ADC 芯片（如 HX711）或仪表放大器！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图检查遇到光耦隔离边界两侧存在不同地网名（如 <code>GND_ISO</code> vs <code>GND</code>）时，软件必须能识别跨光耦/变压器拓扑而不误报“未接地”，且在检测到两侧误共用同一地符号时主动发出高危告警！
        </p>
      </DevInsightCallout>
    </div>
  );
};
