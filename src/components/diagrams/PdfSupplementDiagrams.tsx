import React from 'react';

const Gnd: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <line x1={x} y1={y} x2={x} y2={y + 8} stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1={x - 10} y1={y + 8} x2={x + 10} y2={y + 8} stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1={x - 6} y1={y + 12} x2={x + 6} y2={y + 12} stroke="var(--svg-wire)" strokeWidth="1.6" />
    <line x1={x - 2.5} y1={y + 16} x2={x + 2.5} y2={y + 16} stroke="var(--svg-wire)" strokeWidth="1.4" />
  </g>
);

const Term: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = 'var(--svg-wire)' }) => (
  <circle cx={x} cy={y} r="3.2" fill="var(--bg-surface)" stroke={color} strokeWidth="1.8" />
);

/* ---------------- Ch.02 · 开关的极与掷 ---------------- */
export const SwitchPolesThrowsSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">一图看懂开关的“极（Pole）”与“掷（Throw）”（Scherz 3.3.2）</h3>
    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
      <strong style={{ color: 'var(--accent-cobalt)' }}>蓝色</strong>是“极”（动触点 / 公共端 COM），
      <strong style={{ color: 'var(--accent-copper)' }}>橙色</strong>是“掷”（它能接通的位置）。虚线表示同一个拨杆机械联动。
    </p>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 175" className="w-full h-auto">
        {/* SPST */}
        <rect x="6" y="8" width="146" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="79" y="28" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">SPST</text>
        <text x="79" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">单极单掷 · 2 脚</text>
        <line x1="20" y1="100" x2="50" y2="100" stroke="var(--svg-wire)" strokeWidth="2" />
        <Term x={53} y={100} color="var(--accent-cobalt)" />
        <line x1="55" y1="99" x2="100" y2="80" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
        <Term x={106} y={100} color="var(--accent-copper)" />
        <line x1="109" y1="100" x2="138" y2="100" stroke="var(--svg-wire)" strokeWidth="2" />
        <text x="79" y="140" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">普通通断（灯的开关）</text>

        {/* SPDT */}
        <rect x="164" y="8" width="146" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="237" y="28" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">SPDT</text>
        <text x="237" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">单极双掷 · 3 脚</text>
        <line x1="176" y1="100" x2="204" y2="100" stroke="var(--svg-wire)" strokeWidth="2" />
        <Term x={207} y={100} color="var(--accent-cobalt)" />
        <text x="207" y="120" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">COM</text>
        <line x1="209" y1="98" x2="258" y2="76" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
        <Term x={263} y={74} color="var(--accent-copper)" />
        <Term x={263} y={112} color="var(--accent-copper)" />
        <line x1="266" y1="74" x2="296" y2="74" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="266" y1="112" x2="296" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />
        <text x="276" y="68" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">A</text>
        <text x="276" y="106" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">B</text>
        <text x="237" y="140" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">二选一 / 两地控一灯</text>

        {/* DPST */}
        <rect x="322" y="8" width="146" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="395" y="28" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">DPST</text>
        <text x="395" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">双极单掷 · 4 脚</text>
        {[72, 112].map((y) => (
          <g key={y}>
            <line x1="336" y1={y} x2="366" y2={y} stroke="var(--svg-wire)" strokeWidth="2" />
            <Term x={369} y={y} color="var(--accent-cobalt)" />
            <line x1="371" y1={y - 1} x2="414" y2={y - 18} stroke="var(--accent-cobalt)" strokeWidth="2.4" />
            <Term x={420} y={y} color="var(--accent-copper)" />
            <line x1="423" y1={y} x2="454" y2={y} stroke="var(--svg-wire)" strokeWidth="2" />
          </g>
        ))}
        <line x1="394" y1="62" x2="394" y2="102" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="395" y="140" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">同时断开 L 与 N 两根线</text>

        {/* DPDT */}
        <rect x="480" y="8" width="154" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="557" y="28" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">DPDT</text>
        <text x="557" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">双极双掷 · 6 脚</text>
        {[66, 108].map((y) => (
          <g key={y}>
            <line x1="492" y1={y + 10} x2="520" y2={y + 10} stroke="var(--svg-wire)" strokeWidth="2" />
            <Term x={523} y={y + 10} color="var(--accent-cobalt)" />
            <line x1="525" y1={y + 9} x2="566" y2={y - 3} stroke="var(--accent-cobalt)" strokeWidth="2.4" />
            <Term x={571} y={y - 4} color="var(--accent-copper)" />
            <Term x={571} y={y + 20} color="var(--accent-copper)" />
            <line x1="574" y1={y - 4} x2="620" y2={y - 4} stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="574" y1={y + 20} x2="620" y2={y + 20} stroke="var(--svg-wire)" strokeWidth="2" />
          </g>
        ))}
        <line x1="546" y1="68" x2="546" y2="110" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="557" y="152" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">电机正反转 / 双路切换</text>
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.02 · 继电器驱动 ---------------- */
export const RelayDriveSvg: React.FC = () => (
  <svg viewBox="0 0 560 205" className="w-full h-auto">
    {/* Control loop box */}
    <rect x="6" y="6" width="318" height="192" rx="8" fill="none" stroke="var(--accent-cobalt)" strokeWidth="1.4" strokeDasharray="5 3" />
    <text x="14" y="22" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">控制回路（低压直流）</text>
    {/* Load loop box */}
    <rect x="334" y="6" width="220" height="192" rx="8" fill="none" stroke="var(--accent-copper)" strokeWidth="1.4" strokeDasharray="5 3" />
    <text x="342" y="22" fontSize="10" fontWeight="700" fill="var(--accent-copper)">负载回路（与控制回路隔离）</text>

    {/* MCU pin -> Rb -> NPN */}
    <rect x="16" y="128" width="70" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="51" y="147" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">MCU D7 5V</text>
    <line x1="86" y1="143" x2="104" y2="143" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="104" y="134" width="44" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="126" y="147" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">1.8kΩ</text>
    <line x1="148" y1="143" x2="176" y2="143" stroke="var(--svg-wire)" strokeWidth="1.8" />
    {/* NPN */}
    <circle cx="192" cy="143" r="17" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <line x1="185" y1="132" x2="185" y2="154" stroke="var(--svg-wire)" strokeWidth="2.4" />
    <line x1="176" y1="143" x2="185" y2="143" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="185" y1="137" x2="200" y2="126" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="185" y1="149" x2="200" y2="160" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <polygon points="195,153 200,160 192,159" fill="var(--svg-wire)" />
    <text x="214" y="160" fontSize="9" className="font-mono-tech" fill="var(--accent-emerald)">NPN</text>
    <line x1="200" y1="160" x2="200" y2="172" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <Gnd x={200} y={172} />

    {/* Coil from +12V to collector */}
    <text x="200" y="40" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+12V</text>
    <line x1="200" y1="44" x2="200" y2="58" stroke="var(--accent-red)" strokeWidth="1.8" />
    <rect x="184" y="58" width="32" height="46" rx="3" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="200" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-cobalt)">线圈</text>
    <text x="200" y="92" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">160Ω</text>
    <line x1="200" y1="104" x2="200" y2="126" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="152" y="84" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-cobalt)">K1</text>
    <text x="152" y="98" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-secondary)">75mA</text>

    {/* Flyback diode: cathode to +12V */}
    <line x1="200" y1="52" x2="262" y2="52" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <line x1="200" y1="114" x2="262" y2="114" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <line x1="262" y1="52" x2="262" y2="70" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <line x1="252" y1="70" x2="272" y2="70" stroke="var(--accent-copper)" strokeWidth="2.4" />
    <polygon points="252,92 272,92 262,70" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <line x1="262" y1="92" x2="262" y2="114" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="278" y="80" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">1N4004</text>
    <text x="278" y="93" fontSize="8.5" fill="var(--text-muted)">阴极朝+12V</text>

    {/* Contacts COM / NO / NC */}
    <line x1="324" y1="81" x2="334" y2="81" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="2 3" />
    <text x="356" y="112" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">COM</text>
    <Term x={370} y={96} color="var(--accent-cobalt)" />
    <line x1="372" y1="94" x2="414" y2="66" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
    <Term x={420} y={62} color="var(--accent-copper)" />
    <Term x={420} y={124} color="var(--accent-copper)" />
    <text x="414" y="52" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">NC</text>
    <text x="414" y="144" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">NO</text>
    {/* Lamps */}
    {[{ y: 62, lbl: '灯 A（常亮）' }, { y: 124, lbl: '灯 B（吸合亮）' }].map((l) => (
      <g key={l.y}>
        <line x1="423" y1={l.y} x2="470" y2={l.y} stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="484" cy={l.y} r="13" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <line x1="475" y1={l.y - 9} x2="493" y2={l.y + 9} stroke="var(--accent-emerald)" strokeWidth="1.4" />
        <line x1="475" y1={l.y + 9} x2="493" y2={l.y - 9} stroke="var(--accent-emerald)" strokeWidth="1.4" />
        <text x="484" y={l.y + 26} textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">{l.lbl}</text>
      </g>
    ))}
    <line x1="370" y1="96" x2="350" y2="96" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="350" y1="96" x2="350" y2="176" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="356" y="180" fontSize="9" className="font-mono-tech" fill="var(--accent-red)">负载电源 +</text>
  </svg>
);

