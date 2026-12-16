import React from 'react';
import { BookCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { OpAmpLab } from '../components/diagrams/OpAmpLab';
import { SchmittComparatorLab } from '../components/diagrams/SchmittComparatorLab';
import { Ex51OpAmpNonInvSvg, Ex52SchmittTriggerSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module5AnalogFilters: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 05 · 运算放大器、比较器与有源滤波器"
        title="运放五大拓扑、非理想避坑、施密特迟滞与滤波器设计"
        subtitle="从水流杠杆推导出虚短虚断，学会计算传感器放大与施密特双门限电阻，看懂失调/GBW/压摆率坑以及二阶 Sallen-Key 有源滤波。"
        sources={['Scherz Ch.8 运算放大器', 'Scherz Ch.9 滤波器', 'Electronics-Tutorials']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '5.1 运放杠杆类比与交互实验' },
          { id: 'sec-2', label: '5.2 五大运放电路公式与例题' },
          { id: 'sec-3', label: '5.3 非理想参数避坑与虚拟地' },
          { id: 'sec-4', label: '5.4 比较器与施密特迟滞例题' },
          { id: 'sec-5', label: '5.5 滤波器图谱与 Sallen-Key' },
        ]}
      />

      {/* 5.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.1 运放物理直觉：水流杠杆与虚短/虚断双法则（Scherz 8.1–8.4）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 把运放内部看作三级结构：前级高阻差分放大（比较 <code>+</code> 和 <code>-</code> 压力差）、中间级超高增益电压放大（开环增益往往 ≥ 100,000 倍）、输出级低阻推挽驱动。
          当外部把输出端接电阻连回反相端 <code>-</code> 构成<strong>负反馈</strong>时，运放就会自动调节输出直到两输入脚几乎相等（<strong>虚短 V+ ≈ V−</strong>），且两个输入脚自身高阻几乎不进出电流（<strong>虚断 I+ = I− ≈ 0</strong>）。
        </p>

        <OpAmpLab />

        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed" style={{ borderLeft: '4px solid var(--accent-cobalt)' }}>
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
            小白手推一遍：同相放大公式 <span className="font-mono-tech">Vout = (1 + Rf / Rin) · Vin</span> 怎么来的？
          </div>
          <ol className="list-decimal list-inside space-y-1" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>虚短：</strong>负反馈工作正常时，运放拼命把反相脚 <code>−</code> 维持到和同相脚 <code>+</code> 相等，所以 <code>V− = V+ = Vin</code>。</li>
            <li><strong>虚断 + 分压：</strong>因为 <code>−</code> 引脚内部高阻不吃电流（<code>I− = 0</code>），反馈电阻 <code>Rf</code> 和接地电阻 <code>Rin</code> 恰好组成了一个标准<strong>第 1 章分压器</strong>：<code>V− = Vout × Rin / (Rf + Rin)</code>。</li>
            <li><strong>合并整理：</strong>把 <code>V− = Vin</code> 代入即可得 <code>Vout = Vin × (Rf + Rin) / Rin = (1 + Rf / Rin) · Vin</code>！是不是一瞬间就不再需要死记硬背了？</li>
          </ol>
        </div>
      </section>

      {/* 5.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.2 五大运放模拟运算电路公式与传感器放大实战（Scherz 8.4 & 8.17–8.18）</h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">经典电路名称</th>
                <th className="py-1.5 pr-3">输出传输公式</th>
                <th className="py-1.5">典型工程场景</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['电压跟随器 (Buffer)', 'Vout = Vin', '输入阻抗无穷大、输出阻抗极低，防止高阻信号源被后级 ADC 拉垮。'],
                ['同相放大器', 'Vout = (1 + Rf / Rin) · Vin', '保持输入同相位放大且输入阻抗极高（最常用！）。'],
                ['反相放大器', 'Vout = −(Rf / Rin) · Vin', '可做小于 1 倍衰减，或极易扩展为多路信号加权混音。'],
                ['反相求和 / 混音器', 'Vout = −Rf·(V1/R1 + V2/R2 + ...)', '音频调音台混音器、简单电阻权值 DAC。'],
                ['差分放大 / 仪表放大器', 'Vout = (V+ − V−) · (1 + 2R1/RG)', '放大第 4 章惠斯通电桥 mV 级输出，强烈抑制共模 50Hz 干扰（CMRR 高）。'],
              ].map(([n, f, app]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{f}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="5.1"
          title="将 0~100mV 微弱信号同相放大至 0~3.0V 送给单片机 ADC"
          problem="某压力调理输出范围是 0 ~ 100mV，希望精准放大 30 倍变成 0 ~ 3.0V 喂给单电源 3.3V 的 MCU ADC。请选出标准阻值并说明为什么不能选用老古董 LM741 或普通 LM358！"
          diagram={<Ex51OpAmpNonInvSvg />}
          steps={[
            '目标放大倍数 Av = 3.0V / 0.1V = 30 倍。使用同相放大公式 Av = 1 + Rf / Rin ⇒ Rf / Rin = 29。',
            '取标准高精度 1% 电阻 Rin = 1.0 kΩ，则 Rf = 29 kΩ（标准 E24 可用 27kΩ+2kΩ 串联，或用 30kΩ 得 31 倍：0~3.1V 留出 0.2V 离 3.3V 安全裕量！）。',
            '单电源坑点排查：因为最低输入为 0V、最高输出到 3.1V，而供电是单电源 0V 和 +3.3V！老式 LM741 在 3.3V 下根本不工作；普通 LM358 在 3.3V 供电下输出最高只能爬到 3.3-1.5 = 1.8V 就饱和了！',
            '正确选型：必须选用标明“Low-Voltage Single-Supply Rail-to-Rail I/O（低压单电源轨到轨）”的精密运放（如 MCP6001 / TLV2371 / OPA333）。',
          ]}
          takeaway="做单电源 3.3V/5V 电路时，第一眼去翻手册查两件事：最低工作电压是否支持 3.3V，以及输入/输出摆幅是不是 Rail-to-Rail（轨到轨）！"
        />
      </section>

      {/* 5.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.3 真实运放非理想参数完全避坑手册（Scherz 8.7–8.11）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>直流误差与单电源虚拟地偏置</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>输入失调电压 Vos：</strong>真实晶体管不完全对称，如 LM358 的 Vos 约 <code>2mV</code>，放大 100 倍后无信号时输出直接漂移 <code>0.2V</code>！精密微弱测量选零漂移运放（Vos &lt; 50µV）。</li>
              <li><strong>单电源放大交流信号（虚拟地 VCC/2）：</strong>只有 +5V 单电源却要放大正负摆动的音频怎么办？用两颗 10kΩ 分压造出一个 <code>2.5V</code> 偏置中点（外加 10µF 电容稳压），再通过隔直电容把交流信号耦合进去！</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>高速限制：GBW 带宽、压摆率 SR 与容性振荡</div>
            <FormulaBox
              title="增益带宽积与不失真最大正弦频率"
              formula="f_(-3dB) = GBW / Av   |   f_max = SlewRate / (2π × V_peak)"
            />
            <p style={{ color: 'var(--text-secondary)' }}>
              比如一颗 1MHz GBW 的运放接成 100 倍放大器，它的实际有效带宽只剩下 <code>1MHz / 100 = 10kHz</code>！此外千万别把大电容（如 &gt;100pF）直接挂在普通运放输出脚上对地，容易引发相移自激高频尖叫（需串联 10~50Ω 隔离电阻）。
            </p>
          </div>
        </div>
      </section>

      {/* 5.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.4 比较器与施密特迟滞窗口计算（Scherz 8.12–8.15）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          将微弱模拟信号与参考电压对比输出方波高低电平时，务必选用<strong>专用比较器（如 LM393 / TLV3501）</strong>。注意 LM393 是<strong>开漏输出</strong>，原理图里千万别忘了在输出脚接一颗上拉电阻（如 4.7kΩ）到 VCC，否则输出永远变不了高电平！
        </p>

        <SchmittComparatorLab />

        <WorkedExample
          number="5.2"
          title="用三电阻设计同相施密特迟滞比较器（5V 供电，翻转窗口 2.0V ↔ 3.0V）"
          problem="推挽输出比较器供电为 0V~5V，反相输入端固定接 Vref = 2.5V。在输入端通过 R1 接到同相端 +，并在输出端与同相端 + 之间接入正反馈电阻 R2，希望输入上升到 V_TH = 3.0V 翻高，下降到 V_TL = 2.0V 翻低。求 R2 / R1 比值！"
          diagram={<Ex52SchmittTriggerSvg />}
          steps={[
            '当输出为 0V 时，输入要升到 V_TH = 3.0V 才能把同相端 + 拉到 2.5V：由分压关系 (2.5 - 0) / R2 = (3.0 - 2.5) / R1 ⇒ R2 / R1 = 2.5 / 0.5 = 5。',
            '验算下降阈值：当输出翻高到 5.0V 时，输入要跌到 V_TL 才能使同相端跌回 2.5V：(5.0 - 2.5) / R2 = (2.5 - V_TL) / R1 ⇒ 2.5 / 5 = 2.5 - V_TL ⇒ V_TL = 2.0V！完全对称！',
            '选标准阻值：取 R1 = 10 kΩ，R2 = 51 kΩ（得到约 1.0V 迟滞窗口，彻底免疫门限附近的 0.5V 噪声毛刺！）。',
          ]}
          takeaway="正反馈电阻 R2 与 R1 比值越大，迟滞窗口越窄；比值越小，抗干扰死区越宽。"
        />
      </section>

      {/* 5.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.5 滤波器图谱与二阶 Sallen-Key 设计步骤（Scherz Ch.9）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">三种经典数学逼近响应曲线对比</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5">曲线名</th>
                  <th className="py-1.5">核心特征</th>
                  <th className="py-1.5">适用场景</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['巴特沃斯 Butterworth', '通带极度平坦，-40dB/十倍频(二阶)', '通用音频、传感器抗混叠首选'],
                  ['切比雪夫 Chebyshev', '阻带砍断最陡峭，但通带有波纹起伏', '需要死死切掉邻频强干扰的场合'],
                  ['贝塞尔 Bessel', '通带内群延迟恒定，方波过冲最小', '方波脉冲、心电/医疗波形还原'],
                ].map(([n, char, app]) => (
                  <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 font-semibold">{n}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{char}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="technical-card p-4 space-y-2">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              二阶有源低通：Sallen-Key 拓扑速成公式 (9.8)
            </h3>
            <svg viewBox="0 0 360 130" className="w-full h-auto rounded border p-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="12" y="64" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">Vin</text>
              <line x1="34" y1="60" x2="55" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
              <rect x="55" y="52" width="34" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="72" y="63" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R</text>
              <line x1="89" y1="60" x2="122" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
              <circle cx="105" cy="60" r="3" fill="var(--accent-copper)" />
              <rect x="122" y="52" width="34" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="139" y="63" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R</text>
              <line x1="156" y1="60" x2="210" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
              <circle cx="182" cy="60" r="3" fill="var(--svg-wire)" />

              <path d="M 105 60 L 105 24 L 160 24" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
              <line x1="160" y1="15" x2="160" y2="33" stroke="var(--accent-copper)" strokeWidth="2.2" />
              <line x1="167" y1="15" x2="167" y2="33" stroke="var(--accent-copper)" strokeWidth="2.2" />
              <path d="M 167 24 L 290 24 L 290 74" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
              <text x="163" y="12" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">C1 = 2C</text>

              <line x1="182" y1="60" x2="182" y2="86" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="172" y1="86" x2="192" y2="86" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="172" y1="92" x2="192" y2="92" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="182" y1="92" x2="182" y2="110" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="170" y1="110" x2="194" y2="110" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="198" y="94" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C2 = C</text>

              <polygon points="210,48 210,100 268,74" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="216" y="64" fontSize="10" fontWeight="700" fill="var(--svg-wire)">+</text>
              <text x="217" y="89" fontSize="10" fontWeight="700" fill="var(--svg-wire)">−</text>
              <line x1="268" y1="74" x2="325" y2="74" stroke="var(--accent-emerald)" strokeWidth="2.2" />
              <text x="328" y="78" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">Vout</text>
              <path d="M 290 74 L 290 114 L 198 114 L 198 86 L 210 86" fill="none" stroke="var(--svg-wire)" strokeWidth="1.8" />
            </svg>
            <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              等电阻巴特沃斯绝招：直接取 <code>R1 = R2 = R</code>，<code>C1 = 2C</code>，<code>C2 = C</code>，截止频率刚好 <span className="font-mono-tech">fc = 1 / (2π·R·C·√2)</span>！另外用<strong>双 T 陷波器</strong>可在 50Hz 精准挖掉交流工频嗡嗡声。
            </p>
          </div>
        </div>

        <BookCallout source="Scherz 9.1 · 级联滤波器为什么必须用有源隔离？">
          <p>
            不要简单把两级无源 RC 直接串在一起：第二级会抽走第一级的电流造成严重负载效应。加入运放缓冲后即可逐级无痛累加到四阶（-80dB/十倍频）、六阶！
          </p>
        </BookCallout>
      </section>

      <FaqList
        items={[
          {
            q: '怎么判断原理图里的运放是“负反馈（放大）”还是“正反馈（比较器/振荡）”？',
            a: '只要顺着输出脚找反馈电阻：连回 “−” 反相输入端就是负反馈（稳定放大或滤波）；连回 “+” 同相输入端就是正反馈（施密特比较器或弛张振荡器）。',
          },
          {
            q: '为什么很多原理图里的运放和数字逻辑芯片会把电源去耦电容（100nF）单独画在图纸角落里？',
            a: '对于双运放（LM358）或四运放（LM324），A/B/C/D 四个三角形经常画在不同的信号路径页面上，而它们共用同一对第 8 脚 VCC 和第 4 脚 GND 供电！因此常把电源子单元连同 100nF 去耦电容放在电源统一管理区。',
          },
        ]}
      />
    </div>
  );
};
