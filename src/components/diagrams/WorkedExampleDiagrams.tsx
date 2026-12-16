import React from 'react';

export const Ex11OhmsBurnSvg: React.FC = () => (
  <svg viewBox="0 0 460 135" className="w-full max-w-[480px] mx-auto h-auto">
    {/* Loop */}
    <path d="M 75 50 L 75 26 L 205 26 L 205 42" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
    <path d="M 205 90 L 205 112 L 75 112 L 75 88" fill="none" stroke="var(--svg-wire)" strokeWidth="2.4" />

    {/* 12V Battery */}
    <line x1="58" y1="50" x2="92" y2="50" stroke="var(--svg-wire)" strokeWidth="3" />
    <line x1="66" y1="60" x2="84" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="58" y1="72" x2="92" y2="72" stroke="var(--svg-wire)" strokeWidth="3" />
    <line x1="66" y1="82" x2="84" y2="82" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="50" y="70" textAnchor="end" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      12V
    </text>

    {/* Current arrow */}
    <line x1="105" y1="16" x2="170" y2="16" stroke="var(--accent-copper)" strokeWidth="2" />
    <polygon points="168,12 178,16 168,20" fill="var(--accent-copper)" />
    <text x="140" y="12" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      I = 12V / 100Ω = 120mA
    </text>

    {/* Overheated 100 ohm resistor */}
    <rect
      x="184"
      y="42"
      width="42"
      height="48"
      rx="5"
      fill="var(--accent-red-soft)"
      stroke="var(--accent-red)"
      strokeWidth="2.4"
    />
    <text x="205" y="64" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      100Ω
    </text>
    <text x="205" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-red)">
      1/4W 冒烟!
    </text>

    {/* Power box */}
    <rect x="260" y="28" width="186" height="74" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.8" />
    <text x="272" y="50" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      实时发热功率：P = 1.44 W
    </text>
    <text x="272" y="69" fontSize="10" fill="var(--text-secondary)">
      1/4W (0.25W) 电阻仅几秒就会烧焦！
    </text>
    <text x="272" y="88" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
      ✓ 2倍余量选型：至少选 ≥ 3W 功率电阻
    </text>
  </svg>
);

export const Ex12MixedResistorsSvg: React.FC = () => (
  <svg viewBox="0 0 540 165" className="w-full h-auto">
    {/* Left: Original mixed network */}
    <rect x="8" y="8" width="248" height="148" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
    <text x="132" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
      原始混联电路
    </text>

    <text x="24" y="50" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      12V
    </text>
    <line x1="48" y1="46" x2="72" y2="46" stroke="var(--accent-red)" strokeWidth="2.2" />
    <rect x="72" y="34" width="44" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="94" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R1 2k
    </text>
    <line x1="116" y1="46" x2="188" y2="46" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <circle cx="144" cy="46" r="4" fill="var(--accent-cobalt)" />
    <text x="144" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      A (6V)
    </text>

    {/* Parallel R2=3k and R3=6k */}
    <line x1="144" y1="46" x2="144" y2="66" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="126" y="66" width="36" height="36" rx="3" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="144" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R2
    </text>
    <text x="144" y="96" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">
      3kΩ
    </text>
    <line x1="144" y1="102" x2="144" y2="128" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="116" y="88" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-emerald)">
      2mA
    </text>

    <line x1="188" y1="46" x2="188" y2="66" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="170" y="66" width="36" height="36" rx="3" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="188" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R3
    </text>
    <text x="188" y="96" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">
      6kΩ
    </text>
    <line x1="188" y1="102" x2="188" y2="128" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="212" y="88" fontSize="9" className="font-mono-tech" fill="var(--accent-copper)">
      1mA
    </text>

    <line x1="120" y1="128" x2="210" y2="128" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="166" y1="128" x2="166" y2="140" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="154" y1="140" x2="178" y2="140" stroke="var(--svg-wire)" strokeWidth="2" />

    {/* Arrow */}
    <line x1="262" y1="82" x2="294" y2="82" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
    <polygon points="292,77 302,82 292,87" fill="var(--accent-cobalt)" />
    <text x="281" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-cobalt)">
      剥洋葱
    </text>

    {/* Right: Equivalent series */}
    <rect x="308" y="8" width="224" height="148" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
    <text x="420" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
      化简成等效串联（总阻 4kΩ）
    </text>

    <text x="324" y="50" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      12V
    </text>
    <line x1="348" y1="46" x2="372" y2="46" stroke="var(--accent-red)" strokeWidth="2.2" />
    <rect x="372" y="34" width="46" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="395" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R1 2k
    </text>
    <line x1="418" y1="46" x2="462" y2="46" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <circle cx="462" cy="46" r="4" fill="var(--accent-cobalt)" />
    <text x="462" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      VA = 6.0V
    </text>

    <line x1="462" y1="46" x2="462" y2="66" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <rect x="436" y="66" width="52" height="38" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="462" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      R23
    </text>
    <text x="462" y="97" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">
      3k//6k=2k
    </text>
    <line x1="462" y1="104" x2="462" y2="128" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <line x1="448" y1="128" x2="476" y2="128" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="392" y="102" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      I_total = 3.0 mA
    </text>
  </svg>
);

