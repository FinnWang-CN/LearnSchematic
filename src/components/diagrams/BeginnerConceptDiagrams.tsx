import React from 'react';

export const AcSineAndPowerBeerSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-3">
    <div>
      <h3 className="font-semibold text-base">零基础一图看懂：正弦波峰值 vs 有效值，以及有功/无功“啤酒杯”比喻</h3>
      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
        左图看懂为什么家用 220V 实际上最高冲到 ±311V；右图秒懂“视在功率、有功功率、无功功率”的关系
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Left: Sine wave */}
      <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <svg viewBox="0 0 380 165" className="w-full h-auto">
          {/* Center axis */}
          <line x1="35" y1="86" x2="360" y2="86" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <line x1="45" y1="18" x2="45" y2="152" stroke="var(--svg-wire)" strokeWidth="1.6" />

          {/* Vrms dashed line */}
          <line x1="45" y1="45" x2="350" y2="45" stroke="var(--accent-cobalt)" strokeWidth="1.6" strokeDasharray="5 3" />
          <text x="352" y="42" textAnchor="end" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
            Vrms = 220V (发热等效)
          </text>

          {/* Vpeak dashed line */}
          <line x1="45" y1="26" x2="210" y2="26" stroke="var(--accent-red)" strokeWidth="1.3" strokeDasharray="3 3" />
          <text x="120" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
            峰值 Vp = +311V
          </text>

          {/* Sine path */}
          <path
            d="M 45 86 C 75 26 115 26 145 86 C 175 146 215 146 245 86 C 275 26 315 26 345 86"
            fill="none"
            stroke="var(--accent-copper)"
            strokeWidth="2.8"
          />

          {/* Period arrow */}
          <line x1="45" y1="146" x2="245" y2="146" stroke="var(--accent-emerald)" strokeWidth="1.8" />
          <polygon points="45,146 53,142 53,150" fill="var(--accent-emerald)" />
          <polygon points="245,146 237,142 237,150" fill="var(--accent-emerald)" />
          <text x="145" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
            1 个完整周期 T = 20ms (f = 50Hz)
          </text>
          <text x="374" y="138" textAnchor="end" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
            谷底 -311V (Vpp=622V)
          </text>
        </svg>
      </div>

      {/* Right: Beer Mug Analogy */}
      <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <svg viewBox="0 0 380 165" className="w-full h-auto">
          {/* Mug body */}
          <rect x="45" y="24" width="84" height="120" rx="6" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.4" />
          {/* Mug handle */}
          <path d="M 129 52 L 148 52 Q 158 52 158 84 Q 158 116 148 116 L 129 116" fill="none" stroke="var(--svg-wire)" strokeWidth="2.4" />
          {/* Foam = Reactive Q */}
          <rect x="48" y="27" width="78" height="36" rx="4" fill="var(--accent-cobalt-soft)" />
          <text x="87" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">
            泡沫 = Q (无功)
          </text>
          {/* Liquid = Active P */}
          <rect x="48" y="65" width="78" height="76" rx="3" fill="var(--accent-copper-soft)" />
          <text x="87" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-copper)">
            酒液 = P (有功)
          </text>

          {/* Explanations */}
          <text x="172" y="42" fontSize="10.5" fontWeight="700" fill="var(--accent-cobalt)">
            1. 无功功率 Q（泡沫）：
          </text>
          <text x="172" y="57" fontSize="9.5" fill="var(--text-secondary)">
            电机磁场来回吞吐，不解渴却占杯子空间！
          </text>

          <text x="172" y="84" fontSize="10.5" fontWeight="700" fill="var(--accent-copper)">
            2. 有功功率 P（纯啤酒）：
          </text>
          <text x="172" y="99" fontSize="9.5" fill="var(--text-secondary)">
            真正用来发光、发热、驱动做功的能量 (W)。
          </text>

          <text x="172" y="126" fontSize="10.5" fontWeight="700" fill="var(--text-primary)">
            3. 视在功率 S（整杯容量 VA）：
          </text>
          <text x="172" y="142" fontSize="9.5" className="font-mono-tech" fill="var(--accent-emerald)">
            PF = P / S（泡沫越少越划算）
          </text>
        </svg>
      </div>
    </div>
  </div>
);

