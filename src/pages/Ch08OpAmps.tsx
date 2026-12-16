import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { OpAmpLab } from '../components/diagrams/OpAmpLab';
import { SchmittComparatorLab } from '../components/diagrams/SchmittComparatorLab';
import { Ex51OpAmpNonInvSvg, Ex52SchmittTriggerSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex52VirtualGndAmpSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { WindowComparatorSvg } from '../components/diagrams/BookmarkSupplementDiagrams';

export const Ch08OpAmps: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 08 · 运算放大器（Scherz 8.1–8.18）"
        title="第8章 运算放大器：虚短虚断、偏置/频率补偿、比较器、窗口比较与精密应用"
        subtitle="1:1 对齐第 8 章全部 18 节：从水流杠杆、五大负反馈电路、单电源虚拟地与功率运放，到偏置/频率补偿、施密特迟滞、LM3914 电平条、窗口比较器与精密整流/跨阻应用。"
        sources={['Scherz Ch.8.1–8.18 运算放大器', 'Electronics-Tutorials']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '8.1–8.4 水流类比、理论与负反馈' },
          { id: 'sec-2', label: '8.5–8.9 正反馈、特性与功率运放' },
          { id: 'sec-3', label: '8.10–8.11 偏置补偿与频率补偿' },
          { id: 'sec-4', label: '8.12–8.16 比较器、迟滞与窗口报警' },
          { id: 'sec-5', label: '8.17–8.18 测量放大器与经典应用' },
        ]}
      />

      {/* 8.1 - 8.4 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.1–8.4 运放物理直觉：水流杠杆与虚短/虚断负反馈推导（Scherz 8.1–8.4）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Scherz 用水流阀门类比运放：<code>+</code> 与 <code>−</code> 输入脚间微小压差经过内部高达 ≥100,000 倍的开环增益推挽输出。接入<strong>负反馈</strong>（输出接电阻连回反相脚 <code>−</code>）后，满足两条金科玉律：<strong>虚短（V+ ≈ V−）</strong>与<strong>虚断（I+ = I− ≈ 0）</strong>。
        </p>

        <OpAmpLab />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-cobalt)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              同相放大器：<span className="font-mono-tech">Vout = (1 + Rf / Rin) · Vin</span>
            </div>
            <ol className="list-decimal list-inside space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li>由虚短 <code>V− = V+ = Vin</code>；由虚断，<code>Rf</code> 与 <code>Rin</code> 对 <code>Vout</code> 分压。</li>
              <li><code>Vin = Vout × Rin / (Rf + Rin) ⇒ Vout = (1 + Rf / Rin) · Vin</code>（输入阻抗无穷大）。</li>
            </ol>
          </div>

          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-copper)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              反相放大器：<span className="font-mono-tech">Vout = −(Rf / Rin) · Vin</span>
            </div>
            <ol className="list-decimal list-inside space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <li><code>+</code> 接地得虚地 <code>V− = 0V</code>；输入电流 <code>I_in = Vin / Rin</code>。</li>
              <li>由虚断电流全拐弯穿过 <code>Rf</code>，得 <code>Vout = 0 − I_in × Rf = −(Rf / Rin)·Vin</code>。</li>
            </ol>
          </div>
        </div>

        <WorkedExample
          number="8.1"
          title="将 0~100mV 微弱信号同相放大至 0~3.0V 送给单片机 ADC"
          problem="输出范围 0–100mV，用单电源 +3.3V 放大约 30 倍喂给 MCU ADC。选出标准阻值并说明为什么不能用 LM741 或 LM358！"
          diagram={<Ex51OpAmpNonInvSvg />}
          steps={[
            'Av = 1 + Rf/Rin = 30 ⇒ 取 Rin = 1.0kΩ，Rf = 29kΩ（可用 30kΩ 得 31 倍：0~3.1V 留出裕量）。',
            '单电源踩坑排查：LM741 在 3.3V 下无法工作；普通 LM358 在 3.3V 下最高只能爬到 1.8V 就削顶饱和！',
            '正确选型：必须选用标明单电源轨到轨（Rail-to-Rail I/O）运放（如 MCP6001 / TLV2371 / OPA333）。',
          ]}
          takeaway="做 3.3V/5V 单电源板时先查两项：最低供电电压是否 ≤3.3V，以及输入输出是不是轨到轨！"
        />

        <WorkedExample
          number="8.2"
          title="单电源 5V 下用“2.5V 虚拟地”放大正负交替的 ±50mV 音频信号"
          problem="板子只有 +5V 和 GND（没有 −5V）。用两颗 10kΩ 分压造出 2.5V 虚拟地，接成 20 倍反相放大，输出在哪一段电压上下摆动？"
          diagram={<Ex52VirtualGndAmpSvg />}
          steps={[
            '两颗 10kΩ 分压得 2.5V（并 10µF 电容稳压）送入运放同相端 +（V+ = 2.5V）。',
            'Rin = 1.0kΩ、Rf = 20kΩ（放大倍数 −20），并在输入串联 1µF 隔直电容挡住 2.5V 直流不倒灌前级。',
            '无声时输出稳停在 2.5V；发声时输出在 2.5V ± 1.0V（即 1.5V ~ 3.5V）丝滑摆动，直接可进 MCU ADC！',
          ]}
          takeaway="“同相端架设 VCC/2 虚拟地 + 输入/输出串联隔直电容”是单电源放大交流信号的绝对通用模板！"
        />
      </section>

      {/* 8.5 - 8.9 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.5–8.9 正反馈、实际类型、特性参数、功率运放与实践注意（Scherz 8.5–8.9）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>正反馈（8.5）与功率运放（8.8）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>正反馈 (8.5)：</strong>把输出接回同相端 <code>+</code>，放大一点就越推越大直至贴死电源轨——专门用来做 8.13 的施密特迟滞比较器和第 10 章文氏/弛张振荡器！</li>
              <li><strong>功率运放 (8.8)：</strong>普通运放仅输出 ±20mA 电流；推大喇叭、电机或线圈须用带金属散热片的功率运放（如 <strong>LM1875 / LM383 / OPA548</strong>）能连续吐出数安培电流。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>高速限制 GBW / SR 与实践去耦（8.7 &amp; 8.9）</div>
            <FormulaBox title="增益带宽积与不失真最大频率" formula="f_(-3dB) = GBW / Av   |   f_max = SlewRate / (2π × V_peak)" />
            <p style={{ color: 'var(--text-secondary)' }}>
              1MHz GBW 运放做 100 倍放大只剩 10kHz 带宽；输出挂 &gt;100pF 容性负载易自激尖叫（须串 10–50Ω 隔离电阻）；电源脚紧贴 100nF 去耦。
            </p>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">新手常用运放 &amp; 比较器黄金选型表（8.6）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">推荐型号</th>
                <th className="py-1.5 pr-3">供电与特性</th>
                <th className="py-1.5">最佳出场位置</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['LM358 (双运放)', '3V–32V · 极便宜 · 非轨到轨', '5V/12V 宽电压低频放大（输出最高仅 VCC−1.5V）'],
                ['MCP6002 / TLV2372', '1.8V–6V · 单电源轨到轨 I/O', '3.3V / 5V 单片机系统 ADC 前端与跟随器首选！'],
                ['OPA333 / INA180', '1.8V–5.5V · 超低失调 (<10µV)', '毫伏级采样电阻差分放大或零漂移精密测量'],
                ['NE5532 / TL072', '±5V~±15V · 低噪声音频 JFET 级', '音频前级、混音器与发烧级有源滤波器'],
                ['INA128 / AD620', '单芯片 3 运放仪表放大器', '只需接 1 颗增益电阻 RG 即可精准放大电桥毫伏差分！'],
                ['LM393 (双比较器)', '专用开漏输出比较器', '模拟变干脆方波脉冲（切记输出脚必接上拉电阻！）'],
              ].map(([mod, spec, use]) => (
                <tr key={mod} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-mono-tech font-bold" style={{ color: 'var(--accent-cobalt)' }}>{mod}</td>
                  <td className="py-2 pr-3">{spec}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8.10 - 8.11 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.10–8.11 失调电压/偏置电流补偿与频率补偿（Scherz 8.10–8.11）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>直流误差：失调与偏置电流平衡电阻（8.10）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>输入失调电压 Vos：</strong>如 LM358 约 <code>2mV</code>，放大 100 倍空载输出直接飘出 <code>0.2V</code>！精密测量须换零漂移运放或接调零电位器。</li>
              <li><strong>输入偏置电流 Ib 平衡公式：</strong>反相放大器两个输入端见到的直流电阻要对称！在同相脚 <code>+</code> 对地串联一颗 <code>R_p = R_in // R_f</code>，即可让两脚微弱偏置电流产生的压降互相抵消！</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>频率补偿与自激消除（8.11）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              大多数通用运放（741、LM358）内部已做好“单位增益稳定（Unity-Gain Stable）”主极点补偿，接成 1 倍跟随器也不会震荡；某些超高速运放（标明非单位增益稳定或需 Av ≥ 5）若直接连跟随器会狂震，需按手册在 <code>Rf</code> 两端并联几 pF 补偿小电容消振！
            </p>
          </div>
        </div>
      </section>

      {/* 8.12 - 8.16 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.12–8.16 比较器、施密特迟滞、单电源、窗口比较器与 LM3914 电平指示（Scherz 8.12–8.16）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          普通运放因频率补偿切方波太慢且易过驱损坏，模拟转方波务必用<strong>专用比较器（如 LM393）</strong>（开漏输出必接上拉电阻！单电源 8.14 使用中点电阻分压建立参考电平即可）。
        </p>

        <SchmittComparatorLab />

        <WorkedExample
          number="8.3"
          title="用三电阻设计同相施密特迟滞比较器（5V 供电，翻转窗口 2.0V ↔ 3.0V）"
          problem="0~5V 推挽比较器反相端固定接 Vref = 2.5V。输入经 R1 进 +，输出与 + 间接正反馈 R2，求 V_TH = 3.0V / V_TL = 2.0V 的 R2/R1。"
          diagram={<Ex52SchmittTriggerSvg />}
          steps={[
            '输出 0V 时，(2.5 − 0)/R2 = (3.0 − 2.5)/R1 ⇒ R2 / R1 = 5（验算输出 5V 时 V_TL = 2.0V 完全对称）。',
            '选标准阻值 R1 = 10 kΩ，R2 = 51 kΩ，获得约 1.0V 抗干扰迟滞死区。',
          ]}
          takeaway="正反馈 R2 / R1 越小，抗抖迟滞窗口越宽。"
        />

        <WindowComparatorSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <WorkedExample
            number="8.4"
            title="设计锂电池安全监控窗口比较器：低于 3.2V 或高于 4.2V 立即拉低报警（8.15）"
            problem="用 +5.0V 稳压基准和三颗串联分压电阻（R1 上、R2 中、R3 下）喂给两颗 LM393 开漏比较器（如上图），设定 V_H = 4.2V、V_L = 3.2V。取总串联电流 1mA，三颗电阻各取多少？"
            steps={[
              '总串联阻值 R_total = 5.0V / 1mA = 5.0 kΩ。',
              '下限分压点 3.2V：R3 = 3.2V / 1mA = 3.2 kΩ（取 3.3kΩ）；中间段 R2 = (4.2V − 3.2V) / 1mA = 1.0 kΩ；顶部 R1 = (5.0V − 4.2V) / 1mA = 800 Ω（取 820Ω）。',
              '两颗 LM393 输出直接并接共一颗 10kΩ 上拉（开漏线与）：电压在 3.2–4.2V 正常窗口内两颗都松手，OUT=高；一旦越界任一颗拉低 GND 报警！',
            ]}
            takeaway="利用 LM393 的“开漏线与”特性，连一根逻辑门都不需要就能两片合路输出报警！"
          />

          <div className="technical-card p-4 space-y-2" style={{ borderLeft: '4px solid var(--accent-cobalt)' }}>
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>电平指示器 LM3914（8.16）：10 颗比较器装进一颗芯片！</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              如果想用 10 颗 LED 条形光柱直观显示电池电量或音量大小，不用自己焊 10 颗比较器和 10 颗电阻——Scherz 8.16 专门介绍了神片 <strong>LM3914</strong>（线性刻度）与 <strong>LM3915</strong>（对数 3dB 音量刻度）：内部直接集成精密 10 级电阻阶梯 + 10 路恒流 LED 驱动，甚至一根 MODE 脚就能一键切换“点状移动 (Dot)”还是“整条点亮 (Bar)”！
            </p>
          </div>
        </div>
      </section>

      {/* 8.17 - 8.18 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          8.17–8.18 测量（仪表）放大器与运算放大经典应用大全（Scherz 8.17–8.18）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">经典运放应用</th>
                <th className="py-1.5 pr-3">关键电路特征 / 公式</th>
                <th className="py-1.5">常见工程用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['电压跟随器 / 混音器', 'Vout = Vin / Vout = −Rf·∑(Vk/Rk)', '高阻缓冲隔离防塌陷 / 多路音频调音台叠加混音'],
                ['三运放仪表放大器 (8.17)', 'Vout = (V+ − V−)·(1 + 2R1/RG)', '超高共模抑制比 CMRR，专放第 6 章惠斯通电桥 mV 信号'],
                ['跨阻 I-V 放大器 (8.18)', '光电二极管电流直灌 − 脚，Vout = −I_in · Rf', '把第 5 章光电二极管微安电流无损转成干净电压！'],
                ['精密整流器（超级二极管）', '二极管塞进运放负反馈环内', '运放自动补偿掉 0.7V 二极管死区，连 20mV 交流信号都能精准检波！'],
                ['积分器 / 微分器', '反馈或输入端把电阻换成电容 C', '方波变线性三角波（波形发生器）/ 提取脉冲边沿尖峰'],
                ['恒流源 (Howland / 扩流)', '采样电阻 V_ref/R_s 控制 MOSFET 电流', '无论负载 LED 几颗串联，输出电流纹丝不动'],
              ].map(([name, eq, app]) => (
                <tr key={name} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{name}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{eq}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '怎么一眼判断原理图里的运放是“负反馈（放大）”还是“正反馈（比较器/振荡）”？',
            a: '顺着输出脚找反馈元件：连回 “−” 反相端就是负反馈（稳定放大或滤波）；连回 “+” 同相端就是正反馈（施密特迟滞或振荡器）。',
          },
          {
            q: '四运放 LM324 我只用了 3 个通道，剩下的第 4 个运放脚能直接全部悬空吗？',
            a: '绝对不行！悬空输入会拾取干扰自激耗电并串扰其它通道。正确做法：接成“电压跟随器”（输出直连 −），同相端 + 接到 VCC/2 或稳压点。',
          },
          {
            q: '放大 1000 倍，用一颗运放一次放大好，还是分两级各放大 32 倍好？',
            a: '必须分两级！单级 1000 倍会让 1MHz 运放只剩 1kHz 带宽，且把 2mV 失调电压放大成 2.0V 误差；分两级各 ~31.6 倍并在中间加隔直电容最稳！',
          },
          {
            q: '推挽输出运放可以像 LM393 开漏比较器那样直接把两颗输出并在一起做“窗口线与”吗？',
            a: '绝对禁止！！推挽输出高电平和低电平直接连在一起就是“双输出短接”，瞬间烧毁芯片！线与连接必须是 LM393 这种 Open-Collector/Open-Drain 器件。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图检查遇到多子单元器件（如双/四运放 A/B/C/D 及隐藏电源单元）时，ERC 应自动检查是否存在“闲置单元引脚悬空”以及“开漏比较器 LM393 输出网缺少上拉电阻”。
        </p>
      </DevInsightCallout>
    </div>
  );
};
