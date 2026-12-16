import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Ex41LedSeriesVsParallelSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex42LdrDividerSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { SolarCellIvCurveSvg } from '../components/diagrams/BookmarkSupplementDiagrams';

export const Ch05Optoelectronics: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 05 · 光电子技术（Scherz 5.1–5.10）"
        title="第5章 光电子技术：光子物理、LED、光敏探测、太阳能、光耦隔离与光纤"
        subtitle="1:1 对齐第 5 章全部 10 节：从光子波长决定 LED 压降，到发光管禁直接并联铁律、光敏三剑客、太阳能 MPP 与防热斑二极管、PC817 强弱电隔离与光纤全反射。"
        sources={['Scherz Ch.5.1–5.10 光电子技术']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '5.1–5.2 光子简介与传统灯具' },
          { id: 'sec-2', label: '5.3 发光二极管（LED）' },
          { id: 'sec-3', label: '5.4–5.5 & 5.7 光敏电阻/管/三极管' },
          { id: 'sec-4', label: '5.6 太阳能电池（I-V 与二极管）' },
          { id: 'sec-5', label: '5.8–5.9 光电晶闸管与光耦隔离' },
          { id: 'sec-6', label: '5.10 光纤通信原理' },
        ]}
      />

      {/* 5.1 - 5.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.1–5.2 光子波长物理与传统照明灯具（Scherz 5.1–5.2）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>光子能量公式与 LED 颜色电压之谜（5.1）</div>
            <FormulaBox title="普朗克光子能量方程" formula="E = h·ν = h·c / λ" />
            <p style={{ color: 'var(--text-secondary)' }}>
              波长 <code>λ</code> 越短，单个光子能量越高！所以激发它所需的半导体能隙与 LED 导通电压 <code>Vf</code> 也越高：<strong>红外 ~1.2V → 红光 ~1.8V → 绿黄 ~2.1V → 蓝/白/紫外 ~3.0–3.4V</strong>，背后全由物理波长决定！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>传统灯具的电路脾气（5.2）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>白炽灯/卤素灯：</strong>钨丝冷态电阻只有热态的 1/10！通电瞬间有巨大冷态涌流（选用固态开关驱动必须按 5–10 倍冷态涌流留余量）。</li>
              <li><strong>氖泡（Neon）：</strong>约 70–90V 气体击穿发光，串联 <code>100kΩ–220kΩ</code> 电阻可直接做 220V 市电通电指示灯（极便宜耐用）。</li>
              <li><strong>荧光灯：</strong>负阻气体放电，必须配镇流器限流，正逐步被高效 LED 替代。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5.3 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.3 发光二极管（LED）：限流公式、极性辨认与严禁直接并联（Scherz 5.3）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          LED 超过开启压降 <code>Vf</code> 后电流呈指数狂飙，必须<strong>限制电流</strong>！<strong>极常踩的新手坑：</strong>把 3 颗 LED 直接并联后共用一颗限流电阻——制造微差让导通电压最低那颗抢走所有电流烧毁，剩下两颗随之雪崩连锁烧断。正确做法是<strong>“多颗串联共享同股电流”</strong>或<strong>“每条并联支路各自配独立限流电阻”</strong>！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 space-y-3">
            <FormulaBox
              title="LED 串联限流电阻与功率计算"
              formula="R = (V_supply − N × V_f) / I_f   |   P_R = I_f² × R"
              vars={['N：串联同色 LED 颗数', '调节 LED 亮度请用 >200Hz PWM 快速闪烁，别用降压方式！']}
            />
            <div className="technical-card p-3.5 text-xs space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>实物辨认 LED 正负极</div>
              <p>直插长脚正、短脚负（边沿切平处为负）；贴片背面绿点 / 缺角 / T 字竖杠指负极！</p>
            </div>
          </div>

          <div className="md:col-span-6 technical-card p-4 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1">LED 颜色 / 材料</th>
                  <th className="py-1">正向压降 Vf</th>
                  <th className="py-1">反向耐压</th>
                </tr>
              </thead>
              <tbody className="font-mono-tech">
                {[
                  ['红外发射管 (GaAs)', '1.2V – 1.5V', '通常仅 5V!'],
                  ['标准红光 / 橙光', '1.8V – 2.0V', '5V'],
                  ['黄光 / 普通黄绿', '2.0V – 2.2V', '5V'],
                  ['高亮度蓝 / 白 / 翠绿', '2.9V – 3.4V', '5V (易反穿!)'],
                ].map(([c, vf, vr]) => (
                  <tr key={c} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 font-sans font-semibold">{c}</td>
                    <td className="py-1.5" style={{ color: 'var(--accent-copper)' }}>{vf}</td>
                    <td className="py-1.5" style={{ color: 'var(--accent-red)' }}>{vr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <WorkedExample
          number="5.1"
          title="用 12V 直流电源串联点亮 3 颗高亮度白光 LED（Scherz 5.3.4）"
          problem="白光 LED 正向压降 Vf = 3.2V，工作电流 If = 20mA (0.02A)。用 12V 驱动 3 颗串联，求限流电阻与功耗。"
          diagram={<Ex41LedSeriesVsParallelSvg />}
          steps={[
            '3 颗串联总压降 = 3 × 3.2V = 9.6V（电阻承担剩余压降 12 − 9.6 = 2.4V）。',
            '限流电阻 R = 2.4V / 0.020A = 120 Ω（刚好是标准 E12 阻值！），电阻发热 P = 0.02² × 120 = 0.048W。',
            '对比如果只接 1 颗白光到 12V：电阻要白吃走 8.8V 散发 0.176W 热量，效率极低。',
          ]}
          takeaway="LED 反向耐压往往只有区区 5V，绝不像 1N4007 能扛上千伏，高压接反瞬间击穿！"
        />
      </section>

      {/* 5.4 - 5.5 & 5.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.4–5.5 &amp; 5.7 光敏电阻、光电二极管与光电三极管（Scherz 5.4–5.5, 5.7）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">光电器件</th>
                <th className="py-1.5 pr-3">输出特性</th>
                <th className="py-1.5 pr-3">响应速度</th>
                <th className="py-1.5">典型原理图场景</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['5.4 光敏电阻 (LDR / CdS)', '无极性可变电阻：越亮阻值越小（1MΩ→几百Ω）', '慢 (几十毫秒)', '楼道夜灯、自动窗帘光强检测（固定电阻串联分压）'],
                ['5.5 光电二极管 (Photodiode)', '反向偏置工作，产生线性微安级光电流', '极快 (纳秒级!)', '遥控器接收头、高速光纤通信、激光测距（配运放跨阻 I-V 放大）'],
                ['5.7 光电三极管 (Phototransistor)', '自带 β 倍放大，光照直接输出毫安电流', '中等 (微秒级)', '槽型光电码盘测速、光耦内部接收端（一般仅引出 C/E 两脚）'],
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
          number="5.2"
          title="分压器联动：用 10kΩ + LDR 光敏电阻设计天黑自动亮灯阈值"
          problem="10kΩ 固定电阻接在 +5V 上桥，LDR 接在下桥到 GND。LDR 白天阳光下 1kΩ，黑夜 100kΩ。分别求输出电压 Vout。"
          diagram={<Ex42LdrDividerSvg />}
          steps={[
            '白天（1kΩ）：Vout = 5.0V × 1 / (10 + 1) ≈ 0.45 V（低电平）。',
            '黑夜（100kΩ）：Vout = 5.0V × 100 / (10 + 100) ≈ 4.55 V（高电平！送进比较器即可点亮夜灯）。',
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
          number="5.3"
          title="给 12V 铅酸/磷酸铁锂蓄电池配太阳能板：要串联多少片硅电池？加什么二极管？"
          problem="单片晶体硅太阳能电池片晴天最大功率点工作电压约 V_mp = 0.50V（空载开路 0.6V）。给一只标称 12V（充满约 14.4V）电池充电，需要多少片电池串联？为什么输出端还要多加一颗肖特基二极管？"
          steps={[
            '算肖特基阻塞二极管压降：为了防止夜晚无太阳时蓄电池通过太阳能板反向倒灌漏电发热，必须在正极串联 1 颗低压降肖特基二极管（如 SS34 / 1N5822，压降约 0.4V）。',
            '算总电压需求：充到 14.4V + 阻塞二极管 0.4V + 线损余量 ≈ 16–18V 直流峰值工作电压。',
            '所需串联片数 = 18V ÷ 0.50V/片 = 36 片（这就是市面上标准“12V 太阳能板”绝大多数正好由 36 片电池串联而成、标称 Vmp ≈ 18V / Voc ≈ 21.6V 的原因！）。',
            '如果多块板子或大片阵局部被树叶/鸟屎遮阴，每组还要反向并联一颗旁路二极管，防止被遮挡的那片成为高阻发热烧成“热斑”。',
          ]}
          takeaway="买 12V 太阳能板看到标称“18V”别以为卖家标错了——那正是留给充电控制器、线损和阻塞二极管的充裕压差。"
        />
      </section>

      {/* 5.8 - 5.9 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.8–5.9 光电晶闸管与强弱电防火墙 PC817 光耦隔离（Scherz 5.8–5.9）
        </h2>
        <div className="technical-card p-5 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6 rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <svg viewBox="0 0 380 155" className="w-full h-auto">
                <rect x="110" y="15" width="160" height="120" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2" />
                <line x1="190" y1="15" x2="190" y2="135" stroke="var(--accent-copper)" strokeWidth="2" strokeDasharray="5 3" />
                <text x="190" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-copper)">5000V 电气隔离屏障 (两边GND分离)</text>
                <text x="16" y="54" fontSize="10" className="font-mono-tech" fill="var(--accent-cobalt)">3.3V_IO</text>
                <line x1="65" y1="50" x2="80" y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
                <rect x="80" y="42" width="24" height="16" rx="2" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
                <text x="92" y="38" textAnchor="middle" fontSize="8" className="font-mono-tech" fill="var(--text-muted)">R_in</text>
                <line x1="104" y1="50" x2="145" y2="50" stroke="var(--svg-wire)" strokeWidth="2" />
                <polygon points="135,50 155,50 145,74" fill="var(--accent-copper-soft)" stroke="var(--accent-copper)" strokeWidth="2" />
                <line x1="135" y1="74" x2="155" y2="74" stroke="var(--accent-copper)" strokeWidth="2.2" />
                <polyline points="145,74 145,105 70,105" fill="none" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="18" y="108" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">GND_弱电</text>
                <path d="M 164 60 L 204 60 M 198 56 L 204 60 L 198 64" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
                <path d="M 164 72 L 204 72 M 198 68 L 204 72 L 198 76" fill="none" stroke="var(--accent-copper)" strokeWidth="1.8" />
                <text x="295" y="42" fontSize="10" className="font-mono-tech" fill="var(--accent-red)">24V_工业</text>
                <line x1="235" y1="45" x2="235" y2="98" stroke="var(--svg-wire)" strokeWidth="2.2" />
                <line x1="235" y1="62" x2="215" y2="48" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="235" y1="80" x2="215" y2="96" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="235" y1="45" x2="290" y2="45" stroke="var(--accent-red)" strokeWidth="2" />
                <line x1="235" y1="98" x2="310" y2="98" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="315" y="102" fontSize="9.5" className="font-mono-tech" fill="var(--text-muted)">GND_强电</text>
              </svg>
            </div>
            <div className="md:col-span-6 text-xs space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                <strong>光耦核心参数 CTR（电流传输比）：</strong><code>CTR = IC / IF × 100%</code>。PC817 随着光衰与高温会退化，工程上永远按手册最低 CTR（如 50%）再打余量来算输入电阻！
              </p>
              <p>
                <strong>5.8 光电晶闸管 / 双向可控硅光耦：</strong><code>MOC3063</code> 内带过零检测，只在 220V 电压经过 0V 时开启交流负载几乎零干扰；<code>MOC3021</code> 无过零检测，专供调光器做相位延迟斩波！
              </p>
            </div>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">隔离器件三剑客选型对照</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">型号分类</th>
                <th className="py-1.5 pr-3">最高速度</th>
                <th className="py-1.5">特点与选型建议</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['普通晶体管光耦 (PC817)', '≤ 20 kHz', '极便宜！只适合按钮隔离、继电器与电源反馈（跑 115200 串口必糊死！）'],
                ['高速逻辑光耦 (6N137)', '10 Mbps', '内含光电二极管+高速比较器，可隔离 UART / 常规 SPI'],
                ['数字磁耦/容耦 (ADuM1201)', '50–150 Mbps', '无 LED 光衰、低功耗多通道，隔离 SPI / CAN / USB 首选'],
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
          number="5.4"
          title="3.3V MCU 经 PC817 光耦可靠驱动 24V 工业负载"
          problem="PC817 最低 CTR = 50% (0.5)。24V 侧需输出吸流 IC = 5mA，3.3V IO 经输入电阻 R_in 驱动光耦 LED (Vf = 1.2V)。求 R_in 最大值！"
          steps={[
            '按最低 CTR = 50% 计算所需输入电流：IF_min = 5mA / 0.5 = 10mA。',
            '考虑 LED 光衰与低温余量 ×1.5 倍：取 IF = 15mA ⇒ R_in = (3.3V − 1.2V) / 0.015A = 140 Ω（选用 120Ω 或 150Ω）。',
          ]}
          takeaway="如果忽略 CTR 随便接 1kΩ，几年后光衰导致输出侧无法饱和，开关会半死不活发热。"
        />
      </section>

      {/* 5.10 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          5.10 光纤通信：全内反射与极致抗干扰隔离（Scherz 5.10）
        </h2>
        <div className="technical-card p-4 text-xs leading-relaxed space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
          <p>
            当电信号穿过高压变电站或雷击高危区时，哪怕普通铜线屏蔽也拦不住强电磁脉冲。<strong>光纤</strong>靠高折射率纤芯与低折射率包层之间的<strong>全内反射</strong>把光脉冲锁在丝线里传输：完全绝缘、零地环路、不受任何电磁干扰！DIY 与音响领域常用几毫米粗的<strong>塑料光纤（如 Toslink 数字音频接口）</strong>配合普通红光 LED 收发头，免去昂贵的玻璃熔接机即可做百米内极致强弱电通信隔离。
          </p>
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
            q: '为什么不能用 PC817 光耦传 115200 波特率串口数据？',
            a: 'PC817 上升/下降沿慢达 4–18µs，而 115200bps 每一位宽只有 8.7µs！波形会畸变成三角波全丢包，请改用 6N137 或数字隔离器。',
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
