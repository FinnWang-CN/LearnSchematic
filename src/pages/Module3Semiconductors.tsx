import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { TransistorSwitchLab } from '../components/diagrams/TransistorSwitchLab';

export const Module3Semiconductors: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 03 · 半导体核心：二极管、三极管与 MOSFET"
        title="从单向止回阀到电子开关：半导体在原理图里的核心用法"
        subtitle="理解二极管四大经典电路，并在交互实验室里亲手用 3.3V 微弱信号控制 12V 大功率继电器。"
        sources={['Scherz Ch.4.2 二极管', 'Scherz Ch.4.3 晶体管', 'Electronics-Tutorials']}
      />

      {/* 3.1 Diode 4 Classic Applications */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.1 二极管（单向止回阀）的 4 种必会原理图套路</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 4.2.2 把 PN 结二极管比作水管里的<strong>单向止回阀</strong>：顺着箭头方向水压达到约 <code>0.7V</code>（肖特基仅 <code>0.3V</code>）就推开阀门导通；反向加压则阀门死死顶住。仅凭这一条物理规律，它就在原理图里撑起了四大保命电路：
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: '① 电源防反接保护（串联或防反桥）',
              tag: 'Scherz 4.2.5',
              desc: '在电源正极入口串一颗二极管（推荐低压降肖特基）：正插电池顺利流过；不小心把正负极接反，阀门瞬间顶死不让电流倒流，拯救全板芯片。',
              svg: (
                <svg viewBox="0 0 240 80" className="w-full h-20">
                  <text x="14" y="44" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">VIN+</text>
                  <line x1="45" y1="40" x2="88" y2="40" stroke="var(--svg-wire)" strokeWidth="2" />
                  <polygon points="88,26 88,54 114,40" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                  <line x1="114" y1="26" x2="114" y2="54" stroke="var(--accent-cobalt)" strokeWidth="2.6" />
                  <line x1="114" y1="40" x2="180" y2="40" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="184" y="44" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">VCC_SAFE</text>
                </svg>
              ),
            },
            {
              title: '② 桥式全波整流（交流变脉冲直流）',
              tag: 'Scherz 4.2.5',
              desc: '四颗二极管首尾相接摆成菱形，无论交流电正半周还是负半周，都能像交通枢纽一样把水流全部“掰成同一个方向”送向滤波电容。',
              svg: (
                <svg viewBox="0 0 240 80" className="w-full h-20">
                  <text x="16" y="44" fontSize="10" className="font-mono-tech" fill="var(--accent-copper)">AC ~</text>
                  <polygon points="120,10 155,40 120,70 85,40" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
                  <circle cx="85" cy="40" r="3" fill="var(--accent-copper)" />
                  <circle cx="155" cy="40" r="3" fill="var(--accent-copper)" />
                  <circle cx="120" cy="10" r="3" fill="var(--accent-red)" />
                  <circle cx="120" cy="70" r="3" fill="var(--svg-wire)" />
                  <line x1="48" y1="40" x2="85" y2="40" stroke="var(--svg-wire)" strokeWidth="1.8" />
                  <line x1="120" y1="10" x2="190" y2="10" stroke="var(--accent-red)" strokeWidth="2" />
                  <text x="194" y="16" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">+DC</text>
                  <text x="194" y="72" fontSize="10" className="font-mono-tech" fill="var(--text-muted)">GND</text>
                  <line x1="120" y1="70" x2="190" y2="70" stroke="var(--svg-wire)" strokeWidth="2" />
                </svg>
              ),
            },
            {
              title: '③ 齐纳稳压二极管（反向泄压安全阀）',
              tag: 'Scherz 4.2.6 - 4.2.7',
              desc: '特意“反着接”并联在电路上（务必串限流电阻！）：平时不导通，一旦输入电压飙升超过稳压值（如 5.1V），安全阀反向击穿把多余电流泄放到地，死死钳住电压。',
              svg: (
                <svg viewBox="0 0 240 80" className="w-full h-20">
                  <line x1="25" y1="22" x2="65" y2="22" stroke="var(--svg-wire)" strokeWidth="2" />
                  <rect x="65" y="14" width="38" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
                  <text x="84" y="25" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R限流</text>
                  <line x1="103" y1="22" x2="190" y2="22" stroke="var(--accent-emerald)" strokeWidth="2" />
                  <circle cx="140" cy="22" r="3" fill="var(--accent-emerald)" />
                  <line x1="140" y1="22" x2="140" y2="38" stroke="var(--svg-wire)" strokeWidth="2" />
                  <polygon points="128,56 152,56 140,38" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
                  <polyline points="126,35 130,38 150,38 154,41" fill="none" stroke="var(--accent-copper)" strokeWidth="2.2" />
                  <line x1="140" y1="56" x2="140" y2="70" stroke="var(--svg-wire)" strokeWidth="2" />
                  <line x1="128" y1="70" x2="152" y2="70" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="195" y="26" fontSize="10" className="font-mono-tech" fill="var(--accent-emerald)">稳压输出</text>
                </svg>
              ),
            },
            {
              title: '④ 感性负载续流二极管（保护开关管）',
              tag: 'Scherz 2.24 & 3.4',
              desc: '继电器、电机、电磁阀都是大电感。断开供电瞬间电感会产生高压尖峰；在电感两端反向并联一颗二极管，给磁场能量提供就地循环泄放通道。',
              svg: (
                <svg viewBox="0 0 240 80" className="w-full h-20">
                  <rect x="75" y="22" width="36" height="36" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="93" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)">线圈</text>
                  <path d="M 93 12 L 150 12 L 150 68 L 93 68" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
                  <line x1="93" y1="10" x2="93" y2="22" stroke="var(--svg-wire)" strokeWidth="2" />
                  <line x1="93" y1="58" x2="93" y2="72" stroke="var(--svg-wire)" strokeWidth="2" />
                  <polygon points="138,48 162,48 150,30" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                  <line x1="138" y1="30" x2="162" y2="30" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
                  <text x="170" y="44" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">续流回路</text>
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
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.2 BJT vs MOSFET Comparison & Interactive Switch Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.2 三极管 (BJT) vs 场效应管 (MOSFET)：原理图里为什么总带着电阻？</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          单片机引脚通常只能输出 <code>3.3V / 20mA</code> 的微弱信号，根本拉不动大电流的电机、继电器或大灯珠。此时就需要晶体管充当“四两拨千斤”的电子开关。下面两类管子最常见，画图时的外围电阻画法截然不同：
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2 pr-3">维度</th>
                <th className="py-2 pr-3">双极型三极管 BJT (如 S8050 / 2N2222)</th>
                <th className="py-2">场效应管 MOSFET (如 AO3400 / IRF540)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['控制机制', '电流控制型（用基极小电流 IB 放大控制 IC = β·IB）', '电压控制型（靠栅极 G 静电场吸开沟道，几乎不耗稳态电流）'],
                ['三个引脚', 'B 基极 · C 集电极 · E 发射极', 'G 栅极 · D 漏极 · S 源极'],
                ['原理图必配电阻', '串联基极限流电阻 Rb（防烧 BE 结）', '串联几十欧阻尼电阻 + 并联 10kΩ 下拉电阻（防栅极悬空误触发）'],
                ['大电流发热', '饱和压降 VCE(sat) 约 0.2V–0.5V，大电流较烫', '导通内阻 RDS(on) 可低至几毫欧，极省电且不烫'],
              ].map(([dim, bjt, fet]) => (
                <tr key={dim} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{dim}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{bjt}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{fet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <TransistorSwitchLab />

        <BookCallout source="Scherz 4.3.4 · MOSFET 栅极静电警示">
          <p>
            Scherz 强调：MOSFET 的栅极（G）内部是一层极薄的二氧化硅绝缘层，虽然它几乎不吸取电流，但极易被人体静电击穿，且悬空时容易感应空间电场自行半导通。这就是规范原理图里 MOSFET 栅极几乎总会接一颗 <code>10kΩ~100kΩ</code> 下拉电阻到地的原因。
          </p>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          对于将来开发原理图软件的 ERC 检查：如果用户画了继电器/电感线圈接在开关管上却忘了并联续流二极管，或者 MOSFET 栅极悬空未接偏置电阻，软件若能弹出“感性负载缺续流保护”提示，将是极受硬件新人欢迎的杀手级功能。
        </p>
      </DevInsightCallout>
    </div>
  );
};
