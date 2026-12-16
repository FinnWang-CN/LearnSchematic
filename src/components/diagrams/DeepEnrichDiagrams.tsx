import React from 'react';

/* ---------------- 1. Ch.01 · 电子系统信号链与能量流框图 ---------------- */
export const SignalFlowAndAdcOverviewSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">现代电子系统全景：从物理世界、模拟调理、ADC 到功率执行（Scherz Fig. 1.1）</h3>
    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
      整本教材的 16 章正对应这条信号与能量链条：上排是<strong style={{ color: 'var(--accent-cobalt)' }}>弱电信号感知与数字计算流</strong>，下排是<strong style={{ color: 'var(--accent-copper)' }}>强电供能与执行器驱动流</strong>。
    </p>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 660 220" className="w-full h-auto">
        <defs>
          <marker id="arr-cb" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent-cobalt)" />
          </marker>
          <marker id="arr-em" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent-emerald)" />
          </marker>
          <marker id="arr-cp" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent-copper)" />
          </marker>
        </defs>

        {/* Top row: Signal chain */}
        <text x="16" y="22" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">弱电信息流（先采集，再数字化计算）</text>

        {/* Box 1: Physical -> Sensor */}
        <rect x="16" y="34" width="112" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="72" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">传感器 (Ch.5/6)</text>
        <text x="72" y="67" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">温度 / 光照 / 压力</text>
        <text x="72" y="80" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">→ mV 模拟量</text>

        <line x1="128" y1="63" x2="152" y2="63" stroke="var(--accent-cobalt)" strokeWidth="1.8" markerEnd="url(#arr-cb)" />

        {/* Box 2: Analog conditioning */}
        <rect x="154" y="34" width="124" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="216" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">运放调理与滤波</text>
        <text x="216" y="67" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">放大 + 降噪 (Ch.8/9)</text>
        <text x="216" y="80" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">0–3.3V 干净信号</text>

        <line x1="278" y1="63" x2="302" y2="63" stroke="var(--accent-emerald)" strokeWidth="1.8" markerEnd="url(#arr-em)" />

        {/* Box 3: ADC */}
        <rect x="304" y="34" width="94" height="58" rx="6" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
        <text x="351" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">ADC 模数转换</text>
        <text x="351" y="67" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">采样 + 量化</text>
        <text x="351" y="80" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-emerald)">01011010...</text>

        <line x1="398" y1="63" x2="422" y2="63" stroke="var(--accent-emerald)" strokeWidth="1.8" markerEnd="url(#arr-em)" />

        {/* Box 4: MCU / Digital */}
        <rect x="424" y="34" width="110" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="479" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">数字逻辑与 MCU</text>
        <text x="479" y="67" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">算法 / 通信 (Ch.12/13)</text>
        <text x="479" y="80" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">GPIO / PWM / I²C</text>

        <line x1="534" y1="63" x2="554" y2="63" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <line x1="554" y1="63" x2="554" y2="122" stroke="var(--accent-emerald)" strokeWidth="1.8" markerEnd="url(#arr-em)" />

        {/* Bottom row: Power & Actuation */}
        <text x="16" y="116" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">强电供能与执行流（电源降压、晶体管开关与执行器）</text>

        {/* Power block */}
        <rect x="16" y="126" width="166" height="62" rx="6" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <text x="99" y="145" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">电源与保护 (Ch.3/11/App.A)</text>
        <text x="99" y="160" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">220V AC / 电池 → 12V &amp; 3.3V</text>
        <text x="99" y="174" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">保险丝 + 整流 + LDO / Buck</text>

        {/* Power arrows */}
        <line x1="182" y1="157" x2="296" y2="157" stroke="var(--accent-copper)" strokeWidth="1.8" markerEnd="url(#arr-cp)" />
        <text x="239" y="149" textAnchor="middle" fontSize="8" fill="var(--accent-copper)">提供大电流母线</text>
        <line x1="99" y1="126" x2="99" y2="108" stroke="var(--accent-copper)" strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1="99" y1="108" x2="479" y2="108" stroke="var(--accent-copper)" strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1="479" y1="108" x2="479" y2="94" stroke="var(--accent-copper)" strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="300" y="104" textAnchor="middle" fontSize="8" fill="var(--text-muted)">稳压 3.3V / 5V 供给芯片（共地 GND）</text>

        {/* Driver */}
        <rect x="298" y="126" width="142" height="62" rx="6" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <text x="369" y="145" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">功率驱动 (Ch.4/5/14)</text>
        <text x="369" y="160" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">MOSFET / H桥 / 光耦继电器</text>
        <text x="369" y="174" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">以小控大 + 强弱电隔离</text>

        {/* Arrow from MCU to Driver */}
        <line x1="554" y1="126" x2="554" y2="157" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <line x1="554" y1="157" x2="442" y2="157" stroke="var(--accent-emerald)" strokeWidth="1.8" markerEnd="url(#arr-em)" />
        <text x="498" y="149" textAnchor="middle" fontSize="8" fill="var(--accent-emerald)">控制脉冲</text>

        {/* Output Actuators */}
        <rect x="562" y="126" width="84" height="62" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
        <text x="604" y="145" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-primary)">执行器输出</text>
        <text x="604" y="160" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">电机 / 喇叭</text>
        <text x="604" y="174" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">LED / 屏幕</text>

        <line x1="369" y1="188" x2="369" y2="202" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <line x1="369" y1="202" x2="604" y2="202" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <line x1="604" y1="202" x2="604" y2="190" stroke="var(--accent-copper)" strokeWidth="1.8" markerEnd="url(#arr-cp)" />
        <text x="486" y="214" textAnchor="middle" fontSize="8" fill="var(--text-muted)">大电流驱动负载 (Ch.14/15/16)</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 2. Ch.05 · 过零光电可控硅 MOC3063 驱动 220V 负载 ---------------- */
export const OptoTriacZeroCrossSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">光电晶闸管隔离驱动 220V AC：MOC3063 过零检测 + BT136 TRIAC + RC 吸收（Scherz 5.8–5.9）</h3>
    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
      低压单片机只需 <strong style={{ color: 'var(--accent-cobalt)' }}>10–15mA</strong> 点亮光耦内部红外 LED，即可在内部过零电路护航下安全开关高压交流市电；右侧 <strong style={{ color: 'var(--accent-copper)' }}>RC 缓冲网络（Snubber）</strong> 专治感性负载误触发。
    </p>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 205" className="w-full h-auto">
        {/* Left: Low voltage MCU side */}
        <rect x="12" y="14" width="160" height="176" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="92" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">弱电控制端 (3.3V/5V)</text>
        <text x="26" y="68" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">MCU IO</text>
        <line x1="68" y1="64" x2="86" y2="64" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="86" y="55" width="38" height="18" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="105" y="68" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">220Ω</text>
        <line x1="124" y1="64" x2="188" y2="64" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="188" y1="112" x2="105" y2="112" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="90" y="116" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <text x="92" y="146" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">10mA 灌/拉电流即可</text>
        <text x="92" y="160" textAnchor="middle" fontSize="8" fill="var(--text-muted)">两边完全无共地连接！</text>

        {/* Center: MOC3063 optotriac */}
        <rect x="188" y="30" width="124" height="114" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="250" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">MOC3063 (光隔离)</text>
        {/* Internal LED */}
        <line x1="188" y1="64" x2="210" y2="64" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="210" y1="64" x2="210" y2="80" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <polygon points="202,80 218,80 210,94" fill="var(--accent-red)" />
        <line x1="202" y1="94" x2="218" y2="94" stroke="var(--accent-red)" strokeWidth="1.8" />
        <line x1="210" y1="94" x2="210" y2="112" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="210" y1="112" x2="188" y2="112" stroke="var(--svg-wire)" strokeWidth="1.5" />
        {/* Light arrows */}
        <line x1="224" y1="82" x2="244" y2="82" stroke="var(--accent-amber)" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="224" y1="92" x2="244" y2="92" stroke="var(--accent-amber)" strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Isolation barrier line */}
        <line x1="234" y1="56" x2="234" y2="132" stroke="var(--accent-red)" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="250" y="138" textAnchor="middle" fontSize="7.5" fill="var(--accent-red)">耐压 5000Vrms 隔离槽</text>
        {/* Zero-cross + photo triac */}
        <rect x="248" y="64" width="44" height="44" rx="4" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.3" />
        <text x="270" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-emerald)">过零</text>
        <text x="270" y="96" textAnchor="middle" fontSize="7.5" fill="var(--accent-emerald)">双向硅</text>
        <line x1="292" y1="74" x2="312" y2="74" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="292" y1="100" x2="312" y2="100" stroke="var(--svg-wire)" strokeWidth="1.5" />

        {/* Right: High Voltage AC Side */}
        <rect x="330" y="14" width="298" height="176" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="1.5" />
        <text x="479" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-red)">高压交流强电端 (220V AC)</text>

        {/* Hot line */}
        <text x="342" y="54" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">火线 L</text>
        <line x1="378" y1="50" x2="430" y2="50" stroke="var(--accent-red)" strokeWidth="2" />
        {/* Gate limit resistor from Pin 6 */}
        <line x1="312" y1="74" x2="352" y2="74" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="352" y="66" width="36" height="16" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="370" y="77" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--accent-copper)">360Ω</text>
        <line x1="388" y1="74" x2="430" y2="74" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="430" y1="50" x2="430" y2="74" stroke="var(--svg-wire)" strokeWidth="1.5" />

        {/* Pin 4 to Triac Gate */}
        <line x1="312" y1="100" x2="394" y2="100" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="356" y="95" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">触发门极 G</text>

        {/* Power TRIAC BT136 */}
        <rect x="394" y="84" width="76" height="44" rx="5" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <text x="432" y="102" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">BT136</text>
        <text x="432" y="116" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">主控 TRIAC</text>
        <line x1="430" y1="74" x2="430" y2="84" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="430" y1="128" x2="430" y2="152" stroke="var(--svg-wire)" strokeWidth="1.8" />

        {/* Snubber RC */}
        <line x1="470" y1="60" x2="508" y2="60" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <rect x="498" y="70" width="20" height="26" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <text x="524" y="86" fontSize="7.5" className="font-mono-tech" fill="var(--accent-cobalt)">39Ω</text>
        <line x1="508" y1="60" x2="508" y2="70" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <line x1="508" y1="96" x2="508" y2="112" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <line x1="498" y1="112" x2="518" y2="112" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <line x1="498" y1="118" x2="518" y2="118" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <text x="524" y="118" fontSize="7.5" className="font-mono-tech" fill="var(--accent-cobalt)">10nF</text>
        <line x1="508" y1="118" x2="508" y2="140" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <line x1="430" y1="140" x2="508" y2="140" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <line x1="430" y1="60" x2="470" y2="60" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <text x="512" y="54" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">RC 吸收</text>

        {/* Load + Neutral */}
        <line x1="430" y1="152" x2="554" y2="152" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="554" y="138" width="56" height="28" rx="4" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="582" y="156" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-primary)">AC 负载</text>
        <line x1="582" y1="166" x2="582" y2="180" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="562" y="182" textAnchor="end" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-muted)">零线 N</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 3. Ch.06 · 4线电阻触摸屏与 PT100 三线制 ---------------- */
export const TouchScreenAndRtdWireSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">传感器接线巧妙物理：4 线电阻触摸屏分压坐标扫描与 PT100 三线制抵消线阻（Scherz 6.2–6.3）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 198" className="w-full h-auto">
        {/* Left: 4-wire resistive touch */}
        <rect x="10" y="10" width="304" height="178" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="162" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">4 线电阻触摸屏 (读 X 坐标时)</text>
        {/* Top conductive layer X */}
        <rect x="58" y="48" width="208" height="72" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="36" y="88" textAnchor="end" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">X+ (5V)</text>
        <text x="272" y="88" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--text-muted)">X− (0V)</text>
        {/* Gradient ticks */}
        <text x="90" y="64" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">4V</text>
        <text x="162" y="64" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">2.5V</text>
        <text x="230" y="64" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">1V</text>
        {/* Press dot */}
        <circle cx="162" cy="88" r="6" fill="var(--accent-copper)" />
        <text x="162" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-copper)">手指按压上下层接触！</text>
        {/* Y+ probe */}
        <line x1="162" y1="120" x2="162" y2="144" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <rect x="92" y="144" width="140" height="24" rx="4" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.4" />
        <text x="162" y="160" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-emerald)">Y+ 当高阻探针 → 进 ADC</text>
        <text x="162" y="180" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">下一毫秒 X/Y 角色对调，读取 Y 坐标</text>

        {/* Right: PT100 3-wire compensation */}
        <rect x="326" y="10" width="304" height="178" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="478" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">PT100 三线制如何抵消长导线电阻？</text>

        {/* Bridge on left inside box */}
        <rect x="344" y="48" width="128" height="114" rx="6" fill="var(--bg-canvas)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="408" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-primary)">惠斯通电桥侧</text>
        <text x="408" y="86" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">上臂 R1 + R_lead1</text>
        <text x="408" y="114" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-emerald)">下臂 PT100 + R_lead2</text>
        <text x="408" y="142" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">对称入两相邻桥臂！</text>

        {/* 3 long wires */}
        <line x1="472" y1="74" x2="554" y2="74" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        <text x="513" y="69" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--accent-cobalt)">线1 (RL)</text>
        <line x1="472" y1="104" x2="554" y2="104" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="513" y="99" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--accent-emerald)">线2 (RL)</text>
        <line x1="472" y1="134" x2="554" y2="134" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <text x="513" y="129" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--accent-copper)">线3 接运放高阻端</text>

        {/* PT100 sensor */}
        <rect x="554" y="68" width="58" height="72" rx="6" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <text x="583" y="98" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">PT100</text>
        <text x="583" y="113" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">100Ω@0°C</text>
        <text x="583" y="126" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">0.385Ω/°C</text>

        <text x="478" y="178" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--accent-emerald)">线1 与线2 位于相邻桥臂 → 线阻误差自动相减归零！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 4. Ch.08 · 光电跨阻放大器 TIA 与精密半波整流 ---------------- */
export const PrecisionRectifierAndTiaSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">运放经典实战应用：跨阻 I-V 转换（光电检测）与精密半波整流（消除 0.7V 死区）（Scherz 8.17–8.18）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 205" className="w-full h-auto">
        {/* Left: Photodiode TIA */}
        <rect x="10" y="10" width="304" height="185" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="162" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">光电二极管跨阻放大器 (TIA: I → V)</text>
        {/* Photodiode at bottom left to (-) */}
        <line x1="60" y1="138" x2="60" y2="112" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <polygon points="52,112 68,112 60,96" fill="var(--accent-amber)" />
        <line x1="52" y1="96" x2="68" y2="96" stroke="var(--accent-amber)" strokeWidth="1.8" />
        <line x1="60" y1="96" x2="60" y2="76" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="60" y="152" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <text x="34" y="106" textAnchor="middle" fontSize="7.5" fill="var(--accent-amber)">光电流 I_p</text>

        {/* Feedback Rf // Cf */}
        <line x1="60" y1="76" x2="128" y2="76" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="94" y1="76" x2="94" y2="46" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <line x1="94" y1="46" x2="128" y2="46" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <rect x="128" y="38" width="44" height="16" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <text x="150" y="50" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">Rf (1MΩ)</text>
        <line x1="172" y1="46" x2="212" y2="46" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <line x1="212" y1="46" x2="212" y2="92" stroke="var(--svg-wire)" strokeWidth="1.4" />

        {/* Opamp */}
        <polygon points="128,64 128,120 182,92" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        <text x="135" y="82" fontSize="9" fontWeight="700" fill="var(--svg-wire)">−</text>
        <text x="135" y="108" fontSize="9" fontWeight="700" fill="var(--svg-wire)">+</text>
        <line x1="128" y1="104" x2="106" y2="104" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="106" y1="104" x2="106" y2="138" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="106" y="152" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <line x1="182" y1="92" x2="246" y2="92" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="252" y="96" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">Vout</text>
        <text x="162" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">Vout = I_p · Rf (虚地钳位 0V)</text>

        {/* Right: Precision half-wave rectifier */}
        <rect x="326" y="10" width="304" height="185" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="478" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">精密整流：二极管放入反馈环路内</text>
        <text x="342" y="72" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">Vin</text>
        <line x1="364" y1="68" x2="394" y2="68" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <polygon points="394,54 394,110 448,82" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="401" y="72" fontSize="9" fontWeight="700" fill="var(--svg-wire)">+</text>
        <text x="401" y="98" fontSize="9" fontWeight="700" fill="var(--svg-wire)">−</text>
        {/* Diode right at output before feedback tap */}
        <line x1="448" y1="82" x2="468" y2="82" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <polygon points="468,74 468,90 484,82" fill="var(--accent-emerald)" />
        <line x1="484" y1="74" x2="484" y2="90" stroke="var(--accent-emerald)" strokeWidth="2" />
        <line x1="484" y1="82" x2="554" y2="82" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <circle cx="516" cy="82" r="3" fill="var(--accent-emerald)" />
        {/* Feedback after diode */}
        <line x1="516" y1="82" x2="516" y2="132" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <line x1="516" y1="132" x2="378" y2="132" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <line x1="378" y1="132" x2="378" y2="94" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <line x1="378" y1="94" x2="394" y2="94" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        {/* Load R */}
        <line x1="538" y1="82" x2="538" y2="104" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="530" y="104" width="16" height="24" rx="2" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <line x1="538" y1="128" x2="538" y2="144" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="538" y="156" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <text x="560" y="86" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">Vout</text>
        <text x="478" y="176" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">运放自动抬高 0.7V 补偿压降 → 10mV 小信号也能精确整流！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 5. Ch.09 · 3阶无源 LC π型低通与高Q自举双T陷波 ---------------- */
export const TwinTAndPassiveLcSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">滤波器进阶拓扑：3 阶巴特沃斯 π 型无源 LC 滤波与有源自举高 Q 陷波器（Scherz 9.3 &amp; 9.7）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 198" className="w-full h-auto">
        {/* Left: 3rd order LC Pi lowpass */}
        <rect x="10" y="10" width="304" height="178" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="162" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">3 阶无源巴特沃斯 π 型低通 (-60dB/dec)</text>
        <text x="24" y="68" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">IN</text>
        <line x1="42" y1="64" x2="112" y2="64" stroke="var(--svg-wire)" strokeWidth="1.8" />
        {/* C1 */}
        <line x1="78" y1="64" x2="78" y2="96" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="68" y1="96" x2="88" y2="96" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
        <line x1="68" y1="104" x2="88" y2="104" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
        <line x1="78" y1="104" x2="78" y2="136" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="94" y="104" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">C1</text>

        {/* Series Inductor L2 */}
        <path d="M112,64 Q122,46 132,64 Q142,46 152,64 Q162,46 172,64 Q182,46 192,64" fill="none" stroke="var(--accent-copper)" strokeWidth="2.2" />
        <text x="152" y="46" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">L2 (归一化 2.0H)</text>
        <line x1="192" y1="64" x2="262" y2="64" stroke="var(--svg-wire)" strokeWidth="1.8" />

        {/* C3 */}
        <line x1="226" y1="64" x2="226" y2="96" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="216" y1="96" x2="236" y2="96" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
        <line x1="216" y1="104" x2="236" y2="104" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
        <line x1="226" y1="104" x2="226" y2="136" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="242" y="104" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">C3</text>

        {/* GND bus */}
        <line x1="46" y1="136" x2="262" y2="136" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="154" y="150" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">GND (两端接 50Ω 匹配源/负载)</text>
        <text x="268" y="68" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">OUT</text>
        <text x="162" y="174" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">射频与开关电源常用，无需外接供电但惧负载失配</text>

        {/* Right: Active high-Q Twin-T */}
        <rect x="326" y="10" width="304" height="178" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="478" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">有源自举高 Q 双 T 陷波器（Q 从 0.25 → 10+）</text>
        <rect x="344" y="48" width="96" height="46" rx="5" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="392" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-cobalt)">双 T 阻容网络</text>
        <text x="392" y="83" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">下端不接地而是自举</text>
        <text x="333" y="75" fontSize="8.5" className="font-mono-tech" fill="var(--accent-cobalt)">IN</text>
        <line x1="440" y1="71" x2="472" y2="71" stroke="var(--svg-wire)" strokeWidth="1.6" />
        {/* Follower A1 */}
        <polygon points="472,50 472,96 516,73" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="478" y="68" fontSize="8.5" fontWeight="700" fill="var(--svg-wire)">+</text>
        <line x1="516" y1="73" x2="594" y2="73" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="600" y="77" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">OUT</text>
        {/* Divider to bootstrap follower A2 */}
        <line x1="548" y1="73" x2="548" y2="108" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <rect x="536" y="108" width="24" height="22" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="565" y="122" fontSize="7.5" className="font-mono-tech" fill="var(--accent-copper)">k 分压</text>
        <line x1="548" y1="130" x2="548" y2="152" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <text x="548" y="164" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        {/* Feedback A2 */}
        <line x1="548" y1="100" x2="508" y2="100" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <rect x="444" y="114" width="66" height="26" rx="4" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="477" y="131" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-copper)">缓冲反馈 k·Vo</text>
        <line x1="444" y1="127" x2="392" y2="127" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <line x1="392" y1="127" x2="392" y2="94" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="442" y="176" textAnchor="middle" fontSize="8" fill="var(--accent-emerald)">Q = 1 / [4(1 − k)]，k 越接近 1 陷波坑越窄越锐！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 6. Ch.10 · 锁相环 PLL 倍频器与文氏电桥稳幅 ---------------- */
export const PllAndWienBridgeSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">高频合成与纯正弦波：CD4046 锁相环（PLL）倍频结构与文氏电桥稳幅原理（Scherz 10.3–10.4）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 200" className="w-full h-auto">
        {/* Left: PLL Block Diagram */}
        <rect x="10" y="10" width="332" height="180" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="176" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">锁相环 (PLL) 组成整数倍频器：f_out = N · f_ref</text>
        <text x="20" y="76" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">f_ref</text>
        <line x1="46" y1="72" x2="66" y2="72" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <rect x="66" y="52" width="58" height="40" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="95" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-cobalt)">鉴相器</text>
        <text x="95" y="83" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">比相位差</text>
        <line x1="124" y1="72" x2="144" y2="72" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <rect x="144" y="52" width="66" height="40" rx="4" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.5" />
        <text x="177" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-copper)">环路滤波</text>
        <text x="177" y="83" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">LPF 变直流</text>
        <line x1="210" y1="72" x2="230" y2="72" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <rect x="230" y="52" width="60" height="40" rx="4" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <text x="260" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-emerald)">VCO</text>
        <text x="260" y="83" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">压控振荡</text>
        <line x1="290" y1="72" x2="320" y2="72" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="318" y="64" textAnchor="end" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">f_out</text>

        {/* Feedback ÷N */}
        <line x1="304" y1="72" x2="304" y2="132" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="304" y1="132" x2="220" y2="132" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="144" y="114" width="76" height="36" rx="4" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="182" y="131" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">÷N 分频器</text>
        <text x="182" y="144" textAnchor="middle" fontSize="7" fill="var(--text-muted)">74HC90/计数器</text>
        <line x1="144" y1="132" x2="95" y2="132" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <line x1="95" y1="132" x2="95" y2="92" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="176" y="176" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">锁定时 f_out / N = f_ref → 晶振倍频生成射频/MCU 高频时钟</text>

        {/* Right: Wien bridge sine oscillator */}
        <rect x="354" y="10" width="276" height="180" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="492" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">文氏电桥正弦波与自动稳幅 (AGC)</text>
        {/* Opamp */}
        <polygon points="486,56 486,112 540,84" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="493" y="75" fontSize="9" fontWeight="700" fill="var(--svg-wire)">+</text>
        <text x="493" y="101" fontSize="9" fontWeight="700" fill="var(--svg-wire)">−</text>
        <line x1="540" y1="84" x2="584" y2="84" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="588" y="88" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">Vout</text>
        {/* Positive RC lead-lag network */}
        <line x1="564" y1="84" x2="564" y2="44" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <line x1="564" y1="44" x2="378" y2="44" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <rect x="366" y="54" width="64" height="32" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.3" />
        <text x="398" y="68" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent-cobalt)">串联 RC +</text>
        <text x="398" y="79" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent-cobalt)">并联 RC</text>
        <line x1="378" y1="44" x2="378" y2="54" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <line x1="430" y1="70" x2="486" y2="70" stroke="var(--accent-cobalt)" strokeWidth="1.4" />

        {/* Negative feedback with AGC bulb/diodes */}
        <line x1="564" y1="84" x2="564" y2="132" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <rect x="468" y="122" width="52" height="20" rx="3" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="494" y="136" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--accent-copper)">Rf (2R1)</text>
        <line x1="564" y1="132" x2="520" y2="132" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <line x1="468" y1="132" x2="448" y2="132" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <line x1="448" y1="132" x2="448" y2="96" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <line x1="448" y1="96" x2="486" y2="96" stroke="var(--accent-copper)" strokeWidth="1.4" />
        {/* Bulb R1 to GND */}
        <rect x="404" y="144" width="88" height="22" rx="11" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" strokeWidth="1.4" />
        <text x="448" y="159" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent-amber)">PTC 小灯泡 (稳幅)</text>
        <line x1="448" y1="132" x2="448" y2="144" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="492" y="180" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">振幅大→灯丝热阻升→增益回落至刚好 3.0！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 7. Ch.11 · 过压撬棒保护 Crowbar 与 ICL7660 电荷泵反压 ---------------- */
export const CrowbarAndChargePumpSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">电源实用绝招：SCR 过压撬棒保护（Crowbar）与 ICL7660 无电感电荷泵反压（Scherz 11.7 &amp; 11.9）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 198" className="w-full h-auto">
        {/* Left: SCR Crowbar */}
        <rect x="10" y="10" width="304" height="178" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="162" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">SCR 过压撬棒保护（宁烧保险丝，保住贵芯片）</text>
        <text x="24" y="64" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">+5V进</text>
        <line x1="56" y1="60" x2="72" y2="60" stroke="var(--svg-wire)" strokeWidth="1.8" />
        {/* Fuse */}
        <rect x="72" y="51" width="38" height="18" rx="4" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.6" />
        <path d="M76,60 Q84,53 91,60 Q98,67 106,60" fill="none" stroke="var(--accent-red)" strokeWidth="1.5" />
        <text x="91" y="45" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent-red)">快熔保险丝</text>
        <line x1="110" y1="60" x2="262" y2="60" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <text x="266" y="64" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">保护后级</text>

        {/* Zener 5.6V */}
        <line x1="138" y1="60" x2="138" y2="82" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <polygon points="130,96 146,96 138,82" fill="var(--accent-amber)" />
        <polyline points="128,84 132,82 144,82 148,80" fill="none" stroke="var(--accent-amber)" strokeWidth="1.8" />
        <text x="150" y="92" fontSize="7.5" fontWeight="700" fill="var(--accent-amber)">5.6V 齐纳</text>
        <line x1="138" y1="96" x2="138" y2="120" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="130" y="120" width="16" height="22" rx="2" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.3" />
        <line x1="138" y1="142" x2="138" y2="156" stroke="var(--svg-wire)" strokeWidth="1.5" />

        {/* SCR across rail */}
        <line x1="138" y1="112" x2="196" y2="112" stroke="var(--accent-red)" strokeWidth="1.5" />
        <line x1="216" y1="60" x2="216" y2="96" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="192" y="96" width="48" height="32" rx="4" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.6" />
        <text x="216" y="116" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">SCR</text>
        <line x1="216" y1="128" x2="216" y2="156" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <line x1="118" y1="156" x2="246" y2="156" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="162" y="176" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">一旦 &gt;6.2V 齐纳导通触发 SCR 瞬间短路→秒断保险丝</text>

        {/* Right: ICL7660 Charge Pump */}
        <rect x="326" y="10" width="304" height="178" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="478" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">ICL7660 电荷泵：仅 2 颗电容把 +5V 翻成 −5V</text>
        <rect x="412" y="54" width="110" height="82" rx="6" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        <text x="467" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">ICL7660</text>
        <text x="467" y="94" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">内置4个MOS开关</text>
        <text x="467" y="108" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">+ 10kHz 振荡器</text>
        <text x="467" y="124" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">无电感无辐射！</text>
        {/* Vin */}
        <text x="342" y="72" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+5V (Pin8)</text>
        <line x1="394" y1="68" x2="412" y2="68" stroke="var(--svg-wire)" strokeWidth="1.6" />
        {/* C_fly */}
        <line x1="392" y1="96" x2="412" y2="96" stroke="var(--accent-copper)" strokeWidth="1.5" />
        <line x1="392" y1="122" x2="412" y2="122" stroke="var(--accent-copper)" strokeWidth="1.5" />
        <rect x="344" y="92" width="48" height="34" rx="4" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.4" />
        <text x="368" y="107" textAnchor="middle" fontSize="8" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">C_fly</text>
        <text x="368" y="120" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">10µF 飞跨</text>
        {/* Vout -5V */}
        <line x1="522" y1="88" x2="554" y2="88" stroke="var(--accent-emerald)" strokeWidth="1.8" />
        <text x="558" y="92" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">−5V (Pin5)</text>
        <line x1="544" y1="88" x2="544" y2="112" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <rect x="530" y="112" width="28" height="22" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.4" />
        <text x="544" y="126" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--accent-emerald)">10µF</text>
        <line x1="544" y1="134" x2="544" y2="152" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <text x="544" y="163" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <text x="478" y="176" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">适合运放微电流负轨 (≤ 20mA)，不可推电机</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 8. Ch.13 · 单片机 MCU 内部结构解剖框图 ---------------- */
