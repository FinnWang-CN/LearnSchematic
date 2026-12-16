import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { SymbolExplorer } from '../components/diagrams/SymbolExplorer';
import { SymbolToFootprintDemo } from '../components/diagrams/SymbolToFootprintDemo';

export const Module2Symbols: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 02 · 元器件符号与封装解耦"
        title="核心元器件符号百科与 Symbol-Footprint 映射陷阱"
        subtitle="认识最常用的 18 种电路符号，弄明白为什么逻辑符号必须与物理封装解耦，以及建库为什么是工程师最大噩梦。"
        sources={['Scherz Ch.3 被动器件', 'Scherz Ch.4 半导体与封装', 'Scherz 7.2.1']}
      />

      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.1 18 种高频元器件符号交互图鉴</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          不同国家与行业的图纸存在<strong>美标 IEEE/ANSI</strong>（锯齿电阻、波浪电感、弧线电解电容）与<strong>欧标/国标 IEC</strong>（矩形框电阻、实心块电感）两套常见符号体系。优秀的原理图软件往往需要同时兼容这两种渲染风格。
        </p>

        <SymbolExplorer />
      </section>

      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.2 最关键的工程概念：符号（Symbol）与封装（Footprint）解耦</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          初涉 EDA 软件开发的人常问：“为什么不把电阻的原理图符号和 PCB 焊盘直接做成一个东西？”
          答案很简单：<strong>一个逻辑电阻（10kΩ），在真实世界里有十几种物理体型</strong>——手焊原型用直插 1/4W 色环电阻，高密度手机主板用 0201 微型贴片，大功率场景用 2512 贴片甚至水泥电阻。
          因此 EDA 软件必须把“逻辑接口（Symbol）”与“物理尺寸（Footprint）”拆开，通过 <strong>引脚编号（Pin Number）</strong> 牵线搭桥。
        </p>

        <SymbolToFootprintDemo />

        <BookCallout source="Scherz 4.6.1 · IC Packages & Prototyping">
          <p>
            Scherz 提醒硬件开发者：同一款芯片（IC）通常会提供多种封装形态（如容易手工插面包板和焊接的 <strong>DIP 双列直插</strong>、以及适合贴片机量产的 <strong>SOIC / QFP / QFN</strong> 等小间距贴片，引脚间距甚至只有 0.5mm）。
            符号/封装解耦设计，让工程师可以在原理图不变的前提下，先用大封装调试原型，量产时再换为微型贴片封装。
          </p>
        </BookCallout>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.3 复杂芯片画法：多子单元（Multi-Unit）与隐藏电源脚的争议</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-5 space-y-2">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              拆分技巧 01 · MULTI-UNIT SYMBOL
            </div>
            <h3 className="font-bold text-base">把大芯片拆成多个功能子单元</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              一颗 144 脚的 STM32 单片机或一颗四运放芯片（LM324），如果画成一个巨型矩形框，连线会极其恐怖。
              主流 EDA 支持<strong>多子单元（Part A / B / C / D / Power）</strong>：把电源组画在电源页，把通信接口组画在通信页，但它们共享同一个位号 <code>U1</code>（标记为 <code>U1A</code>, <code>U1B</code>），在网表里仍归属同一颗物理芯片！
            </p>
          </div>

          <div className="technical-card p-5 space-y-2">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-red)' }}>
              历史大坑 02 · HIDDEN POWER PINS
            </div>
            <h3 className="font-bold text-base">千万慎用“隐藏电源引脚”！</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              早期老式库喜欢把 74 系列逻辑芯片的 <code>VCC</code> / <code>GND</code> 脚隐藏起来自动连接全局同名网络。
              这在现代多电压域系统（同时有 1.8V、3.3V、5V）中是<strong>灾难级隐患</strong>：工程师看不见芯片到底接了 3.3V 还是 5V，或者忘记在这颗芯片旁放去耦电容！现代工程规范要求所有电源脚必须<strong>显式可见</strong>。
            </p>
          </div>
        </div>
      </section>

      <DevInsightCallout title="给软件开发者的建库数据模型建议（三位一体 Part 模型）">
        <p className="mb-2">
          传统开源软件（如早期 KiCad）让用户自己去把零散的 Symbol 和 Footprint 凑在一起，导致“建库和核对封装”成了行业第一大痛点。如果你设计新一代原理图软件，建议采用<strong>三层解耦但默认强绑定的 Part 数据模型</strong>：
        </p>
        <pre
          className="font-mono-tech text-[11px] p-3 rounded-lg border overflow-x-auto"
          style={{ backgroundColor: 'var(--bg-code)', borderColor: 'var(--border-hairline)' }}
        >{`ComponentPart (采购器件实体 = 嘉立创/Digikey 的一颗真实物料)
 ├── symbolRef:   "opamp_dual"        // 逻辑接口（含 A/B/Power 多子单元定义与 ERC 引脚方向）
 ├── footprintRef:"SOIC-8_3.9x4.9mm"  // 物理焊盘与 3D 模型
 ├── pinMap:      { "U1A.IN+": "3", "U1A.IN-": "2", "U1.VCC": "8", ... } // 明确 Pin⇄Pad 映射
 └── supplyChain: { mpn: "LM358DR", manufacturer: "TI", voltageRating: "32V" }`}</pre>
      </DevInsightCallout>
    </div>
  );
};
