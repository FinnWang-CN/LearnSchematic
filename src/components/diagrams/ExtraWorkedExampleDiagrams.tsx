import React from 'react';

export const Ex24LcResonanceSvg: React.FC = () => (
  <svg viewBox="0 0 470 135" className="w-full max-w-[490px] mx-auto h-auto">
    <text x="14" y="54" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      电源开关输出
    </text>
    <line x1="88" y1="50" x2="118" y2="50" stroke="var(--accent-red)" strokeWidth="2.2" />

    {/* Inductor 10uH */}
    <path
      d="M 118 50 Q 128 32 138 50 Q 148 32 158 50 Q 168 32 178 50 Q 188 32 198 50"
      fill="none"
      stroke="var(--accent-copper)"
      strokeWidth="2.6"
    />
    <text x="158" y="25" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      L = 10µH (Isat ≥ 3A)
    </text>

    <line x1="198" y1="50" x2="310" y2="50" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="255" cy="50" r="4" fill="var(--accent-cobalt)" />

    {/* C 100nF */}
    <line x1="255" y1="50" x2="255" y2="76" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="239" y1="76" x2="271" y2="76" stroke="var(--accent-cobalt)" strokeWidth="2.6" />
    <line x1="239" y1="84" x2="271" y2="84" stroke="var(--accent-cobalt)" strokeWidth="2.6" />
    <line x1="255" y1="84" x2="255" y2="108" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="241" y1="108" x2="269" y2="108" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="278" y="84" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      C = 100nF
    </text>

    {/* Result badge */}
    <rect x="310" y="20" width="148" height="72" rx="7" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="384" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      f0 ≈ 159.2 kHz
    </text>
    <text x="384" y="61" textAnchor="middle" fontSize="9.5" fill="var(--accent-emerald)">
      ✓ 峰值 2.2A &lt; Isat 3A
    </text>
    <text x="384" y="79" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
      (绝不能让磁芯饱和!)
    </text>
  </svg>
);

export const Ex33HighSidePmosSvg: React.FC = () => (
  <svg viewBox="0 0 540 155" className="w-full h-auto">
    {/* Left: Wrong direct MCU to 12V P-MOS */}
    <rect x="8" y="8" width="236" height="138" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.6" />
    <text x="126" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">
      ❌ 错：3.3V MCU 直连 12V P-MOS 栅极
    </text>
    <text x="176" y="44" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      S = +12V
    </text>
    <rect x="142" y="50" width="68" height="36" rx="4" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.8" />
    <text x="176" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-red)">P-MOS 常通!</text>
    <rect x="18" y="68" width="76" height="32" rx="4" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="56" y="88" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">MCU 3.3V</text>
    <line x1="94" y1="84" x2="142" y2="68" stroke="var(--accent-red)" strokeWidth="2" />
    <text x="126" y="114" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      VGS = 3.3 - 12 = -8.7V
    </text>
    <text x="126" y="130" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
      灯带永远关不断！(加 12V 上拉又会倒灌 MCU)
    </text>

    {/* Right: Fixed with NPN */}
    <rect x="256" y="8" width="276" height="138" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
    <text x="394" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
      ✅ 对：加 1 颗 NPN 电平隔离 + 10k 上拉
    </text>
    <text x="458" y="44" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      +12V (S)
    </text>
    <rect x="424" y="50" width="74" height="34" rx="4" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="461" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">P-MOS 负载</text>
    {/* 10k pullup to 12V */}
    <rect x="372" y="38" width="28" height="22" rx="2" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.5" />
    <text x="386" y="52" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-primary)">10k</text>
    <line x1="386" y1="60" x2="386" y2="70" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="386" y1="70" x2="424" y2="70" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <circle cx="386" cy="70" r="3" fill="var(--accent-cobalt)" />

    {/* NPN pulling gate to GND */}
    <circle cx="386" cy="104" r="14" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="386" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">NPN</text>
    <line x1="386" y1="70" x2="386" y2="90" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="386" y1="118" x2="386" y2="134" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="374" y1="134" x2="398" y2="134" stroke="var(--svg-wire)" strokeWidth="1.8" />

    <rect x="266" y="88" width="60" height="30" rx="4" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.5" />
    <text x="296" y="106" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">MCU 3.3V</text>
    <line x1="326" y1="104" x2="372" y2="104" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="348" y="98" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">1kΩ</text>
    <text x="466" y="114" textAnchor="middle" fontSize="8.5" fill="var(--accent-emerald)">MCU=0V → G=12V 关断</text>
    <text x="466" y="128" textAnchor="middle" fontSize="8.5" fill="var(--accent-emerald)">MCU=3.3V → G=0V 导通</text>
  </svg>
);

