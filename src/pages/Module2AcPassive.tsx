import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { RcFilterLab } from '../components/diagrams/RcFilterLab';
import { ResistorCapDecoderLab } from '../components/diagrams/ResistorCapDecoderLab';
import { SymbolExplorer } from '../components/diagrams/SymbolExplorer';
import { SymbolToFootprintDemo } from '../components/diagrams/SymbolToFootprintDemo';
import { AcSineAndPowerBeerSvg, CapInductorIntuitionSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex21RcFilterSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex24LcResonanceSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { RelayDriveSvg, SwitchPolesThrowsSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Module2AcPassive: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 02 · 交流阻抗、阻容感解码与符号封装"
        title="交流有效值与功率因数、阻容感深入解析及标准阻值/解码"
        subtitle="手把手讲清正弦波 RMS、功率三角形、分贝心算与阻抗匹配，深入电容/电感时间常数与谐振计算，最后吃透标准阻值序列、丝印解码与符号封装映射。"
        sources={['Scherz Ch.2.20–2.33', 'Scherz Ch.3 元件', 'Scherz 4.6 封装']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '2.1 交流 RMS 与有功/无功功率' },
          { id: 'sec-2', label: '2.2 分贝 dB 与阻抗匹配法则' },
          { id: 'sec-3', label: '2.3 电容物理、串并联与 RC 例题' },
          { id: 'sec-4', label: '2.4 电感储能、谐振与趋肤效应' },
          { id: 'sec-5', label: '2.5 去耦、介质选型与丝印解码' },
          { id: 'sec-6', label: '2.6 18种符号图鉴与封装映射' },
          { id: 'sec-7', label: '2.7 导线、线缆与连接器' },
          { id: 'sec-8', label: '2.8 开关与继电器' },
        ]}
      />

      {/* 2.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.1 交流波形要素、RMS 有效值、相位差与功率三角形（Scherz 2.20–2.28）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          交流电（AC）的方向和大小随时间周期性来回摆动。描述一个正弦波需要记住五个关键词：<strong>频率 f (Hz，每秒来回摇摆几次，家用市电是 50Hz)</strong>、<strong>周期 T = 1/f (摆完完整一圈的时间，50Hz 对应 20ms)</strong>、<strong>角频率 ω = 2πf</strong>、<strong>峰值 Vp (最高冲到的山顶)</strong> 与 <strong>有效值 Vrms (与直流同等发热的等价数值)</strong>。
        </p>

        <AcSineAndPowerBeerSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              为什么 220V 市电峰值高达 311V？（Scherz 2.21）
            </div>
            <FormulaBox
              title="正弦波有效值换算"
              formula="V_rms = V_peak / √2 ≈ 0.707 × V_peak  |  V_peak ≈ 1.414 × V_rms"
            />
            <p style={{ color: 'var(--text-secondary)' }}>
              家用插座标称 <code>220V AC (50Hz)</code> 指的是能产生同等发热效应的<strong>有效值（RMS）</strong>，实际正弦波每 20ms 就会冲到 <code>+311V</code> 再跌到 <code>-311V</code>（峰峰值 <code>622V</code>！）。如果做整流电源，整流桥和滤波电容耐压至少选 <strong>400V~450V</strong>！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              交流功率与相位超前滞后（2.27–2.28）
            </div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <strong>有功功率 P（瓦特 W）：</strong>真正干活发热做功的能量（<span className="font-mono-tech">P = V·I·cosφ</span>）。
              </li>
              <li>
                <strong>无功功率 Q（乏 VAR）：</strong>电容/电感与电源之间来回吞吐借还的磁场/电场能量，不消耗但占用了电网导线电流容量！
              </li>
              <li>
                <strong>视在功率 S（伏安 VA）：</strong>变压器与 UPS 标称容量（<span className="font-mono-tech">S = V_rms × I_rms</span>），满足 <span className="font-mono-tech">S² = P² + Q²</span>，比值 <span className="font-mono-tech">PF = cosφ</span> 叫功率因数。
              </li>
              <li>
                <strong>相位记忆口诀（ELI the ICE man）：</strong>在纯电感（L）中，电压 <code>E</code> 超前电流 <code>I</code> 90°；在纯电容（C）中，电流 <code>I</code> 超前电压 <code>E</code> 90°。
              </li>
            </ul>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">工程常见交流电压 RMS 与峰值对照速查</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">应用场景</th>
                <th className="py-1.5 pr-3">标称有效值 Vrms</th>
                <th className="py-1.5 pr-3">单向峰值 Vp (×1.414)</th>
                <th className="py-1.5">峰峰值 Vpp / 器件耐压提醒</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['LINE-IN 消费音频信号', '0.316 V – 1.0 V', '0.45 V – 1.41 V', '0.9V – 2.83Vpp（单电源运放需抬高偏置）'],
                ['9V 工频降压变压器次级', '9.0 V AC', '12.7 V', '25.4Vpp（整流滤波后用 25V 耐压电容）'],
                ['12V 门铃/功放变压器', '12.0 V AC', '17.0 V', '34.0Vpp（滤波电容至少选 35V 耐压）'],
                ['国内单相民用市电', '220 V AC (50Hz)', '311 V', '622Vpp（高压滤波电解选 400V~450V!）'],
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

      {/* 2.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.2 分贝（dB）刻度与输入/输出阻抗匹配法则（Scherz 2.31–2.32）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          信号在音频、无线电与滤波器里经常跨度几百万倍（微伏到几百伏），乘来乘去太麻烦。工程师发明了<strong>对数刻度分贝（dB）</strong>，把枯燥的多级“放大倍数连乘”直接变成小学“加法心算”！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              分贝（dB）别再混用 10 和 20！(2.31)
            </div>
            <FormulaBox
              title="功率用 10·log，电压/电流用 20·log"
              formula="dB_功率 = 10·log₁₀(P2/P1)   |   dB_电压 = 20·log₁₀(V2/V1)"
            />
            <ul className="font-mono-tech space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li>• +3 dB = 功率×2（电压×1.414）；−3 dB = 功率减半 / 电压降至 0.707（滤波器截止点定义！）</li>
              <li>• +6 dB = 电压×2；+20 dB = 电压×10（功率×100）</li>
              <li>• +40 dB = 电压×100；−60 dB = 电压衰减到千分之一</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              级联电路的两条阻抗黄金法则 (2.32)
            </div>
            <ul className="space-y-2 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <strong>低频/模拟信号电压传输（如传感器 → ADC / 运放）：</strong>追求电压一点不掉！要求前级输出阻抗越低越好、后级输入阻抗越高越好（经验准则：<code>Z_in ≥ 10 × Z_out</code>，保证电压传递率 &gt; 90%）。
              </li>
              <li>
                <strong>高频射频/同轴电缆传输（如 Wi-Fi 天线 / 示波器）：</strong>为了不让电磁波在接头处反射产生驻波损耗，必须强制让发送端、电缆特性阻抗与接收端严格相等（典型标准 <code>50Ω</code> 射频 / <code>75Ω</code> 视频）。
              </li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="2.1"
          title="分贝心算神技：多级信号链总增益一目了然"
          problem="某微弱麦克风信号依次经过三级电路：① 前级运放放大 100 倍（+40dB）；② 音量电位器衰减一半（−6dB）；③ 后级功放再放大 10 倍（+20dB）。请问总电压放大倍数和总分贝数是多少？"
          steps={[
            '把每一级直接写成加减法：总增益 = (+40 dB) + (−6 dB) + (+20 dB) = +54 dB。',
            '用倍数拆解心算检验：+40dB 是 ×100，−6dB 是 ÷2（变 ×50），+20dB 再 ×10 ⟹ 总电压放大倍数 = 500 倍！',
            '如果是 1mV 的麦克风信号输入，最终输出电压幅值直接等于 1mV × 500 = 0.5V！',
          ]}
          takeaway="“乘除变加减”就是 dB 存在的最大意义——看懂波特图和芯片手册里的 -3dB 带宽、-40dB 噪声抑制全靠它。"
        />
      </section>

      {/* 2.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.3 电容器深度物理、RC 时间常数与串并联规则（Scherz 2.23 &amp; 2.34）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>什么是交流阻抗 Z？</strong>第 1 章的电阻 R 对直流、交流永远一视同仁；但面对电容和电感时，它们阻碍交流电的本领会随着<strong>信号频率 f</strong> 剧烈变化——我们把这种“随频率变化的阻力”统称为<strong>电抗（容抗 Xc 与感抗 Xl）</strong>，和电阻合并后统称<strong>阻抗 Z</strong>。
        </p>

        <CapInductorIntuitionSvg />

        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          电容由两块绝缘隔开的平行极板组成，容值 <span className="font-mono-tech">C = ε·A / d</span>（面积越大、间距越薄容值越大），储存能量 <span className="font-mono-tech">E = (1/2) C·V²</span>，核心电流公式为 <span className="font-mono-tech">I = C · dV/dt</span>——只有电压发生变化时才有电流“穿膜而过”。
          <strong>极易搞混的一条规则：</strong>两颗 <code>10µF / 16V</code> 电容<strong>并联</strong>后面积翻倍，变成 <code>20µF / 16V</code>（越并越大）；<strong>串联</strong>后间距翻倍，变成 <code>5µF / 32V</code>（越串越小，但耐压翻倍）——<strong>刚好和电阻完全相反！</strong>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <FormulaBox
            title="RC 充放电时间常数 τ（开机延时 / 复位电路基础 · Scherz 2.34）"
            formula="τ = R × C   (5τ ≈ 99.3% 认为已完全充满或放光!)"
            vars={[
              '1τ 时刻：电压充到目标值的 63.2%（放电则跌到 36.8%）',
              '3τ 时刻：充到 95.0%（一般数字门槛近似稳态）',
              '5τ 时刻：充到 99.3%（工程上认定完全充满！例：10kΩ × 10µF = 0.1s，0.5s 充满）',
            ]}
          />
          <FormulaBox
            title="电容容抗与 RC 一阶滤波截止频率"
            formula="Xc = 1 / (2π · f · C)   |   f_c = 1 / (2π · R · C)"
            vars={[
              '在 f = f_c 处，容抗恰好等于电阻 (Xc = R)，输出电压掉到 0.707 倍（-3dB 点）',
              '常用单位速算：kΩ × µF = ms（毫秒）；MΩ × µF = s（秒）！',
            ]}
          />
        </div>

        <RcFilterLab />

        <WorkedExample
          number="2.2"
          title="直观感受“容抗 Xc”：同一颗 10µF 电容在 50Hz 和 10kHz 下的阻力差多大？"
          problem="拿一颗常用的 10µF 电容，分别接入 f = 50Hz 低频市电信号和 f = 10kHz 高频音频信号中，算一算它的等效容抗 Xc 各是多少欧姆？"
          steps={[
            '牢记容抗公式：Xc = 1 / (2π · f · C)，先把 10µF 换算成标准法拉 = 10 × 10⁻⁶ F = 10⁻⁵ F。',
            '在 50Hz 低频下：Xc = 1 / (2 × 3.1416 × 50 × 10⁻⁵) ≈ 318 Ω（像一颗三百欧电阻一样有一定阻碍）。',
            '在 10kHz 高频下：频率放大了 200 倍，Xc = 1 / (2 × 3.1416 × 10000 × 10⁻⁵) ≈ 1.59 Ω（几乎等于一根导线短路！）。',
            '如果是 0Hz 纯直流电，分母为 0 ⟹ Xc = 无穷大（彻底断开）。',
          ]}
          takeaway="这组数字最直观解释了电容“隔直流、通高频”的天性：并联到地上时，直流纹丝不动，10kHz 以上的噪声却会沿着 1.59Ω 的近道瞬间泄放掉！"
        />

        <WorkedExample
          number="2.3"
          title="用 RC 低通滤波消除传感器上的 50Hz 工频干扰或高频噪声"
          problem="温度传感器输出缓慢变化的直流信号（有用信号频率 < 5Hz），但附近电机带来了 1kHz 以上的高频开关噪声。如果手头有 100nF (0.1µF) 陶瓷电容，应该串联多大的电阻 R 来把截止频率 fc 设为约 16Hz？"
          diagram={<Ex21RcFilterSvg />}
          steps={[
            '利用截止频率公式 fc = 1 / (2π · R · C) 反推电阻 R = 1 / (2π · fc · C)。',
            '代入数值：R = 1 / (2 × 3.1416 × 16Hz × 0.1×10⁻⁶ F) ≈ 99,472 Ω ≈ 100 kΩ。',
            '验证高频衰减效果：对于 1.6kHz（高于 fc 100 倍 = 2 个十倍频）的噪声，一阶 RC 每十倍频衰减 -20dB，因此会被砍掉 -40dB（噪声幅度缩小 100 倍！），而 5Hz 以下直流温度信号几乎毫无损失。',
          ]}
          takeaway="一阶无源 RC 滤波器截止斜率是 -20dB/十倍频（即频率每高 10 倍，干扰电压缩到 1/10），既便宜又无需供电，是每个 ADC 引脚前的标配。"
        />
      </section>

      {/* 2.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.4 电感储能、磁芯饱和、RLC 谐振与磁珠选型（Scherz 2.24, 2.30, 3.1.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              电感核心方程与“磁饱和”大坑 (2.24 &amp; 3.7)
            </div>
            <FormulaBox
              title="感应电压、感抗、储能与时间常数"
              formula="V = L·(di/dt)  |  Xl = 2πfL  |  E = (1/2) L·I²  |  τ = L/R"
            />
            <p style={{ color: 'var(--text-secondary)' }}>
              原理图选开关电源电感时，除了看电感量（如 <code>4.7µH</code>），必须死盯 Datasheet 里的 <strong>饱和电流 Isat</strong>！铁氧体磁芯能容纳的磁通量有天花板，一旦电流超过 Isat，电感量瞬间暴跌归零变成一根纯导线，电源芯片立刻炸管！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              RLC 谐振、品质因数 Q 与磁珠对比 (2.30 &amp; 3.1.5)
            </div>
            <FormulaBox
              title="LC 串联 / 并联谐振频率"
              formula="f₀ = 1 / (2π · √(L · C))"
            />
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>RLC 谐振：</strong>在 f₀ 点容抗与感抗精准抵消，串联谐振阻抗最小（选频放行），并联谐振阻抗极大（收音机调台）。</li>
              <li><strong>电感 vs 磁珠 (FB)：</strong><strong>电感</strong>像弹性弹簧把高频能量反射挡回去（储能不发热）；<strong>磁珠</strong>像海绵（按 <code>100MHz 下阻抗</code> 如 <code>600Ω@100MHz</code> 选型），专门把 MHz 以上杂波转化成微弱热量彻底消灭，非常适合隔开数字电源与模拟电源 VDDA！</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="2.4"
          title="计算 Buck 电源 LC 滤波器的谐振频率 f₀ 与电感饱和电流核查"
          problem="某 5V/2A 开关电源输出端接有一颗 L = 10µH 功率电感和一颗 C = 100nF 滤波电容。求这对 LC 的谐振频率 f₀；若实际负载最大峰值电流为 2.2A，该电感饱和电流 Isat 至少要选多大？"
          diagram={<Ex24LcResonanceSvg />}
          steps={[
            '换算国际单位：L = 10×10⁻⁶ H = 10⁻⁵ H，C = 100×10⁻⁹ F = 10⁻⁷ F。',
            '先算 √(L·C) = √(10⁻⁵ × 10⁻⁷) = √(10⁻¹²) = 10⁻⁶ 秒。',
            '代入谐振公式：f₀ = 1 / (2π × 10⁻⁶) ≈ 159,155 Hz ≈ 159.2 kHz。开关电源工作频率（如 500kHz~1.5MHz）必须远高于 f₀ 才能滤平纹波！',
            '核查磁饱和安全余量：电感标注的温升电流 Irms ≥ 2.2A 还不够，必须保证饱和电流 Isat ≥ 1.3 × 2.2A ≈ 2.86A（工程选型 Isat ≥ 3.0A 才安全！）。',
          ]}
          takeaway="记清区别：电感标着“10µH / 3A”有两个电流参数——温升电流决定长期发热，饱和电流 Isat 决定峰值会不会瞬间失灵炸芯片。"
        />
      </section>

      {/* 2.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.5 真实电容寄生参数（ESR/ESL）、介质选型、标准阻值与丝印解码
        </h2>
        <BookCallout source="Scherz 3.6.7 · 真实电容等效模型 = C + ESR + ESL">
          <p>
            真实电容绝不是理想元件，它相当于理想电容串联了<strong>等效串联电阻（ESR）</strong>和<strong>等效串联电感（ESL）</strong>。铝电解电容是两片金属箔卷成卷，ESL 很大，在几 MHz 以上会变成电感失效；而多层陶瓷电容（MLCC）ESL 极低，因此数字芯片电源脚旁必放 <strong>100nF (104) MLCC 去耦电容</strong>应对纳秒级脉冲抽水！
          </p>
        </BookCallout>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">五大电容器介质选型与实战避坑表（Scherz Table 3.8–3.11）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">电容类型</th>
                <th className="py-1.5 pr-3">典型容量</th>
                <th className="py-1.5 pr-3">极性</th>
                <th className="py-1.5">特性与实战踩坑提醒</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['MLCC 陶瓷 (C0G/NP0)', '1pF – 100nF', '无', '温度电压极其稳定、零压电啸叫；晶振 22pF 负载电容与精密模拟滤波首选。'],
                ['MLCC 陶瓷 (X7R/X5R)', '100nF – 47µF', '无', 'ESL 极低、去耦主力；大坑：直流偏压降容效应，5V 下 10µF/6.3V 实际只剩 ~3µF（耐压选 2 倍以上！）。'],
                ['铝电解电容', '1µF – 10,000µF', '有 (+/-)', '单位容值最便宜（电源储能主滤波）；坑：低温性能差、高温寿命挥发干涸、反接爆浆。'],
                ['钽电容 (黄黑方块)', '1µF – 470µF', '有 (+/-)', '体积小寿命长、ESR 低；极大坑：极怕反接与上电大浪涌，失效直接短路起火（需 50% 耐压降额）。'],
                ['聚丙烯/聚酯薄膜电容', '1nF – 10µF', '无', '绝缘漏电极微（>10⁶ MΩ）、高频损耗小；音频通道与 220V 安规 X2/Y2 电容首选。'],
              ].map(([t, rng, pol, note]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{rng}</td>
                  <td className="py-2 pr-3">{pol}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              E12 / E24 标准阻值序列（Scherz 3.5.3）
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              为什么买不到 4.5kΩ，却到处都是 4.7kΩ？工业界按等比数列制定标准阻值，乘以 10ⁿ 即可覆盖所有数量级：
            </p>
            <div className="p-2.5 rounded font-mono-tech leading-relaxed" style={{ backgroundColor: 'var(--bg-code)' }}>
              <strong>E12 (±10%)：</strong> 1.0 · 1.2 · 1.5 · 1.8 · 2.2 · 2.7 · 3.3 · 3.9 · 4.7 · 5.6 · 6.8 · 8.2<br />
              <strong>E24 (±5%/1%)：</strong> 增 1.1 · 1.3 · 1.6 · 2.0 · 2.4 · 3.0 · 3.6 · 4.3 · 5.1 · 6.2 · 7.5 · 9.1
            </div>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              10 秒看懂贴片电阻 / 瓷片电容三位数字码
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              规则：<strong>前两位是有效数字，第三位代表后面加几个 0</strong>（电阻单位 Ω，电容单位 pF！）：
            </p>
            <ul className="space-y-1 font-mono-tech" style={{ color: 'var(--text-primary)' }}>
              <li>• 电阻 <code>103</code> = 10 × 10³ Ω = 10 kΩ；<code>472</code> = 4.7 kΩ；<code>000</code> = 0Ω 跳线</li>
              <li>• 小电阻 <code>R10</code> / <code>0R1</code> = 0.1 Ω（R 当小数点）；<code>4R7</code> = 4.7 Ω</li>
              <li>• 电容 <code>104</code> = 10 × 10⁴ pF = 100,000 pF = 100 nF = 0.1 µF！</li>
              <li>• 电容 <code>105</code> = 1 µF；<code>106</code> = 10 µF；<code>220</code> = 22 pF（不是 220pF!）</li>
            </ul>
          </div>
        </div>

        <ResistorCapDecoderLab />
      </section>

      {/* 2.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.6 18 种核心原理图符号百科 &amp; Symbol-Footprint 映射
        </h2>
        <SymbolExplorer />
        <SymbolToFootprintDemo />
      </section>

      {/* 2.7 */}
      <section id="sec-7" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.7 导线、线缆与连接器：从线规到特性阻抗（Scherz 3.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          原理图里一根线就是“理想的 0Ω 连接”，可现实中的导线有电阻、有载流上限，到了高频还会变成一段“传输线”。选对线和接插件，是把图纸变成可靠实物的第一步。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>导线怎么选？（3.1.1）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>线规号越小线越粗：</strong>AWG 每减 3，截面积约翻倍、电阻约减半；大电流支路选小号线（第 1 章 1.6 有 AWG 载流表）。橡胶绝缘线允许电流还要再打七折。</li>
              <li><strong>单芯线：</strong>好插面包板，但反复弯折易断；<strong>多股线：</strong>柔软耐弯折，适合会动的连线；<strong>编织线：</strong>常用作屏蔽层。</li>
              <li><strong>漆包线：</strong>表面只有一层清漆绝缘，用来绕线圈（常见 22–30 号），焊接前要先刮掉漆层。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>高频时导线为什么“变性”？（3.1.5）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>趋肤效应：</strong>频率越高电流越挤在导线表面，交流电阻远大于直流电阻。</li>
              <li><strong>传输线效应：</strong>线缆自带分布电感和分布电容，在信号看来像一个“特性阻抗 Z₀”。负载与 Z₀ 不相等时，部分功率会反射回去形成驻波。</li>
              <li><strong>什么时候需要管：</strong>低频、短线（线长远小于信号波长）时几乎不用考虑；射频、视频、长距离高速数字信号就必须匹配（示波器/射频多为 50Ω，视频 75Ω）。</li>
            </ul>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见线缆对照（3.1.2）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">线缆</th>
                <th className="py-1.5 pr-3">结构 / 特点</th>
                <th className="py-1.5">典型用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['双绞线', '两根线绞在一起，外界干扰同时叠加在两根线上可相互抵消', '网线（CAT5 内含 4 对）、RS-485 / CAN 差分总线'],
                ['屏蔽线', '信号线外包金属箔/编织层，屏蔽层接地', '麦克风、传感器微弱信号'],
                ['同轴电缆', '芯线是信号，编织屏蔽层兼作回流；Z₀ 常见 50Ω / 75Ω', '射频天线、示波器探头线、视频'],
                ['排线（扁平电缆）', '多根平行线，柔软、低压，配 IDC 压接头免焊', '板间排针互联、调试接口'],
                ['光纤', '光在纤芯里全反射传播，完全不受电磁干扰', '通信干线、强电磁环境'],
              ].map(([n, s, u]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{s}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见连接器速认（书中 3.1.3 经典款 + 现代板级常用款）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">连接器</th>
                <th className="py-1.5">要点与用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['香蕉插头 / 鳄鱼夹 / 弹簧钩', '仪器测试线与临时连接'],
                ['BNC', '卡口锁紧的同轴接头，示波器、信号源标配'],
                ['3.5mm / 6.35mm 音频插头、RCA 莲花头', '音频信号'],
                ['D-Sub（DB9 等）', '串口 RS-232、工控接口'],
                ['IDC 压接头', 'V 形齿刺穿排线绝缘层，免焊量产'],
                ['2.54mm 排针/母座（杜邦）、JST-XH/PH、接线端子、XT60、USB-C', '现代板级最常用：信号调试、电池与电机电源、供电与通信（常识补充）'],
              ].map(([n, u]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FormulaBox
          title="特性阻抗与驻波比（3.1.5）"
          formula="Z₀ = √(L′ / C′)   |   VSWR = Z_L / Z₀（取 ≥ 1 的那个）   |   反射功率 = [(VSWR − 1)/(VSWR + 1)]²"
          vars={['L′、C′：电缆单位长度的电感与电容（厂家手册给出）', 'VSWR = 1 表示完美匹配、没有反射']}
        />

        <WorkedExample
          number="2.5"
          title="算一根同轴电缆的特性阻抗，并看失配会反射多少功率（Scherz 3.1.5 书中例）"
          problem="RG-11 同轴电缆手册给出 C′ = 21.0 pF/ft、L′ = 0.112 µH/ft，求它的特性阻抗 Z₀。另有一根 50Ω 传输线接了 200Ω 负载，求驻波比和反射功率比例。"
          steps={[
            '先算比值：L′ / C′ = 0.112×10⁻⁶ ÷ 21.0×10⁻¹² ≈ 5333 Ω²（每英尺的单位在比值中消掉）。',
            '开方得 Z₀ = √5333 ≈ 73 Ω——正好是视频/电视系统常用的 75Ω 级别。',
            '50Ω 线接 200Ω 负载：VSWR = 200 / 50 = 4。',
            '反射功率比例 = [(4 − 1)/(4 + 1)]² = (3/5)² = 36%，负载只吸收了 64%！',
          ]}
          takeaway="低频短线不用担心这些；但遇到天线、射频和视频线，原理图里要标清特性阻抗（50Ω/75Ω），PCB 上也要做阻抗控制走线。"
        />

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>画在原理图上要注意：</strong>
          ① 相连节点画实心圆点，只交叉不相连不画点；② 屏蔽线、同轴线要画出屏蔽层并标明在哪一端接地；③ 连接器要编位号（J1、P2）并标出每个引脚号与信号名，尤其是公头/母头对插时引脚顺序会镜像，最容易接反！
        </div>
      </section>

      {/* 2.8 */}
      <section id="sec-8" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          2.8 开关与继电器：用手或用电去拨动的电路（Scherz 3.3–3.4）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          开关是用手断开或切换电流路径的机械器件；继电器则是“用电来拨动的开关”——用小电流的线圈去控制大电流的触点，而且两侧电气隔离。
          开关的命名只要记住两个词：<strong>极（Pole）</strong>= 有几路独立的动触点，<strong>掷（Throw）</strong>= 每路能接到几个位置；数量为 1 写 S、为 2 写 D。
        </p>

        <SwitchPolesThrowsSvg />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>点动按钮：NO 与 NC</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>常开 NO：</strong>不按时断开，按下接通；<strong>常闭 NC：</strong>不按时接通，按下断开。原理图里的符号一律画成<strong>“没有人碰它时”的常态</strong>。急停按钮一般用 NC，线一断就安全停机。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>特殊开关（3.3.3）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>干簧管：</strong>玻璃管内两片簧片，磁铁靠近就闭合（门窗报警）；<strong>拨码开关 DIP：</strong>设地址/配置；<strong>BCD 编码旋钮：</strong>直接输出 4 位二进制；<strong>倾斜开关：</strong>现在多用金属滚珠。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>两地控一灯（3.3.4）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              楼上楼下各装一个 SPDT，两个掷点对应相连。两个开关打到同一侧灯亮、打到不同侧灯灭——拨动任意一个都会翻转灯的状态，逻辑上就是第 7 章的<strong>异或/同或</strong>。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">三类继电器对比（3.4）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5 pr-2">类型</th>
                  <th className="py-1.5 pr-2">切换电流</th>
                  <th className="py-1.5 pr-2">动作速度</th>
                  <th className="py-1.5">特点</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['机械继电器', '2–15 A', '10–100 ms', '触点形式多、耐过载，有哒哒声和触点磨损'],
                  ['干簧继电器', '0.5–1 A', '0.2–2 ms', '密封玻璃管，小信号切换'],
                  ['固态继电器 SSR', '几 µA–100 A', '1–100 ns', '无触点磨损、无声；导通电阻偏高、怕浪涌'],
                ].map(([t, i, s, f]) => (
                  <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 pr-2 font-semibold">{t}</td>
                    <td className="py-2 pr-2 font-mono-tech">{i}</td>
                    <td className="py-2 pr-2 font-mono-tech">{s}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">常见线圈规格（3.4.1）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5 pr-2">类别</th>
                  <th className="py-1.5 pr-2">励磁电压</th>
                  <th className="py-1.5">线圈电阻</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['直流机械继电器', '6 / 12 / 24 V', '≈ 40 / 160 / 650 Ω'],
                  ['小型继电器', '5 / 6 / 9 / 12 / 24 V', '50 – 3000 Ω'],
                  ['干簧继电器', '5 / 6 / 12 / 24 V', '250 – 2000 Ω'],
                ].map(([t, v, r]) => (
                  <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 pr-2 font-sans font-semibold">{t}</td>
                    <td className="py-2 pr-2">{v}</td>
                    <td className="py-2">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] mt-2" style={{ color: 'var(--text-secondary)' }}>
              线圈电压要在额定值 <strong>±25%</strong> 以内：太高烧线圈，太低吸不合或来回抖。交流线圈和直流线圈不能混用。
            </p>
          </div>
        </div>

        <FormulaBox
          title="继电器线圈与瞬态抑制（3.4.1–3.4.2）"
          formula="I_coil = V / R_coil   |   P_coil = V² / R_coil   |   V_尖峰 = L · dI/dt（断电越快尖峰越高，可达上百伏）"
          vars={[
            '直流线圈：反向并联续流二极管（书中推荐 1N4004），阴极接电源正端',
            '交流线圈：不能用二极管，改并 RC 吸收网络（小负载可取 100Ω + 0.05µF，电容要耐市电电压）',
          ]}
        />

        <WorkedExample
          number="2.6"
          title="用单片机安全驱动一只 12V 继电器（据 Scherz 3.4 参数设计）"
          problem="一只 12V 直流继电器线圈电阻 160Ω，用它的 SPDT 触点切换两盏灯。求线圈电流、功耗、允许电压范围；判断 5V Arduino 引脚能否直驱，并设计 NPN 驱动（β_min = 100）。"
          diagram={<RelayDriveSvg />}
          steps={[
            '线圈电流 I = 12V ÷ 160Ω = 75 mA；线圈功耗 P = 12² ÷ 160 = 0.9 W（线圈会明显温热）。',
            '允许的线圈电压 = 12V × (1 ± 25%) = 9 V ~ 15 V。',
            'Arduino 引脚建议 ≤ 20mA、绝对最大 40mA（75mA 早已超标），而且引脚只有 5V，线圈要 12V——必须用三极管当“中间人”。',
            'NPN 临界基极电流 = 75mA ÷ 100 = 0.75mA，取 3 倍过驱动 ≈ 2.25mA；Rb = (5V − 0.7V) ÷ 2.25mA ≈ 1.9kΩ，选标准值 1.8kΩ（IB ≈ 2.4mA）。',
            '线圈两端反并 1N4004（1A ≥ 75mA）：三极管关断的一瞬间，线圈电流顺着二极管在本地消耗掉，不会击穿三极管。',
          ]}
          takeaway="继电器转换的是“控制小电流 → 开关大电流”，也顺便实现了电气隔离。画图时线圈和触点可以分开画，但必须用同一个位号（K1）关联，触点画成线圈不通电时的状态并标 COM / NO / NC。"
        />
      </section>

      <FaqList
        items={[
          {
            q: '原理图里把 10µF 电解电容和 100nF 陶瓷电容并联在一起，10.1µF 跟 10µF 有什么区别，为什么要多此一举？',
            a: '不是为了凑 10.1µF，而是“频段互补”！10µF 大水池专门应付低频电源波动，但它个头大、内部电感高，高频信号一来就“卡壳”；100nF 陶瓷电容容量虽小但反应极快（低 ESL），专门负责在纳秒级吞吐高频尖峰噪声，两者并联才能覆盖从低频到上百兆赫兹的全频段。',
          },
          {
            q: '为什么不能直接把普通电解电容插在 220V 交流电两端滤波？',
            a: '极性电解电容内部靠氧化铝绝缘膜单向耐压，交流电每 10ms 反向加压一次会瞬间击穿氧化膜产生剧烈产气爆炸！接入交流线必须使用专门的无极性安规 X2/Y2 薄膜电容。',
          },
          {
            q: '怎么一眼从电路板或原理图里认出电容“104”到底是多少 µF？',
            a: '记住两个最常用的黄金换算：1000pF = 1nF，1000nF = 1µF。104 表示 10 后面加 4 个 0，即 100,000pF = 100nF = 0.1µF！数字每大 1（如 105），容量就乘 10（变成 1µF）。',
          },
          {
            q: '为什么同一颗 X7R 10µF/6.3V 贴片电容，用在 5V 电路里实测只剩不到 4µF？',
            a: '这就是 MLCC 著名的“直流偏压降容效应”：高介电常数陶瓷（X5R/X7R）在外加直流高压下内部晶格极化饱和，有效容值大幅缩水！工程选型一定要让额定耐压至少是工作电压的 2~3 倍（5V 回路建议选 16V 或 25V 耐压），或选用略大封装（如 0805 优于 0402）。',
          },
          {
            q: '原理图里看到“0Ω 电阻（R000）”，既然是通的为什么不直接连根导线？',
            a: '0Ω 电阻是老工程师的“电路开关工具”：① 单面板跳线跨过其他铜线；② 调试时方便随时焊下断开某一支路测电流或隔离问题；③ 预留给选配功能（比如焊接 R1 启用方案 A，焊接 R2 启用方案 B）；④ 把模拟地 AGND 和数字地 DGND 在单点可控连接。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          EDA 软件若在用户输入 <code>4.5k</code> 等非标阻值时自动提示“建议选用相近标准 E24 值 4.3k 或 4.7k”，并允许同时记录电容耐压与介质（提醒 X5R 直流偏压降容），BOM 采购返工率将大幅下降。
        </p>
      </DevInsightCallout>
    </div>
  );
};
