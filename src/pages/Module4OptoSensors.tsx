import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { WheatstoneBridgeLab } from '../components/diagrams/WheatstoneBridgeLab';

export const Module4OptoSensors: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 04 · 光电子、光耦隔离与传感器接口"
        title="LED 限流、PC817 光耦强弱电隔离与惠斯通电桥"
        subtitle="掌握发光二极管压降计算、强弱电防火墙光耦原理图、传感器精度指标以及惠斯通电桥微弱信号采集。"
        sources={['Scherz Ch.5 光电子', 'Scherz Ch.6 传感器']}
      />

      {/* 4.1 LED Color Vf & Current Limiting */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.1 LED 限流电阻怎么算？不同颜色正向压降完全不同（Scherz 5.3）</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 technical-card p-4 space-y-2 text-xs leading-relaxed">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>限流公式与典型压降</div>
            <div className="p-2.5 rounded font-mono-tech font-bold" style={{ backgroundColor: 'var(--bg-code)' }}>
              R = (V_supply − V_f) / I_f
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              例题：用 <code>5V</code> 电源点亮一颗绿色指示灯（<span className="font-mono-tech">Vf ≈ 2.1V</span>），希望工作电流 <span className="font-mono-tech">If = 5mA (0.005A)</span>，则：
              <code className="ml-1 font-mono-tech font-bold">R = (5 - 2.1) / 0.005 = 580Ω</code>，工程上选用标准阻值 <code>560Ω</code> 或 <code>1kΩ</code>（现代贴片 LED 极亮，1~2mA 即可）。
            </p>
          </div>

          <div className="md:col-span-6 technical-card p-4 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1">LED 颜色</th>
                  <th className="py-1">典型压降 Vf</th>
                  <th className="py-1">注意坑点</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['红外 / 红光', '1.2V – 1.9V', '3.3V 直接驱动很轻松'],
                  ['黄 / 普通绿光', '2.0V – 2.2V', '最常见的板载状态灯'],
                  ['高亮度蓝 / 白 / 翠绿', '2.9V – 3.4V', '3.3V 系统下压降余量极小，需用小电阻(如100Ω)'],
                ].map(([c, vf, n]) => (
                  <tr key={c} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-sans font-semibold">{c}</td>
                    <td className="py-1.5" style={{ color: 'var(--accent-copper)' }}>{vf}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4.2 Optocoupler PC817 Isolation */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.2 强弱电防火墙：光耦隔离电路（PC817 经典原理图 · Scherz 5.9）</h2>
        <div className="technical-card p-5 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <svg viewBox="0 0 380 155" className="w-full h-auto">
                {/* Isolation Barrier */}
                <rect x="110" y="15" width="160" height="120" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                <line x1="190" y1="15" x2="190" y2="135" stroke="var(--accent-copper)" strokeWidth="2" strokeDasharray="5 3" />
                <text x="190" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">5000V 电气隔离屏障 (两边GND完全不共地!)</text>

                {/* Left LED side */}
                <text x="18" y="54" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">MCU_IO</text>
                <line x1="65" y1="50" x2="80" y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
                <rect x="80" y="42" width="24" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
                <line x1="104" y1="50" x2="145" y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
                <polygon points="135,50 155,50 145,74" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
                <line x1="135" y1="74" x2="155" y2="74" stroke="var(--accent-copper)" strokeWidth="2.2" />
                <polyline points="145,74 145,105 70,105" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="20" y="108" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">GND_弱电</text>

                {/* Photons */}
                <path d="M 164 60 L 204 60 M 198 56 L 204 60 L 198 64" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
                <path d="M 164 72 L 204 72 M 198 68 L 204 72 L 198 76" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />

                {/* Right Phototransistor side */}
                <text x="295" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">24V_工业电源</text>
                <line x1="235" y1="45" x2="235" y2="98" stroke="var(--svg-wire)" strokeWidth="2.2" />
                <line x1="235" y1="62" x2="215" y2="48" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="235" y1="80" x2="215" y2="96" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="235" y1="45" x2="290" y2="45" stroke="var(--accent-red)" strokeWidth="2" />
                <line x1="235" y1="98" x2="310" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="315" y="102" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">GND_强电</text>
              </svg>
            </div>

            <div className="md:col-span-6 text-xs space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                在工业 PLC 或 220V 开关电源反馈环路里，一旦外部 24V/220V 浪涌顺着导线倒灌进来，单片机会直接炸毁甚至电伤人。
              </p>
              <p>
                <strong>光耦（Optoisolator）</strong>在一个小黑壳里装了一颗红外 LED 和一颗光敏三极管，中间隔着透明绝缘树脂——<strong>只传光、不导电</strong>！左侧弱电 GND 与右侧强电 GND 彻底物理切断，哪怕右侧闪电浪涌几千伏，左侧 MCU 依然毫发无损。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4.3 Sensor Basics & Wheatstone Bridge Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.3 传感器读图基础：三大指标、观察者效应与惠斯通电桥（Scherz Ch.6）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>精密度 vs 准确度 vs 分辨率 (6.1)</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>准确度 (Accuracy)：</strong>测得准不准（离真实值多近，像打靶是否中靶心）。</li>
              <li><strong>精密度 (Precision)：</strong>测得稳不稳（连测 10 次是否都落在同一个小圈里）。</li>
              <li><strong>分辨率 (Resolution)：</strong>最小能分辨多细微的变化（如 0.01°C）。</li>
              <li><strong>观察者效应：</strong>测量电路自身不能吸取太大电流，否则会拉偏被测对象（如用 10kΩ 分压测高内阻传感器就严重失真）。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>四大高频传感器接口速查 (6.2–6.7)</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>NTC 热敏电阻 / LDR 光敏电阻：</strong>阻值随温/光非线性变化，常配基准电阻做分压或进电桥。</li>
              <li><strong>热电偶 (Thermocouple)：</strong>输出微伏级电压，必须用专用的冷端补偿放大芯片（如 MAX6675）。</li>
              <li><strong>霍尔传感器 (Hall)：</strong>输出多为开漏，原理图上常记得补一颗上拉电阻。</li>
              <li><strong>超声波 / 电容触摸：</strong>前者靠收发脉冲时间差算距离，后者靠人体手指增加寄生电容改变充放电时间。</li>
            </ul>
          </div>
        </div>

        <WheatstoneBridgeLab />
      </section>

      <BookCallout source="Scherz 6.1.3 · 校准与查表">
        <p>
          像 NTC 热敏电阻的温度—阻值曲线是指数型的，原理图里采集到分压电压后，软件上常通过“查表插值”或 Steinhart-Hart 方程把非线性电压还原成精确摄氏度。
        </p>
      </BookCallout>

      <DevInsightCallout>
        <p>
          原理图检查若发现两侧网络标着不同域的地（如 <code>GND_PRIMARY</code> 与 <code>GND_SEC</code>）且跨接了光耦或隔离变压器，就不应报“地未连通”错误——这是光耦隔离原理图的典型合法拓扑！
        </p>
      </DevInsightCallout>
    </div>
  );
};
