import React, { useMemo, useState } from 'react';

type OutputTab = 'spice' | 'json' | 'bom';

export const SpiceAndNetlistDemo: React.FC = () => {
  const [vin, setVin] = useState(10);
  const [r1, setR1] = useState(1000);
  const [r2, setR2] = useState(2000);
  const [r3, setR3] = useState(2000);
  const [outTab, setOutTab] = useState<OutputTab>('spice');

  // Scherz Fig 2.220 style 2-node voltage divider + load resistor:
  // Node 0 = GND, Node 1 = VIN_NODE (after R1), Node 2 = VOUT_NODE (across R3, with R2 between Node1 & Node2)
  // Using Norton current source Is = vin / R_source? Keep simple: Voltage source V1 at Node 1?
  // Let's match Scherz 2.37.1 Eq 2.108: Current source Is -> Node 1 -> R1 to GND, R2 between Node1 & Node2, R3 from Node2 to GND!
  // Let's use Vin -> R1 -> Node1 -> R2 -> Node2 -> R3 -> GND? Even simpler & intuitive:
  // Current Source Is = 10mA (or Voltage Source Vin through R1 to Node 1, R2 from Node1 to GND, R3 from Node1? No, 2 nodes is awesome):
  // Let's implement Scherz Fig 2.220 exact nodal analysis:
  // Norton current Is = Vin / 1000 (so 10mA when Vin=10V) feeding Node 1;
  // G11 = 1/R1 + 1/R2, G12 = G21 = -1/R2, G22 = 1/R2 + 1/R3
  const calc = useMemo(() => {
    const isCurrent = vin / 1000; // Amperes (e.g. 0.01 A = 10mA)
    const g11 = 1 / r1 + 1 / r2;
    const g12 = -1 / r2;
    const g22 = 1 / r2 + 1 / r3;
    const det = g11 * g22 - g12 * g12;
    const v1 = (g22 * isCurrent) / det;
    const v2 = (-g12 * isCurrent) / det;
    return { isCurrent, g11, g12, g22, v1, v2 };
  }, [vin, r1, r2, r3]);

  const spiceText = `* Scherz 2.37.1 节点分析示例网表
* Node 0 默认为全局参考地 (GND)
I1 0 N1 DC ${(calc.isCurrent * 1000).toFixed(1)}mA
R1 N1 0 ${r1}
R2 N1 N2 ${r2}
R3 N2 0 ${r3}
.OP
.PRINT DC V(N1) V(N2)
.END`;

  const jsonNetlist = JSON.stringify(
    {
      format: 'LearnSchematic-IR-v1',
      nodes: ['0 (GND)', 'N1', 'N2'],
      nets: [
        { name: 'GND', pins: ['I1.neg', 'R1.2', 'R3.2'] },
        { name: 'N1', pins: ['I1.pos', 'R1.1', 'R2.1'], simulatedV: `${calc.v1.toFixed(3)}V` },
        { name: 'N2', pins: ['R2.2', 'R3.1'], simulatedV: `${calc.v2.toFixed(3)}V` },
      ],
    },
    null,
    2
  );

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">
          交互实验：SPICE 如何把原理图变成矩阵方程 <span className="font-mono-tech">G·v = i</span>（Scherz 2.37.1）
        </h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          拖动下方滑块改变激励源与电阻值，实时观察右侧「电导矩阵 G」、节点电压与导出的网表如何同步变化
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Interactive SVG & Sliders */}
        <div className="lg:col-span-6 space-y-4">
          <div
            className="rounded-lg border p-3"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
          >
            <svg viewBox="0 0 420 205" className="w-full h-auto">
              {/* Top rail */}
              <line x1="70" y1="45" x2="350" y2="45" stroke="var(--svg-wire)" strokeWidth="2.2" />
              {/* Bottom GND rail */}
              <line x1="70" y1="165" x2="350" y2="165" stroke="var(--svg-wire)" strokeWidth="2.2" />

              {/* Current source I1 */}
              <line x1="70" y1="45" x2="70" y2="82" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <circle cx="70" cy="105" r="22" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
              <line x1="70" y1="118" x2="70" y2="92" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <polygon points="65,98 75,98 70,89" fill="var(--accent-cobalt)" />
              <line x1="70" y1="127" x2="70" y2="165" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="40" y="102" textAnchor="end" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">Is</text>
              <text x="40" y="116" textAnchor="end" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">
                {(calc.isCurrent * 1000).toFixed(1)}mA
              </text>

              {/* Node 1 Marker */}
              <circle cx="155" cy="45" r="4.5" fill="var(--accent-copper)" />
              <text x="155" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
                Node 1: {calc.v1.toFixed(2)}V
              </text>

              {/* R1 vertical */}
              <line x1="155" y1="45" x2="155" y2="75" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <rect x="145" y="75" width="20" height="58" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="155" y="108" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R1</text>
              <line x1="155" y1="133" x2="155" y2="165" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="172" y="108" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">{r1}Ω</text>

              {/* R2 horizontal between Node 1 & Node 2 */}
              <rect x="220" y="35" width="60" height="20" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="250" y="49" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R2 {r2}Ω</text>

              {/* Node 2 Marker */}
              <circle cx="350" cy="45" r="4.5" fill="var(--accent-emerald)" />
              <text x="350" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
                Node 2: {calc.v2.toFixed(2)}V
              </text>

              {/* R3 vertical */}
              <line x1="350" y1="45" x2="350" y2="75" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <rect x="340" y="75" width="20" height="58" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
              <text x="350" y="108" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">R3</text>
              <line x1="350" y1="133" x2="350" y2="165" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="366" y="108" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">{r3}Ω</text>

              {/* Node 0 GND */}
              <circle cx="210" cy="165" r="3.5" fill="var(--svg-wire)" />
              <line x1="210" y1="165" x2="210" y2="180" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="196" y1="180" x2="224" y2="180" stroke="var(--svg-wire)" strokeWidth="2" />
              <line x1="201" y1="185" x2="219" y2="185" stroke="var(--svg-wire)" strokeWidth="1.8" />
              <text x="232" y="185" fontSize="10" className="font-mono-tech" fill="var(--text-secondary)">Node 0 (0V GND)</text>
            </svg>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            {[
              { label: `激励电流 Is = ${vin}mA`, value: vin, min: 2, max: 20, step: 1, set: setVin },
              { label: `R1 = ${r1} Ω`, value: r1, min: 200, max: 5000, step: 100, set: setR1 },
              { label: `R2 = ${r2} Ω`, value: r2, min: 200, max: 5000, step: 100, set: setR2 },
              { label: `R3 = ${r3} Ω`, value: r3, min: 200, max: 5000, step: 100, set: setR3 },
            ].map((s) => (
              <label
                key={s.label}
                className="p-2.5 rounded-lg border block"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
              >
                <div className="font-mono-tech font-medium mb-1">{s.label}</div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.value}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Right: Matrix & Exported Netlist */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-3">
          <div
            className="p-3.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}
          >
            <div className="text-xs font-semibold mb-2">实时节点电导矩阵（G = 1/R，单位：mS 毫西门子）</div>
            <div className="font-mono-tech text-xs overflow-x-auto p-2.5 rounded" style={{ backgroundColor: 'var(--bg-code)' }}>
              <div>[ {(calc.g11 * 1000).toFixed(3)}   {(calc.g12 * 1000).toFixed(3)} ] [ V1 ]   [ {(calc.isCurrent * 1000).toFixed(1)} mA ]</div>
              <div>[ {(calc.g12 * 1000).toFixed(3)}   {(calc.g22 * 1000).toFixed(3)} ] [ V2 ] = [  0.0 mA ]</div>
              <div className="mt-2 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)', color: 'var(--accent-emerald)' }}>
                求解 v = G⁻¹·i ⇒ V1 = {calc.v1.toFixed(3)} V, V2 = {calc.v2.toFixed(3)} V
              </div>
            </div>
          </div>

          <div
            className="rounded-lg border overflow-hidden flex-1 flex flex-col"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex border-b" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-elevated)' }}>
              {[
                { id: 'spice' as const, label: 'SPICE 网表' },
                { id: 'json' as const, label: '软件中间网表 (JSON)' },
                { id: 'bom' as const, label: 'BOM 物料清单' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setOutTab(t.id)}
                  className="px-3 py-2 text-xs font-medium cursor-pointer border-b-2 transition-colors"
                  style={{
                    borderBottomColor: outTab === t.id ? 'var(--accent-cobalt)' : 'transparent',
                    color: outTab === t.id ? 'var(--accent-cobalt)' : 'var(--text-secondary)',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-3 text-xs flex-1 overflow-auto">
              {outTab === 'spice' && (
                <pre className="font-mono-tech leading-relaxed whitespace-pre-wrap">{spiceText}</pre>
              )}
              {outTab === 'json' && (
                <pre className="font-mono-tech leading-relaxed whitespace-pre-wrap">{jsonNetlist}</pre>
              )}
              {outTab === 'bom' && (
                <table className="w-full text-left font-mono-tech text-[11px]">
                  <thead>
                    <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                      <th className="py-1.5">位号</th>
                      <th className="py-1.5">参数值</th>
                      <th className="py-1.5">封装</th>
                      <th className="py-1.5">数量</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { ref: 'R1', val: `${r1} Ω`, fp: '0805', qty: 1 },
                      { ref: 'R2', val: `${r2} Ω`, fp: '0805', qty: 1 },
                      { ref: 'R3', val: `${r3} Ω`, fp: '0805', qty: 1 },
                    ].map((row) => (
                      <tr key={row.ref} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                        <td className="py-1.5 font-semibold">{row.ref}</td>
                        <td className="py-1.5">{row.val}</td>
                        <td className="py-1.5">{row.fp}</td>
                        <td className="py-1.5">{row.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