export const Ex42LdrDividerSvg: React.FC = () => (
  <svg viewBox="0 0 470 145" className="w-full max-w-[490px] mx-auto h-auto">
    <text x="95" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      +5.0V
    </text>
    <line x1="95" y1="26" x2="95" y2="38" stroke="var(--accent-red)" strokeWidth="2.2" />
    <rect x="72" y="38" width="46" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="95" y="57" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      10kΩ
    </text>

    <line x1="95" y1="68" x2="95" y2="90" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <circle cx="95" cy="79" r="4.5" fill="var(--accent-cobalt)" />
    <line x1="95" y1="79" x2="215" y2="79" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
    <text x="155" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      Vout → ADC
    </text>

    {/* LDR lower */}
    <circle cx="95" cy="107" r="17" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2" />
    <text x="95" y="111" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      LDR
    </text>
    <line x1="95" y1="124" x2="95" y2="136" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="81" y1="136" x2="109" y2="136" stroke="var(--svg-wire)" strokeWidth="2" />

    {/* Two readout badges */}
    <rect x="215" y="24" width="242" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
    <text x="336" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
      ☀️ 白天强光 (LDR = 1kΩ)
    </text>
    <text x="336" y="58" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
      Vout = 5 × 1/(10+1) = 0.45 V (不亮灯)
    </text>

    <rect x="215" y="80" width="242" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
    <text x="336" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
      🌙 黑夜无光 (LDR = 100kΩ)
    </text>
    <text x="336" y="114" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
      Vout = 5 × 100/(10+100) = 4.55 V (开灯!)
    </text>
  </svg>
);

export const Ex44WheatstoneCalcSvg: React.FC = () => (
  <svg viewBox="0 0 490 155" className="w-full max-w-[510px] mx-auto h-auto">
    <text x="165" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      +5.00V 激励电压
    </text>
    <circle cx="165" cy="24" r="3.5" fill="var(--accent-red)" />
    <line x1="165" y1="24" x2="75" y2="74" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="165" y1="24" x2="255" y2="74" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="75" y1="74" x2="165" y2="124" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="255" y1="74" x2="165" y2="124" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="165" cy="124" r="3.5" fill="var(--svg-wire)" />
    <line x1="165" y1="124" x2="165" y2="138" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="151" y1="138" x2="179" y2="138" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="186" y="141" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">GND</text>

    {/* Resistor labels */}
    <rect x="92" y="38" width="38" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" />
    <text x="111" y="50" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>

    <rect x="200" y="38" width="38" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" />
    <text x="219" y="50" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>

    <rect x="92" y="92" width="38" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" />
    <text x="111" y="104" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>

    <rect x="192" y="92" width="56" height="18" rx="3" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" />
    <text x="220" y="104" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      Rx=1010Ω
    </text>

    {/* VA & VB nodes */}
    <circle cx="75" cy="74" r="4.5" fill="var(--accent-cobalt)" />
    <text x="66" y="77" textAnchor="end" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      VA=2.500V
    </text>
    <circle cx="255" cy="74" r="4.5" fill="var(--accent-copper)" />
    <text x="266" y="77" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      VB=2.5124V
    </text>

    {/* Diff readout */}
    <rect x="332" y="42" width="146" height="66" rx="7" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="405" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
      桥臂差分输出
    </text>
    <text x="405" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      ΔV = +12.4 mV
    </text>
    <text x="405" y="97" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
      进仪表运放 ×100 → 1.24V
    </text>
  </svg>
);

