import React, { useState } from 'react';
import { AlertOctagon } from 'lucide-react';

type HBridgeState = 'forward' | 'reverse' | 'brake' | 'coast' | 'shoot';

export const HBridgeMotorLab: React.FC = () => {
  const [state, setState] = useState<HBridgeState>('forward');

  const q1 = state === 'forward' || state === 'shoot'; // Top-Left
  const q2 = state === 'reverse' || state === 'brake' || state === 'shoot'; // Bottom-Left
  const q3 = state === 'reverse'; // Top-Right
  const q4 = state === 'forward' || state === 'brake'; // Bottom-Right

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">交互实验室：H 桥 (H-Bridge) 直流电机正反转与防直通死区（Scherz 14.3）</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          4 颗 MOSFET 摆成字母“H”的形状控制同一台电机。点击不同工作模式，特别留意“同侧上下管同时导通”的灾难！
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: 'forward' as const, label: '① 正转 (Q1+Q4 导通)' },
          { id: 'reverse' as const, label: '② 反转 (Q3+Q2 导通)' },
          { id: 'brake' as const, label: '③ 能耗刹车 (Q2+Q4 导通)' },
          { id: 'coast' as const, label: '④ 自由滑行 (全关)' },
          { id: 'shoot' as const, label: '⚠ 致命直通 (Q1+Q2 同时导通!)' },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setState(btn.id)}
            className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor:
                state === btn.id
                  ? btn.id === 'shoot'
                    ? 'var(--accent-red)'
                    : 'var(--accent-cobalt)'
                  : 'var(--bg-canvas)',
              borderColor: btn.id === 'shoot' ? 'var(--accent-red)' : 'var(--border-hairline)',
              color: state === btn.id ? '#fff' : btn.id === 'shoot' ? 'var(--accent-red)' : 'var(--text-primary)',
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border p-3 mb-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <svg viewBox="0 0 540 230" className="w-full h-auto">
          {/* Top +12V Rail & Bottom GND Rail */}
          <text x="270" y="20" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
            +12V 电机电源
          </text>
          <line x1="150" y1="30" x2="390" y2="30" stroke="var(--accent-red)" strokeWidth="2.6" />
          <line x1="150" y1="195" x2="390" y2="195" stroke="var(--svg-wire)" strokeWidth="2.6" />
          <text x="270" y="213" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
            GND (0V)
          </text>

          {/* Left Arm */}
          <line x1="160" y1="30" x2="160" y2="195" stroke="var(--svg-wire)" strokeWidth="2.2" />
          {/* Right Arm */}
          <line x1="380" y1="30" x2="380" y2="195" stroke="var(--svg-wire)" strokeWidth="2.2" />
          {/* Crossbar with Motor */}
          <line x1="160" y1="112" x2="380" y2="112" stroke="var(--svg-wire)" strokeWidth="2.4" />

          {/* Active Current Flows */}
          {state === 'forward' && (
            <path d="M 160 30 L 160 112 L 380 112 L 380 195" fill="none" stroke="var(--accent-emerald)" strokeWidth="4" className="wire-flow-active" />
          )}
          {state === 'reverse' && (
            <path d="M 380 30 L 380 112 L 160 112 L 160 195" fill="none" stroke="var(--accent-cobalt)" strokeWidth="4" className="wire-flow-active" />
          )}
          {state === 'brake' && (
            <path d="M 160 112 L 380 112 L 380 195 L 160 195 Z" fill="none" stroke="var(--accent-copper)" strokeWidth="3.5" className="wire-flow-active" />
          )}
          {state === 'shoot' && (
            <line x1="160" y1="30" x2="160" y2="195" stroke="var(--accent-red)" strokeWidth="5.5" className="wire-flow-active" />
          )}

          {/* 4 Switches Q1..Q4 */}
          {[
            { x: 132, y: 52, name: 'Q1', on: q1, desc: '左上' },
            { x: 132, y: 136, name: 'Q2', on: q2, desc: '左下' },
            { x: 352, y: 52, name: 'Q3', on: q3, desc: '右上' },
            { x: 352, y: 136, name: 'Q4', on: q4, desc: '右下' },
          ].map((sw) => (
            <g key={sw.name}>
              <rect
                x={sw.x}
                y={sw.y}
                width="56"
                height="38"
                rx="6"
                fill={sw.on ? (state === 'shoot' && (sw.name === 'Q1' || sw.name === 'Q2') ? 'var(--accent-red)' : 'var(--accent-emerald)') : 'var(--bg-surface)'}
                stroke={sw.on ? 'var(--bg-surface)' : 'var(--border-strong)'}
                strokeWidth="2"
              />
              <text x={sw.x + 28} y={sw.y + 17} textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill={sw.on ? '#fff' : 'var(--text-primary)'}>
                {sw.name} ({sw.on ? 'ON' : 'OFF'})
              </text>
              <text x={sw.x + 28} y={sw.y + 31} textAnchor="middle" fontSize="8.5" fill={sw.on ? '#F8FAFC' : 'var(--text-muted)'}>
                {sw.desc}
              </text>
            </g>
          ))}

          {/* Center DC Motor */}
          <circle cx="270" cy="112" r="30" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.6" />
          <text x="270" y="109" textAnchor="middle" fontSize="14" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
            M
          </text>
          <text x="270" y="125" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-primary)">
            {state === 'forward' ? '↻ 顺时针正转' : state === 'reverse' ? '↺ 逆时针反转' : state === 'brake' ? '■ 短路能耗刹车' : state === 'coast' ? '自由滑行' : '电源直接炸裂!'}
          </text>

          {state === 'shoot' && (
            <g transform="translate(20, 86)">
              <rect x="0" y="0" width="102" height="46" rx="6" fill="var(--accent-red)" />
              <text x="51" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">🔥 Shoot-Through</text>
              <text x="51" y="36" textAnchor="middle" fontSize="9" fill="#FEE2E2">12V 直通 GND!</text>
            </g>
          )}
        </svg>
      </div>

      <div className="p-3 rounded-lg border text-xs leading-relaxed flex items-start gap-2" style={{ backgroundColor: state === 'shoot' ? 'var(--accent-red-soft)' : 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
        {state === 'shoot' && <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />}
        <span>
          <strong>为什么硬件工程师对 H 桥极其小心（Scherz 14.3）：</strong>
          同一竖臂上的两个开关（如 <code>Q1</code> 和 <code>Q2</code>）绝对不能在同一时刻同时导通！哪怕在正反转切换的 100 纳秒瞬间，如果上管还没关透下管就打开，就会发生“直通（Shoot-Through）”烧毁整颗驱动桥。因此专业驱动芯片（如 L298N / DRV8833）都会在内部硬编码插入几百纳秒的<strong>死区时间（Dead Time：先全关、等关透、再开另一边）</strong>。
        </span>
      </div>
    </div>
  );
};
