export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceTag: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '根据 Scherz《实用电子元器件与电路基础》第 7.2.1 节制图规范，以下哪种原理图布局习惯最能降低读图心智负担？',
    options: [
      '把信号流向设为从右向左，这样符合反向推导习惯',
      '输入放左侧、输出放右侧；正电源放上方、参考地放下方',
      '按器件封装大小从左到右排列，方便采购估算主板尺寸',
      '所有电路全部画在同一个密集网格里，避免功能分区留白',
    ],
    correctIndex: 1,
    explanation: '标准原理图习惯“信号从左到右流动，电源轨在上、参考地在下”，并按功能模块（电源、放大、滤波、MCU）清晰分区留白，就像写代码缩进和拆分函数一样提升可读性。',
    sourceTag: 'Scherz 7.2.1',
  },
  {
    id: 'q2',
    question: '在原理图绘制导线交叉时，为什么现代工程规范强烈建议“用两个错开的 T 型节点代替十字四通节点”？',
    options: [
      '因为十字交叉会让铜箔走线产生趋肤效应',
      '因为 T 型节点的软件渲染速度比十字节点快 10 倍',
      '防止缩小视图或低分辨率打印时，交叉点上的小圆点模糊导致“相连”与“跨过不连”产生歧义',
      '因为 SPICE 仿真器无法处理 4 条线连在同一个节点上',
    ],
    correctIndex: 2,
    explanation: '这是经典读图防错规则：如果默认“十字交叉处有黑点才算连”，黑点一旦打印不清或缩放太小，读图人就可能把本该跨过不连的线误焊在一起。错开成两个 T 型节点彻底消除歧义。',
    sourceTag: '制图规范 · 导线语法',
  },
  {
    id: 'q3',
    question: '在实验室使用正、负、地三端直流稳压电源时（Scherz 2.10），初学者只将灯泡接在“+”和“GND（机壳大地）”两端，为什么灯泡不亮？',
    options: [
      '因为直流电无法通过大地传导',
      '因为电源内部的“GND”端子仅接设备金属外壳和市电大地，与电源内部的“-”负输出端默认不相连，无法构成电流回流闭环',
      '因为灯泡需要正负双电源才能驱动',
      '因为 GND 端子的内阻高达 10 MΩ',
    ],
    correctIndex: 1,
    explanation: 'Scherz 2.10 特别强调：台式电源面板上的“GND”是保护大地（Earth Ground），电源输出电流必须回到“-”端才能形成完整回路。只有把“-”和“GND”用跳线短接，电路才成为“接地负载”。',
    sourceTag: 'Scherz 2.10',
  },
  {
    id: 'q4',
    question: '为什么在绘制如 SOT-23 封装的 NPN 三极管或 MOSFET 时，工程师最害怕“Symbol 与 Footprint 引脚映射出错”？',
    options: [
      '因为这会导致 Git Diff 产生很多冲突',
      '因为同一型号晶体管的塑料封装外形虽同为 1-2-3 脚，但不同厂家或不同器件的 B/C/E（或 G/D/S）对应物理脚号可能完全不同，一旦映射反了打板即短路烧毁',
      '因为 PCB 软件不允许 3 个脚的器件',
      '因为符号引脚必须是 Passive 类型才能编译',
    ],
    correctIndex: 1,
    explanation: 'Symbol 只表达逻辑功能（B/C/E），Footprint 只定义物理焊盘（Pad 1/2/3）。不同系列器件的引脚序千差万别，这是建库与查 Datasheet 阶段最痛、返工代价最高的错误来源之一。',
    sourceTag: '符号与封装解耦',
  },
  {
    id: 'q5',
    question: '关于 SPICE 仿真器（Scherz 2.37），以下哪种说法是准确的？',
    options: [
      'SPICE 底层使用改进节点分析法（MNA）求解 G·v = i 矩阵，但它默认是理想无寄生环境，无法代替真实硬件原型测试',
      'SPICE 能够自动检测 PCB 走线太细引起的发热起火风险',
      '只要 SPICE 仿真波形完美，焊接实物板就 100% 不会自激振荡',
      'SPICE 只能仿真纯电阻电路，无法处理电容和电感',
    ],
    correctIndex: 0,
    explanation: 'Scherz 2.37.2 明确指出：SPICE 的准确性受限于器件简化模型，默认不含真实电磁干扰、串扰、地环路和过热烧毁预测，“SPICE is not a prototype substitute（仿真不能替代实物原型）”。',
    sourceTag: 'Scherz 2.37',
  },
  {
    id: 'q6',
    question: '在开发原理图软件的网表引擎时，最贴合“一个网络（Net）同时连接多个器件引脚（Pin）”的数据结构模型是？',
    options: [
      '单向链表（Linked List）',
      '超图（Hypergraph），其中节点是引脚 Pin，一条超边（Net）可连接任意数量的引脚，并借助并查集动态合并网络',
      '二叉树（Binary Tree）',
      '二维像素矩阵（Bitmap）',
    ],
    correctIndex: 1,
    explanation: '普通图的边只能连两个点，但电路中 VCC 或 GND 往往同时连接上百个引脚，因此“超图（Hypergraph）”加上“并查集（Union-Find）”处理 Wire/Junction/NetLabel 合并是最优雅的模型。',
    sourceTag: 'MOD 05 · 架构模型',
  },
  {
    id: 'q7',
    question: '为什么硬件工程师常常吐槽传统 EDA 的 ERC（电气规则检查）“绿灯全过但板子还是烧了”？',
    options: [
      '因为传统 ERC 默认关闭了所有检查选项',
      '因为传统 ERC 主要只做静态引脚类型矩阵碰撞检查（如 Output-Output），缺乏对电压域越界（5V 接 3.3V）、总线缺失上拉电阻等物理/协议语义的理解',
      '因为 ERC 只检查 PCB 层而不检查原理图',
      '因为所有芯片引脚默认都是 Output 类型',
    ],
    correctIndex: 1,
    explanation: '一个 5V Output 脚接到 3.3V Input 脚，在传统 ERC 矩阵里是“Output → Input = Pass”，但它会在物理上烧毁 3.3V 芯片 IO 口！引入“语义级 ERC”是新一代原理图软件的重要突破口。',
    sourceTag: 'MOD 04 & 05 · 痛点与 ERC',
  },
  {
    id: 'q8',
    question: '如果要在你开发的原理图软件中彻底缓解“改图后同步到 PCB 崩溃（ECO 痛点）”和“Git Diff 不可读”，最核心的两个底层设计决策是？',
    options: [
      '将原理图保存为加密二进制格式 + 强制用户每次手写网表',
      '用稳定 UUID 追踪器件实例（而非依赖易变的位号 R1/R2）+ 把“逻辑连接拓扑”与“图形坐标信息”清晰分层存储',
      '禁止用户使用层次化图纸，所有电路强制画在一张 A0 图纸上',
      '取消撤销/重做栈，每次修改直接覆写云端数据库',
    ],
    correctIndex: 1,
    explanation: '基于不可变 UUID 追踪实例让重命名位号不再破坏 PCB 映射；逻辑拓扑与纯排版坐标解耦，则能过滤掉“仅仅挪动了电阻 2mm”产生的无效文本噪音，让语义级 Diff 成为可能。',
    sourceTag: 'MOD 05 · 软件架构',
  },
];

