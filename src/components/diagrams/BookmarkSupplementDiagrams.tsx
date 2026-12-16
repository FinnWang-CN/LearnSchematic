import React from 'react';

/* ---------------- Ch.05 · 太阳能电池 I-V 曲线与防反接/旁路 ---------------- */
export const SolarCellIvCurveSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">太阳能电池 I-V 特性曲线、最大功率点 (MPP) 与串联二极管保护（Scherz 5.6）</h3>
    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
      太阳能电池既像电池又像受光调节的电流源：空载时端电压达到 <strong style={{ color: 'var(--accent-cobalt)' }}>开路电压 V_oc</strong>（单片硅约 0.5–0.6V），短路时输出 <strong style={{ color: 'var(--accent-copper)' }}>短路电流 I_sc</strong>；拐角处的 <strong style={{ color: 'var(--accent-emerald)' }}>最大功率点 MPP</strong> 才能榨出最高输出功率。
    </p>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 600 190" className="w-full h-auto">
        {/* Left: I-V Curve */}
        <rect x="8" y="8" width="286" height="174" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="151" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-cobalt)">单块电池 I-V 与功率曲线</text>
        {/* Axes */}
        <line x1="44" y1="146" x2="264" y2="146" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="44" y1="42" x2="44" y2="146" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="272" y="150" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">V</text>
        <text x="38" y="42" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">I</text>
        {/* I-V curve */}
        <path d="M44,58 L175,60 Q218,62 232,146" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
        {/* Power curve */}
        <path d="M44,146 Q155,75 198,84 Q220,92 232,146" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" strokeDasharray="4 3" />
        {/* MPP point */}
        <circle cx="198" cy="67" r="4.5" fill="var(--accent-emerald)" />
        <line x1="198" y1="67" x2="198" y2="146" stroke="var(--accent-emerald)" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="44" y1="67" x2="198" y2="67" stroke="var(--accent-emerald)" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="40" y="61" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">I_sc</text>
        <text x="232" y="160" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">V_oc</text>
        <text x="198" y="160" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">V_mp</text>
        <text x="180" y="50" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">最大功率点 MPP</text>
        <text x="151" y="175" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">虚线为 P = V × I 输出功率</text>

        {/* Right: Blocking & Bypass diodes */}
        <rect x="306" y="8" width="286" height="174" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="449" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-copper)">板组防反充与防遮挡二极管</text>
        {/* Solar cell 1 & 2 */}
        <rect x="330" y="54" width="60" height="32" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="360" y="74" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-cobalt)">PV1</text>
        <rect x="330" y="110" width="60" height="32" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="360" y="130" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-cobalt)">PV2(遮阴)</text>
        <line x1="360" y1="86" x2="360" y2="110" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="360" y1="142" x2="360" y2="162" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="348" y="164" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">− GND</text>
        {/* Bypass diode around PV2 */}
        <line x1="360" y1="150" x2="416" y2="150" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <line x1="416" y1="150" x2="416" y2="132" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <polygon points="409,132 423,132 416,120" fill="var(--accent-emerald)" />
        <line x1="409" y1="120" x2="423" y2="120" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <line x1="416" y1="120" x2="416" y2="98" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <line x1="416" y1="98" x2="360" y2="98" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <text x="428" y="132" fontSize="8.5" fontWeight="700" fill="var(--accent-emerald)">旁路二极管</text>
        <text x="428" y="144" fontSize="8" fill="var(--text-muted)">树叶遮挡时不烧片</text>
        {/* Blocking diode at top */}
        <line x1="360" y1="54" x2="360" y2="42" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="360" y1="42" x2="432" y2="42" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <polygon points="432,35 432,49 446,42" fill="var(--accent-red)" />
        <line x1="446" y1="35" x2="446" y2="49" stroke="var(--accent-red)" strokeWidth="2" />
        <line x1="446" y1="42" x2="544" y2="42" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="544" y1="42" x2="544" y2="96" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="440" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-red)">阻塞二极管 (肖特基)</text>
        <text x="440" y="80" textAnchor="middle" fontSize="8" fill="var(--text-muted)">防夜间电池倒灌放光</text>
        <rect x="510" y="96" width="68" height="32" rx="4" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <text x="544" y="116" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-copper)">12V 电池</text>
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.08 · 窗口比较器 ---------------- */
export const WindowComparatorSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">窗口比较器（Window Comparator）：只在安全电压区间输出高电平（Scherz 8.15）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 600 195" className="w-full h-auto">
        {/* Left: Resistor ladder V_H & V_L */}
        <text x="42" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+V_ref</text>
        <line x1="42" y1="28" x2="42" y2="40" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="31" y="40" width="22" height="26" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="60" y="57" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">R1</text>
        <line x1="42" y1="66" x2="42" y2="86" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="42" cy="76" r="3.5" fill="var(--accent-cobalt)" />
        <text x="60" y="76" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">V_H (上限)</text>
        <rect x="31" y="86" width="22" height="26" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="60" y="103" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">R2</text>
        <line x1="42" y1="112" x2="42" y2="134" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="42" cy="123" r="3.5" fill="var(--accent-copper)" />
        <text x="60" y="123" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">V_L (下限)</text>
        <rect x="31" y="134" width="22" height="26" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="60" y="151" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">R3</text>
        <line x1="42" y1="160" x2="42" y2="176" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="42" y="188" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">GND</text>

        {/* Two Comparators */}
        <line x1="42" y1="76" x2="180" y2="76" stroke="var(--accent-cobalt)" strokeWidth="1.5" strokeDasharray="3 2" />
        <polygon points="180,38 180,88 228,63" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        <text x="187" y="55" fontSize="9" fontWeight="700" fill="var(--svg-wire)">+</text>
        <text x="188" y="79" fontSize="9" fontWeight="700" fill="var(--svg-wire)">−</text>
        <text x="174" y="53" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">V_H</text>

        <line x1="42" y1="123" x2="180" y2="123" stroke="var(--accent-copper)" strokeWidth="1.5" strokeDasharray="3 2" />
        <polygon points="180,108 180,158 228,133" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <text x="187" y="125" fontSize="9" fontWeight="700" fill="var(--svg-wire)">+</text>
        <text x="188" y="149" fontSize="9" fontWeight="700" fill="var(--svg-wire)">−</text>
        <text x="174" y="146" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">V_L</text>

        {/* Vin to U1(-) and U2(+) */}
        <text x="108" y="99" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">V_in →</text>
        <line x1="146" y1="95" x2="160" y2="95" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <line x1="160" y1="76" x2="160" y2="123" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <line x1="160" y1="76" x2="180" y2="76" stroke="var(--accent-emerald)" strokeWidth="1.6" />
        <line x1="160" y1="123" x2="180" y2="123" stroke="var(--accent-emerald)" strokeWidth="1.6" />

        {/* Wired-AND open-collector pullup */}
        <line x1="228" y1="63" x2="262" y2="63" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="228" y1="133" x2="262" y2="133" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="262" y1="63" x2="262" y2="133" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="262" cy="96" r="3.5" fill="var(--accent-emerald)" />
        <line x1="262" y1="96" x2="310" y2="96" stroke="var(--svg-wire)" strokeWidth="1.8" />
        {/* Pull-up */}
        <line x1="286" y1="96" x2="286" y2="66" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="278" y="42" width="16" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <line x1="286" y1="42" x2="286" y2="28" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="286" y="22" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">上拉 +VCC</text>
        <text x="315" y="99" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">OUT (线与)</text>

        {/* Right: Transfer band graph */}
        <rect x="420" y="16" width="172" height="164" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="506" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-primary)">输出逻辑窗口</text>
        <rect x="434" y="54" width="38" height="84" fill="var(--accent-red-soft)" />
        <rect x="472" y="54" width="68" height="84" fill="var(--accent-emerald-soft)" />
        <rect x="540" y="54" width="38" height="84" fill="var(--accent-red-soft)" />
        <polyline points="434,132 472,132 472,62 540,62 540,132 578,132" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.4" />
        <text x="453" y="152" textAnchor="middle" fontSize="8" fill="var(--accent-red)">&lt; V_L 报警</text>
        <text x="506" y="152" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-emerald)">正常窗口</text>
        <text x="559" y="152" textAnchor="middle" fontSize="8" fill="var(--accent-red)">&gt; V_H 报警</text>
        <text x="472" y="168" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-copper)">V_L</text>
        <text x="540" y="168" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">V_H</text>
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.09 · 双 T 无源陷波滤波器 ---------------- */
export const TwinTNotchSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">双 T (Twin-T) 陷波滤波器：精准“挖掉” 50Hz 工频嗡嗡声（Scherz 9.7）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 600 185" className="w-full h-auto">
        {/* Left: Twin-T schematic */}
        <rect x="8" y="8" width="334" height="168" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="175" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">两条并联 T 型支路（高通 T + 低通 T）</text>
        <text x="22" y="84" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">IN</text>
        <line x1="38" y1="80" x2="62" y2="80" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="62" y1="54" x2="62" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
        {/* Top T: R - node - R, C2 down */}
        <line x1="62" y1="54" x2="90" y2="54" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="90" y="46" width="36" height="16" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="108" y="58" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">R</text>
        <line x1="126" y1="54" x2="188" y2="54" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="157" cy="54" r="3" fill="var(--accent-cobalt)" />
        <line x1="157" y1="54" x2="157" y2="78" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="147" y1="78" x2="167" y2="78" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="147" y1="83" x2="167" y2="83" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="157" y1="83" x2="157" y2="150" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="172" y="84" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">2C</text>
        <rect x="188" y="46" width="36" height="16" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="206" y="58" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">R</text>
        <line x1="224" y1="54" x2="254" y2="54" stroke="var(--svg-wire)" strokeWidth="1.8" />

        {/* Bottom T: C - node - C, R/2 down */}
        <line x1="62" y1="112" x2="100" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="100" y1="102" x2="100" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="106" y1="102" x2="106" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
        <text x="103" y="98" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">C</text>
        <line x1="106" y1="112" x2="210" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="157" cy="112" r="3" fill="var(--accent-copper)" />
        <line x1="157" y1="112" x2="157" y2="122" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="147" y="122" width="20" height="20" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.5" />
        <text x="174" y="136" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">R/2</text>
        <line x1="157" y1="142" x2="157" y2="152" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="145" y1="152" x2="169" y2="152" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="180" y="156" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <line x1="210" y1="102" x2="210" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="216" y1="102" x2="216" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
        <text x="213" y="98" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">C</text>
        <line x1="216" y1="112" x2="254" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />

        {/* Merge to OUT */}
        <line x1="254" y1="54" x2="254" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="254" y1="80" x2="294" y2="80" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="300" y="84" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">OUT</text>
        <text x="175" y="170" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">在中心频率处两路等幅反相恰好完全抵消！</text>

        {/* Right: Notch curve */}
        <rect x="354" y="8" width="238" height="168" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="473" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">陷波频率响应曲线</text>
        <line x1="382" y1="138" x2="570" y2="138" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="382" y1="44" x2="382" y2="138" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <path d="M382,58 L446,60 Q468,66 474,132 Q480,66 502,60 L566,58" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
        <line x1="474" y1="132" x2="474" y2="142" stroke="var(--accent-red)" strokeWidth="1.4" />
        <text x="474" y="154" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">f_notch = 1/(2πRC)</text>
        <text x="474" y="168" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">例如 50Hz / 60Hz 深度衰减</text>
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.10 · 哈特莱 vs 考毕兹 LC 正弦波振荡器 ---------------- */
export const LcOscillatorsCompareSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">高频正弦波发生器：哈特莱 (Hartley) vs 考毕兹 (Colpitts) 抽头区分（Scherz 10.5）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 600 180" className="w-full h-auto">
        {[
          { x: 8, title: '哈特莱 Hartley · 电感抽头', eq: 'L_eq = L1 + L2 (+ 2M)', note: '识别诀窍：两个串联电感 L1/L2 中间抽头反馈', color: 'var(--accent-cobalt)' },
          { x: 306, title: '考毕兹 Colpitts · 电容分压抽头', eq: 'C_eq = (C1·C2) / (C1 + C2)', note: '识别诀窍：两颗串联电容 C1/C2 中间抽头反馈', color: 'var(--accent-copper)' },
        ].map((item, idx) => (
          <g key={item.title}>
            <rect x={item.x} y="8" width="286" height="164" rx="8" fill="var(--bg-surface)" stroke={item.color} strokeWidth="1.5" />
            <text x={item.x + 143} y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={item.color}>{item.title}</text>
            {/* Amplifier box */}
            <rect x={item.x + 26} y="56" width="66" height="48" rx="5" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
            <text x={item.x + 59} y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-primary)">晶体管/运放</text>
            <text x={item.x + 59} y="92" textAnchor="middle" fontSize="8" fill="var(--text-muted)">反相放大</text>
            {/* Tank loop */}
            <line x1={item.x + 92} y1="68" x2={item.x + 150} y2="68" stroke="var(--svg-wire)" strokeWidth="1.6" />
            <line x1={item.x + 150} y1="68" x2={item.x + 150} y2="128" stroke="var(--svg-wire)" strokeWidth="1.6" />
            <line x1={item.x + 236} y1="68" x2={item.x + 236} y2="128" stroke="var(--svg-wire)" strokeWidth="1.6" />
            <line x1={item.x + 150} y1="68" x2={item.x + 236} y2="68" stroke="var(--svg-wire)" strokeWidth="1.6" />
            <line x1={item.x + 150} y1="128" x2={item.x + 236} y2="128" stroke="var(--svg-wire)" strokeWidth="1.6" />
            {/* Center tap ground */}
            <line x1={item.x + 150} y1="98" x2={item.x + 118} y2="98" stroke={item.color} strokeWidth="1.5" strokeDasharray="3 2" />
            <text x={item.x + 114} y="101" textAnchor="end" fontSize="8" fontWeight="700" fill={item.color}>抽头</text>
            {idx === 0 ? (
              <>
                <rect x={item.x + 138} y="72" width="24" height="20" rx="3" fill="var(--accent-cobalt-soft)" stroke={item.color} strokeWidth="1.4" />
                <text x={item.x + 168} y="85" fontSize="8.5" className="font-mono-tech" fill={item.color}>L1</text>
                <rect x={item.x + 138} y="104" width="24" height="20" rx="3" fill="var(--accent-cobalt-soft)" stroke={item.color} strokeWidth="1.4" />
                <text x={item.x + 168} y="117" fontSize="8.5" className="font-mono-tech" fill={item.color}>L2</text>
                <rect x={item.x + 224} y="88" width="24" height="20" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.4" />
                <text x={item.x + 252} y="102" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">C</text>
              </>
            ) : (
              <>
                <rect x={item.x + 138} y="72" width="24" height="20" rx="3" fill="var(--accent-copper-soft)" stroke={item.color} strokeWidth="1.4" />
                <text x={item.x + 168} y="85" fontSize="8.5" className="font-mono-tech" fill={item.color}>C1</text>
                <rect x={item.x + 138} y="104" width="24" height="20" rx="3" fill="var(--accent-copper-soft)" stroke={item.color} strokeWidth="1.4" />
                <text x={item.x + 168} y="117" fontSize="8.5" className="font-mono-tech" fill={item.color}>C2</text>
                <rect x={item.x + 224} y="88" width="24" height="20" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.4" />
                <text x={item.x + 252} y="102" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">L</text>
              </>
            )}
            <text x={item.x + 143} y="146" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill={item.color}>{item.eq}</text>
            <text x={item.x + 143} y="162" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">{item.note}</text>
          </g>
        ))}
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.14 · 6 线步进电机万用表识别线圈 ---------------- */
export const StepperCoilIdentifySvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">拿到未知 6 线步进电机怎么辨认引脚？万用表欧姆档三步测量（Scherz 14.9）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 600 165" className="w-full h-auto">
        {/* Coil A */}
        <rect x="8" y="8" width="286" height="148" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="151" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">A 组绕组（与 B 组之间测得 ∞ 开路）</text>
        <line x1="40" y1="68" x2="262" y2="68" stroke="var(--svg-wire)" strokeWidth="2" />
        <rect x="74" y="56" width="52" height="24" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="100" y="72" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-cobalt)">R = 20Ω</text>
        <rect x="176" y="56" width="52" height="24" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="202" y="72" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-cobalt)">R = 20Ω</text>
        <circle cx="40" cy="68" r="4" fill="var(--accent-cobalt)" />
        <circle cx="151" cy="68" r="4.5" fill="var(--accent-red)" />
        <circle cx="262" cy="68" r="4" fill="var(--accent-cobalt)" />
        <line x1="151" y1="68" x2="151" y2="96" stroke="var(--accent-red)" strokeWidth="1.8" />
        <text x="40" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">A+</text>
        <text x="151" y="110" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">COM_A (中点)</text>
        <text x="262" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">A−</text>
        <text x="151" y="136" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">测 A+ 与 A− 得 2R (40Ω)；接中点得 R (20Ω)</text>

        {/* Coil B + Dual-polar note */}
        <rect x="306" y="8" width="286" height="148" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <text x="449" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">判断规则 &amp; 单/双极兼顾用法</text>
        <text x="322" y="52" fontSize="9" fill="var(--text-primary)">1. 互测任意两线电阻：不通 (OL) 属于不同组</text>
        <text x="322" y="74" fontSize="9" fill="var(--text-primary)">2. 同组 3 根线中，两两测得最大阻值 (2R) 的</text>
        <text x="334" y="90" fontSize="9" fill="var(--accent-cobalt)">   两根是两端 (A+/A−)，剩下那根是公共中心抽头</text>
        <text x="322" y="114" fontSize="9" fill="var(--text-primary)">3. 妙用：若只接两端 A+/A− 并把中点悬空绝缘，</text>
        <text x="334" y="130" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">   6 线电机可直接当 4 线双极电机插 A4988！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- Appendix A · GFCI/RCD 漏电保护器原理 ---------------- */