/* ---------------- Ch.03 · JFET 自偏置 ---------------- */
export const JfetSelfBiasSvg: React.FC = () => (
  <svg viewBox="0 0 460 190" className="w-full max-w-[480px] mx-auto h-auto">
    <text x="150" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">V_DD = +18V</text>
    <line x1="150" y1="22" x2="150" y2="34" stroke="var(--accent-red)" strokeWidth="1.8" />
    <rect x="136" y="34" width="28" height="26" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="178" y="51" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">R_D（负载）</text>
    <line x1="150" y1="60" x2="150" y2="76" stroke="var(--svg-wire)" strokeWidth="1.8" />
    {/* JFET symbol */}
    <line x1="150" y1="76" x2="150" y2="86" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="140" y1="86" x2="140" y2="120" stroke="var(--svg-wire)" strokeWidth="2.6" />
    <line x1="140" y1="86" x2="150" y2="86" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="140" y1="120" x2="150" y2="120" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="150" y1="120" x2="150" y2="132" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="104" y1="110" x2="140" y2="110" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <polygon points="132,106 140,110 132,114" fill="var(--svg-wire)" />
    <text x="160" y="84" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">D</text>
    <text x="160" y="126" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">S</text>
    <text x="100" y="104" textAnchor="end" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">G</text>
    <text x="178" y="104" fontSize="9" className="font-mono-tech" fill="var(--accent-emerald)">n 沟道 JFET</text>
    {/* Gate to ground via RG */}
    <line x1="104" y1="110" x2="80" y2="110" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="80" y1="110" x2="80" y2="130" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="68" y="130" width="24" height="26" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="62" y="147" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">R_G 1M</text>
    <line x1="80" y1="156" x2="80" y2="164" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <Gnd x={80} y={164} />
    {/* RS */}
    <rect x="136" y="132" width="28" height="26" rx="3" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="172" y="149" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">R_S 1kΩ</text>
    <line x1="150" y1="158" x2="150" y2="164" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <Gnd x={150} y={164} />
    {/* Result box */}
    <rect x="268" y="40" width="182" height="110" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
    <text x="359" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">自偏置工作点</text>
    <text x="280" y="80" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">I_DSS = 8mA</text>
    <text x="280" y="96" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">V_GS(off) = −4V</text>
    <text x="280" y="116" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">V_GS = −I_D·R_S = −2V</text>
    <text x="280" y="134" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">I_D = 2.0 mA</text>
  </svg>
);

