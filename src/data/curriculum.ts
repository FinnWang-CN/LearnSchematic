export type RouteId =
  | 'overview'
  | 'basics'
  | 'ac-passive'
  | 'semiconductors'
  | 'opto-sensors'
  | 'analog-filters'
  | 'oscillators-power'
  | 'digital-logic'
  | 'digital-pitfalls'
  | 'mcu-motors-audio'
  | 'lab-troubleshooting'
  | 'eda-bridge';

export interface ModuleMeta {
  id: RouteId;
  part: string;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  readTime: string;
  sources: string[];
  highlights: string[];
  sections?: { id: string; label: string }[];
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'overview',
    part: '导学',
    code: 'INDEX',
    title: '全书学习地图与高频疑问直通车',
    shortTitle: '总览与全书地图',
    subtitle: '4 大篇章 · 11 章系统百科 · 50 道手算例题 · 21 组交互实验，全面覆盖《实用电子元器件与电路基础》16 章精髓',
    readTime: '3 分钟',
    sources: ['Scherz 第4版 (Ch.1-16)', 'SparkFun / Falstad', '嘉立创 / 硬禾学堂'],
    highlights: ['4大高频坑直通车', '4篇11章全书地图', '21组交互电路实验'],
  },
  {
    id: 'basics',
    part: '第一篇 · 电路理论与无源元件',
    code: 'CH 01',
    title: '直流理论、欧姆定律、分压推导、KVL/KCL 与读图规范',
    shortTitle: '01 · 直流理论、欧姆定律与分压',
    subtitle: '欧姆定律与功率选型、串并联与分流、分压推导与带载塌陷、KVL/KCL 双回路、戴维南等效、热阻与读图语法',
    readTime: '25 分钟',
    sources: ['Scherz Ch.2.1-2.19', 'Scherz 7.2.1', 'SparkFun'],
    highlights: ['欧姆定律与功率', '串并联与分流', '分压推导与塌陷', 'KVL/KCL与戴维南', '热阻与4种接地'],
    sections: [
      { id: 'sec-1', label: '1.1 电流、电压与电池内阻' },
      { id: 'sec-2', label: '1.2 欧姆定律与功率选型' },
      { id: 'sec-3', label: '1.3 串联、并联与分流' },
      { id: 'sec-4', label: '1.4 分压器原理与带载塌陷' },
      { id: 'sec-5', label: '1.5 基尔霍夫与戴维南' },
      { id: 'sec-6', label: '1.6 热阻散热与 AWG 线规' },
      { id: 'sec-7', label: '1.7 导线语法、接地与制图规范' },
    ],
  },
  {
    id: 'ac-passive',
    part: '第一篇 · 电路理论与无源元件',
    code: 'CH 02',
    title: '交流阻抗、阻容感解码、去耦与符号封装',
    shortTitle: '02 · 交流阻抗与阻容感解码',
    subtitle: 'RMS 有效值与 dB 分贝、RLC 谐振、色环/贴片丝印解码、去耦与封装，及导线连接器、特性阻抗与开关继电器',
    readTime: '30 分钟',
    sources: ['Scherz Ch.2.20-2.33', 'Scherz Ch.3.1/3.3/3.4', 'Scherz 4.6'],
    highlights: ['RMS/分贝/RLC谐振', '色环/贴片码解码器', '18种符号与封装', '导线连接器与VSWR', '开关SPDT与继电器'],
    sections: [
      { id: 'sec-1', label: '2.1 交流 RMS 与有功/无功功率' },
      { id: 'sec-2', label: '2.2 分贝 dB 与阻抗匹配法则' },
      { id: 'sec-3', label: '2.3 电容物理、串并联与 RC 例题' },
      { id: 'sec-4', label: '2.4 电感储能、谐振与趋肤效应' },
      { id: 'sec-5', label: '2.5 去耦、介质选型与丝印解码' },
      { id: 'sec-6', label: '2.6 18种符号图鉴与封装映射' },
      { id: 'sec-7', label: '2.7 导线、线缆与连接器' },
      { id: 'sec-8', label: '2.8 开关与继电器' },
    ],
  },
  {
    id: 'semiconductors',
    part: '第二篇 · 半导体、传感与模拟电源',
    code: 'CH 03',
    title: '半导体物理、BJT 放大组态、MOSFET 与晶闸管',
    shortTitle: '03 · 半导体与晶体管驱动',
    subtitle: 'PN 结与 TVS 防浪涌、二极管 4 大电路、BJT 共射/共集组态、N/P-MOS 高低边开关、可控硅与 JFET/UJT',
    readTime: '28 分钟',
    sources: ['Scherz Ch.4.1-4.5', 'Electronics-Tutorials'],
    highlights: ['PN结与TVS保护', '二极管4大套路', 'BJT三种组态', 'MOSFET与续流实验', 'JFET自偏置与UJT'],
    sections: [
      { id: 'sec-1', label: '3.1 PN 结与 TVS 浪涌保护' },
      { id: 'sec-2', label: '3.2 二极管四大电路与齐纳例题' },
      { id: 'sec-3', label: '3.3 BJT 三区组态与饱和计算' },
      { id: 'sec-4', label: '3.4 MOSFET 陷阱、高低边与实验室' },
      { id: 'sec-5', label: '3.5 晶闸管 SCR / TRIAC 调光' },
      { id: 'sec-6', label: '3.6 JFET 与 UJT 单结晶体管' },
    ],
  },
  {
    id: 'opto-sensors',
    part: '第二篇 · 半导体、传感与模拟电源',
    code: 'CH 04',
    title: '光电子、光耦强弱电隔离与传感器惠斯通电桥',
    shortTitle: '04 · 光耦隔离与传感器电桥',
    subtitle: 'LED 限流、PC817 光耦隔离、惠斯通电桥，及触摸屏/超声波/PIR/编码器/气体/霍尔/GPS 全家桶',
    readTime: '26 分钟',
    sources: ['Scherz Ch.5 光电子', 'Scherz Ch.6 传感器'],
    highlights: ['LED压降与限流', 'PC817光耦隔离图', '惠斯通电桥实验室', '超声/PIR/气体/GPS传感器'],
    sections: [
      { id: 'sec-1', label: '4.1 LED 伏安特性与串并联禁忌' },
      { id: 'sec-2', label: '4.2 光敏传感器家族对比' },
      { id: 'sec-3', label: '4.3 PC817 光耦与 CTR 计算例题' },
      { id: 'sec-4', label: '4.4 传感器指标与惠斯通电桥' },
      { id: 'sec-5', label: '4.5 常用传感器全家桶（触摸/超声/运动/气体/GPS）' },
    ],
  },
  {
    id: 'analog-filters',
    part: '第二篇 · 半导体、传感与模拟电源',
    code: 'CH 05',
    title: '运算放大器、仪表放大、迟滞比较器与有源滤波',
    shortTitle: '05 · 运放、比较器与滤波器',
    subtitle: '水流杠杆与虚短虚断、非理想参数(GBW/压摆率)、施密特迟滞防抖、二阶 Sallen-Key 滤波器',
    readTime: '25 分钟',
    sources: ['Scherz Ch.8 运放', 'Scherz Ch.9 滤波器'],
    highlights: ['同相/反相/跟随器实验', '仪表放大器与非理想坑', '施密特迟滞防抖实验', '巴特沃斯/切比雪夫/贝塞尔'],
    sections: [
      { id: 'sec-1', label: '5.1 运放杠杆类比与公式推导' },
      { id: 'sec-2', label: '5.2 五大运放电路公式与例题' },
      { id: 'sec-3', label: '5.3 非理想参数避坑与虚拟地' },
      { id: 'sec-4', label: '5.4 比较器与施密特迟滞例题' },
      { id: 'sec-5', label: '5.5 滤波器图谱与 Sallen-Key' },
    ],
  },
  {
    id: 'oscillators-power',
    part: '第二篇 · 半导体、传感与模拟电源',
    code: 'CH 06',
    title: '555 定时器、晶振电路与线性/开关稳压电源',
    shortTitle: '06 · 555、晶振与电源全解',
    subtitle: '555 无稳态、皮尔斯晶振、LDO 结温、Buck/Boost 拓扑，以及电池化学/C倍率、变压器与保险丝保护',
    readTime: '30 分钟',
    sources: ['Scherz Ch.3.2/3.8/3.9', 'Scherz Ch.10 振荡器', 'Scherz Ch.11 电源'],
    highlights: ['555与晶振22pF', 'LDO与Buck/Boost', '电池C倍率与内阻', '变压器阻抗匹配', '保险丝F/T与火线位置'],
    sections: [
      { id: 'sec-1', label: '6.1 自激振荡与巴克豪森准则' },
      { id: 'sec-2', label: '6.2 NE555 全引脚与实验' },
      { id: 'sec-3', label: '6.3 皮尔斯晶振电路详析' },
      { id: 'sec-4', label: '6.4 线性电源全链设计例题' },
      { id: 'sec-5', label: '6.5 Buck/Boost 开关电源拓扑' },
      { id: 'sec-6', label: '6.6 电池化学体系、C 倍率与串并联' },
      { id: 'sec-7', label: '6.7 变压器原理、阻抗匹配与保险丝保护' },
    ],
  },
  {
    id: 'digital-logic',
    part: '第三篇 · 数字、总线、电机与实测排障',
    code: 'CH 07',
    title: '数字逻辑门、74HC595 移位寄存器与 ADC/DAC',
    shortTitle: '07 · 逻辑门、时序与ADC/DAC',
    subtitle: '逻辑门、74HC595、ADC/DAC 与存储器，外加 7490/74190 计数器分频及共阳共阴数码管 / HD44780 LCD',
    readTime: '28 分钟',
    sources: ['Scherz Ch.12.1-12.12', 'All About Circuits'],
    highlights: ['逻辑门与74HC595', 'ADC量化与R-2R DAC', '异步/同步计数器IC', '共阳/共阴数码管扫描', 'HD44780液晶接口'],
    sections: [
      { id: 'sec-1', label: '7.1 进制补码、布尔代数与逻辑门' },
      { id: 'sec-2', label: '7.2 组合逻辑高频芯片' },
      { id: 'sec-3', label: '7.3 时序触发器与 74HC595' },
      { id: 'sec-4', label: '7.4 ADC/DAC 架构与计算例题' },
      { id: 'sec-5', label: '7.5 存储器 SRAM/DRAM/Flash' },
      { id: 'sec-6', label: '7.6 计数器 IC：异步分频与同步级联' },
      { id: 'sec-7', label: '7.7 显示器接口：数码管与 HD44780 LCD' },
    ],
  },
  {
    id: 'digital-pitfalls',
    part: '第三篇 · 数字、总线、电机与实测排障',
    code: 'CH 08',
    title: '数字接口底层物理、电平容限与四大「致命坑」',
    shortTitle: '08 · 数字接口四大坑全解',
    subtitle: 'TTL/CMOS 电平噪声容限、三态门，以及推挽短接、开漏 I²C 上拉、悬空与 5V 烧 3.3V 深度图解',
    readTime: '24 分钟',
    sources: ['Scherz Ch.12.4-12.9', 'Ch.2.10 & 2.16'],
    highlights: ['VIH/VIL噪声容限图', '双输出短接内部流向', '开漏与I²C上拉实验', 'ESD二极管倒灌烧片'],
    sections: [
      { id: 'sec-1', label: '8.1 逻辑家族电平、拉灌电流与扇出' },
      { id: 'sec-2', label: '8.2 四大数字坑交互实验室' },
      { id: 'sec-3', label: '8.3 I²C 上拉范围推导与 BSS138 转换' },
      { id: 'sec-4', label: '8.4 排雷速查与 FAQ' },
    ],
  },
  {
    id: 'mcu-motors-audio',
    part: '第三篇 · 数字、总线、电机与实测排障',
    code: 'CH 09',
    title: 'UART/SPI/I²C 总线、H 桥电机驱动与音频电路',
    shortTitle: '09 · 通信总线、电机与音频',
    subtitle: '三大总线、按键与 H 桥电机、音频分频，加上 ATtiny85/Arduino 脱板最小系统与 Breakout/开源硬件模块',
    readTime: '28 分钟',
    sources: ['Scherz Ch.13 微控制器', 'Ch.14 电机 / Ch.15 音频', 'Ch.16 模块化电子'],
    highlights: ['UART/SPI/I²C对比', 'H桥电机与音频分频', 'ATtiny85与Arduino脱板', 'Breakout/RF/开源硬件'],
    sections: [
      { id: 'sec-1', label: '9.1 UART/SPI/I²C 与 RS-485/CAN' },
      { id: 'sec-2', label: '9.2 按键、编码器与端口过压保护' },
      { id: 'sec-3', label: '9.3 H 桥、舵机与步进电机' },
      { id: 'sec-4', label: '9.4 麦克风、功放类型与分频例题' },
      { id: 'sec-5', label: '9.5 单片机架构、Arduino 与脱板最小系统' },
      { id: 'sec-6', label: '9.6 模块化电子：专用 IC、Breakout 与开源硬件' },
    ],
  },
  {
    id: 'lab-troubleshooting',
    part: '第三篇 · 数字、总线、电机与实测排障',
    code: 'CH 10',
    title: '示波器/万用表实测排障、完整原理图与 SPICE',
    shortTitle: '10 · 实测排障、拆图与SPICE',
    subtitle: '示波器 10X 探头与上电排障、MCU 拆图与 SPICE，以及画图规范、PCB Gerber 制作、焊接拆焊与机壳散热',
    readTime: '28 分钟',
    sources: ['Scherz Ch.7 实验室与制作', 'Scherz Ch.2.37 SPICE', 'OSHWHub'],
    highlights: ['万用表与10X探头秘诀', '上电排障黄金6步', '6区块原理图与SPICE', 'PCB制板/焊接/装壳规范'],
    sections: [
      { id: 'sec-1', label: '10.1 电气安全阈、ESD 与面包板' },
      { id: 'sec-2', label: '10.2 万用表与示波器 10X 探头' },
      { id: 'sec-3', label: '10.3 上电 6 步与五大故障排查表' },
      { id: 'sec-4', label: '10.4 完整 MCU 原理图交互拆解' },
      { id: 'sec-5', label: '10.5 SPICE 矩阵与网表语句表' },
      { id: 'sec-6', label: '10.6 从图纸到成品：PCB、焊接与装壳' },
    ],
  },
  {
    id: 'eda-bridge',
    part: '第四篇 · EDA 软件研发延伸与测评',
    code: 'CH 11',
    title: 'EDA 用户痛点、软件架构、15 题自测与资源宝库',
    shortTitle: '11 · EDA痛点架构与15题自测',
    subtitle: '把电路知识转化成软件生产力：四大 EDA 痛点、5 层架构、Mini-ERC 沙盒、15 题全书自测与网站宝库',
    readTime: '15 分钟',
    sources: ['四大 EDA 调研', 'KiCad / atopile / tscircuit', '15题全书自测'],
    highlights: ['四大EDA痛点象限', '5层架构与Mini-ERC', '15题全书综合自测', '精选学习网站宝库'],
    sections: [
      { id: 'sec-1', label: '11.1 主流原理图软件真实痛点' },
      { id: 'sec-2', label: '11.2 五层架构与 Mini-ERC 沙盒' },
      { id: 'sec-3', label: '11.3 全书 15 题综合自测' },
      { id: 'sec-4', label: '11.4 精选电路学习网站宝库' },
      { id: 'sec-5', label: '11.5 软件开发 3 阶段 MVP 清单' },
    ],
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
    id: 's-kvl-thevenin',
    title: '欧姆定律、分压推导与带载塌陷、KVL/KCL 与戴维南定理',
    category: 'CH 01 · 直流理论',
    route: 'basics',
    keywords: '欧姆定律 功率 非欧姆器件 串联 并联 分流公式 分压公式 电位器 带载塌陷 10倍刚度 KVL KCL 基尔霍夫 叠加原理 戴维南 电池内阻 热阻 AWG 接地',
    summary: '交互学习欧姆定律三角与 V-I 曲线，推导串并联与分压公式，动手测带载塌陷并手算 KVL/KCL 双回路与戴维南。',
  },
  {
    id: 's-ac-decoder',
    title: '交流 RMS / 阻容感解码、导线特性阻抗 VSWR 与开关继电器',
    category: 'CH 02 · 交流与无源',
    route: 'ac-passive',
    keywords: 'RMS 有效值 311V 分贝 dB 容抗 感抗 RLC 谐振 色环 贴片 104 472 去耦电容 ESL 符号 封装 导线 线规 连接器 同轴 特性阻抗 VSWR 开关 SPST SPDT DPDT 继电器 续流 阻容吸收',
    summary: '掌握交流有效值与色环解码，补充导线线规/连接器/VSWR 计算，以及 SPDT/DPDT 开关与继电器 NPN 续流驱动。',
  },
  {
    id: 's-semi',
    title: 'PN 结、BJT/MOSFET 开关、可控硅与 JFET 自偏置 / UJT 振荡器',
    category: 'CH 03 · 半导体器件',
    route: 'semiconductors',
    keywords: 'PN结 TVS 压敏电阻 二极管 整流 齐纳 续流 三极管 共射 共集 达林顿 MOSFET P-MOS SCR TRIAC JFET UJT 耗尽型 自偏置 弛张振荡',
    summary: '对比 BJT 与 N/P-MOS 高低边画法，并掌握 JFET 耗尽型自偏置平方律与 UJT 弛张振荡计算。',
  },
  {
    id: 's-opto-bridge',
    title: 'LED、PC817 光耦隔离、惠斯通电桥与接近/运动/气体/GPS 传感器',
    category: 'CH 04 · 光耦与传感器',
    route: 'opto-sensors',
    keywords: 'LED 压降 光耦 PC817 隔离 观察者效应 NTC 热电偶 霍尔 惠斯通电桥 Wheatstone 触摸屏 超声波 红外 PIR 编码器 格雷码 压电 MQ-4 气体 盖革 GPS',
    summary: '看懂光耦 5000V 隔离与惠斯通电桥，一次认全触摸屏、超声波测距、PIR、编码器、MQ 气体与 GPS 接口接法。',
  },
  {
    id: 's-opamp-filter',
    title: '运放虚短虚断、仪表放大器、施密特迟滞比较器与 Sallen-Key 滤波',
    category: 'CH 05 · 运放与滤波',
    route: 'analog-filters',
    keywords: '运放 虚短 虚断 仪表放大器 GBW 压摆率 失调电压 施密特 迟滞 比较器 巴特沃斯 切比雪夫 Sallen-Key',
    summary: '操作运放放大/削顶实验，对比普通与施密特迟滞比较器防抖，并掌握 3 大滤波器响应曲线。',
  },
  {
    id: 's-555-power',
    title: '555 / 晶振 / LDO / Buck 与电池 C 倍率、变压器匹配、保险丝',
    category: 'CH 06 · 555与电源',
    route: 'oscillators-power',
    keywords: '555 定时器 占空比 晶振 22pF 负载电容 LDO 结温 热阻 LM317 Buck Boost 纹波 电池 锂电池 C倍率 内阻 串并联 变压器 匝数比 同名端 隔离变压器 保险丝 慢熔 PPTC',
    summary: '计算 555 与 LDO 结温，补充电池化学与内阻压降、变压器阻抗匹配同名端及保险丝火线安放规范。',
  },
  {
    id: 's-digital-adc',
    title: '逻辑门、74HC595、ADC/DAC 与计数器 IC / 数码管 / HD44780 LCD',
    category: 'CH 07 · 数字与ADC',
    route: 'digital-logic',
    keywords: '逻辑门 真值表 NAND XOR 触发器 74HC595 移位寄存器 ADC 量化 LSB 奈奎斯特 R-2R PWM DAC 计数器 7490 7492 7493 74190 异步 同步 分频 数码管 共阳 共阴 动态扫描 HD44780 LCD',
    summary: '掌握逻辑门与 ADC/DAC，并补充 7490/74190 异步同步分频、共阳共阴数码管动态扫描与 1602 LCD。',
  },
  {
    id: 's-pitfalls',
    title: '数字接口四大坑：双输出短接、I²C 上拉、悬空、5V 直连 3.3V IO',
    category: 'CH 08 · 数字接口坑',
    route: 'digital-pitfalls',
    keywords: '双输出短接 推挽 开漏 Open-Drain I2C 上拉 4.7k 电源悬空 输入悬空 5V 3.3V ESD 二极管 TTL CMOS 三态门',
    summary: '剖开芯片内部开关管与 ESD 保护二极管，彻底弄懂这四大硬件故障的底层物理过程。',
  },
  {
    id: 's-bus-motor',
    title: '总线与电机音频、ATtiny85/Arduino 脱板与 Breakout 模块化电子',
    category: 'CH 09 · 总线与电机',
    route: 'mcu-motors-audio',
    keywords: 'UART SPI I2C 总线 矩阵键盘 防鬼键 H桥 电机 死区 舵机 步进电机 驻极体 麦克风 分频器 ATtiny85 PIC 哈佛 Bootloader Arduino ATmega328P 脱板 模块化 Breakout 433MHz 蓝牙 XBee 开源硬件',
    summary: '掌握总线与 H 桥驱动，补充 ATtiny85/ATmega328P 脱板最小系统以及 Breakout/射频模块/开源硬件设计。',
  },
  {
    id: 's-lab-spice',
    title: '示波器 10X 探头排障、SPICE 与 PCB 制板/焊接/装壳全流程',
    category: 'CH 10 · 实测与拆图',
    route: 'lab-troubleshooting',
    keywords: '万用表 示波器 10X 探头 补偿 面包板 排障 6步法 MCU 最小系统 SPICE 矩阵 嘉立创 原理图规范 标题栏 洞洞板 绕线 PCB Gerber 焊接 虚焊 拆焊 吸锡带 机壳 散热',
    summary: '掌握示波器排障 6 步与 SPICE，补充画图规范、洞洞板/PCB Gerber、焊接拆焊手法与机壳散热规则。',
  },
  {
    id: 's-eda-bridge',
    title: 'EDA 痛点调研、5 层软件架构、Mini-ERC 沙盒与 15 题全书自测',
    category: 'CH 11 · EDA延伸与自测',
    route: 'eda-bridge',
    keywords: 'Altium KiCad 嘉立创EDA OrCAD Git Diff ERC 沙盒 架构 15题自测 Falstad SparkFun eetree',
    summary: '用扎实的电路知识看懂四大 EDA 痛点与软件架构，完成 15 题自测并收藏国内外优质网站。',
  },
];
