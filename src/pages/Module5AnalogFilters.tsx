import React from 'react';
import { BookCallout, SectionHeader } from '../components/InfoCallouts';
import { OpAmpLab } from '../components/diagrams/OpAmpLab';
import { SchmittComparatorLab } from '../components/diagrams/SchmittComparatorLab';

export const Module5AnalogFilters: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 05 · 运算放大器、比较器与有源滤波器"
        title="从虚短虚断到有源滤波：看懂模拟调理原理图"
        subtitle="掌握运放负反馈三大经典电路、仪表放大器、非理想参数避坑、施密特迟滞防抖与二阶 Sallen-Key 滤波器。"
        sources={['Scherz Ch.8 运算放大器', 'Scherz Ch.9 滤波器', 'Electronics-Tutorials']}
      />

      {/* 5.1 Op-Amp Core & Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.1 运放水流杠杆类比与“虚短 / 虚断”双法则（Scherz 8.1–8.4）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 把运放画成两只顶着同一根阀门杠杆的气球管（<code>+</code> 同相端与 <code>-</code> 反相端）。只要存在连接输出与 <code>-</code> 端的<strong>负反馈</strong>，运放就会拼命调节输出压力直到把两只气球拉平（<strong>虚短：V+ ≈ V−</strong>），且密封气球本身不吸取电流（<strong>虚断：I+ ≈ I− ≈ 0</strong>）。
        </p>

        <OpAmpLab />
      </section>

      {/* 5.2 Instrumentation Amp & Non-ideal Op-Amp Pitfalls */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.2 进阶应用（仪表放大器）与真实运放非理想参数避坑（Scherz 8.7–8.17）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>三运放仪表放大器 (Instrumentation Amp)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              前一章的惠斯通电桥输出只有几十毫伏，如果直接用普通单运放差分电路去放大，电阻稍有误差就会放大出巨大噪声，且输入阻抗不够高会拉偏电桥。
              <strong>仪表放大器</strong>（如 INA128 / AD620）用两颗前级跟随缓冲 + 一颗差分运放组成，只靠<strong>一颗外部电阻 Rg</strong> 就能精准设定 1~1000 倍增益，且拥有极高的共模抑制比（CMRR）。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>真实运放五大“理想破灭”参数 (8.7)</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>输入失调电压 Vos：</strong>两输入脚相等时输出也不为零，放大 100 倍后误差跟着放大 100 倍！</li>
              <li><strong>增益带宽积 GBW：</strong>增益越大、带宽越窄（1MHz GBW 运放设置 100 倍放大时，10kHz 以上信号就开始大幅衰减）。</li>
              <li><strong>压摆率 Slew Rate：</strong>输出电压爬坡最高速度（V/µs），高速脉冲会变成斜坡三角波。</li>
              <li><strong>轨到轨 (Rail-to-Rail)：</strong>单电源 5V 供电时，老式 LM358 最高只能输出 ~3.5V，选轨到轨运放才能接近 5V。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5.3 Comparator & Schmitt Trigger Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.3 比较器与正反馈迟滞窗口：告别边缘抖动误触发（Scherz 8.12–8.13）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          把输出反馈接回 <code>+</code> 端就是<strong>正反馈</strong>——它不像负反馈那样温和平衡，而是像翘翘板一样彻底倒向高电平或低电平，形成 <strong>施密特触发器（Schmitt Trigger）</strong>。另外切记：高速方波整形请用专用比较器芯片（如 LM393，注意 LM393 是开漏输出需要上拉电阻！），不要直接拿普通运放硬充比较器。
        </p>

        <SchmittComparatorLab />
      </section>

      {/* 5.4 Filter Topology & Sallen-Key */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.4 滤波器全图谱：4 种通带类型、三大响应曲线与 Sallen-Key（Scherz Ch.9）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">四大基础滤波器 vs 三大数学逼近曲线</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5">响应类型</th>
                  <th className="py-1.5">核心性格</th>
                  <th className="py-1.5">典型应用场景</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['巴特沃斯 Butterworth', '通带平坦如镜，无波动', '通用音频、传感器抗混叠滤波首选'],
                  ['切比雪夫 Chebyshev', '过渡带滚降最陡峭，但通带有起伏纹波', '需要死死砍掉邻近干扰频率的射频/通信'],
                  ['贝塞尔 Bessel', '相位延迟最线性，方波几乎不变形过冲', '保留方波脉冲与心电波形形状的场合'],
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
              二阶有源低通经典画法：Sallen-Key 拓扑 (9.8)
            </h3>
            <svg viewBox="0 0 360 135" className="w-full h-auto rounded border p-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="12" y="64" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">Vin</text>
              <line x1="34" y1="60" x2="55" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
              <rect x="55" y="52" width="34" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="72" y="63" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R1</text>
              <line x1="89" y1="60" x2="122" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
              <circle cx="105" cy="60" r="3" fill="var(--accent-copper)" />
              <rect x="122" y="52" width="34" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="139" y="63" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R2</text>
              <line x1="156" y1="60" x2="210" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
              <circle cx="182" cy="60" r="3" fill="var(--svg-wire)" />

              {/* C1 bootstrap feedback */}
              <path d="M 105 60 L 105 24 L 160 24" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
              <line x1="160" y1="15" x2="160" y2="33" stroke="var(--accent-copper)" strokeWidth="2.2" />
              <line x1="167" y1="15" x2="167" y2="33" stroke="var(--accent-copper)" strokeWidth="2.2" />
              <path d="M 167 24 L 290 24 L 290 74" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
              <text x="163" y="12" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">C1</text>

              {/* C2 to GND */}
              <line x1="182" y1="60" x2="182" y2="88" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="172" y1="88" x2="192" y2="88" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="172" y1="94" x2="192" y2="94" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="182" y1="94" x2="182" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <line x1="170" y1="112" x2="194" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="198" y="96" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C2</text>

              {/* Op-amp unity follower */}
              <polygon points="210,48 210,100 268,74" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="216" y="64" fontSize="10" fontWeight="700" fill="var(--svg-wire)">+</text>
              <text x="217" y="89" fontSize="10" fontWeight="700" fill="var(--svg-wire)">−</text>
              <line x1="268" y1="74" x2="325" y2="74" stroke="var(--accent-emerald)" strokeWidth="2.2" />
              <text x="328" y="78" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">Vout</text>
              <path d="M 290 74 L 290 116 L 198 116 L 198 86 L 210 86" fill="none" stroke="var(--svg-wire)" strokeWidth="1.8" />
            </svg>
            <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              只需 1 颗运放 + 2 阻 + 2 容，就能实现 <code>-40dB/十倍频</code> 陡峭滤波且不带任何笨重电感！
            </p>
          </div>
        </div>

        <BookCallout source="Scherz 9.1 · 级联滤波器为什么会互相干扰？">
          <p>
            不要简单把两级无源 RC 直接串在一起：后一级会吸取前一级电流造成“负载效应”。加入一颗运放构成的<strong>有源滤波器（如 Sallen-Key）</strong>，利用运放“高输入阻抗 + 低输出阻抗”隔离前后级，就能完美级联出高阶滤波器。
          </p>
        </BookCallout>
      </section>
    </div>
  );
};
