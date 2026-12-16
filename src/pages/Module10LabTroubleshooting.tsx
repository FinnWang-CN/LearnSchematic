import React from 'react';
import { ExternalLink, ShieldAlert, Wrench } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { RealSchematicWalkthrough } from '../components/diagrams/RealSchematicWalkthrough';
import { SpiceAndNetlistDemo } from '../components/diagrams/SpiceAndNetlistDemo';

export const Module10LabTroubleshooting: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 10 · 实验室实测排障、完整原理图与 SPICE"
        title="从图纸到实物：万用表/示波器实测技巧与完整系统拆图"
        subtitle="掌握面包板连接规律、示波器 10X 探头防加载秘诀、新板子上电排障 6 步法，并拆解完整 MCU 最小系统与 SPICE 矩阵。"
        sources={['Scherz Ch.7 实验室与仪器', 'Scherz Ch.2.37 SPICE', '嘉立创开源广场']}
      />

      {/* 10.1 Breadboard & Safety */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">10.1 面包板隐藏连线与实验室安全底线（Scherz 7.1 & 7.2.3）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-sm" style={{ color: 'var(--accent-red)' }}>
              <ShieldAlert className="w-4 h-4" />
              <span>高压电击与电容储能警示 (7.1)</span>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              对人体造成致命威胁的不是电压高低而是<strong>流过心脏的电流（30mA~100mA 交流即可致命）</strong>。Scherz 提醒：测带市电强电板子时应使用<strong>隔离变压器</strong>并养成“单手操作”习惯；哪怕拔了插头，电源里的大容量高压电解电容依然可能存着几百伏电，动手前务必先用大功率电阻放电！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>免焊面包板内部金属条怎么连通的？(7.2.3)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              面包板中间主区是<strong>每 5 个纵向小孔</strong>在背面由一片铜夹子连通，中间被一道鸿沟隔开（专门用来骑跨插 DIP 芯片）；上下两条长条则是<strong>横向整排连通</strong>作正负电源轨。注意：面包板寄生电容约 2–20pF，不适合直接插几十 MHz 高频电路。
            </p>
          </div>
        </div>
      </section>

      {/* 10.2 Multimeter & Oscilloscope 10X Probe */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">10.2 万用表与示波器“10X 探头”实战必会（Scherz 7.3–7.5.6）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>万用表三大铁律 (7.3)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>测电压并联、测电流串联：</strong>千万别在电流档（表笔插在 mA/10A 孔时内部接近 0Ω 直通）直接去戳电源正负极——必烧万用表内部保险丝！</li>
              <li><strong>测电阻与通断（蜂鸣档）务必先断电：</strong>带电测电阻不仅读数全错，还会损坏表内欧姆档电路。</li>
              <li><strong>测电压时内阻不是无穷大：</strong>普通数字万用表内阻 10MΩ，测 10MΩ 超高阻电路会有观察者误差。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>为什么示波器探头平时一律拨在「10X」挡？(7.5.6)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>1X 挡的隐患：</strong>探头线缆自身带 ~100pF 寄生电容且输入阻抗仅 1MΩ，你一戳 22pF 的晶振脚，晶振立刻停振，方波高频边沿全被吃成圆弧！</li>
              <li><strong>10X 挡的智慧：</strong>探头内串联 9MΩ 电阻与微调补偿电容，把总输入阻抗抬高到 <strong>10MΩ</strong>、输入电容压低到 ~12pF，大幅降低对被测电路的影响（记得同时在示波器菜单里把通道衰减也设成 10X 才不会读数差十倍）。</li>
              <li><strong>接地夹大忌：</strong>台式示波器探头的黑色鳄鱼夹是<strong>直接连市电大地</strong>的，绝不能随便夹在非隔离市电带电节点上，否则直接炸机跳闸！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10.3 Troubleshooting 6 Steps */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold flex items-center gap-2">
          <Wrench className="w-5 h-5" style={{ color: 'var(--accent-cobalt)' }} />
          <span>10.3 新打样板子到手怎么测？上电排障黄金 6 步法（Scherz 7.2.11）</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            ['Step 1 · 断电测短路', '上电前先用万用表蜂鸣档测 5V/3.3V 与 GND 之间是否蜂鸣短路，排除连锡焊错！'],
            ['Step 2 · 限流供电上电', '用可调直流电源设定安全限流（如 200mA）再通电，若电流瞬间打满立刻断电。'],
            ['Step 3 · 触感测温 + 查电轨', '轻摸 LDO/芯片是否发烫，依次测量 5V、3.3V、1.8V 电源测试点电压是否精准。'],
            ['Step 4 · 查复位与晶振心跳', '用示波器看 NRST 复位脚是否已经拉高至 3.3V，10X 探头轻触晶振输出脚看是否有正弦波。'],
            ['Step 5 · 抓总线波形', '如果程序跑通但传感器没反应，示波器抓 SDA/SCL 看是否有干净高电平与时钟方波。'],
            ['Step 6 · 分段隔离法', '拿掉或断开外设跳线帽，先保住最小系统跑通点灯，再一块块接回外设定位元凶。'],
          ].map(([t, d]) => (
            <div key={t} className="technical-card p-3.5 space-y-1">
              <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>{t}</div>
              <p style={{ color: 'var(--text-secondary)' }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10.4 Full MCU Schematic Walkthrough */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">10.4 综合实战拆图：一张麻雀虽小、五脏俱全的 MCU 控制板原理图</h2>
        <RealSchematicWalkthrough />

        <div className="technical-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong>下一步最佳练兵场：</strong>去国内 <strong>嘉立创开源硬件平台 (OSHWHub)</strong> 搜索真实的 STM32 / ESP32 / 电源模块开源工程，用本章的 6 区块法实战拆图！
          </div>
          <a
            href="https://oshwhub.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold shrink-0"
            style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--accent-cobalt)', color: 'var(--accent-cobalt)' }}
          >
            <span>前往嘉立创开源广场拆图</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 10.5 SPICE */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">10.5 电路仿真引擎如何把原理图变成矩阵？SPICE 节点法（Scherz 2.37）</h2>
        <SpiceAndNetlistDemo />

        <BookCallout source="Scherz 2.37.2 · Limitations of SPICE" title="原著警钟：仿真全绿，实物仍可能冒烟">
          <p>
            Scherz 郑重提醒：<strong>“SPICE is not a prototype substitute（仿真不能替代实物原型测试）。”</strong>
            仿真默认没有空间 EMI、没有地环路串扰，也不会预测电阻因功率过载而冒烟——永远要靠真机与示波器拍板！
          </p>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          原理图上在关键节点提前放好“测试点符号（Test Point）”与预期波形/电压标注（Scherz 7.2.1 第 6 条），就是为这 6 步上电排障准备的！
        </p>
      </DevInsightCallout>
    </div>
  );
};