export const McuInternalBlockSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">单片机（MCU）内部全景图：单颗芯片里的 CPU、三大存储器与外设总线（Scherz 13.1）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 208" className="w-full h-auto">
        <rect x="14" y="12" width="612" height="184" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.8" />
        <text x="320" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-primary)">片上系统（SoC / MCU 芯片内部）</text>

        {/* System Bus */}
        <rect x="30" y="96" width="580" height="18" rx="4" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.2" />
        <text x="320" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">片内地址 / 数据 / 控制总线（哈佛架构将程序与数据总线分离）</text>

        {/* Top row modules */}
        <rect x="30" y="42" width="128" height="44" rx="5" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
        <text x="94" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">CPU 核心 (ALU)</text>
        <text x="94" y="75" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">取指 · 译码 · 算术判断</text>

        <rect x="172" y="42" width="124" height="44" rx="5" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="234" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-cobalt)">Flash 闪存</text>
        <text x="234" y="75" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">存程序代码 · 断电不丢</text>

        <rect x="310" y="42" width="136" height="44" rx="5" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.5" />
        <text x="378" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-copper)">SRAM + EEPROM</text>
        <text x="378" y="75" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">跑变量(断电丢) / 校准字</text>

        <rect x="460" y="42" width="150" height="44" rx="5" fill="var(--bg-canvas)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="535" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-primary)">时钟与复位看门狗</text>
        <text x="535" y="75" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">XTAL/PLL · BOR · WDT</text>

        {/* Connectors to bus */}
        {[94, 234, 378, 535].map((x) => (
          <line key={x} x1={x} y1="86" x2={x} y2="96" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        ))}

        {/* Bottom row peripherals */}
        <rect x="30" y="126" width="132" height="52" rx="5" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" strokeWidth="1.5" />
        <text x="96" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-emerald)">定时器 / PWM / 中断</text>
        <text x="96" y="159" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">精确定时与调光调速</text>
        <text x="96" y="171" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--text-muted)">Timer0/1/2 + IRQ</text>

        <rect x="176" y="126" width="136" height="52" rx="5" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="1.5" />
        <text x="244" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-copper)">模拟外设 (ADC / 比较器)</text>
        <text x="244" y="159" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">多路选通进 10–12 位采样</text>
        <text x="244" y="171" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--text-muted)">A0–A5 (要求源阻 ≤ 10kΩ)</text>

        <rect x="326" y="126" width="144" height="52" rx="5" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="398" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-cobalt)">硬件串行通信控制器</text>
        <text x="398" y="159" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">UART / SPI / I²C / USB</text>
        <text x="398" y="171" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--text-muted)">TX/RX · MOSI/SCK · SDA/SCL</text>

        <rect x="484" y="126" width="126" height="52" rx="5" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="547" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-cobalt)">通用数字 GPIO</text>
        <text x="547" y="159" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">推挽输出 / 内部弱上拉</text>
        <text x="547" y="171" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--text-muted)">单脚限流 ≤ 20–40mA</text>

        {[96, 244, 398, 547].map((x) => (
          <line key={x} x1={x} y1="114" x2={x} y2="126" stroke="var(--accent-cobalt)" strokeWidth="1.8" />
        ))}
      </svg>
    </div>
  </div>
);

/* ---------------- 9. Ch.14 · 直流电机反电动势曲线与步进电机线束识别 ---------------- */
export const DcMotorBackEmfAndStepperSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">电机核心机理：有刷直流电机反电动势与堵转电流曲线、4 线双极 vs 6 线单极步进绕组（Scherz 14.1–14.9）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 202" className="w-full h-auto">
        {/* Left: DC Motor Back-EMF & Torque-Speed-Current */}
        <rect x="10" y="10" width="304" height="182" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="162" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">直流电机等效模型与堵转危险区</text>
        {/* Equivalent circuit bar */}
        <text x="162" y="45" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-copper)">V_in = I · R_a + E_b   (转速越快 E_b 越大)</text>
        {/* Graph */}
        <line x1="52" y1="146" x2="278" y2="146" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <line x1="52" y1="62" x2="52" y2="146" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="284" y="150" fontSize="8" fill="var(--text-muted)">转速 ω</text>
        <text x="46" y="66" textAnchor="end" fontSize="8" fill="var(--text-muted)">I / τ</text>
        {/* Line from top-left (Stall) down to bottom-right (No load) */}
        <line x1="52" y1="68" x2="256" y2="138" stroke="var(--accent-red)" strokeWidth="2.4" />
        <circle cx="52" cy="68" r="4.5" fill="var(--accent-red)" />
        <text x="62" y="72" fontSize="8" fontWeight="700" fill="var(--accent-red)">堵转 I_stall = V/R_a (极易烧管！)</text>
        <circle cx="256" cy="138" r="4" fill="var(--accent-emerald)" />
        <text x="256" y="128" textAnchor="end" fontSize="8" fontWeight="700" fill="var(--accent-emerald)">空载 ω_0 (E_b ≈ V)</text>
        <text x="162" y="166" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">卡死瞬间 E_b=0 → 电流暴涨 5–10 倍</text>
        <text x="162" y="180" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--accent-cobalt)">最大输出机械功率在 ω = 50% ω_0 处</text>

        {/* Right: Stepper 4-wire vs 6-wire */}
        <rect x="326" y="10" width="304" height="182" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="478" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">步进电机引线实测识别（4 线 vs 6 线）</text>

        {/* 4-wire bipolar */}
        <text x="404" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-cobalt)">4 线双极性 (配 H 桥)</text>
        <path d="M352,72 Q364,58 376,72 Q388,58 400,72 Q412,58 424,72" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <text x="344" y="76" textAnchor="end" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">A+</text>
        <text x="430" y="76" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">A−</text>
        <path d="M352,112 Q364,98 376,112 Q388,98 400,112 Q412,98 424,112" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
        <text x="344" y="116" textAnchor="end" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">B+</text>
        <text x="430" y="116" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">B−</text>
        <text x="394" y="138" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">两两导通各 1 组</text>
        <text x="394" y="152" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">组间电阻 = ∞</text>

        {/* Divider */}
        <line x1="472" y1="44" x2="472" y2="162" stroke="var(--border-hairline)" strokeWidth="1.2" strokeDasharray="3 2" />

        {/* 6-wire unipolar */}
        <text x="550" y="48" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-copper)">6 线单极 (含中心抽头)</text>
        <path d="M498,74 Q510,60 522,74 Q534,60 546,74 Q558,60 570,74 Q582,60 594,74" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
        <line x1="546" y1="74" x2="546" y2="92" stroke="var(--accent-red)" strokeWidth="1.6" />
        <circle cx="546" cy="92" r="3" fill="var(--accent-red)" />
        <text x="552" y="96" fontSize="7.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">COM (+V)</text>
        <text x="498" y="88" textAnchor="middle" fontSize="7" fill="var(--text-muted)">R</text>
        <text x="594" y="88" textAnchor="middle" fontSize="7" fill="var(--text-muted)">R</text>

        <path d="M498,126 Q510,112 522,126 Q534,112 546,126 Q558,112 570,126 Q582,112 594,126" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
        <line x1="546" y1="126" x2="546" y2="144" stroke="var(--accent-red)" strokeWidth="1.6" />
        <circle cx="546" cy="144" r="3" fill="var(--accent-red)" />
        <text x="552" y="148" fontSize="7.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">COM2</text>
        <text x="550" y="166" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">端到端=2R，抽头=R</text>
        <text x="478" y="182" textAnchor="middle" fontSize="7.5" fill="var(--accent-emerald)">悬空抽头即可把 6 线电机当 4 线双极用！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 10. Ch.15 · 麦克风指向性与经典 LM386 音频功放 ---------------- */
