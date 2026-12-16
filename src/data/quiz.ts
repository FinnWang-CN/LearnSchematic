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
    question: '你用两颗 10kΩ 电阻把 5V 分压成 2.5V（空载测量正好 2.5V），但一旦把一个等效电阻为 1kΩ 的传感器接到输出端，输出电压会瞬间暴跌到约 0.42V。这是为什么？',
    options: [
      '因为 10kΩ 电阻内部发生了介质击穿',
      '因为负载电阻与下分压电阻 R2 并联，大幅拉低了下半桥等效阻值（带载塌陷），所以电阻分压不能直接当电源用',
      '因为直流电流无法流过两个串联电阻',
      '因为传感器需要交流电才能工作',
    ],
    correctIndex: 1,
    explanation: 'Scherz 2.12.5 强调：分压器只适合向“高输入阻抗”引脚提供参考电压信号。一旦接上吸取较大电流的负载，负载会与下电阻 R2 并联分流，导致输出电压严重跌落。给芯片供电必须用稳压器（如 LDO）。',
    sourceTag: 'Scherz 2.12 · 分压带载',
  },
  {
    id: 'q2',
    question: '在原理图中，几乎每颗数字芯片（如 MCU）的电源引脚正旁边都会紧贴着画一颗 100nF（0.1µF）无极性陶瓷电容接到 GND。它最核心的作用是什么？',
    options: [
      '把 5V 电压直接升压成 10V',
      '充当“本地应急小水缸”，在芯片内部晶体管高速开关瞬时抽水时就近补电并旁路高频噪声，且陶瓷电容 ESL 极低适合高频',
      '防止手焊时把电源焊反',
      '把直流电转换成交流电输出',
    ],
    correctIndex: 1,
    explanation: 'Scherz 3.6.7（p.378–379）指出：铝电解电容是卷绕结构，等效串联电感（ESL）很大，高频下会表现得像电感而失效；多层陶瓷电容（MLCC）ESL 极低，紧贴电源引脚放置能瞬间响应纳秒级的电流脉冲，防止芯片电压塌陷重启。',
    sourceTag: 'Scherz 3.6.7 · 去耦电容',
  },
  {
    id: 'q3',
    question: '在用 N-MOSFET 驱动继电器线圈或直流电机的原理图里，线圈两端为什么要“反向并联”一颗二极管（阴极接正电源、阳极接开关漏极）？',
    options: [
      '为了提高线圈的直流工作电流',
      '为了防止电源插反',
      '当 MOSFET 突然关断时，电感线圈会产生极高反向电动势（V = L·di/dt），该续流二极管为磁场能量提供闭环泄放通道，避免击穿开关管',
      '为了让继电器发出亮光指示工作状态',
    ],
    correctIndex: 2,
    explanation: '电感就像重型水轮飞轮，电流不能瞬间变为零。断电瞬间若无续流二极管提供循环泄放回路，线圈两端会产生几十甚至上百伏的高压尖峰直接打穿三极管或 MOSFET！',
    sourceTag: 'Scherz 2.24 & 4.2 · 续流保护',
  },
  {
    id: 'q4',
    question: '需要把 12V 直流电源降到 3.3V 给一块耗电 1A 的大电流主控板供电。如果误用了线性稳压器 LDO（如 AMS1117）而不是 Buck 开关电源，会发生什么？',
    options: [
      'LDO 效率高达 95%，芯片冰凉',
      '多余的 (12V - 3.3V) × 1A = 8.7W 功率全部变成热量在 LDO 芯片上散发，芯片会瞬间烫到烧毁或热保护关断',
      'LDO 会自动把电压升到 15.3V',
      '1A 电流下 LDO 输出会变成交流正弦波',
    ],
    correctIndex: 1,
    explanation: 'Scherz Ch.11 指出：线性稳压器本质像一个自动调节的串联可变电阻，压差全部转化为热损耗 P = (Vin - Vout) × Iout。大压差大电流场景必须选用基于电感开关储能的 Buck DC-DC 降压电源。',
    sourceTag: 'Scherz Ch.11 · 稳压电源',
  },
  {
    id: 'q5',
    question: '一个理想运放接成负反馈放大电路（工作在线性区、电源为 ±5V），如果输入 2V，闭环放大倍数设为 5 倍，最终输出端实际能测到多少伏？',
    options: [
      '严格输出 10V',
      '受限于 ±5V 电源轨，输出会在接近 +5V 处“削顶饱和（Clipping）”而无法到达 10V',
      '输出会自动反相变成 -10V',
      '运放会利用虚短把输出拉到 0V',
    ],
    correctIndex: 1,
    explanation: 'Scherz 8.1 水流杠杆类比清晰表明：运放输出本质上是把外部正/负电源水管的能量导流到输出口，因此输出电压永远不可能超过它的供电电源轨（±5V），超出部分会被削平失真。',
    sourceTag: 'Scherz Ch.8 · 运放饱和',
  },
  {
    id: 'q6',
    question: '数字电路中为什么严禁把两个“推挽输出（Push-Pull）”的芯片引脚直接连在同一根导线上（即“双输出短接”）？',
    options: [
      '因为导线的趋肤效应会变大',
      '因为当一个芯片输出高电平（内部上管接通 VCC）而另一个同时输出低电平（内部下管接通 GND）时，会形成 VCC 直接连到 GND 的低阻死短路，大电流烧毁芯片',
      '因为推挽输出无法驱动电容负载',
      '因为两个高电平相加会导致电压翻倍',
    ],
    correctIndex: 1,
    explanation: 'Scherz 12.4.7（p.836）解释得很清楚：推挽输出（Totem-pole / Push-Pull）既有拉高的上管又有拉低的下管，两个输出打架相当于电源正负极直接短接，必烧无疑。',
    sourceTag: 'Scherz 12.4.7 · 推挽输出冲突',
  },
  {
    id: 'q7',
    question: '为什么 I²C 总线采用“开漏输出（Open-Drain）”并且在原理图上必须外接上拉电阻（如 4.7kΩ 接到 3.3V）？',
    options: [
      '开漏输出没有上管（只能把线拉低到 GND 或松手放开），靠外部上拉电阻在大家松手时把总线温柔拉回高电平，同时保证多芯片共享总线永不短路',
      '上拉电阻是为了防止雷击的保险丝',
      '没有上拉电阻时芯片内部会自动输出 5V',
      '上拉电阻可以把数字信号变成模拟正弦波',
    ],
    correctIndex: 0,
    explanation: 'Scherz 12.4.7 详细对比了开集电极/开漏（Wired-AND 线与）与推挽输出：漏掉上拉电阻时，任何设备释放总线后线路都处于浮空悬空态，I²C 通信完全无法回到逻辑 1。',
    sourceTag: 'Scherz 12.4.7 · 开漏与上拉',
  },
  {
    id: 'q8',
    question: '如果把一颗 5V 单片机的普通输出口直接连到不支持 5V 容忍（Non-5V-Tolerant）的 3.3V MCU 输入脚，内部会发生什么物理现象？',
    options: [
      '3.3V 芯片会自动把 5V 识别成更清晰的逻辑 1，毫无副作用',
      '3.3V 引脚内部接向 3.3V VDD 的 ESD 静电保护钳位二极管会因 5V - 3.3V = 1.7V > 0.7V 而正向导通，大电流倒灌烧毁 IO 口甚至顶高 3.3V 电源轨',
      '5V 电压会被芯片外壳屏蔽掉',
      '两颗芯片之间的导线会自动断开形成开路',
    ],
    correctIndex: 1,
    explanation: '几乎所有 CMOS 芯片 IO 引脚内部都有接向 VDD 和 GND 的一对 ESD 保护二极管。输入超过 VDD + 0.7V 时上管保护二极管就会疯狂导通泄流，导致过流烧毁或整板电源异常。',
    sourceTag: 'Scherz 12.4.9 · 跨电压域接口',
  },
  {
    id: 'q9',
    question: '在原理图（Symbol）与 PCB 封装（Footprint）解耦的 EDA 设计流程中，以下哪种错误最容易逃过软件检查并导致打板回来直接报废？',
    options: [
      '原理图里电阻颜色画成了红色',
      '三极管/MOSFET 在原理图符号与物理封装之间的引脚编号（Pin Number ↔ Pad Number）映射颠倒',
      '网络标号用了小写字母',
      '图框标题栏忘了写日期',
    ],
    correctIndex: 1,
    explanation: '不同封装（如 SOT-23 与 TO-92）的 1/2/3 脚对应 B/C/E 或 G/D/S 的顺序千差万别。如果建库时把符号引脚和封装焊盘号映射反了，原理图连线和常规 ERC 都会绿灯通过，但焊出来的实物直接短路。',
    sourceTag: 'Scherz 4.6 & EDA 建库痛点',
  },
  {
    id: 'q10',
    question: '学完前 6 章的底层电路物理后，如果要开发一款“比传统 ERC 更聪明”的下一代原理图软件，哪种检查属于传统引脚矩阵抓不到、但物理意义上极其关键的「语义级 ERC」？',
    options: [
      '检查两个 Output 引脚是否连在一起',
      '检查是否有器件忘记写位号',
      '结合器件供电电压域与总线属性，主动拦截“5V Output 直连 3.3V Input”或“开漏 I²C 网络缺少上拉电阻”等隐患',
      '检查文字字体是不是宋体',
    ],
    correctIndex: 2,
    explanation: '传统 ERC 矩阵把“Output → Input”和“Open-Drain ↔ Open-Drain”统统判定为通过（Pass），只有赋予网表电压域与协议语义，软件才能在打板前拦住这些真实硬件事故。',
    sourceTag: 'MOD 07 · 语义级 ERC',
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
    title: '搭建无限画布与正交网格吸附引擎',
    detail: '支持平移缩放（Canvas/WebGL/SVG）、正交网格吸附（1.27mm / 50mil）及 R-Tree 空间索引加速点选。',
  },
  {
    id: 'mvp-2',
    phase: 'Phase 1 · 画布与基础交互',
    title: '实现命令模式撤销栈与稳定 UUID 文档模型',
    detail: '所有增删改移动均封装为可逆 Command，节点携带永久 UUID，逻辑拓扑与纯排版坐标分离。',
  },
  {
    id: 'mvp-3',
    phase: 'Phase 1 · 画布与基础交互',
    title: '构建标准符号渲染与 T 型节点自动识别',
    detail: '支持 ANSI/IEC 符号切换、正交避障连线、T 型黑点自动分裂识别及网络标号（Net Label）。',
  },
  {
    id: 'mvp-4',
    phase: 'Phase 2 · 拓扑网表与 ERC',
    title: '实现基于并查集的实时超图连通性引擎',
    detail: '将导线、T型节点、同名 Net Label 与全局电源符自动合并为电气网络，输出标准 JSON/SPICE 网表。',
  },
  {
    id: 'mvp-5',
    phase: 'Phase 2 · 拓扑网表与 ERC',
    title: '开发两层 ERC 检查引擎（矩阵 + 物理语义）',
    detail: '基础层查双输出短接与悬空；语义层结合供电电压域与总线属性，拦截 5V→3.3V 与漏上拉电阻。',
  },
  {
    id: 'mvp-6',
    phase: 'Phase 2 · 拓扑网表与 ERC',
    title: '支持层次化子电路与位号自动扁平化',
    detail: '支持子电路模块复用与 Sheet Port 对外连线，编译网表时生成唯一作用域实例路径。',
  },
  {
    id: 'mvp-7',
    phase: 'Phase 3 · 生态差异化突破',
    title: '打通「符号 + 封装 + 真实料号」三位一体模型',
    detail: '放置器件时实时交叉高亮 Pin⇄Pad 映射防错位，并支持导入开源 KiCad `.kicad_sch` 格式。',
  },
  {
    id: 'mvp-8',
    phase: 'Phase 3 · 生态差异化突破',
    title: '打造可视化语义 Diff 与 AI Datasheet 建库助手',
    detail: '针对硬件工程师最痛的两大场景：自动解析 PDF 手册生成符号，并在图纸版本间高亮真实电气变更。',
  },
];

