import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface ZoneSpec {
  id: string;
  num: string;
  title: string;
  parts: string;
  purpose: string;
  selectionTip: string;
  ifRemoved: string;
}

const ZONES: ZoneSpec[] = [
  {
    id: 'z-power-in',
    num: '①',
    title: '电源入口与防反接保护',
    parts: 'USB_5V · 自恢复保险丝 F1 (500mA) · 肖特基二极管 D1',
    purpose: '防止外部插错电源或后级发生意外短路时烧毁电脑 USB 口或起火。',
    selectionTip: '选用肖特基二极管（如 SS34）代替普通二极管，因为它的导通压降只有 ~0.3V，省电且不易发热（Scherz 4.2.3）。',
    ifRemoved: '后级一旦短路或接反电源，电源线直接冒烟起火，主控芯片瞬间报废。',
  },
  {
    id: 'z-ldo',
    num: '②',
    title: '5V → 3.3V 线性稳压电路 (LDO)',
    parts: 'U1 (AMS1117-3.3) · 输入电容 C1 (10µF) · 输出电容 C2 (22µF)',
    purpose: '把不稳定的 5V 降压并稳固在 3.30V 给 MCU 和传感器供电（绝对不能用电阻分压替代！）。',
    selectionTip: 'LDO 输入输出端必须按手册放置大容值稳压电容，防止 LDO 内部误差放大器自激振荡输出纹波。',
    ifRemoved: '5V 直接进 3.3V 芯片当场烧毁；只放芯片不放 C1/C2 电容会导致 3.3V 剧烈抖动，MCU 不断重启。',
  },
  {
    id: 'z-decouple',
    num: '③',
    title: 'MCU 供电与 100nF 本地去耦电容',
    parts: 'U2 (MCU 主控) · C3 (100nF / 0.1µF 陶瓷电容)',
    purpose: '充当贴在 MCU 电源脚旁的“应急小水缸”，应对数字时钟翻转时纳秒级的脉冲大电流抽水。',
    selectionTip: '必须选低 ESL 的多层陶瓷电容（MLCC），且在 PCB 上离 MCU 的 VDD/GND 引脚越近越好（Scherz 3.6.7）。',
    ifRemoved: '高频数字噪声窜入电源轨，MCU 莫名其妙死机、跑飞或 ADC 采样跳动极大。',
  },
  {
    id: 'z-reset',
    num: '④',
    title: 'RC 上电自动复位 + 手动按键电路',
    parts: 'R1 (10kΩ 上拉电阻) · C4 (100nF) · SW1 (轻触按键)',
    purpose: '通电瞬间电容 C4 电压不能突变（为 0V），把 NRST 脚短暂拉低完成复位；随后经 R1 慢慢充满至 3.3V 让芯片启动。',
    selectionTip: '时间常数 τ = 10k × 100nF = 1ms，满足大多数 MCU 复位低电平脉宽要求；同时 R1 防止输入悬空。',
    ifRemoved: '没了 R1，NRST 悬空抗干扰极差，手一碰芯片就复位；没了 C4，上电瞬间电源还没稳芯片就跑飞。',
  },
  {
    id: 'z-i2c',
    num: '⑤',
    title: 'I²C 传感器接口与 4.7kΩ 上拉电阻',
    parts: 'J1 (传感器接口) · R2, R3 (4.7kΩ 上拉至 3.3V)',
    purpose: '为开漏（Open-Drain）I²C 总线的 SDA 与 SCL 提供高电平拉升能力，保证多设备共享通信不打架。',
    selectionTip: '常规 100kHz~400kHz I²C 常用 4.7kΩ 或 2.2kΩ 上拉；阻值太大上升沿变缓，太小费电。',
    ifRemoved: '总线松手后悬空，I²C 波形永远拉不到 3.3V，传感器死活读取不到数据！',
  },
  {
    id: 'z-relay',
    num: '⑥',
    title: 'N-MOSFET 驱动继电器 + 续流二极管',
    parts: 'Q1 (N-MOS) · R4 (10kΩ 栅极下拉) · K1 (继电器) · D2 (续流二极管)',
    purpose: '用 MCU 3.3V 弱电安全控制 12V 大电流继电器；D2 保护 Q1 不被线圈断电反电动势击穿。',
    selectionTip: '选 VGS(th) < 2V 的逻辑电平 MOSFET，确保 3.3V 就能完全导通；R4 保证 MCU 启动瞬间继电器不误动作。',
    ifRemoved: '删掉 D2，继电器断开一次产生几十伏尖峰直接击穿 Q1；删掉 R4，上电初始化前继电器会乱响一通。',
  },
];

