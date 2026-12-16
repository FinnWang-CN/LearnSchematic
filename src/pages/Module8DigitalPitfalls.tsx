import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { DigitalPitfallsLab } from '../components/diagrams/DigitalPitfallsLab';

export const Module8DigitalPitfalls: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 08 · 数字接口底层物理与四大「致命坑」"
        title="TTL/CMOS 电平容限、三态门，以及四大数字硬件大坑"
        subtitle="读懂手册上的 VIH/VIL/VOH/VOL 噪声容限，并直接剖开芯片内部开关管，彻底讲透双输出短接、开漏 I²C 上拉、悬空与 5V 烧 3.3V。"
        sources={['Scherz Ch.12.4.3', 'Scherz Ch.12.4.7', 'Scherz Ch.12.4.9 & 12.9']}
      />

      {/* 8.1 Logic Voltage Levels & Tri-state */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.1 先看懂数字芯片的“普通话”：电平标准、噪声容限与三态门（Scherz 12.4.3 & 12.9）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>VIH / VIL / VOH / VOL 与噪声容限 (Fig 12.56)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              3.3V CMOS 并不是“必须严格 3.30V 才算 1”。芯片手册定义：输出高保证 ≥ <code>VOH</code>（如 2.4V），输入只要 ≥ <code>VIH</code>（如 2.0V）就认成 1。两者之间的 <code>0.4V</code> 差值就是抵御干扰的<strong>高电平噪声容限</strong>。
              <br />
              <strong>关键提醒：</strong>传统 5V TTL 芯片输出高有时只有 <code>3.4V</code>，直接驱动 5V CMOS（需 ≥ 3.5V 才认 1）会识别失败——此时加一颗上拉电阻到 5V 即可抬高电平（Scherz Fig 12.66e）！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>三态门 (Tri-State Buffer · 12.9)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              除了常规的 <code>高 (1)</code> 和 <code>低 (0)</code>，三态输出还有第三种状态——<strong>高阻态 (Hi-Z，相当于芯片把内部开关彻底断开隐身)</strong>！多个存储器芯片挂在同一条数据总线上时，通过片选信号（CS）轮流只让 1 颗芯片退出高阻态发言，其余全部“闭嘴”，完美避免多输出打架。
            </p>
          </div>
        </div>
      </section>

      {/* 8.2 Flagship 4-tab Pitfalls Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.2 剖开芯片看本质：四大「致命坑」交互实验室</h2>
        <DigitalPitfallsLab />

        <BookCallout source="Scherz 12.4.7 & 12.4.9 · Open-Collector / Logic Interfacing">
          <p>
            Scherz 在第 12.4.7 节（p.835–836）用图解精准对比了<strong>标准推挽输出（Totem-Pole）</strong>与<strong>开集电极/开漏输出（Open-Collector / Open-Drain）</strong>：
            把两个标准推挽输出连在一起时，一旦一高一低就会形成直接短路烧毁芯片；而开漏输出只保留下拉开关，配合外部上拉电阻实现安全的“线与（Wired-AND）”总线共享。
          </p>
        </BookCallout>
      </section>

      {/* 8.3 Summary Cheat Sheet Table */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">8.3 四大数字接口陷阱速查与排雷表</h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2 pr-3">坑点名称</th>
                <th className="py-2 pr-3">底层物理原因</th>
                <th className="py-2 pr-3">板子上的表现</th>
                <th className="py-2">正确画法</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  '双输出短接',
                  '两颗推挽引脚一高(接VCC)一低(接GND)同时导通形成死短路',
                  '芯片发烫冒烟、电源被瞬间拉垮重启',
                  '严禁把两个普通输出直连；若需共用总线，改用开漏输出 + 上拉电阻',
                ],
                [
                  '漏掉 I²C 上拉电阻',
                  '开漏引脚没有接向 VCC 的内部上管，只能拉低或释放',
                  '总线释放后悬空卡在低电压或杂波里，通信完全无响应',
                  '在 SDA 和 SCL 两条线上分别接 2.2kΩ~4.7kΩ 电阻上拉到 3.3V',
                ],
                [
                  '电源 / 输入悬空',
                  '电源漏连导致无法形成闭环；CMOS 输入悬空变成接收 50Hz 干扰的天线',
                  '芯片不工作，或者按键未按下时程序误触发、芯片微发热',
                  '电源逐脚核对连线；闲置或按键输入引脚配 10kΩ 上拉/下拉电阻锁死默认电平',
                ],
                [
                  '5V 直连 3.3V IO',
                  '3.3V 引脚内部 ESD 静电保护二极管正向导通 (5V - 3.3V = 1.7V > 0.7V)',
                  '大电流倒灌烧坏 IO 口，甚至把整个 3.3V 电源轨顶高连累其他芯片',
                  '改用 5V-Tolerant 引脚、单向电阻分压（1k+2k）或双向电平转换芯片',
                ],
              ].map(([name, reason, symptom, fix]) => (
                <tr key={name} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2.5 pr-3 font-bold" style={{ color: 'var(--accent-copper)' }}>{name}</td>
                  <td className="py-2.5 pr-3" style={{ color: 'var(--text-secondary)' }}>{reason}</td>
                  <td className="py-2.5 pr-3" style={{ color: 'var(--accent-red)' }}>{symptom}</td>
                  <td className="py-2.5 font-medium">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <a
            href="https://www.falstad.com/circuit/circuitjs.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--accent-cobalt)' }}
          >
            <span>去 Falstad 在线搭建“开漏 + 上拉电阻”仿真验证</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <DevInsightCallout>
        <p>
          学完本章，你就完全理解第 11 章 Mini-ERC 沙盒里每一条规则的物理含金量了！
        </p>
      </DevInsightCallout>
    </div>
  );
};