export interface CuratedResource {
  title: string;
  desc: string;
  tag: string;
  url: string;
}

export const CURATED_WEB_RESOURCES: CuratedResource[] = [
  {
    title: 'Falstad 在线动态电路仿真器（强烈推荐边学边玩）',
    desc: '免安装打开网页就能搭分压器、RC 滤波、运放和 I²C 开漏上拉电路，用流动的小绿点实时可视化电流方向与节点电压。',
    tag: '交互仿真神器',
    url: 'https://www.falstad.com/circuit/circuitjs.html',
  },
  {
    title: 'SparkFun: How to Read a Schematic（经典读图入门）',
    desc: '用“字母表（符号）+ 语法（节点/标号）+ 分模块读图法”讲解原理图，图文极其清新，零基础必看。',
    tag: '入门必读教程',
    url: 'https://learn.sparkfun.com/tutorials/how-to-read-a-schematic',
  },
  {
    title: 'All About Circuits 在线免费电子学教材',
    desc: '海外最系统的免费电子学百科全书，涵盖直流、交流、半导体、数字逻辑与原理图规范，适合配合 Scherz 原著查阅。',
    tag: '免费在线教材',
    url: 'https://www.allaboutcircuits.com/textbook/',
  },
  {
    title: 'Electronics-Tutorials 模拟与器件速查站',
    desc: '对运放、有源/无源滤波器、三极管偏置与 555 定时器有非常直观的配图与公式推导。',
    tag: '器件速查手册',
    url: 'https://www.electronics-tutorials.ws/',
  },
  {
    title: '嘉立创开源硬件平台 (OSHWHub)',
    desc: '国内最大的中文开源硬件社区，里面有成千上万份真实的 STM32/ESP32/电源开发板原理图，是最好的“拆图练兵场”。',
    tag: '中文实战拆图',
    url: 'https://oshwhub.com/',
  },
  {
    title: '硬禾学堂 / 电子森林 (eetree.cn)',
    desc: '主打“做中学”的中文硬件学习平台，提供大量免费电路计算小工具、项目拆解与从零入门硬件视频课程。',
    tag: '项目制中文站',
    url: 'https://www.eetree.cn/',
  },
  {
    title: '《实用电子元器件与电路基础》第 4 版 (Paul Scherz)',
    desc: '本站核心理论基石：第 2 章（基础/接地/SPICE）、第 3–4 章（阻容感/半导体）、第 8–12 章（运放/电源/数字接口）。',
    tag: '经典圣经教材',
    url: '',
  },
  {
    title: 'KiCad 开发者文档 / tscircuit / atopile',
    desc: '面向后续原理图软件开发：研究 KiCad S-Expression 明文格式，以及 React/Python 声明式电路代码生成架构。',
    tag: 'EDA 软件架构',
    url: 'https://dev-docs.kicad.org/',
  },
];
