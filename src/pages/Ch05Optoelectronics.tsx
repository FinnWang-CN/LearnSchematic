import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Ex41LedSeriesVsParallelSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex42LdrDividerSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { SolarCellIvCurveSvg } from '../components/diagrams/BookmarkSupplementDiagrams';
import { OptoTriacZeroCrossSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch05Optoelectronics: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 05 · 光电子技术（Scherz 5.1–5.10）"
        title="第5章 光电子技术：光子物理、LED、激光与光敏、太阳能、光耦/光控硅与光纤"
        subtitle="1:1 对齐第 5 章全部 10 节：从光子波长决定 LED 压降、传统灯具冷态涌流与激光恒流驱动，到发光管禁并联铁律、光敏三剑客工作模式、太阳能 MPP、过零光电可控硅 MOC3063 与光纤数值孔径。"
        sources={['Scherz Ch.5.1–5.10 光电子技术']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '5.1–5.2 光子物理与传统灯具' },
          { id: 'sec-2', label: '5.3 LED 与激光二极管驱动' },
          { id: 'sec-3', label: '5.4–5.5 & 5.7 光敏探测三剑客' },
          { id: 'sec-4', label: '5.6 太阳能电池（I-V 与二极管）' },
          { id: 'sec-5', label: '5.8–5.9 光控硅 MOC3063 与光耦' },
          { id: 'sec-6', label: '5.10 光纤通信原理' },
        ]}
      />

      {/* 5.1 - 5.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.1–5.2 光子波长物理与传统照明灯具特性（Scherz 5.1–5.2）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>光子能量方程与带隙电压规律（5.1）</div>
            <FormulaBox
              title="普朗克光子能量与波长换算公式"
              formula="E = h·ν = h·c / λ   |   E(eV) ≈ 1240 / λ(nm)"
              vars={[
                'h = 6.626×10⁻³⁴ J·s，c ≈ 3×10⁸ m/s；1 eV = 1.602×10⁻¹⁹ J',
                '半导体能隙 Eg 约等于光子能量 E(eV)，直接决定了对应颜色 LED 导通电压 Vf 下限！',
              ]}
            />
            <p style={{ color: 'var(--text-secondary)' }}>
              并不存在“白光光子”——白光 LED 本质是在 <strong>450nm 蓝光氮化镓（InGaN）芯片</strong>外涂上一层黄色荧光粉，把部分蓝光下转换成黄绿红混合出白光！这也是白光 LED 和蓝光 LED 的导通压降同样高达 <strong>3.0–3.4V</strong> 的物理原因。
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>传统灯具电路特性（5.2）</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>白炽灯 / 卤素灯：</strong>冷态钨丝电阻仅为通电白炽状态下的 <code>1/10</code> 到 <code>1/15</code>！刚通电瞬间会出现 10 倍冷态浪涌电流（用 MOSFET 或继电器开关白炽灯时，额定电流务必按稳态电流的 5–10 倍选型）。</li>
              <li><strong>氖泡（Neon Lamp，如 NE-2）：</strong>内部充低压氖气，约 <strong>70–90V</strong> 击穿导通后压降跌到约 60V 呈负阻发光；直接串一颗 <code>100kΩ–220kΩ</code> 电阻接在 220V 市电上就是最便宜长寿的强电指示灯，加电容还能组成极简 RC 弛张闪烁灯。</li>
              <li><strong>荧光灯（日光灯）：</strong>同样属于负阻气体放电，需靠镇流器限制电流并利用启辉器配合电感产生上千伏瞬间高压脉冲点亮灯管。</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="5.1"
          title="用光子公式由发射波长 λ 估算 LED 的最低开启压降（Scherz 5.1）"
          problem="某红外遥控 LED 波长 940nm，某翠绿 LED 波长 525nm，某蓝光 LED 波长 460nm。试估算它们对应的光子能量 E(eV) 与大致导通压降 Vf。"
          steps={[
            '940nm 红外：E ≈ 1240 ÷ 940 ≈ 1.32 eV ⇒ 实测导通压降约 1.2–1.5V（用 1.5V 干电池勉强点微亮）。',
            '525nm 翠绿：E ≈ 1240 ÷ 525 ≈ 2.36 eV ⇒ 氮化镓（InGaN）高亮度翠绿管实测 Vf 常在 2.8–3.2V 之间（算上内部接触电阻与串联压降，永远不会比 2.36V 低太多）。',
            '460nm 蓝光：E ≈ 1240 ÷ 460 ≈ 2.70 eV ⇒ 考虑芯片接触与势垒额外压降，实测蓝/白光 LED 导通压降都在 2.9–3.4V（单节 3V 纽扣电池几乎推不动！）。',
          ]}
          takeaway="为什么单节 3V CR2032 纽扣电池能轻松点亮红光 LED（1.9V）却点不亮甚至很暗才亮蓝光 LED（3.1V）？全被普朗克常数写死在物理定律里了！"
        />
      </section>

      {/* 5.3 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.3 发光二极管（LED）与激光二极管驱动（Scherz 5.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          LED 超过开启压降 <code>Vf</code> 后电流呈指数狂飙，必须<strong>限制电流</strong>！<strong>极常踩的新手坑：</strong>把 3 颗 LED 直接并联后共用一颗限流电阻——制造微差让导通电压最低那颗抢走所有电流烧毁，剩下两颗随之雪崩连锁烧断。正确做法是<strong>“多颗串联共享同股电流”</strong>或<strong>“每条并联支路各自配独立限流电阻”</strong>！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-5 space-y-3">
            <FormulaBox
              title="LED 串联限流电阻与功率计算"
              formula="R = (V_supply − N × V_f) / I_f   |   P_R = I_f² × R"
              vars={['N：串联同色 LED 颗数', '调节 LED 亮度请用 >200Hz PWM 快速闪烁，别用单纯降压调亮！']}
            />
            <div className="technical-card p-3.5 text-xs space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
              <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>实物辨认极性与激光二极管警告（5.3.5）</div>
              <p>直插长脚正、短脚负（边沿切平处为负）；贴片背面绿点 / 缺角 / T 字竖杠指负极！</p>
              <p>
                <strong>激光二极管 (Laser Diode)：</strong>光腔增益随电流极陡上升且极度畏惧静电（ESD）与瞬态尖峰！严禁像普通 LED 那样裸接电阻甚至热插拔，工程上靠封装内部自带的<strong>光电监控二极管（Monitor PD）</strong>形成<strong>自动功率控制（APC）闭环恒流源</strong>实时稳住光强。
              </p>
            </div>
          </div>

          <div className="md:col-span-7 technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">常见 LED 材料、波长与电气参数速查表（Scherz Table 5.1）</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1 pr-2">颜色 / 半导体材料</th>
                  <th className="py-1 pr-2">典型波长</th>
                  <th className="py-1 pr-2">正向压降 Vf</th>
                  <th className="py-1">典型耐压 / 用途</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['红外 (GaAs)', '850–940 nm', '1.2V – 1.5V', 'VR≈5V · 遥控/光耦内芯'],
                  ['标准红光 (GaAsP)', '630–660 nm', '1.8V – 2.0V', 'VR≈5V · 电源状态灯'],
                  ['橙/黄光 (AlGaInP)', '585–615 nm', '2.0V – 2.2V', 'VR≈5V · 告警指示灯'],
                  ['传统黄绿 (GaP)', '565–575 nm', '2.1V – 2.3V', 'VR≈5V · 面板状态灯'],
                  ['高亮翠绿/蓝 (InGaN)', '450–525 nm', '2.9V – 3.4V', 'VR≈5V · 炫彩背光'],
                  ['高亮白光 (蓝芯+荧光粉)', '宽谱白光', '3.0V – 3.4V', 'VR≈5V · 照明 (大功率需恒流)'],
                ].map(([c, wv, vf, vr]) => (
                  <tr key={c} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 pr-2 font-sans font-semibold">{c}</td>
                    <td className="py-1.5 pr-2" style={{ color: 'var(--accent-cobalt)' }}>{wv}</td>
                    <td className="py-1.5 pr-2" style={{ color: 'var(--accent-copper)' }}>{vf}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{vr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <WorkedExample
          number="5.2"
          title="用 12V 直流电源串联点亮 3 颗高亮度白光 LED（Scherz 5.3.4）"
          problem="白光 LED 正向压降 Vf = 3.2V，工作电流 If = 20mA (0.02A)。用 12V 驱动 3 颗串联，求限流电阻与功耗。"
          diagram={<Ex41LedSeriesVsParallelSvg />}
          steps={[
            '3 颗串联总压降 = 3 × 3.2V = 9.6V（电阻承担剩余压降 12 − 9.6 = 2.4V）。',
            '限流电阻 R = 2.4V / 0.020A = 120 Ω（刚好是标准 E12 阻值！），电阻发热 P = 0.02² × 120 = 0.048W。',
            '对比如果只接 1 颗白光到 12V：电阻要白吃走 8.8V 散发 0.176W 热量，效率极低；且一旦 3 颗并行共用 1 颗 40Ω 电阻，压降最小的那颗会抢电流先烧毁！',
          ]}
          takeaway="LED 反向耐压往往只有区区 5V，绝不像 1N4007 能扛上千伏，接在交流电路里必须反向并联保护二极管！"
        />
      </section>

      {/* 5.4 - 5.5 & 5.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.4–5.5 &amp; 5.7 光敏电阻、光电二极管（零偏 vs 反偏）与光电三极管（Scherz 5.4–5.5, 5.7）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">光电器件</th>
                <th className="py-1.5 pr-3">工作原理与输出特性</th>
                <th className="py-1.5 pr-3">响应速度</th>
                <th className="py-1.5">典型原理图接法</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['5.4 光敏电阻 (LDR / CdS)', '无极性硫化镉可变电阻：越亮阻值越小（黑夜 1MΩ → 强光几百Ω），但含镉不环保', '慢 (几十毫秒)', '固定电阻串联分压进比较器或 ADC'],
                ['5.5 光电二极管 · 光伏模式', '零偏压（两端短路进运放虚地）：线性极佳、暗电流噪声极低，适合弱光精密照度计', '中 (微秒级)', '阴极接运放反相端 −，阳极接地组成跨阻 TIA'],
                ['5.5 光电二极管 · 光导模式', '加反向偏压（如 −5V）：耗尽层变宽结电容骤降，响应快百倍但存在微弱暗电流', '极快 (纳秒级)', '38kHz 红外遥控接收、光纤高速数据、激光测距'],
                ['5.7 光电三极管 (Phototransistor)', '内部光电二极管自带 β 倍电流放大，光照直接输出毫安级集电极电流（通常仅引出 C/E 两脚）', '中 (几微秒)', '槽型光电码盘测速、寻迹小车、普通光耦输出端'],
              ].map(([n, o, s, app]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{o}</td>
                  <td className="py-2 pr-3 font-mono-tech">{s}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="5.3"
          title="分压器联动：用 10kΩ + LDR 光敏电阻设计天黑自动亮灯阈值"
          problem="10kΩ 固定电阻接在 +5V 上桥，LDR 接在下桥到 GND。LDR 白天阳光下 1kΩ，黑夜 100kΩ。分别求输出电压 Vout。"
          diagram={<Ex42LdrDividerSvg />}
          steps={[
            '白天（1kΩ）：Vout = 5.0V × 1 / (10 + 1) ≈ 0.45 V（低电平）。',
            '黑夜（100kΩ）：Vout = 5.0V × 100 / (10 + 100) ≈ 4.55 V（高电平！送进第 8 章施密特比较器即可稳定触发夜灯不闪烁）。',
          ]}
          takeaway="想“越亮电压越高”，只需把原理图里的 10kΩ 和 LDR 上下互换位置即可。"
        />
      </section>

      {/* 5.6 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.6 太阳能电池：I-V 特性曲线、阻塞/旁路二极管与 MPPT（Scherz 5.6）
        </h2>
        <SolarCellIvCurveSvg />

        <WorkedExample
          number="5.4"
          title="给 12V 蓄电池配太阳能板：要串联多少片硅电池？加什么二极管？"
          problem="单片晶体硅太阳能电池片晴天最大功率点工作电压约 V_mp = 0.50V（空载开路 0.6V）。给一只标称 12V（充满约 14.4V）电池充电，需要多少片电池串联？"
          steps={[
            '算肖特基阻塞二极管压降：为了防止夜晚无太阳时蓄电池通过太阳能板反向倒灌漏电发热，必须在正极串联 1 颗低压降肖特基二极管（如 SS34 / 1N5822，压降约 0.4V）。',
            '算总电压需求：充到 14.4V + 阻塞二极管 0.4V + 阴天压降余量 ≈ 16–18V 工作电压。',
            '所需串联片数 = 18V ÷ 0.50V/片 = 36 片（这就是市面上标准“12V 太阳能板”绝大多数正好由 36 片串联而成、标称 Vmp ≈ 18V / Voc ≈ 21.6V 的原因！）。',
            '如果多块板子或大片阵局部被树叶遮阴，每组还要反向并联一颗旁路二极管，防止被遮挡的那片成为高阻发热烧成“热斑”。',
          ]}
          takeaway="买 12V 太阳能板看到标称“18V”别以为卖家标错了——那正是留给充电控制器、线损和阻塞二极管的充裕压差。"
        />
      </section>

      {/* 5.8 - 5.9 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.8–5.9 光电晶闸管（LASCR/MOC3063）与强弱电光耦隔离（Scherz 5.8–5.9）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          原书 5.8 节介绍<strong>光电可控硅（LASCR）</strong>与<strong>双向光电可控硅（Opto-TRIAC）</strong>：相比普通光耦只能控制几十毫安直流，光耦触发大功率双向可控硅是无触点静音开关 220V 加热棒与调光灯的工业标准做法。<code>MOC3063</code> 内带过零检测电路，只等交流电刚好穿过 0V 时导通（几乎零电磁干扰 EMI）；而 <code>MOC3021</code> 不带过零，专门配合 MCU 过零中断做任意相位斩波调光！
        </p>

        <OptoTriacZeroCrossSvg />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常用光电隔离器件三剑客选型对照（5.9）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">型号分类</th>
                <th className="py-1.5 pr-3">最高速度</th>
                <th className="py-1.5">核心指标（CTR）与选型建议</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['普通晶体管光耦 (PC817)', '≤ 20 kHz', '极便宜！电流传输比 CTR = IC/IF 常按最低 50% 保守设计；只适合按键、继电器与开关电源反馈（跑 115200 串口必糊死！）'],
                ['高速逻辑光耦 (6N137)', '10 Mbps', '内含光电二极管 + 高速施密特比较器（注意需要两侧各自 5V 供电！），可隔离 UART / 常规 SPI'],
                ['数字磁耦/容耦 (ADuM1201)', '50–150 Mbps', '无 LED 光衰老化、超低功耗多通道双向隔离，高速 SPI / CAN / USB 隔离首选'],
              ].map(([m, sp, note]) => (
                <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{m}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{sp}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="5.5"
          title="3.3V MCU 经 PC817 光耦可靠驱动 24V 工业负载（CTR 保守计算）"
          problem="PC817 手册最低 CTR = 50% (0.5)。24V 侧需输出吸流 IC = 5mA（带动 4.7kΩ 上拉电阻），3.3V IO 经输入电阻 R_in 驱动光耦 LED (Vf = 1.2V)。求 R_in！"
          steps={[
            '按最低 CTR = 50% 计算刚好饱和所需最小输入电流：IF_min = IC ÷ CTR_min = 5mA ÷ 0.5 = 10mA。',
            '考虑 LED 多年老化光衰与低温余量 ×1.5 倍安全系数：取 IF = 15mA。',
            '限流电阻 R_in = (3.3V − 1.2V) ÷ 0.015A = 140 Ω（选用标准 120Ω 或 150Ω，此时单路 15mA 在 STM32/ESP32 IO 耐受范围内；若多路同时点亮需改为低边开漏吸收或用 N-MOS 助推！）。',
          ]}
          takeaway="如果忽略 CTR 随便接 1kΩ（仅 2.1mA），几年后光衰导致输出侧三极管半导通发烫、逻辑电平也拉不到 0V！"
        />
      </section>

      {/* 5.10 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.10 光纤通信：全内反射、数值孔径 NA 与塑料光纤接口（Scherz 5.10）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>为什么光纤连闪电都打不坏？</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              当电信号需要跨越变电站数万伏高压差、电机变频器强干扰区或户外防雷链路时，任何铜线屏蔽都会形成“地环路”。<strong>光纤</strong>中心为高折射率纤芯（<code>n1 ≈ 1.48</code>），外包低折射率包层（<code>n2 ≈ 1.46</code>），只要光线入射角落在接收锥内，就会在界面发生 <strong>100% 全内反射</strong>一路前进——完全塑料/玻璃绝缘，真正做到无限高电压隔离与零电磁泄漏！
            </p>
          </div>
          <div className="technical-card p-4 space-y-2">
            <FormulaBox
              title="光纤最大接收半角（数值孔径 NA）"
              formula="NA = sin(θ_max) = √(n1² − n2²)"
              vars={[
                '塑料光纤 (POF，如音频 Toslink)：芯径粗达 1mm、NA 大易耦合，配普通 650nm 红光 LED 即可跑百米',
                '单模玻璃光纤：芯径仅 9µm，只允许单条路径传输消除模式色散，配激光器直奔几十公里',
              ]}
            />
          </div>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '原理图里光耦两边为什么要画成两种不同的地符号（GND 和 PGND）？',
            a: '因为光耦的全部意义就是隔离两套地线！如果一不小心把两侧地全连成同一个 GND 网络，光耦就彻底白加了，浪涌照样顺着地线烧进单片机！',
          },
          {
            q: '为什么不能用 3W 大功率照明 LED 串个 10Ω 电阻直接通 5V 点亮？',
            a: 'LED 压降或电源稍微高 0.3V，电流就多出 300mA 引起剧烈过热光衰甚至烧毁。大功率照明 LED 务必选用专用恒流驱动 IC。',
          },
          {
            q: '用 MOC3063 驱动 220V 抽水泵或小电机，为什么关断后电机有时还会轻微嗡嗡转不停？',
            a: '因为电机是强感性负载，电流与电压相位错开，关断瞬间极高的电压变化率 dV/dt 会把双向可控硅重新误触发！按上图加上 39Ω + 10nF/630V 安规薄膜电容组成 RC Snubber 吸收电路，或换用专为感性负载优化的“三象限无缓冲 TRIAC（Snubberless TRIAC，如 BTA16-600BW）”。',
          },
          {
            q: '光伏发电板给蓄电池充电时，不加肖特基阻塞二极管会怎样？',
            a: '白天没问题，一到夜里没有光照，太阳能板等效成反向并联的二极管阵列和低阻漏电路径，蓄电池一夜之间就会顺着太阳能板放电放空！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图检查遇到光耦、变压器或光纤跨边界符号时，工具应允许两端挂载各自独立地网络名（如 <code>GND_HV</code> vs <code>GND_MCU</code>）而不误报断地；一旦检测到两侧共用同名地网，立即发出高危隔离失效警报。
        </p>
      </DevInsightCallout>
    </div>
  );
};
