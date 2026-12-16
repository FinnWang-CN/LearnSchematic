import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList } from '../components/TextbookWidgets';

export const Ch16Modular: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 16 · 模块化电子（Scherz 16.1–16.4）"
        title="第16章 模块化电子：专用 IC、Breakout 转接板、即插即用与开源硬件"
        subtitle="1:1 对齐第 16 章全部 4 节：学会“先查专用芯片再上模块最后才自己分立搭”的工程偷懒艺术，看懂无线射频模块化原因、Grove/Qwiic 防反插标准与开源硬件复用规则。"
        sources={['Scherz Ch.16.1–16.4 模块化电子']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '16.1 先找现成专用 IC（别重复造轮子）' },
          { id: 'sec-2', label: '16.2 Breakout 板与射频/音频模块' },
          { id: 'sec-3', label: '16.3 即插即用原型（Gadgeteer / Qwiic）' },
          { id: 'sec-4', label: '16.4 开源硬件与原理图模块画法' },
        ]}
      />

      {/* 16.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.1 先找有没有现成专用 IC（There&apos;s an IC for It · Scherz 16.1）
        </h2>
        <div className="technical-card p-4 text-xs leading-relaxed space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
          <p>
            经验老道的硬件工程师遇到“锂电充放电管理、电量计、步进静音驱动、电子秤 24 位放大、电池升压”等需求时，绝对不拿分立三极管运放硬堆几十颗元件——第一反应是打开元器件搜索引擎（书中推荐 <strong>Octopart</strong>，国内常用<strong>立创商城</strong>）搜索专用集成电路（ASIC/ASSP）。一颗几毛到几块钱的专用 IC 往往把保护、温漂补偿和匹配电阻全封装好了，面积更小、成本更低、可靠性高出十倍！
          </p>
        </div>
      </section>

      {/* 16.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.2 Breakout 转接板与常用功能模块（Scherz 16.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong>Breakout 转接板</strong>只是把极难手工焊接的 QFN/BGA 微型贴片芯片加上几颗必要电阻引成 <code>2.54mm</code> 标准排针；而<strong>功能模块（Module）</strong>已集成稳压器、电平转换与天线，拿到手通过串口/I²C 就能联调。射频无线对 PCB 走线与 50Ω 匹配极为苛刻且认证极其烧钱，工程中强烈建议直接贴装买来的认证无线模块！
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见现成无线 / 音频功能模块对照表（Scherz 16.2）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">模块种类</th>
                <th className="py-1.5 pr-3">通信与电平特性</th>
                <th className="py-1.5 pr-3">典型距离 / 能力</th>
                <th className="py-1.5">为什么买现成模块 &amp; 原理图注意</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['433 / 315 MHz 射频', '单向发送→接收对模块，2–8 kbps', '开阔地约 90m（室内缩短）', '极便宜但无纠错无回传；需双向通信请改收发一体模组'],
                ['蓝牙串口 (HC-05/BLE)', '模块芯片 3.3V；带底板可兼容 5V TTL', '10m 左右无线串口直连手机', '裸 3.3V 模块接 5V MCU 务必补 TX 分压或电平转换'],
                ['XBee / Zigbee 模组', '透明无线 UART 串口，支持 Mesh 组网', '数百米至公里级穿墙稳定', '射频 50Ω 匹配与 FCC/CE/SRRC 认证极贵，贴成品模块最快过审'],
                ['GSM / 4G 蜂窝模组', 'AT 指令串口 + SIM 卡座', '全球广域联网发短信/传数据', '发射瞬间峰值高达 ~2A！必须配 470–1000µF 储能大电容'],
                ['D 类音频功放模块', '集成高效开关功放（如 2×3W）', '直接驱动 4–8Ω 喇叭几乎不烫', '注意共地环路引起的 50/60Hz 交流嗡嗡声'],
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
      </section>

      {/* 16.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.3 即插即用原型生态：从 .NET Gadgeteer 到现代 Qwiic / Grove（Scherz 16.3）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">即插即用生态</th>
                <th className="py-1.5 pr-3">硬件接口标准</th>
                <th className="py-1.5">特点（免焊接防反插加速验证！）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['.NET Gadgeteer (书中代表)', '10 针扁平 IDC 排线，按字母标注功能端口', '在图形化界面连线即可生成 C# 驱动框架，早期面向对象硬件原型代表'],
                ['SparkFun Qwiic / STEMMA QT', '统一 4 针 JST-SH 1mm（GND / 3.3V / SDA / SCL）', '全部统一 3.3V I²C，可像糖葫芦一样菊花链无限串接传感器模块'],
                ['Seeed Grove', '统一 4 针 2mm 防反插带锁扣座（常见 3.3V/5V）', '防呆防插反设计，把不同厂家传感器插头全部标准化最适合教学'],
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
      </section>

      {/* 16.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          16.4 开源硬件与在自己原理图里调用模块的方法（Scherz 16.4）
        </h2>
        <BookCallout source="Scherz 16.4 · Open Source Hardware">
          <p>
            <strong>开源硬件（OSHW）</strong>如 Arduino、BeagleBoard、RepRap 3D 打印机与国内嘉立创开源广场，把完整原理图与 PCB 文件开放给社区（常遵循 CC BY-SA 或 CERN OHL 许可），成为学电路最好的真实教材。
            你在自己主板原理图里引用现成 Breakout/模块时，只需按<strong>“带明确排针序号与电压域的方框符号”</strong>画进原理图、核对公头/母头顺序和电平匹配，并在 BOM 备注模块采购链接：先靠模块几天做出样机跑通软件，量产降本阶段再平滑替换成单颗贴片芯片！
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
        ]}
      />

      <DevInsightCallout>
        <p>
          支持“模块化子图与 Breakout 一键引脚方向检查 + 跨板排针镜像预览”，是新一代原理图与 EDA 工具极具差异化的实用特性。
        </p>
      </DevInsightCallout>
    </div>
  );
};