export const MicPolarAndLm386Svg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">音频设计必备：麦克风指向性极坐标对比与 LM386 完整功放外围电路（Scherz 15.3 &amp; 15.10）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 202" className="w-full h-auto">
        {/* Left: Mic Polar Patterns */}
        <rect x="10" y="10" width="248" height="182" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="134" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">三大麦克风指向性极坐标</text>
        {/* Crosshair */}
        <line x1="134" y1="42" x2="134" y2="152" stroke="var(--border-hairline)" strokeWidth="1" />
        <line x1="74" y1="98" x2="194" y2="98" stroke="var(--border-hairline)" strokeWidth="1" />
        <circle cx="134" cy="98" r="42" fill="none" stroke="var(--accent-cobalt)" strokeWidth="1.6" strokeDasharray="3 2" />
        {/* Cardioid */}
        <path d="M134,58 C176,58 176,118 148,118 C139,118 136,106 134,104 C132,106 129,118 120,118 C92,118 92,58 134,58 Z" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="2" />
        {/* Bidirectional Figure-8 */}
        <circle cx="134" cy="77" r="19" fill="none" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <circle cx="134" cy="119" r="19" fill="none" stroke="var(--accent-copper)" strokeWidth="1.6" />
        <text x="134" y="48" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">0° 正前方</text>
        <text x="48" y="166" fontSize="7.5" fontWeight="700" fill="var(--accent-cobalt)">● 虚圆：全向型</text>
        <text x="140" y="166" fontSize="7.5" fontWeight="700" fill="var(--accent-emerald)">● 绿心：心形防啸叫</text>
        <text x="134" y="180" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent-copper)">○ 8字形：前后收音，侧方 90° 静音</text>

        {/* Right: LM386 Complete Circuit */}
        <rect x="270" y="10" width="360" height="182" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="450" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">LM386 完整防自激功放外围电路（增益 20–200×）</text>

        {/* Input pot */}
        <text x="284" y="72" fontSize="8" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">音频进</text>
        <line x1="286" y1="80" x2="312" y2="80" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <rect x="312" y="68" width="16" height="40" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
        <text x="320" y="120" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--text-muted)">10k电位器</text>
        <line x1="328" y1="88" x2="378" y2="88" stroke="var(--svg-wire)" strokeWidth="1.5" />

        {/* LM386 Triangle */}
        <polygon points="378,58 378,128 456,93" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="1.8" />
        <text x="418" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">LM386</text>
        <text x="383" y="84" fontSize="8" fill="var(--svg-wire)">+3</text>
        <text x="383" y="114" fontSize="8" fill="var(--svg-wire)">−2</text>
        <line x1="378" y1="110" x2="362" y2="110" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <line x1="362" y1="110" x2="362" y2="142" stroke="var(--svg-wire)" strokeWidth="1.4" />
        <text x="362" y="154" textAnchor="middle" fontSize="7" className="font-mono-tech" fill="var(--text-muted)">GND</text>

        {/* Pin 1-8 Gain Cap + Pin 7 Bypass */}
        <text x="412" y="48" textAnchor="middle" fontSize="7.5" fill="var(--accent-emerald)">Pin1-8接10µF→200×</text>
        <line x1="412" y1="52" x2="412" y2="73" stroke="var(--accent-emerald)" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="424" y="156" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">Pin7 旁路接 10µF</text>
        <line x1="418" y1="110" x2="418" y2="144" stroke="var(--accent-cobalt)" strokeWidth="1.3" strokeDasharray="3 2" />

        {/* Output coupling cap + Zobel + Speaker */}
        <line x1="456" y1="93" x2="502" y2="93" stroke="var(--svg-wire)" strokeWidth="1.8" />
        {/* Zobel RC */}
        <line x1="478" y1="93" x2="478" y2="112" stroke="var(--accent-red)" strokeWidth="1.4" />
        <rect x="470" y="112" width="16" height="20" rx="2" fill="var(--bg-canvas)" stroke="var(--accent-red)" strokeWidth="1.3" />
        <text x="492" y="125" fontSize="7" className="font-mono-tech" fill="var(--accent-red)">10Ω+47n</text>
        <line x1="478" y1="132" x2="478" y2="148" stroke="var(--accent-red)" strokeWidth="1.4" />
        <text x="478" y="162" textAnchor="middle" fontSize="7" fill="var(--accent-red)">茹贝尔防啸叫</text>

        {/* Output DC blocking 250uF */}
        <line x1="502" y1="81" x2="502" y2="105" stroke="var(--accent-emerald)" strokeWidth="2.4" />
        <line x1="510" y1="81" x2="510" y2="105" stroke="var(--accent-emerald)" strokeWidth="2.4" />
        <text x="506" y="72" textAnchor="middle" fontSize="7.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">250µF 隔直</text>
        <line x1="510" y1="93" x2="554" y2="93" stroke="var(--svg-wire)" strokeWidth="1.8" />
        <rect x="554" y="76" width="56" height="36" rx="5" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="1.6" />
        <text x="582" y="98" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-primary)">8Ω 喇叭</text>
        <line x1="582" y1="112" x2="582" y2="136" stroke="var(--svg-wire)" strokeWidth="1.5" />
        <text x="582" y="148" textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">GND</text>
        <text x="450" y="180" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">单电源输出静态为 1/2 Vcc，必经大电容隔直才能接喇叭！</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 11. Ch.16 · 裸芯片 vs 分线板 vs 认证射频模块 ---------------- */
