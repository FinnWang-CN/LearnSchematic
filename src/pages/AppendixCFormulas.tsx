import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc } from '../components/TextbookWidgets';

export const AppendixCFormulas: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="APPENDIX C · 常用事实与公式速查（Scherz Appendix C.1–C.9）"
        title="附录 C · 常用事实、数学工具与全书核心公式速查手册"
        subtitle="1:1 对齐原书附录 C 全部 9 节并扩展全书 16 章工程速查表：画原理图、调试实验和算参数时，随时按 Ctrl+K 一键翻出这一页查希腊字母、SI 词头、复数欧拉/三角/微积分、全书公式与 E12 电阻数列！"
        sources={['Scherz Appendix C Useful Facts & Formulas']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: 'C.1–C.2 希腊字母、SI 词头与常数' },
          { id: 'sec-2', label: 'C.3–C.7 代数、指数对数、三角与复数' },
          { id: 'sec-3', label: 'C.8–C.9 电子学高频微积分对照表' },
          { id: 'sec-4', label: 'C.10 全书 16 章公式与 E12 阻值总表' },
        ]}
      />

      {/* C.1 - C.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.1–C.2 希腊字母工程含义、SI 10 的幂词头与物理常数（Scherz C.1–C.2）
        </h2>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">看原理图与数据手册必认的 16 个希腊字母（C.1）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1 pr-3">字母 / 读音</th>
                <th className="py-1 pr-3">电子学常见物理量含义</th>
                <th className="py-1 pr-3">字母 / 读音</th>
                <th className="py-1">电子学常见物理量含义</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['α (Alpha)', 'BJT 共基极电流增益 (IC/IE)；热温漂系数', 'μ (Mu)', '微 (10⁻⁶)；磁导率；μF/μH'],
                ['β (Beta)', 'BJT 直流放大倍数 hFE；反馈系数', 'π (Pi)', '圆周率 3.14159…（2πf = 角频率 ω）'],
                ['γ (Gamma)', '射频传输线反射传播常数', 'ρ (Rho)', '电阻率 (Ω·m)；电荷密度'],
                ['Δ / δ (Delta)', '变化量/误差（ΔVpp 纹波）；相对误差；占空比', 'σ (Sigma)', '电导率 (S/m)；正态分布标准差'],
                ['ε (Epsilon)', '介电常数（决定电容大小）；自然底 e 近似', 'τ (Tau)', '时间常数（RC 与 L/R）；机械转矩'],
                ['η (Eta)', '电源/电机转换效率 (P_out / P_in)', 'Φ / φ (Phi)', '磁通量 (Wb)；相位角'],
                ['θ (Theta)', '相角（阻抗或相位差）；热阻 RθJA (°C/W)', 'ω (Omega小)', '角频率 ω = 2πf (rad/s)'],
                ['λ (Lambda)', '电磁波/光波波长（c / f）', 'Ω (Omega大)', '电阻单位“欧姆 (Ohm)”'],
              ].map(([l1, d1, l2, d2]) => (
                <tr key={l1} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-1.5 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{l1}</td>
                  <td className="py-1.5 pr-3" style={{ color: 'var(--text-secondary)' }}>{d1}</td>
                  <td className="py-1.5 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-copper)' }}>{l2}</td>
                  <td className="py-1.5" style={{ color: 'var(--text-secondary)' }}>{d2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">SI 10 的幂词头全表（SPICE 里 10⁶ 写 MEG！· C.2）</h3>
            <table className="w-full text-xs text-left font-mono-tech">
              <tbody>
                {[
                  ['f (飞 femto)', '10⁻¹⁵', '极低栅极漏电容 fF'],
                  ['p (皮 pico)', '10⁻¹²', '22pF 晶振负载电容'],
                  ['n (纳 nano)', '10⁻⁹', '100nF (0.1µF) 去耦电容'],
                  ['µ (微 micro)', '10⁻⁶', '10µF 旁路、1µs 脉宽'],
                  ['m (毫 milli)', '10⁻³', '20mA LED、50mΩ 内阻（SPICE 大小写不敏感！）'],
                  ['k (千 kilo)', '10³', '4.7kΩ I²C 上拉电阻'],
                  ['M (兆 mega)', '10⁶', '10MΩ 示波器阻抗（SPICE 必须写 MEG！）'],
                  ['G (吉 giga)', '10⁹', '2.4GHz Wi-Fi / 蓝牙'],
                  ['T (太 tera)', '10¹²', '太赫兹 / 极高绝缘阻值'],
                ].map(([pre, exp, ex]) => (
                  <tr key={pre} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{pre}</td>
                    <td className="py-1.5">{exp}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">常用基本物理常数与工程速算系数</h3>
            <table className="w-full text-xs text-left">
              <tbody className="font-mono-tech">
                {[
                  ['元电荷电量 e', '1.602 × 10⁻¹⁹ C'],
                  ['普朗克常数 h (光子能量)', '6.626×10⁻³⁴ J·s（E_eV ≈ 1240 / λ_nm）'],
                  ['真空光速 c', '2.998×10⁸ m/s（铜线约 2×10⁸ m/s）'],
                  ['干燥空气声速 (20°C / 0°C)', '343 m/s / 331 m/s'],
                  ['硅 PN 结压降 V_D / V_BE', '≈ 0.7 V（肖特基 ≈ 0.25–0.4 V）'],
                  ['室温热电压 V_T = kT/q', '≈ 25.8 mV (@25°C)'],
                  ['角度 ↔ 弧度换算', '1 rad ≈ 57.296°  |  1° ≈ 0.01745 rad'],
                  ['正弦有效值与峰值关系', 'V_rms = 0.7071·V_p  |  V_p = 1.4142·V_rms'],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-sans font-semibold">{k}</td>
                    <td className="py-1.5" style={{ color: 'var(--accent-copper)' }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* C.3 - C.7 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.3–C.7 代数、指数对数、三角恒等与复数相量工具箱（Scherz C.3–C.7）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--accent-cobalt)' }}>C.3–C.5 线性、二次方程、指数与对数</h3>
            <ul className="space-y-1.5 list-disc list-inside font-mono-tech" style={{ color: 'var(--text-secondary)' }}>
              <li><strong className="font-sans">直线方程 (两点校准)：</strong><code>y = m·x + b</code>（斜率 <code>m = Δy/Δx</code>，截距 <code>b</code>）</li>
              <li><strong className="font-sans">一元二次求根：</strong><code>ax²+bx+c=0 ⇒ x = [−b ± √(b²−4ac)] / (2a)</code></li>
              <li><strong className="font-sans">自然指数 (RC 充放电)：</strong><code>e ≈ 2.71828</code>；<code>e^(−1) ≈ 0.368</code>（经 1τ 剩 36.8%，充至 63.2%），<code>e^(−5) ≈ 0.0067</code>（经 5τ 充至 99.3%）</li>
              <li><strong className="font-sans">常用/自然对数转换：</strong><code>log(ab) = log a + log b</code>，<code>ln x ≈ 2.3026 · log10 x</code>；<code>dB = 20·log10(V2/V1)</code>（反推倍数 <code>10^(dB/20)</code>）</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--accent-emerald)' }}>C.6–C.7 三角函数与复数欧拉相量转换</h3>
            <ul className="space-y-1.5 list-disc list-inside font-mono-tech" style={{ color: 'var(--text-secondary)' }}>
              <li><strong className="font-sans">交流正弦波标准式：</strong><code>v(t) = V_p · sin(ωt + φ) + V_dc</code>，且 <code>cos(θ) = sin(θ + 90°)</code></li>
              <li><strong className="font-sans">核心三角恒等式：</strong><code>sin²θ + cos²θ = 1</code>；<code>sin A·cos B = 1/2·[sin(A+B)+sin(A−B)]</code>（无线电混频外差产生和频差频的数学来源！）</li>
              <li><strong className="font-sans">虚数与欧拉公式：</strong>电学用 <code>j = √(−1)</code>（避开电流 i），<code>e^(jθ) = cos θ + j·sin θ</code></li>
              <li><strong className="font-sans">直角 ↔ 极坐标：</strong><code>Z = R + jX = |Z|∠θ</code>，其中 <code>|Z| = √(R² + X²)</code>，<code>θ = atan2(X, R)</code>；乘除用极坐标（模相乘除、角相加减）极快！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* C.8 - C.9 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.8–C.9 电子学高频微积分一览表（看懂斜率变化率与面积累加 · Scherz C.8–C.9）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">原函数 f(t)</th>
                <th className="py-1.5 pr-3">导数 df/dt（求瞬时变化率）</th>
                <th className="py-1.5 pr-3">积分 ∫f(t)dt（求面积累加）</th>
                <th className="py-1.5">对应的电路物理现实</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['常数 k', '0', 'k·t + C', '恒定直流电过电容无电流 (i = C·dV/dt = 0)；恒流给电容充电电压线性爬升'],
                ['幂函数 t^n', 'n·t^(n−1)', 't^(n+1)/(n+1) + C', '方波经运放积分器积成线性斜坡三角波'],
                ['指数 e^(a·t)', 'a·e^(a·t)', '(1/a)·e^(a·t) + C', 'RC / RL 充放电暂态波形对时间求导仍是指数自己！'],
                ['正弦 sin(ωt)', 'ω·cos(ωt)（超前90°!）', '−(1/ω)·cos(ωt)（滞后90°!）', '电感电压 v = L·di/dt（电压超前电流 90°）、电容电流 i = C·dv/dt（电流超前电压 90°）！'],
              ].map(([fn, der, integ, phys]) => (
                <tr key={fn} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{fn}</td>
                  <td className="py-2 pr-3">{der}</td>
                  <td className="py-2 pr-3">{integ}</td>
                  <td className="py-2 font-sans" style={{ color: 'var(--text-secondary)' }}>{phys}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* C.10 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.10 全书 16 章核心设计公式总卡 + E12 标准阻值与色环速记
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">主题与所属章节</th>
                <th className="py-1.5 pr-3">核心公式</th>
                <th className="py-1.5">工程避坑备注</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['欧姆/分压/热阻 (Ch.2)', 'V=I·R | Vout=Vin·R2/(R1+R2) | TJ=TA+P·∑Rθ', '分压防塌陷须 R2 ≤ R_load/10；电阻选 ≥2× 功率余量'],
                ['容抗/感抗/谐振 (Ch.2)', 'Xc=1/(2πfC) | Xl=2πfL | f₀=1/(2π√(LC))', 'τ = R·C = L/R，经过 5τ 充放达 99.3%'],
                ['分贝与功率因数 (Ch.2/15)', 'dB_V=20·log(V2/V1) | PF=cosθ=P/S', '−3dB = 电压 ×0.707、功率减半；自由声场翻倍距离 −6dB'],
                ['LED / 保险丝 / 变比 (Ch.3/5)', 'R=(Vsup−N·Vf)/If | I_fuse≈1.5·I | Zp=(Np/Ns)²Zs', '禁无独立电阻并联 LED；保险丝必串在火线 L'],
                ['BJT / MOSFET (Ch.4)', 'IB_sat=(2–5)·IC/β | P_mos=I²·RDS(on)', '感性负载必须反向并联续流二极管；高边 P-MOS 配 NPN'],
                ['运放与 Sallen-Key (Ch.8/9)', '同相 1+Rf/Rin | 反相 −Rf/Rin | fc=1/(2πRC√2)', '开漏比较器 LM393 必接上拉；滤波忌用 X7R 电容'],
                ['NE555 / 晶振 / 电桥 (Ch.6/10)', 'f=1.44/((R1+2R2)C) | C1,2≈2(CL−Cs)', '555 Pin 5 接 10nF；惠斯通微变适合传感器与 PT100 三线'],
                ['LM317 / Buck 电源 (Ch.11)', 'Vout=1.25(1+R2/R1) | L=Vout(1−D)/(f·ΔIL)', '12V→3.3V 大压差或 >150mA 用 Buck；纹波 C≥I/(2f·ΔVpp)'],
                ['ADC / I²C / 电机 / 音频 (Ch.12–15)', 'LSB=Vref/2^N | V=I·Ra+Eb | f_STEP=RPM/60·200·μ', '5V→3.3V IO 必防倒灌；H 桥设死区时间；音频桥接 Z_in≥10Z_out'],
              ].map(([t, eq, note]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{eq}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="technical-card p-4 text-xs leading-relaxed space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>买电阻永远选这几个“好买标准数”：E12 数列 &amp; 4 环色环口诀</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            手算算出一颗 <code>312Ω</code> 或 <code>14.7kΩ</code> 时店里可没有！普通 5%/1% 最通用的 <strong>E12 基准数列</strong>只有 12 个底数乘以 10 的整幂：<span className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>1.0 · 1.2 · 1.5 · 1.8 · 2.2 · 2.7 · 3.3 · 3.9 · 4.7 · 5.6 · 6.8 · 8.2</span>（例如 100Ω, 220Ω, 330Ω, 470Ω, 1kΩ, 4.7kΩ, 10kΩ, 47kΩ, 100kΩ 常备盒装即可应付 90% 实验！）。
          </p>
          <p className="font-mono-tech" style={{ color: 'var(--text-secondary)' }}>
            色环对照（0→9）：<strong>0黑 · 1棕 · 2红 · 3橙 · 4黄 · 5绿 · 6蓝 · 7紫 · 8灰 · 9白</strong>（金=5% / 银=10% / 棕=1%）。例：棕黑红金 = 10 × 10² = <strong>1.0kΩ ±5%</strong>；黄紫橙金 = 47 × 10³ = <strong>47kΩ ±5%</strong>。
          </p>
        </div>
      </section>

      <DevInsightCallout>
        <p>
          这套覆盖希腊字母、数学基础与全书 16 章公式及 E12 标准数列的速查卡，正是原理图 EDA 软件内置“工程小助手（自动算参并自动贴合最接近 E12/E24 标准买得到的 BOM 阻容值）”的理想需求规格！
        </p>
      </DevInsightCallout>
    </div>
  );
};