export const CapInductorIntuitionSvg: React.FC = () => (
  <div className="technical-card p-5 my-4">
    <h3 className="font-semibold text-base mb-1">小白直觉：为什么电容“通高频阻直流”，电感“通直流阻高频”？</h3>
    <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>
      记住这两个相反的物理性格，后面看滤波器、去耦电容、开关电源瞬间通透
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
      <div className="rounded-lg border p-3.5 space-y-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="flex items-center justify-between">
          <span className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>电容 C = 弹性水囊（最讨厌电压突变）</span>
          <span className="font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>Xc = 1/(2πfC)</span>
        </div>
        <svg viewBox="0 0 360 95" className="w-full h-auto">
          <rect x="8" y="12" width="160" height="72" rx="6" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
          <text x="88" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-red)">直流 0Hz → 像断路墙!</text>
          <line x1="20" y1="54" x2="72" y2="54" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <line x1="72" y1="38" x2="72" y2="70" stroke="var(--accent-cobalt)" strokeWidth="3" />
          <line x1="86" y1="38" x2="86" y2="70" stroke="var(--accent-cobalt)" strokeWidth="3" />
          <line x1="86" y1="54" x2="148" y2="54" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="3 3" />
          <text x="118" y="72" textAnchor="middle" fontSize="9" fill="var(--accent-red)">中间绝缘过不去</text>

          <rect x="184" y="12" width="168" height="72" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <text x="268" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">高频脉冲 → 频率越高阻力越小!</text>
          <path d="M 196 58 Q 206 38 216 58 T 236 58" fill="none" stroke="var(--accent-emerald)" strokeWidth="2" />
          <line x1="256" y1="38" x2="256" y2="70" stroke="var(--accent-cobalt)" strokeWidth="2.8" />
          <line x1="266" y1="38" x2="266" y2="70" stroke="var(--accent-cobalt)" strokeWidth="2.8" />
          <path d="M 278 58 Q 288 38 298 58 T 318 58" fill="none" stroke="var(--accent-emerald)" strokeWidth="2" />
          <text x="268" y="79" textAnchor="middle" fontSize="8.5" fill="var(--accent-emerald)">反复充放电传过去</text>
        </svg>
        <p style={{ color: 'var(--text-secondary)' }}>
          • <strong>串联越串越小，并联越并越大</strong>（和电阻相反！）。<br />
          • 并联在电源与地之间时，直流电纹丝不动被留下，高频杂波则被直接放进地里！
        </p>
      </div>

      <div className="rounded-lg border p-3.5 space-y-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="flex items-center justify-between">
          <span className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>电感 L = 沉重飞轮（最讨厌电流突变）</span>
          <span className="font-mono-tech font-bold" style={{ color: 'var(--accent-copper)' }}>Xl = 2πfL</span>
        </div>
        <svg viewBox="0 0 360 95" className="w-full h-auto">
          <rect x="8" y="12" width="160" height="72" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <text x="88" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">直流 0Hz → 像一根纯铜线!</text>
          <line x1="20" y1="54" x2="54" y2="54" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <path d="M 54 54 Q 62 36 70 54 Q 78 36 86 54 Q 94 36 102 54 Q 110 36 118 54" fill="none" stroke="var(--accent-copper)" strokeWidth="2.4" />
          <line x1="118" y1="54" x2="154" y2="54" stroke="var(--accent-emerald)" strokeWidth="2.2" />
          <text x="88" y="75" textAnchor="middle" fontSize="9" fill="var(--accent-emerald)">几乎零阻力直接穿行</text>

          <rect x="184" y="12" width="168" height="72" rx="6" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.5" />
          <text x="268" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-red)">高频噪声 → 频率越高阻力越大!</text>
          <path d="M 196 54 Q 204 38 212 54 T 228 54" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
          <path d="M 234 54 Q 242 36 250 54 Q 258 36 266 54 Q 274 36 282 54" fill="none" stroke="var(--accent-copper)" strokeWidth="2.4" />
          <text x="316" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">被挡回!</text>
          <text x="268" y="76" textAnchor="middle" fontSize="8.5" fill="var(--accent-red)">线圈磁场惯性顶住电流剧变</text>
        </svg>
        <p style={{ color: 'var(--text-secondary)' }}>
          • <strong>串联相加，并联倒数和</strong>（和电阻一样）。<br />
          • 断电瞬间电流突然要归零时，飞轮惯性会甩出极高反电动势（必须配续流二极管保护）。
        </p>
      </div>
    </div>
  </div>
);