/* ---------------- Ch.04 · 超声测距时序 ---------------- */
export const UltrasonicTimingSvg: React.FC = () => (
  <svg viewBox="0 0 500 150" className="w-full max-w-[520px] mx-auto h-auto">
    <text x="12" y="36" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">TRIG</text>
    <polyline points="60,44 80,44 80,22 92,22 92,44 470,44" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="86" y="16" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">10µs 触发</text>

    <text x="12" y="74" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">声波</text>
    {[100, 108, 116, 124, 132, 140].map((x) => (
      <line key={x} x1={x} y1="62" x2={x} y2="78" stroke="var(--accent-copper)" strokeWidth="1.6" />
    ))}
    <text x="150" y="74" fontSize="8.5" fill="var(--text-muted)">发出 8 个 40kHz 脉冲 → 撞到物体 → 返回</text>

    <text x="12" y="118" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">ECHO</text>
    <polyline points="60,126 146,126 146,100 400,100 400,126 470,126" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <line x1="146" y1="140" x2="400" y2="140" stroke="var(--text-muted)" strokeWidth="1.2" />
    <polygon points="146,140 154,136 154,144" fill="var(--text-muted)" />
    <polygon points="400,140 392,136 392,144" fill="var(--text-muted)" />
    <text x="273" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      高电平宽度 t = 往返时间 = 10 ms
    </text>
    <text x="273" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      d = 340 × 0.010 ÷ 2 = 1.70 m
    </text>
  </svg>
);

