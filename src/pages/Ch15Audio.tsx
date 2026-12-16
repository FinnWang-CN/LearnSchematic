import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { Ex91SpeakerCrossoverSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Ch15Audio: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 15 · 音频电子（Scherz 15.1–15.12）"
        title="第15章 音频电子：声压级、麦克风偏置、混音桥接匹配、功放/LM386 与分频器"
        subtitle="1:1 对齐第 15 章全部 12 节：从 20Hz–20kHz 声压级概念与驻极体 2.2kΩ 偏置，到前级反相混音器、电压桥接阻抗匹配、A/B/AB/D 类功放对比、LM386 与扬声器高通分频器。"
        sources={['Scherz Ch.15.1–15.12 音频电子']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '15.1 声音物理（dB SPL 与听觉）' },
          { id: 'sec-2', label: '15.2–15.3 麦克风偏置与指向性' },
          { id: 'sec-3', label: '15.4–15.7 功放、前级混音与桥接' },
          { id: 'sec-4', label: '15.8–15.9 扬声器与分频网络' },
          { id: 'sec-5', label: '15.10–15.12 LM386 与实用音频电路' },
        ]}
      />

      {/* 15.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.1 声音物理基础：频率范围与声压级 dB SPL（Scherz 15.1）
        </h2>
        <div className="technical-card p-4 text-xs leading-relaxed space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
          <p>
            健康人耳能听到的声音频率范围约为 <strong><code>20 Hz ~ 20 kHz</code></strong>，且对人声所在的 <code>1kHz–4kHz</code> 最敏感（等响曲线）。声音强弱用<strong>声压级（dB SPL）</strong>度量：<code>0 dB SPL</code> 是安静听阈，日常交谈约 <code>60 dB</code>，摇滚现场可达 <code>110 dB+</code>；注意在听觉主观上<strong>声压每提高 +10 dB，人耳觉得响亮大约翻了一倍</strong>（而电功率却要增大 10 倍！这就是第 3 章讲音量调节旋钮必须选 <strong>A 型对数电位器</strong> 的根源）。
          </p>
        </div>
      </section>

      {/* 15.2 - 15.3 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.2–15.3 麦克风分类、驻极体偏置电路与指向性参数（Scherz 15.2–15.3）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>三大麦克风机理与偏置（15.2）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>驻极体麦克风 (ECM)：</strong>极其便宜小巧，内部藏了一颗需要供电的 JFET！原理图正极必须串联一颗 <code>2.2kΩ–10kΩ</code> 偏置电阻接干净电源，再用 <code>1µF</code> 隔直电容取出交流声波。</li>
              <li><strong>动圈麦克风 (Dynamic)：</strong>类似倒过来的小喇叭，无需供电但输出微伏极低（需高倍前级放大）。</li>
              <li><strong>专业大振膜电容麦：</strong>高保真录制，需调音台提供 <strong>+48V 幻象电源</strong>。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>麦克风关键指标与指向性（15.3）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>指向性（Polar Pattern）：</strong>全向性（360° 拾音如手机免提）、心形单向（屏蔽后方音箱防止啸叫，KTV 首选）、8 字形双向。</li>
              <li><strong>灵敏度与输出阻抗：</strong>普通 ECM 输出仅几到几十毫伏（约 <code>2kΩ</code> 内阻），直接拖长线会拾取 50Hz 交流嗡声，务必就近先用前置放大器放大并单端屏蔽接地！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 15.4 - 15.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.4–15.7 功放分类、前级/混音器与音频阻抗桥接（Scherz 15.4–15.7）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">功放类型</th>
                <th className="py-1.5 pr-3">理论/实用效率</th>
                <th className="py-1.5">原理特点与音质表现（15.4）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['A 类 (Class A)', '仅 20%–25%', '晶体管永远导通，绝无交越失真发烧音质，但待机也能煎鸡蛋'],
                ['B 类 (Class B)', '最高 ~78%', '推挽各管半周，但在 0V 交界有 0.7V 死区出现刺耳“交越失真”'],
                ['AB 类 (LM386 / TDA2030)', '~50%–65%', '加微小静态偏置消除交越失真，兼顾动听与实用散热'],
                ['D 类数字功放 (PAM8403)', '高达 90%+', '几百 kHz 高频 PWM 开关输出经电感电容还原声音，电池音箱冰凉首选！'],
              ].map(([t, eff, d]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{eff}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BookCallout source="Scherz 15.5–15.7 · 前级混音与“电压桥接”规则">
          <p>
            <strong>混音器 (15.6)：</strong>把多路音频电阻各自输入到反相运放 <code>−</code> 虚地节点（<code>V_out = −Rf·(V1/R1 + V2/R2 + ...)</code>），各通道相互隔离绝不串音打架！<br />
            <strong>音频级联阻抗法则 (15.7)：</strong>第 2 章讲射频追求相等 <code>50Ω=50Ω</code>，但<strong>音频前级连后级追求“电压桥接（Impedance Bridging）”</strong>——前级输出阻抗越低越好（&lt;1kΩ），后级输入阻抗越高越好（10kΩ–47kΩ，即 <code>Z_in ≥ 10 × Z_out</code>），只有到了功放末端推 4Ω/8Ω 喇叭时才需要低内阻大电流功率驱动！
          </p>
        </BookCallout>
      </section>

      {/* 15.8 - 15.9 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.8–15.9 扬声器阻抗与二分频高通分频器计算（Scherz 15.8–15.9）
        </h2>
        <WorkedExample
          number="15.1"
          title="为 8Ω 高音扬声器设计 2kHz 一阶电容高通分频器（Scherz 15.9）"
          problem="高音喇叭直接接全频功放会被低音大振幅烧毁。已知高音等效阻抗 R_spk = 8Ω，串联无极性薄膜电容把 2kHz 以下挡在外面，求容值！"
          diagram={<Ex91SpeakerCrossoverSvg />}
          steps={[
            '截止点处电容容抗等于喇叭阻抗：Xc = 8Ω ⇒ C = 1 / (2π · fc · R_spk) = 1 / (2 × 3.1416 × 2000 × 8) ≈ 9.95 µF。',
            '选取最接近标准无极性电容 C = 10 µF（绝不能用普通有极性铝电解电容，必选无极性薄膜或音频 NP 电容！）。',
          ]}
          takeaway="“串联电容阻低通高（保高音）；串联电感阻高通低（喂低音）”——两颗元件组成最经典的音箱分频器。"
        />
      </section>

      {/* 15.10 - 15.12 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.10–15.12 简易功放 IC（LM386）、蜂鸣器与实用音频电路（Scherz 15.10–15.12）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>新手神片 LM386 小功放接线要点（15.10）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>8 脚直插，支持 <code>4V–12V</code> 电池供电输出 ~0.5W 推 8Ω 小喇叭；不接 Pin 1–8 跨接元件时内部固定 <strong>20 倍</strong>增益，Pin 1 与 Pin 8 之间并接一颗 <code>10µF</code> 电容直接暴涨到 <strong>200 倍</strong>！</li>
              <li><strong>两个必加保护件：</strong>输出端必串 <code>220µF–470µF</code> 大隔直电解电容到喇叭（否则静止直流烧喇叭）；且输出端对地接一颗 <code>10Ω + 47nF/100nF</code>（<strong>Zobel 网络</strong>）防止高频自激啸叫！</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>蜂鸣器（有源 vs 无源）与音调/VU 电路（15.11–15.12）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>有源蜂鸣器：</strong>内带振荡源，通直流就响固定单音；<strong>无源蜂鸣器：</strong>本质小喇叭，必须喂 2k–5kHz 方波才能奏出曲调！</li>
              <li><strong>驱动区别：</strong>电磁式蜂鸣器内部是线圈（感性，三极管驱动必并<strong>续流二极管</strong>）；压电陶瓷片是容性（不需要续流管，常并联 1kΩ 泄放电阻增大音量）。</li>
              <li><strong>实用音频电路：</strong>Baxandall 负反馈高/低音调调节网络与精密整流驱动 LED VU 音量表。</li>
            </ul>
          </div>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: 'D 类数字功放（如 PAM8403）接普通 8Ω 喇叭时，能把两个输出负极接在一起连 GND 吗？',
            a: '绝对不行！！BTL 桥式或 D 类功放的 OUT+ 和 OUT− 都是互补高频推挽输出，任何一脚碰到 GND 都会当场死短路烧毁功放芯片！',
          },
          {
            q: '为什么我做的 LM386 小音箱一插上电就发出“刺耳尖啸”或“突突声（Motorboating）”？',
            a: '电源内阻引起的低频/高频正反馈自激！确保 VCC 旁紧贴 100nF + 100µF 去耦、输出加上 10Ω + 47nF Zobel 阻容消振网络，并避免长输入线靠近喇叭输出线。',
          },
          {
            q: '如何消除音频板里讨厌的 50Hz “嗡嗡交流哼声”？',
            a: '① 音频输入用屏蔽线单端接地避免构成接地环路磁场天线；② 模拟地 AGND 与电源/电机大电流地分开走线只在电源大电容处单点汇聚；③ 麦克风电源加 RC 滤波（100Ω + 100µF）隔开数字纹波。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          对于包含音频芯片（BTL 功放、驻极体麦克风、隔离电容）的图纸，原理图软件若能标注“BTL 差分输出禁止单端接地”与“无极性音频分频电容属性检查”，能帮用户规避极常见硬件返工。
        </p>
      </DevInsightCallout>
    </div>
  );
};