export const PmosReverseProtectSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2.5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="font-semibold text-base">实战原理图：几乎不发热的 P-MOSFET 防反接电路怎么连？</h3>
      <span className="font-mono-tech text-xs px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}>
        极性巧妙“反串” · S 极接输出!
      </span>
    </div>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 540 155" className="w-full h-auto">
        {/* VIN+ to Drain (left), Source (right) to VCC_SAFE */}
        <text x="16" y="54" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
          电池输入 +
        </text>
        <line x1="84" y1="50" x2="180" y2="50" stroke="var(--accent-red)" strokeWidth="2.5" />
        <text x="155" y="42" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
          D (漏极)
        </text>

        {/* P-MOS box */}
        <rect x="180" y="20" width="128" height="82" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
        <text x="244" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
          P-MOSFET (如 AO3401)
        </text>

        {/* Internal switch line & Body Diode pointing D -> S */}
        <line x1="196" y1="50" x2="294" y2="50" stroke="var(--svg-wire)" strokeWidth="2" strokeDasharray="4 2" />
        {/* Body diode D -> S */}
        <line x1="198" y1="50" x2="198" y2="74" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <line x1="290" y1="50" x2="290" y2="74" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <line x1="198" y1="74" x2="290" y2="74" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <polygon points="234,64 234,84 252,74" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <line x1="252" y1="64" x2="252" y2="84" stroke="var(--accent-copper)" strokeWidth="2.2" />
        <text x="244" y="96" textAnchor="middle" fontSize="8.5" fill="var(--accent-copper)">
          内部寄生体二极管 (D→S)
        </text>

        {/* Output S */}
        <line x1="308" y1="50" x2="430" y2="50" stroke="var(--accent-emerald)" strokeWidth="2.5" />
        <text x="328" y="42" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
          S (源极)
        </text>
        <text x="436" y="54" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
          VCC_SAFE
        </text>
        <text x="436" y="68" fontSize="9" fill="var(--text-muted)">
          (去后级电路)
        </text>

        {/* Gate to GND */}
        <line x1="244" y1="102" x2="244" y2="132" stroke="var(--svg-wire)" strokeWidth="2.2" />
        <line x1="230" y1="132" x2="258" y2="132" stroke="var(--svg-wire)" strokeWidth="2.2" />
        <text x="268" y="128" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
          G (栅极) → 直接接地 GND
        </text>
        <text x="16" y="142" fontSize="9" fill="var(--text-muted)">
          (注：若输入高于 15V，G 与 S 间需加 10V 稳压管保护栅极不被击穿)
        </text>
      </svg>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div className="p-2.5 rounded border" style={{ backgroundColor: 'var(--accent-emerald-soft)', borderColor: 'var(--accent-emerald)' }}>
        <strong>正接 12V 时：</strong>电流先借体二极管把 S 极抬到 ~11.3V，而 G=0V，瞬间满足 <code>VGS = −11.3V</code> 让 MOS 管彻底导通，短路掉体二极管，内阻仅几十毫欧几乎零发热！
      </div>
      <div className="p-2.5 rounded border" style={{ backgroundColor: 'var(--accent-red-soft)', borderColor: 'var(--accent-red)' }}>
        <strong>不小心反接 −12V 时：</strong>体二极管反偏死锁截止，同时 <code>VGS ≥ 0V</code> 沟道彻底关闭，后级 0V 电流完全被切断保命！
      </div>
    </div>
  </div>
);