/* ---------------- Ch.06 · 电池串并联 ---------------- */
const Cell: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke="var(--svg-wire)" strokeWidth="2.6" />
    <line x1={x + 8} y1={y - 6} x2={x + 8} y2={y + 6} stroke="var(--svg-wire)" strokeWidth="2" />
    <text x={x - 3} y={y - 15} fontSize="9" fontWeight="700" fill="var(--accent-red)">+</text>
  </g>
);

export const BatterySeriesParallelSvg: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full h-auto">
    <rect x="6" y="6" width="256" height="138" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
    <text x="134" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-cobalt)">串联：电压相加，容量不变</text>
    <line x1="30" y1="74" x2="58" y2="74" stroke="var(--svg-wire)" strokeWidth="1.8" />
    {[60, 120, 180].map((x) => (
      <g key={x}>
        <Cell x={x} y={74} />
        <line x1={x + 8} y1="74" x2={x + 60} y2="74" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x={x + 4} y="104" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">1.5V</text>
      </g>
    ))}
    <text x="134" y="128" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      总计 4.5V · 2000mAh
    </text>

    <rect x="278" y="6" width="256" height="138" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.4" />
    <text x="406" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-emerald)">并联：电压不变，容量相加</text>
    <line x1="320" y1="40" x2="320" y2="116" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="410" y1="40" x2="410" y2="116" stroke="var(--svg-wire)" strokeWidth="1.8" />
    {[46, 76, 106].map((y) => (
      <g key={y}>
        <line x1="320" y1={y} x2="360" y2={y} stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="360" y1={y - 9} x2="360" y2={y + 9} stroke="var(--svg-wire)" strokeWidth="2.4" />
        <line x1="368" y1={y - 5} x2="368" y2={y + 5} stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="368" y1={y} x2="410" y2={y} stroke="var(--svg-wire)" strokeWidth="1.6" />
      </g>
    ))}
    <text x="470" y="70" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">1.5V</text>
    <text x="470" y="88" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">6000mAh</text>
    <text x="406" y="134" textAnchor="middle" fontSize="8.5" fill="var(--accent-red)">⚠ 只能并联同型号、同电量的电池</text>
  </svg>
);