export const Ex13LoadedDividerSvg: React.FC = () => (
  <svg viewBox="0 0 520 148" className="w-full h-auto">
    {/* Left: No load */}
    <rect x="10" y="8" width="225" height="132" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.5" />
    <text x="122" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-emerald)">
      空载：1kΩ + 1kΩ → Vout = 5.00V
    </text>
    <text x="58" y="46" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      10V
    </text>
    <line x1="74" y1="42" x2="108" y2="42" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="92" y="42" width="32" height="26" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="108" y="59" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>
    <line x1="108" y1="68" x2="108" y2="86" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="108" cy="77" r="4" fill="var(--accent-emerald)" />
    <line x1="108" y1="77" x2="164" y2="77" stroke="var(--accent-emerald)" strokeWidth="2" />
    <text x="170" y="81" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">5.00V</text>
    <rect x="92" y="86" width="32" height="26" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="108" y="103" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>
    <line x1="108" y1="112" x2="108" y2="124" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="96" y1="124" x2="120" y2="124" stroke="var(--svg-wire)" strokeWidth="2" />

    {/* Right: Loaded */}
    <rect x="255" y="8" width="255" height="132" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.5" />
    <text x="382" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-red)">
      接 1kΩ 负载后：暴跌至 3.33V (-33.3%!)
    </text>
    <text x="288" y="46" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      10V
    </text>
    <line x1="304" y1="42" x2="338" y2="42" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="322" y="42" width="32" height="26" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="338" y="59" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>
    <line x1="338" y1="68" x2="338" y2="86" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="338" cy="77" r="4" fill="var(--accent-red)" />
    <line x1="338" y1="77" x2="424" y2="77" stroke="var(--accent-red)" strokeWidth="2" />
    <text x="430" y="72" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">3.33V</text>

    {/* Parallel R2 + RL */}
    <rect x="314" y="82" width="128" height="40" rx="5" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeDasharray="4 2" />
    <rect x="322" y="86" width="32" height="26" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="338" y="103" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>
    <line x1="406" y1="77" x2="406" y2="86" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="386" y="86" width="40" height="26" rx="3" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.8" />
    <text x="406" y="103" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">RL 1k</text>
    <text x="456" y="104" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      并成 500Ω!
    </text>
  </svg>
);

