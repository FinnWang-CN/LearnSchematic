import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { OpAmpLab } from '../components/diagrams/OpAmpLab';
import { SchmittComparatorLab } from '../components/diagrams/SchmittComparatorLab';
import { Ex51OpAmpNonInvSvg, Ex52SchmittTriggerSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex52VirtualGndAmpSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';

export const Module5AnalogFilters: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 05 · 运算放大器、比较器与有源滤波器"
        title="运放五大拓扑、非理想避坑、施密特迟滞与滤波器设计"
        subtitle="从水流杠杆手推虚短虚断，学会单电源虚拟地放大交流、对比常用运放选型、计算施密特双门限抗抖电阻，以及设计二阶 Sallen-Key 巴特沃斯低通滤波器。"
        sources={['Scherz Ch.8 运算放大器', 'Scherz Ch.9 滤波器', 'Electronics-Tutorials']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '5.1 运放杠杆类比与公式推导' },
          { id: 'sec-2', label: '5.2 五大运放电路公式与例题' },
          { id: 'sec-3', label: '5.3 非理想参数避坑与虚拟地' },
          { id: 'sec-4', label: '5.4 比较器与施密特迟滞例题' },
          { id: 'sec-5', label: '5.5 滤波器图谱与 Sallen-Key' },
        ]}
      />

      {/* 5.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.1 运放物理直觉：水流杠杆与虚短/虚断双法则（Scherz 8.1–8.4）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 把运放内部看作三级结构：前级高阻差分放大（比较 <code>+</code> 和 <code>-</code> 压力差）、中间级超高增益电压放大（开环增益往往 ≥ 100,000 倍）、输出级低阻推挽驱动。
          当外部把输出端接电阻连回反相端 <code>-</code> 构成<strong>负反馈</strong>时，运放就会自动调节输出直到两输入脚几乎相等（<strong>虚短 V+ ≈ V−</strong>），且两个输入脚自身高阻几乎不进出电流（<strong>虚断 I+ = I− ≈ 0</strong>）。
        </p>

        <OpAmpLab />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-cobalt)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              手推①：同相放大器 <span className="font-mono-tech">Vout = (1 + Rf / Rin) · Vin</span>
            </div>
            <ol className="list-decimal list-inside space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>虚短：</strong>负反馈时，运放拼命把反相脚 <code>−</code> 维持到等于同相脚 <code>+</code>，所以 <code>V− = V+ = Vin</code>。</li>
              <li><strong>虚断 + 分压：</strong><code>−</code> 脚不吃电流（<code>I− = 0</code>），<code>Rf</code> 与 <code>Rin</code> 组成标准<strong>第 1 章分压器</strong>：<code>V− = Vout × Rin / (Rf + Rin)</code>。</li>
              <li><strong>移项即得：</strong><code>Vout = Vin × (Rf + Rin) / Rin = (1 + Rf / Rin) · Vin</code>！</li>
            </ol>
          </div>

          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-copper)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              手推②：反相放大器 <span className="font-mono-tech">Vout = −(Rf / Rin) · Vin</span>
            </div>
            <ol className="list-decimal list-inside space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>虚地：</strong>同相脚 <code>+</code> 直接接地（<code>V+ = 0V</code>），由虚短可得 <code>V− = 0V</code>（反相脚像接地一样，但并不直接连地线，称“虚地”）。</li>
              <li><strong>电流流向：</strong>输入电流 <code>I_in = (Vin − 0) / Rin</code> 来到节点 <code>−</code>。</li>
              <li><strong>虚断拐弯：</strong>因为 <code>I− = 0</code> 进不去运放，这股电流只能全部拐弯穿过 <code>Rf</code> 流向输出端，所以 <code>Vout = 0 − I_in × Rf = −(Rf / Rin) · Vin</code>！</li>
            </ol>
          </div>
        </div>
      </section>

      {/* 5.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.2 五大运放模拟运算电路与传感器/音频放大实战（Scherz 8.4 &amp; 8.17–8.18）
        </h2>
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

        <WorkedExample
          number="5.2"
          title="单电源 5V 下用“2.5V 虚拟地”放大正负交替的 ±50mV 音频信号"
          problem="板子上只有 +5V 和 0V GND 单电源（没有 -5V），如果直接拿普通反相放大器放大 ±50mV 交流音频，负半周会被直接切掉（削底失真）！如何用两颗 10kΩ 电阻建立 2.5V 虚拟地来放大 20 倍？"
          diagram={<Ex52VirtualGndAmpSvg />}
          steps={[
            '造出 2.5V 中点偏置：用两颗 10kΩ 分压把 +5V 切出 2.5V（并一颗 10µF 电容对地稳压），直接连进运放的同相端 +（此时 V+ = 2.5V）。',
            '配置 20 倍反相放大：选 Rin = 1.0kΩ，Rf = 20kΩ（放大倍数 -20）。',
            '在输入端串联一颗 1µF 隔直电容：挡住 2.5V 直流不倒灌进前级麦克风，只放行交流 ±50mV！',
            '看输出波形范围：静态无声音时，输出稳稳停在 2.5V；声音来了之后，输出在 2.5V ± (20 × 50mV) = 2.5V ± 1.0V，即在 1.5V ~ 3.5V 之间完整丝滑地上下摆动，正好还能直接送进单片机 ADC 采样！',
          ]}
          takeaway="“同相端架设 VCC/2 虚拟地 + 输入输出加隔直电容”是单电源系统处理正负交流音频/震动传感器的绝对通用模板！"
        />
      </section>

      {/* 5.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.3 真实运放非理想参数避坑与小白选型清单（Scherz 8.7–8.11）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>直流误差：失调电压 Vos 与输入偏置电流</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>输入失调电压 Vos：</strong>真实晶体管不完全对称，如 LM358 的 Vos 约 <code>2mV</code>，放大 100 倍后无信号时输出直接漂移 <code>0.2V</code>！精密微弱测量选零漂移运放（Vos &lt; 50µV）。</li>
              <li><strong>输入偏置电流 Ib：</strong>BJT 输入级运放（如 LM358）需要几十 nA 电流，反馈电阻别选到几 MΩ；JFET/CMOS 输入级运放（TL072 / MCP6002）输入电流低至 pA 级。</li>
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

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">新手常用运放 &amp; 比较器黄金选型表（记住这 6 颗够用 90% 项目）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">推荐型号</th>
                <th className="py-1.5 pr-3">供电与特性</th>
                <th className="py-1.5">最佳出场位置</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['LM358 (双运放)', '3V–32V · 极便宜 · 非轨到轨输出', '5V/12V 宽电压粗糙跟随器或低频信号放大（输出最高到 VCC−1.5V）'],
                ['MCP6002 / TLV2372', '1.8V–6V · 真正单电源轨到轨 I/O', '3.3V / 5V 单片机系统 ADC 前端放大与电压跟随器首选！'],
                ['OPA333 / INA180', '1.8V–5.5V · 超低失调 (<10µV)', '精密毫伏级电流采样电阻（如 10mΩ）差分放大或零漂移测量'],
                ['NE5532 / TL072', '±5V~±15V · 低噪声高带宽音频级', '音频前级放大、调音台混音器与发烧级有源滤波器'],
                ['INA128 / AD620', '单芯片 3 运放仪表放大器', '只需接 1 颗增益电阻 RG 即可精准放大第 4 章惠斯通电桥！'],
                ['LM393 (双比较器)', '专用开漏输出比较器（极快切换）', '把缓慢模拟电压干脆转成方波（切记输出脚必接上拉电阻！）'],
              ].map(([mod, spec, use]) => (
                <tr key={mod} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{mod}</td>
                  <td className="py-2 pr-3">{spec}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.4 比较器与施密特迟滞窗口计算（Scherz 8.12–8.15）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>为什么不要拿普通运放临时当比较器用？</strong>运放内部带有防止负反馈自激的频率补偿电容，导致它从饱和贴边猛地翻到另一边极慢（压摆率限制，可能要十几微秒且功耗暴增），有些运放输入脚拉开大压差还会损坏！将模拟信号转成干脆利落的高低电平脉冲时，务必选用<strong>专用比较器（如 LM393 / TLV3501）</strong>。注意 LM393 是<strong>开漏输出</strong>，原理图里千万别忘了在输出脚接一颗上拉电阻（如 4.7kΩ）到 VCC，否则输出永远变不了高电平！
        </p>

        <SchmittComparatorLab />

        <WorkedExample
          number="5.3"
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.5 滤波器图谱与二阶 Sallen-Key 设计步骤（Scherz Ch.9）
        </h2>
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
              <text x="168" y="94" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C2 = C</text>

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

        <WorkedExample
          number="5.4"
          title="30 秒手算出一台 1kHz 巴特沃斯二阶 Sallen-Key 低通滤波器"
          problem="参考上方 Sallen-Key 原理图，取好买的标准聚酯薄膜或 C0G 电容 C2 = C = 10nF、C1 = 2C = 20nF（由两颗 10nF 并联得到），想把截止频率准确设在 fc = 1000Hz，两颗等值电阻 R 该选多大？"
          steps={[
            '套用等电阻巴特沃斯绝招公式：fc = 1 / (2π · R · C · √2) ⇒ R = 1 / (2π · fc · C · √2)。',
            '代入数值：R = 1 / (2 × 3.1416 × 1000 × 10×10⁻⁹ × 1.4142) ≈ 1 / (8.886 × 10⁻⁵) ≈ 11,254 Ω。',
            '选取最接近的 E24 标准值 R = 11.0 kΩ（实测 fc ≈ 1023 Hz），对 10kHz 以上的噪声可瞬间提供 -40dB（缩小 100 倍！）的强力衰减，且通带 500Hz 内极其平坦。',
          ]}
          takeaway="这就是 Sallen-Key 等电阻法的优雅之处：无需解复杂的二阶微分方程，用两颗相同电阻 + 两倍比例电容就能稳稳做出教科书级的巴特沃斯曲线！"
        />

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
          {
            q: '四运放 LM324 我只用了其中 3 个，第 4 个闲置不用的运放脚能直接全部悬空吗？',
            a: '绝对不要全部悬空！悬空的输入脚会拾取空间干扰让内部输出乱震荡，拉高整颗芯片功耗甚至把噪声串扰进另外 3 个通道。正确接法：接成“电压跟随器”（把输出直接连回反相端 −），并把同相端 + 接到干净的稳定电压（如 VCC/2，或有负电源时接 GND）。',
          },
          {
            q: '怎么把上面设计的 Sallen-Key“低通滤波器”一秒改造成“高通滤波器”？',
            a: '只需把电路图里的“两颗水平电阻 R”和“两颗电容 C1/C2”位置全部对调！让电容串联在信号主路上（隔直流放高频），两颗电阻分别接在输出和反馈地端，就立刻变成二阶有源高通滤波器了。',
          },
          {
            q: '如果放大倍数太大，用一颗运放直接放大 1000 倍好，还是分两级各放大 32 倍好？',
            a: '必须分两级！单级放大 1000 倍时，1MHz 运放的带宽会直接缩水到可怜的 1kHz（GBW=Av×f），且运放自身 2mV 失调电压会被放大成 2.0V 误差彻底淹没信号。分成两级各 31.6 倍（中间加隔直电容去掉前级直流失调），带宽足有 31kHz 且极稳定！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图软件里，如果遇到多子单元（Multi-Unit）芯片（如 LM324 的 A/B/C/D 四个运放及隐藏电源单元），自动 ERC 必须检查“是否漏放了某个 Unused Unit 导致电源未连或输入悬空”。
        </p>
      </DevInsightCallout>
    </div>
  );
};
