export type PainStage = '建库' | '绘制' | '检查' | '协作' | '同步/变更' | '供应链';

export interface EdaComparison {
  name: string;
  tagline: string;
  positioning: string;
  strengths: string[];
  painPoints: string[];
  bestFor: string;
  accent: 'cobalt' | 'emerald' | 'copper' | 'amber';
}

export const EDA_COMPARISONS: EdaComparison[] = [
  {
    name: 'Altium Designer (AD)',
    tagline: '又爱又恨的臃肿行业巨头',
    positioning: '商业桌面端全栈 EDA',
    strengths: [
      '功能极其完备，国内企业与硬件岗位招聘通用度最高',
      '原理图到 PCB 交互成熟，高速规则约束与 3D 预览强大',
      'Altium 365 云端库和供应链集成能力深厚',
    ],
    painPoints: [
      '软件极其臃肿，打开小工程吃掉数 GB 内存，偶发闪退丢进度',
      '正版价格高昂与版权律师函压力，小团队/个人负担沉重',
      '版本更新常改变老用户肌肉记忆，官方库格式不符合国内习惯',
    ],
    bestFor: '中大型硬件企业、消费电子/工控中高端复杂项目',
    accent: 'amber',
  },
  {
    name: 'KiCad',
    tagline: '免费开源真香，但交互很硬核',
    positioning: '跨平台开源桌面 EDA (GPL)',
    strengths: [
      '完全免费开源、无版权隐患，支持 Windows / macOS / Linux',
      'S-Expression 明文文件格式天然可读，利于脚本生成与 Git 管理',
      'v7/v8/v9 性能飞跃，生态与 atopile/tscircuit 等新工具无缝衔接',
    ],
    painPoints: [
      '符号库与封装库历史“解耦”逻辑，初学者/转 AD 用户易抓狂',
      '快捷键与连线拖拽逻辑独树一帜，中文报错排障社区资料偏少',
      '缺少开箱即用的“绑定真实商城料号”企业级物料数据库',
    ],
    bestFor: '开源硬件、个人开发者、初创团队及代码驱动硬件流',
    accent: 'cobalt',
  },
  {
    name: '嘉立创 EDA (EasyEDA)',
    tagline: '找库爽如天堂，但规范与隐私存隐忧',
    positioning: '国产云端生态 + 立创商城一体化',
    strengths: [
      '海量绑定立创商城真实物料编号（MPN）的符号/封装/3D模型，免手动画库',
      '零门槛浏览器/轻量客户端打开即用，与 SMT 打样/BOM 采购一键打通',
      '国内中文教学与社区工程极度丰富，原型迭代速度降维打击',
    ],
    painPoints: [
      '标准版重度依赖云端，断网/服务器维护影响工作，涉密企业担心 IP 外泄',
      '门槛太低导致新手原理图“野蛮生长”，飞线、乱用网络标签泛滥',
      '超大引脚数 BGA、复杂高速约束与严谨团队协作版本审查力有不逮',
    ],
    bestFor: '快速打样、创客教育、消费级 IoT 与中小团队敏捷硬件',
    accent: 'emerald',
  },
  {
    name: 'OrCAD (Cadence SPB)',
    tagline: '大厂重型工业武器，学懂需要脱层皮',
    positioning: '企业级高频/高密/航空航天 EDA',
    strengths: [
      '与 Allegro 搭配在服务器主板、射频、高速高密板领域拥有绝对统治力',
      '严谨的 Constraint Manager（约束管理器）和 PSpice 工业级仿真',
      '大规模多页、团队企业库 (CIS) 管理稳定可靠',
    ],
    painPoints: [
      'OrCAD Capture UI 仿佛停留在 Win95 时代，批量改属性、连线极其繁琐',
      '原理图 (Capture) 与布线 (Allegro) 割裂感强，导网表同步常报隐晦错误',
      '配置环境极其复杂、正版极贵，普通单片机项目简直是“大炮轰蚊子”',
    ],
    bestFor: '大厂核心主板、通信基站、汽车电子与高精度军工航天',
    accent: 'copper',
  },
];

export interface UniversalPainPoint {
  id: string;
  rank: number;
  title: string;
  stage: PainStage;
  frequency: number; // 1-5
  severity: number; // 1-5
  quote: string;
  rootCause: string;
  consequence: string;
  softwareOpportunity: string;
}

