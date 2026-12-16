export type RouteId =
  | 'overview'
  | 'basics'
  | 'symbols'
  | 'workflow'
  | 'pain-points'
  | 'architecture'
  | 'quiz';

export interface ModuleMeta {
  id: RouteId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  readTime: string;
  sources: string[];
  highlights: string[];
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'overview',
    code: 'INDEX',
    title: '课程总览与软件思维映射',
    shortTitle: '总览与学习地图',
    subtitle: '用程序员熟悉的语言建立硬件原理图心智模型',
    readTime: '3 分钟',
    sources: ['全站导学', 'Scherz Ch.1'],
    highlights: ['源码 ⇄ 原理图类比', '6 大核心模块路径', '学习进度追踪'],
  },
  {
    id: 'basics',
    code: 'MOD 01',
    title: '原理图的本质与制图语法',
    shortTitle: '01 · 原理图本质与语法',
    subtitle: '从“水流类比”出发，彻底搞懂电气连接、节点、网络标号与接地符号',
    readTime: '10 分钟',
    sources: ['Scherz 2.3.5 水流类比', 'Scherz 2.10 接地符号', 'Scherz 7.2.1 制图规范'],
    highlights: ['逻辑视图 vs 物理 PCB', 'T型节点 vs 十字交叉', '4 种接地符号辨析', '烂图 vs 好图交互对比'],
  },
  {
    id: 'symbols',
    code: 'MOD 02',
    title: '核心元器件符号与封装解耦',
    shortTitle: '02 · 元器件符号与封装',
    subtitle: '认识 18 种高频符号，理解为什么 Symbol 与 Footprint 必须分离又精确绑定',
    readTime: '12 分钟',
    sources: ['Scherz Ch.3 被动元件', 'Scherz Ch.4 半导体与 IC 封装', 'Scherz 7.2.1 标注规范'],
    highlights: ['ANSI 美标 vs IEC 国标切换', '符号/封装分离与映射陷阱', '多子单元与隐藏电源脚坑'],
  },
  {
    id: 'workflow',
    code: 'MOD 03',
    title: '工程流转：仿真、网表与层级',
    shortTitle: '03 · 工程流转与网表',
    subtitle: '原理图画完之后去哪了？揭秘 SPICE 节点矩阵、层次化图纸与 ECO 同步',
    readTime: '11 分钟',
    sources: ['Scherz 2.37 SPICE 节点法', 'Scherz 7.2.2-7.2.5 CAD 流程', 'Scherz 7.5.22 EDA 工具'],
    highlights: ['6 步工程流水线', '可调节 SPICE 节点矩阵实验', '层次化图纸命名空间扁平化', '前后向 ECO 同步'],
  },
  {
    id: 'pain-points',
    code: 'MOD 04',
    title: '真实调研：EDA 痛点与产品机会',
    shortTitle: '04 · 用户痛点全景调研',
    subtitle: '深入硬件工程师吐槽现场，拆解 Altium / KiCad / 立创EDA / OrCAD 核心摩擦',
    readTime: '12 分钟',
    sources: ['2024-2025 硬件社区调研', 'AllSpice / Flux / Reddit / 中文社区'],
    highlights: ['四大 EDA 优劣势矩阵', '7 大跨软件共性痛点', '痛点象限气泡图', '软件开发突破口'],
  },
  {
    id: 'architecture',
    code: 'MOD 05',
    title: '原理图软件工程架构与实战沙盒',
    shortTitle: '05 · 软件架构与 ERC 沙盒',
    subtitle: '把行业痛点翻译成软件架构：超图网表、并查集、Mini-ERC 实时检查与下一代趋势',
    readTime: '14 分钟',
    sources: ['KiCad S-Expression', 'atopile / tscircuit / Flux 架构'],
    highlights: ['5 层 EDA 架构交互拆解', '交互式 Mini-ERC 实时检查沙盒', '语法级 vs 语义级检查对比', 'AI + Hardware-as-Code'],
  },
  {
    id: 'quiz',
    code: 'MOD 06',
    title: '知识自测与 MVP 开发行动清单',
    shortTitle: '06 · 知识自测与 MVP 清单',
    subtitle: '8 道情景实战题检验理解，领取从零开发原理图编辑器的 3 阶段 MVP 路线图',
    readTime: '8 分钟',
    sources: ['Scherz 综合练习', '全站架构实践清单'],
    highlights: ['8 题即时判分与详尽解析', '可持久化 MVP 开发清单', '原书章节速查与开源参考'],
  },
];

