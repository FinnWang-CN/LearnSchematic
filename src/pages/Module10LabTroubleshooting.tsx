import React from 'react';
import { ExternalLink, ShieldAlert, Wrench } from 'lucide-react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { RealSchematicWalkthrough } from '../components/diagrams/RealSchematicWalkthrough';
import { SpiceAndNetlistDemo } from '../components/diagrams/SpiceAndNetlistDemo';
import { BreadboardAndProbeSvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex102ScopeProbe10xSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { SchematicConventionSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Module10LabTroubleshooting: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 10 · 实验室实测排障、完整原理图与 SPICE"
        title="安全底线、万用表/示波器探头原理、故障排查 SOP 与 SPICE"
        subtitle="从实验室保命规则与面包板内部铜条走向起步，用例子搞懂高压电容放电、示波器 10X 探头 9:1 分压及新板短路烧机定位，最后拆解 6 区块 MCU 原理图与 SPICE。"
        sources={['Scherz Ch.7 实验室与排障', 'Scherz Ch.2.37 SPICE', '嘉立创开源广场']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '10.1 电气安全阈、ESD 与面包板' },
          { id: 'sec-2', label: '10.2 万用表与示波器 10X 探头' },
          { id: 'sec-3', label: '10.3 上电 6 步与五大故障排查表' },
          { id: 'sec-4', label: '10.4 完整 MCU 原理图交互拆解' },
          { id: 'sec-5', label: '10.5 SPICE 矩阵与网表语句表' },
          { id: 'sec-6', label: '10.6 从图纸到成品：PCB、焊接与装壳' },
        ]}
      />

      {/* 10.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.1 安全阈值、高压电容放电与面包板限制（Scherz 7.1 &amp; 7.2.3）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-sm" style={{ color: 'var(--accent-red)' }}>
              <ShieldAlert className="w-4 h-4" />
              <span>真正要命的是电流，不是电压！(7.1.1)</span>
            </div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>1 mA (50Hz AC)：</strong>手指微麻；<strong>10–15 mA：</strong>肌肉痉挛无法松手（摆脱极限！）；<strong>50–100 mA：</strong>心室颤动致命！</li>
              <li><strong>三大保命习惯：</strong>测强电尽量<strong>单手操作</strong>（防止电流从左手经心脏流向右手）；拔电后先用大功率电阻给 400V 高压大电容放电再摸；ESD 防静电手环里串联着一颗 <code>1MΩ</code> 限流电阻保护人体不触电。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>免焊面包板内部怎么连通？高频为什么失灵？(7.2.3)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              面包板中间主区<strong>每 5 个纵向小孔</strong>在背后由同一片弹簧铜夹连通，中间凹槽用来跨插 DIP 芯片；上下边栏则是<strong>整排横向连通</strong>作电源轨（注意有些大面包板中间有断点需跳线！）。
              <br />
              <strong>局限：</strong>相邻弹簧条间距构成约 <code>2–20pF</code> 寄生电容，插 10MHz 以上晶振或开关电源大电流极易自激失败。
            </p>
          </div>
        </div>

        <BreadboardAndProbeSvg />

        <WorkedExample
          number="10.1"
          title="拔掉 220V 插头就安全了吗？算清 400V 大电容安全放电需要几秒！"
          problem="你拆开一台刚拔掉 220V 插头的开关电源维修，里面的 400V / 470µF 大电解电容可能仍带着 310V 高压电！拿一颗 R = 10kΩ / 10W 水泥电阻搭在电容两脚放电（绝不能拿螺丝刀直接短接打火花！），需要等几秒才能确认放干净？"
          steps={[
            '算 RC 放电时间常数（复用第 2 章公式）：τ = R × C = 10kΩ × 470µF = 10,000 × 0.00047 = 4.7 秒。',
            '经过 1τ (4.7秒) 后电容还剩 310 × 36.8% ≈ 114V（依然危险！）。',
            '经过 5τ = 5 × 4.7 = 23.5 秒后，剩余电压跌到 310 × 0.7% ≈ 2.1V（绝对安全！）；最后务必再用万用表直流电压档实测确认低于 5V 再用手碰！',
          ]}
          takeaway="“拔插头 → 接大功率水泥电阻慢放 5τ → 万用表亲测电压归零”是维修高压电源必须刻进骨子里的安全规程。"
        />
      </section>

      {/* 10.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.2 万用表铁律与示波器 AC/DC 耦合及 10X 探头校准（Scherz 7.3–7.5.6）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>万用表三大铁律 (7.3)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>电压并联、电流串联：</strong>千万别把插在 <code>mA / 10A</code> 孔的表笔直接戳到电源正负极——电流档内部是 <code>0.01Ω</code> 分流器，当场爆保险丝甚至炸表！</li>
              <li><strong>测电阻/蜂鸣通断务必先断电：</strong>带电测欧姆档不仅数字乱跳，还会灌坏表头。</li>
              <li><strong>串联二极管档测极性：</strong>正向显示 <code>0.5~0.7V</code>（肖特基 <code>0.2~0.3V</code>），反接显示 <code>OL</code>（超量程）。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>示波器必杀技：10X 探头与 AC 耦合测纹波 (7.4–7.5)</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>为什么常驻 10X 挡？</strong>1X 探头线有 ~100pF 大电容与 1MΩ 阻抗，搭上 22pF 晶振直接熄火；10X 靠内部 9MΩ 电阻与补偿电容把阻抗拉高到 <strong>10MΩ</strong>、电容压到 ~12pF！</li>
              <li><strong>探头校准方波：</strong>把探头勾到示波器自带 1kHz 校准方波端子，用塑料起子拧探头小孔里的微调电容：<strong>过补偿会出现尖刺、欠补偿变圆角</strong>，调到方方正正平顶为止！</li>
              <li><strong>AC 耦合绝招：</strong>想看 5V 电源上叠加的 30mV 高频纹波？DC 耦合下放大倍数一拉高波形就飞出屏幕了——切到 <strong>AC 耦合</strong>瞬间滤掉 5V 直流偏置，直接把毫伏级纹波放大到屏幕正中央！</li>
              <li><strong>接地鳄鱼夹大忌：</strong>台式示波器接地夹直接连通电源插头大地！绝不能随便夹在非隔离 220V 市电热地端！</li>
            </ul>
          </div>
        </div>

        <WorkedExample
          number="10.2"
          title="揭秘示波器 10X 探头：一根细细的探头为什么刚好衰减 10 倍？"
          problem="任何一台普通台式示波器的 BNC 接口内部对地输入阻抗几乎都是固定的 R_scope = 1.0 MΩ。当探头开关拨到“10X”档时，探头手柄里悄悄串联进了一颗多大的电阻？这本质上是什么电路？"
          diagram={<Ex102ScopeProbe10xSvg />}
          steps={[
            '要求送到示波器端口的电压刚好缩到被测信号的 1/10：V_scope / V_test = R_scope / (R_probe + R_scope) = 1 / 10。',
            '代入 R_scope = 1.0 MΩ 解得 R_probe = 9.0 MΩ！——探头手柄里藏着一颗精密 9MΩ 电阻并联一小颗可调电容。',
            '这样一串联，被测电路感受到的总负载阻抗从 1MΩ 暴涨到 10MΩ（并联电容从 100pF 锐减到 12pF），彻底避免搭上去就把脆弱的晶振搞停振！',
          ]}
          takeaway="示波器探头 10X 档的物理本质，竟然也是第 1 章学的分压器（9MΩ : 1MΩ）！切记探头拨到 10X 时，示波器屏幕通道菜单也要同步设为 10X，否则读数会小 10 倍！"
        />
      </section>

      {/* 10.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold flex items-center gap-2">
          <Wrench className="w-5 h-5" style={{ color: 'var(--accent-cobalt)' }} />
          <span>10.3 新板子上电排障 6 步法 &amp; 五大故障症状排查树（Scherz 7.2.11）</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            ['Step 1 · 断电测短路', '上电前先用万用表蜂鸣档测 5V / 3.3V 与 GND 是否短路（正常电容充一下电鸣一声即停，一直长鸣必有连锡！）。'],
            ['Step 2 · 限流电源上电', '用可调直流电源设置 150~200mA 限流再通电，如电流直接顶死立刻断电，绝不用大功率充电器盲目硬怼！'],
            ['Step 3 · 测温 + 量电轨', '手背轻触 LDO/MCU 是否烫手，依次量 5V、3.3V、1.8V 测试点电压是否在 ±5% 误差内。'],
            ['Step 4 · 查复位与心跳', '查 NRST 引脚是否拉高至 3.3V，用 10X 探头轻点晶振脚确认已起振。'],
            ['Step 5 · 抓总线信号', '示波器抓取 SDA/SCL 或 SPI_SCK，看电平是否能干脆拉低到 0V 和升到 3.3V。'],
            ['Step 6 · 分段隔离法', '先拆掉或断开外设跳线帽，确保最小系统能烧录点灯，再一块块接回排查元凶。'],
          ].map(([t, d]) => (
            <div key={t} className="technical-card p-3.5 space-y-1">
              <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>{t}</div>
              <p style={{ color: 'var(--text-secondary)' }}>{d}</p>
            </div>
          ))}
        </div>

        <WorkedExample
          number="10.3"
          title="实操案例：板子刚焊好，万用表测 3.3V 与 GND 对地完全短路 (0.2Ω)，怎么 3 分钟揪出元凶？"
          problem="板子上 3.3V 网络挂了 1 颗单片机、20 颗 100nF 滤波电容、3 颗钽电容，万用表蜂鸣器一碰 3.3V 和 GND 就长鸣（仅 0.2Ω），肉眼检查又没看见连锡。如果不想把 24 个零件全拆光，用什么方法快速定位？"
          steps={[
            '原理分析：因为满板都是 0Ω 短路，用万用表测电阻无论点哪颗电容全是 0.2Ω 根本分不出谁坏。',
            '安全烧机定位法（限流低压恒流法）：把可调直流电源调到 1.0V 低压（绝不超过芯片耐压，保护单片机不死！）、电流限流设到 0.5A ~ 1.0A，正极接 3.3V、负极接 GND。',
            '手背/酒精/热成像找发热点：1A 电流全挤在那个坏掉的零件上（P = I²R），用棉签往板子上薄薄涂一层高纯度异丙醇/无水酒精——哪颗钽电容焊反或者那颗贴片瓷片电容击穿，它上面的酒精 2 秒钟就会嘶嘶蒸发干掉！',
          ]}
          takeaway="注意烧机法电压一定要先拧低到 ≤ 1.5V，只让坏掉短路的那颗器件微热冒出酒精白斑，绝不伤及好芯片！"
        />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">硬件调试台五大高频故障快速排查表</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">故障现象</th>
                <th className="py-1.5">大概率元凶（对照原理图优先查这几处！）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['一通电限流灯红了 / 电源跌到 1V', '正负极钽电容/电解电容焊反、QFN 芯片底下焊锡连锡、三极管/MOS 管 2/3 脚封装映射搞反！'],
                ['电压正常但芯片瞬间烫得咬手', '5V IO 强行倒灌进 3.3V 引脚、推挽两输出脚软件设成了打架输出、或 LDO 压差×电流严重超标。'],
                ['ST-Link / J-Link 根本认不到芯片', 'MCU 某个 VDD/VDDA 引脚悬空漏焊、BOOT0 电平接错、NRST 一直被拉低死锁、或 SWDIO/SWCLK 接反。'],
                ['串口打印全是乱码', '双方波特率没对齐、外部晶振频率与代码宏定义不一致（如板子焊了 12MHz 代码当 8MHz 跑）、或没共地。'],
                ['ADC 读数剧烈乱跳', '输入信号源阻抗太高未加跟随器/RC 电容、参考电源没滤波被电机干扰、或模拟地数字地乱绕环路。'],
              ].map(([symp, cause]) => (
                <tr key={symp} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--accent-red)' }}>{symp}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{cause}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 10.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.4 综合实战拆图：一张麻雀虽小、五脏俱全的 MCU 控制板原理图
        </h2>
        <RealSchematicWalkthrough />

        <div className="technical-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong>下一步最佳练兵场：</strong>去国内 <strong>嘉立创开源硬件平台 (OSHWHub)</strong> 搜索真实的 STM32 / ESP32 / 电源模块开源工程，用本章的 6 区块法实战拆图！
          </div>
          <a
            href="https://oshwhub.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold shrink-0"
            style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--accent-cobalt)', color: 'var(--accent-cobalt)' }}
          >
            <span>前往嘉立创开源广场拆图</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 10.5 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.5 电路仿真引擎原理：SPICE 节点矩阵与常用网表语句（Scherz 2.37）
        </h2>
        <SpiceAndNetlistDemo />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">看懂后台生成的 SPICE 网表常用指令速查</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">首字母 / 命令</th>
                <th className="py-1.5 pr-3">含义与写法示例</th>
                <th className="py-1.5">说明</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['R / C / L', 'R1 N1 N2 4.7k  |  C1 N2 0 100n', '首字母定器件类型，中间两列是连接的节点号（0 恒为 GND）。'],
                ['V / I', 'V1 VCC 0 DC 5V  |  I1 0 N1 10mA', '独立电压源与独立电流源（支持 AC 正弦与 PULSE 方波）。'],
                ['D / Q / M', 'D1 N1 0 1N4148', '有源半导体器件需在后方引用对应的 .MODEL 物理方程参数。'],
                ['.OP / .DC', '.OP  |  .DC V1 0 5 0.1', '计算静态直流工作点，或把 V1 从 0V 扫到 5V 看传输曲线。'],
                ['.AC / .TRAN', '.AC DEC 10 10 1MEG  |  .TRAN 1u 10m', '频率扫描画波特图，或时域瞬态仿真画示波器波形（注意 1兆写 MEG!）。'],
              ].map(([cmd, ex, desc]) => (
                <tr key={cmd} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{cmd}</td>
                  <td className="py-2 pr-3">{ex}</td>
                  <td className="py-2 font-sans" style={{ color: 'var(--text-secondary)' }}>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BookCallout source="Scherz 2.37.2 · Limitations of SPICE" title="原著警钟：仿真全绿，实物仍可能冒烟">
          <p>
            Scherz 郑重提醒：<strong>“SPICE is not a prototype substitute（仿真不能替代实物原型测试）。”</strong>
            仿真默认没有空间 EMI、没有地环路串扰，也不会预测电阻因功率过载而冒烟——永远要靠真机与示波器拍板！
          </p>
        </BookCallout>
      </section>

      {/* 10.6 */}
      <section id="sec-6" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          10.6 从图纸到成品：原理图画法规范、PCB 制作、焊接拆焊与装壳（Scherz 7.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          一张好原理图不仅自己看得懂，更要让别人只看它就能买料、布板和维修。按照 <code>原理图 → 仿真 → 原型搭测 → PCB 制作 → 焊接检验 → 装壳散热</code> 这条完整链路打磨每一步，做出来的成品才稳定耐用。
        </p>

        <SchematicConventionSvg />

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">原型到成品 5 种电路板载体系阶梯对比（Scherz 7.2.3–7.2.6）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">制作方式</th>
                <th className="py-1.5 pr-3">关键尺寸与用线规格</th>
                <th className="py-1.5">优点、缺点与最适用阶段</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['免焊面包板', '0.1" (2.54mm) 孔距 · 推荐 22AWG 单芯线', '随插随拔极快；DIP 芯片两排脚隔 0.3" 刚好跨过中间凹槽。寄生电容大，不适合 10MHz 以上高频或大电流'],
                ['洞洞板 (Perfboard)', '孤立焊盘，手工弯曲元件脚或飞细线互联', '材料成本最低；体积偏大、长时间易震断飞线（长飞线就像天线拾取噪声），仅适合低频小验证'],
                ['绕线工艺 (Wire-Wrap)', '专用绕线枪把 26–30AWG 单芯线在方柱脚绕 ~7 圈', '免焊接可靠且方便拆改，早期多芯片纯数字逻辑板常用，但不适合模拟/射频与分立小元件'],
                ['条形板 (Stripboard)', '整排连成条的预制铜箔（如 Veroboard）', '适合规则排列的直插电路；跨芯片槽或断开连接处时，需用小钻头手动刮断中间铜皮'],
                ['定制蚀刻 PCB', '板边留空 ~2mm、大面积地平面敷铜、过孔连通正反面', '引线最短最抗干扰、外观专业可批量复制；画图必须把每个符号绑定准确尺寸与脚序的封装（Footprint）！'],
              ].map(([m, s, p]) => (
                <tr key={m} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{m}</td>
                  <td className="py-2 pr-3 font-mono-tech">{s}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>PCB 制板工艺与 Gerber 文件（7.2.6）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>DIY 制板：</strong>抗蚀笔手绘（三氯化铁腐蚀）、UV 感光菲林（墨黑色区域保护铜箔不被蚀掉）、激光热转印（打印底层必须<strong>镜像翻转</strong>后熨烫）、CNC 物理铣削无化学品。</li>
              <li><strong>专业打样 Gerber 压缩包：</strong>包含顶/底层铜皮走线、<strong>阻焊层（Solder Mask 绿油防连锡）</strong>、<strong>丝印层（Silkscreen 位号极性文字）</strong>、钻孔 Drill 文件及板框层——<strong>切记板厂只按图加工，绝不会替你检查电路原理对错！</strong></li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>焊接、拆焊与“虚焊”避坑（7.2.7–7.2.8）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>装备：</strong>PCB 选 <strong>25–40W 恒温烙铁</strong>；消费品因 RoHS 多用无铅焊锡（熔点高、焊点偏哑光），爱好者常用带<strong>松香助焊剂芯</strong>的锡丝清除表面氧化膜。</li>
              <li><strong>黄金手势：</strong>先清洁上锡保持烙铁头光亮 → 同时贴住焊盘和引脚预热 1–2 秒 → <strong>把锡丝送进热金属交界处（不要把锡先糊在烙铁头上再往冷焊盘抹！）</strong> → 锡满形成光滑小火山堆后撤锡撤烙铁，冷却前千万别抖动（否则变灰暗脆裂的<strong>虚焊</strong>）。</li>
              <li><strong>拆焊两件套：</strong>机械吸锡器（清大焊盘直插孔） + 涂助焊剂的铜编织<strong>吸锡带（Solder Wick）</strong>（靠毛细虹吸吸干净芯片引脚连锡）。</li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--accent-red)' }}>装壳、防拉扯与散热三准则（Scherz 7.2.9–7.2.10）：</strong>
          ① 凡涉及 220V 高压或强电的设备若采用<strong>金属铝壳，外壳必须可靠接地（PE）</strong>防漏电触电，便携低压设备多用塑料壳；② 电源线进出机壳处务必加橡胶护线圈与<strong>应力消除夹（Strain Relief）</strong>，防止拽断板子焊盘；③ 电源管装散热片涂薄硅脂（背板带电位时加导热绝缘云母/硅胶垫！），<strong>散热鳍片竖直方向安装</strong>形成自然烟囱对流，密闭机箱内总功耗超过约 <strong>10W</strong> 时应加装散热风扇。
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '用示波器探头去测串口通信（比如 115200 波特率）时，老是一闪而过抓不住怎么看？',
            a: '把示波器触发模式（Trigger）从 Auto 改成 Normal（正常单次/边沿触发），设为“下降沿触发”（因为 UART 空闲是高电平，一发数据起始位立刻跌落到 0V），触发电平设在 1.6V，就能稳稳抓死每一帧串口波形！',
          },
          {
            q: '热成像仪或手摸测温发现某颗电阻特别烫，一定说明芯片坏了吗？',
            a: '不一定，先对照原理图用欧姆定律核算 P = V²/R！有时候只是前人设计选了 0603 封装却让它长期消耗 0.2W 功率，换颗大功率封装或加大阻值即可。',
          },
          {
            q: '新买的万用表想测 USB 充电线到底走了几安培电流，可以直接拿表笔并到插头正负极吗？',
            a: '绝对不行！！电流档本质是内部直接短路分流（0.01Ω），并接正负极等价于拿一根粗铜线短路电源，会当场爆表烧保险丝！测电流必须像“过收费站”一样拆开一条线把电流表串联进去，或者用专用 USB 电流计。',
          },
          {
            q: '怎么用万用表电阻档测板子上某颗电阻的阻值，为什么实测往往比标称值小很多？',
            a: '在路测量陷阱！电阻焊在板子上时，它的两端往往还通过其它芯片或电容并联着全板电路，万用表测出来的实际上是“它和整块板子的并联总阻值”（当然会偏小或慢慢充电飘数字！）。要测准单颗电阻值，必须至少焊翘一脚断开其它电路！',
          },
          {
            q: '为什么不能拿着示波器的接地鳄鱼夹去直接夹 220V 市电插头或非隔离电源的负极？',
            a: '台式示波器所有通道的金属外壳和接地鳄鱼夹都与墙壁三孔插座的 PE 大地死死连在一起！如果非隔离电路的“热地”本身带着 100V~300V 对地电位，夹上去的一瞬间直接“砰”地一声对地短路炸火花烧毁探头甚至跳总闸！测强电必须使用电池供电的手持隔离示波器或高压差分探头！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          如果原理图编辑器能在仿真导出网表时内置“单位检查（自动将 M 改为 MEG）”、“自动插入 0 号参考地校验”，并在图纸上支持直接标注测试点预期波形，就能把《实用电子元器件与电路基础》第 7 章的设计纪律直接固化进工具工作流！
        </p>
      </DevInsightCallout>
    </div>
  );
};
