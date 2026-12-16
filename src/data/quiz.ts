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
    question: '用两颗 10kΩ 电阻把 5V 分压成 2.5V（空载正好 2.5V），但接上一个等效电阻为 1kΩ 的传感器负载后，输出电压会暴跌到约 0.42V。这是为什么？',
    options: [
      '因为 10kΩ 电阻内部发生了介质击穿',
      '因为负载电阻与下分压电阻 R2 并联，大幅拉低了下半桥等效阻值（带载塌陷），所以电阻分压不能直接当电源用',
      '因为直流电流无法流过两个串联电阻',
      '因为传感器需要交流电才能工作',
    ],
    correctIndex: 1,
    explanation: 'Scherz 2.12.5 强调：分压器只适合向“高输入阻抗”引脚提供参考信号。一旦接上吸取电流的负载，负载与 R2 并联拉低等效阻抗导致电压塌陷。供电必须使用稳压器。',
    sourceTag: 'Ch.1 · 分压带载',
  },
  {
    id: 'q2',
    question: '根据基尔霍夫电压定律（KVL）与戴维南定理（Scherz 2.17–2.19），以下说法正确的是？',
    options: [
      '沿着任何闭合电路走一圈，各段电压升与电压降的代数和恒等于零；任何线性电阻网络从两端看都可以等效为一个理想电压源串联一个电阻',
      '流入一个节点的电流总是大于流出该节点的电流',
      '戴维南定理只能用于包含电容和二极管的非线性电路',
      'KVL 只在交流电路中成立，直流电路不适用',
    ],
    correctIndex: 0,
    explanation: 'KVL（能量守恒：绕闭合回路一圈电位净变化为 0）与 KCL（电荷守恒：节点流入电流=流出电流）是分析一切复杂电路的基石；戴维南定理则帮我们把复杂前级等效成单一 Vth + Rth，极易分析带载后的电压跌落。',
    sourceTag: 'Ch.1 · 基尔霍夫与戴维南',
  },
  {
    id: 'q3',
    question: '我国家用市电标称有效值为 220V AC（50Hz），请问一根普通电源线绝缘层在设计耐压时，必须承受的峰值电压大约是多少伏？',
    options: [
      '正好 220V',
      '约 220 × √2 ≈ 311V（峰峰值高达 622V！）',
      '约 110V',
      '只有 50V',
    ],
    correctIndex: 1,
    explanation: 'Scherz 2.21 指出：正弦交流电的有效值 Vrms = Vp / √2。标称 220V 的有效值意味着正弦波最高峰值冲到 +311V、最低谷跌到 -311V（峰峰值 622V），选整流二极管与滤波电容耐压时绝不能只按 220V 选！',
    sourceTag: 'Ch.2 · 交流 RMS 有效值',
  },
  {
    id: 'q4',
    question: '在芯片电源引脚正旁边紧贴放置的 100nF（丝印码 104）陶瓷电容，为什么比单放一颗 100µF 铝电解电容更擅长消除高频数字噪声？',
    options: [
      '因为铝电解电容不能通直流',
      '因为铝电解电容内部是箔片卷绕结构，等效串联电感（ESL）较大，在几 MHz 以上高频下表现得像电感而失效；而多层陶瓷电容（MLCC）ESL 极低，能纳秒级就近补电',
      '因为陶瓷电容的耐压一定是 1000V',
      '因为 100nF 比 100µF 的容量更大',
    ],
    correctIndex: 1,
    explanation: 'Scherz 3.6.7（p.378–379）专门剖析了真实电容的 ESL 寄生参数：卷绕型电容高频自感大，唯有低 ESL 的 MLCC 陶瓷电容能胜任高频去耦（通常采用 10µF 大电容 + 100nF 陶瓷并联组合）。',
    sourceTag: 'Ch.2 · 去耦与 ESL',
  },
  {
    id: 'q5',
    question: '在用 N-MOSFET 驱动继电器线圈或直流电机时，线圈两端为什么要“反向并联”一颗续流二极管？',
    options: [
      '为了提高线圈的直流工作电流',
      '为了防止电源插反',
      '当 MOSFET 突然关断时，电感线圈会产生极高反向电动势（V = L·di/dt），续流二极管为磁场能量提供闭环泄放通道，避免高压尖峰击穿开关管',
      '为了让继电器发光',
    ],
    correctIndex: 2,
    explanation: '电感电流不能突变。若无续流二极管提供就地循环泄放路径，断电瞬间线圈两端会产生几十上百伏高压尖峰直接打穿 MOSFET 或三极管！',
    sourceTag: 'Ch.3 · 续流保护',
  },
  {
    id: 'q6',
    question: '工业控制板里常看到“MCU 控制端 → PC817 光耦 → 220V 继电器/可控硅”。原理图里放置光耦最核心的作用是什么？',
    options: [
      '把 3.3V 电压直接放大到 220V',
      '利用内部“电→光→电”转换切断两边的电气与共地连接，实现数千伏级的强弱电安全隔离，防止高压浪涌窜入烧毁 MCU 与操作人员',
      '替代 100nF 去耦电容滤波',
      '让单片机输出更稳定的时钟晶振信号',
    ],
    correctIndex: 1,
    explanation: 'Scherz 5.9 讲解了光电耦合器：输入侧发光二极管和输出侧光敏三极管之间仅靠透明绝缘介质传光，两边连 GND 都完全分开，彻底杜绝高压窜扰和地环路噪声。',
    sourceTag: 'Ch.4 · 光耦电气隔离',
  },
  {
    id: 'q7',
    question: '一个理想运放接成负反馈放大电路（电源 ±5V），如果输入 2V 且放大倍数设为 5 倍，输出端实际会测到什么现象？',
    options: [
      '严格输出 10V',
      '受限于 ±5V 供电电源轨，输出会在接近 +5V 处“削顶饱和（Clipping）”而无法到达 10V',
      '输出反相变成 -10V',
      '运放会利用虚短把输出拉到 0V',
    ],
    correctIndex: 1,
    explanation: 'Scherz 8.1 水流杠杆类比清晰说明：运放输出本质是从正负供电轨引水，因此输出幅值绝不可能超过电源电压，超限部分会被硬生生削平失真。',
    sourceTag: 'Ch.5 · 运放饱和',
  },
  {
    id: 'q8',
    question: '为什么在将混有毛刺噪声的模拟传感器信号转成干净数字方波时，工程上优先使用“施密特迟滞比较器”而不是普通单阈值比较器？',
    options: [
      '因为施密特比较器不需要接电源',
      '因为单阈值在信号跨越临界点瞬间会被毛刺反复触发产生一串假脉冲；施密特利用正反馈拉开上下双阈值窗口（VTH 与 VTL），彻底免疫门限附近的噪声抖动',
      '因为施密特比较器可以把方波变成正弦波',
      '因为普通比较器无法处理 0~5V 信号',
    ],
    correctIndex: 1,
    explanation: 'Scherz 8.13 & 12.4.8（Fig 12.65）展示了施密特触发器的迟滞窗口：信号冲过上限 VTH 翻高后，必须跌破更低的下限 VTL 才会翻低，中间的噪声波动被完全忽略。',
    sourceTag: 'Ch.5 · 施密特迟滞',
  },
  {
    id: 'q9',
    question: '需要将 12V 降到 3.3V 给 1A 大电流主控板供电。假设采用 SOT-223 封装的线性稳压器 LDO（热阻 RθJA = 120°C/W），大约会发生什么？',
    options: [
      'LDO 效率高达 95%，芯片冰凉',
      'LDO 发热功耗高达 (12-3.3)×1 = 8.7W，理论结温飙升超过 1000°C（远超 125°C 上限），芯片会瞬间过热保护或烧毁，必须改用 Buck 开关电源',
      'LDO 会自动把电压升到 15.3V',
      'LDO 效率正好 50%',
    ],
    correctIndex: 1,
    explanation: 'Scherz 2.8 & Ch.11 结合：LDO 压差乘以电流全变热量，再乘以封装热阻 RθJA 就是温升。大压差大电流必须换用带电感储能的 Buck DC-DC 开关降压方案。',
    sourceTag: 'Ch.6 · 热阻与开关电源',
  },
  {
    id: 'q10',
    question: '在 MCU 外部无源晶振电路原理图里，为什么晶振两端（XTAL_IN / XTAL_OUT）通常要各接一颗 15pF~22pF 电容到 GND？',
    options: [
      '为了给晶振供电 5V',
      '这两颗匹配电容串联后加上 PCB 杂散电容，共同构成晶振 datasheet 规定的精确负载电容 CL（C1=C2≈2(CL-Cstray)），保证皮尔斯振荡器稳定起振且频率精准不偏移',
      '为了替代电源去耦电容',
      '为了防止静电击穿 USB 接口',
    ],
    correctIndex: 1,
    explanation: 'Scherz 10.6–10.7 介绍了皮尔斯晶体振荡器原理：没有这两颗合适的负载匹配电容，晶振可能不起振，或频率跑偏导致串口/USB 通信全乱码。',
    sourceTag: 'Ch.6 · 晶振负载电容',
  },
  {
    id: 'q11',
    question: '在数字原理图里，下面关于“推挽双输出短接”与“I²C 开漏上拉”的说法，哪一项是正确的？',
    options: [
      '推挽输出只有下拉开关没有上拉开关',
      '两个推挽输出连在一起一高一低时会直接电源对地死短路烧毁；而开漏（Open-Drain）拆掉了上拉管，只能拉低或释放，靠外部上拉电阻（如 4.7kΩ）拉高实现多设备安全共享总线',
      'I²C 总线漏掉上拉电阻会自动稳定在 3.3V',
      '开漏输出和推挽输出没有任何区别',
    ],
    correctIndex: 1,
    explanation: 'Scherz 12.4.7（p.835–836）明确对比了推挽（Totem-Pole）与开集/开漏（Wired-AND）：漏掉上拉电阻时，开漏总线松手后悬空，通信永远瘫痪。',
    sourceTag: 'Ch.8 · 推挽与开漏上拉',
  },
  {
    id: 'q12',
    question: '把一颗 5V 传感器的普通输出直接连到不支持 5V 容忍的 3.3V MCU 引脚，内部会发生什么物理故障？',
    options: [
      '3.3V 引脚会识别出更稳定的高电平',
      '3.3V 引脚内部接向 3.3V VDD 的 ESD 保护钳位二极管会因 5V - 3.3V = 1.7V > 0.7V 而正向导通，大电流倒灌烧毁 IO 口甚至顶高 3.3V 电源轨',
      '导线会自动熔断',
      '芯片进入低功耗睡眠模式',
    ],
    correctIndex: 1,
    explanation: 'Scherz 12.4.9 强调跨电压域接口必须做电平匹配（电阻分压或电平转换芯片），否则内部 ESD 保护二极管正向导通产生倒灌电流。',
    sourceTag: 'Ch.8 · 跨电压域接口',
  },
  {
    id: 'q13',
    question: '在用 H 桥驱动直流电机正反转的原理图与软件控制中，为什么严禁同一侧桥臂的“上管 Q1”和“下管 Q2”同时导通？',
    options: [
      '因为会让电机转速翻倍',
      '因为上管接电源正极、下管接 GND，同侧同时导通等于电源正负极经两个低阻 MOSFET 直接直通短路（Shoot-Through），瞬间炸管烧板，因此必须留死区时间',
      '因为这会让电机进入能耗刹车状态',
      '因为电机需要交流电才会反转',
    ],
    correctIndex: 1,
    explanation: 'Scherz 14.3 详解了 H 桥控制逻辑：对角线导通（Q1+Q4 或 Q3+Q2）控制正反转，下管同开（Q2+Q4）可能耗刹车，唯独同侧上下同开必炸。',
    sourceTag: 'Ch.9 · H 桥电机驱动',
  },
  {
    id: 'q14',
    question: '用示波器测量高速晶振或高阻模拟电路波形时，为什么 Scherz 第 7.5.6 节强烈建议把探头开关拨在“10X”挡而不是“1X”挡？',
    options: [
      '因为 1X 挡只能测直流电',
      '因为 10X 探头将输入阻抗提高到 10MΩ 且大幅降低探头寄生电容（如从 ~100pF 降到 ~12pF），避免探头接入把被测电路压垮或让晶振停振，且支持更高带宽',
      '因为 10X 挡会把输入信号真实放大 10 倍能量输出到电路里',
      '因为 1X 挡不能接接地夹',
    ],
    correctIndex: 1,
    explanation: 'Scherz 7.5.6（Probe Loading）：1X 探头电缆约有近百 pF 电容和 1MΩ 阻抗，搭在 22pF 的晶振脚上直接让晶振停振！10X 探头靠 9MΩ 串联分压与补偿电容大大减轻观察者效应。',
    sourceTag: 'Ch.10 · 示波器 10X 探头',
  },
  {
    id: 'q15',
    question: '把今天所学的全部电路物理反哺到“开发下一代原理图软件”时，下面哪项设计最能切中当前 EDA 的核心痛点？',
    options: [
      '把工程保存成加密二进制格式并强制禁止离线使用',
      '用不可变 UUID 追踪元件（防 ECO 改图崩盘）+ 逻辑与坐标分层（清晰 Git Diff）+ 结合电压域与协议的“语义级 ERC”拦截 5V→3.3V 与漏上拉等隐患',
      '删掉所有 ERC 检查由人工全权负责',
      '取消 Symbol 与 Footprint 解耦，每颗电阻画一种形状',
    ],
    correctIndex: 1,
    explanation: '传统 EDA 最大的三大痛点正是“建库易错位、Git Diff 噪音、ERC 只看引脚矩阵不懂物理”。掌握电路底层物理后，你就能设计出真正解决一线工程师痛苦的软件。',
    sourceTag: 'Ch.11 · EDA 架构升华',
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
    detail: '基础层查双输出短接与悬空；语义层结合供电电压域与总线属性，拦截 5V→3.3V、漏上拉与缺续流。',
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
    desc: '免安装打开网页就能搭分压器、RC 滤波、运放、555 和 H 桥电路，用流动的小绿点实时可视化电流方向与节点电压。',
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
    title: '《实用电子元器件与电路基础》第 4 版 (Paul Scherz & Simon Monk)',
    desc: '本站核心理论基石，覆盖 Ch.1–Ch.16 全书：直流理论、阻容感、半导体、光电子、传感器、运放滤波、555、电源、数字接口、电机与示波器实操。',
    tag: '经典圣经教材',
    url: 'https://openlibrary.org/isbn/9781259587542',
  },
  {
    title: 'KiCad 开发者文档 / tscircuit / atopile',
    desc: '面向后续原理图软件开发：研究 KiCad S-Expression 明文格式，以及 React/Python 声明式电路代码生成架构。',
    tag: 'EDA 软件架构',
    url: 'https://dev-docs.kicad.org/',
  },
];
