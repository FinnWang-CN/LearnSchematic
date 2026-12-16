import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { RealSchematicWalkthrough } from '../components/diagrams/RealSchematicWalkthrough';
import { SpiceAndNetlistDemo } from '../components/diagrams/SpiceAndNetlistDemo';

export const Module6RealSchematic: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 06 · 综合实战：手把手拆解完整原理图 & SPICE"
        title="把全书零件串起来：读懂一张真实 MCU 最小系统原理图"
        subtitle="按照「先拆模块、再顺信号、逐一问“删掉它会怎样”」的实战方法读懂整板原理图，并揭秘 SPICE 仿真算矩阵的原理。"
        sources={['Scherz Ch.2.37 & 7.2', '嘉立创开源广场', 'Falstad']}
      />

      {/* 6.1 Complete MCU Minimum System Walkthrough */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.1 实战拆图：一张麻雀虽小、五脏俱全的 MCU 控制板原理图</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          拿到一张包含上百个零件的陌生原理图时千万别从左上角按顺序数引脚！按照 <strong>All About Circuits 与嘉立创工程师</strong>推崇的模块化读图法：先找电源入口与稳压，再找主控芯片与去耦复位，最后顺着通信接口和驱动电路向外读。点击下面图纸中的任意功能区块：
        </p>

        <RealSchematicWalkthrough />

        <div className="technical-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong>下一步最佳练兵场：</strong>去国内 <strong>嘉立创开源硬件平台 (OSHWHub)</strong> 搜几份带“STM32 最小系统”或“ESP32 开发板”的开源工程，用本章的 6 区块法试着把整张图拆解一遍！
          </div>
          <a
            href="https://oshwhub.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold shrink-0"
            style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--accent-cobalt)', color: 'var(--accent-cobalt)' }}
          >
            <span>前往嘉立创开源广场拆图</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 6.2 SPICE Simulation & Nodal Matrix */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.2 电路怎么在电脑里“算起来”？SPICE 改进节点分析法</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          不管是专业仿真软件 LTspice / PSpice 还是网页神器 Falstad，底层核心引擎都是 UC Berkeley 在 1972 年开源的 <strong>SPICE</strong>。Scherz 第 2.37 节用短短几页把它的数学灵魂讲透了：软件先把原理图剥离坐标转成纯连接网表（<code>Node 0</code> 恒定为 GND），然后对每个节点列基尔霍夫电流方程，自动拼出电导矩阵 <span className="font-mono-tech">G</span>，再通过矩阵求逆算出所有节点电压！
        </p>

        <SpiceAndNetlistDemo />

        <BookCallout source="Scherz 2.37.2 · Limitations of SPICE" title="原著警钟：仿真全绿，实物仍可能冒烟">
          <p>
            Scherz 在第 2.37.2 节郑重警告：<strong>“SPICE is not a prototype substitute（仿真不能替代实物原型测试）。”</strong>
            电脑里的仿真默认没有空间电磁干扰（EMI）、没有电源线寄生电感、也没有“0402 小电阻扛不住 1W 功率而烧黑”的物理破坏模型——仿真只验证你电路的理想数学逻辑，真正可靠性永远要在面包板和示波器上见真章。
          </p>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          <strong>从“读懂图”到“造软件”的桥梁：</strong>你看，无论一张原理图画得多漂亮，一旦送去 SPICE 仿真或者送去 PCB 布局，软件真正吃进去的其实都是右上方那份剥离了位置信息的 <strong>网表（Netlist）</strong> 与 <strong>BOM 清单</strong>。下一章，我们就专门把电路知识转化为 EDA 软件开发视角！
        </p>
      </DevInsightCallout>
    </div>
  );
};