export const Ex14AdcDividerSvg: React.FC = () => (
  <svg viewBox="0 0 480 155" className="w-full max-w-[500px] mx-auto h-auto">
    <text x="82" y="22" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      12V 汽车电瓶
    </text>
    <line x1="115" y1="28" x2="115" y2="42" stroke="var(--accent-red)" strokeWidth="2.3" />
    <rect x="92" y="42" width="46" height="32" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="115" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R1 3.0k
    </text>

    <line x1="115" y1="74" x2="115" y2="100" stroke="var(--svg-wire)" strokeWidth="2.3" />
    <circle cx="115" cy="87" r="4.5" fill="var(--accent-cobalt)" />
    <line x1="115" y1="87" x2="265" y2="87" stroke="var(--accent-cobalt)" strokeWidth="2.3" />
    <text x="190" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      Vout = 3.0V (&lt;3.3V!)
    </text>

    <rect x="92" y="100" width="46" height="32" rx="4" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
    <text x="115" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R2 1.0k
    </text>
    <line x1="115" y1="132" x2="115" y2="144" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="101" y1="144" x2="129" y2="144" stroke="var(--svg-wire)" strokeWidth="2" />

    <text x="58" y="90" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--accent-copper)">
      I = 3mA
    </text>

    {/* MCU ADC box */}
    <rect x="265" y="34" width="195" height="106" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="362" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">
      STM32 单片机内部
    </text>
    <circle cx="265" cy="87" r="4" fill="var(--accent-cobalt)" />
    <text x="275" y="83" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      ADC_IN
    </text>
    <line x1="269" y1="87" x2="345" y2="87" stroke="var(--svg-wire)" strokeWidth="1.8" strokeDasharray="3 2" />
    <rect x="345" y="72" width="54" height="38" rx="4" fill="var(--bg-canvas)" stroke="var(--text-muted)" strokeDasharray="3 2" />
    <text x="372" y="89" textAnchor="middle" fontSize="9" fill="var(--text-muted)">等效输入阻抗</text>
    <text x="372" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">100kΩ</text>
    <line x1="372" y1="110" x2="372" y2="128" stroke="var(--text-muted)" strokeWidth="1.6" />
    <line x1="362" y1="128" x2="382" y2="128" stroke="var(--text-muted)" strokeWidth="1.6" />
    <text x="430" y="96" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      1k ≪ 100k
    </text>
    <text x="430" y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">
      误差&lt;1%
    </text>
  </svg>
);

export const Ex17ThermalModelSvg: React.FC = () => (
  <svg viewBox="0 0 540 120" className="w-full h-auto">
    {/* Heat source */}
    <rect x="12" y="34" width="84" height="52" rx="6" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="2" />
    <text x="54" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">7805 硅芯</text>
    <text x="54" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">P = 3.5W</text>

    {/* TJ */}
    <line x1="96" y1="60" x2="128" y2="60" stroke="var(--accent-red)" strokeWidth="2.2" />
    <circle cx="114" cy="60" r="4" fill="var(--accent-red)" />
    <text x="114" y="24" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      TJ = 101°C
    </text>

    {/* RthJC */}
    <rect x="128" y="44" width="68" height="32" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="162" y="58" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">RθJC</text>
    <text x="162" y="70" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">5°C/W</text>

    <line x1="196" y1="60" x2="226" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="211" y="96" textAnchor="middle" fontSize="9" fill="var(--text-muted)">外壳</text>

    {/* RthCS */}
    <rect x="226" y="44" width="68" height="32" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="260" y="58" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">RθCS 硅脂</text>
    <text x="260" y="70" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">1°C/W</text>

    <line x1="294" y1="60" x2="328" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="311" cy="60" r="3.5" fill="var(--accent-copper)" />
    <text x="311" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      散热片 80°C
    </text>

    {/* RthSA */}
    <rect x="328" y="44" width="72" height="32" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="364" y="58" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">RθSA 铝片</text>
    <text x="364" y="70" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">10°C/W</text>

    <line x1="400" y1="60" x2="438" y2="60" stroke="var(--svg-wire)" strokeWidth="2" />
    <rect x="438" y="34" width="90" height="52" rx="6" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="2" />
    <text x="483" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">密闭盒内空气</text>
    <text x="483" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">TA = 45°C</text>
  </svg>
);

