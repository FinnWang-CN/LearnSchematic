import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { HBridgeMotorLab } from '../components/diagrams/HBridgeMotorLab';
import { StepperCoilIdentifySvg } from '../components/diagrams/BookmarkSupplementDiagrams';

export const Ch14Motors: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 14 · 电机（Scherz 14.1–14.9）"
        title="第14章 电机：直流 PWM 调速、H 桥防直通、RC 舵机、步进电机分类与绕组测量"
        subtitle="1:1 对齐第 14 章全部 9 节：用交互 H 桥体验正反转、刹车与死区保护，对比 L298N 与 MOSFET 驱动散热差异，吃透舵机协议、步进电机单/双极、STEP/DIR 细分及 6 线盲测辨认。"
        sources={['Scherz Ch.14.1–14.9 电机']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '14.1–14.3 直流电机、PWM 与 H 桥' },
          { id: 'sec-2', label: '14.4 RC 舵机（50Hz 脉宽协议）' },
          { id: 'sec-3', label: '14.5–14.7 步进电机种类与驱动' },
          { id: 'sec-4', label: '14.8–14.9 译码驱动与线圈识别' },
        ]}
      />

      {/* 14.1 - 14.3 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.1–14.3 直流有刷电机、20kHz+ PWM 调速与 H 桥换向（Scherz 14.1–14.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          直流有刷电机通电即转；用 <code>20kHz–25kHz</code> 超声波 PWM 调速能彻底避开 1kHz–5kHz 刺耳人耳啸叫；改变正反转则须用四只开关管组成的<strong>H 桥</strong>（严禁同一侧上下两管同时闭合，否则电源对地“直通 Shoot-through”秒炸管！）。
        </p>

        <HBridgeMotorLab />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">新手电机驱动芯片选型对比（别再盲目抄 L298N！）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">驱动芯片</th>
                <th className="py-1.5 pr-3">内部管类型 &amp; 压降/内阻</th>
                <th className="py-1.5 pr-3">单路持续电流</th>
                <th className="py-1.5">实战评价与建议</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['L298N (老式 BJT 桥)', '双极型 BJT · 固定吃掉 2–3.5V!', '2A (需大散热片)', '体积大发热高掉压严重，仅适合教学理解，新项目勿选'],
                ['TB6612FNG (MOS 桥)', 'MOSFET · 内阻约 0.5Ω', '1.2A (峰值 3.2A)', '小巧几乎不怎么发热，智能小车微直流电机首选'],
                ['DRV8833 / DRV8871', '低内阻 MOSFET · 0.2–0.56Ω', '1.5A / 3.6A', '自带过流/过热保护，中大电流机器人主力'],
                ['TMC2209 (步进静音驱动)', '256 微步静音 MOSFET 驱动', '2A RMS', '3D 打印机与精密云台彻底消音神器！'],
              ].map(([chip, tech, amp, note]) => (
                <tr key={chip} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{chip}</td>
                  <td className="py-2 pr-3">{tech}</td>
                  <td className="py-2 pr-3 font-mono-tech">{amp}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="14.1"
          title="同样跑 2.0A 直流电机：L298N 烫到冒烟 vs MOSFET H 桥冰凉省电！"
          problem="12V 直流减速电机满载 I = 2.0A。对比 L298N（共压降 V_drop = 2.5V）与低内阻 MOSFET H 桥（总内阻 R_total = 0.04Ω）。各自损失多少电压与热量？"
          steps={[
            'L298N：电机仅拿到 12 − 2.5 = 9.5V，芯片自身白白散发 P = 2.5 × 2.0 = 5.0 W 巨大热量！',
            'MOSFET 桥：压降仅 2.0 × 0.04 = 0.08V（电机吃满 11.92V），自身发热仅 2.0² × 0.04 = 0.16 W（省热 31 倍！）。注意 2A 级应用应选 DRV8871（3.6A）或分立 MOS H 桥，留足余量！',
          ]}
          takeaway="只要把 L298N 换成 MOSFET 驱动，小车动力、发热量与电池续航瞬间脱胎换骨。"
        />
      </section>

      {/* 14.4 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.4 RC 舵机：50Hz 脉宽角度控制与独立供电原则（Scherz 14.4）
        </h2>
        <div className="technical-card p-4 text-xs leading-relaxed space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
          <p>
            三线舵机（棕 GND / 红 VCC 5–6V / 橙信号）内部自带减速齿轮与电位器闭环反馈：控制脚每 <code>20ms (50Hz)</code> 接收一次高电平脉冲，<strong><code>1.0ms → 0°</code>、<code>1.5ms → 90° (中位/连续舵机停转)</code>、<code>2.0ms → 180°</code></strong>。<strong>致命坑点：</strong>舵机堵转电流瞬间高达 1–2A，务必从 5V 独立稳压电源取电，绝不能从单片机 5V/3.3V 引脚直接供电！
          </p>
        </div>
      </section>

      {/* 14.5 - 14.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.5–14.7 步进电机分类（单极 vs 双极）与微步驱动（Scherz 14.5–14.7）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">分类</th>
                <th className="py-1.5 pr-3">引线与内部绕组</th>
                <th className="py-1.5">驱动方式与精度特性</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['双极步进 (Bipolar)', '4 根线（A+/A−，B+/B− 两组独立绕组）', '相同体积扭矩最大！必须用双 H 桥反复正反向励磁（现代 3D 打印机/CNC 绝对主流）'],
                ['单极步进 (Unipolar)', '5 根线或 6 根线（每组绕组带中心抽头接 VCC）', '只需 4 颗单向 NPN/ULN2003 即可轮流拉低驱动（如 28BYJ-48），但每次只用到一半线圈扭矩'],
                ['整步 / 半步 / 微步', '常用混合式每步 1.8°（一圈 200 整步）', '靠调节两相电流正弦/余弦比例切出 16/256 微步，转起来如丝般顺滑消振！'],
              ].map(([t, w, d]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{w}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 14.8 - 14.9 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.8–14.9 译码驱动器（STEP/DIR）与未知步进电机绕组辨认（Scherz 14.8–14.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          单片机不需要自己去排列复杂的 A/B 励磁时序表——使用带<strong>译码器（Translator）</strong>的驱动芯片（书中讲到 74194 移位或专用芯片 <strong><code>A4988 / DRV8825 / TMC2209</code></strong>），MCU 只需输出两根信号：<strong><code>STEP</code></strong>（给 1 个脉冲转 1 步）与 <strong><code>DIR</code></strong>（高顺时针、低逆时针）！
        </p>

        <StepperCoilIdentifySvg />

        <WorkedExample
          number="14.2"
          title="三步测量拆机旧步进电机：6 根杂色引线如何区分组别与中心抽头？（Scherz 14.9）"
          problem="从旧打印机拆下一台没有任何标签的 6 线步进电机，拿出万用表打到 200Ω 电阻档：红白绿互测（红-白=20Ω，白-绿=20Ω，红-绿=40Ω）；蓝黄黑互测（蓝-黄=20Ω，黄-黑=20Ω，蓝-黑=40Ω）；这两组之间互测全是 OL。请标出引脚并说明如何插上 4 线双极 A4988 驱动板！"
          steps={[
            '第一步分组：与彼此电阻为无穷大 (OL) 的属于不同独立相——所以 {红、白、绿} 为 A 相，{蓝、黄、黑} 为 B 相。',
            '第二步找中心抽头：同一相里两两阻值最大 (40Ω = 2R) 的两根必为线圈两端（A+ = 红、A− = 绿），剩下那根到两端各测出 R = 20Ω 的（白线）正是中心抽头 COM_A！同理 B 相中点是黄线，两端是蓝、黑。',
            '第三步接线：若插 A4988 / TMC2209 四线双极驱动器，只需把两根中心抽头（白、黄）用电工胶带各自包扎悬空，把红绿接 1A/1B、蓝黑接 2A/2B 即可全扭矩跑起来！（注：5 线电机因两个中心抽头已内部连死在一起，一般只能做单极驱动，除非拆开挑断连线）。',
          ]}
          takeaway="两分钟拿万用表电阻档测 R 和 2R，全世界任何拆机 4 线/6 线步进电机都能直接用起来！"
        />
      </section>

      <FaqList
        items={[
          {
            q: '电机一启动，旁边的单片机就莫名其妙重启复位，怎么排查？',
            a: '两大原因：① 启动瞬间浪涌电流把共用电源拉垮触发欠压复位（BOR）；② 碳刷电弧干扰窜入复位脚。解法：电机独立电池供电（或肖特基隔离 MCU 电源+大电容），复位脚紧贴 100nF，并在直流电机两脚焊接 100nF(104) 瓷片电容就地吃掉电刷火花！',
          },
          {
            q: '步进电机转起来一卡一卡甚至原地嗡嗡抖不走，常见原因有哪些？',
            a: '① 同一组线圈的两根线插错了端口（把 A+ 和 B+ 插到了同一组桥上）；② 驱动板电流限制电位器调太小推不动；③ 启动脉冲频率太高没有加“加速斜坡”直接失步。',
          },
          {
            q: '为什么直流电机两端子之间经常并联一颗 100nF (104) 小电容？',
            a: '直流有刷电机碳刷高速刮擦换向器会产生几十 MHz 的强烈电磁火花辐射，就地焊 104 电容能瞬间旁路吸收火花射频干扰防止无线模块/MCU 死机。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          对于包含电机驱动的原理图，若 ERC 能核验感性驱动端是否具备续流路径、大电流支路是否单独标注宽线与隔离电源，以及舵机接口是否误挂在 3.3V/5V LDO 弱电源网上，能拦截绝大多数板卡上电复位问题。
        </p>
      </DevInsightCallout>
    </div>
  );
};
