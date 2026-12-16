import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ArrowRightLeft } from 'lucide-react';

type FootprintVariant = 'sot23' | 'to220' | 'buggy';

export const SymbolToFootprintDemo: React.FC = () => {
  const [variant, setVariant] = useState<FootprintVariant>('sot23');

  const isBug = variant === 'buggy';

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">交互演示：Symbol（符号）与 Footprint（封装）的一对多绑定与错位灾难</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            同一个 N 沟道 MOSFET 符号，可以绑定不同尺寸的物理焊盘；一旦 Pin 号与 Pad 号映射反了，后果不堪设想
          </p>
        </div>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: 'sot23' as const, label: '正确绑定 1：SOT-23 微型贴片封装' },
          { id: 'to220' as const, label: '正确绑定 2：TO-220 大功率直插封装' },
          { id: 'buggy' as const, label: '⚠ 模拟建库事故：2/3 脚映射反了！' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setVariant(item.id)}
            className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor:
                variant === item.id
                  ? item.id === 'buggy'
                    ? 'var(--accent-red-soft)'
                    : 'var(--accent-cobalt-soft)'
                  : 'var(--bg-canvas)',
              borderColor:
                variant === item.id
                  ? item.id === 'buggy'
                    ? 'var(--accent-red)'
                    : 'var(--accent-cobalt)'
                  : 'var(--border-hairline)',
              color:
                variant === item.id
                  ? item.id === 'buggy'
                    ? 'var(--accent-red)'
                    : 'var(--accent-cobalt)'
                  : 'var(--text-primary)',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Visual Mapping SVG */}
      <div
        className="rounded-lg border p-3 sm:p-4"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
      >
        <svg viewBox="0 0 680 230" className="w-full h-auto">
          {/* Left: Schematic Symbol */}
          <rect x="25" y="20" width="210" height="190" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeWidth="1.5" />
          <text x="130" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-cobalt)">
            逻辑层：Symbol (接口定义)
          </text>
          <g transform="translate(65, 62)" stroke="var(--svg-wire)" strokeWidth="2.2" fill="none">
            <circle cx="62" cy="54" r="36" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="8" y1="68" x2="42" y2="68" />
            <line x1="42" y1="30" x2="42" y2="72" />
            <line x1="52" y1="28" x2="52" y2="39" strokeWidth="3" />
            <line x1="52" y1="48" x2="52" y2="59" strokeWidth="3" />
            <line x1="52" y1="66" x2="52" y2="77" strokeWidth="3" />
            <polyline points="52,33 82,33 82,8" />
            <polyline points="52,54 82,54 82,98" />
            <line x1="52" y1="72" x2="82" y2="72" />
            <polygon points="55,54 66,49 66,59" fill="var(--accent-cobalt)" stroke="none" />
            <text x="0" y="62" fontSize="10.5" fontWeight="700" className="font-mono-tech" stroke="none" fill="var(--accent-cobalt)">Pin 1 (G)</text>
            <text x="89" y="16" fontSize="10.5" fontWeight="700" className="font-mono-tech" stroke="none" fill="var(--accent-emerald)">Pin 3 (D)</text>
            <text x="89" y="99" fontSize="10.5" fontWeight="700" className="font-mono-tech" stroke="none" fill="var(--accent-copper)">Pin 2 (S)</text>
          </g>

          {/* Center: Mapping Lines */}
          <g>
            <text x="340" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-secondary)">
              Pin Number ⇄ Pad Number
            </text>
            {/* Pin 1 -> Pad 1 */}
            <path d="M 235 78 C 285 78, 395 78, 445 78" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.5" />
            <text x="340" y="72" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">Pin 1 (G) → Pad 1</text>

            {/* Pin 2 -> Pad 2 or swapped */}
            <path
              d={isBug ? 'M 235 122 C 295 122, 385 166, 445 166' : 'M 235 122 C 285 122, 395 122, 445 122'}
              fill="none"
              stroke={isBug ? 'var(--accent-red)' : 'var(--accent-copper)'}
              strokeWidth="2.5"
              strokeDasharray={isBug ? '5 3' : undefined}
            />
            <text
              x="340"
              y={isBug ? '114' : '116'}
              textAnchor="middle"
              fontSize="10"
              className="font-mono-tech"
              fill={isBug ? 'var(--accent-red)' : 'var(--accent-copper)'}
            >
              {isBug ? '✗ Pin 2 (S) 错绑到 Pad 3!' : 'Pin 2 (S) → Pad 2'}
            </text>

            {/* Pin 3 -> Pad 3 or swapped */}
            <path
              d={isBug ? 'M 235 166 C 295 166, 385 122, 445 122' : 'M 235 166 C 285 166, 395 166, 445 166'}
              fill="none"
              stroke={isBug ? 'var(--accent-red)' : 'var(--accent-emerald)'}
              strokeWidth="2.5"
              strokeDasharray={isBug ? '5 3' : undefined}
            />
            <text
              x="340"
              y={isBug ? '183' : '160'}
              textAnchor="middle"
              fontSize="10"
              className="font-mono-tech"
              fill={isBug ? 'var(--accent-red)' : 'var(--accent-emerald)'}
            >
              {isBug ? '✗ Pin 3 (D) 错绑到 Pad 2!' : 'Pin 3 (D) → Pad 3'}
            </text>
          </g>

          {/* Right: Physical PCB Footprint */}
          <rect x="445" y="20" width="210" height="190" rx="8" fill="var(--svg-pcb-bg)" stroke="#2E6F54" strokeWidth="2" />
          <text x="550" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#A7F3D0">
            物理层：Footprint ({variant === 'to220' ? 'TO-220 直插' : 'SOT-23 贴片'})
          </text>

          {variant === 'to220' ? (
            <g transform="translate(495, 65)">
              <rect x="10" y="0" width="90" height="22" fill="#94A3B8" rx="2" />
              <rect x="10" y="22" width="90" height="38" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.2" />
              <circle cx="55" cy="11" r="5" fill="var(--svg-pcb-bg)" />
              <circle cx="25" cy="90" r="10" fill="var(--svg-pcb-pad)" />
              <circle cx="25" cy="90" r="4" fill="var(--svg-pcb-bg)" />
              <circle cx="55" cy="90" r="10" fill="var(--svg-pcb-pad)" />
              <circle cx="55" cy="90" r="4" fill="var(--svg-pcb-bg)" />
              <circle cx="85" cy="90" r="10" fill="var(--svg-pcb-pad)" />
              <circle cx="85" cy="90" r="4" fill="var(--svg-pcb-bg)" />
              <text x="25" y="114" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="#F8FAFC">1(G)</text>
              <text x="55" y="114" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="#F8FAFC">2(D)</text>
              <text x="85" y="114" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="#F8FAFC">3(S)</text>
            </g>
          ) : (
            <g transform="translate(495, 65)">
              <rect x="20" y="22" width="70" height="44" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.4" rx="2" />
              <rect x="0" y="12" width="24" height="16" rx="2" fill="var(--svg-pcb-pad)" />
              <rect x="0" y="60" width="24" height="16" rx="2" fill="var(--svg-pcb-pad)" />
              <rect x="86" y="36" width="24" height="16" rx="2" fill="var(--svg-pcb-pad)" />
              <text x="12" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="#14213D">1</text>
              <text x="12" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="#14213D">2</text>
              <text x="98" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="#14213D">3</text>
              <text x="55" y="48" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="#E2E8F0">SOT-23</text>
              <text x="55" y="112" textAnchor="middle" fontSize="10" fill={isBug ? '#FCA5A5' : '#A7F3D0'}>
                {isBug ? '焊盘 D/S 反接 → 体二极管直接导通短路!' : '2.9mm × 1.3mm 微型封装'}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom explanation */}
      <div
        className="mt-4 p-3.5 rounded-lg border flex items-start gap-2.5 text-xs leading-relaxed"
        style={{
          backgroundColor: isBug ? 'var(--accent-red-soft)' : 'var(--accent-emerald-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        {isBug ? (
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
        ) : variant === 'sot23' ? (
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
        ) : (
          <ArrowRightLeft className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-cobalt)' }} />
        )}
        <div>
          {isBug ? (
            <span>
              <strong style={{ color: 'var(--accent-red)' }}>真实血泪事故（ERC 检查完全看不出来！）：</strong>
              原理图看着完全正常，但因为 SOT-23 封装的 Pin 2 和 Pin 3 在建库时映射颠倒，MOSFET 内部的寄生体二极管会直接正向导通，一上电立刻大电流发烫冒烟。这就是为什么优秀 EDA 软件会在放置器件时做 <strong>Symbol + Footprint 引脚实时交叉高亮预览</strong>！
            </span>
          ) : (
            <span>
              <strong>解耦的好处：</strong>
              原理图本身无需重画，同一份电路逻辑可以通过切换 Footprint 字段，从实验室容易手焊的直插大封装（TO-220 / DIP），无缝切换为量产时的微型贴片封装（SOT-23 / QFN）。（参考 Scherz 4.6.1）
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
