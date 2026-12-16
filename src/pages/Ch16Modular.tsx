import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { BreakoutVsModuleSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch16Modular: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 16 · 模块化电子（Scherz 16.1–16.4）"
        title="第16章 模块化电子：专用 IC 速查、Breakout 分线板、射频天线/供电坑、即插即用与开源硬件"
        subtitle="1:1 对齐第 16 章全部 4 节：学会“先查专用芯片、原型上模块、量产才精简整合”的成熟工程思维，掌握射频模块天线下禁铺铜与 2A 脉冲大电容供电铁律、Grove/Qwiic 标准与开源硬件许可复用原则。"
        sources={['Scherz Ch.16.1–16.4 模块化电子']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '16.1 先找现成专用 IC（附黄金选型表）' },
          { id: 'sec-2', label: '16.2 Breakout 分线板与射频/音频模块' },
          { id: 'sec-3', label: '16.3 即插即用原型（Gadgeteer / Qwiic）' },
          { id: 'sec-4', label: '16.4 开源硬件许可与原理图复用' },
        ]}
      />

      {/* 16.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.1 先找有没有现成专用 IC（There&apos;s an IC for It · Scherz 16.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          经验老道的硬件工程师在画原理图前绝不从零用几十颗分立三极管硬堆“充放电控制、高精度称重放大或静音步进细分”——第一反应是在元器件数据库（书中推荐 <strong>Octopart</strong>，国内常用<strong>立创商城 / DigiKey</strong>）搜索专用集成电路（ASIC/ASSP）。下面这份实战“黄金专用芯片速查表”能为你省下大量研发时间：
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">硬件任务需求</th>
                <th className="py-1.5 pr-3">黄金常用专用 IC</th>
                <th className="py-1.5">为什么不建议自己分立搭建？</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['单节锂电池安全充电', 'TP4056 / MCP73831', '单芯片自动完成涓流预充→恒流→4.20V 恒压截止，靠 1 颗电阻设定充电电流'],
                ['电子秤应变片全桥采样', 'HX711 / ADS1232', '集成超低噪 128× 可编程增益放大 + 24 位 Σ-Δ ADC，直出数字码免调零'],
                ['掉电高精度走时时钟', 'DS3231 / PCF8563', 'DS3231 甚至内置温补晶振！精度高达 ±2ppm（年误差不到 1 分钟）'],
                ['多位数码管 / 点阵驱动', 'MAX7219 / TM1637', '自动高速动态扫描 + 内置恒流 + BCD 译码，省掉 16 个 GPIO 和十几个三极管'],
                ['USB 转单片机串口调试', 'CH340C / CP2102', 'CH340C 连外部 12MHz 晶振都省了！插电脑直接变 COM 口，支持一键下载'],
                ['3.3V/5V 大电流开关降压', 'MP1584 / TPS5430', '集成高频 MOS 管与保护电路，90%+ 效率凉快降压'],
              ].map(([task, ic, why]) => (
                <tr key={task} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{task}</td>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{ic}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 16.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.2 Breakout 转接板与射频/音频功能模块集成铁律（Scherz 16.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>Breakout 转接板</strong>只是把极难手工焊接的 QFN/BGA 微型贴片芯片加上去耦电容引成 <code>2.54mm</code> 标准排针；而<strong>功能模块（Module）</strong>已集成稳压、晶振、金属屏蔽罩与板载天线。尤其是射频无线模块（Wi-Fi / 蓝牙 / LoRa / 4G），高频微带线与 50Ω 天线匹配极为苛刻且无线电认证（FCC/CE/SRRC）动辄数万元，<strong>小批量或首版产品直接贴认证成品模块</strong>是压倒性的正确选择！
        </p>

        <BreakoutVsModuleSvg />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见现成无线 / 音频功能模块对照表与原理图/PCB 集成避坑（Scherz 16.2）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">模块种类</th>
                <th className="py-1.5 pr-3">通信与电平特性</th>
                <th className="py-1.5 pr-3">典型距离 / 能力</th>
                <th className="py-1.5">集成硬件坑点必查</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['433 / 315 MHz 射频', '单向发送→接收对模块，2–8 kbps', '开阔地约 90m（室内缩短）', '极便宜但无纠错无回传；需双向通信请改收发一体模组 (如 CC1101 / SX1278 LoRa)'],
                ['蓝牙 / BLE (HC-05/nRF)', '模块芯片 3.3V；部分带底板兼容 5V', '10–50m 直连手机 APP', '裸 3.3V 模块接 5V MCU 务必补电平转换；主板 PCB 天线下方必须四层全挖空禁铺铜！'],
                ['Wi-Fi / Zigbee (ESP/XBee)', 'UART / AT / SPI / 透明串口组网', '穿墙百米至公里级', 'ESP32/Wi-Fi 发射瞬间可达 400–500mA 脉冲，供电线务必加 ≥100µF 低 ESR 电容防复位！'],
                ['GSM / 4G 蜂窝模组', 'AT 指令串口 + SIM 卡座', '全球广域联网发短信/传数据', '发射时隙突发脉冲电流高达 2A！必须紧贴电源脚并 470–1000µF 储能大电容'],
                ['MP3/D 类音频模块 (DFPlayer/PAM)', '串口控制播 SD 卡音频 / 2×3W 功放', '直接推动 4–8Ω 喇叭', '注意模拟/功放与数字串口共地引起的 50/60Hz 嗡声与开关啸叫'],
              ].map(([m, c, d, tip]) => (
                <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{m}</td>
                  <td className="py-2 pr-3 font-mono-tech">{c}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="16.1"
          title="给 4G / GSM 无线模块算“发射瞬间 2A 脉冲储能电容”，别让一发短信就重启！（Scherz 16.2.1）"
          problem="某 4G/GSM 模块平时待机只吃 20mA，但每帧发射持续 Δt = 577µs 时突发吸取 I = 2.0A 大电流。假设主电源路径稍远瞬间来不及供足电流，要求本地电压跌落绝对不能超过 ΔV = 0.25V，算本地储能电容最小需要多大？（公式 C ≥ I · Δt / ΔV）"
          steps={[
            '代入突发脉宽公式：C ≥ (2.0 A × 577×10⁻⁶ s) ÷ 0.25 V ≈ 0.004616 F ≈ 4616 µF（实际电源同时也能分担约 60%–70% 稳态电流！）。',
            '工程折算：电源路径分担 1A，电容补足瞬时 1A 缺口：C ≥ (1.0 × 577µs) ÷ 0.25V ≈ 2300 µF ⇒ 这正是所有正规 4G/GSM 模块参考原理图在 VBAT 引脚紧贴并联“470µF 低 ESR 钽电容 + 1000µF 电解电容 + 100nF + 33pF（滤射频）”的原因！',
          ]}
          takeaway="贴片小电容 10µF 扛不住射频模块的毫安级长发射突发脉冲；没摆大储能电容的 GSM/4G 板一联网注定掉电重启！"
        />
      </section>

      {/* 16.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.3 即插即用原型生态与并联上拉陷阱（Scherz 16.3）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">即插即用生态</th>
                <th className="py-1.5 pr-3">硬件接口标准</th>
                <th className="py-1.5">特点与“模块转自主集成 PCB”四步路</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['.NET Gadgeteer (书中代表)', '10 针扁平 IDC 排线，按字母标注功能端口', '在图形化界面连线即可生成 C# 驱动框架，早期面向对象硬件原型代表'],
                ['SparkFun Qwiic / STEMMA QT', '统一 4 针 JST-SH 1mm（GND / 3.3V / SDA / SCL）', '全部统一 3.3V I²C，像糖葫芦一样菊花链无限串接（注意每块都带 10kΩ 上拉！过多串联必割断！）'],
                ['Seeed Grove / MikroBUS', '4 针 2mm 防反插锁扣座 / 16 针标准化模块槽', '防呆防插反最适合教学验证；验证跑通后直接把各模块公开原理图合并进一块主控 PCB 降本 80%！'],
              ].map(([eco, bus, feat]) => (
                <tr key={eco} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{eco}</td>
                  <td className="py-2 pr-3 font-mono-tech">{bus}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{feat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="16.2"
          title="Qwiic 菊花链串了 6 个现成传感器模块，为什么 I²C 突然卡死拉不动低电平？"
          problem="每个商用 I²C 传感器 Breakout 板出厂都在 SDA 和 SCL 上焊了 10kΩ 上拉电阻（+3.3V 供电）。当你用 Qwiic 线像糖葫芦一样一次串接 6 个模块且加上主控板自带 4.7kΩ 上拉时，总线等效上拉电阻降到了多少？3.3V GPIO 还能轻易拉低到 GND 吗？"
          steps={[
            '所有上拉电阻处于“并联”状态：6 颗 10kΩ 并联 = 10k ÷ 6 ≈ 1.67 kΩ！再并上主控板 4.7kΩ：1 / (1/1.67 + 1/4.7) ≈ 1.23 kΩ！',
            '灌电流校验：3.3V ÷ 1.23kΩ ≈ 2.68 mA（接近某些低功耗 I²C 传感器的 3mA 极限灌电流，可能拉不到 <0.4V 导致 ACK 失败！）。如果再多串到 10 个模块并联直接超标！',
            '标准解法：用美工刀刮断其中 4 个模块背面的“I2C PU 上拉跳线焊盘（Cut Trace）”，全总线只保留主控端或最远端 1–2 组上拉即可！',
          ]}
          takeaway="成品模块化最隐蔽的坑就是“每个模块都自带上拉电阻”，串接超过 3 个模块时务必检查并割断多余板载上拉！"
        />
      </section>

      {/* 16.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.4 开源硬件许可协议与原理图安全复用清单（Scherz 16.4）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">开源硬件协议</th>
                <th className="py-1.5 pr-3">传染性与商业约束</th>
                <th className="py-1.5">常见项目与商用注意事项</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['CC BY-SA 4.0（知识共享署名-相同方式共享）', '强传染性：改动后必须继续以相同协议开源衍生图纸并署名原作者', 'Arduino、SparkFun、Adafruit 绝大部分 Breakout 原理图采用此协议'],
                ['CERN OHL / TAPR OHL', '专为硬件电路图纸与物理制板设计的开源硬件许可证', 'KiCad 社区、OpenEEG 等专业仪器硬件项目常见，清晰界定制造权与署名权'],
                ['MIT / BSD（弱限制开源）', '几乎无限制：只需保留版权声明即可闭源集成进商业产品', '各类硬件底层驱动代码库、参考最小系统模板'],
              ].map(([lic, rule, use]) => (
                <tr key={lic} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{lic}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{rule}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BookCallout source="Scherz 16.4 · 模块化原理图集成四步核对清单">
          <p>
            自己在主板原理图里直接贴装或调用现成模块时，必查四项：① <strong>排针脚序与正反视角镜像</strong>（从 PCB 顶层还是底层插入？）；② <strong>IO 电压域匹配</strong>（3.3V 模块禁止接 5V MCU 直连）；③ <strong>峰值瞬态供电与天线下方禁铺铜区</strong>；④ <strong>供应链可替代性</strong>（若某核心 IC 已停产缺货，在方案定型阶段立刻换型！）。
          </p>
        </BookCallout>
      </section>

      <FaqList
        items={[
          {
            q: '做商业小批量产品，用现成 Wi-Fi/蓝牙/4G 模块好，还是自己拿裸芯片直接画射频 PCB 好？',
            a: '除非年销量几万片以上且配备专职射频天线工程师与频谱仪，否则 99% 情况直接贴现成认证模组（如 ESP32-WROOM、蓝牙模块）最划算——既免了天线的 50Ω 匹配调参，又自带了无线电型号核准与 FCC/CE 认证！',
          },
          {
            q: '把淘宝买的 Breakout 模块当成子元件画进自己主板的原理图和 PCB，最容易出什么低级错误？',
            a: '排针“正面看”还是“底面透视焊盘”搞反镜像了！以及忘了核对 2.54mm 两排针之间的物理孔距（例如同叫 ESP32 30 脚开发板却有 0.9" 窄版和 1.0" 宽版！）。',
          },
          {
            q: '怎么判断一个开源硬件原理图我能不能改改直接拿去商业量产卖钱？',
            a: '看仓库 LICENSE 文件：如果是 MIT / Apache / CC BY（无 SA），保留原作署名即可合法商用或闭源销售；如果是 CC BY-SA 或 CERN-OHL-S 强相同共享，商业售卖可以，但必须把你修改后的新原理图/PCB 也同样开源给买家！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          支持“模块化子图、射频天线 Keep-out 禁铺铜区检查、多模块 I²C 并联上拉估算与跨板排针镜像预览”，是新一代原理图与 EDA 工具极具差异化的实用特性。
        </p>
      </DevInsightCallout>
    </div>
  );
};