export const Ex52VirtualGndAmpSvg: React.FC = () => (
  <svg viewBox="0 0 510 155" className="w-full max-w-[530px] mx-auto h-auto">
    {/* Virtual ground divider */}
    <text x="46" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+5V</text>
    <line x1="46" y1="24" x2="46" y2="34" stroke="var(--accent-red)" strokeWidth="1.8" />
    <rect x="32" y="34" width="28" height="20" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" />
    <text x="46" y="47" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-primary)">10k</text>
    <line x1="46" y1="54" x2="46" y2="70" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <circle cx="46" cy="62" r="3.5" fill="var(--accent-cobalt)" />
    <rect x="32" y="70" width="28" height="20" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" />
    <text x="46" y="83" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-primary)">10k</text>
    <line x1="46" y1="90" x2="46" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="34" y1="104" x2="58" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="46" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-cobalt)">2.5V 虚拟地</text>

    {/* To OpAmp + */}
    <line x1="46" y1="62" x2="210" y2="62" stroke="var(--accent-cobalt)" strokeWidth="2" />

    {/* Audio AC input into - */}
    <text x="14" y="142" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">±50mV AC</text>
    <line x1="72" y1="138" x2="96" y2="138" stroke="var(--accent-copper)" strokeWidth="2" />
    <line x1="96" y1="126" x2="96" y2="150" stroke="var(--accent-copper)" strokeWidth="2.4" />
    <line x1="103" y1="126" x2="103" y2="150" stroke="var(--accent-copper)" strokeWidth="2.4" />
    <text x="100" y="120" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-copper)">1µF 隔直</text>
    <line x1="103" y1="138" x2="128" y2="138" stroke="var(--svg-wire)" strokeWidth="2" />
    <rect x="128" y="128" width="40" height="20" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" />
    <text x="148" y="141" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>
    <polyline points="168,138 186,138 186,92 210,92" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="186" cy="92" r="3.5" fill="var(--accent-copper)" />

    {/* OpAmp */}
    <polygon points="210,44 210,110 282,77" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
    <text x="218" y="66" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">+</text>
    <text x="218" y="96" fontSize="11" fontWeight="700" fill="var(--accent-copper)">−</text>
    <text x="242" y="34" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">单电源 +5V / 0V</text>

    {/* Rf 20k feedback */}
    <polyline points="186,92 186,120 315,120 315,77" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <rect x="228" y="109" width="46" height="22" rx="3" fill="var(--bg-surface)" stroke="var(--accent-copper)" />
    <text x="251" y="123" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">Rf 20k</text>

    {/* Output */}
    <line x1="282" y1="77" x2="345" y2="77" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="315" cy="77" r="3.5" fill="var(--accent-copper)" />
    <rect x="345" y="42" width="154" height="68" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="422" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">完整不削顶输出</text>
    <text x="422" y="80" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">1.5V ~ 3.5V</text>
    <text x="422" y="98" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">(以 2.5V 为中心摆动)</text>
  </svg>
);