export const BuckBoostTopologySvg: React.FC = () => (
  <div className="technical-card p-5 my-4">
    <h3 className="font-semibold text-base mb-1">开关电源两大核心电路长啥样？Buck 降压 vs Boost 升压原理图</h3>
    <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>
      同样是“开关 + 电感 + 肖特基二极管 + 输出电容”四大件，只要把电感和开关位置换一换，一个能把 12V 降成 3.3V，另一个能把 3.7V 升成 5V
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-lg border p-3 space-y-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>Buck 降压：开关在最前面“切碎高压”</div>
        <svg viewBox="0 0 360 120" className="w-full h-auto">
          <text x="14" y="42" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">12V</text>
          <line x1="38" y1="38" x2="62" y2="38" stroke="var(--accent-red)" strokeWidth="2.2" />
          {/* Switch */}
          <rect x="62" y="24" width="46" height="28" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
          <text x="85" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">开关管</text>
          <line x1="108" y1="38" x2="152" y2="38" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <circle cx="130" cy="38" r="3.5" fill="var(--accent-copper)" />
          {/* Freewheeling diode to GND */}
          <line x1="130" y1="38" x2="130" y2="64" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <polygon points="118,86 142,86 130,64" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
          <line x1="118" y1="64" x2="142" y2="64" stroke="var(--accent-copper)" strokeWidth="2" />
          <line x1="130" y1="86" x2="130" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <text x="102" y="80" textAnchor="end" fontSize="8.5" fill="var(--accent-copper)">续流管</text>

          {/* Inductor L */}
          <path d="M 152 38 Q 162 20 172 38 Q 182 20 192 38 Q 202 20 212 38 Q 222 20 232 38" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
          <text x="192" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">电感 L</text>
          <line x1="232" y1="38" x2="310" y2="38" stroke="var(--accent-emerald)" strokeWidth="2.2" />
          <circle cx="268" cy="38" r="3.5" fill="var(--svg-wire)" />
          <line x1="268" y1="38" x2="268" y2="66" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <line x1="254" y1="66" x2="282" y2="66" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <line x1="254" y1="73" x2="282" y2="73" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <line x1="268" y1="73" x2="268" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <text x="288" y="75" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C_out</text>
          <line x1="115" y1="104" x2="285" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <text x="314" y="42" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">3.3V</text>
        </svg>
      </div>

      <div className="rounded-lg border p-3 space-y-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="text-xs font-bold" style={{ color: 'var(--accent-copper)' }}>Boost 升压：电感先接地蓄能再“弹高叠加”</div>
        <svg viewBox="0 0 360 120" className="w-full h-auto">
          <text x="14" y="42" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">3.7V</text>
          <line x1="42" y1="38" x2="62" y2="38" stroke="var(--accent-copper)" strokeWidth="2.2" />
          {/* Inductor L */}
          <path d="M 62 38 Q 72 20 82 38 Q 92 20 102 38 Q 112 20 122 38 Q 132 20 142 38" fill="none" stroke="var(--accent-copper)" strokeWidth="2.4" />
          <text x="102" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">电感 L</text>

          <line x1="142" y1="38" x2="188" y2="38" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <circle cx="164" cy="38" r="3.5" fill="var(--accent-cobalt)" />
          {/* Switch to GND */}
          <line x1="164" y1="38" x2="164" y2="56" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <rect x="142" y="56" width="44" height="28" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
          <text x="164" y="74" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-cobalt)">开关管</text>
          <line x1="164" y1="84" x2="164" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />

          {/* Diode */}
          <polygon points="188,26 188,50 212,38" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
          <line x1="212" y1="26" x2="212" y2="50" stroke="var(--accent-emerald)" strokeWidth="2" />
          <line x1="212" y1="38" x2="310" y2="38" stroke="var(--accent-emerald)" strokeWidth="2.2" />
          <circle cx="268" cy="38" r="3.5" fill="var(--svg-wire)" />
          <line x1="268" y1="38" x2="268" y2="66" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <line x1="254" y1="66" x2="282" y2="66" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <line x1="254" y1="73" x2="282" y2="73" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <line x1="268" y1="73" x2="268" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <text x="288" y="75" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C_out</text>
          <line x1="145" y1="104" x2="285" y2="104" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <text x="314" y="42" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">5V/12V</text>
        </svg>
      </div>
    </div>
  </div>
);