export interface MentalModelMapping {
  hardwareTerm: string;
  softwareTerm: string;
  analogy: string;
  devNote: string;
}

export const MENTAL_MODEL_MAPPINGS: MentalModelMapping[] = [
  {
    hardwareTerm: '原理图 (Schematic)',
    softwareTerm: '高级源代码 (Source Code)',
    analogy: '表达“谁连着谁、信号怎么流”的逻辑蓝图，不关心元器件在板子上实际相距几毫米。',
    devNote: '对应编辑器的核心文档模型（Document AST / Graph）。',
  },
  {
    hardwareTerm: '原理图符号 (Symbol)',
    softwareTerm: '接口定义 (Interface / Type)',
    analogy: '只定义引脚编号、名称与电气方向（Input/Output/Power），不管芯片物理长什么样。',
    devNote: '同一电阻符号可对应 0402 贴片或直插色环，就像一个接口有多种实现类。',
  },
  {
    hardwareTerm: 'PCB 封装 (Footprint)',
    softwareTerm: '具体实现 (Implementation)',
    analogy: '芯片焊盘在真实电路板上的物理坐标、孔径大小与丝印边框（mm 级精度）。',
    devNote: 'Symbol 与 Footprint 的引脚编号一旦映射错位，打样回来的板子直接报废。',
  },
  {
    hardwareTerm: '网表 (Netlist)',
    softwareTerm: '中间表示 (IR / AST)',
    analogy: '剥离所有美观排版的“纯连接关系清单”，描述网络名称与所有相连引脚的集合。',
    devNote: '原理图软件的核心编译产物，采用超图（Hypergraph）建模：节点=Pin，超边=Net。',
  },
  {
    hardwareTerm: '电气规则检查 (ERC)',
    softwareTerm: '静态类型检查 / Linter',
    analogy: '在花钱打板之前，自动检查“两个输出短路”、“电源脚悬空”等低级连线事故。',
    devNote: '传统 EDA 只做浅层引脚矩阵检查，下一代软件的机会在于“语义级检查”（电压域/上拉/功耗）。',
  },
  {
    hardwareTerm: '层次化图纸 (Hierarchy)',
    softwareTerm: '函数 / 模块化调用',
    analogy: '把“电源模块”、“USB 接口”封装成方块，在顶层图纸像调用函数一样复用多次。',
    devNote: '导出网表前必须做命名空间扁平化（如 /Power_1/R1 与 /Power_2/R1）。',
  },
  {
    hardwareTerm: 'PCB 与 Gerber 文件',
    softwareTerm: '编译后的二进制可执行文件',
    analogy: '把逻辑连线变成物理铜箔走线，最终输出给工厂光绘机加工的制造文件。',
    devNote: '改原理图后同步更新 PCB 称为 ECO（工程变更指令），是用户最怕崩溃的环节。',
  },
];

export interface SearchEntry {
  id: string;
  title: string;
  category: string;
  route: RouteId;
  keywords: string;
  summary: string;
}