export const UNIVERSAL_PAIN_POINTS: UniversalPainPoint[] = [
  {
    id: 'p-library',
    rank: 1,
    title: '建库与核对 Datasheet 地狱',
    stage: '建库',
    frequency: 5,
    severity: 5,
    quote: '“画原理图 2 小时，查 144 脚 MCU 的 PDF 数据手册核对引脚定义和封装映射花了一整天，还生怕 2、3 脚镜像反了！”',
    rootCause: '芯片原厂数据手册是非结构化 PDF 表格，人工抄录引脚名称、编号与电气类型极易出错，且符号/封装分离易错配。',
    consequence: '焊盘与符号脚位映射错位、封装尺寸偏差，打样回板直接报废或飞线抢救。',
    softwareOpportunity: 'AI 解析 PDF Datasheet 自动抽取引脚表 + 符号/封装实时交叉预览 + 绑定真实供应链 MPN 模型。',
  },
  {
    id: 'p-git-diff',
    rank: 2,
    title: 'Git Diff 不可读与版本管理盲区',
    stage: '协作',
    frequency: 5,
    severity: 4,
    quote: '“软件团队用 PR 一眼看清谁改了哪一行；硬件原理图在 Git 里要么是二进制 diff，要么挪动一个电阻坐标就冒出 800 行文本噪音。”',
    rootCause: '传统工具使用专有二进制格式；即便 KiCad 使用明文 S-Expression，文件里也混杂了图形坐标、UUID 与布局元数据，缺乏语义抽象。',
    consequence: '无法高效 Code Review，只能靠人眼打开两份图纸左右找茬，漏审率极高。',
    softwareOpportunity: '数据模型分离“逻辑拓扑”与“视觉坐标”，原生支持类似 AllSpice 的图形化红绿增量 Diff（谁把 R14 从 10k 改成了 4.7k）。',
  },
  {
    id: 'p-shallow-erc',
    rank: 3,
    title: 'ERC 检查过于表面，放过真正致命 Bug',
    stage: '检查',
    frequency: 4,
    severity: 5,
    quote: '“ERC 绿灯全过拿去打板，结果 5V 串口输出直连 3.3V MCU 引脚烧片，或者 I2C 总线忘了挂上拉电阻通信死活不通。”',
    rootCause: '现有 ERC 引擎仅做静态引脚类型矩阵（Output 连 Output 报错），完全不懂电压域、上下拉偏置、去耦电容或最大耐压等物理语义。',
    consequence: '硬件工程师不得不每次靠“人工 CheckList + 老法师肉眼复核”兜底，新人踩坑成本高昂。',
    softwareOpportunity: '升级为“语义级 ERC 引擎”：引入电压域属性传播、总线协议识别（I2C 上拉/UART 交叉 RX-TX）与功率降额检查。',
  },
  {
    id: 'p-eco',
    rank: 4,
    title: '改图火葬场：ECO 前后向同步脆弱',
    stage: '同步/变更',
    frequency: 4,
    severity: 5,
    quote: '“产品经理说就加个电平转换、换两个 GPIO 引脚，结果原理图重新编号后一同步到 PCB，十几个封装和网络全错位报错！”',
    rootCause: '很多老软件依赖易变的位号（RefDes，如 R12）而非全局稳定 UUID 追踪元器件实例；网表导入/导出存在中间断层。',
    consequence: '工程师不敢轻易重构或优化原理图，哪怕图纸凌乱也只能硬着头皮修补。',
    softwareOpportunity: '全链路基于不可变 UUID 追踪组件身份，实时内存同步（不再导文本网表），支持可视化的 ECO 变更预览与一键回滚。',
  },
  {
    id: 'p-bom',
    rank: 5,
    title: 'BOM 与真实供应链脱节',
    stage: '供应链',
    frequency: 4,
    severity: 4,
    quote: '“画图时随便放了个 0.1µF 电容，快量产导 BOM 时才发现没填具体料号、精度和耐压，或者选的芯片早就停产缺货了。”',
    rootCause: '设计阶段的符号只关心电气值（100nF），与制造阶段的采购编码（MPN/ERP/库存/生命周期）割裂，Excel 二次加工破坏可追溯性。',
    consequence: '采购反复退回 BOM 确认，甚至被迫在 PCB 临近量产时修改原理图更换替代料。',
    softwareOpportunity: '内置参数化物料库（Part = Symbol + Footprint + Live MPN），画图放置器件时同步亮出库存、参考价与停产预警。',
  },
  {
    id: 'p-review',
    rank: 6,
    title: '多人协作与审图沟通极度原始',
    stage: '协作',
    frequency: 4,
    severity: 3,
    quote: '“审图全靠导出 20 页 PDF，用微信截图画红圈发群里‘第 6 页右下角那个电容换掉’，多个人同时改同一个工程直接互相覆盖。”',
    rootCause: '桌面单机软件缺乏细粒度并发锁、文件级 CRDT 协同以及与具体器件 UUID 绑定的批注系统。',
    consequence: '审图意见与原理图脱钩，问题关闭状态无法追踪，多人协作只能“口头喊麦锁文件”。',
    softwareOpportunity: '基于 Web / 云原生的对象级评论锚点（类似 Figma 评论直接钉在 U3 芯片引脚上）+ 模块级权限/分支合并。',
  },
  {
    id: 'p-wiring',
    rank: 7,
    title: '机械连线与版面整理耗费大量体力',
    stage: '绘制',
    frequency: 5,
    severity: 3,
    quote: '“真正思考电路设计只占 20% 时间，剩下的 80% 都在拉线避让、对齐网格、改网络标号、挪模块腾地方。”',
    rootCause: '手工 2D 矢量绘图模式自 1980 年代以来变化甚微，缺乏智能正交自动避障布线与可复用子电路参数化布局。',
    consequence: '为了图快而乱拉飞线，或为图美观耗费大量无意义的机械对齐时间。',
    softwareOpportunity: '智能推挤正交连线（Auto-avoidance）、模块框图级联拖拽，以及 atopile/tscircuit 式的“声明式代码 + 自动美化排版”。',
  },
];
