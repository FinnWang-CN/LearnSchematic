import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

type GroundScenario = 'safe' | 'hazard' | 'star';

export const WireAndGroundDemo: React.FC = () => {
  const [scenario, setScenario] = useState<GroundScenario>('hazard');

  return (
    <div className="space-y-6 my-6">
      {/* Wire Junctions */}
      <div className="technical-card p-5 sm:p-6">
        <h3 className="font-semibold text-base mb-1">交互对比：导线的连接、跨接与隐式飞线</h3>
        <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
          新手最常犯的错：两根线十字交叉以为没连上，或者打印模糊时黑点消失造成误判。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* 1. T-junction */}
          <div
            className="p-3.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--accent-emerald)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--accent-emerald)' }}>
                ✓ T 型节点 (强烈推荐)
              </span>
            </div>
            <svg viewBox="0 0 160 95" className="w-full h-auto">
              <line x1="20" y1="35" x2="140" y2="35" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <line x1="80" y1="35" x2="80" y2="80" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <circle cx="80" cy="35" r="4.5" fill="var(--accent-emerald)" />
              <text x="80" y="20" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                3 条线汇合于一点
              </text>
            </svg>
            <p className="text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
              哪怕圆点模糊，T 字形本身就毫无疑义表示“电气相连”。
            </p>
          </div>

          {/* 2. 4-way cross */}
          <div
            className="p-3.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--accent-red)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--accent-red)' }}>
                ✗ 十字连接点 (应避免)
              </span>
            </div>
            <svg viewBox="0 0 160 95" className="w-full h-auto">
              <line x1="20" y1="48" x2="140" y2="48" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <line x1="80" y1="15" x2="80" y2="85" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <circle cx="80" cy="48" r="4.5" fill="var(--accent-red)" />
              <text x="115" y="34" fontSize="10" fill="var(--accent-red)">危险!</text>
            </svg>
            <p className="text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
              应拆成两个错开的 T 型节点，否则缩小读图极易与跨过不连混淆。
            </p>
          </div>

          {/* 3. Bridge / No-connect */}
          <div
            className="p-3.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--accent-cobalt)' }}>
                跨接不相连 (绝缘跨越)
              </span>
            </div>
            <svg viewBox="0 0 160 95" className="w-full h-auto">
              <line x1="20" y1="48" x2="140" y2="48" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <line x1="80" y1="15" x2="80" y2="39" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <path d="M 80 39 A 9 9 0 0 1 80 57" fill="none" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <line x1="80" y1="57" x2="80" y2="85" stroke="var(--svg-wire)" strokeWidth="2.5" />
              <text x="100" y="28" fontSize="9.5" fill="var(--text-muted)">可省略</text>
              <text x="100" y="41" fontSize="9.5" fill="var(--text-muted)">拱桥</text>
            </svg>
            <p className="text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
              只要没画节点圆点即不相连；用拱桥符号表达更老派但绝对清晰。
            </p>
          </div>

          {/* 4. Net Label */}
          <div
            className="p-3.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--accent-cobalt)' }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--accent-cobalt)' }}>
                网络标号 (Net Label)
              </span>
            </div>
            <svg viewBox="0 0 160 95" className="w-full h-auto">
              <line x1="15" y1="32" x2="65" y2="32" stroke="var(--accent-cobalt)" strokeWidth="2.5" />
              <polygon points="35,20 72,20 80,26 72,32 35,32" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
              <text x="54" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                UART_TX
              </text>

              <line x1="95" y1="70" x2="145" y2="70" stroke="var(--accent-cobalt)" strokeWidth="2.5" />
              <polygon points="95,58 132,58 140,64 132,70 95,70" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.5" />
              <text x="114" y="67" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                UART_TX
              </text>
            </svg>
            <p className="text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
              同名即相连！像变量名引用一样，避免跨页画满屏蜘蛛网飞线。
            </p>
          </div>
        </div>
      </div>

      {/* 4 Ground Symbols & Scherz 2.10 */}
      <div className="technical-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-semibold text-base">接地符号辨析（Scherz 2.10 · Fig 2.34 & 2.36）</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              别把所有接地画成同一个三角形！“大地”、“机壳”、“数字地”和“模拟地”含义完全不同。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {[
            {
              title: '大地 / 保护地 (Earth GND)',
              desc: '物理打入泥土或接市电三孔插座的地线，主要保命防触电，作绝对 0V 参考。',
              svg: (
                <g stroke="var(--svg-wire)" strokeWidth="2.3" fill="none">
                  <line x1="40" y1="12" x2="40" y2="35" />
                  <line x1="22" y1="35" x2="58" y2="35" />
                  <line x1="28" y1="43" x2="52" y2="43" />
                  <line x1="34" y1="51" x2="46" y2="51" />
                </g>
              ),
            },
            {
              title: '机壳地 (Chassis GND)',
              desc: '设备金属外壳。警告：如果金属外壳浮空不接大地，内部漏电会让外壳带高压！',
              svg: (
                <g stroke="var(--svg-wire)" strokeWidth="2.3" fill="none">
                  <line x1="40" y1="12" x2="40" y2="35" />
                  <line x1="22" y1="35" x2="58" y2="35" />
                  <line x1="22" y1="35" x2="15" y2="50" />
                  <line x1="40" y1="35" x2="33" y2="50" />
                  <line x1="58" y1="35" x2="51" y2="50" />
                </g>
              ),
            },
            {
              title: '数字 / 信号参考地 (DGND)',
              desc: '电路板上的 0V 公共回流点（Common），数字芯片开关电流较大，噪声较脏。',
              svg: (
                <g stroke="var(--accent-cobalt)" strokeWidth="2.3" fill="none">
                  <line x1="40" y1="12" x2="40" y2="33" />
                  <polygon points="24,33 56,33 40,54" fill="var(--accent-cobalt-soft)" />
                </g>
              ),
            },
            {
              title: '模拟静地 (AGND)',
              desc: '运放、ADC 等微弱模拟信号专用“安静回流路径”，需与数字地在电源处单点汇合。',
              svg: (
                <g stroke="var(--accent-emerald)" strokeWidth="2.3" fill="none">
                  <line x1="40" y1="12" x2="40" y2="33" />
                  <polygon points="26,33 54,33 40,52" fill="none" />
                  <circle cx="40" cy="40" r="2.5" fill="var(--accent-emerald)" />
                </g>
              ),
            },
          ].map((g) => (
            <div
              key={g.title}
              className="p-3.5 rounded-lg border flex flex-col items-center text-center"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
            >
              <svg viewBox="0 0 80 62" className="w-20 h-16 mb-1">
                {g.svg}
              </svg>
              <div className="text-xs font-semibold mb-1">{g.title}</div>
              <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {g.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Scherz Fig 2.35/2.36 Grounding Diagnostic */}
        <div
          className="p-4 rounded-lg border"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold">情景实验室：选择一种接地设计，查看潜在后果</span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'hazard' as const, label: '场景 A：金属机壳浮空未接大地' },
                { id: 'safe' as const, label: '场景 B：机壳接大地防触电' },
                { id: 'star' as const, label: '场景 C：模拟/数字地星型单点汇合' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setScenario(btn.id)}
                  className="px-2.5 py-1 rounded text-xs font-medium border cursor-pointer transition-all"
                  style={{
                    backgroundColor: scenario === btn.id ? 'var(--accent-cobalt)' : 'var(--bg-surface)',
                    borderColor: scenario === btn.id ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                    color: scenario === btn.id ? '#fff' : 'var(--text-primary)',
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs leading-relaxed">
            {scenario === 'hazard' ? (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
            )}
            <div>
              {scenario === 'hazard' && (
                <span>
                  <strong style={{ color: 'var(--accent-red)' }}>高危触电隐患（Scherz Fig 2.35a）：</strong>
                  高压电路用金属外壳作回路，但外壳未接真正的大地。一旦内部产生漏电电阻路径，外壳电压飙升；人手同时摸到机壳与接地的金属水管时，电流直接通过人体入地！
                </span>
              )}
              {scenario === 'safe' && (
                <span>
                  <strong style={{ color: 'var(--accent-emerald)' }}>安全消除电击（Scherz Fig 2.35b）：</strong>
                  将机壳地明确连到保护大地（Earth Ground），使金属外壳与大地等电位，漏电电流直接走地线旁路并触发漏保/保险丝跳闸。
                </span>
              )}
              {scenario === 'star' && (
                <span>
                  <strong style={{ color: 'var(--accent-emerald)' }}>降低音频与采样噪声（Scherz 2.10.3 & Fig 2.36e）：</strong>
                  大电流脉冲数字地（DGND）与敏感模拟地（AGND）在板子上分开走线，仅在靠近电源总输入端处“单点汇聚”（常用 0Ω 电阻或磁珠桥接），彻底避免数字噪声窜入模拟电路形成地环路。
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