export const Ex21RcFilterSvg: React.FC = () => (
  <svg viewBox="0 0 470 135" className="w-full max-w-[490px] mx-auto h-auto">
    <rect x="12" y="28" width="110" height="52" rx="6" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="67" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">温度传感器</text>
    <text x="67" y="65" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">&lt;5Hz信号 + 1.6kHz杂波</text>

    <line x1="122" y1="54" x2="165" y2="54" stroke="var(--svg-wire)" strokeWidth="2.2" />
    <rect x="165" y="40" width="60" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="195" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">R 100kΩ</text>

    <line x1="225" y1="54" x2="320" y2="54" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="272" cy="54" r="4" fill="var(--accent-emerald)" />

    {/* C 100nF to GND */}
    <line x1="272" y1="54" x2="272" y2="78" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="256" y1="78" x2="288" y2="78" stroke="var(--accent-cobalt)" strokeWidth="2.6" />
    <line x1="256" y1="86" x2="288" y2="86" stroke="var(--accent-cobalt)" strokeWidth="2.6" />
    <line x1="272" y1="86" x2="272" y2="108" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="258" y1="108" x2="286" y2="108" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="296" y="86" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      C = 100nF
    </text>
    <text x="296" y="100" fontSize="9" fill="var(--text-muted)">高频噪声对地泄放</text>

    <rect x="320" y="28" width="136" height="52" rx="6" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="388" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">纯净信号 → ADC</text>
    <text x="388" y="66" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">fc≈16Hz (-40dB@1.6k)</text>
  </svg>
);

export const Ex31ZenerRegulatorSvg: React.FC = () => (
  <svg viewBox="0 0 470 148" className="w-full max-w-[490px] mx-auto h-auto">
    <text x="16" y="38" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      Vin (11~14V)
    </text>
    <line x1="94" y1="34" x2="128" y2="34" stroke="var(--accent-red)" strokeWidth="2.2" />
    <rect x="128" y="20" width="68" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="162" y="38" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R = 220Ω
    </text>
    <text x="162" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-copper)">
      需选 ≥ 0.5W!
    </text>

    <line x1="196" y1="34" x2="345" y2="34" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="255" cy="34" r="4" fill="var(--accent-emerald)" />
    <text x="352" y="38" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      Vout = 5.1V
    </text>

    {/* Reverse Zener */}
    <line x1="255" y1="34" x2="255" y2="62" stroke="var(--svg-wire)" strokeWidth="2" />
    <polyline points="237,58 242,62 268,62 273,66" fill="none" stroke="var(--accent-copper)" strokeWidth="2.4" />
    <polygon points="242,92 268,92 255,62" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
    <line x1="255" y1="92" x2="255" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
    <text x="200" y="82" textAnchor="end" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      Dz 5.1V/0.5W
    </text>
    <text x="200" y="96" textAnchor="end" fontSize="9" fill="var(--text-muted)">
      Iz ≥ 5mA 反向稳压
    </text>

    {/* Load */}
    <line x1="345" y1="34" x2="345" y2="58" stroke="var(--svg-wire)" strokeWidth="2" />
    <rect x="318" y="58" width="54" height="42" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="345" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">后级负载</text>
    <text x="345" y="91" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">15mA</text>
    <line x1="345" y1="100" x2="345" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />

    <line x1="230" y1="122" x2="370" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="300" y1="122" x2="300" y2="136" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="286" y1="136" x2="314" y2="136" stroke="var(--svg-wire)" strokeWidth="2" />
  </svg>
);

export const Ex32NpnSwitchSvg: React.FC = () => (
  <svg viewBox="0 0 470 155" className="w-full max-w-[490px] mx-auto h-auto">
    {/* MCU IO */}
    <rect x="14" y="68" width="84" height="40" rx="5" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="56" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">MCU 引脚</text>
    <text x="56" y="100" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">3.3V (VOH≈3.1V)</text>

    <line x1="98" y1="88" x2="130" y2="88" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <rect x="130" y="76" width="60" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="160" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      Rb 820Ω
    </text>
    <text x="160" y="68" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-copper)">
      IB≈3mA (3×饱和)
    </text>

    <line x1="190" y1="88" x2="255" y2="88" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="215" cy="88" r="3" fill="var(--svg-wire)" />
    {/* 10k pulldown */}
    <line x1="215" y1="88" x2="215" y2="105" stroke="var(--svg-wire)" strokeWidth="1.6" />
    <rect x="200" y="105" width="30" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--text-muted)" strokeWidth="1.5" />
    <text x="215" y="121" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">10k</text>
    <line x1="215" y1="129" x2="215" y2="142" stroke="var(--svg-wire)" strokeWidth="1.6" />

    {/* NPN Transistor */}
    <circle cx="275" cy="88" r="24" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
    <line x1="265" y1="73" x2="265" y2="103" stroke="var(--svg-wire)" strokeWidth="2.8" />
    <line x1="255" y1="88" x2="265" y2="88" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="265" y1="80" x2="288" y2="66" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="265" y1="96" x2="288" y2="112" stroke="var(--svg-wire)" strokeWidth="2" />
    <polygon points="282,102 288,112 276,109" fill="var(--svg-wire)" />
    <text x="308" y="92" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      NPN (β≥100)
    </text>

    {/* Load on Collector */}
    <text x="288" y="16" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      +5V / +12V 供电
    </text>
    <line x1="288" y1="20" x2="288" y2="32" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="248" y="32" width="80" height="24" rx="4" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="288" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">
      红外灯板 100mA
    </text>
    <line x1="288" y1="56" x2="288" y2="66" stroke="var(--svg-wire)" strokeWidth="2" />

    {/* Emitter GND */}
    <line x1="288" y1="112" x2="288" y2="142" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="200" y1="142" x2="305" y2="142" stroke="var(--svg-wire)" strokeWidth="2" />
  </svg>
);