export interface MvpTask {
  id: string;
  phase: 'Phase 1 · 画布与基础交互' | 'Phase 2 · 拓扑网表与 ERC' | 'Phase 3 · 生态差异化突破';
  title: string;
  detail: string;
}

export const MVP_TASKS: MvpTask[] = [
  {
    id: 'mvp-1',
    phase: 'Phase 1 · 画布与基础交互',
    title: '搭建无限画布与网格吸附引擎',
    detail: '支持平移缩放（Canvas/WebGL/SVG）、正交网格吸附（如 1.27mm / 50mil）及 R-Tree 空间索引加速点选与框选。',
  },
  {
    id: 'mvp-2',
    phase: 'Phase 1 · 画布与基础交互',
    title: '实现命令模式撤销栈与 JSON AST 文档模型',
    detail: '所有增删改移动均封装为可逆 Command（Execute/Undo），节点携带永久 UUID，逻辑数据与样式坐标分离。',
  },
  {
    id: 'mvp-3',
    phase: 'Phase 1 · 画布与基础交互',
    title: '构建基础符号渲染与正交导线交互',
    detail: '支持元器件旋转/镜像、正交拐角连线（自动避让障碍物）、T型黑点自动识别以及网络标号（Net Label）放置。',
  },
  {
    id: 'mvp-4',
    phase: 'Phase 2 · 拓扑网表与 ERC',
    title: '实现基于并查集的实时连通性引擎',
    detail: '将导线端点重合、T型节点、同名 Net Label 与全局电源符自动合并为同一电气网络，输出标准 JSON/SPICE 网表。',
  },
  {
    id: 'mvp-5',
    phase: 'Phase 2 · 拓扑网表与 ERC',
    title: '开发两层 ERC 检查引擎（矩阵 + 语义）',
    detail: '基础层覆盖引脚方向矩阵碰撞与悬空检查；进阶层检查电压域匹配、I2C 上拉缺失与电源极性，并在画布高亮定位。',
  },
  {
    id: 'mvp-6',
    phase: 'Phase 2 · 拓扑网表与 ERC',
    title: '支持层次化子电路与位号自动扁平化',
    detail: '允许将子电路封装为带 Port 的方块多次实例化，导出网表时自动生成带作用域路径的唯一位号（如 /PWR_1/R1）。',
  },
  {
    id: 'mvp-7',
    phase: 'Phase 3 · 生态差异化突破',
    title: '打通「符号 + 封装 + 真实料号」三位一体物料模型',
    detail: '从源头杜绝引脚错位与无料号 BOM，支持导出干净 BOM 表及 KiCad `.kicad_sch` / `.kicad_net` 互操作。',
  },
  {
    id: 'mvp-8',
    phase: 'Phase 3 · 生态差异化突破',
    title: '打造可视化语义 Diff 与 AI Datasheet 建库助手',
    detail: '针对硬件工程师最痛的两大场景：自动解析 PDF 生成器件符号，并在两个版本间直接高亮“增删改的器件与网络”。',
  },
];

