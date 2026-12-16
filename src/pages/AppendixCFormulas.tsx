import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc } from '../components/TextbookWidgets';

export const AppendixCFormulas: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="APPENDIX C · 常用事实与公式速查（Scherz Appendix C）"
        title="附录 C · 常用事实与公式速查手册：SI 词头、常数与全书核心公式卡"
        subtitle="1:1 对齐原书附录 C：画原理图、调试实验和算参数时，随时按 Ctrl+K 一键翻出这一页查国际词头、物理常数以及 16 章全部高频公式！"
        sources={['Scherz Appendix C Useful Facts & Formulas']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: 'C.1 SI 国际词头与基础物理常数' },
          { id: 'sec-2', label: 'C.2 直流、交流、复阻抗与谐振公式卡' },
          { id: 'sec-3', label: 'C.3 半导体、运放、滤波与电源数字速查' },
        ]}
      />

      {/* C.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.1 SI 工程词头与电子学基本物理常数（Appendix C）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">工程单位数量级词头（注意 SPICE 里 10⁶ 写 MEG！）</h3>
            <table className="w-full text-xs text-left font-mono-tech">
              <tbody>
                {[
                  ['p (皮 pico)', '10⁻¹²', '22pF 晶振负载电容'],
                  ['n (纳 nano)', '10⁻⁹', '100nF (0.1µF) 去耦电容'],
                  ['µ (微 micro)', '10⁻⁶', '10µF 电源旁路、1µs 时基'],
                  ['m (毫 milli)', '10⁻³', '20mA LED 电流、50mΩ 内阻'],
                  ['k (千 kilo)', '10³', '4.7kΩ I²C 上拉电阻'],
                  ['M (兆 mega)', '10⁶', '10MΩ 示波器阻抗（SPICE 写 MEG）'],
                  ['G (吉 giga)', '10⁹', '2.4GHz Wi-Fi / 蓝牙载波'],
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
            <h3 className="font-semibold text-sm mb-2">常用基本常数与实用参考值</h3>
            <table className="w-full text-xs text-left">
              <tbody className="font-mono-tech">
                {[
                  ['元电荷电量 e', '1.602 × 10⁻¹⁹ C'],
                  ['真空光速 c', '2.998 × 10⁸ m/s（铜线信号约 2×10⁸ m/s）'],
                  ['干燥空气声速 (20°C)', '340–343 m/s（0°C 为 331 m/s）'],
                  ['硅 PN 结压降 V_D / V_BE', '≈ 0.7 V（肖特基 ≈ 0.25–0.4 V）'],
                  ['角度 ↔ 弧度换算', '1 rad ≈ 57.296°  |  1° ≈ 0.01745 rad'],
                  ['正弦有效值与峰值关系', 'V_rms = 0.7071 · V_p  |  V_p = 1.4142 · V_rms'],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 font-sans font-semibold">{k}</td>
                    <td className="py-2" style={{ color: 'var(--accent-copper)' }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* C.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.2 直流理论、热阻、交流复阻抗与谐振公式速查卡
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">主题</th>
                <th className="py-1.5 pr-3">核心公式</th>
                <th className="py-1.5">工程备注</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['欧姆与功率', 'V = I·R  |  P = V·I = I²R = V²/R', '电阻选 ≥ 2× 实际功耗余量'],
                ['串并联', 'R_ser = R1+R2  |  R_par = R1·R2/(R1+R2)', '电容串并联恰好与电阻相反！'],
                ['空载分压', 'Vout = Vin · R2 / (R1 + R2)', '防塌陷须 R2 ≤ R_load / 10'],
                ['三级热阻', 'TJ = TA + P · (RθJC + RθCS + RθSA)', '封闭机盒 TA 按 45–50°C 算'],
                ['容抗与感抗', 'Xc = 1/(2πfC)  |  Xl = 2πfL', 'f₀ = 1 / (2π√(LC)) 处 Xc = Xl'],
                ['RC 与 RL 时间常数', 'τ = R·C  |  τ = L / R', '经过 5τ 认为充放电达 99.3%'],
                ['复阻抗与相角', 'Z = R + j(Xl − Xc)  |  |Z| = √(R² + X²)', '功率因数 PF = cosθ = P / S'],
                ['分贝 dB 与匹配', 'dB_V = 20·log(V2/V1)  |  dB_P = 10·log(P2/P1)', '−3dB = 电压 ×0.707、功率减半'],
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
      </section>

      {/* C.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          C.3 器件、运放、滤波器、555、电源与数字公式速查卡
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">主题</th>
                <th className="py-1.5 pr-3">核心公式</th>
                <th className="py-1.5">工程备注</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['LED / 电池续航', 'R = (Vsup − N·Vf)/If  |  t(h) = mAh / mA', '严禁无各自电阻直接并联 LED'],
                ['变压器变比', 'Vs/Vp = Ns/Np  |  Zp = (Np/Ns)²·Zs', '隔离变压器必须接在 Variac 之前'],
                ['保险丝经验值', 'I_fuse ≈ 1.5 × I_work', '电机/大容选慢熔 T；必放火线 L'],
                ['BJT / MOSFET', 'IB_sat = (2–5)·IC/β  |  P_mos = I²·RDS(on)', '高边控制 12V P-MOS 须加 NPN'],
                ['运放与 Sallen-Key', '同相 1+Rf/Rin  |  反相 −Rf/Rin  |  fc=1/(2πRC√2)', '开漏比较器 LM393 必接上拉电阻'],
                ['NE555 / 晶振电容', 'f = 1.44/((R1+2R2)C)  |  C1=C2≈2(CL−C_stray)', 'Pin 5 CTRL 闲置接 10nF 到 GND'],
                ['LM317 / Buck/Boost', 'Vout=1.25(1+R2/R1)  |  ΔVpp = I/(2fC)', '压差大或 >150mA 一律用 Buck'],
                ['ADC 与分频/I²C', 'LSB = Vref/2^N  |  Rp_max ≈ tr/(0.8473·Cb)', '5V→3.3V IO 必须电平转换防倒灌'],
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
      </section>

      <DevInsightCallout>
        <p>
          这套全书公式与常数速查卡正是原理图内置工程计算器（分压/限流/散热/滤波器/RC 延时一键算参）最理想的产品规格清单。
        </p>
      </DevInsightCallout>
    </div>
  );
};
