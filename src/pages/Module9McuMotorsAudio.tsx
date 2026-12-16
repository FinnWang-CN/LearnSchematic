import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { HBridgeMotorLab } from '../components/diagrams/HBridgeMotorLab';
import { ButtonClampAndMicSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex91SpeakerCrossoverSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Atmega328MinimalSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Module9McuMotorsAudio: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 09 · 通信总线、电机驱动与音频电路"
        title="UART / SPI / I²C 与 RS-485 差分总线、H 桥电机及音频分频"
        subtitle="一站式对比五大通信总线并避开 TX-TX 短接坑，学会按键消抖与端口钳位、对比 L298N 与 TB6612 电机驱动发热量，掌握麦克风偏置与音箱分频计算。"
        sources={['Scherz Ch.13 微控制器接口', 'Scherz Ch.14 电机', 'Scherz Ch.15 音频', 'Scherz Ch.16 模块化电子']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '9.1 UART/SPI/I²C 与 RS-485/CAN' },
          { id: 'sec-2', label: '9.2 按键、编码器与端口过压保护' },
          { id: 'sec-3', label: '9.3 H 桥、舵机与步进电机' },
          { id: 'sec-4', label: '9.4 麦克风、功放类型与分频例题' },
          { id: 'sec-5', label: '9.5 单片机架构、Arduino 与脱板最小系统' },
          { id: 'sec-6', label: '9.6 模块化电子：专用 IC、Breakout 与开源硬件' },
        ]}
      />

      {/* 9.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.1 板内三大串行总线（UART / SPI / I²C）与远距离差分总线（Scherz 13.5.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>UART (串口 · 2 根线)</div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <rect x="8" y="14" width="54" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="35" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="158" y="14" width="54" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="185" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">模块</text>
              <line x1="62" y1="28" x2="158" y2="54" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <line x1="62" y1="54" x2="158" y2="28" stroke="var(--accent-copper)" strokeWidth="2" />
              <text x="110" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-red)">TX 必须交叉接 RX!</text>
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>异步点对点（几 kbps~数 Mbps）：</strong>双方靠预设波特率（如 115200）对齐时序，一定要记住发送 <code>TX</code> 接对方接收 <code>RX</code>，同时必须共地（GND）！
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>SPI (高速总线 · 4 根线)</div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <rect x="8" y="10" width="54" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="35" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="158" y="10" width="54" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="185" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">Flash/屏</text>
              {[20, 34, 48, 62].map((y, idx) => (
                <g key={y}>
                  <line x1="62" y1={y} x2="158" y2={y} stroke="var(--accent-emerald)" strokeWidth="1.7" />
                  <text x="110" y={y - 2} textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">
                    {['MOSI', 'MISO', 'SCK', 'CS (片选)'][idx]}
                  </text>
                </g>
              ))}
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>同步推挽全双工（10~80MHz）：</strong>驱动屏幕、SD 卡、Nor Flash 首选。每多挂 1 个从机多占 1 根 <code>CS</code> 线；推挽驱动无需上拉电阻（注意 <code>MOSI</code> 接从机 <code>MOSI/SDI</code> 不交叉）。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>I²C (省线总线 · 2 根线+上拉)</div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="110" y="14" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+3.3V 经 4.7k 上拉!</text>
              <line x1="20" y1="42" x2="200" y2="42" stroke="var(--accent-copper)" strokeWidth="2" />
              <line x1="20" y1="62" x2="200" y2="62" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <rect x="20" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="42" y="52" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="92" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="114" y="52" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">传感器</text>
              <rect x="158" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="180" y="52" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">OLED</text>
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>开漏多设备共享（100k~400kHz）：</strong>只用两根线即可挂几十个传感器（<code>SDA</code> 接 <code>SDA</code>）。必接上拉电阻，注意芯片 7 位 I²C 地址不要冲突。
            </p>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">五大硬件通信总线一站式选型对照表</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">总线名</th>
                <th className="py-1.5 pr-3">信号线数量</th>
                <th className="py-1.5 pr-3">典型距离 &amp; 速度</th>
                <th className="py-1.5">最大挂接数 &amp; 首选用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['UART (TTL)', '2 根 (TX/RX+GND)', '板内/短线 <1m · ≤3Mbps', '仅点对点 (1对1) · 调试打印、GPS、蓝牙/Wi-Fi 透传模块'],
                ['I²C', '2 根 (SDA/SCL+上拉)', '板内 <30cm · 100k~400kHz', '理论上百个 (靠 7位地址区分) · 温湿度、陀螺仪、OLED 小屏'],
                ['SPI', '4+N 根 (每多1从机+1 CS)', '板内 <30cm · 10~80MHz', '多个 (靠独立 CS 线) · 彩屏刷新、Flash 字库、高速 ADC'],
                ['RS-485', '2 根差分双绞线 (A/B)', '室外工业 1200 米 · ≤10Mbps', '32~256 个节点 · 工厂 Modbus 传感器、楼宇电表、远程控制'],
                ['CAN 总线', '2 根差分 (CANH/CANL)', '车载/抗扰 40m~1km · 1Mbps', '多主机仲裁防撞 · 汽车电控、无人机电调、机械臂关节通信'],
              ].map(([bus, wires, dist, app]) => (
                <tr key={bus} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{bus}</td>
                  <td className="py-2 pr-3">{wires}</td>
                  <td className="py-2 pr-3 font-mono-tech">{dist}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="technical-card p-4 space-y-2 text-xs leading-relaxed">
          <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>延伸到板外长距离工业通信：为什么 RS-485 / CAN 能跑 1000 米不出错？</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            普通的 UART/SPI/I²C 都是“单端对地信号”，拉出板子几米远就会被电机电磁噪声淹没，还会因为两头地电位差死机。
            工业现场的 <strong>RS-485（如 MAX485）</strong> 与 <strong>汽车 CAN 总线</strong>改用<strong>差分双绞线（A/B 或 CANH/CANL）</strong>：发送端把信号一正一反同时发到两根紧绞在一起的线上，外部噪声会同时同向叠加到两根线上，接收端只要计算 <code>V(A) − V(B)</code> 就把噪声完美相减抵消！
            <strong className="ml-1">原理图经典标志：</strong>总线的最首端和最末端芯片 A/B 之间，一定会并联一颗 <strong><code>120Ω</code> 终端匹配电阻</strong>，用来吸收线缆末端反射波！
          </p>
        </div>
      </section>

      {/* 9.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.2 人机交互与端口保护：按键消抖、旋转编码器与钳位保护（Scherz 13.5）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>机械按键硬件消抖 &amp; 编码器</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              机械弹片按下弹跳持续 5–15ms：硬件并联 <code>100nF</code> 电容配合 <code>10kΩ</code> 上拉可滤平抖动；旋钮式正交编码器输出相位差 <code>90°</code> 的 A/B 两路方波，根据谁先翻边判断顺/逆时针旋转。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>矩阵键盘防鬼键二极管 (13.5.1)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              4×4 扫描矩阵同时按 3 键时电流会倒窜误判出第 4 键（Ghosting）。在每个按键开关旁串联一颗 <code>1N4148</code> 小信号二极管，就能彻底实现全键无冲！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>ADC 输入过压双二极管钳位保护</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              担心外部误插高压烧毁 MCU 的 ADC 脚？在输入线串联 <code>1kΩ</code> 限流电阻，再接两颗肖特基二极管（<code>BAT54S</code>）分别指向 <code>3.3V</code> 和 <code>GND</code>，电压被死死钳在 <code>-0.3V ~ +3.6V</code> 安全区！
            </p>
          </div>
        </div>

        <ButtonClampAndMicSvg />

        <FormulaBox
          title="按键硬件消抖 RC 时间常数核算公式"
          formula="τ = R_pullup × C_debounce   (一般应使 2τ ~ 3τ 大于机械弹片抖动时长 5~15ms)"
        />

        <WorkedExample
          number="9.1"
          title="对比按键消抖用 10kΩ + 100nF 还是 10kΩ + 1µF？"
          problem="常见微动开关按下瞬间弹片会物理弹跳 10ms 左右。如果用 10kΩ 上拉电阻配 100nF 电容，时间常数够不够滤干净？如果手速很快连击按键，换 1µF 又有什么副作用？"
          steps={[
            '使用 10kΩ + 100nF 时：τ = 10kΩ × 0.1µF = 1.0 ms（完全回弹充至 95% 仅需 3τ = 3 ms）。对于极其破旧、弹跳长达 10ms 的劣质按钮，100nF 略显偏小，往往需要配合软件延时再滤一次。',
            '使用 10kΩ + 1µF 时：τ = 10kΩ × 1µF = 10 ms（稳稳盖住 10ms 以上抖动！），且每次按下通过按钮对地瞬间放电时，建议给按钮串联一颗 100Ω 小电阻，防止 1µF 电容放电电流冲击按钮触点火花！',
          ]}
          takeaway="极度省料场景：硬件只保留 10kΩ 上拉 + 100nF 滤高频静电干扰，具体 15ms 消抖交给单片机定时器软件完成最划算！"
        />
      </section>

      {/* 9.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.3 电机控制全家桶：H 桥、主流驱动对比、舵机与步进电机（Scherz Ch.14）
        </h2>
        <HBridgeMotorLab />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">新手电机驱动芯片选型对比（别再盲目抄 20 年前的 L298N ！）</h3>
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
                ['L298N (老式 BJT 桥)', '双极型 BJT · 固定吃掉 2~3.5V!', '2A (需巨大散热片)', '体积大、效率极低、电池供电狂发热掉压！只适合学习原理不建议新项目用'],
                ['TB6612FNG (MOS 桥)', 'MOSFET · 内阻约 0.5Ω', '1.2A (峰值 3.2A)', '便宜小巧不怎么发热！智能小车双轮直流电机首选'],
                ['DRV8833 / DRV8871', '低内阻 MOSFET · 0.2~0.56Ω', '1.5A / 3.6A', '自带过流/过热/欠压全面保护，现代消费品与机器人主力'],
                ['TMC2209 (步进驱动)', '256 微步静音 MOSFET 驱动', '2A RMS', '3D 打印机与精密云台步进电机绝对神器，丝滑运行彻底听不到噪音！'],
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
          number="9.2"
          title="为什么同样跑 2.0A 直流电机，L298N 烫到冒烟，而 MOSFET H 桥几乎不烫？"
          problem="一台 12V 直流减速电机满载吸取 I = 2.0A 电流。对比老式 BJT H 桥（L298N：上下两颗三极管共吃掉约 V_drop = 2.5V）与一颗低内阻 MOSFET H 桥（上下两管总导通内阻仅 R_total = 0.04Ω）。各自损失多大功率与电压？"
          steps={[
            'L298N 损失：电机实际只拿到 12V − 2.5V = 9.5V（慢了不少！），芯片自身发热 P = V_drop × I = 2.5V × 2.0A = 5.0 W，必须拧超大铝散热片！',
            'MOSFET 桥损失：压降仅 I × R_total = 2.0A × 0.04Ω = 0.08V（电机几乎吃满 11.92V！），驱动板总发热仅 P = 2.0² × 0.04Ω = 0.16 W（比 L298N 省热 31 倍！）。',
          ]}
          takeaway="如果电池做小车续航，把 L298N 换成 MOSFET 驱动，小车不仅跑得更有劲，续航也能直接拉长一大截！注意按电流选型：≤ 1.2A 的小电机用 TB6612FNG；像本题 2A 级的电机要换 DRV8871（3.6A）或分立 MOSFET H 桥。"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>PWM 调速为什么避开 1kHz？(14.2)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              如果用 1kHz–5kHz PWM 驱动电机，电机线圈会跟着磁致伸缩发出刺耳尖锐的嗡嗡啸叫！把 PWM 频率调到人耳听不到的 <strong>20kHz~25kHz 以上</strong>（同时确保 MOSFET 开关损耗不过高），电机就彻底安静了。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>航模舵机 50Hz / 1–2ms 协议 (14.4)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              输入固定 <code>50Hz</code>（周期 20ms）信号：高电平 <code>1.0ms → 0°</code>、<code>1.5ms → 90°</code>、<code>2.0ms → 180°</code>。切记舵机堵转瞬间电流可达 1–2A，务必独立供电，绝不能从 MCU 的 3.3V/5V LDO 引脚借电！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>步进电机识别与细分驱动 (14.5–14.9)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              拿到未知 4 线步进电机，用万用表通断档测出哪两根线是一组线圈。配双 H 桥细分驱动器（如 TMC2209），通过正弦微步电流控制让电机丝滑静音且精准到每转几千步！
            </p>
          </div>
        </div>
      </section>

      {/* 9.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.4 音频电子学：麦克风偏置、四大功放分类与音箱分频计算（Scherz Ch.15）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">功放类型</th>
                <th className="py-1.5 pr-3">效率</th>
                <th className="py-1.5">原理特点与音质表现</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['A 类 (Class A)', '仅 20%–25%', '晶体管永远导通，失真极小音质发烧，但待机也烫得能煎鸡蛋。'],
                ['B 类 (Class B)', '~78%', '上下管推挽各自管半周，但在 0V 交界处有 0.7V 死区产生严重“交越失真”。'],
                ['AB 类 (如 LM386/TDA2030)', '~50%–65%', '给推挽管加微小偏置消除交越失真，兼顾高音质与实用效率（桌面音箱主力）。'],
                ['D 类数字功放 (如 PAM8403)', '高达 90%+', '用几百 kHz 高频 PWM 开关输出再经 LC 滤波推喇叭，手机/蓝牙音箱冰凉省电标配！'],
              ].map(([t, eff, d]) => (
                <tr key={t} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{t}</td>
                  <td className="py-2 pr-3 font-mono-tech">{eff}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BookCallout source="Scherz 15.2 & 15.4.4 · 驻极体麦克风与消除 50Hz 哼声">
          <p>
            <strong>驻极体麦克风（ECM）：</strong>内部自带一颗需要直流偏置的 JFET，原理图上正极必须接一颗 <code>2.2kΩ~10kΩ</code> 电阻到干净电源（注意电源加 RC 滤波防纹波变底噪），再用一颗 <code>1µF</code> 隔直电容只让交流声音波形进入运放！<br />
            <strong>减少音频 50Hz 交流哼声：</strong>音频屏蔽线单端接地避免形成地环路，模拟地（AGND）与电源大电流地分开走线并在电源处单点汇聚。
          </p>
        </BookCallout>

        <WorkedExample
          number="9.3"
          title="为 8Ω 高音扬声器设计 2kHz 一阶电容高通分频器（Scherz 15.9）"
          problem="高音喇叭如果直接接到全频功放上，低频大能量声波会烧毁脆弱的高音音圈。已知高音喇叭等效阻抗 R_spk = 8Ω，需要串联一颗无极性薄膜电容把 2kHz 以下的低音挡在外面。求电容容值！"
          diagram={<Ex91SpeakerCrossoverSvg />}
          steps={[
            '在截止频率 fc = 2000Hz 处，需要电容容抗恰好等于喇叭阻抗 Xc = R_spk = 8Ω。',
            '由容抗公式 Xc = 1 / (2π · fc · C) ⇒ C = 1 / (2 × 3.1416 × 2000Hz × 8Ω) ≈ 9.95 µF。',
            '选取最接近的标准无极性电容值 C = 10 µF（注意：这里绝不能用有极性的普通铝电解电容，必须使用无极性薄膜电容或专用无极性音频分频电容 NP！）。',
          ]}
          takeaway="串联电容阻低通高（保护高音喇叭）；串联电感阻高通低（喂给低音炮），这就是两分频音箱里最经典的 LC 分频器原理。"
        />
      </section>

      {/* 9.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.5 单片机内部结构、Arduino Uno 与脱板最小系统（Scherz 13.1–13.4）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          单片机（MCU）本质上就是“塞在一颗芯片里的微型电脑”——把 <strong>CPU、掉电不丢的程序存储器（Flash/OTP）、掉电清空的运行内存（SRAM）、少许非易失数据区（EEPROM）、定时器/PWM、中断控制器、串口/SPI/I²C 与 ADC</strong> 全封装在同一块硅片上。画原理图时，MCU 符号引脚应<strong>按功能分区排列</strong>（电源、复位、时钟、总线、GPIO），绝不要照着实物封装顺序乱连一气！
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>小钢炮 ATtiny85 与 RESET 铁律（13.2.1）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>仅 8 个引脚，含 8kB Flash、512B EEPROM、512B SRAM（原书表曾偶作 256B，以 Microchip 官方手册为准），所有 IO 都支持 ADC 或 USI 串行，深度休眠耗电低至 <strong>0.1µA</strong>。</li>
              <li>自带内部振荡器，连外部晶振都可省掉（只需去耦电容 + 6 针 ICSP 下载口）。</li>
              <li><strong>死命令：</strong><code>RESET</code> 引脚必须经 <code>10kΩ</code> 电阻上拉到 VCC，<strong>绝不能直接拿导线硬连 VCC！</strong>否则烧录器无法把 RESET 拉低而彻底变砖锁死。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>PIC 哈佛架构与编译/解释/Bootloader（13.2.2）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>哈佛架构（如 PIC）：</strong>指令总线与数据总线分离，CPU 执行当前指令时能同时预取下一条指令（如 20MHz 时钟跑出 5 MIPS）。</li>
              <li><strong>编译器（C/C++）：</strong>电脑直接编成机器码最快，但换代码需整包重烧；<strong>解释器（BASIC Stamp / MicroPython）：</strong>边读边译慢但交互调试直观。</li>
              <li><strong>Bootloader：</strong>预先烧在芯片里的几百字节引导程序，上电先偷看串口有没有新固件——这正是 Arduino 插上 USB 就能直接写程序、不用外置烧录器的秘密！</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>Arduino Uno 引脚与电流边界（13.4）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>主控为 28 脚 <strong>ATmega328P</strong>（32kB Flash、2kB SRAM、1kB EEPROM、16MHz、6 路 10-bit ADC）。</li>
              <li><strong>两个高频踩坑引脚：</strong><code>D0(RX)/D1(TX)</code> 与 USB 下载串口复用（接外部传感会害得程序下载失败！）；<code>A4/A5</code> 与硬件 I²C（SDA/SCL）共用。</li>
              <li><strong>电流天花板（通用数据手册安全值）：</strong>单脚建议 ≤ <strong>20mA</strong>（绝对极限 40mA），整颗芯片 VCC/GND 总和 <strong>≤ 200mA</strong>，舵机电机必须外接电源！</li>
            </ul>
          </div>
        </div>

        <Atmega328MinimalSvg />

        <WorkedExample
          number="9.4"
          title="单片机端口总电流预算：为什么 8 颗 LED 同时亮不能每颗都给 20mA？（Scherz 13.2）"
          problem="某 5V 单片机的 Port B（P0–P7）8 个引脚分别驱动 1 颗红光 LED（Vf = 2.0V）。数据手册写着：单脚最大拉电流 20mA，但 Port B 整组端口输出总电流上限只有 40mA！如果 8 颗 LED 要同时点亮，每颗最大允许多少电流、限流电阻选多大？"
          steps={[
            '按整组端口上限平分：每颗 LED 最大安全电流 = 40mA ÷ 8 = 5 mA（远低于单脚 20mA 上限，双条件都满足）。',
            '计算所需限流电阻：R = (5.0V − 2.0V) ÷ 0.005A = 600 Ω。',
            '向上圆整到标准 E24 阻值 R = 680 Ω，此时实测单颗电流 = 3.0V ÷ 680Ω ≈ 4.4 mA，8 颗合起来 35.3mA < 40mA 安全裕量充足！',
            '反例警示：如果新手只顾着单脚算 150Ω (20mA)，8 颗全亮时端口灌出 160mA 超限 4 倍，轻量电压塌陷重启、严重直接烧毁芯片内部电源引线键合丝！',
          ]}
          takeaway="原理图检查负载能力一定要查三层天花板：① 单引脚极限；② 同组 Port 合计电流极限；③ 整片 VCC/GND 总引脚电流极限。"
        />
      </section>

      {/* 9.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          9.6 模块化电子：别重复造轮子——专用 IC、Breakout 与开源硬件（Scherz Ch.16）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          成熟硬件工程师画新板前第一件事不是画电路，而是上元器件库（Octopart、立创商城）搜“有没有专用集成芯片 IC 把整堆电阻三极管打包成一颗？”其次再判断要不要买现成模块。<strong>Breakout 转接板</strong>只是把极小的 QFN/BGA 贴片芯片引成 2.54mm 标准排针方便插面包板；而<strong>功能模块（Module）</strong>通常已集成稳压器、去耦电容、电平转换甚至屏蔽罩，拿来就能直接和单片机通信。
        </p>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">常见现成无线 / 音频功能模块特征与连线规范（Scherz 16.2）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">模块种类</th>
                <th className="py-1.5 pr-3">通信与电平特性</th>
                <th className="py-1.5 pr-3">典型距离 / 能力</th>
                <th className="py-1.5">为什么买现成模块 &amp; 原理图注意</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['433 / 315 MHz 射频', '单向发送→接收对模块，2–8 kbps', '开阔地约 90m（室内缩短）', '极便宜但无纠错无回传；需双向通信请改收发一体模组'],
                ['蓝牙串口 (HC-05/BLE)', '模块芯片 3.3V；带底板可兼容 5V TTL', '10m 左右无线串口直连手机', '若买裸 3.3V 模块接 5V MCU，务必补 TX 分压或电平转换'],
                ['XBee / Zigbee 模组', '透明无线 UART 串口，支持 Mesh 组网', '数百米至公里级稳定穿墙', '射频 50Ω 天线匹配与 FCC/CE/SRRC 认证极其烧钱，直接贴成品模块最快过审！'],
                ['GSM / 4G 蜂窝模组', 'AT 指令串口控制 + 独立 SIM 卡座', '全球有基站处发短信/联网', '发射瞬间峰值电流高达 ~2A！原理图必须配 470µF–1000µF 储能大电容与宽电源路径'],
                ['D 类音频功放模块', '内置高效开关功放（如 2×3W 成品板）', '直接驱动 4–8Ω 喇叭几乎不发热', '注意共地环路引起的 50/60Hz 交流嗡嗡声'],
              ].map(([m, c, d, tip]) => (
                <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{m}</td>
                  <td className="py-2 pr-3 font-mono-tech">{c}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{d}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BookCallout source="Scherz 16.4 · 开源硬件与原理图模块画法">
          <p>
            <strong>开源硬件（Open-Source Hardware）</strong>如 Arduino、BeagleBoard、RepRap 3D 打印机等把完整原理图与 PCB 文件开放给社区，成为学习真实工程电路的最佳教科书。你在自己的原理图里调用 Breakout 或模块时，最佳实践是把它画成一个<strong>“带明确排针编号的方框符号”</strong>：标清供电电压域、GND 共地引脚、信号方向（TX↔RX 交叉），并在 BOM 表里写明成品模块型号与采购链接，原型阶段模块快跑、量产阶段再平滑替换成板载芯片！
          </p>
        </BookCallout>
      </section>

      <FaqList
        items={[
          {
            q: '原理图里 UART 的 TX 接 TX、RX 接 RX 为什么通信没任何反应？',
            a: '因为 TX 是发送端（输出），RX 是接收端（输入）！把两个 TX 连在一起不仅收不到数据，还直接触发了第 8 章讲的“双输出短接”打架！记住只有标注“DCE/主机侧兼容标识”的少数串口母座才会在板内帮用户交叉好。',
          },
          {
            q: '电机一启动，旁边的单片机就莫名其妙重启复位，怎么排查？',
            a: '两大常见原因：① 电机启动瞬间浪涌电流极大，把电池或公用电源拉垮掉电，MCU 触发欠压复位（BOR）；② 电机碳刷火花干扰窜入复位脚或地线。解决办法：电机用大电容/独立电池支路供电，MCU 电源用肖特基二极管 + 大电容做单向隔离开，复位脚加 100nF 电容就近滤波。',
          },
          {
            q: '什么是有源蜂鸣器和无源蜂鸣器，原理图驱动一样吗？',
            a: '外观几乎一模一样，但有源蜂鸣器内部自带振荡源，通直流电（如三极管接 5V）就固定“嘀——”响；无源蜂鸣器本质是个小喇叭，通直流电只会“咔”一声不响，必须给它 2kHz~5kHz 方波才能唱出不同音调。另外注意：电磁式蜂鸣器内部是线圈（感性负载），用三极管驱动时一定要并续流二极管；压电式（陶瓷片）蜂鸣器则是容性负载，不需要续流管。',
          },
          {
            q: 'D 类数字功放（如 PAM8403）接普通 8Ω 喇叭时，能把两个输出负极直接并在一起接地吗？',
            a: '绝对不行！！D 类功放和 BTL 桥式音频芯片输出的两个端子（OUT+ 和 OUT−）都是互补交替的高频开关推挽输出（类似 H 桥），直接把其中一个脚接到 GND 会立刻造成内部开关管对地死短路烧毁芯片！',
          },
          {
            q: '为什么我在原理图里看到一个很小的“磁珠”或者“104 瓷片电容”焊在直流有刷电机的两个铜脚上？',
            a: '直流有刷电机碳刷高速摩擦换向器时会不停产生微小的电弧火花（产生几 MHz~几十 MHz 的猛烈无线电电磁噪声），直接把周围单片机和无线模块搞死机！在电机两端子之间直接焊一颗 100nF (104) 电容，能当场就地吃掉大部分电刷高频火花干扰。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          对于未来原理图软件：若能给网络标号增加语义命名识别（如检测到 <code>UART1_TX</code> 与另一个模块的 <code>BT_TX</code> 直连，主动提示“是否忘记 TX↔RX 交叉？”，或发现 RS-485 A/B 之间缺少终端匹配电阻位置），将拯救无数新手的第一次画板！
        </p>
      </DevInsightCallout>
    </div>
  );
};
