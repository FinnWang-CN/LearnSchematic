import React, { useState } from 'react';
import { AlertOctagon, Power, ShieldCheck } from 'lucide-react';

export const TransistorSwitchLab: React.FC = () => {
  const [kind, setKind] = useState<'mosfet' | 'bjt'>('mosfet');
  const [gpioHigh, setGpioHigh] = useState(true);
  const [hasFlyback, setHasFlyback] = useState(true);

  const kickbackDanger = !gpioHigh && !hasFlyback;

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互实验室：用 MCU 3.3V 引脚开关 12V 继电器（与续流二极管保命原理）</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            切换开关管类型、MCU 电平与“是否安装续流二极管”，直观理解 BJT 与 MOSFET 的区别及电感反电动势危害
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex rounded-lg border p-1" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
          <button
            onClick={() => setKind('mosfet')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: kind === 'mosfet' ? 'var(--accent-cobalt)' : 'transparent',
              color: kind === 'mosfet' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            N-MOSFET (电压控闸门)
          </button>
          <button
            onClick={() => setKind('bjt')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: kind === 'bjt' ? 'var(--accent-cobalt)' : 'transparent',
              color: kind === 'bjt' ? '#fff' : 'var(--text-secondary)',
            }}
          >
            NPN 三极管 (电流控阀门)
          </button>
        </div>

        <button
          onClick={() => setGpioHigh((v) => !v)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: gpioHigh ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
            borderColor: gpioHigh ? 'var(--accent-emerald)' : 'var(--border-strong)',
            color: gpioHigh ? 'var(--accent-emerald)' : 'var(--text-primary)',
          }}
        >
          <Power className="w-3.5 h-3.5" />
          <span>MCU 引脚：{gpioHigh ? '3.3V (开灯吸合)' : '0V (瞬间断开)'}</span>
        </button>

        <button
          onClick={() => setHasFlyback((v) => !v)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: hasFlyback ? 'var(--accent-cobalt-soft)' : 'var(--accent-red-soft)',
            borderColor: hasFlyback ? 'var(--accent-cobalt)' : 'var(--accent-red)',
            color: hasFlyback ? 'var(--accent-cobalt)' : 'var(--accent-red)',
          }}
        >
          {hasFlyback ? <ShieldCheck className="w-3.5 h-3.5" /> : <AlertOctagon className="w-3.5 h-3.5" />}
          <span>续流二极管 D1：{hasFlyback ? '已安装 (安全)' : '已拆除 (危险!)'}</span>
        </button>
      </div>

      {/* SVG Schematic */}
      <div
        className="rounded-lg border p-3 sm:p-4 mb-4"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
      >
        <svg viewBox="0 0 660 250" className="w-full h-auto">
          {/* +12V Supply */}
          <text x="380" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
            +12V 继电器供电
          </text>
          <line x1="330" y1="32" x2="465" y2="32" stroke="var(--accent-red)" strokeWidth="2.5" />

          {/* Relay Coil L1 */}
          <line x1="380" y1="32" x2="380" y2="55" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <rect
            x="355"
            y="55"
            width="50"
            height="56"
            rx="5"
            fill={gpioHigh ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)'}
            stroke={gpioHigh ? 'var(--accent-emerald)' : 'var(--svg-wire)'}
            strokeWidth="2.2"
          />
          <text x="380" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
            线圈 L1
          </text>
          <text x="380" y="96" textAnchor="middle" fontSize="9.5" fill={gpioHigh ? 'var(--accent-emerald)' : 'var(--text-muted)'}>
            {gpioHigh ? '吸合中!' : '已断电'}
          </text>
          <line x1="380" y1="111" x2="380" y2="142" stroke="var(--svg-wire)" strokeWidth="2.2" />

          {/* Flyback Diode D1 */}
          {hasFlyback ? (
            <g>
              <line x1="380" y1="45" x2="455" y2="45" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <line x1="380" y1="122" x2="455" y2="122" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <circle cx="380" cy="45" r="3.5" fill="var(--accent-cobalt)" />
              <circle cx="380" cy="122" r="3.5" fill="var(--accent-cobalt)" />
              <line x1="455" y1="45" x2="455" y2="122" stroke="var(--accent-cobalt)" strokeWidth="2" />
              {/* Diode pointing UP */}
              <polygon points="442,92 468,92 455,70" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
              <line x1="442" y1="70" x2="468" y2="70" stroke="var(--accent-cobalt)" strokeWidth="2.5" />
              <text x="478" y="82" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                D1 续流二极管
              </text>
              <text x="478" y="96" fontSize="9.5" fill="var(--text-secondary)">
                {!gpioHigh ? '✓ 断电瞬间把线圈储能循环泄放!' : '平时反偏截止不导通'}
              </text>
              {!gpioHigh && (
                <path
                  d="M 380 55 L 380 45 L 455 45 L 455 122 L 380 122 L 380 111"
                  fill="none"
                  stroke="var(--accent-emerald)"
                  strokeWidth="2.6"
                  className="wire-flow-active"
                />
              )}
            </g>
          ) : (
            <g>
              <rect x="430" y="65" width="165" height="36" rx="6" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.8" />
              <text x="512" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-red)">
                ✗ 未接 D1 续流二极管!
              </text>
            </g>
          )}

          {/* MCU GPIO Input */}
          <rect x="25" y="142" width="115" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
          <text x="82" y="162" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
            MCU GPIO
          </text>
          <text x="82" y="177" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-primary)">
            输出 {gpioHigh ? '3.3V' : '0V'}
          </text>

          {/* Series Resistor + Pull-down */}
          <line x1="140" y1="164" x2="180" y2="164" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <rect x="180" y="155" width="48" height="18" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
          <text x="204" y="168" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
            {kind === 'mosfet' ? '100Ω' : '1kΩ'}
          </text>
          <text x="204" y="148" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
            {kind === 'mosfet' ? 'Rg 阻尼' : 'Rb 限流'}
          </text>

          {/* Gate pull-down for MOSFET */}
          {kind === 'mosfet' && (
            <g>
              <line x1="228" y1="164" x2="345" y2="164" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <circle cx="265" cy="164" r="3.5" fill="var(--accent-copper)" />
              <line x1="265" y1="164" x2="265" y2="182" stroke="var(--svg-wire)" strokeWidth="2" />
              <rect x="256" y="182" width="18" height="32" rx="2" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
              <line x1="265" y1="214" x2="265" y2="232" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="253" y1="232" x2="277" y2="232" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="248" y="202" textAnchor="end" fontSize="9" className="font-mono-tech" fill="var(--accent-copper)">
                10k 下拉防悬空
              </text>
            </g>
          )}
          {kind === 'bjt' && (
            <line x1="228" y1="164" x2="352" y2="164" stroke="var(--svg-wire)" strokeWidth="2.2" />
          )}

          {/* Transistor Q1 */}
          <circle
            cx="368"
            cy="164"
            r="24"
            fill={kickbackDanger ? 'var(--accent-red-soft)' : 'var(--bg-surface)'}
            stroke={kickbackDanger ? 'var(--accent-red)' : 'var(--svg-wire)'}
            strokeWidth="2.2"
          />
          <text x="405" y="168" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
            Q1 ({kind === 'mosfet' ? 'N-MOS' : 'NPN'})
          </text>
          <line x1="380" y1="188" x2="380" y2="232" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <line x1="366" y1="232" x2="394" y2="232" stroke="var(--svg-wire)" strokeWidth="2.4" />
          <line x1="371" y1="238" x2="389" y2="238" stroke="var(--svg-wire)" strokeWidth="1.8" />

          {/* Active conduction highlight */}
          {gpioHigh && (
            <path d="M 380 32 L 380 142 M 380 188 L 380 232" fill="none" stroke="var(--accent-emerald)" strokeWidth="3" className="wire-flow-active" />
          )}

          {/* Voltage spike explosion */}
          {kickbackDanger && (
            <g transform="translate(415, 118)">
              <rect x="0" y="0" width="225" height="44" rx="6" fill="var(--accent-red)" />
              <text x="112" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                ⚡ 反电动势 +80V 高压尖峰!
              </text>
              <text x="112" y="35" textAnchor="middle" fontSize="9.5" fill="#FEE2E2">
                V = L·di/dt 瞬间击穿 Q1 开关管!
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Explanation bar */}
      <div className="p-3.5 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
        {kind === 'mosfet' ? (
          <p>
            <strong>N-MOSFET 开关要点：</strong>栅极（Gate）靠电场电压控制，几乎不耗稳态电流，导通内阻极低不发热；但栅极像极高阻抗电容，如果 MCU 重启未初始化引脚处于悬空状态，MOSFET 可能被静电误打开，因此务必加一颗 <strong>10kΩ 栅极下拉电阻</strong>锁死关闭状态。
          </p>
        ) : (
          <p>
            <strong>NPN 三极管开关要点：</strong>基极（Base）和发射极之间相当于一颗 0.7V 二极管，因此<strong>必须串联 Rb 限流电阻</strong>（如 1kΩ），否则 MCU 的 3.3V 直接灌入基极会烧毁三极管或单片机 IO 口！
          </p>
        )}
      </div>
    </div>
  );
};
