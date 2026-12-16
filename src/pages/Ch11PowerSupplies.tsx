import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, WorkedExample } from '../components/TextbookWidgets';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';
import { BuckBoostTopologySvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex61LinearPowerChainSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex62Lm317AdjSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';

export const Ch11PowerSupplies: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 11 · 稳压器和电源（Scherz 11.1–11.11）"
        title="第11章 稳压器和电源：78xx/LM317/LDO、整流滤波、保护电路、开关电源与自制电源"
        subtitle="1:1 对齐第 11 章全部 11 节：从三端线性稳压器、220V→5V 全链计算与纹波抑制，到过流折返与 SCR 撬棒过压保护、Buck/Boost/电荷泵拓扑及商品电源选型制作。"
        sources={['Scherz Ch.11.1–11.11 稳压器和电源']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '11.1–11.2 稳压 IC（78xx / LM317 / LDO）' },
          { id: 'sec-2', label: '11.3–11.6 整流滤波全链与波纹抑制' },
          { id: 'sec-3', label: '11.7 电源保护（限流/折返/SCR撬棒）' },
          { id: 'sec-4', label: '11.8–11.9 开关电源与电荷泵反压' },
          { id: 'sec-5', label: '11.10–11.11 商品电源封装与制作' },
        ]}
      />

      {/* 11.1 - 11.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.1–11.2 稳压集成电路与典型应用（78xx / LM317 / LDO）（Scherz 11.1–11.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          线性稳压器把多余电压变成热量消耗掉：经典三端固定（<code>7805/7812/7905</code> 须 &gt;2V 压差）、可调（<code>LM317</code>：<span className="font-mono-tech">Vout = 1.25(1 + R2/R1)</span>）与<strong>低压差 LDO（如 AMS1117 / RT9013 / ME6211，仅需 0.2V–1.1V 压差）</strong>。切换下方实验面板的 <strong>LDO 结温散热 &amp; 纹波计算</strong> 标签页即可动手核算：
        </p>

        <Timer555AndPowerLab defaultTab="ldo" />

        <WorkedExample
          number="11.1"
          title="用可调经典神片 LM317 配出干净的 3.3V 输出"
          problem="拿 LM317 把 5V~12V 直流电降成 3.3V。OUT 和 ADJ 间基准为 1.25V，一般取 R1 = 240Ω。求 R2。"
          diagram={<Ex62Lm317AdjSvg />}
          steps={[
            'Vout ≈ 1.25V × (1 + R2 / R1) ⇒ 3.3 / 1.25 = 2.64 ⇒ R2 / 240 = 1.64 ⇒ R2 ≈ 393.6 Ω。',
            '选标准 E24 值 R2 = 390Ω（实测输出 ≈ 3.30V）；R1 必须在 120–240Ω 左右保证 LM317 ≥5mA 最小保底负载电流，否则空载飘高失控！',
          ]}
          takeaway="LM317 输入端与输出端需紧贴 100nF 电容；若在 ADJ 脚加一颗 10µF 对地旁路电容，还能把输出纹波抑制能力多拉高十几分贝！"
        />
      </section>

      {/* 11.3 - 11.6 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.3–11.6 变压器、整流封装、线性电源全链与波纹抑制（Scherz 11.3–11.6）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">工频电源的三大构建环节（11.3–11.4 &amp; 11.6）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">环节</th>
                <th className="py-1.5">工程核心要点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['11.3 降压变压器', '选够 VA 视在功率余量，正负双电源可选 18V-0-18V 中心抽头，保险丝放火线入口'],
                ['11.4 整流器封装', '可用 4 颗独立 1N4007，也可直接用 4 脚一体化整流桥（MB10S/KBP210）防焊反；双绕组全波只压降 1 颗管子适合低压大电流'],
                ['11.6 波纹抑制要点', '全波整流每半周充两次电（100Hz），C ≥ I / (2f·ΔVpp)；大铝电解紧挨 100nF MLCC；稳压器自身也有 PSRR 电源抑制比（通常 60dB 砍掉千倍纹波）'],
              ].map(([k, v]) => (
                <tr key={k} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{k}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="11.2"
          title="从零设计一台输出 5.0V / 0.5A 的 220V 线性稳压电源（Scherz 11.5–11.6）"
          problem="220V/50Hz 经“工频变压器 → 全波整流桥 → 滤波大电容 → 7805”输出 5V/0.5A。确定次级电压、滤波电容与散热需求。"
          diagram={<Ex61LinearPowerChainSvg />}
          steps={[
            '7805 要求纹波谷底 ≥ 7.2V；选 9V AC 变压器，峰值 9×1.414 − 1.4 = 11.3V（留足 4.1V 余量）。',
            '允许纹波 ΔVpp ≤ 2.5V（2f = 100Hz）：C ≥ 0.5 / (100 × 2.5) = 2000 µF ⇒ 选标准 2200µF / 25V（紧挨 7805 并 100nF）。',
            '7805 平均压差 ~5V × 0.5A = 2.5W，必须给 TO-220 拧上铝散热片！',
          ]}
          takeaway="选 6V 变压器满载会掉稳压，选 15V 变压器 7805 会白白发 7W 大热！9V AC 刚好卡在甜蜜区。"
        />
      </section>

      {/* 11.7 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.7 电源保护与相关问题：限流、折返保护与 SCR 撬棒电路（Scherz 11.7）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>恒流限流 vs 折返限流（Foldback）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              线性调整管万一输出短路，全部输入电压都会扣在管子两端发热巨大！普通恒流只把电流稳在 1A（15V × 1A = 15W 仍可能烤熟）；高级稳压电路改用<strong>折返限流（Foldback）</strong>——一旦发现输出电压塌陷到接近 0V，主动把短路允许电流进一步压低到 0.2A，把热量砍掉 80%！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>终极舍身救主：SCR 可控硅撬棒保护（Crowbar）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              如果稳压调整管万一击穿短路，15V 原始电压会瞬间直灌进昂贵的 5V 单片机系统！<strong>SCR 撬棒电路（Crowbar）</strong>在 5V 输出端挂一颗 5.6V 齐纳管触发可控硅 <code>SCR</code>：只要电压敢冒到 6.2V 以上，可控硅一毫秒内<strong>故意把电源正负极狠狠短路</strong>，故意烧断前端保险丝来换取后端芯片平安存活！
            </p>
          </div>
        </div>
      </section>

      {/* 11.8 - 11.9 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.8–11.9 开关稳压器、三大 Buck/Boost 拓扑与电荷泵（Scherz 11.8–11.9）
        </h2>
        <BuckBoostTopologySvg />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>Buck 降压 (Vout = D·Vin)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              开关闭合充电电感，断开时由续流二极管或同步下管 MOS 接力释放磁能。效率 88%~96%，12V/24V 降 5V/3.3V 主力！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>Boost 升压 &amp; Buck-Boost</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电感储磁瞬间断开叠加 Vin 抬高电压（3.7V 锂电升 5V/12V）；Buck-Boost 自动衔接 4.2V→3.0V 锂电稳出 3.3V。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>电荷泵（Charge Pump，免电感）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              像神片 <strong><code>ICL7660</code> / MAX232</strong> 那样不用大块头电感，只靠 2 颗 10µF 电容来回切换充放，瞬间把 <code>+5V</code> 变成 <code>−5V</code> 负电源供小电流运放使用！
            </p>
          </div>
        </div>

        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">决策表：什么时候选 LDO，什么时候必须上 Buck 开关电源？</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">对比指标</th>
                <th className="py-1.5 pr-3">LDO 线性 (如 AMS1117 / RT9013)</th>
                <th className="py-1.5">Buck 开关 (如 MP1584 / TPS5430)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['外围与纯净度', '1 芯 + 2 电容，极度纯净零高频纹波', '需芯片 + 功率电感 + 自举，存在 20–50mV 开关纹波'],
                ['发热与效率', '大压差大电流极其滚烫！', '效率常达 90%+，手摸微温！'],
                ['分界铁律', '5V→3.3V <300mA 或模拟运放/ADC 末级滤波', '压差 ≥3V 或电流 ≥0.5A（12V→3.3V 必选 Buck!）'],
              ].map(([k, ldo, buck]) => (
                <tr key={k} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{k}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{ldo}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{buck}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="11.3"
          title="12V 汽车电瓶降到 3.3V / 1A：LDO 为什么瞬间烧烫，Buck 如何凉爽过关？"
          problem="ESP32 模块需 3.3V / 1.0A (3.3W)，输入 12V。对比 AMS1117-3.3 与 90% 效率 Buck 开关电源！"
          steps={[
            '若用 LDO：输入 12V × 1A = 12W，效率仅 27.5%！(12−3.3)×1A = 8.7 W 全变热量瞬间烧毁 LDO！',
            '若用 90% Buck：输入仅需 3.3W / 0.90 = 3.67W（仅吸取 0.31A！），自身发热仅 0.37 W，凉快稳稳运行！',
          ]}
          takeaway="经典混合架构：12V → Buck 高效降到 4.0V/5.0V → 后级再用超低噪声 LDO 稳压到 3.3V，兼顾凉爽与极致纯净！"
        />
      </section>

      {/* 11.10 - 11.11 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.10–11.11 商品电源封装选型与自制电源实战要点（Scherz 11.10–11.11）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>各种现成商品电源形式（11.10）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>墙插 / 桌面砖块适配器：</strong>直接把 220V 高压全封进安全塑料盒里，板上只要 DC 插座或 Type-C PD 诱骗芯片最省心！</li>
              <li><strong>开放式 / 导轨开关电源（明纬等）：</strong>提供 5V / ±15V / 24V 螺丝端子，常见于工业控制箱；注意看清纹波与最小带载。</li>
              <li><strong>板载隔离模块（如 B0505S）：</strong>1W–5W 微型砖块，直接从主 5V 隔出一组独立 5V 给隔离接口供电。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>自己装一台实验室电源的 4 条安全核查（11.11）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>① 交流 220V 进线 <code>L 线</code>必须进保险丝与总开关，金属机壳务必接 <code>PE 大地</code>并套热缩管隔离全部裸露高压焊点。</li>
              <li>② 高压初级铜箔与低压次级铜箔保持 ≥ <strong>6mm 爬电距离</strong>。</li>
              <li>③ 先不插稳压芯片单独通电测整流电容高压极性与电压，确认无误再插芯片上假负载拷机！</li>
            </ul>
          </div>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: 'LDO 芯片（例如 AMS1117）忘了焊输出端 10µF 电容会怎样？',
            a: '许多 LDO 靠输出电容与 ESR 来稳定内部负反馈环路！漏焊或容量太小会导致输出电压高频自激剧烈振荡甚至烧毁芯片。',
          },
          {
            q: 'Buck 开关电源电路里的“自举电容 BST”和紧贴芯片的输入电容是干嘛的？',
            a: '输入电容必须在百纳秒脉冲抽流时紧贴供电，否则长走线电感产生的尖峰会直接打穿芯片；接在 SW 和 BST 间的 100nF 自举电容负责把上管 N-MOS 栅极电压抬高到比 Vin 还高 5V 才能完全导通。',
          },
          {
            q: '为什么不能用两颗串联的 1N4007 二极管从 5V 降压出 3.6V 当电源？',
            a: '二极管压降会随电流剧烈变化——单片机一进入休眠只吃几微安电流，二极管几乎没压降，直接把 4.8V 怼进 3.3V 芯片烧穿！',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          原理图检查若内置“LDO 压差功耗估算”（检测 <code>+12V</code> 接 <code>AMS1117-3.3</code> 等大压差节点自动警告）及“缺失 100nF/10µF 输出电容提醒”，能直接帮用户免掉大批电源烧板返工。
        </p>
      </DevInsightCallout>
    </div>
  );
};