/* ---------------- Ch.06 · 保险丝位置正误 ---------------- */
export const FusePlacementSvg: React.FC = () => (
  <svg viewBox="0 0 540 150" className="w-full h-auto">
    {[
      { x: 6, ok: true, title: '✅ 正确：保险丝串在火线 L 入口', note: '熔断后设备内部不再带电' },
      { x: 278, ok: false, title: '❌ 错误：保险丝装在零线 N 上', note: '熔断后设备内部仍带 220V！' },
    ].map((p) => {
      const c = p.ok ? 'var(--accent-emerald)' : 'var(--accent-red)';
      const fx = p.x + 70;
      const fy = p.ok ? 52 : 108;
      return (
        <g key={p.x}>
          <rect x={p.x} y="6" width="256" height="138" rx="8" fill="var(--bg-surface)" stroke={c} strokeWidth="1.5" />
          <text x={p.x + 128} y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill={c}>{p.title}</text>
          <text x={p.x + 14} y="56" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">L</text>
          <text x={p.x + 14} y="112" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">N</text>
          <line x1={p.x + 26} y1="52" x2={p.x + 180} y2="52" stroke="var(--accent-red)" strokeWidth="1.8" />
          <line x1={p.x + 26} y1="108" x2={p.x + 180} y2="108" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
          {/* Fuse */}
          <rect x={fx} y={fy - 7} width="34" height="14" rx="2" fill="var(--bg-canvas)" stroke={c} strokeWidth="1.8" />
          <line x1={fx + 3} y1={fy} x2={fx + 31} y2={fy} stroke={c} strokeWidth="1.2" />
          <text x={fx + 17} y={fy - 11} textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill={c}>F1</text>
          {/* Switch on L */}
          <text x={p.x + 132} y="44" textAnchor="middle" fontSize="8" fill="var(--text-muted)">开关</text>
          {/* Device box */}
          <rect x={p.x + 180} y="40" width="62" height="80" rx="5" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <text x={p.x + 211} y="76" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-primary)">设备</text>
          <text x={p.x + 211} y="90" textAnchor="middle" fontSize="8" fill="var(--text-muted)">变压器初级</text>
          <text x={p.x + 104} y="134" textAnchor="middle" fontSize="8.5" fill={c}>{p.note}</text>
        </g>
      );
    })}
  </svg>
);

/* ---------------- Ch.07 · 数码管共阳 vs 共阴 ---------------- */
const SevenSeg: React.FC<{ x: number; y: number; lit: string[]; color: string }> = ({ x, y, lit, color }) => {
  const seg = (id: string, d: string) => (
    <path key={id} d={d} fill={lit.includes(id) ? color : 'var(--bg-canvas)'} stroke="var(--border-strong)" strokeWidth="0.8" />
  );
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="-6" y="-6" width="54" height="86" rx="5" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
      {seg('a', 'M8,0 L36,0 L32,5 L12,5 Z')}
      {seg('b', 'M37,2 L41,6 L39,34 L35,30 Z')}
      {seg('c', 'M35,44 L39,40 L37,68 L33,72 Z')}
      {seg('d', 'M8,74 L32,74 L36,79 L4,79 Z')}
      {seg('e', 'M5,40 L9,44 L7,72 L3,68 Z')}
      {seg('f', 'M7,6 L11,2 L9,30 L5,34 Z')}
      {seg('g', 'M9,35 L33,35 L36,37 L33,40 L9,40 L6,37 Z')}
    </g>
  );
};