export const SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: 's-water',
    title: '水流类比与电路三视图',
    category: 'MOD 01 · 基础语法',
    route: 'basics',
    keywords: '水流 电压 电流 电阻 开关 LED 原理图 PCB 区别 Scherz 2.3.5',
    summary: '用电池=水泵、电阻=细管道、开关=水闸理解原理图如何抽象物理世界。',
  },
  {
    id: 's-ground',
    title: '4 种接地符号与浮地触电隐患',
    category: 'MOD 01 · 基础语法',
    route: 'basics',
    keywords: 'GND Earth Chassis AGND DGND 接地 噪声 星型单点接地 Scherz 2.10',
    summary: '区分大地、机壳地、数字地与模拟地，理解为什么不能把地符号当万能垃圾桶。',
  },
  {
    id: 's-wire',
    title: '导线连接、T型节点与网络标号',
    category: 'MOD 01 · 基础语法',
    route: 'basics',
    keywords: 'T型 十字交叉 跨接点 Net Label Bus 总线 隐藏飞线',
    summary: '为什么规范原理图严禁使用十字四通节点？隐式网络标号如何保持画面整洁？',
  },
  {
    id: 's-rules',
    title: 'Scherz 原理图绘制黄金 7 法则',
    category: 'MOD 01 · 基础语法',
    route: 'basics',
    keywords: '左进右出 上正下负 功能分区 位号 前缀 烂图 好图 7.2.1',
    summary: '左输入右输出、电源在上接地在下，对比“反面教材”与规范原理图的阅读体验差异。',
  },
  {
    id: 's-symbols',
    title: '18 种核心电子元器件符号图鉴',
    category: 'MOD 02 · 符号百科',
    route: 'symbols',
    keywords: '电阻 电容 电感 变压器 二极管 稳压管 肖特基 LED BJT MOSFET 运放 逻辑门 ANSI IEC',
    summary: '支持美标 ANSI 与欧标 IEC 实时切换，含极性陷阱、水类比与引脚电气属性。',
  },
  {
    id: 's-footprint',
    title: 'Symbol 与 Footprint 解耦及引脚映射错位',
    category: 'MOD 02 · 符号百科',
    route: 'symbols',
    keywords: '符号 封装 解耦 SOT-23 TO-220 0402 0805 Pin Number Pad Number 镜像',
    summary: '为什么一个三极管符号会因为 2/3 脚映射反了导致整批板子发烫报废？',
  },
  {
    id: 's-spice',
    title: 'SPICE 仿真与改进节点分析法 (MNA)',
    category: 'MOD 03 · 工程流转',
    route: 'workflow',
    keywords: 'SPICE 仿真 节点分析 电导矩阵 G*v=i 网表 BOM Scherz 2.37',
    summary: '实时拖动电阻滑块观察 G·v=i 矩阵求解节点电压，同时理解 SPICE 的局限性。',
  },
  {
    id: 's-hierarchy',
    title: '层次化图纸与命名空间扁平化',
    category: 'MOD 03 · 工程流转',
    route: 'workflow',
    keywords: '层次化图纸 Hierarchical Sheet Port 扁平化 R1 ECO 同步',
    summary: '多页工程复用子电路时，网表引擎如何避免位号与网络名冲突？',
  },
  {
    id: 's-eda-compare',
    title: 'Altium / KiCad / 嘉立创EDA / OrCAD 痛点对比',
    category: 'MOD 04 · 用户痛点',
    route: 'pain-points',
    keywords: 'Altium Designer KiCad 嘉立创EDA 立创EDA OrCAD 吐槽 对比 律师函 卡顿 断网',
    summary: '一线硬件工程师对四大主流 EDA 软件的真实抱怨与适用边界。',
  },
  {
    id: 's-7pains',
    title: '7 大跨软件共性痛点与产品突破口',
    category: 'MOD 04 · 用户痛点',
    route: 'pain-points',
    keywords: '建库 Datasheet Git Diff 二进制 ERC 盲区 BOM 供应链 ECO 审图 排版',
    summary: '从建库地狱、Git Diff 不可读到 ERC 只查语法不查物理，定位高价值软件切入点。',
  },
  {
    id: 's-arch',
    title: '5 层原理图软件架构与数据结构',
    category: 'MOD 05 · 软件架构',
    route: 'architecture',
    keywords: '渲染 Canvas WebGL R-Tree AST S-Expression 超图 Hypergraph 并查集 Union-Find CRDT',
    summary: '拆解原理图编辑器的渲染层、文档 AST、连接拓扑引擎、ERC 引擎与生态互操作层。',
  },
  {
    id: 's-erc-sandbox',
    title: 'Mini-ERC 实时检查沙盒（语法级 vs 语义级）',
    category: 'MOD 05 · 软件架构',
    route: 'architecture',
    keywords: 'ERC 矩阵 Output Short Power Floating 5V 3.3V 跨电压域 I2C 上拉电阻 沙盒',
    summary: '亲自触发 4 类真实硬件故障，对比传统 ERC 与下一代语义 ERC 的检测能力差距。',
  },
  {
    id: 's-future',
    title: '下一代 EDA 趋势：Hardware-as-Code 与 AI',
    category: 'MOD 05 · 软件架构',
    route: 'architecture',
    keywords: 'atopile tscircuit Flux AI Copilot AllSpice 语义 Diff 自动布局',
    summary: '探索用 Python/React 写电路、Git 语义可视化 Diff 与 AI 原理图副驾驶。',
  },
  {
    id: 's-quiz',
    title: '8 题原理图实战自测与 MVP 开发清单',
    category: 'MOD 06 · 实战自测',
    route: 'quiz',
    keywords: '测试 题目 MVP 开发清单 路线图 Scherz 章节索引',
    summary: '检验原理图核心认知，并勾选跟踪从零构建原理图软件的三阶段 MVP 任务。',
  },
];
