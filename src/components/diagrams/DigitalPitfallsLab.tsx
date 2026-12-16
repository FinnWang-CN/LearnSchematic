import React, { useState } from 'react';
import { AlertOctagon, CheckCircle2, ShieldAlert, Zap } from 'lucide-react';

type PitfallTab = 'short' | 'i2c' | 'floating' | 'level';

export const DigitalPitfallsLab: React.FC = () => {
  const [tab, setTab] = useState<PitfallTab>('short');

  // Tab 1 state: Push-pull A & B
  const [chipAOut, setChipAOut] = useState<'H' | 'L'>('H');
  const [chipBOut, setChipBOut] = useState<'H' | 'L'>('L');

  // Tab 2 state: Open-drain I2C
  const [hasPullup, setHasPullup] = useState(false);
  const [i2cAPullLow, setI2cAPullLow] = useState(false);
  const [i2cBPullLow, setI2cBPullLow] = useState(false);

  // Tab 3 state: Floating
  const [floatMode, setFloatMode] = useState<'input' | 'power'>('input');
  const [hasPulldown, setHasPulldown] = useState(false);

  // Tab 4 state: 5V -> 3.3V
  const [levelSolution, setLevelSolution] = useState<'direct' | 'divider' | 'shifter'>('direct');

  const isPushPullShort = chipAOut !== chipBOut;
  const i2cLow = i2cAPullLow || i2cBPullLow;
  const i2cStateText = i2cLow
    ? '0.0V (稳定逻辑 0 · 安全无短路)'
    : hasPullup
      ? '3.3V (稳定逻辑 1 · 靠上拉电阻拉高)'
      : '⚠ 悬空不确定! (没有上拉电阻，永远回不到高电平!)';

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="font-mono-tech text-[11px] font-bold px-2 py-0.5 rounded"
            style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}
          >
            剖开芯片看本质 · Scherz Ch.12.4 - 12.5
          </span>
          <h3 className="font-semibold text-base">交互实验室：彻底讲透数字电路四大「致命坑」</h3>
        </div>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          切换下面 4 个标签页，直接控制芯片内部的开关管，看看这四个名词在物理上到底发生了什么！
        </p>
      </div>

      {/* 4 Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
        {[
          { id: 'short' as const, title: '① 双输出短接', sub: '推挽结构上下管打架' },
          { id: 'i2c' as const, title: '② 漏掉 I²C 上拉电阻', sub: '开漏输出必须配电阻' },
          { id: 'floating' as const, title: '③ 电源 / 输入悬空', sub: '断回路与天线拾噪' },
          { id: 'level' as const, title: '④ 5V 直连 3.3V IO', sub: 'ESD 钳位二极管倒灌' },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="p-2.5 rounded-lg border text-left cursor-pointer transition-all"
              style={{
                backgroundColor: active ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                borderColor: active ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                color: active ? 'var(--accent-cobalt)' : 'var(--text-primary)',
              }}
            >
              <div className="text-xs font-bold">{t.title}</div>
              <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t.sub}</div>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Push-Pull Short */}
      {tab === 'short' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setChipAOut((v) => (v === 'H' ? 'L' : 'H'))}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: chipAOut === 'H' ? 'var(--accent-red-soft)' : 'var(--accent-cobalt-soft)',
                borderColor: 'var(--border-strong)',
              }}
            >
              芯片 A 内部输出：{chipAOut === 'H' ? '高电平 (3.3V · 上管闭合)' : '低电平 (0V · 下管闭合)'}
            </button>
            <button
              onClick={() => setChipBOut((v) => (v === 'H' ? 'L' : 'H'))}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: chipBOut === 'H' ? 'var(--accent-red-soft)' : 'var(--accent-cobalt-soft)',
                borderColor: 'var(--border-strong)',
              }}
            >
              芯片 B 内部输出：{chipBOut === 'H' ? '高电平 (3.3V · 上管闭合)' : '低电平 (0V · 下管闭合)'}
            </button>
          </div>

          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 660 230" className="w-full h-auto">
              {/* Chip A box */}
              <rect x="25" y="25" width="210" height="180" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="130" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-cobalt)">芯片 A (推挽输出内部)</text>
              <text x="95" y="68" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">3.3V</text>
              <line x1="95" y1="74" x2="95" y2="95" stroke="var(--accent-red)" strokeWidth="2.4" />
              {/* Upper Switch A */}
              <line x1="95" y1="95" x2={chipAOut === 'H' ? '95' : '78'} y2="120" stroke={chipAOut === 'H' ? 'var(--accent-red)' : 'var(--text-muted)'} strokeWidth="3.5" />
              <text x="115" y="108" fontSize="9.5" fill="var(--text-secondary)">上管 (PMOS)</text>
              <line x1="95" y1="120" x2="95" y2="142" stroke="var(--svg-wire)" strokeWidth="2.2" />
              {/* Lower Switch A */}
              <line x1="95" y1="142" x2={chipAOut === 'L' ? '95' : '78'} y2="168" stroke={chipAOut === 'L' ? 'var(--accent-cobalt)' : 'var(--text-muted)'} strokeWidth="3.5" />
              <text x="115" y="158" fontSize="9.5" fill="var(--text-secondary)">下管 (NMOS)</text>
              <line x1="95" y1="168" x2="95" y2="188" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="95" y="200" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-primary)">GND (0V)</text>

              {/* Connecting Wire between A & B */}
              <line
                x1="95"
                y1="130"
                x2="565"
                y2="130"
                stroke={isPushPullShort ? 'var(--accent-red)' : 'var(--accent-emerald)'}
                strokeWidth={isPushPullShort ? '4' : '2.6'}
                className={isPushPullShort ? 'wire-flow-active' : ''}
              />
              <circle cx="235" cy="130" r="4.5" fill="var(--svg-wire)" />
              <circle cx="425" cy="130" r="4.5" fill="var(--svg-wire)" />

              {/* Chip B box */}
              <rect x="425" y="25" width="210" height="180" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="530" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-cobalt)">芯片 B (推挽输出内部)</text>
              <text x="565" y="68" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">3.3V</text>
              <line x1="565" y1="74" x2="565" y2="95" stroke="var(--accent-red)" strokeWidth="2.4" />
              <line x1="565" y1="95" x2={chipBOut === 'H' ? '565' : '582'} y2="120" stroke={chipBOut === 'H' ? 'var(--accent-red)' : 'var(--text-muted)'} strokeWidth="3.5" />
              <text x="545" y="108" textAnchor="end" fontSize="9.5" fill="var(--text-secondary)">上管 (PMOS)</text>
              <line x1="565" y1="120" x2="565" y2="142" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <line x1="565" y1="142" x2={chipBOut === 'L' ? '565' : '582'} y2="168" stroke={chipBOut === 'L' ? 'var(--accent-cobalt)' : 'var(--text-muted)'} strokeWidth="3.5" />
              <text x="545" y="158" textAnchor="end" fontSize="9.5" fill="var(--text-secondary)">下管 (NMOS)</text>
              <line x1="565" y1="168" x2="565" y2="188" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="565" y="200" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-primary)">GND (0V)</text>

              {/* Short banner */}
              {isPushPullShort ? (
                <g transform="translate(245, 76)">
                  <rect x="0" y="0" width="170" height="44" rx="6" fill="var(--accent-red)" />
                  <text x="85" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                    🔥 3.3V 直通 GND 死短路!
                  </text>
                  <text x="85" y="34" textAnchor="middle" fontSize="9.5" fill="#FEE2E2">
                    超大电流瞬间烧毁两颗管子
                  </text>
                </g>
              ) : (
                <g transform="translate(250, 82)">
                  <rect x="0" y="0" width="160" height="32" rx="6" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" />
                  <text x="80" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-emerald)">
                    ✓ 暂未打架 (极不稳定!)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div
            className="p-3.5 rounded-lg border flex items-start gap-2.5 text-xs leading-relaxed"
            style={{
              backgroundColor: isPushPullShort ? 'var(--accent-red-soft)' : 'var(--accent-amber-soft)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: isPushPullShort ? 'var(--accent-red)' : 'var(--accent-amber)' }} />
            <div>
              <strong>为什么叫“双输出短接（Output-to-Output Short）”？</strong>
              普通推挽输出（Scherz 12.4.7 称 Totem-Pole）就像两匹朝相反方向拉车的马：如果软件或接线把两颗芯片的输出端直接连到同一根铜线上，只要两颗芯片哪怕在 1 微秒内一个输出 1、一个输出 0，3.3V 电源就会毫无阻碍地直接灌进 GND，轻则芯片滚烫死机，重则冒烟烧穿引脚。
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Open-Drain & I2C Pullup */}
      {tab === 'i2c' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setHasPullup((v) => !v)}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: hasPullup ? 'var(--accent-emerald-soft)' : 'var(--accent-red-soft)',
                borderColor: hasPullup ? 'var(--accent-emerald)' : 'var(--accent-red)',
                color: hasPullup ? 'var(--accent-emerald)' : 'var(--accent-red)',
              }}
            >
              外部 4.7kΩ 上拉电阻：{hasPullup ? '✓ 已安装' : '✗ 已漏掉 (未接!)'}
            </button>
            <button
              onClick={() => setI2cAPullLow((v) => !v)}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            >
              芯片 A (MCU)：{i2cAPullLow ? '拉低到 0V (下管闭合)' : '松手释放 (下管断开)'}
            </button>
            <button
              onClick={() => setI2cBPullLow((v) => !v)}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)' }}
            >
              芯片 B (传感器)：{i2cBPullLow ? '拉低到 0V (下管闭合)' : '松手释放 (下管断开)'}
            </button>
          </div>

          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 660 225" className="w-full h-auto">
              {/* Pull-up Resistor at top center */}
              <text x="330" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">
                +3.3V
              </text>
              {hasPullup ? (
                <g>
                  <line x1="330" y1="28" x2="330" y2="48" stroke="var(--accent-red)" strokeWidth="2.2" />
                  <rect x="316" y="48" width="28" height="48" rx="3" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2.2" />
                  <text x="330" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">4.7k</text>
                  <line x1="330" y1="96" x2="330" y2="122" stroke="var(--svg-wire)" strokeWidth="2.2" />
                  <circle cx="330" cy="122" r="4" fill="var(--accent-emerald)" />
                </g>
              ) : (
                <g>
                  <line x1="330" y1="28" x2="330" y2="55" stroke="var(--accent-red)" strokeWidth="2" strokeDasharray="3 3" />
                  <rect x="260" y="58" width="140" height="32" rx="5" fill="var(--accent-red-soft)" stroke="var(--accent-red)" />
                  <text x="330" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">
                    ✗ 漏掉了上拉电阻!
                  </text>
                </g>
              )}

              {/* Shared I2C_SDA Bus */}
              <line
                x1="110"
                y1="122"
                x2="550"
                y2="122"
                stroke={i2cLow ? 'var(--accent-cobalt)' : hasPullup ? 'var(--accent-emerald)' : 'var(--accent-amber)'}
                strokeWidth="3"
                strokeDasharray={!i2cLow && !hasPullup ? '6 4' : undefined}
              />
              <text x="330" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
                I2C_SDA 总线：{i2cStateText}
              </text>

              {/* Chip A Open-Drain */}
              <rect x="30" y="88" width="165" height="122" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="112" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">芯片 A (开漏 · 无上管!)</text>
              <line x1="110" y1="122" x2="110" y2="142" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <line x1="110" y1="142" x2={i2cAPullLow ? '110' : '92'} y2="168" stroke={i2cAPullLow ? 'var(--accent-cobalt)' : 'var(--text-muted)'} strokeWidth="3.5" />
              <line x1="110" y1="168" x2="110" y2="190" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="110" y="203" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-primary)">GND</text>

              {/* Chip B Open-Drain */}
              <rect x="465" y="88" width="165" height="122" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="547" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">芯片 B (开漏 · 无上管!)</text>
              <line x1="550" y1="122" x2="550" y2="142" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <line x1="550" y1="142" x2={i2cBPullLow ? '550' : '568'} y2="168" stroke={i2cBPullLow ? 'var(--accent-cobalt)' : 'var(--text-muted)'} strokeWidth="3.5" />
              <line x1="550" y1="168" x2="550" y2="190" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="550" y="203" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--text-primary)">GND</text>
            </svg>
          </div>

          <div className="p-3.5 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
            <strong>精妙的设计（Scherz 12.4.7 线与逻辑）：</strong>
            开漏输出（Open-Drain）特意<strong>拆掉了接往 3.3V 的上管</strong>！这样就算芯片 A 和芯片 B 同时动作，也绝对不会发生电源到地的死短路。代偿代价是芯片自己“喊不出高电平”，必须靠外面那颗 <strong>4.7kΩ 上拉电阻</strong>在大家松手时把导线温柔拉回 3.3V；当任何芯片拉低时，因为有 4.7kΩ 限流（电流仅 3.3V / 4.7kΩ = 0.7mA），既安全又省电！<strong>一旦原理图漏掉这颗上拉电阻，SDA 线永远在低电平或悬空之间瘫痪，I²C 通信直接死机。</strong>
          </div>
        </div>
      )}

      {/* TAB 3: Floating Power & Input */}
      {tab === 'floating' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFloatMode('input')}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: floatMode === 'input' ? 'var(--accent-cobalt)' : 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: floatMode === 'input' ? '#fff' : 'var(--text-primary)',
              }}
            >
              场景 A：输入脚悬空 (Floating Input 天线效应)
            </button>
            <button
              onClick={() => setFloatMode('power')}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: floatMode === 'power' ? 'var(--accent-cobalt)' : 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: floatMode === 'power' ? '#fff' : 'var(--text-primary)',
              }}
            >
              场景 B：电源引脚悬空 (漏连 VDD 供电)
            </button>
            {floatMode === 'input' && (
              <button
                onClick={() => setHasPulldown((v) => !v)}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: hasPulldown ? 'var(--accent-emerald-soft)' : 'var(--accent-red-soft)',
                  borderColor: hasPulldown ? 'var(--accent-emerald)' : 'var(--accent-red)',
                  color: hasPulldown ? 'var(--accent-emerald)' : 'var(--accent-red)',
                }}
              >
                {hasPulldown ? '✓ 已加 10kΩ 下拉电阻 (信号稳定)' : '✗ 无下拉电阻 (处于悬空!)'}
              </button>
            )}
          </div>

          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            {floatMode === 'input' ? (
              <svg viewBox="0 0 660 215" className="w-full h-auto">
                {/* Push button open */}
                <text x="45" y="74" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">3.3V</text>
                <line x1="78" y1="70" x2="135" y2="70" stroke="var(--accent-red)" strokeWidth="2.2" />
                <circle cx="135" cy="70" r="3.5" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="138" y1="68" x2="180" y2="48" stroke="var(--svg-wire)" strokeWidth="2.5" />
                <circle cx="185" cy="70" r="3.5" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="160" y="42" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">按键 SW1 (未按下)</text>

                {/* Wire to MCU Input */}
                <line x1="189" y1="70" x2="405" y2="70" stroke={hasPulldown ? 'var(--accent-emerald)' : 'var(--accent-amber)'} strokeWidth="2.5" />

                {/* Optional Pull-down Resistor */}
                {hasPulldown ? (
                  <g>
                    <circle cx="290" cy="70" r="4" fill="var(--accent-emerald)" />
                    <line x1="290" y1="70" x2="290" y2="98" stroke="var(--svg-wire)" strokeWidth="2.2" />
                    <rect x="276" y="98" width="28" height="48" rx="3" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2.2" />
                    <text x="290" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">10k</text>
                    <line x1="290" y1="146" x2="290" y2="172" stroke="var(--svg-wire)" strokeWidth="2.2" />
                    <line x1="276" y1="172" x2="304" y2="172" stroke="var(--svg-wire)" strokeWidth="2.2" />
                    <text x="290" y="190" textAnchor="middle" fontSize="10" className="font-mono-tech" fill="var(--accent-emerald)">GND (确定为 0V)</text>
                  </g>
                ) : (
                  <g>
                    <path d="M 270 112 L 270 74" stroke="var(--accent-red)" strokeWidth="1.8" strokeDasharray="3 2" />
                    <path d="M 255 96 A 16 16 0 0 1 285 96" fill="none" stroke="var(--accent-red)" strokeWidth="2" />
                    <path d="M 248 88 A 24 24 0 0 1 292 88" fill="none" stroke="var(--accent-red)" strokeWidth="1.8" />
                    <text x="270" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-red)">
                      空气中 50Hz 电磁波与静电疯狂感应进来!
                    </text>
                    <text x="270" y="156" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
                      引脚电压在 0V ~ 3.3V 之间随机漂移 (手一靠近就误触发!)
                    </text>
                  </g>
                )}

                {/* MCU Box */}
                <rect x="405" y="35" width="225" height="145" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
                <text x="517" y="60" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-cobalt)">MCU 输入引脚 (高阻抗)</text>
                <text x="517" y="96" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill={hasPulldown ? 'var(--accent-emerald)' : 'var(--accent-red)'}>
                  {hasPulldown ? '读到稳定状态：0 (LOW)' : '读到状态：0/1/0/1 狂跳!'}
                </text>
                <text x="517" y="125" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  {hasPulldown ? '按下按键才变 3.3V，松开立刻回 0V' : 'CMOS 输入门悬空还会导致内部晶体管半导通发热!'}
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 660 215" className="w-full h-auto">
                <text x="150" y="45" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">3.3V 稳压输出</text>
                <line x1="150" y1="54" x2="270" y2="54" stroke="var(--accent-red)" strokeWidth="2.5" />
                <line x1="270" y1="54" x2="320" y2="54" stroke="var(--accent-red)" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="345" cy="54" r="9" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
                <text x="345" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-red)">✗ 漏画导线：VDD 电源脚悬空!</text>

                <rect x="275" y="68" width="210" height="108" rx="8" fill="var(--bg-surface)" stroke="var(--accent-red)" strokeWidth="2" />
                <text x="380" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">传感器芯片 U2</text>
                <text x="380" y="124" textAnchor="middle" fontSize="10" fill="var(--accent-red)">无电源闭合回路 → 芯片彻底不工作</text>
                <text x="380" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">更诡异的是：它可能通过信号引脚的保护二极管“偷电”半死不活!</text>
                <line x1="380" y1="176" x2="380" y2="195" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="365" y1="195" x2="395" y2="195" stroke="var(--svg-wire)" strokeWidth="2" />
              </svg>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: 5V -> 3.3V Level Mismatch */}
      {tab === 'level' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'direct' as const, label: '❌ 错误：5V 直接连 3.3V 引脚' },
              { id: 'divider' as const, label: '✓ 救星 1：分压电阻降压 (单向)' },
              { id: 'shifter' as const, label: '✓ 救星 2：电平转换芯片 (双向)' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setLevelSolution(btn.id)}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor:
                    levelSolution === btn.id
                      ? btn.id === 'direct'
                        ? 'var(--accent-red-soft)'
                        : 'var(--accent-emerald-soft)'
                      : 'var(--bg-canvas)',
                  borderColor:
                    levelSolution === btn.id
                      ? btn.id === 'direct'
                        ? 'var(--accent-red)'
                        : 'var(--accent-emerald)'
                      : 'var(--border-hairline)',
                  color:
                    levelSolution === btn.id
                      ? btn.id === 'direct'
                        ? 'var(--accent-red)'
                        : 'var(--accent-emerald)'
                      : 'var(--text-primary)',
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
            <svg viewBox="0 0 660 225" className="w-full h-auto">
              {/* Left: 5V Sensor */}
              <rect x="25" y="75" width="135" height="90" rx="8" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2.2" />
              <text x="92" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-copper)">5V 外部模块</text>
              <text x="92" y="128" textAnchor="middle" fontSize="11" className="font-mono-tech" fill="var(--text-primary)">TX 输出 5.0V</text>

              {/* Middle Section */}
              {levelSolution === 'direct' && (
                <g>
                  <line x1="160" y1="120" x2="380" y2="120" stroke="var(--accent-red)" strokeWidth="3.5" className="wire-flow-active" />
                  <text x="270" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-red)">
                    5.0V 硬怼进来! (压差 1.7V)
                  </text>
                </g>
              )}

              {levelSolution === 'divider' && (
                <g>
                  <line x1="160" y1="120" x2="195" y2="120" stroke="var(--accent-copper)" strokeWidth="2.4" />
                  <rect x="195" y="110" width="46" height="20" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="218" y="124" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">1kΩ</text>
                  <line x1="241" y1="120" x2="380" y2="120" stroke="var(--accent-emerald)" strokeWidth="2.4" />
                  <circle cx="275" cy="120" r="4" fill="var(--accent-emerald)" />
                  <line x1="275" y1="120" x2="275" y2="145" stroke="var(--svg-wire)" strokeWidth="2" />
                  <rect x="261" y="145" width="28" height="36" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="275" y="167" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-primary)">2kΩ</text>
                  <line x1="275" y1="181" x2="275" y2="198" stroke="var(--svg-wire)" strokeWidth="2" />
                  <line x1="262" y1="198" x2="288" y2="198" stroke="var(--svg-wire)" strokeWidth="2" />
                  <text x="325" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
                    安全降为 3.33V
                  </text>
                </g>
              )}

              {levelSolution === 'shifter' && (
                <g>
                  <line x1="160" y1="120" x2="220" y2="120" stroke="var(--accent-copper)" strokeWidth="2.4" />
                  <rect x="220" y="82" width="105" height="76" rx="6" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
                  <text x="272" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">电平转换芯片</text>
                  <text x="272" y="132" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--text-secondary)">5V ⇄ 3.3V</text>
                  <line x1="325" y1="120" x2="380" y2="120" stroke="var(--accent-emerald)" strokeWidth="2.4" />
                </g>
              )}

              {/* Right: Inside 3.3V MCU showing ESD Diode */}
              <rect x="380" y="25" width="255" height="175" rx="8" fill="var(--bg-surface)" stroke={levelSolution === 'direct' ? 'var(--accent-red)' : 'var(--accent-emerald)'} strokeWidth="2" />
              <text x="507" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">3.3V MCU 引脚内部构造</text>

              {/* 3.3V VDD rail inside chip */}
              <text x="507" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">内部 VDD = 3.3V</text>
              <line x1="450" y1="74" x2="565" y2="74" stroke="var(--accent-red)" strokeWidth="2.2" />

              {/* ESD Clamp Diode pointing UP to 3.3V */}
              <line x1="470" y1="120" x2="470" y2="108" stroke="var(--svg-wire)" strokeWidth="2" />
              <polygon
                points="456,108 484,108 470,88"
                fill={levelSolution === 'direct' ? 'var(--accent-red)' : 'var(--bg-canvas)'}
                stroke={levelSolution === 'direct' ? 'var(--accent-red)' : 'var(--svg-wire)'}
                strokeWidth="2"
              />
              <line x1="456" y1="88" x2="484" y2="88" stroke="var(--svg-wire)" strokeWidth="2.4" />
              <line x1="470" y1="88" x2="470" y2="74" stroke="var(--svg-wire)" strokeWidth="2" />

              <line x1="380" y1="120" x2="545" y2="120" stroke="var(--svg-wire)" strokeWidth="2.2" />
              <text x="550" y="124" fontSize="10" className="font-mono-tech" fill="var(--text-primary)">内部逻辑</text>

              <text x="548" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={levelSolution === 'direct' ? 'var(--accent-red)' : 'var(--text-secondary)'}>
                ESD 保护钳位二极管
              </text>
              <text x="548" y="110" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                (超过 3.3+0.7=4.0V 即导通!)
              </text>

              {levelSolution === 'direct' && (
                <text x="507" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-red)">
                  5V &gt; 4.0V → 二极管被击穿倒灌烧芯片!
                </text>
              )}
              {levelSolution !== 'direct' && (
                <text x="507" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-emerald)">
                  ✓ 输入 ≤ 3.3V，保护二极管安全截止
                </text>
              )}
            </svg>
          </div>

          <div
            className="p-3.5 rounded-lg border flex items-start gap-2.5 text-xs leading-relaxed"
            style={{
              backgroundColor: levelSolution === 'direct' ? 'var(--accent-red-soft)' : 'var(--accent-emerald-soft)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {levelSolution === 'direct' ? (
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
            ) : levelSolution === 'divider' ? (
              <Zap className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
            )}
            <div>
              <strong>为什么 5V 会烧毁 3.3V 引脚？</strong>
              几乎所有数字芯片为了防人体静电，引脚内部都焊着一颗指向自家 <code>VDD (3.3V)</code> 的 <strong>ESD 保护钳位二极管</strong>。正常 3.3V 信号进来时它不工作；可一旦外接 5V 信号，<code>5V - 3.3V = 1.7V</code> 远超二极管的 0.7V 导通门槛，大电流会顺着这颗小二极管直接往 3.3V 电源里倒灌——不仅烧断 IO 口，甚至能把整个板子的 3.3V 电源顶高到 4.3V，连累其他芯片一起报废！（除非 Datasheet 明确标注该引脚支持 <em>5V-Tolerant</em>）。
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