export const Ex62Lm317AdjSvg: React.FC = () => (
  <svg viewBox="0 0 470 148" className="w-full max-w-[490px] mx-auto h-auto">
    <text x="16" y="48" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">Vin=5~12V</text>
    <line x1="84" y1="44" x2="145" y2="44" stroke="var(--accent-red)" strokeWidth="2.2" />
    <circle cx="115" cy="44" r="3" fill="var(--svg-wire)" />
    <line x1="115" y1="44" x2="115" y2="96" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="98" y="76" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">100nF</text>
    <line x1="103" y1="96" x2="127" y2="96" stroke="var(--svg-wire)" strokeWidth="1.6" />

    {/* LM317 */}
    <rect x="145" y="24" width="120" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="205" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">LM317</text>
    <text x="152" y="68" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">IN</text>
    <text x="258" y="68" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">OUT</text>
    <text x="205" y="76" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">ADJ</text>

    {/* OUT */}
    <line x1="265" y1="44" x2="365" y2="44" stroke="var(--accent-emerald)" strokeWidth="2.4" />
    <circle cx="315" cy="44" r="4" fill="var(--accent-emerald)" />
    <text x="372" y="48" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      Vout = 3.28V
    </text>

    {/* R1 = 240 between OUT and ADJ */}
    <line x1="315" y1="44" x2="315" y2="62" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="291" y="62" width="48" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="315" y="78" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      R1 240Ω
    </text>
    <line x1="315" y1="86" x2="315" y2="96" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <polyline points="205,82 205,96 315,96" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <circle cx="315" cy="96" r="3.5" fill="var(--accent-copper)" />
    <text x="260" y="110" textAnchor="middle" fontSize="8" fill="var(--accent-copper)">恒定 1.25V 压差</text>

    {/* R2 = 390 to GND */}
    <rect x="291" y="106" width="48" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="315" y="122" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R2 390Ω
    </text>
    <line x1="315" y1="96" x2="315" y2="106" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="315" y1="130" x2="315" y2="142" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="301" y1="142" x2="329" y2="142" stroke="var(--svg-wire)" strokeWidth="1.8" />
  </svg>
);

export const Ex71Decoder138Svg: React.FC = () => (
  <svg viewBox="0 0 490 148" className="w-full max-w-[510px] mx-auto h-auto">
    <rect x="14" y="28" width="96" height="90" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="62" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">MCU (仅3脚)</text>
    <text x="62" y="68" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">A2 = 1</text>
    <text x="62" y="86" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">A1 = 0</text>
    <text x="62" y="104" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">A0 = 1</text>

    <line x1="110" y1="64" x2="176" y2="64" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <line x1="110" y1="82" x2="176" y2="82" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="110" y1="100" x2="176" y2="100" stroke="var(--accent-cobalt)" strokeWidth="1.8" />

    <rect x="176" y="18" width="110" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
    <text x="231" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      74HC138
    </text>
    <text x="231" y="66" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">3线变8路片选</text>
    <text x="231" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      (101)₂ = 5
    </text>
    <text x="231" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">低电平有效</text>

    {/* 8 outputs */}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const y = 20 + i * 15;
      const selected = i === 5;
      return (
        <g key={i}>
          <line
            x1="286"
            y1={y}
            x2="345"
            y2={y}
            stroke={selected ? 'var(--accent-emerald)' : 'var(--border-strong)'}
            strokeWidth={selected ? 2.4 : 1.4}
          />
          <text
            x="352"
            y={y + 3.5}
            fontSize={selected ? 9.5 : 8.5}
            fontWeight={selected ? 700 : 400}
            className="font-mono-tech"
            fill={selected ? 'var(--accent-emerald)' : 'var(--text-muted)'}
          >
            {selected ? `Y5 = 0V ✅ 选中第6颗从机!` : `Y${i} = 3.3V (空闲)`}
          </text>
        </g>
      );
    })}
  </svg>
);

