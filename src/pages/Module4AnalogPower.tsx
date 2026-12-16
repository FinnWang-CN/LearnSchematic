import React from 'react';
import { BookCallout, SectionHeader } from '../components/InfoCallouts';
import { OpAmpLab } from '../components/diagrams/OpAmpLab';

export const Module4AnalogPower: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 04 · 运算放大器与稳压电源"
        title="看懂模拟芯片的两大主角：运放 (Op-Amp) 与稳压电源"
        subtitle="用 Scherz 第 8 章“水流杠杆”秒懂运放负反馈的虚短虚断，并用第 11 章区分 LDO 与开关降压电源。"
        sources={['Scherz Ch.8 运算放大器', 'Scherz Ch.11 稳压与电源', 'Electronics-Tutorials']}
      />

      {/* 4.1 Op-Amp Water Analogy + Virtual Short/Open */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.1 运放（Op-Amp）：水流杠杆类比与“虚短 / 虚断”双法则</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          很多同学对着运放原理图害怕，其实只要用 Scherz 第 8.1 节的<strong>“水流杠杆”</strong>就能秒懂：
          把同相端（<code>+</code>）和反相端（<code>-</code>）看作两个末端套着气球的密封水管，两根管子顶着同一根控制阀门的杠杆。
          如果 <code>+</code> 端水压比 <code>-</code> 端高哪怕一点点，杠杆就立刻撬开高压水源猛灌向输出端；而当我们把输出端接一根“反馈管”连回 <code>-</code> 端（<strong>负反馈</strong>）时，运放就会自动调节输出压力，直到把两只气球压力逼平为止！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              黄金法则 1 · 虚短 (Virtual Short)
            </div>
            <div className="font-bold text-sm">只要存在负反馈，V+ ≈ V−</div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              因为运放开环放大倍数高达几十万倍，输出为了不饱和，会拼命通过反馈网络把反相输入端 <code>-</code> 的电压拉到几乎等于同相端 <code>+</code>（就像两脚被虚拟短接一样）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-emerald)' }}>
              黄金法则 2 · 虚断 (Virtual Open)
            </div>
            <div className="font-bold text-sm">两个输入脚几乎不进出电流：I+ ≈ I− ≈ 0</div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              就像密封气球顶端堵死了水流一样，理想运放的输入阻抗无穷大，电流进不去 <code>+</code> 或 <code>-</code> 引脚，外部电阻上的电流会老老实实全部绕过引脚流向输出端。
            </p>
          </div>
        </div>

        <OpAmpLab />

        <BookCallout source="Scherz 8.1 & 8.9 · 实际运放供电注意事项">
          <p>
            不要被课本里省去电源脚的简化符号骗了！运放无法输出超出其供电电源轨（<code>V+</code> 与 <code>V-</code>）的电压。另外如果只用单电源（比如 <code>+5V</code> 和 <code>GND</code>），普通老式运放（如 741）甚至无法输出接近 0V 的信号——在单电源系统里，记得选用标有 <strong>Rail-to-Rail（轨到轨）</strong> 的现代运放或用虚拟地抬升偏置。
          </p>
        </BookCallout>
      </section>

      {/* 4.2 Power Supply 4-stage & LDO vs Buck */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.2 稳压电源原理：线性稳压 (LDO) vs 开关降压 (Buck DC-DC)</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 第 11 章系统讲解了如何把电网或电池变成干净稳定的直流电。从市电出发通常经过<strong>四步曲</strong>：<code>变压器降压 → 桥式整流 → 大电容平滑纹波 → 稳压芯片精调</code>。而在电路板上做二次降压（如 <code>12V/5V → 3.3V</code>）时，原理图里最常见下面两大阵营：
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base" style={{ color: 'var(--accent-copper)' }}>
                线性稳压器 / LDO (如 7805 / AMS1117)
              </h3>
              <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}>
                结构极简 · 无纹波
              </span>
            </div>
            <svg viewBox="0 0 320 110" className="w-full h-auto rounded border p-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="15" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">Vin 12V</text>
              <line x1="62" y1="38" x2="105" y2="38" stroke="var(--accent-red)" strokeWidth="2.2" />
              <rect x="105" y="20" width="110" height="36" rx="4" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="2" />
              <text x="160" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-copper)">自动可变电阻 (发热!)</text>
              <line x1="215" y1="38" x2="262" y2="38" stroke="var(--accent-emerald)" strokeWidth="2.2" />
              <text x="266" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-emerald)">3.3V</text>
              <text x="160" y="84" textAnchor="middle" fontSize="9.5" fill="var(--accent-red)">
                热功耗 P = (Vin - Vout) × Iout，压差全变热量!
              </text>
            </svg>
            <ul className="text-xs space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>优点：</strong>外围只需 2 颗电容，输出极其安静干净，最适合音频与高精度模拟 ADC 供电。</li>
              <li><strong>缺点：</strong>效率极低。12V 降 3.3V 时效率只有 <code>3.3/12 = 27.5%</code>，电流稍大立刻烫到保护关断。</li>
            </ul>
          </div>

          <div className="technical-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base" style={{ color: 'var(--accent-cobalt)' }}>
                开关降压电源 Buck DC-DC (如 MP1584 / TPS5430)
              </h3>
              <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
                效率 85%~95% · 带大电感
              </span>
            </div>
            <svg viewBox="0 0 320 110" className="w-full h-auto rounded border p-2" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="12" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">12V</text>
              <line x1="38" y1="38" x2="65" y2="38" stroke="var(--accent-red)" strokeWidth="2.2" />
              <rect x="65" y="23" width="66" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <text x="98" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">高速PWM开关</text>
              <line x1="131" y1="38" x2="165" y2="38" stroke="var(--svg-wire)" strokeWidth="2" />
              <rect x="165" y="23" width="66" height="30" rx="4" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
              <text x="198" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-emerald)">电感+电容平滑</text>
              <line x1="231" y1="38" x2="265" y2="38" stroke="var(--accent-emerald)" strokeWidth="2.2" />
              <text x="270" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-emerald)">3.3V</text>
              <text x="160" y="84" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                高速开关切碎能量再由电感储能平滑，几乎不白白发热!
              </text>
            </svg>
            <ul className="text-xs space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>优点：</strong>大压差、大电流（1A~5A+）时效率高达 90% 左右，芯片温升极低。</li>
              <li><strong>缺点：</strong>原理图里能看到标志性的<strong>功率大电感 + 续流肖特基二极管 + 自举电容</strong>，高频开关存在一定纹波。</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