export const ShiftReg74hc595Svg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2.5">
    <h3 className="font-semibold text-base">一看就懂：MCU 仅用 3 根线怎么串联两颗 74HC595 控 16 颗 LED？</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 540 150" className="w-full h-auto">
        {/* MCU */}
        <rect x="12" y="24" width="90" height="96" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <text x="57" y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-cobalt)">MCU (仅3脚)</text>
        <text x="95" y="66" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">PB0 (数据)</text>
        <text x="95" y="88" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">PB1 (移位)</text>
        <text x="95" y="110" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">PB2 (锁存)</text>

        {/* Chip 1 */}
        <rect x="170" y="20" width="128" height="104" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
        <text x="234" y="38" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">74HC595 #1</text>
        <text x="178" y="66" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">SER (14)</text>
        <text x="178" y="88" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">SRCLK (11)</text>
        <text x="178" y="110" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">RCLK (12)</text>
        <text x="292" y="66" textAnchor="end" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">QH&apos; (9)</text>
        <text x="234" y="52" textAnchor="middle" fontSize="8" fill="var(--accent-emerald)">输出 QA~QH → 8颗LED</text>

        {/* Chip 2 */}
        <rect x="372" y="20" width="128" height="104" rx="6" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2" />
        <text x="436" y="38" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">74HC595 #2</text>
        <text x="380" y="66" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">SER (14)</text>
        <text x="380" y="88" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">SRCLK (11)</text>
        <text x="380" y="110" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">RCLK (12)</text>
        <text x="436" y="52" textAnchor="middle" fontSize="8" fill="var(--accent-copper)">输出 QA~QH → 再8颗LED</text>

        {/* Wires */}
        <line x1="102" y1="62" x2="170" y2="62" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <line x1="298" y1="62" x2="372" y2="62" stroke="var(--accent-copper)" strokeWidth="2.2" />
        <text x="335" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-copper)">级联溢出!</text>

        {/* Shared SRCLK & RCLK */}
        <line x1="102" y1="84" x2="170" y2="84" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <path d="M 135 84 L 135 134 L 340 134 L 340 84 L 372 84" fill="none" stroke="var(--svg-wire)" strokeWidth="1.6" strokeDasharray="4 2" />
        <line x1="102" y1="106" x2="170" y2="106" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <path d="M 150 106 L 150 142 L 352 142 L 352 106 L 372 106" fill="none" stroke="var(--accent-emerald)" strokeWidth="1.6" strokeDasharray="4 2" />

        <text x="436" y="142" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">
          必查：/OE(13)→GND · /SRCLR(10)→VCC
        </text>
      </svg>
    </div>
  </div>
);