export const RealSchematicWalkthrough: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('z-power-in');
  const active = ZONES.find((z) => z.id === selectedId) || ZONES[0];

  const boxStyle = (id: string) => ({
    stroke: selectedId === id ? 'var(--accent-copper)' : 'var(--border-strong)',
    strokeWidth: selectedId === id ? 2.6 : 1.4,
    fill: selectedId === id ? 'var(--accent-copper-soft)' : 'transparent',
  });

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">综合实战：点击拆解一张完整 MCU 最小系统原理图（6 大核心区块）</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          遵循“从左到右信号流、上正下负电源布局”，点击图纸中任意虚线框区块查看每个零件存在的物理理由
        </p>
      </div>

      {/* Quick Zone Buttons */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {ZONES.map((z) => (
          <button
            key={z.id}
            onClick={() => setSelectedId(z.id)}
            className="px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: selectedId === z.id ? 'var(--accent-copper)' : 'var(--bg-canvas)',
              borderColor: selectedId === z.id ? 'var(--accent-copper)' : 'var(--border-hairline)',
              color: selectedId === z.id ? '#fff' : 'var(--text-primary)',
            }}
          >
            {z.num} {z.title}
          </button>
        ))}
      </div>

      {/* Full Schematic SVG */}
      <div className="rounded-lg border p-3 mb-4 overflow-x-auto" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <svg viewBox="0 0 780 310" className="w-full min-w-[660px] h-auto">
          {/* ZONE 1: USB 5V + Fuse + Schottky */}
          <g onClick={() => setSelectedId('z-power-in')} className="cursor-pointer">
            <rect x="12" y="18" width="150" height="125" rx="8" strokeDasharray="5 3" {...boxStyle('z-power-in')} />
            <text x="20" y="34" fontSize="10" fontWeight="700" fill="var(--accent-copper)">① 入口保护</text>
            <text x="22" y="75" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">USB_5V</text>
            <line x1="65" y1="71" x2="82" y2="71" stroke="var(--svg-wire)" strokeWidth="2" />
            <rect x="82" y="63" width="26" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="95" y="74" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">F1</text>
            <line x1="108" y1="71" x2="124" y2="71" stroke="var(--svg-wire)" strokeWidth="2" />
            <polygon points="124,62 124,80 140,71" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="140" y1="62" x2="140" y2="80" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="132" y="94" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">D1 肖特基</text>
            <line x1="140" y1="71" x2="178" y2="71" stroke="var(--accent-red)" strokeWidth="2" />
          </g>

          {/* ZONE 2: LDO 5V -> 3.3V */}
          <g onClick={() => setSelectedId('z-ldo')} className="cursor-pointer">
            <rect x="174" y="18" width="170" height="125" rx="8" strokeDasharray="5 3" {...boxStyle('z-ldo')} />
            <text x="182" y="34" fontSize="10" fontWeight="700" fill="var(--accent-copper)">② LDO 稳压</text>
            <rect x="220" y="54" width="76" height="44" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="258" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">AMS1117</text>
            <text x="258" y="88" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">U1 · 3.3V</text>
            <line x1="178" y1="71" x2="220" y2="71" stroke="var(--accent-red)" strokeWidth="2" />
            <line x1="296" y1="71" x2="360" y2="71" stroke="var(--accent-red)" strokeWidth="2.2" />
            {/* C1 & C2 */}
            <circle cx="198" cy="71" r="3" fill="var(--svg-wire)" />
            <line x1="198" y1="71" x2="198" y2="95" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="190" y1="95" x2="206" y2="95" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="190" y1="101" x2="206" y2="101" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="198" y1="101" x2="198" y2="122" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="198" y="133" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">C1 10µF</text>

            <circle cx="318" cy="71" r="3" fill="var(--svg-wire)" />
            <line x1="318" y1="71" x2="318" y2="95" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="310" y1="95" x2="326" y2="95" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="310" y1="101" x2="326" y2="101" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="318" y1="101" x2="318" y2="122" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="318" y="133" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">C2 22µF</text>
          </g>

          {/* Main 3.3V Rail */}
          <line x1="360" y1="71" x2="545" y2="71" stroke="var(--accent-red)" strokeWidth="2.4" />
          <text x="372" y="64" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+3.3V 主电源轨</text>

          {/* ZONE 3: MCU + 100nF Decoupling */}
          <g onClick={() => setSelectedId('z-decouple')} className="cursor-pointer">
            <rect x="355" y="18" width="195" height="275" rx="8" strokeDasharray="5 3" {...boxStyle('z-decouple')} />
            <text x="364" y="34" fontSize="10" fontWeight="700" fill="var(--accent-copper)">③ MCU + 本地去耦</text>
            {/* C3 100nF */}
            <circle cx="400" cy="71" r="3" fill="var(--accent-red)" />
            <line x1="400" y1="71" x2="400" y2="96" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="391" y1="96" x2="409" y2="96" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="391" y1="103" x2="409" y2="103" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="400" y1="103" x2="400" y2="122" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="390" y1="122" x2="410" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="415" y="102" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">C3 100nF</text>

            {/* MCU U2 */}
            <rect x="385" y="136" width="140" height="135" rx="6" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="455" y="164" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">U2: MCU</text>
            <line x1="455" y1="71" x2="455" y2="136" stroke="var(--accent-red)" strokeWidth="2" />
            <text x="462" y="132" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">VDD</text>
            <line x1="455" y1="271" x2="455" y2="285" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="443" y1="285" x2="467" y2="285" stroke="var(--svg-wire)" strokeWidth="2" />
          </g>

          {/* ZONE 4: RC Reset */}
          <g onClick={() => setSelectedId('z-reset')} className="cursor-pointer">
            <rect x="174" y="160" width="170" height="133" rx="8" strokeDasharray="5 3" {...boxStyle('z-reset')} />
            <text x="182" y="177" fontSize="10" fontWeight="700" fill="var(--accent-copper)">④ RC 上电与按键复位</text>
            <text x="235" y="193" fontSize="9.5" className="font-mono-tech" fill="var(--accent-red)">+3.3V</text>
            <line x1="250" y1="196" x2="250" y2="208" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <rect x="242" y="208" width="16" height="28" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="236" y="226" textAnchor="end" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">R1 10k</text>
            <line x1="250" y1="236" x2="250" y2="250" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <circle cx="250" cy="244" r="3" fill="var(--accent-cobalt)" />
            <line x1="250" y1="244" x2="385" y2="244" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <text x="378" y="239" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-cobalt)">NRST</text>
            {/* C4 + SW1 parallel to GND */}
            <line x1="240" y1="250" x2="260" y2="250" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="240" y1="256" x2="260" y2="256" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="250" y1="256" x2="250" y2="275" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="238" y1="275" x2="262" y2="275" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="266" y="264" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">C4 100nF // SW1</text>
          </g>

          {/* ZONE 5: I2C Sensor + Pull-ups */}
          <g onClick={() => setSelectedId('z-i2c')} className="cursor-pointer">
            <rect x="562" y="18" width="206" height="125" rx="8" strokeDasharray="5 3" {...boxStyle('z-i2c')} />
            <text x="570" y="34" fontSize="10" fontWeight="700" fill="var(--accent-copper)">⑤ I²C 总线与上拉电阻</text>
            <text x="586" y="55" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--accent-red)">+3.3V</text>
            <rect x="590" y="60" width="16" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
            <rect x="625" y="60" width="16" height="24" rx="2" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
            <text x="615" y="53" fontSize="8.5" className="font-mono-tech" fill="var(--accent-emerald)">R2/R3 4.7k</text>
            <line x1="525" y1="158" x2="578" y2="158" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <path d="M 598 84 L 598 102 L 668 102" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <path d="M 633 84 L 633 118 L 668 118" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2" />
            <rect x="668" y="88" width="88" height="42" rx="5" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="712" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">J1 传感器</text>
            <text x="712" y="122" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">SDA / SCL</text>
          </g>

          {/* ZONE 6: MOSFET Relay + Flyback */}
          <g onClick={() => setSelectedId('z-relay')} className="cursor-pointer">
            <rect x="562" y="160" width="206" height="133" rx="8" strokeDasharray="5 3" {...boxStyle('z-relay')} />
            <text x="570" y="177" fontSize="10" fontWeight="700" fill="var(--accent-copper)">⑥ MOSFET + 续流保护</text>
            <line x1="525" y1="226" x2="625" y2="226" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="530" y="219" fontSize="8.5" className="font-mono-tech" fill="var(--text-muted)">GPIO</text>
            <circle cx="645" cy="226" r="16" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="645" y="230" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">Q1</text>
            <rect x="688" y="196" width="52" height="32" rx="4" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
            <text x="714" y="216" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-primary)">继电器+D2</text>
            <text x="595" y="262" fontSize="8.5" className="font-mono-tech" fill="var(--accent-copper)">R4 10k 下拉</text>
          </g>
        </svg>
      </div>

      {/* Selected Zone Inspector */}
      <div className="rounded-xl border p-4 sm:p-5 space-y-3" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-bold text-base" style={{ color: 'var(--accent-copper)' }}>
            {active.num} {active.title}
          </h4>
          <span className="font-mono-tech text-xs px-2.5 py-0.5 rounded border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}>
            {active.parts}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
          <div className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}>
            <div className="font-semibold mb-1" style={{ color: 'var(--accent-cobalt)' }}>核心工作原理</div>
            <p style={{ color: 'var(--text-secondary)' }}>{active.purpose}</p>
          </div>
          <div className="p-3 rounded-lg border flex items-start gap-2" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}>
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
            <div>
              <div className="font-semibold mb-1" style={{ color: 'var(--accent-emerald)' }}>选型与画图要点</div>
              <p style={{ color: 'var(--text-secondary)' }}>{active.selectionTip}</p>
            </div>
          </div>
          <div className="p-3 rounded-lg border flex items-start gap-2" style={{ backgroundColor: 'var(--accent-red-soft)', borderColor: 'var(--border-hairline)' }}>
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
            <div>
              <div className="font-semibold mb-1" style={{ color: 'var(--accent-red)' }}>如果删掉它会怎样？</div>
              <p>{active.ifRemoved}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
