import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { DigitalPitfallsLab } from '../components/diagrams/DigitalPitfallsLab';

export const Module5DigitalPitfalls: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 05 · 数字接口底层物理与四大「致命坑」"
        title="剖开数字芯片引脚：彻底搞懂短接、上拉、悬空与跨压域烧片"
        subtitle="你之前看到的「双输出短接」「漏掉 I²C 上拉」「电源悬空」「5V 直连 3.3V IO」，全部源于芯片内部极简的晶体管开关与保护二极管结构。"
        sources={['Scherz Ch.12.4.3', 'Scherz Ch.12.4.7 开漏与推挽', 'Scherz Ch.12.4.9 电平接口']}
      />

      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.1 先建立核心直觉：数字芯片的引脚里面其实是一组“开关和二极管”</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在数字原理图里，我们常看到芯片引脚标注为 <code>Output (推挽)</code>、<code>Open-Drain (开漏)</code>、<code>Input</code> 或 <code>Power In</code>。
          别把它们当成抽象的代码类型——<strong>每一个标注背后都对应着硅片里真实焊死的小开关管或静电保护二极管</strong>！
          在下面这个四合一交互实验室里，亲手拨动开关，这 4 个硬件高频大坑的物理真相瞬间豁然开朗：
        </p>

        <DigitalPitfallsLab />

        <BookCallout source="Scherz 12.4.7 & 12.4.9 · Open-Collector / Logic Interfacing">
          <p>
            Scherz 在第 12.4.7 节（p.835–836）用图解精准对比了<strong>标准推挽输出（Totem-Pole）</strong>与<strong>开集电极/开漏输出（Open-Collector / Open-Drain）</strong>：
            把两个标准推挽输出连在一起时，一旦一高一低就会形成直接短路烧毁芯片；而开漏输出只保留下拉开关，配合外部上拉电阻实现安全的“线与（Wired-AND）”总线共享。
          </p>
        </BookCallout>
      </section>

      {/* 5.2 Summary Cheat Sheet Table */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.2 四大数字接口陷阱速查与排雷表</h2>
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
            <span>推荐去 Falstad 在线搭建“开漏 + 上拉电阻”仿真验证</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <DevInsightCallout title="回看软件视角：这正是传统 EDA 漏检的根源">
        <p>
          学完本章你就明白为什么第 7 章的 ERC 沙盒那么重要了：<strong>传统软件的规则表只会查第一条（双输出短接）和电源脚悬空，却对第二条（I²C 漏上拉）和第四条（5V 烧 3.3V）视而不见！</strong>懂了电路物理，你就能做出真正帮硬件工程师保命的“语义级规则检查”。
        </p>
      </DevInsightCallout>
    </div>
  );
};
