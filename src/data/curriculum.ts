export type RouteId =
  | 'overview'
  | 'ch01'
  | 'ch02'
  | 'ch03'
  | 'ch04'
  | 'ch05'
  | 'ch06'
  | 'ch07'
  | 'ch08'
  | 'ch09'
  | 'ch10'
  | 'ch11'
  | 'ch12'
  | 'ch13'
  | 'ch14'
  | 'ch15'
  | 'ch16'
  | 'appendix-a'
  | 'appendix-b'
  | 'appendix-c'
  | 'digital-pitfalls'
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
    subtitle: '1:1 对齐 Scherz PDF 书签：16 章 + 附录 A–C + 2 大实战专题 · 84 道手算例题 · 21 组交互实验',
    readTime: '3 分钟',
    sources: ['Scherz 第4版 (Ch.1-16 + App.A-C)', 'SparkFun / Falstad', '嘉立创'],
    highlights: ['4大高频坑直通车', '1:1 PDF全书目录', '21组交互电路实验'],
  },

  /* ---------- 第一篇 · 理论与核心元件 (Ch.1 - Ch.4) ---------- */
  {
    id: 'ch01',
    part: '第一篇 · 理论与核心元件 (Ch.1–Ch.4)',
    code: 'CH 01',
    title: '第1章 电子学简介',
    shortTitle: '01 · 电子学简介',
    subtitle: '能量控制 vs 信号处理、模拟连续量与 ADC/DAC 桥梁、新手读图 4 步法，建立实物→原理图→PCB 三维视角与全书学习路线。',
    readTime: '14 分钟',
    sources: ['Scherz Ch.1 电子学简介', 'SparkFun'],
    highlights: ['信号链全景图', '模拟 vs ADC 数字', '三维电路映射', '读图4步法'],
    sections: [
      { id: 'sec-1', label: '1.1 什么是电子学：能量流 vs 信号流' },
      { id: 'sec-2', label: '1.2 模拟世界、数字世界与 ADC/DAC 桥梁' },
      { id: 'sec-3', label: '1.3 从实物到原理图与 PCB 的三维视图' },
      { id: 'sec-4', label: '1.4 新手看懂第一张原理图 4 步法与路线图' },
    ],
  },
  {
    id: 'ch02',
    part: '第一篇 · 理论与核心元件 (Ch.1–Ch.4)',
    code: 'CH 02',
    title: '第2章 基本理论',
    shortTitle: '02 · 基本理论 (2.1–2.37)',
    subtitle: '欧姆定律、分压塌陷、仪表加载误差、KVL/戴维南、热阻 AWG，到交流 RMS、电力网、电容电感、复阻抗、傅里叶与 SPICE。',
    readTime: '35 分钟',
    sources: ['Scherz Ch.2.1-2.37', 'Scherz 7.2.1'],
    highlights: ['欧姆/分压/戴维南', '仪表加载误差', '交流复阻抗与傅里叶', 'SPICE 矩阵仿真'],
    sections: [
      { id: 'sec-1', label: '2.1–2.4 电流、电压与微观结构' },
      { id: 'sec-2', label: '2.5–2.8 电阻率、热功与热阻' },
      { id: 'sec-3', label: '2.9–2.11 导线 AWG、接地与规范' },
      { id: 'sec-4', label: '2.12 欧姆定律、串并联与分压' },
      { id: 'sec-5', label: '2.13–2.16 电源、加载误差与开短路' },
      { id: 'sec-6', label: '2.17–2.19 基尔霍夫、叠加与戴维南' },
      { id: 'sec-7', label: '2.20–2.22 交流 RMS 与电力网' },
      { id: 'sec-8', label: '2.23–2.24 电容物理与 RC 充放' },
      { id: 'sec-9', label: '2.25–2.29 复数相量、功率与交流戴维南' },
      { id: 'sec-10', label: '2.30–2.32 RLC 谐振、dB 与阻抗匹配' },
      { id: 'sec-11', label: '2.33–2.36 二端口、瞬态与傅里叶' },
      { id: 'sec-12', label: '2.37 SPICE 仿真矩阵与网表' },
    ],
  },
  {
    id: 'ch03',
    part: '第一篇 · 理论与核心元件 (Ch.1–Ch.4)',
    code: 'CH 03',
    title: '第3章 基本电子电路元件',
    shortTitle: '03 · 基本电子电路元件 (3.1–3.9)',
    subtitle: '导线与 VSWR、电池化学与内阻、开关 SPDT/继电器驱动、阻容感材料与丝印解码、变压器同名端、保险丝与 18 种符号。',
    readTime: '32 分钟',
    sources: ['Scherz Ch.3.1-3.9', 'Scherz 4.6 封装'],
    highlights: ['VSWR/开关/继电器', '电池内阻与 C 倍率', '阻容感解码器', '变压器与保险丝', '18种符号与封装'],
    sections: [
      { id: 'sec-1', label: '3.1 导线、电缆和连接器' },
      { id: 'sec-2', label: '3.2 电池组（化学/C倍率/内阻）' },
      { id: 'sec-3', label: '3.3 开关（极/掷/两地控灯）' },
      { id: 'sec-4', label: '3.4 继电器（线圈驱动与续流）' },
      { id: 'sec-5', label: '3.5 电阻器（材料/电位器/编码）' },
      { id: 'sec-6', label: '3.6 电容器（去耦/偏压/解码）' },
      { id: 'sec-7', label: '3.7 电感（磁芯/饱和/磁珠）' },
      { id: 'sec-8', label: '3.8 变压器（同名端/阻抗匹配）' },
      { id: 'sec-9', label: '3.9 熔断器和断路器（F/T/火线）' },
      { id: 'sec-10', label: '附：18种核心符号与封装映射' },
    ],
  },
  {
    id: 'ch04',
    part: '第一篇 · 理论与核心元件 (Ch.1–Ch.4)',
    code: 'CH 04',
    title: '第4章 半导体',
    shortTitle: '04 · 半导体 (4.1–4.6)',
    subtitle: 'PN 结、二极管四大电路、BJT/MOSFET/JFET/UJT/IGBT 晶体管、可控硅 SCR/TRIAC、TVS/MOV 瞬态抑制与 IC 封装辨认。',
    readTime: '28 分钟',
    sources: ['Scherz Ch.4.1-4.6', 'Electronics-Tutorials'],
    highlights: ['二极管与齐纳稳压', 'BJT/MOS/JFET/IGBT', 'SCR/TRIAC 调光', 'TVS/MOV 与 IC 封装'],
    sections: [
      { id: 'sec-1', label: '4.1 半导体技术（PN结与掺杂）' },
      { id: 'sec-2', label: '4.2 二极管（整流/齐纳/续流/特种）' },
      { id: 'sec-3', label: '4.3 晶体管（BJT/MOS/JFET/UJT/IGBT）' },
      { id: 'sec-4', label: '4.4 半导体晶闸管（SCR / TRIAC）' },
      { id: 'sec-5', label: '4.5 瞬态干扰抑制（TVS / MOV）' },
      { id: 'sec-6', label: '4.6 集成电路与封装（DIP/QFN/BGA）' },
    ],
  },

  /* ---------- 第二篇 · 光电、传感与实用技术 (Ch.5 - Ch.7) ---------- */
  {
    id: 'ch05',
    part: '第二篇 · 光电、传感与实用技术 (Ch.5–Ch.7)',
    code: 'CH 05',
    title: '第5章 光电子技术',
    shortTitle: '05 · 光电子技术 (5.1–5.10)',
    subtitle: '光子波长与带隙表、激光 APC 驱动、LED 限流禁直接并联、光敏工作模式、太阳能 MPP、过零光电可控硅 MOC3063 与光纤 NA。',
    readTime: '24 分钟',
    sources: ['Scherz Ch.5.1-5.10 光电子技术'],
    highlights: ['光子带隙与激光', 'LED限流并联禁忌', 'MOC3063过零隔离', '太阳能I-V与光纤'],
    sections: [
      { id: 'sec-1', label: '5.1–5.2 光子物理与传统灯具' },
      { id: 'sec-2', label: '5.3 LED 与激光二极管驱动' },
      { id: 'sec-3', label: '5.4–5.5 & 5.7 光敏探测三剑客' },
      { id: 'sec-4', label: '5.6 太阳能电池（I-V 与二极管）' },
      { id: 'sec-5', label: '5.8–5.9 光控硅 MOC3063 与光耦' },
      { id: 'sec-6', label: '5.10 光纤通信原理' },
    ],
  },
  {
    id: 'ch06',
    part: '第二篇 · 光电、传感与实用技术 (Ch.5–Ch.7)',
    code: 'CH 06',
    title: '第6章 传感器',
    shortTitle: '06 · 传感器 (6.1–6.7)',
    subtitle: '准确度/观察者效应/两点标定、NTC B 值/热电偶冷端补偿/PT100 三线制电桥、4 线触摸屏、超声、MEMS 倾角、MQ 气体、GM 管与 GPS。',
    readTime: '24 分钟',
    sources: ['Scherz Ch.6.1-6.7 传感器'],
    highlights: ['NTC B值与冷端补偿', 'PT100三线与电桥', '4线触屏与超声红外', 'MEMS倾角与GM管'],
    sections: [
      { id: 'sec-1', label: '6.1 一般原则（精度/观察者效应/校准）' },
      { id: 'sec-2', label: '6.2 温度传感（NTC/RTD/热电偶）与电桥' },
      { id: 'sec-3', label: '6.3 接近和触摸传感器' },
      { id: 'sec-4', label: '6.4 运动、力及压力检测装置' },
      { id: 'sec-5', label: '6.5–6.7 化学、辐射、霍尔与 GPS' },
    ],
  },
  {
    id: 'ch07',
    part: '第二篇 · 光电、传感与实用技术 (Ch.5–Ch.7)',
    code: 'CH 07',
    title: '第7章 实用电子技术',
    shortTitle: '07 · 实用电子技术 (7.1–7.5)',
    subtitle: '触电阈与高压电容放电、制图规范/面包板/PCB Gerber/焊接拆焊与装壳，万用表铁律、示波器 10X 探头、台式装备与 6 区块 MCU 拆图。',
    readTime: '26 分钟',
    sources: ['Scherz Ch.7.1-7.5', '嘉立创开源广场'],
    highlights: ['安全与高压放电', 'PCB制板/焊接/装壳', '示波器10X探头', '上电6步与6区块拆图'],
    sections: [
      { id: 'sec-1', label: '7.1 安全性（触电阈/电容放电/ESD）' },
      { id: 'sec-2', label: '7.2 设计电路（规范/PCB/焊接/装壳）' },
      { id: 'sec-3', label: '7.3 万用表（电压串联/在路坑）' },
      { id: 'sec-4', label: '7.4 示波器（10X探头/AC耦合/触发）' },
      { id: 'sec-5', label: '7.5 电子技术实验室与排障实战' },
    ],
  },

  /* ---------- 第三篇 · 运放、滤波、振荡与电源 (Ch.8 - Ch.11) ---------- */
  {
    id: 'ch08',
    part: '第三篇 · 运放、滤波、振荡与电源 (Ch.8–Ch.11)',
    code: 'CH 08',
    title: '第8章 运算放大器',
    shortTitle: '08 · 运算放大器 (8.1–8.18)',
    subtitle: '水流杠杆、同反相/加法/差分/积分微分家族、单电源虚拟地与偏置平衡电阻、频率补偿、施密特/窗口/LM3914，以及跨阻 TIA 与精密整流。',
    readTime: '28 分钟',
    sources: ['Scherz Ch.8.1-8.18 运算放大器'],
    highlights: ['加减积分与偏置平衡', '频率补偿与轨到轨', '施密特与窗口比较器', '跨阻TIA与精密整流'],
    sections: [
      { id: 'sec-1', label: '8.1–8.4 虚短虚断与负反馈电路家族' },
      { id: 'sec-2', label: '8.5–8.9 正反馈、特性与功率运放' },
      { id: 'sec-3', label: '8.10–8.11 偏置补偿与频率补偿' },
      { id: 'sec-4', label: '8.12–8.16 比较器、迟滞与窗口报警' },
      { id: 'sec-5', label: '8.17–8.18 仪表放大与 TIA/精密整流' },
    ],
  },
  {
    id: 'ch09',
    part: '第三篇 · 运放、滤波、振荡与电源 (Ch.8–Ch.11)',
    code: 'CH 09',
    title: '第9章 滤波器',
    shortTitle: '09 · 滤波器 (9.1–9.9)',
    subtitle: '巴特沃斯/切比雪夫/贝塞尔逼近、归一化无源 LC π 型低通查表法、RLC 带通与自举双 T 陷波、Sallen-Key/MFB 与 MAX291 开关电容滤波器。',
    readTime: '22 分钟',
    sources: ['Scherz Ch.9.1-9.9 滤波器'],
    highlights: ['巴特沃斯LC查表法', 'RLC带通与50Hz双T', 'Sallen-Key / MFB', 'MAX291开关电容'],
    sections: [
      { id: 'sec-1', label: '9.1–9.2 & 9.4 滤波器须知与逼近对比' },
      { id: 'sec-2', label: '9.3 & 9.5 无源低通/高通与归一化查表' },
      { id: 'sec-3', label: '9.6–9.7 无源带通 Q 值与双 T 陷波' },
      { id: 'sec-4', label: '9.8 有源滤波器（Sallen-Key / MFB）' },
      { id: 'sec-5', label: '9.9 集成开关电容滤波器电路' },
    ],
  },
  {
    id: 'ch10',
    part: '第三篇 · 运放、滤波、振荡与电源 (Ch.8–Ch.11)',
    code: 'CH 10',
    title: '第10章 振荡器和定时器',
    shortTitle: '10 · 振荡器和定时器 (10.1–10.7)',
    subtitle: '巴克豪森准则、74HC14 弛张振荡、NE555 单稳态与二极管 <50% PWM、CD4046 锁相环倍频、文氏电桥/考毕兹计算与皮尔斯晶振。',
    readTime: '22 分钟',
    sources: ['Scherz Ch.10.1-10.7 振荡器与定时器'],
    highlights: ['74HC14弛张与单稳态', '555二极管任意占空比', 'CD4046 PLL与文氏AGC', '考毕兹与22pF晶振'],
    sections: [
      { id: 'sec-1', label: '10.1 巴克豪森准则与 RC 弛张振荡器' },
      { id: 'sec-2', label: '10.2 555 定时器全引脚、单稳态与占空比' },
      { id: 'sec-3', label: '10.3 压控振荡器 VCO 与锁相环 PLL' },
      { id: 'sec-4', label: '10.4–10.5 文氏电桥与 LC 正弦波' },
      { id: 'sec-5', label: '10.6–10.7 晶体振荡与 MCU 时钟' },
    ],
  },
  {
    id: 'ch11',
    part: '第三篇 · 运放、滤波、振荡与电源 (Ch.8–Ch.11)',
    code: 'CH 11',
    title: '第11章 稳压器和电源',
    shortTitle: '11 · 稳压器和电源 (11.1–11.11)',
    subtitle: '78xx/79xx 双轨与 LM317 恒流源、倍压整流与 π 型纹波抑制、折返限流与 SCR 撬棒过压保护、Buck 电感与 ICL7660 电荷泵及 DIY 电源核查。',
    readTime: '24 分钟',
    sources: ['Scherz Ch.11.1-11.11 稳压器和电源'],
    highlights: ['LM317恒流与79xx陷阱', '220V全链与倍压整流', 'SCR撬棒与折返限流', 'Buck算电感与ICL7660'],
    sections: [
      { id: 'sec-1', label: '11.1–11.2 稳压 IC（双电源/恒流/LDO）' },
      { id: 'sec-2', label: '11.3–11.6 整流、倍压与波纹抑制' },
      { id: 'sec-3', label: '11.7 电源保护（限流/折返/SCR撬棒）' },
      { id: 'sec-4', label: '11.8–11.9 开关电源、离线反激与电荷泵' },
      { id: 'sec-5', label: '11.10–11.11 商品电源封装与自制制作' },
    ],
  },

  /* ---------- 第四篇 · 数字、微控制器、电机、音频与模块 (Ch.12 - Ch.16) ---------- */
  {
    id: 'ch12',
    part: '第四篇 · 数字、控制、电机与模块化 (Ch.12–Ch.16)',
    code: 'CH 12',
    title: '第12章 数字电路',
    shortTitle: '12 · 数字电路 (12.1–12.12)',
    subtitle: '逻辑门、74HC138、74LS/HC/HCT 互连、74HC595 时序、7490/74190 计数器分频、74HC245 三态总线、ADC/DAC、数码管/LCD 与存储。',
    readTime: '30 分钟',
    sources: ['Scherz Ch.12.1-12.12 数字电路', 'All About Circuits'],
    highlights: ['逻辑门与74HC595', '7490分频与三态总线', 'ADC/DAC量化与PWM', '数码管与HD44780 LCD'],
    sections: [
      { id: 'sec-1', label: '12.1–12.2 进制补码与逻辑门' },
      { id: 'sec-2', label: '12.3 组合器件（MUX / 74HC138）' },
      { id: 'sec-3', label: '12.4–12.5 逻辑系列、去耦与测试' },
      { id: 'sec-4', label: '12.6 & 12.8 时序触发与 74HC595' },
      { id: 'sec-5', label: '12.7 计数器 IC（异步与同步分频）' },
      { id: 'sec-6', label: '12.9 三态缓冲器、锁存器与收发器' },
      { id: 'sec-7', label: '12.10 模拟/数字接口（ADC/DAC）' },
      { id: 'sec-8', label: '12.11 显示器件（数码管与 LCD）' },
      { id: 'sec-9', label: '12.12 存储器件（SRAM/Flash）' },
    ],
  },
  {
    id: 'ch13',
    part: '第四篇 · 数字、控制、电机与模块化 (Ch.12–Ch.16)',
    code: 'CH 13',
    title: '第13章 微控制器',
    shortTitle: '13 · 微控制器 (13.1–13.5)',
    subtitle: 'MCU 内部架构全景、AVR/PIC/32位/DSP、Arduino 全引脚复用冲突与脱板 5 件套、五大串行总线及按键/ADC 源阻/MOS 驱动大功率接口。',
    readTime: '24 分钟',
    sources: ['Scherz Ch.13.1-13.5 微控制器'],
    highlights: ['MCU内部架构全景', 'Arduino全引脚与脱板', 'UART/SPI/I²C/485/CAN', 'ADC源阻与MOS三件套'],
    sections: [
      { id: 'sec-1', label: '13.1–13.2 MCU 内部架构与家族对比' },
      { id: 'sec-2', label: '13.3–13.4 Arduino 引脚与脱板最小系统' },
      { id: 'sec-3', label: '13.5 通信总线 UART/SPI/I²C/485/CAN' },
      { id: 'sec-4', label: '13.5 按键、模拟输入与大功率外设接口' },
    ],
  },
  {
    id: 'ch14',
    part: '第四篇 · 数字、控制、电机与模块化 (Ch.12–Ch.16)',
    code: 'CH 14',
    title: '第14章 电机',
    shortTitle: '14 · 电机 (14.1–14.9)',
    subtitle: '直流反电动势与堵转电流、交互式 H 桥与刹车死区、RC 舵机闭环、步进波驱/整步/半步时序、恒流斩波微步频率计算与 6 线盲测辨认。',
    readTime: '22 分钟',
    sources: ['Scherz Ch.14.1-14.9 电机'],
    highlights: ['反电动势与堵转危险区', 'H桥刹车与死区防直通', '波驱/整步/半步时序', '斩波微步与6线盲测'],
    sections: [
      { id: 'sec-1', label: '14.1–14.3 直流电机反电动势、PWM 与 H 桥' },
      { id: 'sec-2', label: '14.4 RC 舵机（闭环与 50Hz 脉宽）' },
      { id: 'sec-3', label: '14.5–14.7 步进电机分类与励磁时序' },
      { id: 'sec-4', label: '14.8–14.9 斩波微步与线圈识别' },
    ],
  },
  {
    id: 'ch15',
    part: '第四篇 · 数字、控制、电机与模块化 (Ch.12–Ch.16)',
    code: 'CH 15',
    title: '第15章 音频电子',
    shortTitle: '15 · 音频电子 (15.1–15.12)',
    subtitle: 'dB SPL 平方反比、驻极体高通偏置与三大极坐标指向性、降 50Hz 交流嗡声五大招、电压桥接匹配、一二阶 LC 分频器与 LM386 完整电路。',
    readTime: '22 分钟',
    sources: ['Scherz Ch.15.1-15.12 音频电子'],
    highlights: ['平方反比与麦克风极坐标', '驻极体高通与降嗡声', '电压桥接Zin≥10Zout', 'LM386与二阶LC分频'],
    sections: [
      { id: 'sec-1', label: '15.1 声学基础（dB SPL 与平方反比）' },
      { id: 'sec-2', label: '15.2–15.3 麦克风偏置与指向性' },
      { id: 'sec-3', label: '15.4–15.7 功放、降嗡声与阻抗桥接' },
      { id: 'sec-4', label: '15.8–15.9 扬声器与分频网络' },
      { id: 'sec-5', label: '15.10–15.12 LM386 与音调/电平表' },
    ],
  },
  {
    id: 'ch16',
    part: '第四篇 · 数字、控制、电机与模块化 (Ch.12–Ch.16)',
    code: 'CH 16',
    title: '第16章 模块化电子',
    shortTitle: '16 · 模块化电子 (16.1–16.4)',
    subtitle: '黄金专用 IC 速查表、裸芯片→Breakout→射频天线与 2A 脉冲大电容集成、Qwiic/Grove 生态多上拉陷阱及开源硬件许可复用规范。',
    readTime: '18 分钟',
    sources: ['Scherz Ch.16.1-16.4 模块化电子'],
    highlights: ['黄金专用IC速查表', '射频天线下禁铺铜与2A储能', 'Qwiic多上拉割线陷阱', 'CC BY-SA / CERN开源协议'],
    sections: [
      { id: 'sec-1', label: '16.1 先找现成专用 IC（附黄金选型表）' },
      { id: 'sec-2', label: '16.2 Breakout 分线板与射频/音频模块' },
      { id: 'sec-3', label: '16.3 即插即用原型（Gadgeteer / Qwiic）' },
      { id: 'sec-4', label: '16.4 开源硬件许可与原理图复用' },
    ],
  },

  /* ---------- 原书附录 (Appendix A - C) ---------- */
  {
    id: 'appendix-a',
    part: '原书附录 (Appendix A–C)',
    code: 'APP A',
    title: '附录 A · 电力配电与家庭布线',
    shortTitle: '附录 A · 电力配电与家庭布线',
    subtitle: '高压输电降损实算、三相 120° 星形 220V/380V 与三角形接法、家用线径与空开表、零地分离铁律、RCD/GFCI 30mA 漏保及各国插头制式。',
    readTime: '16 分钟',
    sources: ['Scherz Appendix A'],
    highlights: ['高压降损与三相Y/Δ 380V', '家装铜线截面积与空开', '零地分离与RCD/AFCI', '各国市电跨国制式'],
    sections: [
      { id: 'sec-1', label: 'A.1 电网高压输电与中美入户制式' },
      { id: 'sec-2', label: 'A.2 三相交流电（Wye 星形 vs Delta）' },
      { id: 'sec-3', label: 'A.3 配电箱、线径载流、双控与漏保' },
      { id: 'sec-4', label: 'A.4 世界各国电压与插头标准' },
    ],
  },
  {
    id: 'appendix-b',
    part: '原书附录 (Appendix A–C)',
    code: 'APP B',
    title: '附录 B · 误差分析',
    shortTitle: '附录 B · 误差分析',
    subtitle: '误差来源三大分类、有效数字修约、多次采样标准差与高斯正态 3σ 分布、最坏 Worst-Case vs RSS 误差传递公式与 4 道实战算例。',
    readTime: '14 分钟',
    sources: ['Scherz Appendix B'],
    highlights: ['有效数字与系统/随机误差', 'Worst-Case vs RSS 方和根', '高斯±3σ与功率容差'],
    sections: [
      { id: 'sec-1', label: 'B.1 误差三大来源、有效数字与误差度量' },
      { id: 'sec-2', label: 'B.2 统计正态分布与传递公式（Worst-Case vs RSS）' },
      { id: 'sec-3', label: 'B.3 实战算例：分压、功耗与批量样本检测' },
    ],
  },
  {
    id: 'appendix-c',
    part: '原书附录 (Appendix A–C)',
    code: 'APP C',
    title: '附录 C · 常用事实与公式速查',
    shortTitle: '附录 C · 常用事实与公式速查',
    subtitle: '全书 1:1 工程师桌边速查手册：16 个希腊字母含义、SI f–T 词头与常数、代数指数三角与复数欧拉相量、电路微积分表、全书 16 章公式与 E12 数列！',
    readTime: '14 分钟',
    sources: ['Scherz Appendix C'],
    highlights: ['16个希腊字母含义', 'SI f–T词头与欧拉相量', '电路导数积分对照表', '16章公式与E12阻值'],
    sections: [
      { id: 'sec-1', label: 'C.1–C.2 希腊字母、SI 词头与常数' },
      { id: 'sec-2', label: 'C.3–C.7 代数、指数对数、三角与复数' },
      { id: 'sec-3', label: 'C.8–C.9 电子学高频微积分对照表' },
      { id: 'sec-4', label: 'C.10 全书 16 章公式与 E12 阻值总表' },
    ],
  },

  /* ---------- 实战延伸专题 ---------- */
  {
    id: 'digital-pitfalls',
    part: '实战延伸 · 高频坑与 EDA 研发',
    code: 'SPEC 01',
    title: '数字接口底层物理、电平容限与四大「致命坑」',
    shortTitle: '专题 01 · 数字接口四大坑',
    subtitle: 'TTL/CMOS 电平噪声容限、三态门，以及推挽短接、开漏 I²C 上拉、悬空与 5V 烧 3.3V 深度图解。',
    readTime: '22 分钟',
    sources: ['Scherz 12.4-12.9', 'Ch.2.10 & 2.16', 'NXP AN10441'],
    highlights: ['VIH/VIL噪声容限图', '双输出短接内部流向', '开漏与I²C上拉实验', 'ESD二极管倒灌烧片'],
    sections: [
      { id: 'sec-1', label: '8.1 逻辑家族电平、拉灌电流与扇出' },
      { id: 'sec-2', label: '8.2 四大数字坑交互实验室' },
      { id: 'sec-3', label: '8.3 I²C 上拉范围推导与 BSS138 转换' },
      { id: 'sec-4', label: '8.4 排雷速查与 FAQ' },
    ],
  },
  {
    id: 'eda-bridge',
    part: '实战延伸 · 高频坑与 EDA 研发',
    code: 'SPEC 02',
    title: 'EDA 用户痛点、软件架构、15 题自测与资源宝库',
    shortTitle: '专题 02 · EDA痛点与15题自测',
    subtitle: '把 16 章电路知识转化成软件生产力：四大 EDA 痛点、5 层架构、Mini-ERC 沙盒、15 题全书自测与网站宝库。',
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
    id: 's-ch01',
    title: '第1章 电子学简介与真实电路→原理图→PCB 三维映射',
    category: 'CH 01 · 电子学简介',
    route: 'ch01',
    keywords: '电子学简介 信号链 ADC LSB 模拟 数字 原理图 封装 PCB 读图4步法 学习路线',
    summary: '建立电子系统全局观，交互切换同一电路的物理实物、原理图符号与 PCB 焊盘视图。',
  },
  {
    id: 's-ch02',
    title: '第2章 基本理论：欧姆/分压/KVL、仪表加载、复阻抗、傅里叶与 SPICE',
    category: 'CH 02 · 基本理论',
    route: 'ch02',
    keywords: '欧姆定律 分压 塌陷 漂移速度 电阻率 仪表加载 KVL KCL 戴维南 诺顿 热阻 AWG 接地 RMS 电力网 复阻抗 相量 谐振 dB 傅里叶 方波 SPICE 网表',
    summary: '全书 2.1–2.37 完整理论核心：直交流公式推导、仪表加载误差、复阻抗模与相角、傅里叶方波与 SPICE 节点矩阵。',
  },
  {
    id: 's-ch03',
    title: '第3章 基本电子电路元件：线缆/VSWR、电池、开关继电器、阻容感、变压器与保险丝',
    category: 'CH 03 · 基本元件',
    route: 'ch03',
    keywords: '导线 线规 连接器 同轴 VSWR 电池 C倍率 内阻 开关 SPDT DPDT 继电器 续流 阻容吸收 电阻 电位器 对数 电容 ESL 偏压 色环 电感 Isat 磁珠 变压器 同名端 隔离 保险丝 慢熔 PPTC 符号 封装',
    summary: '全书 3.1–3.9 元件选型与交互式色环贴片解码器、18 种原理图符号百科及封装错位警示。',
  },
  {
    id: 's-ch04',
    title: '第4章 半导体：二极管、BJT/MOS/JFET/UJT/IGBT、可控硅、TVS 与 IC 封装',
    category: 'CH 04 · 半导体',
    route: 'ch04',
    keywords: 'PN结 整流 齐纳 续流 变容二极管 PIN BJT MOSFET P-MOS 高边 JFET UJT IGBT SCR TRIAC TVS MOV IC 封装 QFN BGA',
    summary: '覆盖 4.1–4.6：二极管五大用途、BJT 饱和与高边 P-MOS、JFET 自偏置/UJT 振荡、IGBT、可控硅与瞬态抑制。',
  },
  {
    id: 's-ch05',
    title: '第5章 光电子技术：LED 限流禁并联、光敏探测、太阳能电池、PC817 光耦与光纤',
    category: 'CH 05 · 光电子',
    route: 'ch05',
    keywords: '光子 波长 带隙 激光 APC LED 并联禁忌 光敏电阻 光伏 光导 LDR 光电二极管 太阳能 MPP 旁路 阻塞二极管 PC817 CTR 6N137 MOC3063 过零 Snubber 光纤 数值孔径 NA',
    summary: '覆盖 5.1–5.10：LED 限流公式、太阳能 I-V 曲线与防反充二极管、PC817 强弱电隔离与光纤全反射。',
  },
  {
    id: 's-ch06',
    title: '第6章 传感器：精度与观察者效应、惠斯通电桥、触摸超声、PIR/编码器/气体与 GPS',
    category: 'CH 06 · 传感器',
    route: 'ch06',
    keywords: '准确度 精密度 观察者效应 两点校准 NTC B值 Steinhart-Hart PT100 三线制 热电偶 冷端补偿 CJC 惠斯通电桥 电阻触摸 超声波 红外 Sharp MEMS 倾角 PIR 编码器 格雷码 压电 10MΩ MQ-4 盖革 霍尔 GPS',
    summary: '覆盖 6.1–6.7：交互式惠斯通电桥实验与各类传感器上拉/偏置/泄放接法全览。',
  },
  {
    id: 's-ch07',
    title: '第7章 实用电子技术：安全放电、PCB 制作焊接、万用表/示波器 10X 与 6 区块拆图',
    category: 'CH 07 · 实用技术',
    route: 'ch07',
    keywords: '安全 触电 电容放电 ESD 面包板 洞洞板 绕线 PCB Gerber 焊接 虚焊 吸锡带 散热 万用表 示波器 10X 探头 补偿 逻辑分析仪 LCR 上电 6步法 拆图 嘉立创',
    summary: '覆盖 7.1–7.5：实验室安规与器材表、面包板→PCB→焊接→装壳全套规程、上电 6 步排障及 MCU 原理图拆解。',
  },
  {
    id: 's-ch08',
    title: '第8章 运算放大器：虚短虚断、偏置/频率补偿、施密特迟滞、窗口比较器与 LM3914',
    category: 'CH 08 · 运算放大器',
    route: 'ch08',
    keywords: '运放 虚短 虚断 加法器 差分 积分器 微分器 虚拟地 正反馈 功率运放 失调 偏置电流 平衡电阻 频率补偿 相位裕度 GBW 压摆率 比较器 LM393 施密特 迟滞 窗口比较器 LM3914 仪表放大器 精密整流 跨阻 TIA',
    summary: '覆盖 8.1–8.18：运放正反相、非理想误差与频率补偿，窗口比较器安全区间计算与精密应用。',
  },
  {
    id: 's-ch09',
    title: '第9章 滤波器：无源 RC/LC 高低通、50Hz 双 T 陷波器、Sallen-Key 与开关电容 IC',
    category: 'CH 09 · 滤波器',
    route: 'ch09',
    keywords: '低通 高通 带通 带阻 陷波 Twin-T 双T 自举 50Hz 巴特沃斯查表 归一化 切比雪夫 贝塞尔 Sallen-Key MFB 开关电容 MF10 MAX291',
    summary: '覆盖 9.1–9.9：1 阶无源阻抗校核、50Hz 工频双 T 陷波器手算、1kHz 二阶巴特沃斯及开关电容滤波。',
  },
  {
    id: 's-ch10',
    title: '第10章 振荡器和定时器：74HC14 弛张、NE555、VCO/PLL、文氏/LC 正弦与皮尔斯晶振',
    category: 'CH 10 · 振荡与定时器',
    route: 'ch10',
    keywords: '巴克豪森 74HC14 弛张 555 定时器 单稳态 占空比 二极管 PWM VCO CD4046 锁相环 PLL 文氏电桥 AGC 哈特莱 考毕兹 Colpitts 克拉泼 晶振 22pF 负载电容 有源晶振 陶瓷谐振器',
    summary: '覆盖 10.1–10.7：交互式 555 方波实验室、74HC14 弛张振荡、哈特莱 vs 考毕兹及 22pF 晶振计算。',
  },
  {
    id: 's-ch11',
    title: '第11章 稳压器和电源：78xx/LM317/LDO、整流滤波、折返/撬棒保护与开关/电荷泵',
    category: 'CH 11 · 稳压与电源',
    route: 'ch11',
    keywords: '7805 79xx LM317 恒流源 LDO 结温 纹波 整流桥 倍压 折返限流 Foldback 撬棒保护 Crowbar Buck 电感选型 Boost Buck-Boost 电荷泵 ICL7660 自举 ATX',
    summary: '覆盖 11.1–11.11：交互式 LDO 散热算例、220V→5V 全链设计、SCR 撬棒保护及开关稳压拓扑。',
  },
  {
    id: 's-ch12',
    title: '第12章 数字电路：逻辑门/系列互连、74HC595/计数器/三态总线、ADC/DAC、LCD 与存储',
    category: 'CH 12 · 数字电路',
    route: 'ch12',
    keywords: '逻辑门 74HC138 74LS 74HC 74HCT 逻辑笔 触发器 74HC595 计数器 7490 7492 7493 74190 三态 74HC245 74HC573 ADC 量化 R-2R DAC 数码管 共阳 共阴 HD44780 LCD SRAM Flash EEPROM',
    summary: '覆盖 12.1–12.12：布尔交互实验室、逻辑电平混搭规则、分频计数器、三态总线、数码管动态扫描与 1602 LCD。',
  },
  {
    id: 's-ch13',
    title: '第13章 微控制器：ATtiny85/PIC、Arduino 脱板、五大总线与按键防鬼键',
    category: 'CH 13 · 微控制器',
    route: 'ch13',
    keywords: 'MCU 内部架构 ATtiny85 PIC 哈佛 DSP Bootloader Arduino 引脚复用 脱板 ICSP 端口总电流 UART SPI I2C RS485 CAN 120Ω 按键消抖 ADC源阻 MOSFET 续流 ULN2003 矩阵 防鬼键 BAT54S MAX7219',
    summary: '覆盖 13.1–13.5：ATtiny85 RESET 铁律、ATmega328P 脱板最小系统、板内板外五大总线与端口钳位保护。',
  },
  {
    id: 's-ch14',
    title: '第14章 电机：直流 PWM、H 桥交互、L298N vs MOSFET、舵机与 6 线步进线圈盲测',
    category: 'CH 14 · 电机控制',
    route: 'ch14',
    keywords: '直流电机 反电动势 Back-EMF 堵转 20kHz PWM H桥 死区 刹车 L298N TB6612 TMC2209 舵机 步进电机 波驱 整步 半步 恒流斩波 Vref STEP DIR 万用表 6线 中心抽头',
    summary: '覆盖 14.1–14.9：交互式 H 桥电机实验室、MOSFET 省热对比、50Hz 舵机与 6 线步进绕组万用表测量。',
  },
  {
    id: 's-ch15',
    title: '第15章 音频电子：dB SPL、驻极体偏置、混音与电压桥接、LM386 与扬声器分频',
    category: 'CH 15 · 音频电子',
    route: 'ch15',
    keywords: '声音 dB SPL 平方反比 等响 驻极体 麦克风 幻象 指向性 心形 功放 A类 B类 D类 PAM8403 混音器 电压桥接 扬声器 声短路 2kHz 二阶分频器 LM386 Zobel Baxandall 蜂鸣器 哼声',
    summary: '覆盖 15.1–15.12：听觉对数、驻极体 2.2kΩ 偏置、音频桥接阻抗法则、高通分频器与 LM386 防啸叫。',
  },
  {
    id: 's-ch16',
    title: '第16章 模块化电子：专用 IC、Breakout、射频模块、即插即用与开源硬件',
    category: 'CH 16 · 模块化电子',
    route: 'ch16',
    keywords: 'Octopart 立创 专用IC TP4056 HX711 DS3231 CH340C Breakout 433MHz 蓝牙 XBee GSM 4G 2A 脉冲电容 天线禁铺铜 Gadgeteer Qwiic I2C上拉并联 Grove 开源硬件 CERN CC BY-SA',
    summary: '覆盖 16.1–16.4：先查专用 IC 再选 Breakout/模块、无线模块必须直接买的原因及开源硬件原理图规范。',
  },
  {
    id: 's-app-a',
    title: '附录 A · 电力配电与家庭布线：中美电网、L/N/PE 色标与 GFCI/RCD 漏电保护',
    category: 'APPENDIX A · 配电与安全',
    route: 'appendix-a',
    keywords: '配电 高压输电 三相电 星形 Wye 三角形 Delta 380V 220V 120V 240V 火线 零线 地线 线径 空开 零地分离 左零右火 GFCI RCD AFCI 漏电保护 30mA 双控 各国插头',
    summary: '看懂电网升压降损、家庭三线国标与插座零地禁忌，以及 RCD 差动磁环如何在 30mA 漏电时跳闸救命。',
  },
  {
    id: 's-app-b',
    title: '附录 B · 误差分析：绝对/相对误差、最坏情况误差传递与电阻容差算例',
    category: 'APPENDIX B · 误差分析',
    route: 'appendix-b',
    keywords: '误差分析 有效数字 修约 绝对误差 相对误差 系统误差 随机误差 高斯分布 正态 标准差 误差传递 Worst-Case RSS 容差 5% 1% 功率误差',
    summary: '掌握加减传绝对、乘除传相对、幂次乘指数的工程误差法则，避免电阻容差让分压翻车。',
  },
  {
    id: 's-app-c',
    title: '附录 C · 常用事实与公式速查：SI 词头、物理常数与全书核心公式卡',
    category: 'APPENDIX C · 公式速查',
    route: 'appendix-c',
    keywords: '公式 速查 希腊字母 α β Ω τ ω SI 词头 MEG 物理常数 光速 声速 欧拉公式 复数 极坐标 微积分 导数 积分 欧姆 热阻 复阻抗 555 晶振 ADC I2C E12 色环',
    summary: '一页式全书公式与常数手册，随时 Ctrl+K 直达查阅。',
  },
  {
    id: 's-pitfalls',
    title: '专题 01 · 数字接口四大致命坑：双输出短接、I²C 上拉、悬空、5V 直连 3.3V IO',
    category: 'SPEC 01 · 数字接口坑',
    route: 'digital-pitfalls',
    keywords: '双输出短接 推挽 开漏 Open-Drain I2C 上拉 4.7k 电源悬空 输入悬空 5V 3.3V ESD 二极管 BSS138 电平转换',
    summary: '交互剖开推挽与开漏内部开关管及 ESD 钳位二极管，彻底看懂这四大工程灾难的底层物理。',
  },
  {
    id: 's-eda-bridge',
    title: '专题 02 · EDA 痛点调研、5 层软件架构、Mini-ERC 沙盒与 15 题全书自测',
    category: 'SPEC 02 · EDA 与自测',
    route: 'eda-bridge',
    keywords: 'Altium KiCad 嘉立创EDA OrCAD Git Diff ERC 沙盒 架构 15题自测 Falstad SparkFun eetree MVP',
    summary: '用扎实的电路内功审视主流 EDA 痛点与 5 层软件架构，完成 15 题综合检验并收藏精华网站。',
  },
];
