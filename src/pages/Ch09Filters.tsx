import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { TwinTNotchSvg } from '../components/diagrams/BookmarkSupplementDiagrams';
import { TwinTAndPassiveLcSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch09Filters: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 09 · 滤波器（Scherz 9.1–9.9）"
        title="第9章 滤波器：从巴特沃斯查表法、无源高低通/RLC/双 T 陷波，到 Sallen-Key 与开关电容 IC"
        subtitle="1:1 对齐第 9 章全部 9 节：搞懂四大滤波形态与巴特沃斯/切比雪夫/贝塞尔逼近，掌握 Scherz 无源 LC 归一化设计查表法、RLC 品质因数与双 T 有源自举陷波、Sallen-Key/MFB 与开关电容可编程滤波器。"
        sources={['Scherz Ch.9.1–9.9 滤波器', 'Electronics-Tutorials']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '9.1–9.2 & 9.4 滤波器须知与逼近对比' },
          { id: 'sec-2', label: '9.3 & 9.5 无源低通/高通与归一化查表' },
          { id: 'sec-3', label: '9.6–9.7 无源带通 Q 值与双 T 陷波' },
          { id: 'sec-4', label: '9.8 有源滤波器（Sallen-Key / MFB）' },
          { id: 'sec-5', label: '9.9 集成开关电容滤波器电路' },
        ]}
      />

      {/* 9.1 - 9.2 & 9.4 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.1–9.2 &amp; 9.4 滤波器四大形态与三种数学逼近深度对比（Scherz 9.1–9.2, 9.4）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">四大基础过滤任务（9.2）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5">类型</th>
                  <th className="py-1.5">放行谁 / 拦住谁</th>
                  <th className="py-1.5">典型原理图场景</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['低通 LPF', '放行直流/低频，砍掉高频', 'ADC 抗混叠、DAC/PWM 平滑、电源滤波'],
                  ['高通 HPF', '挡住直流偏置，放行高频交流', '音频隔直耦合、消除传感缓慢零漂'],
                  ['带通 BPF', '只放行中心频段 f₀ ± BW/2', '收音机选台、心电 0.5–40Hz 提取'],
                  ['带阻 / 陷波 Notch', '只挖掉某一个干扰窄频点', '精准滤除 50Hz / 60Hz 工频电网嗡声！'],
                ].map(([t, p, app]) => (
                  <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 font-semibold">{t}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{p}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">三种经典数学逼近响应对比（9.4）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5">曲线名</th>
                  <th className="py-1.5">通带 / 滚降 / 阶跃过冲</th>
                  <th className="py-1.5">适用场景</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['巴特沃斯 Butterworth', '通带最平坦 · 滚降 −20n dB/dec · 有轻微阶跃振铃', '通用音频、传感器抗混叠首选'],
                  ['切比雪夫 Chebyshev', '过渡带砍断最陡 · 通带有波纹起伏 · 过冲大', '强力切断紧挨着的邻频干扰（射频选台）'],
                  ['贝塞尔 Bessel', '群延迟恒定、相移线性 · 滚降最缓但方波无过冲', '方波脉冲、示波器前端与生物电波形还原'],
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
        </div>

        <BookCallout source="Scherz 9.1 · 级联无源滤波与陡度因子">
          <p>
            不要简单把两级相同的无源 RC 直接串联在一起：第二级会从第一级抽走电流导致截止点变形塌陷！如果要串联无源 RC 升级成高阶，必须让后一级电阻至少比前一级大 <strong>10 倍</strong>（同时电容缩小 10 倍），或改用 <strong>LC 梯形网络 / 有源运放缓冲</strong>。工程选阶数时先算<strong>陡度因子（f_stop / f_3dB）</strong>：1 阶每十倍频只降 <code>-20dB</code>（1/10），若要求在 <code>3× f_3dB</code> 处立刻压低 <code>-25dB</code>，查表得知至少需要 <strong>3 阶（n=3，每十倍频 -60dB / 每倍频 -18dB）</strong>才达标！
          </p>
        </BookCallout>
      </section>

      {/* 9.3 & 9.5 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.3 &amp; 9.5 无源低通、无源高通与巴特沃斯 LC 归一化查表法（Scherz 9.3 &amp; 9.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <FormulaBox
            title="一阶 RC / RL 与二阶无源 LC 截止频率及频率/阻抗缩放"
            formula="f_c(RC) = 1 / (2π · R · C)   |   L_actual = L_norm·R / (2π·f_c)   |   C_actual = C_norm / (2π·f_c·R)"
            vars={[
              '低通 RC：R 串联，C 并联对地；高通 RC：对调，C 串联隔直通交，R 并联对地',
              '高通 LC 缩放同理转换：直接把归一化电感/电容互换（或 L_HP = R/(2π·f_c·C_norm), C_HP = 1/(2π·f_c·R·L_norm)）',
            ]}
          />
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">两端匹配（Rs = RL = 1Ω, ωc = 1rad/s）巴特沃斯 π 型原型表</h3>
            <table className="w-full text-xs text-left font-mono-tech">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1 pr-2">阶数 n</th>
                  <th className="py-1 pr-2">滚降斜率</th>
                  <th className="py-1">π 型（C1 - L2 - C3 ...）归一化值</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['n = 1', '−20 dB/dec', '仅并联 C1 = 2.000 F'],
                  ['n = 2', '−40 dB/dec', 'C1 = 1.414 F，L2 = 1.414 H（L 型半节）'],
                  ['n = 3', '−60 dB/dec', 'C1 = 1.000 F，L2 = 2.000 H，C3 = 1.000 F'],
                  ['n = 4', '−80 dB/dec', 'C1=0.765F, L2=1.848H, C3=1.848F, L4=0.765H'],
                ].map(([ord, slp, val]) => (
                  <tr key={ord} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 pr-2 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{ord}</td>
                    <td className="py-1.5 pr-2" style={{ color: 'var(--accent-copper)' }}>{slp}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <TwinTAndPassiveLcSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="9.1"
            title="一阶无源低通 vs 高通 1kHz 快速设计与负载阻抗校核（9.3 &amp; 9.5）"
            problem="用标准 C = 10nF 电容做一个 fc ≈ 1kHz 的无源滤波器：（1）求所需 R；（2）若后面直接接一颗 10kΩ 负载电阻，还能保住 1kHz 截止点吗？"
            steps={[
              'R = 1 / (2π × 1000 × 10×10⁻⁹) ≈ 15.9 kΩ，取 E24 标准值 R = 16 kΩ（调换 R 和 C 位置就是 1kHz 无源高通！）。',
              '负载校核：16kΩ 源阻接上 10kΩ 负载后信号直接被分压砍掉大半！必须满足 Z_load ≥ 10 × R = 160kΩ（例如进高阻运放或 1MΩ 示波器才准确）。',
            ]}
            takeaway="设计无源滤波器时，不仅算 f_c，必须同步把前级输出阻抗和后级输入阻抗算进去！"
          />

          <WorkedExample
            number="9.2"
            title="用巴特沃斯归一化表设计 50Ω 系统、截止频率 100kHz 的 3 阶 π 型 LC 低通（Scherz 9.3）"
            problem="某信号源内阻 Rs = 50Ω，负载也是 RL = 50Ω。希望在 fc = 100kHz 处落到 −3dB，且对 300kHz 谐波砍掉至少 25dB。用 n=3 π 型归一化值（C1 = C3 = 1.0F，L2 = 2.0H）算出实际电容与电感！"
            steps={[
              '角频率 ωc = 2π × 100kHz ≈ 6.283 × 10⁵ rad/s。',
              '算实际电感 L2 = (L_norm × R) ÷ ωc = (2.0 × 50) ÷ (6.283×10⁵) ≈ 159 µH（选用标准 150µH 或自绕铁氧体电感）。',
              '算两侧并联电容 C1 = C3 = C_norm ÷ (ωc × R) = 1.0 ÷ (6.283×10⁵ × 50) ≈ 31.8 nF（选用标准 33nF C0G/薄膜电容）。',
            ]}
            takeaway="记住“选 π 型（两电容夹一电感）少用一颗贵重笨重电感；若负载阻值远大于源阻改用 T 型”！"
          />
        </div>
      </section>

      {/* 9.6 - 9.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.6–9.7 无源 RLC 带通（Q 值与带宽）与双 T 陷波设计（Scherz 9.6–9.7）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          把高通和低通串联适合做宽带带通（<code>f_high / f_low &gt; 2</code>）；若想切出极其狭窄的中心频段（比如收音机选台或 40kHz 超声波），须用 <strong>RLC 谐振带通</strong>（中心频率 <code>f₀ = 1/(2π√LC)</code>，带宽 <code>BW = f₀ / Q</code>，串联谐振 <code>Q = (1/R)·√(L/C)</code>）。而要精准挖掉某一个工频干扰点，不用大电感，只靠 3 电阻 + 3 电容的<strong>双 T（Twin-T）陷波器</strong>就能搞定；外加一颗运放把下端公共节点“自举反馈”（如上图右），更能把天然只有 <code>0.25</code> 的低 Q 值拉高到 <code>10+</code> 避免误伤邻近音频！
        </p>

        <TwinTNotchSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="9.3"
            title="动手算一组去除 50Hz 市电嗡嗡声的双 T 无源陷波器（Scherz 9.7）"
            problem="麦克风信号里混入了强烈的 50Hz 电网工频干扰。按照上方 Twin-T 经典 1 : 2 比例（臂电阻 R、接地电阻 R/2；臂电容 C、接地电容 2C），选用 C = 100nF，求 50Hz 陷波所需的电阻 R！"
            steps={[
              '双 T 精准陷波中心频率公式：f_notch = 1 / (2π · R · C) ⇒ R = 1 / (2π · f_notch · C)。',
              '代入 f = 50Hz，C = 100nF (10⁻⁷ F)：R = 1 / (2 × 3.1416 × 50 × 10⁻⁷) ≈ 31.8 kΩ（可选精密 31.6kΩ 1% 金属膜电阻）。',
              '确定全部 6 颗元件：上方两臂电阻 = 31.6kΩ，下方接地电阻 R/2 = 15.8kΩ（用两颗 31.6kΩ 并联凑出精准 R/2！）；下方两臂电容 C = 100nF，上方接地电容 2C = 200nF（两颗 100nF 并联凑出精准 2C！）。',
            ]}
            takeaway="双 T 陷波器最怕元件容差不匹配导致凹槽不够深！“两颗并联凑 2C 与 R/2”天然配对最精准。"
          />

          <WorkedExample
            number="9.4"
            title="计算 40kHz 超声波接收端的串联 RLC 窄带通滤波器（Scherz 9.6）"
            problem="想专门放行 f₀ = 40kHz 超声脉冲，要求带宽 BW = 4kHz（即 Q = 10），取总回路电阻 R = 100Ω。求电感 L 与谐振电容 C！"
            steps={[
              '由 BW = f₀ / Q 确认要求 Q = 40kHz ÷ 4kHz = 10。',
              '由串联 Q = (2π · f₀ · L) / R ⇒ L = (Q · R) / (2π · f₀) = (10 × 100) ÷ (2π × 40,000) ≈ 3.98 mH（选标准 3.9mH）。',
              '由 f₀ = 1 / (2π√(LC)) 反算 C = 1 / ((2π · 40,000)² × 3.98×10⁻³) ≈ 3.98 nF（选标准 3.9nF C0G 电容）。',
            ]}
            takeaway="电感自带直流绕线内阻 R_dc 会白白吃掉串联总阻 R，高频高 Q 回路务必选低 DCR 的磁芯电感！"
          />
        </div>
      </section>

      {/* 9.8 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.8 有源滤波器设计：Sallen-Key 与多反馈 MFB（Scherz 9.8）
        </h2>
        <div className="technical-card p-4 space-y-2">
          <h3 className="font-semibold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
            二阶有源低通 Sallen-Key 拓扑 vs 多反馈（MFB）反相拓扑对比
          </h3>
          <svg viewBox="0 0 360 130" className="w-full max-w-[460px] mx-auto h-auto rounded border p-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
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
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            <strong>Sallen-Key 等电阻法：</strong><code>R1 = R2 = R</code>，<code>C1 = 2C</code>，<code>C2 = C</code>，截止频率 <span className="font-mono-tech">fc = 1 / (2π·R·C·√2)</span>；做高通只需把两颗 R 和两颗 C 位置互换（变成 <code>C1 = C2 = C</code>、<code>R1 = R</code>、<code>R2 = 2R</code>）。如果做超高 Q 值带通（如 <code>Q &gt; 5</code>）或严苛高频阻带抑制，必须换<strong>多反馈（MFB）反相有源拓扑</strong>，它靠反相虚地隔离输入，不会在高频发生 Sallen-Key 电容直通穿漏！
          </p>
        </div>

        <WorkedExample
          number="9.5"
          title="30 秒手算一台 1kHz 巴特沃斯二阶 Sallen-Key 低通滤波器（Scherz 9.8.1）"
          problem="取标准薄膜/C0G 电容 C2 = C = 10nF、C1 = 2C = 20nF，设 fc = 1000Hz，求等值电阻 R。"
          steps={[
            'R = 1 / (2π · fc · C · √2) = 1 / (2 × 3.1416 × 1000 × 10⁻⁸ × 1.4142) ≈ 11,254 Ω。',
            '选 E24 标准值 R = 11.0 kΩ（实测 fc ≈ 1023 Hz），对 10kHz 噪声立砍 −40dB（缩为 1/100），通带极其平坦！',
          ]}
          takeaway="无需手解复杂微分方程，记住两颗同电阻 + 2 倍电容就能稳稳做出二阶巴特沃斯！"
        />
      </section>

      {/* 9.9 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.9 集成滤波器电路：开关电容可编程滤波器 IC（Scherz 9.9）
        </h2>
        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>用时钟频率“遥控”截止频率：MF10 / MAX291 / MAX7400（9.9）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            如果软件想在运行中把低通滤波器的截止频率从 500Hz 实时改成 5kHz，焊死在板上的电阻电容是改不动的！<strong>开关电容滤波器 IC</strong>（以及基于多运放的状态变量滤波器 UAF42）利用内部 MOS 开关以高频时钟 <code>f_clk</code> 来回切换微电容充放电，等效成一颗电阻 <span className="font-mono-tech font-bold">R_eq = 1 / (f_clk · C)</span>。例如 8 阶巴特沃斯芯片 <code>MAX291</code> 的截止频率严格锁死为 <code className="font-mono-tech font-bold">fc = f_clk / 100</code>：外部只需接单片机一根 PWM 时钟线，不换一颗零件就能做出 <strong>−160dB/十倍频</strong>（−48dB/倍频）砖墙般陡峭的可编程滤波器！（注意芯片属于采样离散系统：输入端需加一阶简单 RC 防止信号超过 <code>f_clk/2</code> 发生混叠，输出端亦可加轻量 RC 平滑残留的高频时钟毛刺。）
          </p>
        </div>

        <WorkedExample
          number="9.6"
          title="MAX291 8 阶开关电容低通时钟编程与抗混叠校验（Scherz 9.9）"
          problem="用 MAX291（比例 f_clk / fc = 100 : 1）实现可在 500Hz（心电模式）与 2kHz（语音模式）间随时软件切换的陡峭低通滤波。单片机 PWM 应分别输出多高时钟？前端加几 kHz 简单 RC 防混叠？"
          steps={[
            '500Hz 模式：所需时钟 f_clk = 100 × 500Hz = 50 kHz；2kHz 模式：f_clk = 100 × 2000Hz = 200 kHz（单片机定时器一步改分频值即可瞬切！）。',
            '奈奎斯特防混叠校验：最低采样钟 50kHz 的一半为 25kHz；只需在芯片前加一级 1kΩ + 10nF 简单一阶 RC（fc ≈ 15.9kHz），即可把混叠高频干净挡在门外且不影响 2kHz 语音通带！',
          ]}
          takeaway="开关电容 IC 的最大魅力：1 颗 8 脚芯片顶 4 颗精密运放 + 16 颗精密电容电阻，而且频率精度由石英晶振决定！"
        />
      </section>

      <FaqList
        items={[
          {
            q: '怎么把 Sallen-Key 二阶低通滤波器一秒改造成二阶高通滤波器？',
            a: '只需把图里的“两颗水平主路电阻 R”和“两颗电容 C1/C2”位置全部互换即可（电容串联隔直流、电阻接反馈与对地，且变成 C1=C2=C、R1=R、R2=2R）。',
          },
          {
            q: '做滤波器时电容该选陶瓷 X7R 还是 C0G/NP0 或薄膜电容？',
            a: '绝对避免在信号主路径用 X7R/Y5V！它们容值误差 ±20%、随温度和电压剧烈漂移甚至有压电微音啸叫！精确滤波必须选用 C0G (NP0) 陶瓷电容或聚酯/聚丙烯薄膜电容。',
          },
          {
            q: '为什么 Sallen-Key 高频滤波到几百 kHz 之后，阻带衰减反而翘起来漏信号了？',
            a: '因为运放自身增益带宽积 GBW 有限，到了高频开环增益跌到接近 1，输出脚失去低阻控制能力让信号直接从反馈电容 2C“穿通”过去了；极高频可改用 MFB 或先加一阶无源 RC 预衰减。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          若原理图工具在绘制典型滤波器拓扑时能弹出“截止频率 fc 与容差敏感度预览”及“X7R 电容用于模拟滤波告警”，能大幅降低模拟硬件调参时间。
        </p>
      </DevInsightCallout>
    </div>
  );
};
