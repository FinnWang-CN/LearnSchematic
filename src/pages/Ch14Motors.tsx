import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { HBridgeMotorLab } from '../components/diagrams/HBridgeMotorLab';
import { StepperCoilIdentifySvg } from '../components/diagrams/BookmarkSupplementDiagrams';
import { DcMotorBackEmfAndStepperSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch14Motors: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 14 · 电机（Scherz 14.1–14.9）"
        title="第14章 电机：直流反电动势与堵转、H 桥死区刹车、舵机、步进激励时序、斩波微步与线圈识别"
        subtitle="1:1 对齐第 14 章全部 9 节：用反电动势解释电机启动/堵转电流为何暴涨 10 倍，体验交互 H 桥与刹车/滑行控制，吃透舵机闭环协议、波驱/整步/半步时序、A4988 恒流斩波与 6 线盲测辨认。"
        sources={['Scherz Ch.14.1–14.9 电机']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '14.1–14.3 直流电机反电动势、PWM 与 H 桥' },
          { id: 'sec-2', label: '14.4 RC 舵机（闭环与 50Hz 脉宽）' },
          { id: 'sec-3', label: '14.5–14.7 步进电机分类与励磁时序' },
          { id: 'sec-4', label: '14.8–14.9 斩波微步与线圈识别' },
        ]}
      />

      {/* 14.1 - 14.3 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.1–14.3 直流有刷电机反电动势、20kHz+ PWM 与 H 桥死区控制（Scherz 14.1–14.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          直流有刷电机转子一边消耗电源推动负载，一边自己像发电机一样产生反抗电源电压的<strong>反电动势（Back-EMF：<code>E_b = Ke · ω</code>）</strong>，满足方程 <span className="font-mono-tech font-bold">V_in = I · R_a + E_b</span>。电机全速空转时 <code>E_b</code> 几乎快追平电源电压，电流很小；可是一旦启动瞬间或车轮卡死（<strong>堵转 Stall</strong>），转速归零导致 <code>E_b = 0</code>，电流瞬间冲到 <code>V_in / R_a</code>（可达工作电流的 <strong>5–10 倍</strong>）极易烧死驱动管！用 <code>20kHz–25kHz</code> 超声波 PWM 调速能消除人耳啸叫；H 桥换向时务必加入几百纳秒<strong>死区时间（Dead-Time）</strong>，防止同一侧上下两管同时导通发生电源对地短路（Shoot-Through）！
        </p>

        <DcMotorBackEmfAndStepperSvg />

        <HBridgeMotorLab />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">分立/集成 H 桥四大控制真值表与常用驱动芯片选型对比（14.3）</h3>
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
                ['DRV8833 / DRV8871', '低内阻 MOSFET · 0.2–0.56Ω', '1.5A / 3.6A', '自带过流/过热保护，中大电流机器人主力（支持快/慢衰减刹车）'],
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
          <div className="mt-2.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <strong>H 桥刹车（Brake）vs 滑行（Coast）：</strong>四管全断开让电机惯性自由溜车叫<strong>滑行</strong>；若把两个下管（或两个上管）同时闭合，就等于把高速转动产生反电动势的电机两根脚直接短接，电机内部电流产生巨大反向电磁阻尼瞬间急停——这就是<strong>主动电磁刹车</strong>！
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          <WorkedExample
            number="14.2"
            title="实测电枢绕组内阻 Ra，提前算出直流电机的“堵转爆表电流”！（Scherz 14.1）"
            problem="某 12V 直流电机空载自由旋转时万用表测得仅吃 0.25A；断电静止用手微微错开几个位置测电机两线电阻平均为 R_a = 1.5Ω。问：(1) 正常工作时反电动势多大？(2) 如果机械轮子被卡死，堵转电流飙到多少安？"
            steps={[
              '空载正常工作反电动势：E_b = V_in − I · R_a = 12V − 0.25A × 1.5Ω = 11.625 V（97% 电压都用来对抗反电动势做机械旋转！）。',
              '轮子彻底卡死堵转瞬间（ω=0 ⇒ E_b=0）：I_stall = V_in ÷ R_a = 12V ÷ 1.5Ω = 8.0 A！（暴涨了 32 倍！！）。',
              '工程选型教训：千万不能因为空载才 0.25A 就拿 1A 三极管/L293D 去推它——必须按 8A 级大电流选 MOSFET 或加自恢复保险丝/电流采样保护！',
            ]}
            takeaway="不知堵转电流时，先按电机标称额定电压 ÷ 静止内阻 Ra 算一遍，就能提前避开 90% 的炸管事故！"
          />
        </div>
      </section>

      {/* 14.4 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.4 RC 舵机：内部闭环原理与 50Hz 脉宽角度控制（Scherz 14.4）
        </h2>
        <div className="technical-card p-4 text-xs leading-relaxed space-y-2" style={{ color: 'var(--text-secondary)' }}>
          <p>
            三线舵机（棕 GND / 红 VCC 4.8–6.0V / 橙或黄信号）麻雀虽小五脏俱全：壳内藏着微型直流电机 + 大减速比齿轮组 + 机械联动角度电位器 + 控制比较器芯片 + H 桥。每 <code>20ms (50Hz)</code> 给它发一次高电平脉冲，内部把高电平宽度转成目标电压，并跟转动轴上的电位器当前分压死死比较直到对齐停稳：
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>标准 180° 位置舵机：</strong>常见 <code>1.0ms → 0°</code>、<code>1.5ms → 90° (正中)</code>、<code>2.0ms → 180°</code>（部分宽行程航模舵机使用 <code>0.5ms–2.5ms</code> 覆盖全 0°–180°）。</li>
            <li><strong>360° 连续旋转舵机：</strong>把内部电位器拆断锁定在中间值：发 <code>1.5ms</code> 停转，<code>&gt;1.5ms</code> 顺时针加速，<code>&lt;1.5ms</code> 逆时针加速，不能停在指定角度！</li>
            <li><strong>致命供电坑：</strong>哪怕微型 SG90 舵机启动瞬间也能吸走 0.7A，标准 MG996R 堵转高达 <strong>2.5A</strong>！多颗舵机务必外接 5V–6V 独立大电流 UBEC/Buck 电源（信号线 GND 与 MCU 共地，绝不能从开发板 5V LDO 引脚直接拉电！）。</li>
          </ul>
        </div>
      </section>

      {/* 14.5 - 14.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.5–14.7 步进电机种类（PM / VR / 混合式）与三套激励节拍表（Scherz 14.5–14.7）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">单极 vs 双极 &amp; 三种内部结构（14.5–14.6）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5 pr-2">分类 / 结构</th>
                  <th className="py-1.5">特性与实战常见度</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['混合式步进 (Hybrid)', '兼顾永磁铁与精密齿槽，典型 1.8°/步（一圈 200 整步）或 0.9°（400 步），3D 打印机/CNC 绝对主力！'],
                  ['双极步进 (Bipolar 4线)', '每相用全长绕组正反通电（双 H 桥驱动），同体积输出扭矩最大。'],
                  ['单极步进 (Unipolar 5/6线)', '每相中心抽头接 VCC，只需 4 颗低边 NPN / ULN2003 即可轮流拉低（如 28BYJ-48），但每次仅利用一半铜线，扭矩偏小。'],
                ].map(([t, d]) => (
                  <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 pr-2 font-semibold">{t}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">4 相/双相步进电机经典激励时序对比（14.7）</h3>
            <table className="w-full text-xs text-left font-mono-tech">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1 pr-2">模式</th>
                  <th className="py-1 pr-2">四步循环通电节拍</th>
                  <th className="py-1">步距 / 力矩</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['波驱 (单相每次1组)', 'A+ → B+ → A− → B−', '整步 1.8° · 省电但力矩最小'],
                  ['双相整步 (每次2组)', 'A+B+ → B+A− → A−B− → B−A+', '整步 1.8° · 力矩暴增约 1.4 倍！'],
                  ['半步 (1相2相交替)', 'A+ → A+B+ → B+ → B+A− → ... (8拍)', '0.9° (400步/圈) · 更平滑少共振'],
                ].map(([m, seq, trq]) => (
                  <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 pr-2 font-sans font-semibold">{m}</td>
                    <td className="py-2 pr-2" style={{ color: 'var(--accent-cobalt)' }}>{seq}</td>
                    <td className="py-2 font-sans" style={{ color: 'var(--text-secondary)' }}>{trq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 14.8 - 14.9 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          14.8–14.9 恒流斩波微步驱动（STEP/DIR）与未知绕组测量识别（Scherz 14.8–14.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          工业级步进驱动器（如 <code>A4988 / DRV8825 / TMC2209</code>）不仅内含把 <code>STEP / DIR</code> 转成绕组电流的<strong>译码器（Translator）</strong>，还自带三大绝技：① 按正余弦阶梯精准分配 A/B 相电流把每 1.8° 切成 <strong>16 或 256 微步</strong>消除抖动啸叫；② 使用比电机额定电压高得多的 <strong>12V–24V 母线电压</strong>瞬间冲破线圈电感惯性，再由高频电流斩波（Chopper）把绕组稳稳锁在通过 <code>V_ref</code> 电位器设定的安全额定电流上，大幅提升高速扭矩！
        </p>

        <FormulaBox
          title="步进电机转速（RPM）↔ STEP 脉冲频率换算公式"
          formula="f_STEP(Hz) = (RPM / 60) × Steps_per_rev × Microstep"
          vars={[
            '常见 1.8° 电机整步 Steps_per_rev = 360° / 1.8° = 200 步/圈',
            'Microstep 细分数常见 1 (整步), 2, 4, 8, 16, 32',
          ]}
        />

        <StepperCoilIdentifySvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="14.3"
            title="三步测量拆机旧步进电机：6 根杂色引线如何区分组别与中心抽头？（Scherz 14.9）"
            problem="从旧打印机拆下一台没有任何标签的 6 线步进电机，拿出万用表打到 200Ω 电阻档：红白绿互测（红-白=20Ω，白-绿=20Ω，红-绿=40Ω）；蓝黄黑互测（蓝-黄=20Ω，黄-黑=20Ω，蓝-黑=40Ω）；这两组之间互测全是 OL。请标出引脚并说明如何插上 4 线双极 A4988 驱动板！"
            steps={[
              '第一步分组：彼此电阻为无穷大 (OL) 的属于不同独立相——所以 {红、白、绿} 为 A 相，{蓝、黄、黑} 为 B 相。',
              '第二步找中心抽头：同一相里两两阻值最大 (40Ω = 2R) 的两根必为线圈两端（A+ = 红、A− = 绿），剩下那根到两端各测出 R = 20Ω 的（白线）正是中心抽头 COM_A！同理 B 相中点是黄线，两端是蓝、黑。',
              '第三步接线：若插 A4988 / TMC2209 四线双极驱动器，只需把两根中心抽头（白、黄）用电工胶带各自包扎悬空，把红绿接 1A/1B、蓝黑接 2A/2B 即可全扭矩跑起来！（注：5 线电机因两个中心抽头已内部连死在一起，一般只能做单极驱动，除非拆开挑断连线）。',
            ]}
            takeaway="两分钟拿万用表电阻档测 R 和 2R，全世界任何拆机 4 线/6 线步进电机都能直接用起来！"
          />

          <WorkedExample
            number="14.4"
            title="计算 1.8° 步进电机在 1/16 细分下以 120 RPM 旋转所需的 STEP 脉冲频率（Scherz 14.8）"
            problem="一台 42 步进电机步距角为 1.8°（200 步/圈），驱动板拨码设在 1/16 微步细分。希望丝杆以 120 RPM（每秒 2 圈）平稳旋转，单片机定时器需要向 STEP 引脚输出多高频率脉冲？带电拔插电机线会怎样？"
            steps={[
              '转动 1 整圈所需微步脉冲数 = 200 × 16 = 3200 脉冲/圈。',
              '120 RPM = 120 ÷ 60 = 2.0 转/秒 ⇒ f_STEP = 2.0 × 3200 = 6400 Hz（6.4 kHz 方波，任何普通单片机轻松输出！）。',
              '硬件生死红线：驱动板还在给 24V 上电励磁时绝对严禁带电热拔插 4 根电机线！感应电感断流瞬间产生上百伏电弧会立刻击穿 A4988 / DRV8825！',
            ]}
            takeaway="牢记“断电再插拔电机排线”和“先用小螺丝刀调好驱动板 V_ref 限流再通电”这两条保板铁律。"
          />
        </div>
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