export const SevenSegmentCommonSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">数码管共阳 vs 共阴：公共端接哪、段脚给什么电平？（Scherz 12.11.1）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 560 170" className="w-full h-auto">
        {[
          { x: 6, title: '共阳（Common Anode）', com: '公共端 → +5V', rule: '段脚拉低 (0V) 才亮', drv: '配 74LS47（低有效输出）', c: 'var(--accent-copper)' },
          { x: 286, title: '共阴（Common Cathode）', com: '公共端 → GND', rule: '段脚给高 (5V) 才亮', drv: '配 74HC4511（高有效输出）', c: 'var(--accent-cobalt)' },
        ].map((p) => (
          <g key={p.x}>
            <rect x={p.x} y="6" width="268" height="158" rx="8" fill="var(--bg-surface)" stroke={p.c} strokeWidth="1.5" />
            <text x={p.x + 134} y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={p.c}>{p.title}</text>
            <SevenSeg x={p.x + 26} y={44} lit={['a', 'b', 'g', 'e', 'd']} color={p.c} />
            <text x={p.x + 92} y="62" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">{p.com}</text>
            <text x={p.x + 92} y="84" fontSize="9.5" fill="var(--text-secondary)">{p.rule}</text>
            <text x={p.x + 92} y="106" fontSize="9.5" fill="var(--text-secondary)">{p.drv}</text>
            <text x={p.x + 92} y="128" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">示例显示“2”：a b g e d 亮</text>
            <text x={p.x + 92} y="146" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">每段各串 1 颗限流电阻</text>
          </g>
        ))}
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.09 · ATmega328P 脱板最小系统 ---------------- */
export const Atmega328MinimalSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">把 Arduino “脱板”：ATmega328P 最小系统原理图（Scherz 13.4，元件值为常用推荐值）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 620 250" className="w-full h-auto">
        {/* 7805 */}
        <text x="14" y="40" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">DC 7–12V</text>
        <line x1="14" y1="48" x2="70" y2="48" stroke="var(--accent-red)" strokeWidth="1.8" />
        <rect x="70" y="32" width="64" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        <text x="102" y="53" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">7805</text>
        <line x1="102" y1="66" x2="102" y2="80" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <Gnd x={102} y={80} />
        <line x1="134" y1="48" x2="250" y2="48" stroke="var(--accent-emerald)" strokeWidth="2" />
        <text x="150" y="40" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">+5V</text>
        {/* decoupling 100nF */}
        <line x1="190" y1="48" x2="190" y2="66" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="180" y1="66" x2="200" y2="66" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="180" y1="71" x2="200" y2="71" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="190" y1="71" x2="190" y2="80" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <Gnd x={190} y={80} />
        <text x="204" y="72" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">100nF</text>

        {/* MCU */}
        <rect x="250" y="30" width="150" height="196" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
        <text x="325" y="128" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">ATmega328P</text>
        <text x="325" y="144" textAnchor="middle" fontSize="9" fill="var(--text-muted)">DIP-28 · 16MHz</text>
        {[
          { y: 48, l: 'VCC 7 / AVCC 20' },
          { y: 80, l: 'RESET 1' },
          { y: 160, l: 'XTAL1 9' },
          { y: 190, l: 'XTAL2 10' },
          { y: 214, l: 'GND 8 / 22' },
        ].map((p) => (
          <text key={p.y} x="256" y={p.y + 3} fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">{p.l}</text>
        ))}
        <text x="394" y="64" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">D13 / PB5 19</text>
        <text x="394" y="100" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">TX 3 · RX 2</text>
        <text x="394" y="186" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">MISO/MOSI/SCK</text>

        {/* RESET pullup */}
        <line x1="250" y1="80" x2="226" y2="80" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="226" y1="48" x2="226" y2="56" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <rect x="216" y="56" width="20" height="20" rx="2" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <line x1="226" y1="76" x2="226" y2="80" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="214" y="100" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">10k 上拉</text>
        <text x="214" y="112" textAnchor="end" fontSize="8" fill="var(--text-muted)">（不能直连 VCC）</text>

        {/* Crystal + 22pF */}
        <line x1="250" y1="160" x2="200" y2="160" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="250" y1="190" x2="200" y2="190" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <rect x="192" y="166" width="16" height="18" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <line x1="200" y1="160" x2="200" y2="166" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="200" y1="184" x2="200" y2="190" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="186" y="178" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">16MHz</text>
        {[160, 190].map((y) => (
          <g key={y}>
            <line x1="200" y1={y} x2="150" y2={y} stroke="var(--svg-wire)" strokeWidth="1.4" />
            <line x1="150" y1={y} x2="150" y2={y + 4} stroke="var(--svg-wire)" strokeWidth="1.4" />
          </g>
        ))}
        <line x1="142" y1="164" x2="158" y2="164" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="142" y1="194" x2="158" y2="194" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="136" y="168" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">22pF</text>
        <text x="136" y="198" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">22pF</text>
        <text x="150" y="220" textAnchor="middle" fontSize="8" fill="var(--text-muted)">（另一端均接 GND）</text>

        {/* LED on D13 */}
        <line x1="400" y1="61" x2="440" y2="61" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <rect x="440" y="53" width="40" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="460" y="64" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">220Ω</text>
        <line x1="480" y1="61" x2="500" y2="61" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <polygon points="500,53 500,69 514,61" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.6" />
        <line x1="514" y1="53" x2="514" y2="69" stroke="var(--accent-red)" strokeWidth="2" />
        <line x1="514" y1="61" x2="530" y2="61" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <Gnd x={530} y={61} />
        <text x="485" y="45" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">LED ≈13.6mA</text>

        {/* Serial / ICSP */}
        <line x1="400" y1="97" x2="450" y2="97" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <rect x="450" y="86" width="150" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <text x="525" y="102" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">USB-串口（下载 / 调试）</text>
        <line x1="400" y1="183" x2="450" y2="183" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <rect x="450" y="170" width="150" height="26" rx="4" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="525" y="187" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">6 针 ICSP（烧 bootloader）</text>
      </svg>
    </div>
  </div>
);