export const Ex41LedSeriesVsParallelSvg: React.FC = () => (
  <svg viewBox="0 0 530 140" className="w-full h-auto">
    {/* Left Good: Series */}
    <rect x="8" y="8" width="275" height="124" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
    <text x="145" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
      ✅ 正确：3颗串联共享同一股 20mA 电流
    </text>
    <text x="20" y="72" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">12V</text>
    <line x1="42" y1="68" x2="60" y2="68" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="60" y="56" width="44" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="82" y="72" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">120Ω</text>
    <line x1="104" y1="68" x2="262" y2="68" stroke="var(--svg-wire)" strokeWidth="1.8" />
    {[130, 175, 220].map((x) => (
      <g key={x}>
        <polygon points={`${x},56 ${x},80 ${x + 20},68`} fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        <line x1={x + 20} y1="56" x2={x + 20} y2="80" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <text x={x + 10} y="96" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">3.2V</text>
      </g>
    ))}
    <line x1="262" y1="68" x2="262" y2="108" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="250" y1="108" x2="274" y2="108" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="145" y="118" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--accent-emerald)">
      9.6V + 电阻2.4V = 12V (高效省电)
    </text>

    {/* Right Bad: Direct Parallel */}
    <rect x="295" y="8" width="227" height="124" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.6" />
    <text x="408" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">
      ❌ 禁忌：3颗直接并联共用1颗电阻
    </text>
    <line x1="312" y1="70" x2="334" y2="70" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="334" y="58" width="32" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="350" y="74" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">R</text>
    <line x1="366" y1="70" x2="390" y2="70" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="390" y1="42" x2="390" y2="98" stroke="var(--svg-wire)" strokeWidth="1.8" />
    {[
      { y: 42, lbl: 'Vf=3.0V (抢光电流烧毁!)', col: 'var(--accent-red)' },
      { y: 70, lbl: 'Vf=3.2V (接着被连环烧)', col: 'var(--accent-copper)' },
      { y: 98, lbl: 'Vf=3.3V', col: 'var(--text-muted)' },
    ].map((item) => (
      <g key={item.y}>
        <line x1="390" y1={item.y} x2="500" y2={item.y} stroke={item.col} strokeWidth="1.6" />
        <polygon points={`410,${item.y - 7} 410,${item.y + 7} 423,${item.y}`} fill="var(--bg-canvas)" stroke={item.col} strokeWidth="1.6" />
        <text x="428" y={item.y + 3} fontSize="8" fontWeight="700" fill={item.col}>{item.lbl}</text>
      </g>
    ))}
  </svg>
);

