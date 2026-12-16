import React from 'react';
import { BookCallout } from '../../components/InfoCallouts';
import { FormulaBox, WorkedExample } from '../../components/TextbookWidgets';
import { RcFilterLab } from '../../components/diagrams/RcFilterLab';
import { SpiceAndNetlistDemo } from '../../components/diagrams/SpiceAndNetlistDemo';
import { AcSineAndPowerBeerSvg, CapInductorIntuitionSvg } from '../../components/diagrams/BeginnerConceptDiagrams';
import { Ex21RcFilterSvg } from '../../components/diagrams/WorkedExampleDiagrams';
import { Ex24LcResonanceSvg } from '../../components/diagrams/ExtraWorkedExampleDiagrams';

export const Ch02AcPart: React.FC = () => (
  <>
    {/* 2.20 - 2.22 */}
    <section id="sec-7" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.20–2.22 交流电路、RMS 有效值与电力网规范（Scherz 2.20–2.22）
      </h2>
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        交流电（AC）的方向和大小随时间周期摆动。记住五个参数：<strong>频率 f</strong>（中国市电 50Hz）、<strong>周期 T = 1/f</strong>（20ms）、<strong>角频率 ω = 2πf</strong>、<strong>峰值 Vp</strong> 与 <strong>有效值 Vrms</strong>（同等发热等效直流值）。
      </p>

      <AcSineAndPowerBeerSvg />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
            为什么 220V 市电峰值高达 311V？（2.21）
          </div>
          <FormulaBox title="正弦波有效值换算" formula="V_rms = V_peak / √2 ≈ 0.707 × V_peak  |  V_peak ≈ 1.414 × V_rms" />
          <p style={{ color: 'var(--text-secondary)' }}>
            国内插座 <code>220V AC</code> 有效值每 20ms 会冲到 <code>+311V</code> 再跌到 <code>−311V</code>（峰峰值 <code>622V</code>！）。整流电源里的滤波电容耐压务必选 <strong>400V–450V</strong>！
          </p>
        </div>

        <div className="technical-card p-4 space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
            各国电力网差异：50Hz/220V vs 北美 60Hz/120V（2.22）
          </div>
          <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>单相三线：</strong>火线 <code>L</code>（带交流高压）、零线 <code>N</code>（在配电变压器端接大地作回流）、保护地线 <code>PE</code>（只接金属外壳救命，平时不流工作电流）。</li>
            <li><strong>地域差异：</strong>中国/欧洲用 <code>220–230V / 50Hz</code>；北美用中心抽头双 <code>120V / 60Hz</code>（大功率电器用 240V）。</li>
            <li><strong>三相交流电：</strong>三根火线相位各差 <code>120°</code>，用于工业大功率电机、效率最高且导线最省。</li>
          </ul>
        </div>
      </div>

      <div className="technical-card p-4 overflow-x-auto">
        <h3 className="font-semibold text-sm mb-2">常见交流电压 RMS 与峰值对照表</h3>
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
              <th className="py-1.5 pr-3">应用场景</th>
              <th className="py-1.5 pr-3">有效值 Vrms</th>
              <th className="py-1.5 pr-3">单向峰值 Vp</th>
              <th className="py-1.5">峰峰值 Vpp / 耐压提醒</th>
            </tr>
          </thead>
          <tbody className="font-mono-tech">
            {[
              ['消费级 LINE-IN 音频', '0.316 V – 1.0 V', '0.45 V – 1.41 V', '0.9V – 2.83Vpp（单电源运放需偏置抬升）'],
              ['9V 工频变压器次级', '9.0 V AC', '12.7 V', '25.4Vpp（整流滤波用 25V 耐压电容）'],
              ['12V 功放变压器次级', '12.0 V AC', '17.0 V', '34.0Vpp（滤波电容至少选 35V 耐压）'],
              ['中国单相民用市电', '220 V AC (50Hz)', '311 V', '622Vpp（高压滤波电解选 400V–450V!）'],
            ].map(([app, rms, vp, note]) => (
              <tr key={app} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <td className="py-1.5 pr-3 font-sans font-semibold">{app}</td>
                <td className="py-1.5 pr-3">{rms}</td>
                <td className="py-1.5 pr-3" style={{ color: 'var(--accent-copper)' }}>{vp}</td>
                <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* 2.23 - 2.24 */}
    <section id="sec-8" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.23–2.24 电容器与电感物理、RC 充放及储能饱和（Scherz 2.23–2.24）
      </h2>
      <CapInductorIntuitionSvg />

      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        电容由绝缘隔开的两块极板构成，<span className="font-mono-tech">C = ε·A / d</span>，储能 <span className="font-mono-tech">E = (1/2) C·V²</span>，核心关系 <span className="font-mono-tech">I = C · dV/dt</span>（隔直流、通高频）。两颗 <code>10µF / 16V</code> 电容<strong>并联变成 20µF / 16V，串联变成 5µF / 32V</strong>（刚好和电阻相反！）。电感 <span className="font-mono-tech">V = L · dI/dt</span> 靠磁场阻碍电流突变，储能 <span className="font-mono-tech">E = (1/2) L·I²</span>，时间常数 <span className="font-mono-tech">τ = L / R</span>。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <FormulaBox
          title="RC 充放电时间常数 τ（2.34 & 2.23）"
          formula="τ = R × C   (5τ ≈ 99.3% 认为已充满/放完)"
          vars={[
            '1τ 时刻：充到 63.2%（放电跌到 36.8%）；3τ：95.0%；5τ：99.3%',
            '速算：kΩ × µF = ms；MΩ × µF = s',
          ]}
        />
        <FormulaBox
          title="容抗、感抗与一阶 RC 截止频率"
          formula="Xc = 1 / (2πfC)   |   Xl = 2πfL   |   f_c = 1 / (2πRC)"
          vars={[
            'f = f_c 时 Xc = R，幅度降到 0.707 倍（−3dB）',
            '记住相位口诀 ELI the ICE man：电感电压 E 超前电流 I 90°；电容电流 I 超前电压 E 90°',
          ]}
        />
      </div>

      <RcFilterLab />

      <WorkedExample
        number="2.9"
        title="直观感受容抗 Xc：10µF 电容在 50Hz 与 10kHz 下的阻力"
        problem="拿一颗 10µF 电容分别接入 f = 50Hz 与 f = 10kHz 信号中，求它的容抗 Xc。"
        steps={[
          'Xc = 1 / (2π · f · C)，先把 10µF 换算成 10⁻⁵ F。',
          '50Hz 下：Xc = 1 / (2π × 50 × 10⁻⁵) ≈ 318 Ω；10kHz 下：Xc ≈ 1.59 Ω（几乎短路泄放高频噪声！）；0Hz 直流下 Xc = ∞。',
        ]}
        takeaway="这就是“去耦电容”并联在电源与地之间能把高频毛刺吃掉、却丝毫不漏直流电的物理原因。"
      />

      <WorkedExample
        number="2.10"
        title="用 RC 低通滤波消除传感器上的高频干扰"
        problem="温度传感器信号 < 5Hz，附近有 1kHz 以上开关噪声。手头有 100nF (0.1µF) 电容，求截止频率 fc ≈ 16Hz 所需的电阻 R。"
        diagram={<Ex21RcFilterSvg />}
        steps={[
          '反推公式：R = 1 / (2π · fc · C) = 1 / (2π × 16 × 10⁻⁷) ≈ 99.5kΩ ≈ 100 kΩ。',
          '对于 1.6kHz（高于 fc 两个十倍频）噪声，一阶 RC 衰减 −40dB（干扰电压缩小 100 倍！）。',
        ]}
        takeaway="一阶无源 RC 斜率为 −20dB/十倍频，成本几乎为零，是每个 ADC 引脚前的标配滤波。"
      />
    </section>

    {/* 2.25 - 2.29 */}
    <section id="sec-9" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.25–2.29 复杂电路模型、复数相量、正弦电路、交流功率与交流戴维南（Scherz 2.25–2.29）
      </h2>
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        电阻（0° 相移）、电感（+90°）和电容（−90°）混在一起时，直接把波形加减会算晕。工程师用<strong>虚数单位 <code>j</code>（即数学里的 i，代表旋转 90°）</strong>把交流阻力统一写成<strong>复阻抗 Z = R + jX</strong>，从此交流串并联和欧姆定律跟直流一模一样算！
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <FormulaBox
          title="复阻抗与直角 ↔ 极坐标互换（2.25–2.27）"
          formula="Z_R = R  |  Z_L = j·ωL  |  Z_C = −j / (ωC)  |  |Z| = √(R² + X²), θ = arctan(X / R)"
          vars={[
            '纯电抗 X = X_L − X_C；工程中串联 R 与 X_C 时写为 Z = R − jX_C',
            '交流戴维南 (2.29)：把第 2.19 节的 Vth 与 Rth 升级为复数相量 Vth∠θ 与复阻抗 Zth 即可！',
          ]}
        />

        <div className="technical-card p-4 space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>交流功率三角形：视在、有功与无功（2.28）</div>
          <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>有功功率 P (瓦特 W)：</strong>真正干活发热的能量（<span className="font-mono-tech">P = V·I·cosθ</span>）。</li>
            <li><strong>无功功率 Q (乏 VAR)：</strong>容感元件与电网来回借还的储能，不发热但白白占用导线电流额度。</li>
            <li><strong>视在功率 S (伏安 VA)：</strong>变压器与 UPS 额定容量（<span className="font-mono-tech">S = V_rms · I_rms</span>），满足 <span className="font-mono-tech">S² = P² + Q²</span>，功率因数 <code>PF = cosθ = P/S</code>。</li>
          </ul>
        </div>
      </div>

      <WorkedExample
        number="2.11"
        title="用复阻抗一次算出串联 RC 电路的电流大小与相位角（Scherz 2.26–2.27）"
        problem="一颗 R = 300Ω 电阻与一颗容抗 Xc = 400Ω 的电容串联，接入 Vrms = 10V 交流源。用复数法求总复阻抗 Z、总电流有效值 I 及功率因数角 θ。"
        steps={[
          '写成直角坐标复阻抗：Z = R − j·Xc = 300 − j400 (Ω)。',
          '算阻抗模值（勾股定理！）：|Z| = √(300² + 400²) = 500 Ω。',
          '算相位角：θ = arctan(−400 / 300) ≈ −53.1°（说明电流比总电压超前 53.1°！）。',
          '交流欧姆定律算电流有效值：I_rms = 10V / 500Ω = 20 mA；功率因数 cos(−53.1°) = 0.60，有功功率 P = 10×0.02×0.6 = 0.12W。',
        ]}
        takeaway="复数并不可怕：R 画在水平 x 轴，感抗 +jX_L 朝上画 y 轴，容抗 −jX_C 朝下画 y 轴，求总阻抗就是小学勾股定理斜边长！"
      />
    </section>

    {/* 2.30 - 2.32 */}
    <section id="sec-10" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.30–2.32 谐振电路、分贝 dB 与输入输出阻抗法则（Scherz 2.30–2.32）
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>分贝（dB）别再混用 10 和 20！（2.31）</div>
          <FormulaBox title="功率用 10·log，电压/电流用 20·log" formula="dB_功率 = 10·log₁₀(P2/P1)  |  dB_电压 = 20·log₁₀(V2/V1)" />
          <ul className="font-mono-tech space-y-1" style={{ color: 'var(--text-secondary)' }}>
            <li>• +3dB = 功率×2（电压×1.414）；−3dB = 功率减半/截止点（0.707 倍电压）</li>
            <li>• +6dB = 电压×2；+20dB = 电压×10；+40dB = 电压×100</li>
          </ul>
        </div>
        <div className="technical-card p-4 space-y-2">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>级联阻抗与谐振法则（2.30 &amp; 2.32）</div>
          <FormulaBox title="LC 谐振频率" formula="f₀ = 1 / (2π · √(L · C))" />
          <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>模拟电压级联：</strong>满足 <code>Z_in ≥ 10 × Z_out</code>（电压不掉）；<strong>射频高速线：</strong>严格阻抗相等匹配（<code>50Ω / 75Ω</code>）防反射。</li>
            <li><strong>磁珠选型对比电感：</strong>电感储能不发热；磁珠（如 <code>600Ω@100MHz</code>）专门把 MHz 杂波变微热消灭。</li>
          </ul>
        </div>
      </div>

      <WorkedExample
        number="2.12"
        title="分贝心算与 LC 滤波器谐振频率及饱和电流核查（Scherz 2.30–2.31）"
        problem="（1）前级 +40dB 放大、电位器 −6dB、后级 +20dB，求总倍数。（2）5V/2A Buck 输出接 L = 10µH、C = 100nF，求 LC 谐振频率 f₀ 与电感最小饱和电流 Isat（峰值 2.2A）。"
        diagram={<Ex24LcResonanceSvg />}
        steps={[
          '（1）总分贝 = +40 − 6 + 20 = +54 dB ⟹ 100 ÷ 2 × 10 = 500 倍！（乘除变加减！）',
          '（2）√(L·C) = √(10⁻⁵ × 10⁻⁷) = 10⁻⁶s ⟹ f₀ = 1 / (2π × 10⁻⁶) ≈ 159.2 kHz。',
          '（2）饱和电流必须 ≥ 1.3 × 2.2A ≈ 2.86A，选 Isat ≥ 3.0A；注意温升电流 Irms 管发热，Isat 管磁芯不失灵！',
        ]}
        takeaway="记清波特图 −3dB 衰减和分贝相加技巧，看任何运放或滤波器手册再也不头大。"
      />
    </section>

    {/* 2.33 - 2.36 */}
    <section id="sec-11" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.33–2.36 二端口网络、瞬态阶跃响应与周期/非周期非正弦源（Scherz 2.33–2.36）
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>二端口网络与传递函数（2.33）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            把滤波器或放大器装进“左手输入两脚、右手输出两脚”的黑盒，用复数传递函数 <code>H(jω) = V_out / V_in</code> 描述每个频率被放大了多少、相移了多少度，这就是第 9 章滤波器的数学底座。
          </p>
        </div>
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>RLC 瞬态响应三种命运（2.34）</div>
          <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
            <li><strong>欠阻尼：</strong>电阻太小，电平跳变后疯狂上下<strong>振铃（Ringing）</strong>（例如不加栅极阻尼电阻的 MOSFET！）。</li>
            <li><strong>临界阻尼：</strong>最快稳定下来且完全不冲过头。</li>
            <li><strong>过阻尼：</strong>电阻过大，慢吞吞爬坡。</li>
          </ul>
        </div>
        <div className="technical-card p-4 space-y-1.5">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>方波拆解：傅里叶级数秘密（2.35–2.36）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            任意周期波都是正弦波的叠加！标准 <code>f₀</code> 方波 = <code>sin(ωt) + (1/3)sin(3ωt) + (1/5)sin(5ωt) + ...</code>（含无数高次奇次谐波）。因此走 10MHz 方波时钟时，电路带宽至少要留出 <strong>5–10 倍（50–100MHz）</strong>，否则棱角全被削成圆三角波！
          </p>
        </div>
      </div>
    </section>

    {/* 2.37 */}
    <section id="sec-12" className="space-y-4 scroll-mt-20">
      <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
        2.37 电路仿真引擎：SPICE 节点矩阵与常用网表语句（Scherz 2.37）
      </h2>
      <SpiceAndNetlistDemo />

      <div className="technical-card p-4 overflow-x-auto">
        <h3 className="font-semibold text-sm mb-2">看懂后台生成的 SPICE 网表常用指令速查</h3>
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
              <th className="py-1.5 pr-3">首字母 / 命令</th>
              <th className="py-1.5 pr-3">含义与写法示例</th>
              <th className="py-1.5">说明</th>
            </tr>
          </thead>
          <tbody className="font-mono-tech">
            {[
              ['R / C / L', 'R1 N1 N2 4.7k  |  C1 N2 0 100n', '首字母定器件类型，中间两列是节点号（0 恒为 GND）。'],
              ['V / I', 'V1 VCC 0 DC 5V  |  I1 0 N1 10mA', '独立电压源与电流源（支持 AC 正弦与 PULSE 方波）。'],
              ['D / Q / M', 'D1 N1 0 1N4148', '有源半导体器件需在后方引用对应的 .MODEL 物理方程参数。'],
              ['.OP / .DC', '.OP  |  .DC V1 0 5 0.1', '计算静态直流工作点，或把 V1 从 0V 扫到 5V 看传输曲线。'],
              ['.AC / .TRAN', '.AC DEC 10 10 1MEG  |  .TRAN 1u 10m', '扫频画波特图，或时域瞬态画示波器波形（注意 1 兆必须写 MEG!）。'],
            ].map(([cmd, ex, desc]) => (
              <tr key={cmd} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <td className="py-2 pr-3 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{cmd}</td>
                <td className="py-2 pr-3">{ex}</td>
                <td className="py-2 font-sans" style={{ color: 'var(--text-secondary)' }}>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BookCallout source="Scherz 2.37.2 · Limitations of SPICE" title="原著警钟：仿真全绿，实物仍可能冒烟">
        <p>
          Scherz 郑重提醒：<strong>“SPICE is not a prototype substitute（仿真不能替代实物原型测试）。”</strong>
          仿真默认没有空间电磁干扰、没有地环路串扰，也不会报警贴片电阻因 0.5W 过载冒烟——永远要靠真机实测与示波器拍板！
        </p>
      </BookCallout>
    </section>
  </>
);