/* ---------------- Ch.10 · 原理图画法规范 ---------------- */
export const SchematicConventionSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">原理图画法规范速览：信号流向、连接点与标题栏（Scherz 7.2.1）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 620 220" className="w-full h-auto">
        <rect x="4" y="4" width="612" height="212" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
        {/* Rails */}
        <line x1="30" y1="30" x2="430" y2="30" stroke="var(--accent-red)" strokeWidth="1.8" />
        <text x="34" y="24" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+VCC（正电源在上）</text>
        <line x1="30" y1="176" x2="430" y2="176" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="34" y="192" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-muted)">GND（地在下）</text>

        {/* Input left */}
        <text x="20" y="108" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">IN →</text>
        <line x1="48" y1="104" x2="80" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="80" y="96" width="40" height="16" rx="2" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="100" y="92" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">R1 100k</text>
        <line x1="120" y1="104" x2="190" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
        {/* T junction with dot */}
        <circle cx="150" cy="104" r="4" fill="var(--accent-emerald)" />
        <line x1="150" y1="104" x2="150" y2="138" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="140" y1="138" x2="160" y2="138" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="140" y1="143" x2="160" y2="143" stroke="var(--svg-wire)" strokeWidth="2" />
        <line x1="150" y1="143" x2="150" y2="176" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="164" y="144" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">C1 0.1µF</text>
        <text x="156" y="124" fontSize="8" fill="var(--accent-emerald)">T 形相连 → 画圆点</text>

        {/* Crossing without dot */}
        <line x1="240" y1="50" x2="240" y2="160" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <text x="246" y="60" fontSize="8" fill="var(--accent-copper)">交叉不相连 → 不画点</text>

        {/* Op-amp U1 with pin numbers outside */}
        <polygon points="270,80 270,128 322,104" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="278" y="98" fontSize="9" fontWeight="700" fill="var(--svg-wire)">+</text>
        <text x="279" y="120" fontSize="9" fontWeight="700" fill="var(--svg-wire)">−</text>
        <text x="282" y="140" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">U1 741</text>
        <text x="262" y="92" textAnchor="end" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">3</text>
        <text x="262" y="124" textAnchor="end" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">2</text>
        <text x="328" y="98" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">6</text>
        <line x1="190" y1="104" x2="190" y2="94" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="190" y1="94" x2="270" y2="94" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="322" y1="104" x2="400" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="404" y="108" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">→ OUT</text>
        <text x="300" y="166" textAnchor="middle" fontSize="8" fill="var(--text-muted)">引脚号写在符号外，型号写在符号旁</text>

        {/* Title block */}
        <rect x="448" y="128" width="160" height="80" fill="var(--bg-canvas)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <line x1="448" y1="148" x2="608" y2="148" stroke="var(--border-hairline)" />
        <line x1="448" y1="168" x2="608" y2="168" stroke="var(--border-hairline)" />
        <line x1="448" y1="188" x2="608" y2="188" stroke="var(--border-hairline)" />
        <text x="454" y="142" fontSize="8.5" fontWeight="700" fill="var(--text-primary)">标题：前置放大器</text>
        <text x="454" y="162" fontSize="8.5" fill="var(--text-secondary)">设计：张三 · 2026-12-16</text>
        <text x="454" y="182" fontSize="8.5" fill="var(--text-secondary)">版本：Rev B · 第 1/1 页</text>
        <text x="454" y="202" fontSize="8.5" fill="var(--text-muted)">修订：R1 47k → 100k</text>
        <text x="528" y="120" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-copper)">标题栏（右下角）</text>
      </svg>
    </div>
  </div>
);