export const Ex73PwmDacSvg: React.FC = () => (
  <svg viewBox="0 0 490 132" className="w-full max-w-[510px] mx-auto h-auto">
    <rect x="10" y="22" width="122" height="62" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="71" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">MCU PWM (20kHz)</text>
    <polyline points="24,72 34,72 34,54 48,54 48,72 72,72 72,54 86,54 86,72 114,72" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="71" y="102" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">30% 占空比 (0~3.3V)</text>

    <line x1="132" y1="53" x2="168" y2="53" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <rect x="168" y="40" width="56" height="26" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="196" y="57" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">R 10kΩ</text>

    <line x1="224" y1="53" x2="318" y2="53" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="272" cy="53" r="4" fill="var(--accent-emerald)" />
    <line x1="272" y1="53" x2="272" y2="78" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="256" y1="78" x2="288" y2="78" stroke="var(--accent-cobalt)" strokeWidth="2.5" />
    <line x1="256" y1="86" x2="288" y2="86" stroke="var(--accent-cobalt)" strokeWidth="2.5" />
    <line x1="272" y1="86" x2="272" y2="106" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="258" y1="106" x2="286" y2="106" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="296" y="88" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">C 100nF</text>
    <text x="296" y="102" fontSize="8.5" fill="var(--text-muted)">fc=159Hz ≪ 20k</text>

    <rect x="318" y="24" width="160" height="58" rx="6" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="398" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">平滑直流输出</text>
    <text x="398" y="65" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">V_dc = 0.99 V</text>
  </svg>
);

export const Ex83UartLevelShiftSvg: React.FC = () => (
  <svg viewBox="0 0 510 142" className="w-full h-auto">
    {/* 5V Arduino TX -> Divider -> 3.3V ESP32 RX */}
    <rect x="12" y="18" width="110" height="44" rx="5" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="67" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">5V Arduino</text>
    <text x="67" y="52" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">TX (输出 5.0V)</text>

    <line x1="122" y1="40" x2="162" y2="40" stroke="var(--accent-copper)" strokeWidth="2.2" />
    <rect x="162" y="28" width="54" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="189" y="44" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">R1 1.0k</text>

    <line x1="216" y1="40" x2="345" y2="40" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="268" cy="40" r="4" fill="var(--accent-emerald)" />
    <text x="305" y="31" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      3.33V 安全!
    </text>

    {/* R2 2.0k to GND */}
    <line x1="268" y1="40" x2="268" y2="56" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="242" y="56" width="52" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="268" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">R2 2.0k</text>
    <line x1="268" y1="80" x2="268" y2="94" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="254" y1="94" x2="282" y2="94" stroke="var(--svg-wire)" strokeWidth="1.8" />

    <rect x="345" y="18" width="152" height="44" rx="5" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="421" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">3.3V ESP32</text>
    <text x="421" y="52" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">RX (耐压 3.3V)</text>

    {/* Reverse direction: 3.3V TX -> 5V RX */}
    <line x1="345" y1="115" x2="122" y2="115" stroke="var(--accent-cobalt)" strokeWidth="2" strokeDasharray="5 3" />
    <polygon points="130,111 120,115 130,119" fill="var(--accent-cobalt)" />
    <text x="234" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-cobalt)">
      反向：3.3V TX 可直连 5V RX（绝大多数 5V 串口高电平门槛 ≤ 2.0~3.0V）
    </text>
  </svg>
);

export const Ex102ScopeProbe10xSvg: React.FC = () => (
  <svg viewBox="0 0 510 132" className="w-full max-w-[530px] mx-auto h-auto">
    <text x="14" y="60" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      被测节点 V_test
    </text>
    <line x1="104" y1="56" x2="132" y2="56" stroke="var(--accent-copper)" strokeWidth="2.2" />

    {/* Probe body */}
    <rect x="132" y="20" width="144" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="204" y="37" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">
      10X 探头内部
    </text>
    <rect x="160" y="46" width="88" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="204" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      9.0 MΩ // 微调电容
    </text>
    <text x="204" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
      (仅增加约 12pF 极小负载!)
    </text>

    {/* Cable to scope */}
    <line x1="276" y1="56" x2="325" y2="56" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="300" cy="56" r="4" fill="var(--accent-emerald)" />
    <text x="300" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      V_scope = V_test ÷ 10
    </text>

    {/* Scope BNC */}
    <rect x="325" y="20" width="170" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="410" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">
      示波器 BNC 输入口
    </text>
    <rect x="346" y="48" width="128" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <text x="410" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      1.0 MΩ // 15pF 到 GND
    </text>
    <text x="410" y="88" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">
      总输入阻抗 = 9M + 1M = 10MΩ!
    </text>
  </svg>
);
