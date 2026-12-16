import React, { useState } from 'react';
import { ThumbsDown, ThumbsUp } from 'lucide-react';

export const GoodVsBadSchematic: React.FC = () => {
  const [mode, setMode] = useState<'bad' | 'good'>('bad');

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-base">实战对比：一眼看懂“反面教材” vs “优雅原理图”</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            根据 Scherz 7.2.1 原则与嘉立创/开源社区常见吐槽整理：同一运放放大电路的两种画法
          </p>
        </div>
        <div className="flex rounded-lg border p-1 self-start" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
          <button
            onClick={() => setMode('bad')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: mode === 'bad' ? 'var(--accent-red-soft)' : 'transparent',
              color: mode === 'bad' ? 'var(--accent-red)' : 'var(--text-secondary)',
            }}
          >
            <ThumbsDown className="w-3.5 h-3.5" />
            <span>反面教材 (野蛮生长)</span>
          </button>
          <button
            onClick={() => setMode('good')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: mode === 'good' ? 'var(--accent-emerald-soft)' : 'transparent',
              color: mode === 'good' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
            }}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>规范画法 (Scherz 标准)</span>
          </button>
        </div>
      </div>

      <div
        className="rounded-lg border p-3 sm:p-4"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
      >
        {mode === 'bad' ? (
          <svg viewBox="0 0 680 260" className="w-full h-auto">
            {/* Tangled wires, right-to-left, 4-way cross, missing values */}
            <path d="M 550 130 L 420 130 L 420 50 L 230 50 L 230 160 L 140 160" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
            <path d="M 320 140 L 320 220 L 480 220 L 480 90 L 180 90" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
            <path d="M 280 50 L 280 220" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
            {/* Confusing 4-way cross */}
            <circle cx="280" cy="90" r="4.5" fill="var(--accent-red)" />
            <circle cx="420" cy="90" r="4.5" fill="var(--accent-red)" />

            {/* Op-amp pointing backwards right-to-left */}
            <polygon points="390,95 390,175 305,135" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="355" y="140" fontSize="11" className="font-mono-tech" fill="var(--text-primary)">IC?</text>
            {/* Upside down GND at top */}
            <line x1="230" y1="50" x2="230" y2="28" stroke="var(--svg-wire)" strokeWidth="2" />
            <line x1="216" y1="28" x2="244" y2="28" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="255" y="31" fontSize="10" fill="var(--accent-red)">GND画在顶部倒挂!</text>

            {/* Unlabeled resistor */}
            <rect x="445" y="122" width="44" height="16" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
            <text x="467" y="114" textAnchor="middle" fontSize="10" fill="var(--accent-red)">R? (无阻值!)</text>

            {/* Overlapping text */}
            <text x="560" y="128" fontSize="11" fill="var(--accent-red)">IN (输出在左输入在右)</text>
            <text x="72" y="164" fontSize="11" fill="var(--text-primary)">OUT</text>
            <text x="320" y="244" textAnchor="middle" fontSize="11" fill="var(--accent-red)">
              问题汇总：① 信号逆向从右到左 ② GND 倒挂在顶部 ③ 十字交叉点易看错 ④ 缺少位号与参数值 ⑤ 无电源去耦电容
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 680 260" className="w-full h-auto">
            {/* Clean Left-to-Right signal flow, VCC top, GND bottom */}
            {/* Input Stage */}
            <text x="48" y="114" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">VIN</text>
            <line x1="78" y1="110" x2="120" y2="110" stroke="var(--svg-wire)" strokeWidth="2.2" />
            {/* R1 */}
            <polyline points="120,110 128,110 132,102 140,118 148,102 156,118 164,102 170,110 178,110" fill="none" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="149" y="94" textAnchor="middle" fontSize="10.5" className="font-mono-tech" fill="var(--text-primary)">R1 10k</text>
            <line x1="178" y1="110" x2="290" y2="110" stroke="var(--svg-wire)" strokeWidth="2.2" />

            {/* Feedback branch (T-junction) */}
            <circle cx="220" cy="110" r="3.5" fill="var(--accent-emerald)" />
            <path d="M 220 110 L 220 55 L 285 55" fill="none" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <polyline points="285,55 293,55 297,47 305,63 313,47 321,63 329,47 335,55 343,55" fill="none" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="314" y="40" textAnchor="middle" fontSize="10.5" className="font-mono-tech" fill="var(--text-primary)">R2 100k (1%)</text>
            <path d="M 343 55 L 430 55 L 430 130" fill="none" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <circle cx="430" cy="130" r="3.5" fill="var(--accent-emerald)" />

            {/* Op-Amp U1 */}
            <polygon points="290,90 290,170 385,130" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.5" />
            <text x="298" y="114" fontSize="12" fontWeight="700" fill="var(--text-primary)">-</text>
            <text x="298" y="154" fontSize="12" fontWeight="700" fill="var(--text-primary)">+</text>
            <text x="328" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">U1A</text>
            <text x="335" y="176" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-muted)">LM358</text>
            {/* Pin numbers outside */}
            <text x="284" y="105" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">2</text>
            <text x="284" y="145" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">3</text>
            <text x="392" y="125" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">1</text>

            {/* Non-inverting GND */}
            <path d="M 290 150 L 250 150 L 250 185" fill="none" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="238" y1="185" x2="262" y2="185" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <line x1="242" y1="191" x2="258" y2="191" stroke="var(--svg-wire)" strokeWidth="1.8" />
            <line x1="246" y1="197" x2="254" y2="197" stroke="var(--svg-wire)" strokeWidth="1.5" />

            {/* Output */}
            <line x1="385" y1="130" x2="495" y2="130" stroke="var(--svg-wire)" strokeWidth="2.2" />
            <text x="504" y="134" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">VOUT</text>

            {/* Explicit Power + Decoupling cap */}
            <line x1="335" y1="109" x2="335" y2="85" stroke="var(--accent-red)" strokeWidth="2" />
            <text x="335" y="79" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+5V (Pin 8)</text>

            {/* Decoupling sub-group */}
            <g transform="translate(555, 70)">
              <rect x="0" y="0" width="98" height="120" rx="6" fill="none" stroke="var(--border-strong)" strokeDasharray="4 3" />
              <text x="49" y="16" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">电源去耦区</text>
              <text x="49" y="34" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">+5V</text>
              <line x1="49" y1="38" x2="49" y2="54" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="36" y1="54" x2="62" y2="54" stroke="var(--svg-wire)" strokeWidth="2.4" />
              <line x1="36" y1="62" x2="62" y2="62" stroke="var(--svg-wire)" strokeWidth="2.4" />
              <line x1="49" y1="62" x2="49" y2="85" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="39" y1="85" x2="59" y2="85" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="43" y1="90" x2="55" y2="90" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="72" y="61" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">C1</text>
              <text x="72" y="73" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">100nF</text>
            </g>

            <text x="340" y="244" textAnchor="middle" fontSize="11" fill="var(--accent-emerald)">
              规范要点：左进右出 · 上正下负 · T型清晰节点 · 引脚号标注在外 · 明确阻值/精度 · 电源去耦分区
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};
