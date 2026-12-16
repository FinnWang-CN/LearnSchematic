import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { HBridgeMotorLab } from '../components/diagrams/HBridgeMotorLab';
import { ButtonClampAndMicSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex91SpeakerCrossoverSvg } from '../components/diagrams/WorkedExampleDiagrams';

export const Module9McuMotorsAudio: React.FC = () => {
  return (
    <div className="space-y-9">
      <SectionHeader
        badge="CHAPTER 09 · 通信总线、电机驱动与音频电路"
        title="UART / SPI / I²C 与 RS-485 差分总线、H 桥电机及音频分频"
        subtitle="对比五大常见通信接口、学懂按键/编码器与端口钳位保护、掌握直流/舵机/步进电机驱动原理，以及麦克风偏置、A/B/AB/D 类功放与扬声器分频计算。"
        sources={['Scherz Ch.13 微控制器接口', 'Scherz Ch.14 电机', 'Scherz Ch.15 音频']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '9.1 UART/SPI/I²C 与 RS-485/CAN' },
          { id: 'sec-2', label: '9.2 按键、编码器与端口过压保护' },
          { id: 'sec-3', label: '9.3 H 桥、舵机与步进电机' },
          { id: 'sec-4', label: '9.4 麦克风、功放类型与分频例题' },
        ]}
      />

      {/* 9.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.1 板内三大串行总线（UART / SPI / I²C）与远距离差分总线（Scherz 13.5.5）</h2>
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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.2 人机交互与端口保护：按键消抖、旋转编码器与钳位保护（Scherz 13.5）</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>机械按键硬件消抖 & 编码器</div>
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
      </section>

      {/* 9.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.3 电机控制全家桶：H 桥、PWM 啸叫、舵机与步进电机（Scherz Ch.14）</h2>
        <HBridgeMotorLab />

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
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.4 音频电子学：麦克风偏置、四大功放分类与音箱分频计算（Scherz Ch.15）</h2>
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
          number="9.1"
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
        ]}
      />

      <DevInsightCallout>
        <p>
          对于未来原理图软件：若能给网络标号增加语义命名识别（如检测到 <code>UART1_TX</code> 与另一个模块的 <code>BT_TX</code> 直连，主动提示“是否忘记 TX↔RX 交叉？”），将拯救无数新手的第一次画板！
        </p>
      </DevInsightCallout>
    </div>
  );
};
