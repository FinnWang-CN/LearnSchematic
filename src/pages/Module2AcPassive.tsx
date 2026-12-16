import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { RcFilterLab } from '../components/diagrams/RcFilterLab';
import { ResistorCapDecoderLab } from '../components/diagrams/ResistorCapDecoderLab';
import { SymbolExplorer } from '../components/diagrams/SymbolExplorer';
import { SymbolToFootprintDemo } from '../components/diagrams/SymbolToFootprintDemo';

export const Module2AcPassive: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 02 · 交流阻抗、阻容感解码与符号封装"
        title="交流电 RMS/分贝、阻容感实战选型与符号封装体系"
        subtitle="读懂交流波形与分贝含义，掌握电阻/电容丝印解码、不同介质电容的避坑选型、100nF 去耦原则与 18 种标准符号。"
        sources={['Scherz Ch.2.20 - 2.33', 'Scherz Ch.3 元件', 'Scherz 4.6 封装']}
      />

      {/* 2.1 AC, RMS, dB & Resonance */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.1 交流电必懂的四个数字：RMS 有效值、相角、分贝 dB 与谐振</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-copper)' }}>
              有效值 RMS (Scherz 2.21)
            </div>
            <div className="font-bold text-sm">为什么 220V 市电峰值是 311V？</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              正弦波不停在正负之间来回摆动，它对灯泡发热的等效直流电压叫有效值：
              <code className="block my-1 p-1.5 rounded font-mono-tech" style={{ backgroundColor: 'var(--bg-code)' }}>
                V_rms = V_peak / √2 ≈ 0.707 × V_peak
              </code>
              因此家用 <code>220V AC</code> 峰值冲到 <code>220 × 1.414 ≈ 311V</code>，峰峰值高达 <code>622V</code>！选电容和整流桥耐压至少选 400V 以上。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              分贝 dB (Scherz 2.31)
            </div>
            <div className="font-bold text-sm">硬件工程师最常用的对数比例尺</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              信号放大或衰减跨越百万倍，用分贝更紧凑：
            </p>
            <ul className="font-mono-tech space-y-1">
              <li>• 功率翻倍 = +3 dB (减半 = -3 dB)</li>
              <li>• 电压翻倍 = +6 dB (10倍 = +20 dB)</li>
              <li>• 电压降至 0.707 倍 = <strong>-3 dB (滤波器截止点!)</strong></li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>
              容抗 · 感抗 · RLC 谐振 (2.23–2.30)
            </div>
            <div className="font-bold text-sm">频率越高，电容越通、电感越堵</div>
            <ul className="font-mono-tech space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li>• 容抗 Xc = 1 / (2πfC)（高频短路）</li>
              <li>• 感抗 XL = 2πfL（高频开路）</li>
              <li>• 当 Xc = XL 时发生 RLC 谐振：</li>
            </ul>
            <div className="p-1.5 rounded font-mono-tech font-bold" style={{ backgroundColor: 'var(--bg-code)' }}>
              f₀ = 1 / (2π√(LC))
            </div>
          </div>
        </div>
      </section>

      {/* 2.2 RC Filter Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.2 RC 充放电时间常数与无源低通滤波实验（Scherz 2.23.8 & Ch.9）</h2>
        <RcFilterLab />
      </section>

      {/* 2.3 Decoupling & Capacitor Dielectrics */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.3 去耦电容、ESL 陷阱与五大电容介质选型表（Scherz 3.6）</h2>
        <BookCallout source="Scherz 3.6.7 · 100nF 去耦与寄生电感 ESL">
          <p>
            数字芯片电源脚旁的 <strong>100nF (0.1µF) 多层陶瓷电容 (MLCC)</strong> 充当“本地应急水缸”，在 1 纳秒内供应开关脉冲电流并旁路高频杂波。Scherz 特别指出：铝电解电容因内部金属箔卷绕结构拥有较大的 <strong>ESL（等效串联电感）</strong>，几兆赫兹以上就变成电感失效，因此工程上必用“大电解管低频 + 小陶瓷管高频”组合！
          </p>
        </BookCallout>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见电容器家族选型避坑对照表（Scherz Table 3.8–3.11）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">电容类型</th>
                <th className="py-1.5 pr-3">典型容量范围</th>
                <th className="py-1.5 pr-3">有极性？</th>
                <th className="py-1.5">特点与实战避坑</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['陶瓷电容 C0G / NP0', '1pF – 100nF', '无极性', '精度极高、几乎不随温度电压漂移，晶振负载电容(22pF)与精密滤波首选。'],
                ['陶瓷电容 X7R / X5R', '100nF – 47µF', '无极性', '体积小且 ESL 极低（去耦主力）；坑：存在直流偏压降容，5V 下 10µF/6.3V 实际容值暴跌！'],
                ['铝电解电容', '1µF – 10,000µF', '有极性 (+/−)', '便宜大容量（电源主滤波）；坑：寿命受温度影响干涸、ESR/ESL 较高、严禁反接。'],
                ['钽电容 (黄方块)', '1µF – 470µF', '有极性 (+/−)', '体积比铝电解更小且寿命长；大坑：极其怕反接和浪涌过压，失效直接起火冒烟（需 2 倍耐压降额）。'],
                ['聚丙烯/聚酯薄膜电容', '1nF – 10µF', '无极性', '极低漏电与高耐压，音频耦合、安规 X2/Y2 交流滤波首选。'],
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
      </section>

      {/* 2.4 Resistor & Cap Decoder */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.4 实物零件丝印怎么看？色环电阻与贴片码解码器</h2>
        <ResistorCapDecoderLab />
      </section>

      {/* 2.5 High-Freq Skin Effect, Ferrite Bead & Transformer */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.5 趋肤效应、磁珠（Ferrite Bead）与变压器同名端（Scherz 3.1.5, 3.7, 3.8）</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>趋肤效应 (Skin Effect)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              频率极高时，电流不再均匀流过整根导线截面，而是被磁场全挤到导线最外层表皮，导致交流电阻剧增——高频变压器常用多股细漆包线（利兹线）绕制增加表面积。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>磁珠 (FB) vs 电感 (L)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电感用来“储能”；而原理图里标 <code>FB1 (600Ω@100MHz)</code> 的磁珠专门用来<strong>把几十兆赫兹以上的高频噪声直接变成热量吃掉</strong>，常串联在数字电源去模拟电源（AVDD）之间。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>变压器匝数比与同名端</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电压比等于线圈匝数比 <span className="font-mono-tech">V₂/V₁ = N₂/N₁</span>；符号上的小黑点（Dot）代表相位相同的“同名端”，开关电源里黑点画反会导致反激能量无法释放炸管。
            </p>
          </div>
        </div>
      </section>

      {/* 2.6 Symbols & Footprint */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.6 18 种核心原理图符号百科 & Symbol-Footprint 映射</h2>
        <SymbolExplorer />
        <SymbolToFootprintDemo />
      </section>

      <DevInsightCallout>
        <p>
          开发原理图软件时，元器件属性窗口除了填阻值/容值外，允许用户记录「耐压（如 16V）」「介质（C0G/X7R）」「精度（1%）」，并在 BOM 导出时自动携带，能直接消灭选型遗漏痛点。
        </p>
      </DevInsightCallout>
    </div>
  );
};