export const BreakoutVsModuleSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">模块化硬件演进：裸芯片（QFN）→ Breakout 分线板 → 带天线认证模块（Scherz 16.2）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 192" className="w-full h-auto">
        <defs>
          <marker id="arr-mod" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent-cobalt)" />
          </marker>
        </defs>

        {/* Tier 1: Bare IC */}
        <rect x="14" y="16" width="166" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="97" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-primary)">1. 裸芯片 (QFN/BGA)</text>
        <rect x="65" y="54" width="64" height="64" rx="4" fill="var(--bg-canvas)" stroke="var(--svg-wire)" strokeWidth="2" />
        <text x="97" y="88" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">0.4mm 引脚</text>
        <text x="97" y="138" textAnchor="middle" fontSize="8" fill="var(--accent-red)">无法直接插面包板</text>
        <text x="97" y="153" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">需回流焊+阻抗匹配</text>

        <line x1="182" y1="94" x2="210" y2="94" stroke="var(--accent-cobalt)" strokeWidth="2" markerEnd="url(#arr-mod)" />

        {/* Tier 2: Breakout board */}
        <rect x="214" y="16" width="186" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="1.6" />
        <text x="307" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">2. Breakout 扩展分线板</text>
        <rect x="248" y="48" width="118" height="74" rx="5" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
        <text x="307" y="70" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-cobalt)">IC + 去耦电容 + 上拉</text>
        <text x="307" y="86" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-primary)">引出 2.54mm 排针</text>
        <text x="307" y="102" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">可选 3.3V LDO / Qwiic</text>
        <text x="307" y="142" textAnchor="middle" fontSize="8" fill="var(--accent-cobalt)">原型验证利器，看其公开</text>
        <text x="307" y="156" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">原理图可直接照搬进底板</text>

        <line x1="402" y1="94" x2="430" y2="94" stroke="var(--accent-cobalt)" strokeWidth="2" markerEnd="url(#arr-mod)" />

        {/* Tier 3: RF / Certified Module */}
        <rect x="434" y="16" width="192" height="160" rx="8" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
        <text x="530" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">3. 射频功能模块 (ESP/LoRa)</text>
        <rect x="454" y="48" width="152" height="76" rx="5" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
        <rect x="464" y="60" width="84" height="52" rx="3" fill="var(--bg-canvas)" stroke="var(--border-strong)" strokeWidth="1.3" />
        <text x="506" y="84" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-primary)">金属屏蔽罩</text>
        <text x="506" y="98" textAnchor="middle" fontSize="7" fill="var(--text-muted)">含晶振+巴伦</text>
        {/* PCB Antenna area */}
        <rect x="556" y="56" width="42" height="60" rx="2" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.2" strokeDasharray="3 2" />
        <text x="577" y="82" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent-red)">天线</text>
        <text x="577" y="95" textAnchor="middle" fontSize="7" fill="var(--accent-red)">禁铺铜</text>
        <text x="530" y="142" textAnchor="middle" fontSize="8" fill="var(--accent-emerald)">自带 FCC/SRRC 无线认证</text>
        <text x="530" y="156" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">省去高额射频测试与调匹配</text>
      </svg>
    </div>
  </div>
);

/* ---------------- 12. Appendix A · 三相 120° 波形与星形(Y)配电 220V/380V ---------------- */
export const ThreePhaseWyeDeltaSvg: React.FC = () => (
  <div className="technical-card p-5 my-4 space-y-2">
    <h3 className="font-semibold text-base">三相交流电与星形（Wye / Y）配电图解：为什么单相是 220V、工业线电压是 380V？（Scherz App.A.2）</h3>
    <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
      <svg viewBox="0 0 640 202" className="w-full h-auto">
        {/* Left: 3-phase 120 deg waveforms */}
        <rect x="10" y="10" width="292" height="182" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="156" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-cobalt)">互差 120° 的三路正弦波</text>
        <line x1="30" y1="102" x2="282" y2="102" stroke="var(--svg-wire-dim)" strokeWidth="1.2" />
        <line x1="30" y1="46" x2="30" y2="158" stroke="var(--svg-wire-dim)" strokeWidth="1.2" />
        {/* Phase A */}
        <path d="M30,102 Q62,48 94,102 T158,102 T222,102 T280,102" fill="none" stroke="var(--accent-red)" strokeWidth="2.1" />
        {/* Phase B (+120 deg) */}
        <path d="M30,140 Q52,156 72,102 Q104,48 136,102 T200,102 T264,102" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.1" />
        {/* Phase C (+240 deg) */}
        <path d="M30,64 Q60,48 82,102 Q114,156 146,102 T210,102 T274,102" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.1" />
        <text x="156" y="168" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">任意时刻三者矢量之和 = 0（平衡时零线无电流）</text>
        <text x="156" y="181" textAnchor="middle" fontSize="7.5" fill="var(--accent-cobalt)">红 A相 · 绿 B相 · 蓝 C相（功率恒定无过零死区）</text>

        {/* Right: Wye (Y) Transformer Secondary */}
        <rect x="314" y="10" width="316" height="182" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
        <text x="472" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">星形 (Wye / Y) 三相四线制出线</text>

        {/* Center star node N */}
        <circle cx="436" cy="112" r="5" fill="var(--accent-emerald)" />
        {/* Arm A (up) */}
        <line x1="436" y1="112" x2="436" y2="54" stroke="var(--accent-red)" strokeWidth="2.4" />
        <circle cx="436" cy="54" r="4" fill="var(--accent-red)" />
        <text x="436" y="45" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">L1 (A相)</text>

        {/* Arm B (bottom-left) */}
        <line x1="436" y1="112" x2="380" y2="146" stroke="var(--accent-emerald)" strokeWidth="2.4" />
        <circle cx="380" cy="146" r="4" fill="var(--accent-emerald)" />
        <text x="368" y="162" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">L2 (B相)</text>

        {/* Arm C (bottom-right) */}
        <line x1="436" y1="112" x2="492" y2="146" stroke="var(--accent-cobalt)" strokeWidth="2.4" />
        <circle cx="492" cy="146" r="4" fill="var(--accent-cobalt)" />
        <text x="506" y="162" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">L3 (C相)</text>

        {/* Neutral wire out */}
        <line x1="436" y1="112" x2="550" y2="112" stroke="var(--svg-wire)" strokeWidth="2" strokeDasharray="4 2" />
        <text x="556" y="116" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">N (零线入大地)</text>

        {/* Annotations */}
        <line x1="436" y1="54" x2="532" y2="112" stroke="var(--accent-copper)" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="540" y="76" fontSize="8.5" fontWeight="700" fill="var(--accent-copper)">相电压 V_p = 220V</text>
        <text x="540" y="89" fontSize="7.5" fill="var(--text-muted)">(任一火线对零线 N)</text>
        <text x="472" y="180" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent-red)">线电压 V_L = √3 × 220V ≈ 380V（任意两火线之间）</text>
      </svg>
    </div>
  </div>
);