export const FURTHER_RESOURCES = [
  {
    title: '《实用电子元器件与电路基础》第4版 (Practical Electronics for Inventors)',
    desc: '本文核心理论基石。重点推荐精读：Ch.2.10（接地）、Ch.2.37（SPICE 原理）、Ch.3–4（器件与封装）、Ch.7.2（原理图与制板实操）。',
    tag: '经典圣经教材',
    url: '',
  },
  {
    title: 'KiCad 源码与 S-Expression 文件格式文档',
    desc: '开源桌面 EDA 架构的最佳教科书，可深入研究 Eeschema 如何组织符号库、网络表、层次化图纸与 ERC 规则。',
    tag: '开源架构范本',
    url: 'https://dev-docs.kicad.org/',
  },
  {
    title: 'tscircuit（TypeScript / React 写电路与自动布局）',
    desc: '用前端工程师最熟悉的 React 组件模型描述电路并生成原理图/PCB，非常值得借鉴其自动布局与数据模型设计。',
    tag: 'Hardware-as-Code',
    url: 'https://github.com/tscircuit/tscircuit',
  },
  {
    title: 'atopile（Python 风格声明式电路编译器）',
    desc: '像写代码一样通过模块化、类型约束与 Git 协作来设计复杂硬件电路，探索编译器思维在 EDA 中的落地。',
    tag: '声明式 EDA',
    url: 'https://github.com/atopile/atopile',
  },
  {
    title: 'AllSpice.io 硬件 Git Diff 理念解析',
    desc: '解决硬件工程“Git Diff 不可读”痛点的代表性思路，学习如何把图纸变更转化为对象级可视化审查体验。',
    tag: '协同与审查',
    url: 'https://www.allspice.io/',
  },
];
