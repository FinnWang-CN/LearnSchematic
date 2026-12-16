import React, { useState } from 'react';

interface LayerSpec {
  id: string;
  level: string;
  name: string;
  subtitle: string;
  responsibilities: string[];
  algorithms: string;
  codeSnippet: string;
  references: string;
}

const ARCH_LAYERS: LayerSpec[] = [
  {
    id: 'ui',
    level: 'L5 · 交互与渲染层',
    name: '无限画布、正交吸附与实时协作光标',
    subtitle: 'HTML5 Canvas / WebGL2 / Skia / Qt GraphicsView',
    responsibilities: [
      '处理海量图元（上万个引脚和线段）在 60fps 下的无卡顿平移缩放',
      '网格吸附（Grid Snapping）、正交拐角智能避障连线、多级 LOD 细节显示',
      '实时高亮被选中的整条网络（Cross-probing：点一个引脚亮起全图同网络线）',
    ],
    algorithms: 'R-Tree / QuadTree 空间索引（O(log N) 命中检测）、A* 避障正交布线',
    codeSnippet: `// 空间索引命中测试示例
const hitItem = spatialIndex.search({
  minX: worldPos.x - tolerance,
  minY: worldPos.y - tolerance,
  maxX: worldPos.x + tolerance,
  maxY: worldPos.y + tolerance,
});`,
    references: 'Flux.ai (WebGL), KiCad GAL (OpenGL/Cairo)',
  },
  {
    id: 'ast',
    level: 'L4 · 文档模型 / AST 层',
    name: '稳定 UUID + 逻辑与坐标解耦的数据底座',
    subtitle: 'JSON Graph / S-Expression / Command Pattern / CRDT',
    responsibilities: [
      '每个器件实例、引脚与导线拥有全局不可变 UUID，彻底解决位号重排导致 ECO 崩溃',
      '严格分离「逻辑拓扑关系」与「坐标/颜色/字号排版」，为清晰 Git Diff 打基础',
      '所有用户编辑动作封装为可逆 Command（支持 Undo/Redo 与 Yjs 多人协同）',
    ],
    algorithms: '不可变状态树 (Immutable AST)、命令模式撤销栈、CRDT 冲突消解',
    codeSnippet: `interface ComponentInstance {
  uuid: string;          // 永不变更的物理追踪ID
  refDes: string;        // 如 "R14"（可安全重命名）
  symbolId: string;
  footprintId: string;
  mpn?: string;          // 绑定真实供应链料号
  layout: { x: number; y: number; rotation: 0 | 90 | 180 | 270 };
}`,
    references: 'KiCad .kicad_sch (S-Expression), AllSpice',
  },
  {
    id: 'netlist',
    level: 'L3 · 拓扑连接与网表引擎',
    name: '超图（Hypergraph）建模 + 层级扁平化',
    subtitle: 'Union-Find 并查集 / 作用域树解析',
    responsibilities: [
      '把“导线相连、T型节点、同名 Net Label、全局电源符”动态合并为电气网络 (Net)',
      '处理层次化图纸（Hierarchical Sheet）：相同子模块被复用多次时生成唯一路径前缀',
      '编译输出标准中间网表（JSON / KiCad / SPICE），驱动仿真与 PCB 布局',
    ],
    algorithms: '并查集 (Disjoint Set Union) 实时合网、DFS 层级树扁平化',
    codeSnippet: `// 超图网表模型：一条超边连接任意多个引脚
interface NetHyperedge {
  netName: string;       // 如 "/POWER_SUB/VCC_3V3"
  voltageDomain?: number;
  connectedPins: Array<{ componentUuid: string; pinNumber: string }>;
}`,
    references: 'KiCad Connectivity Algo, atopile Compiler',
  },
  {
    id: 'erc',
    level: 'L2 · 规则检查引擎 (ERC)',
    name: '传统引脚矩阵 + 下一代物理语义规则',
    subtitle: '两层静态检查架构（语法层 + 语义层）',
    responsibilities: [
      '第一层（基础矩阵）：查 Output-Output 短接、未连接输入脚、无驱动电源脚',
      '第二层（语义破局）：查跨电压域直连（5V→3.3V）、I2C 缺失上拉电阻、缺少去耦电容',
      '直接输出可定位到画布 UUID 与坐标的诊断报告，支持一键自动修复建议',
    ],
    algorithms: '2D 引脚方向查找表 + 图遍历约束传播（电压/电流域传播）',
    codeSnippet: `// 语义级 ERC 规则示例：跨电压域检查
for (const net of netlist.nets) {
  const drivers = net.pins.filter(p => p.dir === 'Output' || p.dir === 'PowerOut');
  const maxDriverV = Math.max(...drivers.map(d => d.voltage));
  for (const sink of net.pins.filter(p => p.maxTolerantV < maxDriverV)) {
    reportError('VOLTAGE_OVERSTRESS', sink, \`\${maxDriverV}V 驱动超过耐压 \${sink.maxTolerantV}V\`);
  }
}`,
    references: 'CADY Pre-layout Audit, 下一代 AI EDA',
  },
  {
    id: 'eco',
    level: 'L1 · 生态与互操作层',
    name: '库解析、供应链接口与标准格式导入导出',
    subtitle: 'KiCad / SPICE / PDF Datasheet AI 提取 / ERP BOM',
    responsibilities: [
      '兼容导入 KiCad 符号与封装库，避免新工具陷入“冷启动无库可用”的死胡同',
      '集成元器件供应链 API（库存/价格/替代料）与 AI Datasheet 引脚抽取助手',
      '提供直观的可视化版本 Diff 视图与与 PCB 编辑器的实时内存双向交叉探针',
    ],
    algorithms: '多格式 Parser/Serializer、结构化表格抽取、视觉图元树 Diff',
    codeSnippet: `// 跨工具互操作出口
exportToKiCadSch(ast);   // 兼容开源生态
exportToSpice(netlist);  // 送入 ngspice 仿真
exportToBomCsv(ast);     // 含真实 MPN 与库存预警`,
    references: 'SnapEDA, KiCad-CLI, tscircuit',
  },
];

