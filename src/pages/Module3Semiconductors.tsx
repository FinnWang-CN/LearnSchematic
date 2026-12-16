import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { TransistorSwitchLab } from '../components/diagrams/TransistorSwitchLab';

export const Module3Semiconductors: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 03 · 半导体物理、放大组态与晶体管开关"
        title="PN 结、TVS 防浪涌、BJT 三大组态与 MOSFET 高低边驱动"
        subtitle="从硅掺杂到四大二极管电路，对比三极管共射/射极跟随器与 N/P-MOS 开关画法，并延伸至 220V 晶闸管。"
        sources={['Scherz Ch.4.1 - 4.5', 'Electronics-Tutorials']}
      />

      {/* 3.1 PN Junction & TVS */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.1 半导体物理直觉与瞬态浪涌保护（Scherz 4.1 & 4.5）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>PN 结为什么有 0.7V 开启门槛？</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              纯硅掺入少量磷变成多余电子的 <strong>N 型硅</strong>，掺入硼变成带空穴的 <strong>P 型硅</strong>。两者贴合交界处电子与空穴中和形成一堵绝缘“耗尽层墙”。正向加压达到约 <code>0.7V</code> 才能推平这堵墙让电流畅通；反向加压只会把墙拉得更宽死死堵住。
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>瞬态防雷防静电：TVS 管与压敏电阻 MOV (4.5)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              USB 插拔或工业线缆常出现上千伏微秒级静电浪涌（ESD）。在接口数据线和电源口并联 <strong>TVS（瞬态抑制二极管）</strong>：平时完全透明隐身，一旦遇到超压瞬间在皮秒级雪崩击穿把高压能量泄放到地，保护脆弱的主控芯片。
            </p>
          </div>
        </div>
      </section>

      {/* 3.2 Diode 4 Classic Applications */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.2 二极管四大经典原理图套路（Scherz 4.2）</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: '① 电源防反接保护（串联或防反桥）',
              tag: 'Scherz 4.2.5',
              desc: '在电源正极入口串一颗低压降肖特基二极管（如 SS34，压降约 0.3V）：正插顺畅供电；接反时二极管反偏截止，拯救全板芯片。',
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
              desc: '四颗二极管首尾摆成菱形，无论输入正负半周交流电，输出端总是正端出正电、负端回地（注意会损失 2×0.7V = 1.4V 压降）。',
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
              desc: '反接并联（务必串联限流电阻！）：电压高于齐纳值（如 5.1V）时安全阀反向击穿泄流，将节点死死稳在 5.1V。',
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
      </section>

      {/* 3.3 BJT 3 Configurations & High-side vs Low-side MOSFET */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.3 BJT 三大经典组态 & 高边 P-MOS / 低边 N-MOS 开关（Scherz 4.3）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>BJT 三大放大组态与达林顿管 (4.3.2)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>共发射极 (Common-Emitter)：</strong>最常用反相电压放大电路，既放大电压又放大电流。</li>
              <li><strong>共集电极 / 射极跟随器 (Emitter Follower)：</strong>电压不放大（<span className="font-mono-tech">Vout ≈ Vin - 0.7V</span>），专门把极弱的信号变成能驱动重负载的“电流缓冲器”。</li>
              <li><strong>达林顿管 (Darlington Pair)：</strong>两颗三极管级联（如 ULN2003 内部），总放大倍数等于 <span className="font-mono-tech">β₁ × β₂</span>（轻松破万倍），用微安级电流直接驱动大继电器。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>高边开关选 P-MOS，低边开关选 N-MOS！</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>低边开关 (N-MOS 接在负载和 GND 之间)：</strong>源极 S 固定接地，MCU 给栅极 3.3V 就满足导通条件，导通内阻极低、最便宜。缺点是负载关断时依然带正电。</li>
              <li><strong>高边开关 (P-MOS 接在正电源和负载之间)：</strong>源极 S 接 +5V/12V，想切断负载正极供电时非常安全；栅极电压拉低到比源极低时导通（常用一颗小 NPN 辅助把高电压拉低控制 12V P-MOS）。</li>
            </ul>
          </div>
        </div>

        <TransistorSwitchLab />
      </section>

      {/* 3.4 Thyristors SCR & TRIAC */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.4 晶闸管家族：用几毫安控制 220V 交流电的 SCR 与 TRIAC（Scherz 4.4）</h2>
        <BookCallout source="Scherz 4.4 · Thyristors (SCR & TRIAC)">
          <p>
            三极管和 MOSFET 擅长直流开关，而面对交流电网调光、电热毯调温和电风扇调速时，原理图里常出现 <strong>单向可控硅（SCR）</strong> 与 <strong>双向可控硅（TRIAC）</strong>。
            它们的神奇特性是<strong>“一旦门极触发导通就自锁保持，直到交流电过零点自己熄灭”</strong>——通过控制每个 50Hz 半波里延迟几毫秒触发，就能丝滑实现交流电无级调压！
          </p>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          对于原理图软件而言，BJT、N-MOS、P-MOS、SCR 的封装往往都是 SOT-23 或 TO-220 三只脚，但引脚排列顺序五花八门——支持在属性面板一键显示内部等效箭头与引脚编号对照，能极大减少画错率。
        </p>
      </DevInsightCallout>
    </div>
  );
};
