import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList } from '../components/TextbookWidgets';
import { ThreeViewCircuitDemo } from '../components/diagrams/ThreeViewCircuitDemo';

export const Ch01Intro: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 01 · 电子学简介（Scherz Ch.1）"
        title="第1章 电子学简介：什么是电子系统、信号与原理图语言"
        subtitle="对照原书第 1 章构建零基础全局观：分清电力系统与电子信号系统、模拟信号与数字信号，体验实体电路如何映射成原理图符号与 PCB 封装。"
        sources={['Scherz Ch.1 电子学简介', 'SparkFun 读图指南']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '1.1 什么是电子学：能量控制 vs 信号处理' },
          { id: 'sec-2', label: '1.2 从实物到原理图与 PCB 的三维视图' },
          { id: 'sec-3', label: '1.3 全书 16 章 + 附录学习路线与读图心态' },
        ]}
      />

      {/* 1.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.1 什么是电子学：能量控制与信息处理（Scherz Ch.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          电学研究的是电能的产生、传输与做功（比如电热壶发热、电动机旋转）；而<strong>电子学（Electronics）</strong>的精华在于用微弱的电信号去<strong>感知、放大、逻辑判断、通信与精确控制</strong>大能量。现代电路板往往把两者拧在一起：左边单片机算出温度控制指令，右边用 MOSFET 或继电器开关大电流加热棒。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-cobalt)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              模拟电路（Analog）：连续平滑的真实世界
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              现实世界中的声音波、光照度、体温和风速都是连续变化的。模拟电压可以取任意中间值（比如 1.243V、2.718V）。电阻、电容、电感、运放、滤波器正是用来调理这些“不失真微弱信号”的利器。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-emerald)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              数字电路（Digital）：抗干扰极强的 0 与 1
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              数字电路把电压区间简化为黑白分明的两档：低电平 <code>0</code>（约 0V）与高电平 <code>1</code>（如 3.3V / 5V）。哪怕线上叠加了 0.3V 噪声依然不会认错，因此能完成高速计算、通信总线与单片机固件逻辑。
            </p>
          </div>
        </div>

        <BookCallout source="Scherz Ch.1 · Why Learn Fundamentals?" title="为什么搞懂物理概念比死背软件菜单更重要？">
          <p>
            很多新手一上来就打开 KiCad 或嘉立创 EDA 照着网图连线，却分不清“为什么 I²C 不接上拉电阻就不通”、“为什么 3.3V 单片机不能直接连 5V 输出”。Scherz 在开篇强调：<strong>原理图只是电路物理行为的符号速记</strong>；只有先明白电流、电压、阻抗与半导体开关机理，看任何陌生图纸才能一眼抓出电流回路与设计漏洞。
          </p>
        </BookCallout>
      </section>

      {/* 1.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.2 从实物连线到原理图符号与 PCB 焊盘的三维视角
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          学习读图的第一关，是把眼睛看到的“实物零件”、大脑理解的“逻辑符号（Symbol）”以及工厂加工的“物理封装（Footprint）”三者统一在一起。点击下方标签页切换同一电路的三种视角：
        </p>
        <ThreeViewCircuitDemo />
      </section>

      {/* 1.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.3 全书 16 章 + 附录 A–C 学习路线与读图心态
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">阶段与章节范围</th>
                <th className="py-1.5 pr-3">核心主题</th>
                <th className="py-1.5">学完这一阶段你能解决什么问题？</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Ch.1–4 · 理论与核心器件', '基本理论、电阻容感/电池/变压器/开关继电器、二极管/三极管/MOS', '算清分压限流与散热，看懂交流阻抗、开关驱动及 18 种常用原理图符号'],
                ['Ch.5–7 · 光电、传感与实操', 'LED/光耦/太阳能、热敏/超声/气体/GPS、安全/焊接/万用表/示波器', '隔离强弱电、用惠斯通电桥采集微弱传感器信号、独立焊板并拿示波器抓波形'],
                ['Ch.8–11 · 运放、滤波与电源', '运放/比较器、RC/LC/Sallen-Key 滤波、555/晶振、线性与开关电源', '把毫伏信号放大滤波进 ADC，自制方波/晶振时钟并设计安全凉爽的降压电源'],
                ['Ch.12–16 · 数字与嵌入系统', '逻辑门/时序/计数器/LCD/存储、单片机与总线、电机、音频、模块化', '用单片机驱动传感器/屏幕/步进电机/功放，结合 Breakout 与开源硬件快速落地产品'],
                ['Appendix A–C + 2 大专题', '电网与漏电保护、误差传递、全书公式卡、数字坑与 EDA 研发', '掌握 220V 用电安全底线、容差分析、排查“双输出短接/I²C 漏上拉”及设计 ERC 工具'],
              ].map(([p, core, gain]) => (
                <tr key={p} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold font-mono-tech">{p}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{core}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{gain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '完全没学过大学电路分析，能直接跟着这本书和网站学画原理图吗？',
            a: '完全可以！第 2 章（基本理论）虽然篇幅最长，但动手画常用 MCU 控制板时最先只需吃透 2.1–2.19 的欧姆定律、分压、串联并联和去耦电容即可；复数相量、傅里叶级数和微积分部分可以先建立物理直觉，遇到滤波器和交流功率时再回来查阅。',
          },
          {
            q: '原理图里画的元件位置，就是以后焊在电路板（PCB）上的实际位置吗？',
            a: '不是！原理图只讲究“信号流向清楚、功能分块好读”（类似软件源代码）；PCB 版图才考虑元件实体尺寸、引脚焊盘和最短走线。在原理图里哪怕把两个芯片分画在图纸一左一右，只要标上相同的网络标签（Net Label），在 PCB 里它们依然是一根铜线相连。',
          },
          {
            q: '学电子必须先买齐示波器和台式电源才能开始吗？',
            a: '入门先用数字万用表 + 免焊面包板 + 5V 手机充电线/开发板（再配合网页里的交互仿真和 Falstad）就能学会前 80% 内容！等第 7 章动手焊板调高速信号（如 I²C、PWM、晶振）时再入手一台入门级数字示波器即可。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          对于原理图软件开发者而言，第 1 章揭示了一个关键产品设计方向：软件应尽量缩短新手从“看懂电路功能框图”到“放置符号与查看实际封装焊盘（Symbol ↔ Footprint 同步预览）”的心理距离，让学习曲线更平滑。
        </p>
      </DevInsightCallout>
    </div>
  );
};
