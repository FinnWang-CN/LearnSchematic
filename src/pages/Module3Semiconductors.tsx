import React from 'react';
import { BookCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { TransistorSwitchLab } from '../components/diagrams/TransistorSwitchLab';
import { PmosReverseProtectSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex31ZenerRegulatorSvg, Ex32NpnSwitchSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module3Semiconductors: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 03 · 半导体物理、BJT 放大与 MOSFET 开关"
        title="PN 结与浪涌保护、二极管稳压、BJT 组态及 MOSFET 高低边开关"
        subtitle="彻底打通有源器件：学会设计齐纳稳压和三极管饱和开关，分辨 MOSFET 阈值电压陷阱与 P-MOS 防反接妙招，并认识可控硅。"
        sources={['Scherz Ch.4.1 - 4.5', 'Electronics-Tutorials']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '3.1 PN 结与 TVS 浪涌保护' },
          { id: 'sec-2', label: '3.2 二极管四大电路与齐纳例题' },
          { id: 'sec-3', label: '3.3 BJT 三区组态与饱和计算' },
          { id: 'sec-4', label: '3.4 MOSFET 陷阱、高低边与实验室' },
          { id: 'sec-5', label: '3.5 晶闸管 SCR / TRIAC 调光' },
        ]}
      />

      {/* 3.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.1 硅掺杂、PN 结伏安曲线与瞬态浪涌保护（Scherz 4.1 & 4.5）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>PN 结为什么有 0.7V 开启门槛？(4.2.1)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              纯硅晶格几乎不导电。掺入微量磷原子提供多余自由电子（<strong>N 型</strong>），掺入硼原子留下带正电空穴（<strong>P 型</strong>）。两者贴合交界处扩散中和出一层无载流子的绝缘“耗尽层”。
              正向加压约 <code>0.7V</code>（肖特基金属-半导体结仅 <code>0.2~0.35V</code>）就能推平耗尽层导通；反向加压只把耗尽层越拉越宽，唯有电压高到雪崩击穿点才会被打穿。
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>ESD 静电与雷击保护：TVS 管 vs 压敏电阻 (4.5.2)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>TVS（瞬态抑制二极管）：</strong>响应速度达 <code>皮秒级 (10⁻¹²s)</code>！接在 USB/RS485 口，选型看三大电压：反向关断电压 <code>VRWM</code> ≥ 正常工作电压（如 5V 线选 5.5V），钳位电压 <code>VC</code> 必须低于后级芯片耐压极限。</li>
              <li><strong>压敏电阻 MOV：</strong>接在 220V 市电入口吸收千安级大能量雷击浪涌，必须串联保险丝，因为老化短路后会跳闸保命。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.2 二极管四大经典原理图套路与齐纳稳压计算（Scherz 4.2）</h2>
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

        <WorkedExample
          number="3.1"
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

      {/* 3.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.3 三极管 BJT 三大工作区、放大组态与饱和开关计算（Scherz 4.3.2）</h2>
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

        <WorkedExample
          number="3.2"
          title="计算 MCU 3.3V 引脚驱动 NPN 三极管彻底饱和导通的基极电阻 Rb"
          problem="要用 3.3V 单片机 IO 口驱动一颗 NPN 三极管（如 2N2222 / S8050，手册查得最小直流放大倍数 β_min = 100）去点亮需要 I_C = 100mA 的大功率红外灯板。求基极电阻 Rb 应该取多大？"
          diagram={<Ex32NpnSwitchSvg />}
          steps={[
            '临界饱和基极电流：IB_min = IC / β_min = 100mA / 100 = 1.0 mA。',
            '引入工程“3 倍过驱动安全系数”（防止芯片温漂或器件分散性导致处于半饱和发热区）：取目标基极电流 IB = 3 × 1.0mA = 3.0 mA（也在 MCU 单个 IO 口安全输出电流以内）。',
            '计算基极压降后电阻：假设 3.3V IO 满载输出电压 VOH ≈ 3.1V，三极管 BE 结固定吃掉 0.7V，所以 Rb = (3.1V - 0.7V) / 0.003A = 800 Ω。',
            '选用标准值 Rb = 820Ω 或 1kΩ（此时 IB = 2.4mA，仍为临界值的 2.4 倍，非常稳妥）；同时建议在 B-E 之间并一颗 10kΩ 下拉电阻防上电悬空误亮。',
          ]}
          takeaway="千万不要直接用 β=200 去算 Rb！做数字开关时多给 2–5 倍基极电流让三极管“顶死在饱和区”，能大幅降低管子自身发热。"
        />
      </section>

      {/* 3.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.4 MOSFET 深入避坑、无损 P-MOS 防反接与开关实验（Scherz 4.3.4）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>避坑 1：VGS(th) 不是“完全导通电压”！</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              很多新手看到某颗 MOSFET 写着 <code>VGS(th) = 2.0V</code>，就拿 3.3V MCU 去直接驱动几安培电机，结果板子烫得冒烟！
              <strong>VGS(th) 只是管子刚冒出微安级电流的“临界起跳门槛”</strong>，要让内阻降到标称的十几毫欧，必须看手册里的 <code>RDS(on) 测试条件</code>（普通管往往需要 10V，务必挑选明确标注 <strong>Logic-Level 逻辑电平 2.5V/4.5V 满导通</strong>的管子，如 AO3400）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>妙招：用 P-MOSFET 做几乎零发热的防反接电路！</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              传统肖特基防反接在 3A 电流下要白白发热 <code>0.4V×3A=1.2W</code>！把一颗内阻仅 20mΩ 的 <strong>P-MOS 反向串在正极入口（漏极 D 接输入，源极 S 接后级，栅极 G 接地）</strong>：电源正插时电流先借寄生体二极管流向 S 极把电压抬起，瞬间满足 VGS &lt; -4V 让 P-MOS 彻底导通，压降只有 <code>0.02Ω×3A = 60mV</code> 几乎冰凉；一旦反接则体二极管和沟道双双截止，完美防反！
            </p>
          </div>
        </div>

        <PmosReverseProtectSvg />

        <TransistorSwitchLab />
      </section>

      {/* 3.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.5 晶闸管（SCR 与 TRIAC）控制 220V 交流电（Scherz 4.4）</h2>
        <BookCallout source="Scherz 4.4 · Silicon-Controlled Rectifiers & Triacs">
          <p>
            面对 220V 家用白炽灯调光、风扇调速或加热棒温控时，原理图常采用 <strong>双向可控硅（TRIAC）</strong>：它只要门极（Gate）收到一个几毫秒的微弱触发脉冲就会立即锁死导通，一直保持到交流正弦波经过 0V 时自动关闭。通过光耦过零检测配合延迟触发角（相位斩波），就能在每个半波里精准控制释放多少能量给负载。
          </p>
        </BookCallout>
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
        ]}
      />
    </div>
  );
};