export const Ex51OpAmpNonInvSvg: React.FC = () => (
  <svg viewBox="0 0 470 155" className="w-full max-w-[490px] mx-auto h-auto">
    <text x="16" y="55" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      Vin (0~100mV)
    </text>
    <line x1="100" y1="51" x2="170" y2="51" stroke="var(--accent-cobalt)" strokeWidth="2.2" />

    {/* OpAmp triangle */}
    <polygon points="170,32 170,104 248,68" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
    <text x="178" y="55" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">+</text>
    <text x="178" y="88" fontSize="11" fontWeight="700" fill="var(--accent-copper)">−</text>
    {/* Supply rails */}
    <line x1="205" y1="48" x2="205" y2="20" stroke="var(--accent-red)" strokeWidth="1.8" />
    <text x="205" y="15" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
      +3.3V (需轨到轨!)
    </text>
    <line x1="205" y1="88" x2="205" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="205" y="124" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">
      GND (0V)
    </text>

    {/* Output */}
    <line x1="248" y1="68" x2="342" y2="68" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="295" cy="68" r="4" fill="var(--accent-emerald)" />
    <text x="348" y="64" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      Vout (0~3.1V)
    </text>
    <text x="348" y="79" fontSize="9.5" fill="var(--text-secondary)">
      → 送入 MCU ADC
    </text>

    {/* Negative feedback */}
    <polyline points="170,84 136,84 136,136 295,136 295,68" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <circle cx="136" cy="84" r="3.5" fill="var(--accent-copper)" />
    <rect x="190" y="124" width="58" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="219" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      Rf 30kΩ
    </text>

    {/* Rin to GND */}
    <line x1="136" y1="84" x2="108" y2="84" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="108" y1="84" x2="108" y2="98" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <rect x="86" y="98" width="44" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="108" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      Rin 1k
    </text>
    <line x1="108" y1="122" x2="108" y2="140" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <line x1="94" y1="140" x2="122" y2="140" stroke="var(--svg-wire)" strokeWidth="1.8" />
  </svg>
);

export const Ex52SchmittTriggerSvg: React.FC = () => (
  <svg viewBox="0 0 470 155" className="w-full max-w-[490px] mx-auto h-auto">
    <text x="14" y="48" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      Vin
    </text>
    <line x1="38" y1="44" x2="66" y2="44" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <rect x="66" y="32" width="52" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="92" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
      R1 10k
    </text>
    <line x1="118" y1="44" x2="188" y2="44" stroke="var(--svg-wire)" strokeWidth="2" />
    <circle cx="152" cy="44" r="4" fill="var(--accent-copper)" />

    {/* Comparator */}
    <polygon points="188,28 188,100 264,64" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2.2" />
    <text x="196" y="50" fontSize="11" fontWeight="700" fill="var(--accent-copper)">+</text>
    <text x="196" y="84" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">−</text>
    <text x="224" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">0~5V</text>

    {/* Vref */}
    <line x1="188" y1="80" x2="112" y2="80" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <text x="108" y="84" textAnchor="end" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      Vref = 2.5V
    </text>

    {/* Positive Feedback R2 */}
    <polyline points="152,44 152,126 306,126 306,64" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
    <rect x="200" y="114" width="56" height="24" rx="3" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
    <text x="228" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      R2 51k
    </text>
    <text x="228" y="149" textAnchor="middle" fontSize="9" fill="var(--accent-copper)">
      正反馈回同相端 (+) 造出迟滞!
    </text>

    {/* Output */}
    <line x1="264" y1="64" x2="340" y2="64" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <circle cx="306" cy="64" r="4" fill="var(--accent-copper)" />
    <rect x="340" y="34" width="120" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
    <text x="400" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
      V_TH = 3.0V 翻高
    </text>
    <text x="400" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
      V_TL = 2.0V 翻低
    </text>
  </svg>
);