export const GfciRcdPrincipleSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">漏电保护器（RCD / GFCI）为什么能救命？火零电流差动互感原理（Appendix A）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 600 175" className="w-full h-auto">
        <rect x="8" y="8" width="584" height="158" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        {/* L and N passing through toroid */}
        <text x="22" y="56" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">L 火线 (去 1.00A)</text>
        <line x1="126" y1="52" x2="365" y2="52" stroke="var(--accent-red)" strokeWidth="2.4" />
        <text x="22" y="116" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">N 零线 (回 0.96A)</text>
        <line x1="126" y1="112" x2="365" y2="112" stroke="var(--accent-cobalt)" strokeWidth="2.4" />

        {/* Toroid ring */}
        <ellipse cx="235" cy="82" rx="18" ry="48" fill="none" stroke="var(--accent-copper)" strokeWidth="6" />
        <text x="235" y="24" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-copper)">差动电流互感磁环</text>
        {/* Trip circuit */}
        <line x1="235" y1="130" x2="235" y2="146" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <rect x="260" y="132" width="142" height="24" rx="4" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.4" />
        <text x="331" y="148" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-red)">感应差值 ΔI ≥ 30mA → 跳闸!</text>
        <line x1="235" y1="146" x2="260" y2="146" stroke="var(--accent-copper)" strokeWidth="1.8" />

        {/* Appliance + Human leakage */}
        <rect x="365" y="34" width="108" height="94" rx="6" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="419" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-primary)">金属外壳电器</text>
        <text x="419" y="74" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">内部火线碰壳漏电</text>
        <text x="419" y="92" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-red)">40mA 经人体入地</text>
        <line x1="473" y1="88" x2="532" y2="88" stroke="var(--accent-red)" strokeWidth="1.8" strokeDasharray="4 2" />
        <line x1="532" y1="88" x2="532" y2="132" stroke="var(--accent-red)" strokeWidth="1.8" strokeDasharray="4 2" />
        <line x1="518" y1="132" x2="546" y2="132" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="523" y1="137" x2="541" y2="137" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="528" y1="142" x2="536" y2="142" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <text x="532" y="156" textAnchor="middle" fontSize="8" fill="var(--accent-red)">泄漏电流未回 N 线</text>
      </svg>
    </div>
  </div>
);
