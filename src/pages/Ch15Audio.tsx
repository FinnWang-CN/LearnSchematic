import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Ex91SpeakerCrossoverSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { MicPolarAndLm386Svg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch15Audio: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 15 · 音频电子（Scherz 15.1–15.12）"
        title="第15章 音频电子：声压级、麦克风指向与偏置、降嗡声、阻抗桥接、LM386 与二分频器"
        subtitle="1:1 对齐第 15 章全部 12 节：从 20Hz–20kHz 声压级平方反比与等响曲线、驻极体/幻象麦与指向性，到抑制 50Hz 交流嗡声五大招、前级混音桥接匹配、A/B/AB/D 类功放、LM386 完整外围与 1/2 阶分频器设计。"
        sources={['Scherz Ch.15.1–15.12 音频电子']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '15.1 声学基础（dB SPL 与平方反比）' },
          { id: 'sec-2', label: '15.2–15.3 麦克风偏置与指向性' },
          { id: 'sec-3', label: '15.4–15.7 功放、降嗡声与阻抗桥接' },
          { id: 'sec-4', label: '15.8–15.9 扬声器与分频网络' },
          { id: 'sec-5', label: '15.10–15.12 LM386 与音调/电平表' },
        ]}
      />

      {/* 15.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.1 声音物理基础：频率范围、声压级 dB SPL 与距离衰减（Scherz 15.1）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <p style={{ color: 'var(--text-secondary)' }}>
              健康人耳能听到的频率范围约为 <strong><code>20 Hz ~ 20 kHz</code></strong>，且对人声所在的 <code>1kHz–4kHz</code> 最敏感（Fletcher-Munson 等响曲线：低音量下人耳对低音极其迟钝，所以音响常带“等响度补偿按钮”）。声音强弱用<strong>声压级（dB SPL）</strong>度量：<code>0 dB SPL = 20 µPa</code> 听阈、轻声耳语 <code>30 dB</code>、日常交谈 <code>60 dB</code>、摇滚现场 <code>110 dB</code>、痛阈 <code>130 dB</code>。
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              主观听觉上<strong>声压每提高 +10 dB，人耳觉得响亮大约翻倍</strong>（而电功率却需要暴涨 <strong>10 倍</strong>！这就是音量电位器必须选 <strong>A 型对数电位器</strong> 而不能用线性 B 型的根源）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <FormulaBox
              title="声压级与自由声场距离平方反比定律"
              formula="dB SPL = 20·log10(P / 20µPa)  |  ΔSPL = −20·log10(d2 / d1)"
              vars={[
                '距离喇叭每翻一倍（如 1m → 2m），声压直降 −6 dB（功率面积扩大 4 倍）！',
                '想把最大声压多榨出 +6 dB（功率翻 4 倍），与其拼命换大功放，有时靠近一倍更管用！',
              ]}
            />
          </div>
        </div>
      </section>

      {/* 15.2 - 15.3 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.2–15.3 麦克风分类、驻极体偏置高通滤波与指向性极坐标（Scherz 15.2–15.3）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>四大麦克风机理与电源偏置（15.2）</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>驻极体麦克风 (ECM)：</strong>最常见的板载咪头，内部含永久驻极体电荷膜与一颗需要供电的 JFET 阻抗变换管！原理图正极必须串联一颗 <code>2.2kΩ–10kΩ</code> 偏置电阻接 RC 干净电源，再用 <code>1µF–10µF</code> 隔直电容取出交流声波（极性正负焊反完全不出声！）。</li>
              <li><strong>动圈麦克风 (Dynamic)：</strong>类似倒过来的小喇叭，无需供电耐摔抗高声压（舞台摇滚/KTV），但输出极微弱（mV 级）。</li>
              <li><strong>大振膜电容麦：</strong>高保真录音棚主力，需要调音台或声卡提供 <strong>+48V 幻象电源（Phantom Power）</strong>。</li>
              <li><strong>压电 / MEMS 数字硅麦：</strong>MEMS 直接集成了放大器与 ADC，靠 I²S 或 PDM 数字口直连单片机最抗干扰！</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>麦克风关键指标与指向性（15.3）</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>指向性（Polar Pattern）：</strong>全向性（360° 拾音如手机会议麦）、<strong>心形单向（Cardioid，强烈抑制后方音箱声音防止反馈啸叫）</strong>、8 字形双向（侧面 90° 完全静音）。</li>
              <li><strong>近讲效应（Proximity Effect）：</strong>指向性麦克风贴近嘴唇时低音会被明显抬高变得浑厚。</li>
              <li><strong>灵敏度与内阻：</strong>ECM 输出仅几到几十毫伏（约 <code>2.2kΩ</code> 内阻），绝不能用非屏蔽长导线拖着跑，必须就近先做前级放大！</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="15.1"
          title="给驻极体麦克风（ECM）算隔直高通电容：如何不砍掉低音又隔断直流？（Scherz 15.2）"
          problem="某 ECM 使用 2.2kΩ 上拉偏置到 3.3V，后面接入一个输入阻抗为 R_in = 10kΩ 的反相放大器（所以隔直电容后面看到约 10kΩ 负载，前面源阻约 2kΩ，总串联等效约 12kΩ）。如果想完整保留下至 20Hz 的饱满低音（f_L ≤ 20Hz），隔直耦合电容 C 至少选多大？"
          steps={[
            '单级 RC 高通下限截止频率公式：f_L = 1 / (2π · R_eq · C) ⇒ C ≥ 1 / (2π · 20Hz · 12,000Ω) ≈ 0.66 µF。',
            '选用标准无极性薄膜或 C0G 电容 1.0 µF（实测 f_L ≈ 13Hz，20Hz 以上丝毫无损，同时彻底挡住偏置直流不灌进运放！）。',
            '电源退耦加码：驻极体偏置电阻上方不要直接接充满开关噪点的 +3.3V，应经“100Ω 电阻 + 100µF 电解电容”先做 RC 滤噪再喂给偏置电阻（PSRR 立省几十分贝底噪！）。',
          ]}
          takeaway="如果随便在输入端焊了一颗 10nF 瓷片电容，f_L 会变成 1.3kHz——录出来的声音就像老式电话筒一样单薄刺耳！"
        />
      </section>

      {/* 15.4 - 15.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.4–15.7 功放分类、降 50Hz 嗡声、前级混音与音频阻抗桥接（Scherz 15.4–15.7）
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
                ['AB 类 (LM386 / TDA2030)', '~50%–65%', '用两颗二极管或微调产生微小静态偏置刚好跨过 0.7V 死区，兼顾动听与实用散热'],
                ['D 类数字功放 (PAM8403)', '高达 90%+', '几百 kHz 高频 PWM 开关输出经 LC 低通解调还原声音，电池音箱冰凉首选！'],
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

        <BookCallout source="Scherz 15.4.4 &amp; 15.5–15.7 · 抑制 50/60Hz 交流嗡声、混音与电压桥接">
          <p>
            <strong>消除“嗡嗡交流哼声 (Hum)”五大招 (15.4.4)：</strong>① 采用<strong>星形单点接地</strong>，模拟小信号地与功放大电流地只在电源大电容负极汇合；② 屏蔽线金属编织网只做<strong>单端接地</strong>防止形成磁场感应地环路；③ 直流供电配大容值滤波与稳压；④ 长距离舞台/话筒线走<strong>XLR 平衡差分传输</strong>让共模噪声相减归零；⑤ 远离工频变压器漏磁方向。<br />
            <strong>音频“电压桥接（Impedance Bridging）”法则 (15.7)：</strong>第 2 章讲射频追求相等 <code>50Ω=50Ω</code>，但音频信号线间追求前级输出越低越好（&lt;1kΩ）、后级输入越高越好（<code>Z_in ≥ 10 × Z_out</code>，如 10kΩ–47kΩ）以免丢幅度；只有到了末级推 <code>4Ω/8Ω</code> 喇叭时才需要低内阻大电流功率匹配！
          </p>
        </BookCallout>
      </section>

      {/* 15.8 - 15.9 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.8–15.9 扬声器原理、声短路与一/二阶二分频网络设计（Scherz 15.8–15.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          裸放一个低音喇叭在桌面上声音干瘪毫无低音——因为纸盆向前推空气压缩时，背面同时向外吸气，低频长声波绕过边框彼此抵消发生<strong>声短路（Acoustic Short）</strong>！装进密闭音箱或精确开出低音反射倒相孔（Bass Reflex）即可大幅恢复浑厚低频。另外单一喇叭很难同时兼顾 30Hz 超低音与 18kHz 极高音，须靠<strong>无源分频器</strong>把低频引给低音 Woofer、高频引给高音 Tweeter（常见一阶 <code>-6dB/oct</code> 串联单电容/单电感，与二阶巴特沃斯/林奎茨-莱利 <code>-12dB/oct</code> LC 组合）。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="15.2"
            title="为 8Ω 高音扬声器设计 2kHz 一阶电容高通分频器（Scherz 15.9）"
            problem="高音喇叭直接接全频功放会被低音大振幅烧毁。已知高音等效阻抗 R_spk = 8Ω，串联无极性薄膜电容把 2kHz 以下挡在外面，求容值！"
            diagram={<Ex91SpeakerCrossoverSvg />}
            steps={[
              '截止点处电容容抗等于喇叭阻抗：Xc = 8Ω ⇒ C = 1 / (2π · fc · R_spk) = 1 / (2 × 3.1416 × 2000 × 8) ≈ 9.95 µF。',
              '选取最接近标准无极性电容 C = 10 µF（绝不能用普通有极性铝电解电容，必选无极性薄膜或音频 NP 电容！）。',
            ]}
            takeaway="“串联电容阻低通高（保高音）；串联电感阻高通低（喂低音）”——两颗元件组成最经典的音箱分频器。"
          />

          <WorkedExample
            number="15.3"
            title="升级二阶巴特沃斯无源 LC 两分频（fc = 2.5kHz, R_spk = 8Ω）（Scherz 15.9）"
            problem="一阶分频滚降较缓，想把分频陡度加倍到 −12dB/oct（采用二阶巴特沃斯分频公式 L = R·√2 / (2π·fc)、C = 1 / (2π·fc·R·√2)），在 8Ω 低音与 8Ω 高音支路各配多大的电感 L 和电容 C？"
            steps={[
              '算电感 L = (8 × 1.4142) ÷ (2π × 2500) ≈ 0.72 mH（低音支路串联、高音支路对地并联，注意须绕成空心无磁饱电感！）。',
              '算电容 C = 1 ÷ (2π × 2500 × 8 × 1.4142) ≈ 5.63 µF（选标准 5.6µF 聚丙烯薄膜音频电容，高音支路串联、低音支路对地并联！）。',
              '相位反接提示：二阶巴特沃斯分频会让高音比低音恰好反相 180°，分频点容易凹陷，实际制作常故意把高音喇叭正负极反过来接以实现同相相加！',
            ]}
            takeaway="音响发烧友常拿“无磁芯空心铜线电感 + MKP 聚丙烯薄膜电容”绕分频器，就是怕铁氧体大电流下发生磁饱和失真。"
          />
        </div>
      </section>

      {/* 15.10 - 15.12 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          15.10–15.12 经典功放 IC（LM386）、蜂鸣器与实用音调/VU 电路（Scherz 15.10–15.12）
        </h2>

        <MicPolarAndLm386Svg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>新手神片 LM386 小功放接线要点（15.10）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>8 脚直插，支持 <code>4V–12V</code> 电池供电输出 ~0.5W 推 8Ω 小喇叭；Pin 1–8 悬空时内部固定 <strong>20 倍</strong>增益，Pin 1 与 Pin 8 之间并接一颗 <code>10µF</code> 电容直接暴涨到 <strong>200 倍</strong>（中间串联一颗 1.2kΩ 电阻可任意设为 50 倍！）。</li>
              <li><strong>两个必加保护件：</strong>单电源下输出静态停在 <code>1/2 Vcc</code>，必串 <code>220µF–470µF</code> 大隔直电解电容到喇叭；且输出脚对地接 <code>10Ω + 47nF</code>（<strong>茹贝尔 Zobel 网络</strong>）防止扬声器线圈高频感抗引起自激啸叫！</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>蜂鸣器（有源 vs 无源）与音调/VU 电路（15.11–15.12）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>有源蜂鸣器：</strong>内带振荡源，通直流就响固定单音（外壳常封黑胶、引脚分长短正负）；<strong>无源蜂鸣器：</strong>本质小喇叭，必须喂 2k–5kHz 方波才能奏出曲调！</li>
              <li><strong>驱动区别：</strong>电磁式蜂鸣器内部是线圈（感性，三极管驱动必并<strong>续流二极管</strong>）；压电陶瓷片是容性（极省电，常并联 1kΩ 泄放电阻帮助电荷回放增大音量）。</li>
              <li><strong>Baxandall 音调控制 &amp; VU 表 (15.12)：</strong>双电位器插入运放负反馈即可独立提升/衰减高音（10kHz）与低音（100Hz）；再配第 8 章 <code>LM3915</code>（每级 3dB 对数刻度）就能做出跳动的霓虹音频 VU 电平表！</li>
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
            a: '电源内阻引起的低频/高频正反馈自激！确保 VCC 旁紧贴 100nF + 100µF 去耦、Pin 7 旁路接 10µF、输出加上 10Ω + 47nF Zobel 阻容消振网络，并避免长输入线靠近喇叭输出线。',
          },
          {
            q: '如何消除音频板里讨厌的 50Hz “嗡嗡交流哼声”？',
            a: '① 音频输入用屏蔽线单端接地避免构成接地环路磁场天线；② 模拟地 AGND 与电源/电机大电流地分开走线只在电源大电容处单点汇聚；③ 麦克风电源加 RC 滤波（100Ω + 100µF）隔开数字纹波。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          对于包含音频芯片（BTL 功放、驻极体麦克风、隔离电容）的图纸，原理图软件若能标注“BTL 差分输出禁止单端接地”、“LM386 缺 Zobel 网络提醒”与“无极性音频分频电容属性检查”，能帮用户规避极常见硬件返工。
        </p>
      </DevInsightCallout>
    </div>
  );
};
