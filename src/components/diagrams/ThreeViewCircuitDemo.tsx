import React, { useState } from 'react';
import { Droplets, Cpu, CircuitBoard, Power } from 'lucide-react';

type ViewTab = 'water' | 'schematic' | 'pcb';

export const ThreeViewCircuitDemo: React.FC = () => {
  const [tab, setTab] = useState<ViewTab>('schematic');
  const [switchClosed, setSwitchClosed] = useState(true);

  const tabs: { id: ViewTab; label: string; sub: string; icon: React.ReactNode }[] = [
    { id: 'water', label: '① 水流类比视图', sub: 'Scherz 2.3.5 物理直觉', icon: <Droplets className="w-4 h-4" /> },
    { id: 'schematic', label: '② 逻辑原理图视图', sub: '表达“谁连着谁”', icon: <Cpu className="w-4 h-4" /> },
    { id: 'pcb', label: '③ 物理 PCB 布局视图', sub: '表达“实际长在哪”', icon: <CircuitBoard className="w-4 h-4" /> },
  ];

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互图解：同一电路的三种世界观</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            同一个「5V 电池 + 开关 + 330Ω 限流电阻 + LED」电路，切换标签并点击开关体验三层抽象
          </p>
        </div>
        <button
          onClick={() => setSwitchClosed((v) => !v)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-all self-start sm:self-auto"
          style={{
            backgroundColor: switchClosed ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
            borderColor: switchClosed ? 'var(--accent-emerald)' : 'var(--border-strong)',
            color: switchClosed ? 'var(--accent-emerald)' : 'var(--text-secondary)',
          }}
        >
          <Power className="w-3.5 h-3.5" />
          <span>开关状态：{switchClosed ? '闭合 (通电发光)' : '断开 (无电流)'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-2.5 p-2.5 rounded-lg border text-left cursor-pointer transition-all"
              style={{
                backgroundColor: active ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                borderColor: active ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                color: active ? 'var(--accent-cobalt)' : 'var(--text-primary)',
              }}
            >
              <span className="shrink-0">{t.icon}</span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold truncate">{t.label}</span>
                <span className="block text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {t.sub}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* SVG Canvas */}
      <div
        className="rounded-lg border p-3 sm:p-4 overflow-hidden"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
      >
        {tab === 'water' && (
          <svg viewBox="0 0 680 270" className="w-full h-auto">
            {/* Water Pipes Loop */}
            <path
              d="M 110 75 L 570 75 L 570 205 L 110 205 Z"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="18"
              strokeLinejoin="round"
            />
            <path
              d="M 110 75 L 570 75 L 570 205 L 110 205 Z"
              fill="none"
              stroke={switchClosed ? 'var(--accent-cobalt)' : 'var(--bg-elevated)'}
              strokeWidth="12"
              strokeLinejoin="round"
              opacity={switchClosed ? 0.35 : 0.9}
            />
            {switchClosed && (
              <path
                d="M 110 75 L 570 75 L 570 205 L 110 205 Z"
                fill="none"
                stroke="var(--accent-cobalt)"
                strokeWidth="3"
                className="wire-flow-active"
              />
            )}

            {/* Pump = Battery */}
            <g transform="translate(70, 105)">
              <rect
                x="0"
                y="0"
                width="80"
                height="70"
                rx="10"
                fill="var(--bg-surface)"
                stroke="var(--accent-cobalt)"
                strokeWidth="2.5"
              />
              <circle cx="40" cy="35" r="18" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <path d="M 40 23 L 40 47 M 32 31 L 40 23 L 48 31" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.5" strokeLinecap="round" />
              <text x="40" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-primary)">
                水泵 = 5V 电池
              </text>
              <text x="40" y="103" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                提供水压差（电压）
              </text>
            </g>

            {/* Valve = Switch */}
            <g
              transform="translate(225, 45)"
              onClick={() => setSwitchClosed((v) => !v)}
              className="cursor-pointer"
            >
              <rect
                x="0"
                y="0"
                width="90"
                height="58"
                rx="8"
                fill="var(--bg-surface)"
                stroke={switchClosed ? 'var(--accent-emerald)' : 'var(--accent-red)'}
                strokeWidth="2"
              />
              <line
                x1="45"
                y1="14"
                x2="45"
                y2="46"
                stroke={switchClosed ? 'var(--accent-emerald)' : 'var(--accent-red)'}
                strokeWidth={switchClosed ? '3' : '8'}
                strokeLinecap="round"
                transform={switchClosed ? 'rotate(90 45 30)' : ''}
              />
              <text x="45" y="-10" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-primary)">
                水闸 = 开关 ({switchClosed ? '开闸' : '关闸'})
              </text>
            </g>

            {/* Narrow Pipe = Resistor */}
            <g transform="translate(385, 53)">
              <rect
                x="0"
                y="0"
                width="115"
                height="44"
                rx="6"
                fill="var(--bg-surface)"
                stroke="var(--accent-copper)"
                strokeWidth="2"
              />
              <path d="M 8 15 L 107 15 M 8 29 L 107 29" stroke="var(--accent-copper)" strokeWidth="2" />
              <path d="M 15 15 L 30 20 L 85 20 L 100 15 M 15 29 L 30 24 L 85 24 L 100 29" fill="none" stroke="var(--accent-copper)" strokeWidth="2" />
              <text x="57" y="-12" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-primary)">
                变窄管道 = 330Ω 电阻
              </text>
            </g>

            {/* Waterwheel = LED */}
            <g transform="translate(525, 105)">
              <rect
                x="0"
                y="0"
                width="90"
                height="72"
                rx="10"
                fill="var(--bg-surface)"
                stroke={switchClosed ? 'var(--accent-copper)' : 'var(--border-strong)'}
                strokeWidth="2.5"
              />
              <circle
                cx="45"
                cy="36"
                r="20"
                fill={switchClosed ? 'rgba(245, 158, 11, 0.25)' : 'var(--bg-elevated)'}
                stroke={switchClosed ? 'var(--accent-copper)' : 'var(--text-muted)'}
                strokeWidth="2"
              />
              <path d="M 45 16 L 45 56 M 25 36 L 65 36" stroke={switchClosed ? 'var(--accent-copper)' : 'var(--text-muted)'} strokeWidth="2.5" />
              <text x="45" y="90" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-primary)">
                水轮机 = LED
              </text>
              <text x="45" y="105" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                {switchClosed ? '水流推动做功发光' : '无水流停止转动'}
              </text>
            </g>

            {/* Return pipe label */}
            <text x="340" y="232" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
              回流蓄水池 (GND 参考零电位) —— 电流必须形成完整闭合回路
            </text>
          </svg>
        )}

        {tab === 'schematic' && (
          <svg viewBox="0 0 680 270" className="w-full h-auto">
            {/* Wires */}
            <path
              d="M 120 110 L 120 65 L 220 65"
              fill="none"
              stroke={switchClosed ? 'var(--accent-cobalt)' : 'var(--svg-wire)'}
              strokeWidth="2.4"
            />
            <path
              d="M 285 65 L 365 65"
              fill="none"
              stroke={switchClosed ? 'var(--accent-cobalt)' : 'var(--svg-wire)'}
              strokeWidth="2.4"
              className={switchClosed ? 'wire-flow-active' : ''}
            />
            <path
              d="M 455 65 L 550 65 L 550 110"
              fill="none"
              stroke={switchClosed ? 'var(--accent-cobalt)' : 'var(--svg-wire)'}
              strokeWidth="2.4"
              className={switchClosed ? 'wire-flow-active' : ''}
            />
            <path
              d="M 550 165 L 550 210 L 120 210 L 120 155"
              fill="none"
              stroke="var(--svg-wire)"
              strokeWidth="2.4"
            />

            {/* Battery BT1 */}
            <line x1="100" y1="110" x2="140" y2="110" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="109" y1="122" x2="131" y2="122" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="100" y1="134" x2="140" y2="134" stroke="var(--svg-wire)" strokeWidth="3" />
            <line x1="109" y1="146" x2="131" y2="146" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="120" y1="146" x2="120" y2="155" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <text x="82" y="128" textAnchor="end" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              BT1
            </text>
            <text x="82" y="144" textAnchor="end" fontSize="11" className="font-mono-tech" fill="var(--accent-cobalt)">
              5V DC
            </text>
            <text x="132" y="102" fontSize="12" fontWeight="700" fill="var(--accent-red)">+</text>

            {/* Net Label VCC */}
            <text x="170" y="55" textAnchor="middle" fontSize="11" className="font-mono-tech" fill="var(--accent-cobalt)">
              Net: VCC (+5V)
            </text>

            {/* Switch SW1 */}
            <g onClick={() => setSwitchClosed((v) => !v)} className="cursor-pointer">
              <rect x="210" y="38" width="85" height="44" fill="transparent" />
              <circle cx="220" cy="65" r="3.5" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <circle cx="285" cy="65" r="3.5" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <line
                x1="223"
                y1="64"
                x2={switchClosed ? '282' : '274'}
                y2={switchClosed ? '64' : '40'}
                stroke={switchClosed ? 'var(--accent-emerald)' : 'var(--accent-red)'}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="252" y="28" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
                SW1 (点击切换)
              </text>
            </g>

            {/* Resistor R1 */}
            <polyline
              points="365,65 375,65 381,53 393,77 405,53 417,77 429,53 441,77 447,65 455,65"
              fill="none"
              stroke="var(--svg-wire)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <text x="410" y="34" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              R1
            </text>
            <text x="410" y="96" textAnchor="middle" fontSize="11" className="font-mono-tech" fill="var(--accent-copper)">
              330Ω, 1/4W
            </text>
            <text x="325" y="55" textAnchor="middle" fontSize="10.5" className="font-mono-tech" fill="var(--text-muted)">
              Net: SW_OUT
            </text>
            <text x="502" y="55" textAnchor="middle" fontSize="10.5" className="font-mono-tech" fill="var(--text-muted)">
              Net: LED_A
            </text>

            {/* LED D1 */}
            {switchClosed && (
              <circle cx="550" cy="138" r="28" fill="rgba(245, 158, 11, 0.22)" />
            )}
            <polygon
              points="534,122 566,122 550,150"
              fill={switchClosed ? 'var(--accent-copper)' : 'var(--bg-surface)'}
              stroke="var(--svg-wire)"
              strokeWidth="2.4"
            />
            <line x1="533" y1="150" x2="567" y2="150" stroke="var(--svg-wire)" strokeWidth="2.6" />
            <line x1="550" y1="110" x2="550" y2="122" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <line x1="550" y1="150" x2="550" y2="165" stroke="var(--svg-wire)" strokeWidth="2.4" />
            {/* Light arrows */}
            <path d="M 573 128 L 588 115 M 581 115 L 588 115 L 587 122" fill="none" stroke={switchClosed ? 'var(--accent-copper)' : 'var(--text-muted)'} strokeWidth="1.8" />
            <path d="M 577 140 L 592 127 M 585 127 L 592 127 L 591 134" fill="none" stroke={switchClosed ? 'var(--accent-copper)' : 'var(--text-muted)'} strokeWidth="1.8" />
            <text x="598" y="142" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
              D1 (LED)
            </text>

            {/* Ground Symbol */}
            <circle cx="335" cy="210" r="4" fill="var(--svg-wire)" />
            <line x1="335" y1="210" x2="335" y2="230" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <line x1="319" y1="230" x2="351" y2="230" stroke="var(--svg-wire)" strokeWidth="2.4" />
            <line x1="324" y1="237" x2="346" y2="237" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="329" y1="244" x2="341" y2="244" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <text x="362" y="236" fontSize="11" className="font-mono-tech" fill="var(--text-secondary)">
              GND (0V 参考点)
            </text>
          </svg>
        )}

        {tab === 'pcb' && (
          <svg viewBox="0 0 680 270" className="w-full h-auto">
            {/* FR4 Board */}
            <rect x="65" y="25" width="550" height="215" rx="12" fill="var(--svg-pcb-bg)" stroke="#2E6F54" strokeWidth="3" />
            {/* Mounting holes */}
            {[
              [85, 45],
              [595, 45],
              [85, 220],
              [595, 220],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="7" fill="var(--bg-canvas)" stroke="var(--svg-pcb-pad)" strokeWidth="2.5" />
            ))}

            {/* Copper traces */}
            <path
              d="M 155 110 L 155 75 L 260 75"
              fill="none"
              stroke={switchClosed ? '#EF4444' : '#B91C1C'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 320 75 L 395 75"
              fill="none"
              stroke={switchClosed ? '#F59E0B' : '#B45309'}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 465 75 L 525 75 L 525 115"
              fill="none"
              stroke={switchClosed ? '#38BDF8' : '#0284C7'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 525 165 L 525 195 L 155 195 L 155 155"
              fill="none"
              stroke="#22C55E"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Battery Holder Footprint */}
            <rect x="115" y="95" width="80" height="75" rx="6" fill="none" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="155" cy="110" r="10" fill="var(--svg-pcb-pad)" />
            <circle cx="155" cy="110" r="4" fill="var(--svg-pcb-bg)" />
            <circle cx="155" cy="155" r="10" fill="var(--svg-pcb-pad)" />
            <circle cx="155" cy="155" r="4" fill="var(--svg-pcb-bg)" />
            <text x="155" y="137" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="#F8FAFC">
              BT1 (PH2.0)
            </text>

            {/* Switch SMD Footprint */}
            <g onClick={() => setSwitchClosed((v) => !v)} className="cursor-pointer">
              <rect x="248" y="55" width="84" height="40" rx="4" fill="rgba(255,255,255,0.06)" stroke="#E2E8F0" strokeWidth="1.5" />
              <rect x="252" y="65" width="16" height="20" rx="2" fill="var(--svg-pcb-pad)" />
              <rect x="312" y="65" width="16" height="20" rx="2" fill="var(--svg-pcb-pad)" />
              <rect
                x="275"
                y="67"
                width="30"
                height="16"
                rx="3"
                fill={switchClosed ? '#34D399' : '#64748B'}
              />
              <text x="290" y="112" textAnchor="middle" fontSize="11" className="font-mono-tech" fill="#F8FAFC">
                SW1 (拨动开关)
              </text>
            </g>

            {/* Resistor 0805 SMD Footprint */}
            <rect x="387" y="59" width="86" height="32" fill="none" stroke="#E2E8F0" strokeWidth="1.3" />
            <rect x="391" y="63" width="18" height="24" rx="2" fill="var(--svg-pcb-pad)" />
            <rect x="451" y="63" width="18" height="24" rx="2" fill="var(--svg-pcb-pad)" />
            <rect x="409" y="66" width="42" height="18" fill="#1E293B" />
            <text x="430" y="79" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="#E2E8F0">
              331
            </text>
            <text x="430" y="108" textAnchor="middle" fontSize="11" className="font-mono-tech" fill="#F8FAFC">
              R1 (0805 贴片)
            </text>

            {/* LED Footprint */}
            <circle cx="525" cy="140" r="22" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
            <rect x="513" y="107" width="24" height="14" rx="2" fill="var(--svg-pcb-pad)" />
            <rect x="513" y="159" width="24" height="14" rx="2" fill="var(--svg-pcb-pad)" />
            <circle cx="525" cy="140" r="10" fill={switchClosed ? '#FBBF24' : '#475569'} />
            <text x="556" y="144" fontSize="11" className="font-mono-tech" fill="#F8FAFC">
              D1 (5mm)
            </text>

            <text x="340" y="224" textAnchor="middle" fontSize="11" fill="#A7F3D0">
              PCB 视图关心的是：真实封装尺寸 (mm)、焊盘间距、铜箔线宽与物理打孔位置
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};
