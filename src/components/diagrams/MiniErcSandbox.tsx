import React, { useMemo, useState } from 'react';
import { AlertOctagon, AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck, Zap } from 'lucide-react';

interface FaultFlags {
  outputShort: boolean;
  powerFloating: boolean;
  voltageMismatch: boolean;
  missingI2cPullup: boolean;
}

interface ErcIssue {
  id: string;
  tier: 'traditional' | 'semantic';
  severity: 'error' | 'warning';
  netName: string;
  title: string;
  detail: string;
  matrixCell: string;
}

export const MiniErcSandbox: React.FC = () => {
  const [faults, setFaults] = useState<FaultFlags>({
    outputShort: false,
    powerFloating: false,
    voltageMismatch: true,
    missingI2cPullup: true,
  });

  const toggleFault = (key: keyof FaultFlags) => {
    setFaults((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetClean = () => {
    setFaults({
      outputShort: false,
      powerFloating: false,
      voltageMismatch: false,
      missingI2cPullup: false,
    });
  };

  // Real-time hypergraph netlist computation
  const netlist = useMemo(() => {
    const nets = [
      {
        name: 'VCC_3V3',
        voltage: '3.3V',
        pins: [
          { comp: 'U1(LDO)', pin: 'OUT (Power Out)' },
          { comp: 'MCU', pin: 'VDD (Power In)' },
          ...(faults.powerFloating ? [] : [{ comp: 'U2(Sensor)', pin: 'VDD (Power In)' }]),
          ...(faults.missingI2cPullup ? [] : [{ comp: 'R1(4.7k)', pin: '1 (Passive)' }]),
        ],
      },
      {
        name: 'NET_UART_RX',
        voltage: faults.voltageMismatch ? '5.0V → 3.3V!' : '3.3V',
        pins: [
          ...(faults.voltageMismatch
            ? [{ comp: 'J1(5V_Module)', pin: 'TX_5V (Output)' }]
            : [{ comp: 'U3(LevelShift)', pin: 'LV_TX (Output)' }]),
          { comp: 'MCU', pin: 'PA10_RX (Input)' },
          ...(faults.outputShort ? [{ comp: 'MCU', pin: 'PA9_TX (Output)' }] : []),
        ],
      },
      {
        name: 'I2C_SDA',
        voltage: '3.3V',
        pins: [
          { comp: 'MCU', pin: 'PB7_SDA (Open Drain)' },
          { comp: 'U2(Sensor)', pin: 'SDA (Open Drain)' },
          ...(faults.missingI2cPullup ? [] : [{ comp: 'R1(4.7k)', pin: '2 (Passive)' }]),
        ],
      },
    ];
    return nets;
  }, [faults]);

  // Real-time two-tier ERC engine
  const issues = useMemo<ErcIssue[]>(() => {
    const list: ErcIssue[] = [];

    if (faults.outputShort) {
      list.push({
        id: 'erc-out-short',
        tier: 'traditional',
        severity: 'error',
        netName: 'NET_UART_RX',
        title: '双输出引脚短接 (Output ↔ Output)',
        detail: 'J1.TX_5V (Output) 与 MCU.PA9_TX (Output) 连在同一网络，高低电平打架会瞬间烧毁 IO 驱动级。',
        matrixCell: 'Output + Output ⇒ ERROR',
      });
    }

    if (faults.powerFloating) {
      list.push({
        id: 'erc-pwr-float',
        tier: 'traditional',
        severity: 'error',
        netName: 'UNCONNECTED (U2.VDD)',
        title: '电源输入引脚悬空 (Unconnected Power In)',
        detail: '传感器 U2 的 VDD (Power In) 未连接到任何电源输出网络，芯片无法上电工作。',
        matrixCell: 'Power In (Unconnected) ⇒ ERROR',
      });
    }

    if (faults.voltageMismatch) {
      list.push({
        id: 'erc-v-mismatch',
        tier: 'semantic',
        severity: 'error',
        netName: 'NET_UART_RX',
        title: '跨电压域直连过压 (5.0V Output → 3.3V Input)',
        detail: '传统矩阵判定 Output→Input 为通过！但语义引擎检测到驱动源为 5.0V，超过 MCU IO 最大耐压 3.6V，需加电平转换芯片。',
        matrixCell: '传统矩阵: PASS (放行!) | 语义规则: 电压越界 ERROR',
      });
    }

    if (faults.missingI2cPullup) {
      list.push({
        id: 'erc-i2c-pullup',
        tier: 'semantic',
        severity: 'warning',
        netName: 'I2C_SDA',
        title: '开漏总线缺失上拉电阻 (Open-Drain 无 Pull-Up)',
        detail: '传统 ERC 对 Open-Drain 相连直接亮绿灯！但语义引擎发现 I2C_SDA 网络未挂接拉高至 VCC_3V3 的电阻，信号永远无法拉高。',
        matrixCell: '传统矩阵: PASS (放行!) | 语义规则: 缺少上拉 WARNING',
      });
    }

    return list;
  }, [faults]);

  const traditionalIssues = issues.filter((i) => i.tier === 'traditional');
  const semanticIssues = issues.filter((i) => i.tier === 'semantic');

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="font-mono-tech text-[11px] font-bold px-2 py-0.5 rounded"
              style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}
            >
              镇站交互沙盒
            </span>
            <h3 className="font-semibold text-base">Mini-ERC 实时检查器：传统语法 ERC vs 下一代语义 ERC</h3>
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
            点击下方 4 个故障开关注入真实硬件 Bug，观察<strong>传统引脚矩阵</strong>为何放过了致命错误，而<strong>语义级 ERC</strong>如何精准捕获
          </p>
        </div>
        <button
          onClick={resetClean}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer self-start"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>恢复无故障电路</span>
        </button>
      </div>

      {/* Fault Injection Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
        {[
          {
            key: 'outputShort' as const,
            label: '故障 A：双 Output 短接',
            tier: '传统 ERC 可捕获',
          },
          {
            key: 'powerFloating' as const,
            label: '故障 B：传感器 VDD 悬空',
            tier: '传统 ERC 可捕获',
          },
          {
            key: 'voltageMismatch' as const,
            label: '故障 C：5V 直连 3.3V IO',
            tier: '仅语义 ERC 可捕获!',
          },
          {
            key: 'missingI2cPullup' as const,
            label: '故障 D：漏掉 I2C 上拉电阻',
            tier: '仅语义 ERC 可捕获!',
          },
        ].map((btn) => {
          const active = faults[btn.key];
          return (
            <button
              key={btn.key}
              onClick={() => toggleFault(btn.key)}
              className="p-2.5 rounded-lg border text-left cursor-pointer transition-all"
              style={{
                backgroundColor: active ? 'var(--accent-red-soft)' : 'var(--bg-canvas)',
                borderColor: active ? 'var(--accent-red)' : 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className="text-xs font-semibold"
                  style={{ color: active ? 'var(--accent-red)' : 'var(--text-primary)' }}
                >
                  {active ? '● 已注入: ' : '○ 注入: '}
                  {btn.label}
                </span>
              </div>
              <div className="text-[10.5px] font-mono-tech mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {btn.tier}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Schematic SVG */}
      <div
        className="rounded-lg border p-3 sm:p-4 mb-5"
        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
      >
        <svg viewBox="0 0 720 265" className="w-full h-auto">
          {/* LDO 3.3V */}
          <rect x="25" y="25" width="115" height="65" rx="6" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
          <text x="82" y="48" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
            U1: 3.3V LDO
          </text>
          <text x="82" y="66" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">
            OUT (Power Out)
          </text>

          {/* VCC_3V3 Rail */}
          <line x1="140" y1="55" x2="575" y2="55" stroke="var(--accent-red)" strokeWidth="2.4" />
          <text x="200" y="47" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
            VCC_3V3
          </text>

          {/* MCU Block */}
          <rect x="235" y="95" width="165" height="140" rx="6" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2.2" />
          <text x="317" y="122" textAnchor="middle" fontSize="12" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
            MCU (3.3V 域)
          </text>
          <text x="317" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
            IO 最大耐压 3.6V
          </text>
          {/* MCU VDD wire */}
          <line x1="317" y1="55" x2="317" y2="95" stroke="var(--accent-red)" strokeWidth="2.2" />
          <circle cx="317" cy="55" r="3.5" fill="var(--accent-red)" />
          <text x="323" y="88" fontSize="9.5" className="font-mono-tech" fill="var(--text-secondary)">VDD</text>

          {/* Left: 5V Module or Level Shifter */}
          <rect
            x="25"
            y="140"
            width="130"
            height="85"
            rx="6"
            fill="var(--bg-surface)"
            stroke={faults.voltageMismatch ? 'var(--accent-red)' : 'var(--accent-emerald)'}
            strokeWidth="2"
          />
          <text x="90" y="164" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
            {faults.voltageMismatch ? 'J1: 5V 串口模块' : 'U3: 电平转换器'}
          </text>
          <text
            x="90"
            y="182"
            textAnchor="middle"
            fontSize="9.5"
            className="font-mono-tech"
            fill={faults.voltageMismatch ? 'var(--accent-red)' : 'var(--accent-emerald)'}
          >
            {faults.voltageMismatch ? 'TX_5V (Output 5.0V)' : 'LV_TX (Output 3.3V)'}
          </text>

          {/* Wire J1 -> MCU PA10_RX */}
          <line
            x1="155"
            y1="175"
            x2="235"
            y2="175"
            stroke={faults.voltageMismatch || faults.outputShort ? 'var(--accent-red)' : 'var(--svg-wire)'}
            strokeWidth="2.4"
          />
          <text x="242" y="179" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">PA10_RX (In)</text>

          {/* Fault A: Output short branch */}
          <text x="242" y="210" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">PA9_TX (Out)</text>
          {faults.outputShort && (
            <g>
              <path d="M 235 206 L 195 206 L 195 175" fill="none" stroke="var(--accent-red)" strokeWidth="2.6" />
              <circle cx="195" cy="175" r="4.5" fill="var(--accent-red)" />
              <circle cx="195" cy="175" r="12" fill="none" stroke="var(--accent-red)" strokeWidth="2" strokeDasharray="3 2" />
              <text x="195" y="232" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">
                ✗ Output-Output 短接!
              </text>
            </g>
          )}

          {/* Voltage mismatch badge */}
          {faults.voltageMismatch && (
            <g transform="translate(168, 134)">
              <rect x="0" y="0" width="58" height="22" rx="4" fill="var(--accent-red)" />
              <text x="29" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
                5V→3.3V!
              </text>
            </g>
          )}

          {/* Right: I2C Sensor U2 */}
          <rect
            x="510"
            y="120"
            width="180"
            height="105"
            rx="6"
            fill="var(--bg-surface)"
            stroke={faults.powerFloating ? 'var(--accent-red)' : 'var(--svg-wire)'}
            strokeWidth="2.2"
          />
          <text x="600" y="146" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
            U2: I²C 温湿度传感器
          </text>
          <text x="520" y="182" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">
            SDA (Open-Drain)
          </text>

          {/* U2 VDD wire */}
          {faults.powerFloating ? (
            <g>
              <line x1="575" y1="55" x2="575" y2="85" stroke="var(--accent-red)" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="575" cy="120" r="9" fill="none" stroke="var(--accent-red)" strokeWidth="2" />
              <text x="592" y="108" fontSize="10" fontWeight="700" fill="var(--accent-red)">✗ VDD 悬空!</text>
            </g>
          ) : (
            <g>
              <line x1="575" y1="55" x2="575" y2="120" stroke="var(--accent-red)" strokeWidth="2.2" />
              <circle cx="575" cy="55" r="3.5" fill="var(--accent-red)" />
              <text x="582" y="112" fontSize="9.5" className="font-mono-tech" fill="var(--text-secondary)">VDD</text>
            </g>
          )}

          {/* I2C SDA line */}
          <line
            x1="400"
            y1="178"
            x2="510"
            y2="178"
            stroke={faults.missingI2cPullup ? 'var(--accent-amber)' : 'var(--accent-cobalt)'}
            strokeWidth="2.4"
          />
          <text x="394" y="182" textAnchor="end" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">PB7_SDA</text>

          {/* Pull-up Resistor R1 */}
          {faults.missingI2cPullup ? (
            <g>
              <rect x="435" y="192" width="110" height="24" rx="4" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" />
              <text x="490" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-amber)">
                ⚠ 缺失上拉电阻!
              </text>
            </g>
          ) : (
            <g>
              <circle cx="455" cy="55" r="3.5" fill="var(--accent-red)" />
              <line x1="455" y1="55" x2="455" y2="95" stroke="var(--svg-wire)" strokeWidth="2" />
              <rect x="446" y="95" width="18" height="44" rx="2" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
              <line x1="455" y1="139" x2="455" y2="178" stroke="var(--svg-wire)" strokeWidth="2" />
              <circle cx="455" cy="178" r="3.5" fill="var(--accent-cobalt)" />
              <text x="470" y="121" fontSize="9.5" className="font-mono-tech" fill="var(--accent-emerald)">R1 4.7k</text>
            </g>
          )}
        </svg>
      </div>

      {/* Comparison Results: Traditional vs Semantic + Live Netlist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Traditional ERC Result */}
        <div
          className="lg:col-span-4 p-4 rounded-xl border"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold">传统软件 ERC（仅矩阵）</span>
            <span
              className="font-mono-tech text-[11px] px-2 py-0.5 rounded font-semibold"
              style={{
                backgroundColor: traditionalIssues.length > 0 ? 'var(--accent-red-soft)' : 'var(--accent-emerald-soft)',
                color: traditionalIssues.length > 0 ? 'var(--accent-red)' : 'var(--accent-emerald)',
              }}
            >
              {traditionalIssues.length > 0 ? `${traditionalIssues.length} 个报错` : '✓ 绿灯通过!'}
            </span>
          </div>
          {traditionalIssues.length === 0 ? (
            <div className="text-xs space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
              <div className="flex items-center gap-1.5" style={{ color: 'var(--accent-emerald)' }}>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>传统语法检查未发现任何错误</span>
              </div>
              {semanticIssues.length > 0 && (
                <p className="text-[11px] p-2 rounded" style={{ backgroundColor: 'var(--accent-red-soft)', color: 'var(--accent-red)' }}>
                  致命盲区：即便你注入了“5V 烧 3.3V”或“漏掉上拉”，传统 ERC 依然给你放行绿灯！
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {traditionalIssues.map((iss) => (
                <div
                  key={iss.id}
                  className="p-2.5 rounded-lg border text-xs"
                  style={{ backgroundColor: 'var(--accent-red-soft)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent-red)' }}>
                    <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
                    <span>{iss.title}</span>
                  </div>
                  <p className="text-[11px] mt-1 leading-relaxed">{iss.detail}</p>
                  <div className="font-mono-tech text-[10px] mt-1 opacity-80">{iss.matrixCell}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Next-Gen Semantic ERC Result */}
        <div
          className="lg:col-span-4 p-4 rounded-xl border"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--accent-cobalt)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold flex items-center gap-1" style={{ color: 'var(--accent-cobalt)' }}>
              <Zap className="w-3.5 h-3.5" />
              下一代语义 ERC（含物理规则）
            </span>
            <span
              className="font-mono-tech text-[11px] px-2 py-0.5 rounded font-semibold"
              style={{
                backgroundColor: issues.length > 0 ? 'var(--accent-copper-soft)' : 'var(--accent-emerald-soft)',
                color: issues.length > 0 ? 'var(--accent-copper)' : 'var(--accent-emerald)',
              }}
            >
              {issues.length > 0 ? `拦截 ${issues.length} 个隐患` : '✓ 语义全过'}
            </span>
          </div>

          {issues.length === 0 ? (
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--accent-emerald)' }}>
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>所有引脚方向、电压域匹配与总线偏置均通过验证，可安心流片/打样！</span>
            </div>
          ) : (
            <div className="space-y-2">
              {issues.map((iss) => (
                <div
                  key={iss.id}
                  className="p-2.5 rounded-lg border text-xs"
                  style={{
                    backgroundColor: iss.severity === 'error' ? 'var(--accent-red-soft)' : 'var(--accent-amber-soft)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 font-semibold"
                    style={{ color: iss.severity === 'error' ? 'var(--accent-red)' : 'var(--accent-amber)' }}
                  >
                    {iss.severity === 'error' ? (
                      <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{iss.title}</span>
                  </div>
                  <p className="text-[11px] mt-1 leading-relaxed">{iss.detail}</p>
                  <div className="font-mono-tech text-[10px] mt-1 opacity-80">{iss.matrixCell}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Hypergraph Netlist */}
        <div
          className="lg:col-span-4 p-4 rounded-xl border"
          style={{ backgroundColor: 'var(--bg-code)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-xs font-bold mb-2">实时编译的超图网表 (Hypergraph)</div>
          <pre className="font-mono-tech text-[10.5px] leading-relaxed overflow-auto max-h-56 whitespace-pre-wrap">
            {JSON.stringify(netlist, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};