export const Ex61LinearPowerChainSvg: React.FC = () => (
  <svg viewBox="0 0 540 132" className="w-full h-auto">
    {[
      { x: 10, w: 86, title: '1. 市电输入', val: '220V AC', sub: '50Hz 正弦波', col: 'var(--accent-red)' },
      { x: 112, w: 88, title: '2. 降压变压器', val: '9V AC (12.7Vp)', sub: '磁耦合降压隔离', col: 'var(--accent-copper)' },
      { x: 216, w: 88, title: '3. 全波整流桥', val: '11.3V 脉动', sub: '扣掉2个二极管1.4V', col: 'var(--accent-cobalt)' },
      { x: 320, w: 94, title: '4. 大电容滤波', val: '2200µF/25V', sub: '填平谷底(~10V)', col: 'var(--accent-emerald)' },
      { x: 430, w: 100, title: '5. 7805+散热片', val: '稳稳 5.0V', sub: '0.5A 发热2.5W', col: 'var(--accent-emerald)' },
    ].map((blk, i) => (
      <g key={blk.title}>
        <rect x={blk.x} y="16" width={blk.w} height="68" rx="6" fill="var(--bg-surface)" stroke={blk.col} strokeWidth="1.8" />
        <text x={blk.x + blk.w / 2} y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={blk.col}>
          {blk.title}
        </text>
        <text x={blk.x + blk.w / 2} y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
          {blk.val}
        </text>
        <text x={blk.x + blk.w / 2} y="72" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
          {blk.sub}
        </text>
        {i < 4 && (
          <g>
            <line x1={blk.x + blk.w} y1="50" x2={blk.x + blk.w + 16} y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
            <polygon points={`${blk.x + blk.w + 11},46 ${blk.x + blk.w + 17},50 ${blk.x + blk.w + 11},54`} fill="var(--svg-wire)" />
          </g>
        )}
      </g>
    ))}

    {/* Mini waveforms underneath */}
    <path d="M 24 110 Q 38 92 52 110 T 80 110" fill="none" stroke="var(--accent-red)" strokeWidth="2" />
    <path d="M 126 110 Q 140 96 154 110 T 182 110" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
    <path d="M 228 118 Q 242 92 256 118 Q 270 92 284 118" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
    <path d="M 332 104 L 352 112 L 368 104 L 388 112 L 404 104" fill="none" stroke="var(--accent-emerald)" strokeWidth="2" />
    <line x1="444" y1="106" x2="516" y2="106" stroke="var(--accent-emerald)" strokeWidth="2.6" />
  </svg>
);

export const Ex71AdcVrefSvg: React.FC = () => (
  <svg viewBox="0 0 530 132" className="w-full h-auto">
    {/* Left Bad */}
    <rect x="8" y="8" width="248" height="116" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.6" />
    <text x="132" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">
      ❌ 危险画法：VREF+ 直连脏 3.3V 主电源
    </text>
    <rect x="20" y="42" width="84" height="44" rx="5" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.6" />
    <text x="62" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">数字 3.3V</text>
    <text x="62" y="76" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">电机启动跌到 3.1V</text>
    <line x1="104" y1="64" x2="146" y2="64" stroke="var(--accent-red)" strokeWidth="2.2" />
    <rect x="146" y="42" width="96" height="44" rx="5" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="194" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-primary)">MCU VREF+</text>
    <text x="194" y="76" textAnchor="middle" fontSize="8.5" fill="var(--accent-red)">读数虚高 +106mV!</text>
    <text x="132" y="110" textAnchor="middle" fontSize="9" fill="var(--text-muted)">标尺缩水了，量出来的电压全虚高</text>

    {/* Right Good */}
    <rect x="272" y="8" width="250" height="116" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
    <text x="397" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
      ✅ 正确画法：独立精密基准 / 磁珠滤波
    </text>
    <text x="284" y="68" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">3.3V</text>
    <line x1="312" y1="64" x2="332" y2="64" stroke="var(--svg-wire)" strokeWidth="2" />
    <rect x="332" y="46" width="84" height="36" rx="4" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="374" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">FB磁珠+1µF</text>
    <text x="374" y="75" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">或TL431基准</text>
    <line x1="416" y1="64" x2="438" y2="64" stroke="var(--accent-emerald)" strokeWidth="2.2" />
    <rect x="438" y="46" width="72" height="36" rx="4" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
    <text x="474" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">稳 VREF+</text>
    <text x="397" y="110" textAnchor="middle" fontSize="9" fill="var(--accent-emerald)">标尺纹丝不动，ADC 采样才精准！</text>
  </svg>
);

