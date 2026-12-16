import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { ResistorCapDecoderLab } from '../components/diagrams/ResistorCapDecoderLab';
import { SymbolExplorer } from '../components/diagrams/SymbolExplorer';
import { SymbolToFootprintDemo } from '../components/diagrams/SymbolToFootprintDemo';
import {
  BatterySeriesParallelSvg,
  FusePlacementSvg,
  RelayDriveSvg,
  SwitchPolesThrowsSvg,
} from '../components/diagrams/PdfSupplementDiagrams';

export const Ch03Components: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 03 · 基本电子电路元件（Scherz 3.1–3.9）"
        title="第3章 基本电子电路元件：线缆、电池、开关/继电器、阻容感、变压器与保险丝"
        subtitle="1:1 对齐第 3 章全部 9 节：认识真实世界中每一种被动与机电元件的选型指标、E12/E24 标准丝印解码，以及 18 种原理图符号到 PCB 封装的映射。"
        sources={['Scherz Ch.3.1–3.9 基本元件', 'Scherz 4.6 封装']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '3.1 导线、电缆和连接器' },
          { id: 'sec-2', label: '3.2 电池组（化学/C倍率/内阻）' },
          { id: 'sec-3', label: '3.3 开关（极/掷/两地控灯）' },
          { id: 'sec-4', label: '3.4 继电器（线圈驱动与续流）' },
          { id: 'sec-5', label: '3.5 电阻器（材料/电位器/编码）' },
          { id: 'sec-6', label: '3.6 电容器（去耦/偏压/解码）' },
          { id: 'sec-7', label: '3.7 电感（磁芯/饱和/磁珠）' },
          { id: 'sec-8', label: '3.8 变压器（同名端/阻抗匹配）' },
          { id: 'sec-9', label: '3.9 熔断器和断路器（F/T/火线）' },
          { id: 'sec-10', label: '附：18种核心符号与封装映射' },
        ]}
      />

      {/* 3.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.1 导线、电缆和连接器：从线规到特性阻抗（Scherz 3.1）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>导线与屏蔽怎么选？（3.1.1–3.1.3）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>单芯线 vs 多股线：</strong>单芯好插面包板但弯折易断；多股线柔软耐晃动；漆包线绕线圈需先刮漆焊。</li>
              <li><strong>线缆选型：</strong><strong>双绞线</strong>抗差分共模干扰（网线/RS-485）；<strong>同轴电缆</strong>外编织层屏蔽且保持恒定特性阻抗（射频 50Ω / 视频 75Ω）；<strong>排线</strong>配 IDC 压接免焊。</li>
              <li><strong>连接器注意：</strong>杜邦排针/JST/USB/RJ45/BNC 等在原理图里编位号 <code>J1</code>、标清信号名与供电脚——公头母头对插时顺序会镜像，极易接反！</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>趋肤效应与传输线驻波比 VSWR（3.1.5）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              高频时电流挤在铜线表面增大交流电阻（趋肤效应），长电缆会表现为一个<strong>特性阻抗 Z₀ = √(L′ / C′)</strong>。如果负载 <code>Z_L</code> 不等于 <code>Z₀</code>，功率会被反射回去形成驻波：<code>VSWR = Z_L / Z₀</code>（取 ≥1），反射功率比例 <code>= [(VSWR−1)/(VSWR+1)]²</code>。
            </p>
          </div>
        </div>

        <WorkedExample
          number="3.1"
          title="算一根同轴电缆的特性阻抗，并看失配会反射多少功率（Scherz 3.1.5 书中例）"
          problem="RG-11 同轴电缆单位分布参数 C′ = 21.0 pF/ft、L′ = 0.112 µH/ft，求特性阻抗 Z₀；另有一根 50Ω 传输线接了 200Ω 负载，求驻波比和反射功率比例。"
          steps={[
            'L′ / C′ = 0.112×10⁻⁶ ÷ 21.0×10⁻¹² ≈ 5333 Ω² ⇒ Z₀ = √5333 ≈ 73 Ω（视频系统常用 75Ω 级别）。',
            '50Ω 线接 200Ω 负载：VSWR = 200 / 50 = 4。',
            '反射功率比例 = [(4 − 1) / (4 + 1)]² = (3/5)² = 36%，负载只吸收了 64%！',
          ]}
          takeaway="低频短线不用担心传输线效应；但天线、射频和视频线务必在原理图标清特性阻抗（50Ω / 75Ω）并在 PCB 做阻抗匹配走线。"
        />
      </section>

      {/* 3.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.2 电池组：化学体系、容量 C 倍率与串并联（Scherz 3.2）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见一次电池 / 二次电池 / 超级电容对比（Scherz 3.2.3–3.2.4）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">体系与分类</th>
                <th className="py-1.5 pr-3">单体电压</th>
                <th className="py-1.5">特性与实战选型避坑</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['碱性电池 (一次)', '1.5 V', '轻载续航久，重负载电压塌陷快（1A 时 AA 碱性仅撑 ~0.8h）'],
                ['一次锂电 CR2032 / Li-FeS₂', '3.0 V / 1.5 V', '纽扣 3V 自放电极低适合主板 RTC；锂铁 1.5V 重负载 1A 可用 ~2.1h'],
                ['密封铅酸 SLA (二次)', '2V/格 (6V/12V)', '恒压限压充电、自放电低；不能亏电久放（会硫化报废）'],
                ['镍镉 NiCd / 镍氢 NiMH', '1.2 V', 'NiCd 有记忆效应含镉淘汰；NiMH 记忆轻、4 节串联仅 4.8V 而非 6V！'],
                ['锂离子 / 锂聚 Li-ion (二次)', '3.6–3.7V (满 4.2V)', '正极铝箔涂钴酸锂等、负极铜箔涂石墨；必须配保护板/BMS，禁止涓流浮充！'],
                ['超级电容 (EDLC)', '约 2.7 V / 5.5V 模组', '电压从满电线性掉到 0；极速充放数万次，适合 RTC 掉电备电或抗脉冲电流'],
              ].map(([n, v, tip]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3 font-mono-tech">{v}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="technical-card p-5 space-y-2">
          <h3 className="font-semibold text-base">电池串联 vs 并联示意（长竖线为 +，短粗线为 −）</h3>
          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <BatterySeriesParallelSvg />
          </div>
        </div>

        <FormulaBox
          title="电池续航、C 倍率与内阻端电压（Scherz 3.2.5–3.2.6）"
          formula="t(h) ≈ 容量(mAh) / 电流(mA)   |   1C 电流(A) = 容量(Ah)   |   V_load = V_oc × R_load / (R_in + R_load)"
          vars={[
            '1000mAh 电池 2C 放电 = 2000mA (0.5h)；0.2C = 200mA (5h)',
            'AA 新碱性内阻约 0.1–0.15Ω；9V 方块碱性高达 1–2Ω！',
          ]}
        />

        <WorkedExample
          number="3.2"
          title="估算续航与 9V 电池内阻带载塌陷（Scherz 3.2）"
          problem="（1）1800mAh 电池供电 120mA 持续运行，理想能用多久？（2）9V 电池内阻 R_in = 2Ω，接 50Ω 和 10Ω 负载时端电压各跌成多少？"
          steps={[
            '（1）理想续航：1800 ÷ 120 = 15 小时（工程按 80% 折减估算 ≈ 12 小时）。',
            '（2）接 50Ω 负载：V_load = 9V × 50 / (2 + 50) ≈ 8.65 V；改接 10Ω 重负载：电流 0.75A，端电压直接跌到 9V × 10 / 12 = 7.50 V，内阻自身发热 1.125W！',
          ]}
          takeaway="9V 方块电池内阻很大，绝不能拿来直推大电流电机或射频发射模组。"
        />
      </section>

      {/* 3.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.3 开关：极、掷、NO/NC 常态与两地控一灯（Scherz 3.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>极（Pole）</strong>= 有几路独立动触点，<strong>掷（Throw）</strong>= 每路能接到几个位置（1=S，2=D）。原理图里的机械开关和按钮一律画成<strong>“没有人按它时的常态”</strong>（常开 NO / 常闭 NC）；急停开关用 NC，线断即安全停机。
        </p>
        <SwitchPolesThrowsSvg />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>特殊开关速览（3.3.3）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>干簧管：</strong>磁铁靠近闭合（门窗传感）；<strong>DIP 拨码开关：</strong>设硬件地址；<strong>BCD 旋钮开关：</strong>直接输出 4 位二进制；<strong>滚珠倾斜开关：</strong>倾斜导通报警。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>两地控一灯（楼梯开关 · 3.3.4）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              楼上楼下各装一只 <strong>SPDT</strong> 单极双掷开关，两只的 A、B 掷点互联：打到同一边亮、不同边灭，任意拨动一个都能翻转状态（等价于第 12 章异或/同或逻辑）。
            </p>
          </div>
        </div>
      </section>

      {/* 3.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.4 继电器：用小电流隔离开关大负载（Scherz 3.4）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">三类继电器对比（3.4）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5 pr-2">类型</th>
                  <th className="py-1.5 pr-2">电流与速度</th>
                  <th className="py-1.5">特点</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['机械继电器', '2–15A · 10–100ms', '耐过载触点多，有咔哒声和电弧磨损'],
                  ['干簧继电器', '0.5–1A · 0.2–2ms', '密封玻璃管，高速小信号切换'],
                  ['固态 SSR', 'µA–100A · ns 级', '无声无磨损；导通发热量高于机械触点'],
                ].map(([t, s, f]) => (
                  <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 pr-2 font-semibold">{t}</td>
                    <td className="py-2 pr-2 font-mono-tech">{s}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FormulaBox
            title="继电器线圈与瞬态抑制（3.4.1–3.4.2）"
            formula="I_coil = V / R_coil   |   V_尖峰 = L · dI/dt"
            vars={[
              '线圈允许电压 ±25%（交流线圈与直流线圈绝不能混用）',
              '直流线圈反并续流二极管 1N4004；交流线圈改并 RC 吸收网络（如 100Ω + 0.05µF 安规电容）',
            ]}
          />
        </div>

        <WorkedExample
          number="3.3"
          title="用单片机安全驱动一只 12V 继电器（据 Scherz 3.4 参数设计）"
          problem="12V 直流继电器线圈电阻 160Ω，β_min = 100 的 NPN 三极管做驱动。求线圈电流/功耗，并设计 5V Arduino 基极电阻。"
          diagram={<RelayDriveSvg />}
          steps={[
            '线圈电流 = 12V ÷ 160Ω = 75 mA，功耗 = 12² ÷ 160 = 0.9 W（Arduino 单脚极限 40mA 无法直驱且电压不对）。',
            'NPN 临界基极电流 = 75mA ÷ 100 = 0.75mA，按 3 倍过驱动取 2.25mA ⇒ Rb = (5 − 0.7) / 2.25mA ≈ 1.9kΩ，选标准 1.8kΩ。',
            '线圈反并 1N4004 续流二极管保护三极管关断不被上百伏感性尖峰击穿。',
          ]}
          takeaway="原理图里继电器线圈和触点经常拆开画在不同页或不同区，但必须共用同一位号（K1）且触点画成线圈断电常态。"
        />
      </section>

      {/* 3.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.5 电阻器：材料工艺、E12/E24 标准值、电位器与编码解码（Scherz 3.5）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">四大电阻材料工艺 &amp; 电位器曲线选型（Scherz 3.5.1–3.5.6）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">类型</th>
                <th className="py-1.5 pr-3">精度与特性</th>
                <th className="py-1.5">原理图与工程用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['碳膜 / 合成碳质', '±5%，便宜，高温噪声与温漂较大', '常规消费品、实验面包板（对噪声不敏感处）'],
                ['金属膜 / 贴片厚膜', '±1%–±0.1%，低噪声低温度系数', '运放放大、ADC 分压基准、几乎所有现代 SMD PCB 主力'],
                ['线绕功率电阻', '1W–50W+，注意自带较高寄生电感', '大电流负载测试、电源预充（绝不能用于高频射频回路！）'],
                ['电位器 (B型线性 vs A型对数)', '旋转角成正比 (B) / 人耳对数听觉 (A)', '传感器校准调零选线性 B10k；音响音量旋钮务必选对数 A10k 否则一拧开头猛涨声！'],
              ].map(([t, a, u]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{a}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>E12 / E24 标准阻值序列（3.5.3）</div>
            <p style={{ color: 'var(--text-secondary)' }}>工业界按等比数列制定标准阻值，乘以 10ⁿ 覆盖全量程：</p>
            <div className="p-2.5 rounded font-mono-tech leading-relaxed" style={{ backgroundColor: 'var(--bg-code)' }}>
              <strong>E12 (±10%)：</strong> 1.0 · 1.2 · 1.5 · 1.8 · 2.2 · 2.7 · 3.3 · 3.9 · 4.7 · 5.6 · 6.8 · 8.2<br />
              <strong>E24 (±5%/1%)：</strong> 增 1.1 · 1.3 · 1.6 · 2.0 · 2.4 · 3.0 · 3.6 · 4.3 · 5.1 · 6.2 · 7.5 · 9.1
            </div>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>10 秒看懂贴片三位码与 RKM 小数法</div>
            <ul className="space-y-1 font-mono-tech" style={{ color: 'var(--text-primary)' }}>
              <li>• 电阻 <code>103</code> = 10 × 10³ Ω = 10 kΩ；<code>472</code> = 4.7 kΩ；<code>000</code> = 0Ω 跳线</li>
              <li>• RKM 标法：<code>4k7</code> = 4.7 kΩ，<code>4R7</code> = 4.7 Ω，<code>0R1</code> = 0.1 Ω（防打印丢小数点）</li>
              <li>• 电容 <code>104</code> = 10 × 10⁴ pF = 100 nF = 0.1 µF；<code>220</code> = 22 pF!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.6 电容器：ESR/ESL 寄生模型、五大介质选型与色环解码实验（Scherz 3.6）
        </h2>
        <BookCallout source="Scherz 3.6.7 · 真实电容等效模型 = C + ESR + ESL">
          <p>
            真实电容等效串联了<strong>等效串联电阻（ESR）</strong>与<strong>等效串联电感（ESL）</strong>。铝电解电容金属箔卷绕 ESL 大，几 MHz 以上失效；陶瓷 MLCC 的 ESL 极低，因此数字芯片供电脚旁必并 <strong>100nF (104) MLCC 去耦</strong>应对纳秒脉冲！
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
                ['MLCC 陶瓷 (C0G/NP0)', '1pF – 100nF', '无', '温度电压极稳、零压电啸叫；晶振 22pF 与精密模拟滤波首选'],
                ['MLCC 陶瓷 (X7R/X5R)', '100nF – 47µF', '无', '去耦主力；大坑：直流偏压降容，5V 下 10µF/6.3V 实测仅 ~3µF，耐压选 2 倍+！'],
                ['铝电解电容', '1µF – 10,000µF', '有 (+/-)', '单位容值最便宜（大储能）；坑：高温干涸寿命有限、反接通交流必爆浆！'],
                ['钽电容 (黄黑方块)', '1µF – 470µF', '有 (+/-)', 'ESR 低体积小；极怕反接与上电大浪涌，失效直接短路起火（降额 50%）'],
                ['聚丙烯/聚酯薄膜电容', '1nF – 10µF', '无', '漏电极低、无偏压降容；音频通道与 220V 安规 X2/Y2 电容首选'],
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

        <ResistorCapDecoderLab />
      </section>

      {/* 3.7 */}
      <section id="sec-7" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.7 电感：磁芯分类、饱和电流 Isat 与磁珠选型（Scherz 3.7）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">磁芯与类型</th>
                <th className="py-1.5 pr-3">适用频段 / 特性</th>
                <th className="py-1.5">工程选型注意</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['空心电感', '几十 MHz–GHz 射频、永不磁饱和', '电感量很小（nH–µH），收音机与滤波线圈用'],
                ['铁氧体磁芯 / 功率电感', '几十 kHz–MHz Buck/Boost 开关电源主力', '死盯饱和电流 Isat ≥ 1.3×峰值电流 + 温升电流 Irms；屏蔽一体成型电感抗 EMI 最好'],
                ['铁粉芯 (环/柱)', '较强直流偏置下不易瞬间软饱和', '大电流储能电感常见；注意高频涡流损耗略高于铁氧体'],
                ['铁氧体磁珠 (FB)', '按 100MHz 阻抗标注（如 600Ω@100MHz）', '不是纯电感！专把高频噪声转为微热耗散，用来隔离数字电源 VDD 与模拟电源 VDDA'],
              ].map(([t, f, n]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{f}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3.8 */}
      <section id="sec-8" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.8 变压器：变比公式、同名端、中心抽头与隔离安全（Scherz 3.8）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          变压器靠<strong>变化的磁通</strong>传递能量，<strong>只能用于交流（或开关脉冲），绝不能长通纯直流</strong>（会磁饱和烧毁线圈）。
        </p>

        <FormulaBox
          title="理想变压器电压、电流与阻抗反射公式（3.8.1）"
          formula="V_S / V_P = N_S / N_P   |   I_S / I_P = N_P / N_S   |   Z_P = (N_P / N_S)² × Z_S"
          vars={[
            '同名端黑点画在同侧表同相 (0°)，反侧表反相 (180°)；双次级并/串联点接反会相互抵消甚至短路',
            '调压器 Variac 为自耦单绕组“无电气隔离”！修热底盘设备时，1:1 隔离变压器必须接在 Variac 之前！',
          ]}
        />

        <WorkedExample
          number="3.4"
          title="变压器升压计算与扬声器阻抗匹配（Scherz 3.8 书中例）"
          problem="（1）初级 200 匝接 120V AC、次级 1200 匝输出 0.10A，求次级电压与初级电流。（2）功放要求 500Ω 负载，喇叭只有 8Ω，音频匹配变压器匝比是多少？"
          steps={[
            '（1）V_S = 120V × (1200/200) = 720 V AC；功率守恒得 I_P = 0.10A × 6 = 0.60 A。',
            '（2）N_P / N_S = √(500 / 8) = √62.5 ≈ 7.91，取约 8:1 匹配变压器。',
          ]}
          takeaway="工频 50Hz 用硅钢叠片或低嗡嗡声环形变压器；几十 kHz 开关电源必须用高阻铁氧体磁芯。"
        />
      </section>

      {/* 3.9 */}
      <section id="sec-9" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          3.9 熔断器和断路器：快熔 F、慢熔 T、PPTC 与火线位置（Scherz 3.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          墙上 16A 空气开关只保墙壁铜线不着火，绝不管你桌面电路板冒烟！每台设备都须自带合适规格保险丝：<strong>额定电流 ≈ 正常工作电流 × 1.5 倍</strong>；有电机/大电容启动浪涌的负载选<strong>慢熔型（T）</strong>，保护脆弱芯片选<strong>快熔型（F）</strong>，USB 口常用热<strong>自恢复保险丝（PPTC）</strong>；耐压须高于电源最高压（AC 保险丝不能直接扛同压高压直流）。
        </p>

        <WorkedExample
          number="3.5"
          title="0.8A 电机设备怎么选保险丝、串联在哪里？（Scherz 3.9）"
          problem="220V AC 小型电机稳态 0.8A 且有启动冲击电流，确定保险丝规格与单相进线安放位置。"
          diagram={
            <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <FusePlacementSvg />
            </div>
          }
          steps={[
            '额定电流 ≈ 0.8A × 1.5 = 1.2 A ⇒ 圆整选 1.25 A（或 1.5 A）慢熔型（T）、250V AC（图纸标 “F1 1.25A T 250V”）。',
            '安全铁律：必须串联在火线（L）最前端入口（开关之前）；绝不能单独放在零线（N）上（否则熔断后机身仍带致命 220V！）。',
          ]}
          takeaway="故障短路时电流飙升 100 倍，发热 P = I²R 暴涨 10,000 倍！选对 1.5 倍规则 + T/F + 火线入口才是真保命。"
        />
      </section>

      {/* 3.10 */}
      <section id="sec-10" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          附：18 种核心原理图符号百科 &amp; Symbol–Footprint 映射
        </h2>
        <SymbolExplorer />
        <SymbolToFootprintDemo />
      </section>

      <FaqList
        items={[
          {
            q: '把 10µF 电解电容和 100nF 陶瓷电容并联，10.1µF 跟 10µF 有什么区别？',
            a: '不是为了凑 10.1µF，而是“频段互补”：10µF 大水池应对低频波动但 ESL 大高频卡壳；100nF 反应极快负责吞吐高频尖峰噪声，并联才能覆盖低频到上百兆赫兹。',
          },
          {
            q: '为什么不能直接把普通极性电解电容接在 220V 交流电两端？',
            a: '极性电解电容内部氧化铝膜只耐单向电压，交流每 10ms 反转一次会瞬间击穿产气爆炸！交流线跨接必须用安规 X2/Y2 无极性薄膜电容。',
          },
          {
            q: '为什么同一颗 X7R 10µF/6.3V 贴片电容，在 5V 电路里实测只剩不到 4µF？',
            a: 'MLCC“直流偏压降容效应”：高介电陶瓷在外加直流高压下晶格极化饱和，有效容值大幅缩水！5V 电路务必选 16V/25V 耐压并放大封装。',
          },
          {
            q: '原理图里的 0Ω 电阻既然等于导线，为什么不直接画一根线？',
            a: '它是硬件调测利器：① 单面板跳线跨铜线；② 调试时焊掉即可断开某电源测电流；③ 选配焊盘二选一；④ 将 AGND 与 DGND 在单点可控连接。',
          },
          {
            q: '用 4 节 1.2V 镍氢充电电池替换 4 节 1.5V 碱性电池，为什么有时设备不开机？',
            a: '4 × 1.5V = 6.0V，而 4 × 1.2V 只有 4.8V，足足少了 1.2V，可能已跌破设备 LDO 的欠压关断门限。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          EDA 元件库若能把电阻耐压功率、电容偏压降容系数、电感饱和电流 <code>Isat</code> 以及继电器线圈与触点联动位号校验内嵌进原理图 ERC，BOM 采购与上电返工率将成倍下降。
        </p>
      </DevInsightCallout>
    </div>
  );
};
