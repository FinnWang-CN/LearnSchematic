import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { RcFilterLab } from '../components/diagrams/RcFilterLab';
import { ResistorCapDecoderLab } from '../components/diagrams/ResistorCapDecoderLab';
import { SymbolExplorer } from '../components/diagrams/SymbolExplorer';
import { SymbolToFootprintDemo } from '../components/diagrams/SymbolToFootprintDemo';
import { AcSineAndPowerBeerSvg, CapInductorIntuitionSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex21RcFilterSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module2AcPassive: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 02 · 交流阻抗、阻容感解码与符号封装"
        title="交流有效值与功率因数、阻容感深入解析及标准阻值/解码"
        subtitle="从交流正弦波有效值、视在/有功功率、分贝 dB 与阻抗匹配，到电容电感数学规律、E12/E24 标准序列、色环贴片解码与符号封装映射。"
        sources={['Scherz Ch.2.20 - 2.33', 'Scherz Ch.3 元件', 'Scherz 4.6 封装']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '2.1 交流 RMS 与有功/无功功率' },
          { id: 'sec-2', label: '2.2 分贝 dB 与阻抗匹配法则' },
          { id: 'sec-3', label: '2.3 电容物理、串并联与 RC 例题' },
          { id: 'sec-4', label: '2.4 电感储能、谐振与趋肤效应' },
          { id: 'sec-5', label: '2.5 去耦、介质选型与丝印解码' },
          { id: 'sec-6', label: '2.6 18种符号图鉴与封装映射' },
        ]}
      />

      {/* 2.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.1 交流波形要素、RMS 有效值与交流功率三角形（Scherz 2.20–2.28）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          交流电（AC）的方向和大小随时间周期性来回摆动。描述一个正弦波需要记住五个关键词：<strong>频率 f (Hz，每秒来回摇摆几次，家用市电是 50Hz)</strong>、<strong>周期 T = 1/f (摆完完整一圈的时间，50Hz 对应 20ms)</strong>、<strong>角频率 ω = 2πf</strong>、<strong>峰值 Vp (最高冲到的山顶)</strong> 与 <strong>有效值 Vrms (与直流同等发热的等价数值)</strong>。
        </p>

        <AcSineAndPowerBeerSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>为什么 220V 市电峰值高达 311V？(2.21)</div>
            <FormulaBox
              title="正弦波有效值换算"
              formula="V_rms = V_peak / √2 ≈ 0.707 × V_peak  |  V_peak ≈ 1.414 × V_rms"
            />
            <p style={{ color: 'var(--text-secondary)' }}>
              家用插座标称 <code>220V AC (50Hz)</code> 指的是能产生同等发热效应的<strong>有效值（RMS）</strong>，实际正弦波每 20ms 就会冲到 <code>+311V</code> 再跌到 <code>-311V</code>（峰峰值 <code>622V</code>！）。如果做整流电源，整流桥和滤波电容耐压至少选 <strong>400V~450V</strong>！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>交流功率：有功 P、无功 Q 与功率因数 (2.28)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>有功功率 P（瓦特 W）：</strong>真正干活发热做功的能量（<span className="font-mono-tech">P = V·I·cosφ</span>）。</li>
              <li><strong>无功功率 Q（乏 VAR）：</strong>电容/电感与电源之间来回吞吐借还的磁场/电场能量，不消耗但占用了电网导线电流容量！</li>
              <li><strong>视在功率 S（伏安 VA）：</strong>变压器与 UPS 标称容量（<span className="font-mono-tech">S = V_rms × I_rms</span>），满足 <span className="font-mono-tech">S² = P² + Q²</span>，比值 <span className="font-mono-tech">PF = cosφ</span> 叫功率因数。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.2 分贝（dB）刻度与输入/输出阻抗匹配法则（Scherz 2.31–2.32）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>分贝（dB）别再混用 10 和 20！(2.31)</div>
            <FormulaBox
              title="功率用 10·log，电压/电流用 20·log"
              formula="dB_功率 = 10·log₁₀(P2/P1)   |   dB_电压 = 20·log₁₀(V2/V1)"
            />
            <ul className="font-mono-tech space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li>• +3 dB = 功率×2（电压×1.414）；−3 dB = 功率减半 / 电压降至 0.707</li>
              <li>• +6 dB = 电压×2；+20 dB = 电压×10（功率×100）</li>
              <li>• +40 dB = 电压×100；−60 dB = 电压衰减到千分之一</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>级联电路的两条阻抗黄金法则 (2.32)</div>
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
      </section>

      {/* 2.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.3 电容器深度物理、串并联规则与 RC 滤波实验（Scherz 2.23 & Ch.9）</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>什么是交流阻抗 Z？</strong>第 1 章的电阻 R 对直流、交流永远一视同仁；但面对电容和电感时，它们阻碍交流电的本领会随着<strong>信号频率 f</strong> 剧烈变化——我们把这种“随频率变化的阻力”统称为<strong>电抗（容抗 Xc 与感抗 Xl）</strong>，和电阻合并后统称<strong>阻抗 Z</strong>。
        </p>

        <CapInductorIntuitionSvg />

        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          电容由两块绝缘隔开的平行极板组成，容值 <span className="font-mono-tech">C = ε·A / d</span>（面积越大、间距越薄容值越大），储存能量 <span className="font-mono-tech">E = ½ C·V²</span>，核心电流公式为 <span className="font-mono-tech">I = C · dV/dt</span>——只有电压发生变化时才有电流“穿膜而过”。
          <strong>极易搞混的一条规则：</strong>电容并联时总面积相加（<code>C_total = C1 + C2</code>，越并越大）；串联时极板等效间距变厚（<code>1/C_total = 1/C1 + 1/C2</code>，越串越小，但总耐压提高）——<strong>刚好和电阻完全相反！</strong>
        </p>

        <RcFilterLab />

        <WorkedExample
          number="2.1"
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
          number="2.2"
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.4 电感储能、磁芯饱和、RLC 谐振与趋肤效应（Scherz 2.24, 2.30, 3.1.5）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>电感核心方程与“磁饱和”大坑 (2.24 & 3.7)</div>
            <FormulaBox
              title="感应电压、储能与 RL 时间常数"
              formula="V = L · (di/dt)   |   E = ½ L·I²   |   τ = L / R"
            />
            <p style={{ color: 'var(--text-secondary)' }}>
              原理图选开关电源电感时，除了看电感量（如 <code>4.7µH</code>），必须死盯 Datasheet 里的 <strong>饱和电流 Isat</strong>！铁氧体磁芯能容纳的磁通量有天花板，一旦电流超过 Isat，电感量瞬间暴跌归零变成一根纯导线，电源芯片立刻炸管！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>RLC 谐振、品质因数 Q 与趋肤效应 (2.30 & 3.1.5)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>RLC 谐振（<span className="font-mono-tech">f₀ = 1/(2π√LC)</span>）：</strong>在该频率点容抗与感抗精准抵消，串联谐振阻抗最小（选频放行），并联谐振阻抗极大（收音机调台）。</li>
              <li><strong>品质因数 Q：</strong>衡量谐振尖锐度，电路电阻越小 Q 越高（小心高 Q 串联谐振时电容/电感两端电压能升到电源电压的 Q 倍！）。</li>
              <li><strong>趋肤效应 & 磁珠：</strong>高频电流挤在导线表面增加损耗；原理图里串联在电源支路上的 <code>FB</code> 磁珠专门把 MHz 以上杂波转化成热量吃掉。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.5 真实电容寄生参数（ESR/ESL）、介质选型、标准阻值与丝印解码</h2>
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
                ['聚丙烯/聚酯薄膜电容', '1nF – 10µF', '无', '绝缘漏电极微（&gt;10⁶ MΩ）、高频损耗小；音频通道与 220V 安规 X2/Y2 电容首选。'],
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

        <div className="technical-card p-4 space-y-2 text-xs">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>为什么电阻买不到 4.5kΩ，却到处都是 4.7kΩ？（E12 / E24 标准优先数系 · Scherz 3.5.3）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            工业界为了减少工厂备货种类，按等比数列制定了标准阻值序列（只需乘以 10ⁿ 即可覆盖所有数量级）。画原理图尽量从 E12 / E24 选值，采购最便宜、永不断货：
          </p>
          <div className="p-2.5 rounded font-mono-tech leading-relaxed" style={{ backgroundColor: 'var(--bg-code)' }}>
            <strong>E12 (±10% 常用基数)：</strong> 1.0 · 1.2 · 1.5 · 1.8 · 2.2 · 2.7 · 3.3 · 3.9 · 4.7 · 5.6 · 6.8 · 8.2<br />
            <strong>E24 (±5%/1% 扩展)：</strong> 增加 1.1 · 1.3 · 1.6 · 2.0 · 2.4 · 3.0 · 3.6 · 4.3 · 5.1 · 6.2 · 7.5 · 9.1
          </div>
        </div>

        <ResistorCapDecoderLab />
      </section>

      {/* 2.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.6 18 种核心原理图符号百科 & Symbol-Footprint 映射</h2>
        <SymbolExplorer />
        <SymbolToFootprintDemo />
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
        ]}
      />

      <DevInsightCallout>
        <p>
          EDA 软件若在用户输入 <code>4.5k</code> 等非标阻值时自动提示“建议选用相近标准 E24 值 4.3k 或 4.7k”，并允许同时记录电容耐压与介质，BOM 采购返工率将大幅下降。
        </p>
      </DevInsightCallout>
    </div>
  );
};
