import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { TransistorSwitchLab } from '../components/diagrams/TransistorSwitchLab';
import { PmosReverseProtectSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex31ZenerRegulatorSvg, Ex32NpnSwitchSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex33HighSidePmosSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { JfetSelfBiasSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Module3Semiconductors: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 04 · 半导体（Scherz 4.1–4.6）"
        title="第4章 半导体：二极管、三极管/MOS/JFET/IGBT、可控硅、TVS 与集成电路"
        subtitle="1:1 对齐第 4 章全部 6 节：从 PN 结、五大二极管家族、三极管饱和与高边 P-MOS、JFET/UJT/IGBT、可控硅调光，到 TVS 瞬态抑制与 IC 封装引脚辨认。"
        sources={['Scherz Ch.4.1–4.6 半导体', 'Electronics-Tutorials']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '4.1 半导体技术（PN结与掺杂）' },
          { id: 'sec-2', label: '4.2 二极管（整流/齐纳/续流/特种）' },
          { id: 'sec-3', label: '4.3 晶体管（BJT/MOS/JFET/UJT/IGBT）' },
          { id: 'sec-4', label: '4.4 半导体晶闸管（SCR / TRIAC）' },
          { id: 'sec-5', label: '4.5 瞬态干扰抑制（TVS / MOV）' },
          { id: 'sec-6', label: '4.6 集成电路与封装（DIP/QFN/BGA）' },
        ]}
      />

      {/* 4.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.1 半导体技术：P/N 掺杂与 0.7V 开启门槛（Scherz 4.1）
        </h2>
        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
            PN 结为什么有 0.7V 开启门槛？
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            纯硅晶格几乎不导电。掺入微量磷原子提供多余自由电子（<strong>N 型</strong>），掺入硼原子留下带正电空穴（<strong>P 型</strong>）。两者贴合交界处扩散中和出一层无载流子的绝缘“耗尽层”。
            正向加压约 <code>0.7V</code>（肖特基金属-半导体结仅 <code>0.2~0.35V</code>）就能推平耗尽层导通（单向阀门打开）；反向加压只把耗尽层越拉越宽，唯有电压高到雪崩击穿点才会被打穿。
          </p>
        </div>
      </section>

      {/* 4.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.2 二极管四大原理图套路、齐纳稳压与特种二极管（Scherz 4.2）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常用与特种二极管速选对照表（4.2）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">二极管类型</th>
                <th className="py-1.5 pr-3">代表型号</th>
                <th className="py-1.5 pr-3">特性</th>
                <th className="py-1.5">最经典应用场景</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['普通整流二极管', '1N4007 (1A/1000V)', '~0.7–1.0V · 极慢', '50Hz 工频整流桥（绝不能用在几百 kHz 开关电源！）'],
                ['小信号快开关管', '1N4148 (200mA)', '~0.7V · 极快(4ns)', '矩阵键盘防鬼键、小继电器续流保护'],
                ['肖特基二极管', '1N5819 / SS34', '0.25–0.45V · 零反向恢复', '电源防反接低发热、Buck/Boost 开关续流'],
                ['齐纳稳压管', 'BZT52C3V3 / 5V1', '反向精密雪崩稳压', '低功耗参考电压、信号线过压钳位'],
                ['变容 / PIN / 隧道', 'BBY52 / BA479', '压控电容 / 射频衰减', 'FM 无线电电调谐电容 (变容)、射频微波高频开关 (PIN)'],
              ].map(([t, mod, spec, use]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{mod}</td>
                  <td className="py-2 pr-3 font-mono-tech">{spec}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: '① 电源防反接保护（串联肖特基）',
              tag: 'Scherz 4.2.5',
              desc: '在电源入口串联肖特基二极管（如 SS34，导通压降约 0.35V）：正插供电，反插自动死锁截止（大电流下需核算 P = Vf × I 的发热量）。',
              svg: (
                <svg viewBox="0 0 240 76" className="w-full h-20">
                  <text x="14" y="42" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">VIN+</text>
                  <line x1="45" y1="38" x2="88" y2="38" stroke="var(--svg-wire)" strokeWidth="2" />
                  <polygon points="88,24 88,52 114,38" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                  <line x1="114" y1="24" x2="114" y2="52" stroke="var(--accent-cobalt)" strokeWidth="2.6" />
                  <line x1="114" y1="38" x2="180" y2="38" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="184" y="42" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">VCC_SAFE</text>
                </svg>
              ),
            },
            {
              title: '② 桥式全波整流（交流变脉冲直流）',
              tag: 'Scherz 4.2.5',
              desc: '四颗二极管摆成菱形，把正负交替的交流正弦波全部翻折成同向脉冲直流，输出总是经过两颗二极管（总压降约 1.4V）。',
              svg: (
                <svg viewBox="0 0 240 76" className="w-full h-20">
                  <text x="16" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-copper)">AC ~</text>
                  <polygon points="120,8 155,38 120,68 85,38" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
                  <line x1="48" y1="38" x2="85" y2="38" stroke="var(--svg-wire)" strokeWidth="1.8" />
                  <line x1="120" y1="8" x2="190" y2="8" stroke="var(--accent-red)" strokeWidth="2" />
                  <text x="194" y="14" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">+DC</text>
                  <text x="194" y="70" fontSize="10" className="font-mono-tech" fill="var(--text-muted)">GND</text>
                  <line x1="120" y1="68" x2="190" y2="68" stroke="var(--svg-wire)" strokeWidth="2" />
                </svg>
              ),
            },
            {
              title: '③ 齐纳稳压二极管（反向泄压钳位）',
              tag: 'Scherz 4.2.6',
              desc: '反着并联在输出端（必须串限流电阻 R！）：超压时齐纳管反向击穿导通把多余电流泄地，适合给微安/毫安级基准源稳压。',
              svg: (
                <svg viewBox="0 0 240 76" className="w-full h-20">
                  <line x1="25" y1="20" x2="65" y2="20" stroke="var(--svg-wire)" strokeWidth="2" />
                  <rect x="65" y="12" width="38" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
                  <text x="84" y="23" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R限流</text>
                  <line x1="103" y1="20" x2="190" y2="20" stroke="var(--accent-emerald)" strokeWidth="2" />
                  <circle cx="140" cy="20" r="3" fill="var(--accent-emerald)" />
                  <line x1="140" y1="20" x2="140" y2="36" stroke="var(--svg-wire)" strokeWidth="2" />
                  <polygon points="128,54 152,54 140,36" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
                  <polyline points="126,33 130,36 150,36 154,39" fill="none" stroke="var(--accent-copper)" strokeWidth="2.2" />
                  <line x1="140" y1="54" x2="140" y2="68" stroke="var(--svg-wire)" strokeWidth="2" />
                  <line x1="128" y1="68" x2="152" y2="68" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="195" y="24" fontSize="10" className="font-mono-tech" fill="var(--accent-emerald)">5.1V</text>
                </svg>
              ),
            },
            {
              title: '④ 感性负载续流二极管（保护开关管）',
              tag: 'Scherz 3.4',
              desc: '继电器、电机线圈两端反向并联二极管，在断电瞬间为电感磁场储能提供就地泄放回路，防止反电动势高压击穿驱动管。',
              svg: (
                <svg viewBox="0 0 240 76" className="w-full h-20">
                  <rect x="75" y="20" width="36" height="36" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="93" y="42" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)">线圈</text>
                  <path d="M 93 10 L 150 10 L 150 66 L 93 66" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
                  <polygon points="138,46 162,46 150,28" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                  <line x1="138" y1="28" x2="162" y2="28" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
                  <text x="170" y="42" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">续流回路</text>
                </svg>
              ),
            },
          ].map((card) => (
            <div key={card.title} className="technical-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm">{card.title}</h3>
                <span className="font-mono-tech text-[10.5px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
                  {card.tag}
                </span>
              </div>
              <div className="rounded-lg border p-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
                {card.svg}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>小白困惑解惑：续流二极管为什么必须“反着接”（正极朝下、负极朝电源）？</strong>
          正常通电时我们希望电流老老实实穿过继电器线圈，<strong>绝不走二极管捷径</strong>（否则就电源短路了！），所以平时它必须反偏截止“装死”；只有当下方三极管突然断开那一微秒，线圈为了维持原本向下的电流，会把下端电压瞬间抬高到比 VCC 还高，从而正向顶开二极管形成原地下-上循环回路，把磁场能量安全消耗掉！
        </div>

        <WorkedExample
          number="4.1"
          title="完整设计一个 12V → 5.1V 齐纳稳压参考源（Scherz 4.2.7）"
          problem="输入电压 Vin 在 11V~14V 之间波动，需要利用一颗 5.1V / 0.5W 齐纳稳压管（要求维持稳定工作的最小齐纳电流 Iz_min = 5mA）向后级负载提供 I_load = 15mA 电流。串联限流电阻 R 该选多大？"
          diagram={<Ex31ZenerRegulatorSvg />}
          steps={[
            '最坏欠压情况（Vin = 11V）：电阻 R 必须同时供应负载 15mA 和齐纳管保底 5mA，即总电流 I_total ≥ 20mA。因此最大允许阻值 R_max = (11V - 5.1V) / 0.020A = 295 Ω。',
            '最坏过压且空载情况（Vin = 14V, I_load = 0mA）：所有电流全部灌进齐纳管！为保证齐纳管不超过 0.5W（最大安全电流 Iz_max = 0.5W / 5.1V ≈ 98mA，取 70mA 留余量），最小阻值 R_min = (14V - 5.1V) / 0.070A = 127 Ω。',
            '因此 R 只要选在 127Ω ~ 295Ω 之间即可！选用标准 E12 阻值 R = 220Ω。',
            '核算电阻功耗：最坏压差 14V - 5.1V = 8.9V，P_R = (8.9V)² / 220Ω = 0.36W（所以电阻不能选 1/4W，至少选 1/2W = 0.5W 或 1W 封装！）。',
          ]}
          takeaway="齐纳稳压必须同时验算“低压时够不够流”和“高压空载时齐纳管会不会烧”，它只适合小电流电压参考或过压钳位，大电流供电必须换 LDO。"
        />
      </section>

      {/* 4.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.3 晶体管全家族：BJT、MOSFET、JFET、UJT 与 IGBT（Scherz 4.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>零基础“电控水龙头”类比：</strong>普通开关需要人手去掰，而<strong>三极管（BJT）</strong>和 <strong>MOSFET</strong> 就是“用单片机微弱电信号去拧开大电流阀门的电子水龙头”！
          很多初学者只背过 <span className="font-mono-tech">IC = β · IB</span>，却不知道这个公式只在<strong>线性放大区</strong>成立；在原理图里把三极管当开关用时，必须让它彻底进入<strong>深饱和区</strong>（CE 压降降到 ~0.2V 不怎么发热）。
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">小白必分清：三极管 (BJT) vs 场效应管 (MOSFET) 怎么选？</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">对比维度</th>
                <th className="py-1.5 pr-3">三极管 BJT (如 S8050 / 2N2222)</th>
                <th className="py-1.5">MOSFET (如 AO3400 / IRF540)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['靠什么拧开阀门？', '靠持续喂入基极“电流 IB”控制（电流驱动型）', '靠在栅极加“电压 VGS”控制（电压驱动型，栅极绝缘几乎不耗电流！）'],
                ['导通后的压降/发热', '固定存在 ~0.2V 饱和压降，跑 5A 就白白发热 1W', '导通变成几毫欧小电阻 RDS(on)，跑 5A 发热可低至 0.2W 冰凉！'],
                ['三个引脚叫法', '基极 B（控制）、集电极 C、发射极 E', '栅极 G（控制）、漏极 D、源极 S'],
                ['小白怎么选？', '小电流指示灯、蜂鸣器（<300mA），便宜皮实好算', '大电流电机、LED 灯带、电池防反接、开关电源（≥0.5A 必选！）'],
              ].map(([dim, bjt, mos]) => (
                <tr key={dim} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{dim}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{bjt}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{mos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--text-muted)' }}>① 截止区 (开关断开)</div>
            <p style={{ color: 'var(--text-secondary)' }}>基极电压 <code>VBE &lt; 0.5V</code>，没有基极电流 <code>IB = 0</code>，集电极与发射极完全断开，仅微安级漏电。</p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>② 线性放大区 (模拟放大)</div>
            <p style={{ color: 'var(--text-secondary)' }}><code>VBE ≈ 0.7V</code> 且 <code>VCE &gt; 1V</code>，严格服从 <code>IC = β·IB</code>（常见组态：<strong>共发射极</strong>做反相电压放大；<strong>共集电极/射极跟随器</strong>做大电流缓冲）。</p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>③ 饱和区 (开关闭合)</div>
            <p style={{ color: 'var(--text-secondary)' }}>给足基极电流（超过 <code>IC/β</code> 的 2–5 倍），三极管彻底导通，<code>VCE(sat)</code> 压低到 <code>0.1V–0.3V</code>。</p>
          </div>
        </div>

        <FormulaBox
          title="NPN 三极管开关基极电阻标准设计式"
          formula="IB_sat = (2 ~ 5) × (IC / β_min)   ⟹   Rb = (V_IO − 0.7V) / IB_sat"
          vars={[
            '达林顿管（如 ULN2003 继电器驱动阵列）：内部两颗三极管串联放大，β 高达 1000+，但开启压降 VBE≈1.4V，饱和压降 VCE≈0.9V',
          ]}
        />

        <WorkedExample
          number="4.2"
          title="计算 MCU 3.3V 引脚驱动 NPN 三极管彻底饱和导通的基极电阻 Rb"
          problem="要用 3.3V 单片机 IO 口驱动一颗 NPN 三极管（如 2N2222 / S8050，手册查得最小直流放大倍数 β_min = 100）去点亮需要 I_C = 100mA 的大功率红外灯板。求基极电阻 Rb 应该取多大？"
          diagram={<Ex32NpnSwitchSvg />}
          steps={[
            '临界饱和基极电流：IB_min = IC / β_min = 100mA / 100 = 1.0 mA。',
            '引入工程“3 倍过驱动安全系数”（防止芯片温漂或器件分散性导致处于半饱和发热区）：取目标基极电流 IB = 3 × 1.0mA = 3.0 mA（也在 MCU 单个 IO 口安全输出电流以内）。',
            '计算基极压降后电阻：假设 3.3V IO 满载输出电压 VOH ≈ 3.1V，三极管 BE 结固定吃掉 0.7V，所以 Rb = (3.1V - 0.7V) / 0.003A = 800 Ω。',
            '选用标准值 Rb = 820Ω（IB ≈ 2.9mA）或 1kΩ（IB = 2.4mA），都仍是临界值的 2.4 倍以上，非常稳妥；同时建议在 B-E 之间并一颗 10kΩ 下拉电阻防上电悬空误亮。',
          ]}
          takeaway="千万不要直接用 β=200 去算 Rb！做数字开关时多给 2–5 倍基极电流让三极管“顶死在饱和区”，能大幅降低管子自身发热。"
        />
        <h3 className="font-serif-display text-lg sm:text-xl font-bold pt-2">
          MOSFET 深入避坑、高低边驱动与无损防反接（Scherz 4.3.4）
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>
              避坑 1：VGS(th) 不是“完全导通电压”！
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              很多新手看到某颗 MOSFET 写着 <code>VGS(th) = 2.0V</code>，就拿 3.3V MCU 去直接驱动几安培电机，结果板子烫得冒烟！
              <strong>VGS(th) 只是管子刚冒出微安级电流的“临界起跳门槛”</strong>，要让内阻降到标称的十几毫欧，必须看手册里的 <code>RDS(on) 测试条件</code>（普通管往往需要 10V，务必挑选明确标注 <strong>Logic-Level 逻辑电平 2.5V/4.5V 满导通</strong>的管子，如 AO3400）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              避坑 2：发热只看导通内阻公式 P = I² · RDS(on)！
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              千万别被芯片首页宣传的“最大电流 30A”忽悠了！只要电流超过 1A，立刻查手册在对应栅极电压下的 <code>RDS(on)</code>，用 <strong>P = I_D² × R_DS(on)</strong> 算一下功耗——普通 SOT-23 贴片封装只能扛 0.3W，超过 0.5W 就得换大焊盘 DPAK/PDFN5x6 封装了！
            </p>
          </div>
        </div>

        <WorkedExample
          number="4.3"
          title="高边开关陷阱：为什么 3.3V 单片机绝对不能直接控制 12V P-MOSFET？"
          problem="你用一颗 P-MOSFET 在正极（高边）控制 12V LED 灯带的通断，源极 S 接 +12V。如果直接把单片机 3.3V GPIO 连到 P-MOS 的栅极 G，会发生什么？怎么改才正确？"
          diagram={<Ex33HighSidePmosSvg />}
          steps={[
            '记住 P-MOS 的导通条件是“栅极 G 比源极 S 低 4V 以上”（即 VGS = VG - VS < -4V 导通，VGS ≈ 0V 才关断）。',
            '这里源极 VS 固定在 +12V：当 MCU 输出 3.3V 高电平时，VGS = 3.3V - 12V = -8.7V，P-MOS 依旧导通；输出 0V 时 VGS = -12V 更是全开——灯带永远关不断！如果想加一颗上拉电阻把栅极拉到 12V 来关断，12V 又会经 MCU 引脚内部的 ESD 二极管倒灌烧坏 3.3V IO 口！',
            '正确解法（NPN 电平转换）：在 P-MOS 的 G 与 S(12V) 之间接一颗 10kΩ 上拉电阻，再用一颗小 NPN 三极管（如 2N2222 / S8050）把 G 拉到地。',
            '控制逻辑：MCU=0V → NPN 断开 → 10kΩ 上拉把 G 拉到 12V → VGS=0V 彻底关断；MCU=3.3V → NPN 导通 → G 被拉到 0V → VGS=-12V 彻底打开！',
          ]}
          takeaway="低边开关用 N-MOS（直接接地，3.3V 即可控任何高压负载）；高边电源开关用 P-MOS 时，只要负载电压高于 MCU 供电，必须多加一颗小 NPN 三极管帮栅极抬升电压！"
        />

        <WorkedExample
          number="4.4"
          title="选错 MOSFET 内阻的代价：4A 电机驱动发热差了 25 倍！"
          problem="需要控制一台工作电流 I_D = 4A 的 12V 直流水泵。对比两颗管子：方案 A 是老古董 IRF540（在 3.3V 驱动下未充分导通，实测内阻 RDS(on) ≈ 0.5Ω）；方案 B 是逻辑电平 MOSFET（在 3.3V 下 RDS(on) = 0.02Ω / 20mΩ）。分别算它们的发热量！"
          steps={[
            '方案 A 发热功率：P_A = I² × R = 4² × 0.5Ω = 16 × 0.5 = 8.0 W！如果不装巨大散热片，几秒钟内结温冲破 200°C 直接炸裂！',
            '方案 B 发热功率：P_B = I² × R = 4² × 0.02Ω = 16 × 0.02 = 0.32 W！甚至不需要散热片，只靠 PCB 铜皮敷铜就能温温地稳定长期工作！',
          ]}
          takeaway="选 MOSFET 千万别只看耐压和最大电流——一定要核对“在你的实际栅极电压（3.3V 或 5V）下”对应的 RDS(on) 曲线！"
        />

        <PmosReverseProtectSvg />

        <TransistorSwitchLab />

        <h3 className="font-serif-display text-lg sm:text-xl font-bold pt-2">
          JFET、UJT 与 IGBT 强强联合晶体管（Scherz 4.3.3, 4.3.5, 4.3.6）
        </h3>
        <div className="technical-card p-4 space-y-1.5 text-xs leading-relaxed" style={{ borderLeft: '4px solid var(--accent-copper)' }}>
          <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>什么是 IGBT 绝缘栅双极晶体管？（4.3.6）</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            当遇到 600V–1200V 上百安培高压大电流（如电磁炉、变频空调、新能源汽车逆变器）时，MOSFET 高压下导通电阻急剧变大太烫，BJT 又太耗驱动电流。<strong>IGBT</strong> 把 MOSFET 的高阻电压驱动“栅极”与 BJT 的低压降大电流“集射极”合二为一：控制省电且高压大电流损耗极低（缺点是关断存在拖尾电流，开关频率通常不超过 20–50kHz）。
          </p>
        </div>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          除了 BJT 和 MOSFET，老原理图和音频设备里还常见两位“前辈”：<strong>JFET</strong> 是“天生导通、加反压才关小”的压控水龙头，输入阻抗高达 10¹⁰Ω；<strong>UJT</strong> 只用来做开关和弛张振荡器，是 555 出现前做定时脉冲的主力。
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">四类晶体管一张表对比</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">器件</th>
                <th className="py-1.5 pr-3">控制方式</th>
                <th className="py-1.5 pr-3">默认状态</th>
                <th className="py-1.5">典型用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['BJT 三极管', '基极电流', '不加偏置就截止（增强型）', '小电流开关、模拟放大'],
                ['MOSFET', '栅极电压（栅极绝缘）', '增强型不加压就截止', '大电流开关、电源'],
                ['JFET', '栅极反偏电压（栅极是 PN 结）', 'V_GS = 0 时导通最大（耗尽型）', '高阻输入级、恒流源、模拟开关、压控电阻'],
                ['UJT', '发射极电压超过触发电压', '断开，超过门槛突然导通', '弛张振荡、定时触发（不用于放大）'],
              ].map(([d, c, s, u]) => (
                <tr key={d} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{d}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{c}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{s}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>JFET 怎么工作？（4.3.3）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>n 沟道两侧各有一块 p 区。栅极越负，两个 PN 结耗尽层越宽，把沟道“挤窄”，D→S 电流就越小。</li>
              <li><code>V_GS = V_GS(off)</code>（夹断电压，n 沟道约 −0.5 ~ −10V）时沟道完全关闭。</li>
              <li>四个工作区：欧姆区（V_DS 很小，像一个受电压控制的电阻）、饱和/有源区（I_D 只由 V_GS 决定）、截止区、击穿区。</li>
              <li>参数离散性很大：同一型号的 I_DSS 可能差几倍，所以实用电路要靠源极电阻 R_S 自偏置来稳定工作点。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>JFET 关键参数（书中典型范围）</div>
            <ul className="space-y-1 font-mono-tech" style={{ color: 'var(--text-secondary)' }}>
              <li>• I_DSS（V_GS = 0 时的漏极电流）：1 mA – 1 A</li>
              <li>• V_GS(off)：n 沟道 −0.5 ~ −10 V；p 沟道 +0.5 ~ +10 V</li>
              <li>• BV_DS（漏源击穿电压）：6 – 50 V</li>
              <li>• R_DS(on)（V_GS = 0 时）：10 – 1000 Ω</li>
              <li>• 输入阻抗：约 10¹⁰ Ω（栅极电流 pA 级）</li>
            </ul>
          </div>
        </div>

        <FormulaBox
          title="JFET 有源区平方律与跨导"
          formula="I_D = I_DSS · (1 − V_GS / V_GS(off))²   |   g_m = (2·I_DSS / |V_GS(off)|) · (1 − V_GS / V_GS(off))"
          vars={['g_m：跨导，栅压变化 1V 引起的漏极电流变化（单位 S）', 'JFET 的跨导往往比 BJT 小很多，所以增益偏低，它的优势在超高输入阻抗']}
        />

        <WorkedExample
          number="4.5"
          title="求 JFET 源极电阻自偏置的工作点（Scherz 4.3.3 书中例）"
          problem="n 沟道 JFET，栅极经 R_G 接地，源极经 R_S = 1kΩ 接地，V_DD = 18V。手册给出 I_DSS = 8mA、V_GS(off) = −4V。求静态漏极电流 I_D。"
          diagram={<JfetSelfBiasSvg />}
          steps={[
            '栅极接地且几乎不取电流，V_G = 0；源极电压 V_S = I_D × R_S，所以 V_GS = 0 − I_D·R_S = −I_D × 1kΩ。',
            '代入平方律：I_D = 8mA × (1 + V_GS/4)²，将 I_D = −V_GS / 1kΩ 代入并整理，得 V_GS² + 10·V_GS + 16 = 0。',
            '解得 V_GS = −2V 或 −8V。−8V 已经超过 V_GS(off) = −4V（管子早就截止），舍去，取 V_GS = −2V。',
            'I_D = 8mA × (1 − 2/4)² = 8mA × 0.25 = 2.0 mA（验算：2mA × 1kΩ = 2V，恰好等于 |V_GS|）。',
          ]}
          takeaway="源极电阻形成负反馈：I_D 稍微大一点，V_S 就抬高、V_GS 更负，把电流压回去，工作点不怕器件离散。若干脆把栅源短接，JFET 就是一个 I_D = I_DSS 的简易恒流源。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>UJT 单结晶体管（4.3.5）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              三个脚：发射极 E、基极 B1、基极 B2。内部是一根 n 型硅条（两端为 B1、B2），中间一个 p 型凸块作 E。E 的电压没到触发点时几乎不导通；一旦超过 <code>V_T = η·V_BB + 0.7V</code>，E→B1 就突然大电流导通。本征分压比 η 典型约 0.5–0.8，厂家直接给出。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>弛张振荡器工作循环</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电容 C_E 经 R_E 慢慢充电 → 电压到达 V_T，UJT 导通把电容瞬间放光 → UJT 恢复关断 → 再次充电…… 电容上得到锯齿波，B1 电阻上得到尖脉冲，常用来触发可控硅（3.5 节）。今天这个工作多由 555 或单片机定时器完成。
            </p>
          </div>
        </div>

        <WorkedExample
          number="4.6"
          title="计算 UJT 弛张振荡器的频率与触发电压（Scherz 4.3.5 书中例）"
          problem="UJT 弛张振荡器中 R_E = 100kΩ、C_E = 0.1µF，UJT 的 η = 0.61。求振荡频率；若 V_BB = 12V，电容充到多少伏时 UJT 触发？"
          steps={[
            '公式：f = 1 / [R_E · C_E · ln(1 / (1 − η))]。',
            '时间常数 R_E·C_E = 100kΩ × 0.1µF = 0.01 s；ln(1/0.39) ≈ 0.942。',
            'f = 1 / (0.01 × 0.942) ≈ 106 Hz。',
            '触发电压 V_T = η·V_BB + 0.7V = 0.61 × 12 + 0.7 ≈ 8.0 V。',
          ]}
          takeaway="跟第 10 章的 555 一样，振荡频率只由 R 和 C 决定；把 R_E 换成电位器就能连续调频。"
        />
      </section>

      {/* 4.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.4 半导体晶闸管（SCR 单向与 TRIAC 双向可控硅）（Scherz 4.4）
        </h2>
        <BookCallout source="Scherz 4.4 · Silicon-Controlled Rectifiers & Triacs">
          <p>
            面对 220V 家用白炽灯调光、风扇调速或加热棒温控时，常规三极管/MOSFET 只能走单向直流，原理图常采用 <strong>双向可控硅（TRIAC）</strong>：它像一个“带棘轮锁扣的双向闸门”，只要门极（Gate）收到一个几毫秒的微弱触发脉冲就会立即锁死导通，一直保持到交流正弦波经过 0V 时自动关闭。
            通过过零光耦（<code>MOC3063</code>）或随机相移光耦（<code>MOC3021</code>）控制延迟触发角（相位斩波：每个半波前半段关、后半段开），就能安全隔离强弱电并无极调节交流功率！
          </p>
        </BookCallout>
      </section>

      {/* 4.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.5 瞬态干扰抑制：TVS 管与压敏电阻 MOV（Scherz 4.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>TVS 瞬态抑制二极管（USB / 通信接口保命符）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              人体静电可高达 8kV–15kV，TVS 响应速度快达 <code>皮秒级 (10⁻¹²s)</code>！选型看两大参数：反向关断电压 <code>V_RWM</code> ≥ 正常工作电压（5V 线选 5.5V），最大钳位电压 <code>V_C</code> 必须低于后级芯片绝对耐压极限（如 SMBJ5.0A / USBLC6）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>压敏电阻 MOV（220V 市电防雷第一关）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              跨接在 220V 火零线入口，平时呈现高阻不工作；遇上几百上千伏雷击浪涌时阻值瞬间坍塌把能量泄放短路。<strong>务必配合前端保险丝使用</strong>，因为 MOV 吸收多次浪涌老化后会永久短路，靠熔断保险丝避免起火！
            </p>
          </div>
        </div>
      </section>

      {/* 4.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          4.6 集成电路（IC）分类、封装辨认与防静电准则（Scherz 4.6）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">常见封装</th>
                <th className="py-1.5 pr-3">物理特点</th>
                <th className="py-1.5">第 1 脚识别与原理图注意</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['DIP (直插双列)', '2.54mm 脚距，可直插面包板与 IC 座', '缺口朝上，逆时针数引脚 1→N（缺口左下角为 Pin 1）'],
                ['SOIC / SOP (贴片)', '最经典易焊贴片双排翼形脚（如 NE555/PC817/SOIC-8）', '斜面边或圆点对应 Pin 1；注意同款芯片分窄体/宽体封装'],
                ['LQFP (四方扁平)', 'STM32 等 MCU 常见，四周伸出海鸥翼引脚', '正方形左下角凹点为 Pin 1，逆时针依次编号'],
                ['QFN / BGA (无引脚)', '引脚藏在底部或四周底侧、中央有超大散热焊盘 EP', '散热焊盘必须连至对应地/电源网并打散热过孔，焊接须用热风枪/钢网回流'],
              ].map(([pkg, feat, pin1]) => (
                <tr key={pkg} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-semibold">{pkg}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{feat}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{pin1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: 'MOSFET 符号中间那个小箭头指向哪里，怎么快速分清 N-MOS 和 P-MOS？',
            a: '记住口诀：“箭头永远从 P 指向 N”。在增强型 MOSFET 符号中，中间衬底箭头向内指着沟道的是 N 沟道（N-MOS），箭头向外远离沟道的是 P 沟道（P-MOS）；同理，三极管 BJT 发射极箭头向外的（Not Pointing iN）是 NPN，箭头向内的（Pointing iN）是 PNP！',
          },
          {
            q: '为什么 MOSFET 门极除了 10kΩ 下拉电阻，还经常串联一颗 22Ω~100Ω 小电阻？',
            a: '栅极本身是个几百 pF 的电容，与 PCB 走线电感构成了高频谐振回路。串联几十欧姆的阻尼电阻 Rg，能有效抑制方波上升沿产生的几百兆赫兹振铃尖峰（Ringing），降低电磁辐射（EMI）并保护 MCU 引脚不被栅极瞬时充电大电流拉伤。',
          },
          {
            q: '为什么 N-MOS 最适合做“低边开关（接在负载与地之间）”，而不是高边开关？',
            a: '因为 N-MOS 导通看的是栅极电压减去源极电压（VGS = VG - VS > 3V）。放低边时源极 S 直接接地（VS = 0V），单片机只要给 3.3V/5V 就能稳稳导通；如果把 N-MOS 放在 12V 高边，导通后 S 极升到 12V，那么栅极 G 必须升到 15V~22V（需要专用自举驱动芯片）才行，远不如直接用 P-MOS 方便！',
          },
          {
            q: '三极管和 MOSFET 焊在板子上，如果不小心把 C/E 或 D/S 脚画反了会怎样？',
            a: 'BJT 三极管 C/E 反接放大倍数会暴跌十倍以上发热严重；而 MOSFET 内部带有一颗从 S 指向 D（N-MOS）的体二极管，如果 D/S 画反，就算你把栅极彻底关断，电流依然会毫无阻碍地顺着体二极管直接导通，开关彻底失控！',
          },
          {
            q: '怎么判断电路里该选 1N4007 还是 SS34 肖特基二极管？',
            a: '看速度和压降！50Hz 交流电进变压器整流桥用便宜耐高压的 1N4007；而开关电源续流、电池防反接怕发热、或高于几十 kHz 的脉冲电路，必须选用低压降（0.3V）且零反向恢复时间的肖特基二极管（如 1N5819 / SS34）！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图符号库里，MOSFET 与三极管是封装引脚映射出错的重灾区（G-D-S 与 1-2-3 顺序不同厂家都可能变）。软件层若能在放置器件时直观展示 3D 封装管脚预览与 <code>VGS(th) / RDS(on)</code> 标注提示，能消灭大量“一上电就直通冒烟”的翻车事故。
        </p>
      </DevInsightCallout>
    </div>
  );
};
