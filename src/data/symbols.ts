export type SymbolCategory = 'all' | 'passive' | 'semiconductor' | 'switch' | 'ic' | 'power';

export type ErcPinType =
  | 'Passive'
  | 'Input'
  | 'Output'
  | 'Bidirectional'
  | 'Power In'
  | 'Power Out'
  | 'Open Drain';

export interface ElectronicSymbol {
  id: string;
  nameZh: string;
  nameEn: string;
  designator: string;
  category: Exclude<SymbolCategory, 'all'>;
  summary: string;
  waterAnalogy: string;
  pitfall: string;
  pinInfo: { pin: string; type: ErcPinType; desc: string }[];
  scherzRef: string;
  hasIecVariant?: boolean;
}

export const SYMBOL_CATEGORIES: { id: SymbolCategory; label: string }[] = [
  { id: 'all', label: '全部符号 (18)' },
  { id: 'passive', label: '无源器件 (6)' },
  { id: 'semiconductor', label: '二极管与晶体管 (6)' },
  { id: 'switch', label: '开关与保护 (3)' },
  { id: 'ic', label: '模拟与数字 IC (2)' },
  { id: 'power', label: '电源与接地 (1)' },
];

export const ELECTRONIC_SYMBOLS: ElectronicSymbol[] = [
  {
    id: 'resistor',
    nameZh: '固定电阻器',
    nameEn: 'Resistor',
    designator: 'R',
    category: 'passive',
    summary: '限制电流大小、分压或作上下拉偏置，无极性之分。',
    waterAnalogy: '一段变窄的水管，水压（电压）一定时，管道越细（阻值越大）水流（电流）越小。',
    pitfall: '容易只标阻值（如 10k）而忘记额定功率（如 0402 仅 1/16W），大电流限流时电阻直接冒烟烧黑。',
    pinInfo: [
      { pin: '1', type: 'Passive', desc: '无极性端 A' },
      { pin: '2', type: 'Passive', desc: '无极性端 B' },
    ],
    scherzRef: 'Scherz 2.12 & 3.5',
    hasIecVariant: true,
  },
  {
    id: 'potentiometer',
    nameZh: '电位器 / 可变电阻',
    nameEn: 'Potentiometer',
    designator: 'RV / R',
    category: 'passive',
    summary: '带滑动抽头的三端电阻，常用于连续分压调光、音量或参考电平调节。',
    waterAnalogy: '带中间分流阀门的水管，转动旋钮就能改变左右两路的水阻分配比例。',
    pitfall: '仅当作两端可变电阻使用时，悬空的第 3 脚建议短接到滑动端（Wiper），避免接触不良时开路。',
    pinInfo: [
      { pin: '1', type: 'Passive', desc: '固定端 A' },
      { pin: '2', type: 'Passive', desc: '滑动抽头 (Wiper)' },
      { pin: '3', type: 'Passive', desc: '固定端 B' },
    ],
    scherzRef: 'Scherz 2.12 & 3.5.7',
    hasIecVariant: true,
  },
  {
    id: 'capacitor',
    nameZh: '无极性电容器',
    nameEn: 'Non-polarized Capacitor',
    designator: 'C',
    category: 'passive',
    summary: '通交流、隔直流，最常见于芯片电源脚旁的去耦/旁路滤波（如 100nF）。',
    waterAnalogy: '管道中间横隔着一张弹性橡皮膜：直流水推一下就停，交流来回震荡的水波却能穿膜传递。',
    pitfall: '陶瓷电容（MLCC）存在直流偏压降容效应：10µF/6.3V 电容在 5V 偏压下实际容值可能只剩 3µF！',
    pinInfo: [
      { pin: '1', type: 'Passive', desc: '极板 A（无极性）' },
      { pin: '2', type: 'Passive', desc: '极板 B（无极性）' },
    ],
    scherzRef: 'Scherz 2.23 & 3.6',
  },
  {
    id: 'cap_polarized',
    nameZh: '极性电解电容',
    nameEn: 'Polarized Capacitor',
    designator: 'C',
    category: 'passive',
    summary: '用于电源主干大容量储能稳压（几 µF 到上万 µF），常见铝电解与钽电容。',
    waterAnalogy: '只能单向充压的大水塔，负责在瞬时大电流抽水时稳住水压不塌陷。',
    pitfall: '正负极绝对不能接反！尤其是钽电容一旦反接或过压，上电瞬间可能爆裂起火；原理图必须清晰标注“+”号。',
    pinInfo: [
      { pin: '1 (+)', type: 'Passive', desc: '正极 (Anode)，接高电位' },
      { pin: '2 (-)', type: 'Passive', desc: '负极 (Cathode)，阴影框/弧线端' },
    ],
    scherzRef: 'Scherz 3.6.3',
    hasIecVariant: true,
  },
  {
    id: 'inductor',
    nameZh: '电感器',
    nameEn: 'Inductor',
    designator: 'L',
    category: 'passive',
    summary: '通直流、阻高频，利用磁场储存能量，是 Buck/Boost 开关电源的核心。',
    waterAnalogy: '水流通道里装了一个很重的水轮飞轮：平时顺畅通过，但你想瞬间改变流速时飞轮会拼命抗拒。',
    pitfall: '突然切断电感电流会产生极高反电动势（$V = L \\cdot di/dt$），感性负载（继电器/电机）旁必须加续流二极管。',
    pinInfo: [
      { pin: '1', type: 'Passive', desc: '线圈端 1' },
      { pin: '2', type: 'Passive', desc: '线圈端 2' },
    ],
    scherzRef: 'Scherz 2.24 & 3.7',
    hasIecVariant: true,
  },
  {
    id: 'transformer',
    nameZh: '变压器',
    nameEn: 'Transformer',
    designator: 'T',
    category: 'passive',
    summary: '通过磁耦合实现交流升压/降压、阻抗变换及强弱电安全电气隔离。',
    waterAnalogy: '两套完全不连通的水管，靠一对磁力耦合的叶片把这边的水流波动传给另一边。',
    pitfall: '注意“同名端（黑点 Dot）”！反激开关电源或同步整流中同名端画反，电压极性直接反转导致炸机。',
    pinInfo: [
      { pin: '1, 2', type: 'Passive', desc: '初级绕组 (Primary)，黑点为同名端' },
      { pin: '3, 4', type: 'Passive', desc: '次级绕组 (Secondary)，黑点为同名端' },
    ],
    scherzRef: 'Scherz 3.8',
  },
  {
    id: 'diode',
    nameZh: '普通整流二极管',
    nameEn: 'Rectifier Diode',
    designator: 'D',
    category: 'semiconductor',
    summary: '电流单向导通阀门，广泛用于整流、防反接保护和感性续流。',
    waterAnalogy: '管道里的单向止回阀：正向水压顶开活门顺利流过（硅管压降约 0.7V），反向水压直接把活门顶死。',
    pitfall: 'A（阳极）与 K（阴极/竖杠）映射错误是库文件常见低级错；选型还需核对反向耐压 VRRM 和浪涌电流。',
    pinInfo: [
      { pin: 'A (1)', type: 'Passive', desc: '阳极 (Anode)，三角形底边' },
      { pin: 'K (2)', type: 'Passive', desc: '阴极 (Cathode)，竖线端' },
    ],
    scherzRef: 'Scherz 4.2.1 - 4.2.5',
  },
  {
    id: 'zener',
    nameZh: '齐纳稳压二极管',
    nameEn: 'Zener Diode',
    designator: 'ZD / D',
    category: 'semiconductor',
    summary: '特意工作在反向击穿区，将节点电压稳固钳位在指定稳压值（如 3.3V、5.1V）。',
    waterAnalogy: '反向安装的泄压安全阀：水压没到设定阈值时死守不开，一旦超压立刻泄流保平安。',
    pitfall: '初学者常把稳压管“正着画”当普通二极管用；正确用法是反向并联在被保护或稳压节点上，且必须串联限流电阻。',
    pinInfo: [
      { pin: 'A', type: 'Passive', desc: '阳极（接参考地）' },
      { pin: 'K', type: 'Passive', desc: '阴极（带折翼竖线，接被钳位正电压）' },
    ],
    scherzRef: 'Scherz 4.2.6 - 4.2.7',
  },
  {
    id: 'schottky',
    nameZh: '肖特基二极管',
    nameEn: 'Schottky Diode',
    designator: 'D',
    category: 'semiconductor',
    summary: '正向导通压降极低（0.2V–0.4V）且开关速度极快，高频电源整流首选。',
    waterAnalogy: '弹簧极轻的高速止回阀，几乎不消耗水压就能推开，瞬间反向关断不漏水。',
    pitfall: '高温下反向漏电流比普通硅管大得多，不可用于高压整流；其阴极符号呈现独特的“S”弯钩形状。',
    pinInfo: [
      { pin: 'A', type: 'Passive', desc: '阳极' },
      { pin: 'K', type: 'Passive', desc: '阴极（S形折钩）' },
    ],
    scherzRef: 'Scherz 4.2.3',
  },
  {
    id: 'led',
    nameZh: '发光二极管 (LED)',
    nameEn: 'Light-Emitting Diode',
    designator: 'D / LED',
    category: 'semiconductor',
    summary: '电流流过即发光的状态指示或照明器件，典型正向压降 1.8V–3.3V。',
    waterAnalogy: '带透明玻璃壳的微型发光水轮单向阀：水流只能从正到负，且一定要配细管限流否则水轮转爆。',
    pitfall: '不加串联限流电阻直接接电源，必烧无疑；不同颜色 LED 压降不同（红 ~1.9V，蓝白 ~3.1V）。',
    pinInfo: [
      { pin: 'A', type: 'Passive', desc: '阳极（正极）' },
      { pin: 'K', type: 'Passive', desc: '阴极（负极），向外射出两根光线箭头' },
    ],
    scherzRef: 'Scherz 5.3',
  },
  {
    id: 'bjt_npn',
    nameZh: 'NPN 双极型晶体管 (BJT)',
    nameEn: 'NPN Bipolar Transistor',
    designator: 'Q',
    category: 'semiconductor',
    summary: '电流控制型放大与开关器件：基极小电流控制集电极-发射极大电流（IC = β·IB）。',
    waterAnalogy: '一个需要持续微弱先导水流（IB）去推开的主阀门：小水流按比例放大控制主干大水流（IC）。',
    pitfall: '最痛的坑：不同三极管封装（SOT-23 vs TO-92）的 1/2/3 脚对应 B/C/E 顺序千差万别，建库必看 Datasheet！',
    pinInfo: [
      { pin: 'B', type: 'Input', desc: '基极 (Base)，输入控制电流' },
      { pin: 'C', type: 'Passive', desc: '集电极 (Collector)，主电流流入端' },
      { pin: 'E', type: 'Passive', desc: '发射极 (Emitter)，箭头向外指' },
    ],
    scherzRef: 'Scherz 4.3.2',
  },
  {
    id: 'mosfet_n',
    nameZh: 'N 沟道增强型 MOSFET',
    nameEn: 'N-Channel MOSFET',
    designator: 'Q / M',
    category: 'semiconductor',
    summary: '电压控制型高速功率开关，导通内阻 RDS(on) 可低至几毫欧，极省电。',
    waterAnalogy: '用液压活塞隔空推开的闸门：栅极只靠电压静电场控制（几乎不耗稳态电流），就能让 DS 之间畅通无阻。',
    pitfall: '1) 体二极管方向别画反（S 指向 D）；2) MCU 3.3V IO 驱动普通 10V VGS 管子时导通不充分，需选 Logic-Level MOSFET；3) 栅极防静电脆弱，常加下拉电阻。',
    pinInfo: [
      { pin: 'G', type: 'Input', desc: '栅极 (Gate)，绝缘隔离控制端' },
      { pin: 'D', type: 'Passive', desc: '漏极 (Drain)，接负载/电源高侧' },
      { pin: 'S', type: 'Passive', desc: '源极 (Source)，低侧接地（箭头向内）' },
    ],
    scherzRef: 'Scherz 4.3.4',
  },
  {
    id: 'switch_spdt',
    nameZh: '单刀双掷开关 (SPDT)',
    nameEn: 'SPDT Switch',
    designator: 'SW / S',
    category: 'switch',
    summary: '手动切换信号路径，在两个触点（NO 常开 / NC 常闭）之间二选一连通。',
    waterAnalogy: '铁路道岔或双通水阀，手动扳动改变流体走向两条不同的支路。',
    pitfall: '机械按键/开关接入 MCU 数字口时存在几毫秒“弹跳抖动”，原理图与软件需配合去抖（如 RC 滤波）。',
    pinInfo: [
      { pin: 'COM', type: 'Passive', desc: '公共动触点' },
      { pin: 'NO / NC', type: 'Passive', desc: '常开端与常闭端' },
    ],
    scherzRef: 'Scherz 3.3',
  },
  {
    id: 'relay',
    nameZh: '电磁继电器',
    nameEn: 'Electromagnetic Relay',
    designator: 'K / RL',
    category: 'switch',
    summary: '用低压小电流线圈控制高压大电流机械触点，实现强弱电物理隔离控制。',
    waterAnalogy: '用细控制水管驱动电磁铁，拉开隔离墙对面高压粗水管里的重型闸门。',
    pitfall: '线圈两端必须反向并联续流二极管（如 1N4148/1N4007），否则每次断开都会产生高压尖峰击穿驱动三极管！',
    pinInfo: [
      { pin: 'A1, A2', type: 'Passive', desc: '电磁线圈驱动端' },
      { pin: 'COM, NO, NC', type: 'Passive', desc: '受控高压隔离触点组' },
    ],
    scherzRef: 'Scherz 3.4',
  },
  {
    id: 'fuse',
    nameZh: '熔断器 / 自恢复保险丝',
    nameEn: 'Fuse / PolySwitch (PPTC)',
    designator: 'F',
    category: 'switch',
    summary: '过流保护第一道防线，电流超限时熔断（一次性）或电阻剧增（自恢复 PPTC）。',
    waterAnalogy: '水管里的脆弱易断玻璃片（或遇热膨胀自动堵死阀门的高分子阀芯），防止 Downstream 炸毁起火。',
    pitfall: '普通保险丝容易和电容符号混淆；在原理图中应放在电源入口最前端（ESD/TVS 之前还是之后需按浪涌路径慎重放置）。',
    pinInfo: [
      { pin: '1', type: 'Passive', desc: '电源输入侧' },
      { pin: '2', type: 'Passive', desc: '受保护电路侧' },
    ],
    scherzRef: 'Scherz 3.9 & 4.5.2',
    hasIecVariant: true,
  },
  {
    id: 'opamp',
    nameZh: '运算放大器 (Op-Amp)',
    nameEn: 'Operational Amplifier',
    designator: 'U',
    category: 'ic',
    summary: '模拟电路万金油：放大微弱传感器信号、电压跟随、有源滤波或作比较器。',
    waterAnalogy: '高灵敏度差压放大阀门：只要同相口比反相口水压高一点点，就猛烈调节输出端直至反馈拉平两口压力。',
    pitfall: 'Scherz 7.2.1 提醒：教科书常省略 V+ / V- 电源脚，但画实战 EDA 原理图时如果隐藏电源脚，极易导致忘记连电或跨芯片引脚网络冲突！',
    pinInfo: [
      { pin: '+ (IN+)', type: 'Input', desc: '同相输入端' },
      { pin: '- (IN-)', type: 'Input', desc: '反相输入端' },
      { pin: 'OUT', type: 'Output', desc: '模拟信号输出端' },
      { pin: 'V+, V-', type: 'Power In', desc: '正负供电脚（强烈建议显式画出）' },
    ],
    scherzRef: 'Scherz Ch.8 & 7.2.1',
  },
  {
    id: 'logic_nand',
    nameZh: '数字逻辑门 (与非门等)',
    nameEn: 'Digital Logic Gate',
    designator: 'U',
    category: 'ic',
    summary: '处理高低电平布尔逻辑的基石单元（AND / OR / NOT / NAND），圆圈代表取反。',
    waterAnalogy: '只有两个进水口同时有水压时，出口才停止出水的逻辑水阀开关。',
    pitfall: 'CMOS 逻辑芯片（如 74HC 系列）闲置未用的输入引脚绝对不能悬空！悬空会因静电感应剧烈振荡耗电，必须接上拉/下拉。',
    pinInfo: [
      { pin: 'A, B', type: 'Input', desc: '数字逻辑输入' },
      { pin: 'Y', type: 'Output', desc: '逻辑输出（气泡=低有效/取反）' },
    ],
    scherzRef: 'Scherz 12.2',
    hasIecVariant: true,
  },
  {
    id: 'power_gnd',
    nameZh: '电源轨与接地符号簇',
    nameEn: 'Power Rail & Ground Symbols',
    designator: 'PWR / GND',
    category: 'power',
    summary: '全局隐式连接符：同名电源标号（如 +3V3）或地符号在全工程自动连成同一电气网络。',
    waterAnalogy: '整栋大楼共用的总供水总管与统一回水蓄水池，免去画满屏长返回线的痛苦。',
    pitfall: '最经典的乌龙：原理图里不小心混用了 `GND`、`GNDD`、`0V` 三种不同名地符号，且中间没加 0Ω 电阻单点桥接，导致地回路直接断开！',
    pinInfo: [
      { pin: 'PWR', type: 'Power Out', desc: '全局电源网络节点（隐式连接）' },
    ],
    scherzRef: 'Scherz 2.10 & 2.10.2',
  },
];