export const ButtonClampAndMicSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2.5">
    <h3 className="font-semibold text-base">实战接口原理图：按键消抖 + ADC 双二极管钳位保护 + 驻极体麦克风偏置</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-lg border p-3 space-y-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>A. 机械按键硬件消抖 + ADC 过压钳位</div>
        <svg viewBox="0 0 360 130" className="w-full h-auto">
          {/* Pullup + button + cap */}
          <text x="58" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+3.3V</text>
          <line x1="58" y1="22" x2="58" y2="34" stroke="var(--accent-red)" strokeWidth="1.8" />
          <rect x="44" y="34" width="28" height="22" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <text x="58" y="48" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">10k</text>
          <line x1="58" y1="56" x2="58" y2="74" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <circle cx="58" cy="65" r="3" fill="var(--accent-cobalt)" />
          <line x1="58" y1="65" x2="145" y2="65" stroke="var(--accent-cobalt)" strokeWidth="2" />
          <text x="148" y="68" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">去 GPIO</text>
          {/* Button + 100nF */}
          <rect x="20" y="74" width="32" height="24" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
          <text x="36" y="89" textAnchor="middle" fontSize="8" fill="var(--text-primary)">按键</text>
          <rect x="66" y="74" width="38" height="24" rx="3" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
          <text x="85" y="89" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">100nF</text>
          <line x1="36" y1="98" x2="36" y2="114" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <line x1="85" y1="98" x2="85" y2="114" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <line x1="20" y1="114" x2="100" y2="114" stroke="var(--svg-wire)" strokeWidth="1.8" />

          <line x1="196" y1="16" x2="196" y2="118" stroke="var(--border-hairline)" strokeDasharray="3 3" />

          {/* ADC clamp */}
          <text x="210" y="69" fontSize="9" className="font-mono-tech" fill="var(--accent-copper)">外部输入</text>
          <rect x="252" y="55" width="30" height="20" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <text x="267" y="68" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-primary)">1k</text>
          <line x1="282" y1="65" x2="328" y2="65" stroke="var(--accent-emerald)" strokeWidth="2" />
          <circle cx="304" cy="65" r="3" fill="var(--accent-red)" />
          <line x1="304" y1="24" x2="304" y2="108" stroke="var(--accent-red)" strokeWidth="1.6" />
          <text x="304" y="18" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">3.3V</text>
          <text x="304" y="120" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">GND</text>
          <text x="330" y="68" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">ADC</text>
          <text x="314" y="42" fontSize="8" fill="var(--accent-red)">BAT54S</text>
          <text x="314" y="96" fontSize="8" fill="var(--accent-red)">双钳位</text>
        </svg>
      </div>

      <div className="rounded-lg border p-3 space-y-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="text-xs font-bold" style={{ color: 'var(--accent-copper)' }}>B. 驻极体麦克风 (ECM) 供电偏置 + 隔直耦合</div>
        <svg viewBox="0 0 360 130" className="w-full h-auto">
          <text x="115" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+3.3V (干净电源)</text>
          <line x1="115" y1="22" x2="115" y2="32" stroke="var(--accent-red)" strokeWidth="1.8" />
          <rect x="96" y="32" width="38" height="22" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
          <text x="115" y="46" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">2.2kΩ</text>
          <line x1="115" y1="54" x2="115" y2="74" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <circle cx="115" cy="64" r="3.5" fill="var(--accent-cobalt)" />

          {/* Mic capsule */}
          <circle cx="115" cy="90" r="16" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2" />
          <text x="115" y="94" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-copper)">MIC</text>
          <line x1="115" y1="106" x2="115" y2="120" stroke="var(--svg-wire)" strokeWidth="1.8" />
          <line x1="100" y1="120" x2="130" y2="120" stroke="var(--svg-wire)" strokeWidth="1.8" />

          {/* 1uF DC blocking cap */}
          <line x1="115" y1="64" x2="188" y2="64" stroke="var(--accent-cobalt)" strokeWidth="2" />
          <line x1="188" y1="48" x2="188" y2="80" stroke="var(--accent-emerald)" strokeWidth="2.6" />
          <line x1="196" y1="48" x2="196" y2="80" stroke="var(--accent-emerald)" strokeWidth="2.6" />
          <text x="192" y="40" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">1µF 隔直电容</text>
          <line x1="196" y1="64" x2="262" y2="64" stroke="var(--accent-emerald)" strokeWidth="2" />
          <rect x="262" y="44" width="84" height="40" rx="5" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
          <text x="304" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">去运放放大</text>
          <text x="304" y="76" textAnchor="middle" fontSize="8" fill="var(--text-muted)">仅放行交流音频</text>
        </svg>
      </div>
    </div>
  </div>
);