export const ArchitectureLayersDiagram: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('netlist');
  const active = ARCH_LAYERS.find((l) => l.id === activeId) || ARCH_LAYERS[2];

  return (
    <div className="technical-card p-5 sm:p-6 my-6">
      <div className="mb-4">
        <h3 className="font-semibold text-base">原理图软件 5 层工程架构（点击各层查看核心数据结构）</h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          无论是传统桌面软件（KiCad）还是现代 Web/Code 架构（Flux / tscircuit），底层均遵循这五层分工
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Stack */}
        <div className="lg:col-span-5 space-y-2">
          {ARCH_LAYERS.map((layer) => {
            const isSelected = layer.id === active.id;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveId(layer.id)}
                className="w-full text-left p-3.5 rounded-lg border transition-all cursor-pointer"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-cobalt-soft)' : 'var(--bg-canvas)',
                  borderColor: isSelected ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-[11px] font-bold"
                    style={{ color: isSelected ? 'var(--accent-cobalt)' : 'var(--accent-copper)' }}
                  >
                    {layer.level}
                  </span>
                  <span className="text-[10px] font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                    点击查看
                  </span>
                </div>
                <div className="font-semibold text-sm mt-0.5">{layer.name}</div>
                <div className="text-[11px] font-mono-tech mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                  {layer.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Inspector */}
        <div
          className="lg:col-span-7 rounded-xl border p-4 sm:p-5 space-y-4"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
        >
          <div>
            <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              {active.level}
            </span>
            <h4 className="text-lg font-bold mt-0.5">{active.name}</h4>
            <p className="text-xs font-mono-tech mt-0.5" style={{ color: 'var(--text-muted)' }}>
              典型技术栈：{active.subtitle}
            </p>
          </div>

          <div className="text-xs space-y-1.5">
            <div className="font-semibold">核心职责</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              {active.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <div
            className="p-2.5 rounded-lg border text-xs"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
          >
            <span className="font-semibold" style={{ color: 'var(--accent-copper)' }}>
              关键数据结构与算法：
            </span>
            <span>{active.algorithms}</span>
          </div>

          <div>
            <div className="text-xs font-semibold mb-1.5">核心类型/算法伪代码</div>
            <pre
              className="font-mono-tech text-[11px] leading-relaxed p-3 rounded-lg border overflow-x-auto"
              style={{
                backgroundColor: 'var(--bg-code)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {active.codeSnippet}
            </pre>
          </div>

          <div className="text-[11px] font-mono-tech" style={{ color: 'var(--text-muted)' }}>
            业界参考实现：{active.references}
          </div>
        </div>
      </div>
    </div>
  );
};
