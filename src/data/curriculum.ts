export type RouteId =
  | 'overview'
  | 'basics'
  | 'passive'
  | 'semiconductors'
  | 'analog-power'
  | 'digital-pitfalls'
  | 'real-schematic'
  | 'eda-bridge';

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
    title: '总览：零基础吃透电路与原理图',
    shortTitle: '总览与疑问直通车',
    subtitle: '以《实用电子元器件与电路基础》为主线，融合海内外优质电路图解资源',
    readTime: '3 分钟',
    sources: ['Scherz 第4版', 'SparkFun', 'Falstad'],
    highlights: ['4大高频坑直通车', '7步电路学习地图', '软件⇄硬件心智对照'],
  },
  {
    id: 'basics',
    code: 'MOD 01',
    title: '电路直觉、分压器与读图语法',
    shortTitle: '01 · 电路直觉与分压语法',
    subtitle: '从水流类比出发，掌握欧姆定律、分压带载塌陷、导线节点与 4 种接地符号',
    readTime: '12 分钟',
    sources: ['Scherz Ch.2 & 7.2.1', 'SparkFun 读图三步法'],
    highlights: ['欧姆定律与分压实验室', '功率发热预警', 'T型节点与4种接地', '好图 vs 烂图对比'],
  },
  {
    id: 'passive',
    code: 'MOD 02',
    title: '电容、电感、去耦滤波与元器件符号',
    shortTitle: '02 · 电容电感与去耦符号',
    subtitle: '看懂容抗与感抗直觉，亲手调节 RC 充放电与低通滤波，搞懂芯片旁 100nF 去耦电容',
    readTime: '14 分钟',
    sources: ['Scherz Ch.2.23-24, 3, 9', 'All About Circuits'],
    highlights: ['RC 充放电与波特图实验', '100nF 去耦电容原理', '18种符号 ANSI/IEC 图鉴', '符号与封装解耦'],
  },
  {
    id: 'semiconductors',
    code: 'MOD 03',
    title: '半导体核心：二极管、三极管与 MOSFET 开关',
    shortTitle: '03 · 二极管与开关晶体管',
    subtitle: '把单向止回阀、电流放大器与电压控制闸门连进真实电路，彻底搞懂继电器续流保护',
    readTime: '12 分钟',
    sources: ['Scherz Ch.4.2-4.3', 'Electronics-Tutorials'],
    highlights: ['二极管4大经典用法', 'BJT vs MOSFET 开关实验', '感性反电动势与续流二极管'],
  },
  {
    id: 'analog-power',
    code: 'MOD 04',
    title: '运算放大器与稳压电源设计',
    shortTitle: '04 · 运放与稳压电源',
    subtitle: '用“水流杠杆”直观理解负反馈虚短虚断，对比 LDO 线性稳压与 Buck 开关降压',
    readTime: '13 分钟',
    sources: ['Scherz Ch.8 运放 & Ch.11 电源'],
    highlights: ['运放水流杠杆类比', '同相/反相/跟随器实验室', '削顶饱和演示', 'LDO vs DC-DC 对比'],
  },
  {
    id: 'digital-pitfalls',
    code: 'MOD 05',
    title: '数字接口底层物理与四大「致命坑」全解',
    shortTitle: '05 · 数字接口四大坑全解',
    subtitle: '剖开芯片引脚内部晶体管，彻底讲透推挽双输出短接、开漏 I²C 上拉、悬空与 5V 烧 3.3V',
    readTime: '15 分钟',
    sources: ['Scherz Ch.12.4-12.5', 'Ch.2.10 & 2.16'],
    highlights: ['双输出短接内部电流图', '开漏与 I²C 上拉实验', '电源/输入悬空天线效应', 'ESD钳位二极管倒灌'],
  },
  {
    id: 'real-schematic',
    code: 'MOD 06',
    title: '综合实战：手把手拆解完整原理图 & SPICE',
    shortTitle: '06 · 实战读图与 SPICE',
    subtitle: '把前 5 章零件合体为一张真实 MCU 最小系统原理图，并揭秘 SPICE 节点分析矩阵',
    readTime: '12 分钟',
    sources: ['Scherz Ch.2.37 & 7.2', '嘉立创开源广场', 'Falstad'],
    highlights: ['6区块 MCU 最小系统拆解', 'SPICE 矩阵实时仿真', '仿真与实物的差距'],
  },
  {
    id: 'eda-bridge',
    code: 'MOD 07',
    title: '延伸专题：EDA 用户痛点、软件架构与自测',
    shortTitle: '07 · EDA 痛点架构与自测',
    subtitle: '用扎实电路知识回头看懂四大 EDA 软件痛点、五层架构、Mini-ERC 沙盒与 10 题自测',
    readTime: '14 分钟',
    sources: ['行业调研', 'KiCad / atopile / tscircuit', '全站自测'],
    highlights: ['四大 EDA 痛点象限', '5层架构与 Mini-ERC', '10题电路+软件自测', '精选学习网站宝库'],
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
    analogy: '在花钱打板之前，自动检查“推挽输出短接”、“电源脚悬空”等连线事故。',
    devNote: '只有先懂底层电路物理，才能写出真正有用的“语义级 ERC”规则。',
  },
  {
    hardwareTerm: '层次化图纸 (Hierarchy)',
    softwareTerm: '函数 / 模块化调用',
    analogy: '把“电源模块”、“USB 接口”封装成方块，在顶层图纸像调用函数一样复用多次。',
    devNote: '导出网表前必须做命名空间扁平化（如 /Power_1/R1 与 /Power_2/R1）。',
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
    id: 's-divider',
    title: '欧姆定律、分压器与带载电压塌陷',
    category: 'MOD 01 · 电路直觉',
    route: 'basics',
    keywords: '欧姆定律 分压器 Vout 功率 发热 1/4W 开路 短路 负载塌陷 Scherz 2.12',
    summary: '交互计算分压输出与电阻发热功率，亲眼看到接上芯片负载后电压为何暴跌。',
  },
  {
    id: 's-water-ground',
    title: '水流类比、导线T型节点与 4 种接地符号',
    category: 'MOD 01 · 电路直觉',
    route: 'basics',
    keywords: '水流 接地 GND Earth Chassis AGND DGND T型节点 Net Label 规范 7.2.1',
    summary: '区分大地、机壳地、数字地与模拟地，掌握 SparkFun 与 Scherz 读图规范。',
  },
  {
    id: 's-rc-decouple',
    title: '电容/电感直觉、RC 滤波与 100nF 去耦电容',
    category: 'MOD 02 · 无源器件',
    route: 'passive',
    keywords: '电容 电感 橡皮膜 飞轮 RC 时间常数 低通滤波 截止频率 去耦电容 100nF ESL 陶瓷',
    summary: '动态绘制 RC 充放电曲线与滤波波特图，彻底弄懂芯片旁为何要放 100nF 电容。',
  },
  {
    id: 's-symbols-fp',
    title: '18 种元器件符号图鉴与 Symbol-Footprint 解耦',
    category: 'MOD 02 · 无源器件',
    route: 'passive',
    keywords: '符号 封装 ANSI IEC SOT-23 TO-220 0402 0805 引脚映射 错位',
    summary: '支持美标 ANSI 与欧标 IEC 切换，演示引脚映射错位如何烧毁板子。',
  },
  {
    id: 's-diode-fet',
    title: '二极管 4 大电路、BJT vs MOSFET 与续流二极管',
    category: 'MOD 03 · 半导体',
    route: 'semiconductors',
    keywords: '二极管 整流 防反接 齐纳稳压管 续流二极管 三极管 BJT MOSFET 栅极下拉 继电器',
    summary: '交互切换 BJT 与 MOSFET 驱动继电器，演示去掉续流二极管时的高压反电动势尖峰。',
  },
  {
    id: 's-opamp-psu',
    title: '运放虚短虚断、削顶饱和与 LDO vs Buck 稳压电源',
    category: 'MOD 04 · 模拟与电源',
    route: 'analog-power',
    keywords: '运放 运算放大器 虚短 虚断 同相 反相 跟随器 削顶 饱和 LDO AMS1117 7805 Buck DCDC',
    summary: '用 Scherz 水流杠杆理解运放负反馈，交互计算放大倍数并对比线性与开关电源。',
  },
  {
    id: 's-pushpull-short',
    title: '「双输出短接」是什么？推挽输出内部上管与下管打架',
    category: 'MOD 05 · 数字四大坑',
    route: 'digital-pitfalls',
    keywords: '推挽输出 双输出短接 Output Short PMOS NMOS 打架 烧毁 Scherz 12.4.7',
    summary: '剖开两颗芯片内部开关：一颗输出高、一颗输出低连在一起时，电源直接对地死短路。',
  },
  {
    id: 's-i2c-pullup',
    title: '「漏掉 I²C 上拉电阻」会怎样？开漏输出 (Open-Drain) 原理',
    category: 'MOD 05 · 数字四大坑',
    route: 'digital-pitfalls',
    keywords: '开漏 Open-Drain Open-Collector I2C 上拉电阻 4.7k 线与 Wired-AND 浮空',
    summary: '开漏芯片只能把线拉低或松手，必须靠外部上拉电阻拉回 3.3V 并保证多芯片共享不短路。',
  },
  {
    id: 's-floating',
    title: '「电源悬空」与「输入悬空 (Floating)」天线效应',
    category: 'MOD 05 · 数字四大坑',
    route: 'digital-pitfalls',
    keywords: '电源悬空 输入悬空 Floating 50Hz 干扰 上拉 下拉电阻 偷电',
    summary: '演示断电不构成回路以及 CMOS 悬空引脚像天线拾取噪声导致电平乱跳的物理过程。',
  },
  {
    id: 's-5v-3v3',
    title: '为什么「5V 不能直连 3.3V IO」？内部 ESD 钳位二极管倒灌',
    category: 'MOD 05 · 数字四大坑',
    route: 'digital-pitfalls',
    keywords: '5V 3.3V 跨电压域 电平转换 ESD 二极管 钳位 倒灌 烧芯片 分压',
    summary: '揭秘 3.3V 引脚内部通向 VDD 的静电保护二极管如何被 5V 正向击穿倒灌烧毁芯片。',
  },
  {
    id: 's-real-sch',
    title: '手把手拆解完整 MCU 最小系统原理图 & SPICE 矩阵',
    category: 'MOD 06 · 综合实战',
    route: 'real-schematic',
    keywords: 'MCU 最小系统 完整原理图 复位电路 USB 防反接 SPICE 网表 节点矩阵 嘉立创',
    summary: '将全书元器件串联成 6 大可点击功能模块逐一拆解，并实操 SPICE 节点分析。',
  },
  {
    id: 's-eda-bridge',
    title: 'EDA 软件痛点、5 层架构、Mini-ERC 沙盒与 10 题自测',
    category: 'MOD 07 · EDA 延伸',
    route: 'eda-bridge',
    keywords: 'Altium KiCad 嘉立创EDA OrCAD Git Diff ERC 沙盒 架构 自测题 MVP',
    summary: '学完电路物理再回头理解 EDA 痛点与软件开发架构，完成 10 题综合测试。',
  },
];