export const BreadboardAndProbeSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2.5">
    <h3 className="font-semibold text-base">实验台两张保命底图：面包板内部铜夹走向 &amp; 示波器 10X 探头方波校准</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Left: Breadboard internal strips */}
      <div className="rounded-lg border p-3 space-y-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>A. 免焊面包板背面铜条怎么连通？（千万别插同一竖排短路！）</div>
        <svg viewBox="0 0 360 140" className="w-full h-auto">
          <rect x="10" y="10" width="340" height="120" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
          {/* Top power rails (horizontal) */}
          <line x1="26" y1="24" x2="334" y2="24" stroke="var(--accent-red)" strokeWidth="4" opacity="0.7" />
          <line x1="26" y1="36" x2="334" y2="36" stroke="var(--accent-cobalt)" strokeWidth="4" opacity="0.7" />
          <text x="180" y="21" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-red)">整排横向连通 (+5V / GND 电源轨)</text>

          {/* Center 5-hole vertical columns */}
          {[42, 68, 94, 120, 146, 172, 198, 224, 250, 276, 302].map((x) => (
            <g key={x}>
              <rect x={x} y="48" width="12" height="22" rx="3" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.2" />
              <rect x={x} y="82" width="12" height="22" rx="3" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.2" />
            </g>
          ))}

          {/* Center DIP trench */}
          <rect x="26" y="72" width="308" height="8" rx="2" fill="var(--bg-canvas)" />
          <text x="180" y="79" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">
            中间隔离凹槽（跨插 DIP 芯片 / 按钮，上下不连通）
          </text>
          <text x="180" y="119" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-emerald)">
            每 5 个纵向小孔为一连通组（两脚插同一竖列 = 直接短路!）
          </text>
        </svg>
      </div>

      {/* Right: 10X Probe compensation */}
      <div className="rounded-lg border p-3 space-y-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="text-xs font-bold" style={{ color: 'var(--accent-emerald)' }}>B. 10X 示波器探头 1kHz 校准方波三种状态</div>
        <svg viewBox="0 0 360 140" className="w-full h-auto">
          {/* Under-compensated */}
          <rect x="8" y="14" width="106" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.5" />
          <text x="61" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">欠补偿（圆角）</text>
          <path d="M 20 96 L 34 96 Q 36 56 62 56 L 68 56 Q 70 96 96 96" fill="none" stroke="var(--accent-copper)" strokeWidth="2.5" />
          <text x="61" y="116" textAnchor="middle" fontSize="8" fill="var(--text-muted)">边沿圆钝，高频衰减</text>

          {/* Perfect */}
          <rect x="126" y="14" width="108" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
          <text x="180" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">✅ 完美平顶直角</text>
          <polyline points="138,96 154,96 154,56 196,56 196,96 220,96" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.6" />
          <text x="180" y="116" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-emerald)">测前先用校准端调平!</text>

          {/* Over-compensated */}
          <rect x="246" y="14" width="106" height="112" rx="6" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.5" />
          <text x="299" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-red)">过补偿（尖刺）</text>
          <polyline points="256,96 270,96 270,40 282,56 308,56 308,108 320,96 340,96" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
          <text x="299" y="116" textAnchor="middle" fontSize="8" fill="var(--text-muted)">出现假过冲尖峰</text>
        </svg>
      </div>
    </div>
  </div>
);