export const Ex81I2cPullupWaveSvg: React.FC = () => (
  <svg viewBox="0 0 520 140" className="w-full h-auto">
    {/* Left RC model */}
    <rect x="10" y="10" width="210" height="120" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
    <text x="115" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
      总线电容 C_bus 与上拉 Rp 充电回路
    </text>
    <text x="72" y="45" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">3.3V</text>
    <line x1="72" y1="49" x2="72" y2="60" stroke="var(--accent-red)" strokeWidth="2" />
    <rect x="52" y="60" width="40" height="24" rx="3" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="72" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">Rp</text>
    <line x1="72" y1="84" x2="72" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
    <line x1="35" y1="98" x2="185" y2="98" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
    <text x="45" y="114" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">SDA / SCL</text>
    {/* C_bus */}
    <line x1="150" y1="98" x2="150" y2="108" stroke="var(--text-muted)" strokeWidth="1.6" />
    <line x1="138" y1="108" x2="162" y2="108" stroke="var(--accent-copper)" strokeWidth="2" />
    <line x1="138" y1="113" x2="162" y2="113" stroke="var(--accent-copper)" strokeWidth="2" />
    <line x1="150" y1="113" x2="150" y2="122" stroke="var(--text-muted)" strokeWidth="1.6" />
    <text x="170" y="116" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">C_bus 100pF</text>

    {/* Right waveform comparison */}
    <rect x="234" y="10" width="276" height="120" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
    <text x="372" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-primary)">
      示波器实测 400kHz 上升沿对比
    </text>
    <line x1="258" y1="108" x2="488" y2="108" stroke="var(--border-strong)" strokeWidth="1.5" />
    <line x1="258" y1="108" x2="258" y2="38" stroke="var(--border-strong)" strokeWidth="1.5" />
    {/* 300ns vertical guide */}
    <line x1="342" y1="40" x2="342" y2="112" stroke="var(--text-muted)" strokeDasharray="3 3" />
    <text x="342" y="122" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">300ns 达标线</text>
    {/* Fast rise 2.2k */}
    <path d="M 264 104 L 296 104 Q 305 46 334 46 L 478 46" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.6" />
    <text x="372" y="59" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">✅ Rp = 2.2kΩ：干脆陡峭</text>
    {/* Slow rise 10k */}
    <path d="M 296 104 Q 352 100 440 52 L 478 50" fill="none" stroke="var(--accent-red)" strokeWidth="2.3" strokeDasharray="5 3" />
    <text x="415" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-red)">❌ Rp = 10kΩ：圆角爬太慢丢包</text>
  </svg>
);

export const Ex91SpeakerCrossoverSvg: React.FC = () => (
  <svg viewBox="0 0 470 132" className="w-full max-w-[490px] mx-auto h-auto">
    <rect x="14" y="38" width="96" height="46" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
    <text x="62" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">功放输出</text>
    <text x="62" y="74" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">全频段混合音频</text>

    <line x1="110" y1="61" x2="176" y2="61" stroke="var(--svg-wire)" strokeWidth="2.2" />
    {/* Non-polarized Film Cap */}
    <line x1="176" y1="43" x2="176" y2="79" stroke="var(--accent-copper)" strokeWidth="2.8" />
    <line x1="186" y1="43" x2="186" y2="79" stroke="var(--accent-copper)" strokeWidth="2.8" />
    <text x="181" y="33" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
      C = 10µF (无极性薄膜)
    </text>
    <text x="181" y="96" textAnchor="middle" fontSize="8.5" fill="var(--accent-copper)">
      挡住 &lt;2kHz 低音 · 放行高频
    </text>

    <line x1="186" y1="61" x2="295" y2="61" stroke="var(--accent-emerald)" strokeWidth="2.2" />

    {/* Speaker symbol */}
    <rect x="295" y="47" width="18" height="28" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
    <polygon points="313,47 338,31 338,91 313,75" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="2" />
    <text x="350" y="57" fontSize="10.5" fontWeight="700" fill="var(--accent-emerald)">高音扬声器</text>
    <text x="350" y="73" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R_spk = 8Ω</text>

    {/* Return wire to GND */}
    <path d="M 313 75 L 313 114 L 110 114" fill="none" stroke="var(--svg-wire)" strokeWidth="1.8" />
    <text x="210" y="126" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">
      功放回流端 / GND
    </text>
  </svg>
);
