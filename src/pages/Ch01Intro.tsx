import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { ThreeViewCircuitDemo } from '../components/diagrams/ThreeViewCircuitDemo';
import { SignalFlowAndAdcOverviewSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch01Intro: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 01 · 电子学简介（Scherz Ch.1）"
        title="第1章 电子学简介：什么是电子系统、信号与原理图语言"
        subtitle="对照原书第 1 章构建零基础全局观：分清电力系统与电子信号流、模拟连续量与数字 0/1，掌握从左到右看懂第一张原理图的 4 步流程，建立实物→原理图→PCB 三维视角。"
        sources={['Scherz Ch.1 电子学简介', 'SparkFun 读图指南']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '1.1 什么是电子学：能量流 vs 信号流' },
          { id: 'sec-2', label: '1.2 模拟世界、数字世界与 ADC/DAC 桥梁' },
          { id: 'sec-3', label: '1.3 从实物到原理图与 PCB 的三维视图' },
          { id: 'sec-4', label: '1.4 新手看懂第一张原理图 4 步法与路线图' },
        ]}
      />

      {/* 1.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.1 什么是电子学：信息处理与能量控制双链条（Scherz Ch.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          电学研究的是电能的产生、传输与做功（比如电热壶发热、大电机旋转）；而<strong>电子学（Electronics）</strong>的精华在于用微弱电信号去<strong>感知、放大、逻辑判断、通信与精确控制</strong>能量。Scherz 在开篇 Fig. 1.1 把全部电子学积木串成了一条清晰的双线架构：先由传感器与模拟/数字电路处理“微弱信息流”，再通过晶体管、继电器或驱动芯片控制电源“大电流能量流”。
        </p>

        <SignalFlowAndAdcOverviewSvg />

        <BookCallout source="Scherz Ch.1 · Why Learn Fundamentals?" title="为什么搞懂物理概念比死背 EDA 软件菜单更重要？">
          <p>
            很多新手一上来就打开 KiCad 或嘉立创 EDA 照着网图连线，却分不清“为什么 I²C 不接上拉电阻就不通”、“为什么 3.3V 单片机不能直接连 5V 输出”。Scherz 在开篇强调：<strong>原理图只是电路物理行为的符号速记</strong>；先建立信号流与电流回路意识，再配合软件工具，画任何板子都能一眼抓住设计漏洞。
          </p>
        </BookCallout>
      </section>

      {/* 1.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.2 模拟电路、数字电路与 ADC/DAC 桥梁（Scherz Ch.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在现代原理图上，你几乎总能同时看到处理连续物理量的<strong>模拟区（Analog）</strong>和运行固件逻辑的<strong>数字区（Digital）</strong>，两者依靠模数转换器（ADC）与数模转换器（DAC）对话：
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">对比维度</th>
                <th className="py-1.5 pr-3">模拟电路（Analog）</th>
                <th className="py-1.5">数字电路（Digital）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['电压取值形态', '在上下限之间连续平滑变化（如 1.243V、2.718V）', '只认高低两档离散电平（如 0V=0、3.3V=1）'],
                ['抗干扰能力', '较弱：哪怕叠加 20mV 电源纹波都会混进信号里', '极强：只要噪声没跨过高低门槛（噪声容限），0 和 1 零误码'],
                ['典型核心器件', '电阻、电容、电感、二极管、三极管、运放、滤波器', '逻辑门、触发器、计数器、存储器、单片机 MCU'],
                ['存储与编程性', '难直接保存或修改，换功能通常得改焊电阻电容', '极易存储与复制，写几行代码即可彻底改变硬件行为'],
                ['相互转换桥梁', '输出连续电压/电流经 ADC 采样量化变成二进制字', '单片机算出的二进制数经 DAC 或 PWM 滤波还原为模拟量'],
              ].map(([dim, ana, dig]) => (
                <tr key={dim} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{dim}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{ana}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{dig}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FormulaBox
          title="10 位 ADC 的最小分辨步长（量化台阶 LSB）"
          formula="1 LSB = V_ref / 2^N   （例如 5.0V / 1024 ≈ 4.88 mV / 格）"
          vars={[
            'V_ref：ADC 参考电压上限（常见 3.3V 或 5.0V）',
            'N：ADC 位数（Arduino 常见 10 位=1024 格，STM32 常见 12 位=4096 格）',
          ]}
        />

        <WorkedExample
          number="1.1"
          title="模拟 vs 数字直觉：10 位单片机读取 0–5V 温度传感器的误差有多大？"
          problem="某模拟温度传感器每升高 1°C 输出增加 10mV（0°C=0.00V，100°C=1.00V）。如果直接送进参考电压 V_ref = 5.0V 的 10 位单片机 ADC 采集，单片机能分辨出的最小温度变化是多少？"
          steps={[
            '先算 ADC 每跳一格代表的电压台阶：1 LSB = 5.0V ÷ 2^10 = 5.0V ÷ 1024 ≈ 0.00488V = 4.88 mV。',
            '传感器灵敏度为 10 mV / °C ⇒ 最小温度分辨力 = 4.88 mV ÷ (10 mV/°C) ≈ 0.49 °C/格（只能半度半度地跳！）。',
            '工程优化思路（正是第 8 章运放的用武之地）：在进 ADC 前用同相放大器先把 0–1V 放大 5 倍变成 0–5V 铺满量程，精度立刻提高 5 倍到 0.1°C！',
          ]}
          takeaway="电子系统往往是“模拟前端把微弱信号放大干净 + 数字后端精准采集运算”的黄金搭档。"
        />
      </section>

      {/* 1.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.3 从实物连线到原理图符号与 PCB 焊盘的三维视角
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 在第 1 章最后特别指出：把电路图纸看懂并最终做成实物，必须掌握“实物原型（面包板）→ 逻辑语言（原理图 Symbol）→ 物理加工（PCB 封装 Footprint）”三者之间的一一对应关系。点击下方标签页切换同一电路的三种视角：
        </p>
        <ThreeViewCircuitDemo />
      </section>

      {/* 1.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          1.4 新手看懂第一张原理图 4 步法与全书学习路线
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs leading-relaxed">
          {[
            ['① 先找电源轨与地 (VCC / GND)', '盯住顶部 +5V/+3.3V 电源网络符号和底部三角形 GND，先弄清“电流从哪儿进、回哪儿去”，芯片才能活。'],
            ['② 找主芯片，理清信号从左到右', '绝大多数规范原理图遵守“输入在左、处理在中、输出在右；电源在上、地在下”，沿着引脚名快速定位总线流向。'],
            ['③ 拆分成熟悉的功能积木块', '整张大图看似吓人，其实全由供电稳压、去耦电容、分压偏置、上拉接口、开关驱动这些固定小模板拼接而成。'],
            ['④ 验算关键电阻与耐压参数', '顺手用欧姆定律和功率公式核对：LED 有无限流电阻？MOS 栅极有否下拉？3.3V 引脚会否被 5V 倒灌？'],
          ].map(([title, body]) => (
            <div key={title} className="technical-card p-3.5 space-y-1.5" style={{ borderTop: '3px solid var(--accent-cobalt)' }}>
              <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>{title}</div>
              <p style={{ color: 'var(--text-secondary)' }}>{body}</p>
            </div>
          ))}
        </div>

        <WorkedExample
          number="1.2"
          title="读懂第一张实战微电路：+5V 按键点亮红光 LED 指示灯"
          problem="你拿到上方 3D 示例里的简单电路：+5V → 常开按键 SW1 → 限流电阻 R1 → 红光 LED1（Vf = 2.0V）→ GND。用读图 4 步法分析，并算一算如果想要流过 LED 电流为 10mA，R1 该选多大？"
          steps={[
            '找电源与回路：闭合 SW1 时，电流从 +5V 出发，依次穿过开关、R1、LED1 回到 GND 形成完整闭合回路；断开时电路开路，电流为 0。',
            '算压降：红光 LED 导通后固定吃掉 2.0V，剩下的 5.0V − 2.0V = 3.0V 全部由限流电阻 R1 承担。',
            '算阻值与功率（用第 2 章欧姆定律）：R1 = 3.0V ÷ 0.010A = 300 Ω（取标准 330Ω）；电阻发热 P = 3.0V × 0.010A = 0.03W（1/8W 或 0603 贴片毫无压力）。',
          ]}
          takeaway="无论百页级的电脑主板原理图多庞大，本质都是成千上万个“电源 → 开关/控流元件 → 负载 → 地”的有序叠加！"
        />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">全书 16 章 + 附录 A–C 与 2 大实战专题全景导航</h3>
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
                ['Ch.1–4 · 理论与核心器件', '基本理论、阻容感/电池/变压器/开关继电器、二极管/三极管/MOS', '算清分压限流与散热，看懂交流阻抗、开关驱动及 18 种常用原理图符号'],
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
          对于原理图软件开发者而言，第 1 章揭示了一个关键产品设计方向：软件应尽量缩短新手从“看懂电路功能框图”到“放置符号与查看实际封装焊盘（Symbol ↔ Footprint 同步预览）”的心理距离，并引导规范的“从左到右、电源在上、地在下”排版习惯。
        </p>
      </DevInsightCallout>
    </div>
  );
};
