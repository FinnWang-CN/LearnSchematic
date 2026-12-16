import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { SpiceAndNetlistDemo } from '../components/diagrams/SpiceAndNetlistDemo';

export const Module3Workflow: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 03 · 工程流转：仿真、网表与层级"
        title="画完原理图之后，数据是如何变成真实电路板的？"
        subtitle="揭秘从原理图到 SPICE 仿真、网表编译、层次化扁平化，再到 PCB 与工厂打样的完整闭环。"
        sources={['Scherz 2.37 SPICE', 'Scherz 7.2.2 - 7.2.5', 'Scherz 7.5.22']}
      />

      {/* 6-step Pipeline SVG */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.1 硬件研发全流程：6 步流水线</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在硬件研发中，原理图并不是终点，而是整个工程数据的“单一事实来源（Single Source of Truth）”。Scherz 第 7.2 节将其完整拆解为从逻辑捕获、模拟仿真、原型验证到 PCB 制板的流水线：
        </p>

        <div className="technical-card p-4 sm:p-5 overflow-x-auto">
          <svg viewBox="0 0 760 155" className="w-full min-w-[600px] h-auto">
            {[
              { x: 10, step: 'STEP 1', title: '原理图捕获', sub: 'Schematic Capture', note: '放置符号、连线、写参数' },
              { x: 135, step: 'STEP 2', title: 'ERC 电气检查', sub: 'Rule Check', note: '防短路/悬空/电压错' },
              { x: 260, step: 'STEP 3', title: 'SPICE 仿真', sub: 'Circuit Sim', note: '直流/交流/瞬态波形验证' },
              { x: 385, step: 'STEP 4', title: '编译生成网表', sub: 'Netlist + BOM', note: '纯拓扑关系 + 采购清单' },
              { x: 510, step: 'STEP 5', title: 'PCB 布局布线', sub: 'Layout & DRC', note: '摆物理封装、拉铜箔走线' },
              { x: 635, step: 'STEP 6', title: '生产打样文件', sub: 'Gerber + SMT', note: '光绘文件与贴片坐标' },
            ].map((item, idx) => (
              <g key={item.step} transform={`translate(${item.x}, 20)`}>
                <rect
                  x="0"
                  y="0"
                  width="108"
                  height="110"
                  rx="8"
                  fill="var(--bg-canvas)"
                  stroke={idx === 0 || idx === 3 ? 'var(--accent-cobalt)' : 'var(--border-strong)'}
                  strokeWidth={idx === 0 || idx === 3 ? '2' : '1.5'}
                />
                <text x="54" y="22" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">
                  {item.step}
                </text>
                <text x="54" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">
                  {item.title}
                </text>
                <text x="54" y="63" textAnchor="middle" fontSize="9.5" className="font-mono-tech" fill="var(--accent-cobalt)">
                  {item.sub}
                </text>
                <text x="54" y="88" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  {item.note}
                </text>
                {idx < 5 && (
                  <path
                    d="M 110 55 L 122 55 M 117 50 L 123 55 L 117 60"
                    fill="none"
                    stroke="var(--accent-cobalt)"
                    strokeWidth="2"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* Section 3.2 SPICE */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.2 原理图如何“算起来”：SPICE 节点分析原理</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          很多初学者好奇：电脑怎么能看懂原理图并画出示波器波形？Scherz 第 2.37 节用极通俗的线性代数揭开了 <strong>SPICE（Simulation Program with Integrated Circuit Emphasis）</strong> 的核心秘密——<strong>改进节点分析法（MNA）</strong>。
          不管电路多复杂，仿真器都会先把原理图转成文本网表，以全局 <code>Node 0 (GND)</code> 为 0V 参考，结合基尔霍夫电流定律（流入节点的电流等于流出节点的电流），把所有电阻/电导装进矩阵 <span className="font-mono-tech">G</span>，求解线性方程 <span className="font-mono-tech">v = G⁻¹ · i</span> 得到每个节点的电压！
        </p>

        <SpiceAndNetlistDemo />

        <BookCallout source="Scherz 2.37.2 · Limitations of SPICE" title="原著警钟：仿真永远不能替代真实硬件原型">
          <p>
            Scherz 专门留了一节提醒工程师不要盲信仿真：<strong>“SPICE is not a prototype substitute.”</strong>
            原因有三：① 仿真精度受限于简化模型；② 仿真世界默认没有电磁干扰（EMI）、线间串扰、寄生电容和电源纹波；③ SPICE 不会告诉你某颗电阻因为功率选小了而在 10 秒后烧焦起火（电脑“不在乎数字有多大”）。
          </p>
        </BookCallout>
      </section>

      {/* Section 3.3 Hierarchy & ECO */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">3.3 大型项目怎么画：层次化图纸（Hierarchy）与命名空间</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          当一块电路板有上千个零件（比如一台机器人主板有 4 路完全相同的电机驱动电路），全部塞在一张图里没人看得懂。
          于是原理图引入了软件工程中“函数复用”的思想——<strong>层次化图纸（Hierarchical Sheets）</strong>：
        </p>

        <div className="technical-card p-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7">
              <svg viewBox="0 0 460 190" className="w-full h-auto">
                {/* Root Sheet */}
                <rect x="15" y="15" width="175" height="160" rx="8" fill="var(--bg-canvas)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                <text x="102" y="36" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">
                  顶层图纸 Root.sch
                </text>
                <rect x="35" y="52" width="135" height="44" rx="5" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
                <text x="102" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
                  Sheet: /MOTOR_L
                </text>
                <text x="102" y="87" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">
                  引用 motor_driver.sch
                </text>

                <rect x="35" y="112" width="135" height="44" rx="5" fill="var(--bg-surface)" stroke="var(--accent-copper)" strokeWidth="1.8" />
                <text x="102" y="131" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">
                  Sheet: /MOTOR_R
                </text>
                <text x="102" y="147" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-muted)">
                  引用 motor_driver.sch
                </text>

                {/* Arrows */}
                <path d="M 195 95 L 250 95 M 243 89 L 251 95 L 243 101" fill="none" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
                <text x="222" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-cobalt)">扁平化</text>

                {/* Flattened Netlist */}
                <rect x="255" y="15" width="190" height="160" rx="8" fill="var(--bg-code)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="350" y="36" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-tech" fill="var(--accent-emerald)">
                  编译后唯一实例路径
                </text>
                <text x="272" y="64" fontSize="10.5" className="font-mono-tech" fill="var(--text-primary)">/MOTOR_L/Q1 → 位号 Q1</text>
                <text x="272" y="83" fontSize="10.5" className="font-mono-tech" fill="var(--text-primary)">/MOTOR_L/R1 → 位号 R1</text>
                <text x="272" y="102" fontSize="10.5" className="font-mono-tech" fill="var(--accent-cobalt)">Net: /MOTOR_L/PWM</text>
                <line x1="270" y1="112" x2="430" y2="112" stroke="var(--border-hairline)" />
                <text x="272" y="131" fontSize="10.5" className="font-mono-tech" fill="var(--text-primary)">/MOTOR_R/Q1 → 位号 Q2</text>
                <text x="272" y="150" fontSize="10.5" className="font-mono-tech" fill="var(--text-primary)">/MOTOR_R/R1 → 位号 R2</text>
                <text x="272" y="167" font-Size="10.5" className="font-mono-tech" fill="var(--accent-cobalt)">Net: /MOTOR_R/PWM</text>
              </svg>
            </div>
            <div className="md:col-span-5 text-xs space-y-2.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                <strong>局部作用域 vs 全局网络：</strong> 子图纸内部普通网络标号（如 <code>PWM</code>）只在当前子实例内有效，必须通过 <strong>Sheet Port（端口）</strong> 才能暴露给父图纸；而电源符（如 <code>GND</code>、<code>+12V</code>）默认全局穿透。
              </p>
              <p>
                <strong>ECO 前后向同步（Engineering Change Order）：</strong> 原理图改了连线或增删零件，同步推送到 PCB 叫“前向注释”；在 PCB 上为了布线顺手把单片机的 PA1 和 PA2 引脚对调后反向写回原理图，叫“后向注释（Back-Annotation）”。
              </p>
            </div>
          </div>
        </div>
      </section>

      <DevInsightCallout>
        <p>
          <strong>小心“共享子图文件”的位号存储陷阱：</strong>
          既然 <code>/MOTOR_L</code> 和 <code>/MOTOR_R</code> 指向同一份 <code>motor_driver.sch</code> 模板文件，那么 <code>Q1</code> 和 <code>Q2</code> 的物理位号信息绝对不能直接写死在子图文件里的电阻对象上！
          正确做法是：在子图实例节点或根工程树中维护一张 <code>InstancePath → RefDes</code> 映射表，这也是 KiCad 从 v5 升级到 v6/v7 重点解决的架构问题之一。
        </p>
      </DevInsightCallout>
    </div>
  );
};
