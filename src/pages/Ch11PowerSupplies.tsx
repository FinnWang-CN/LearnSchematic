import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { Timer555AndPowerLab } from '../components/diagrams/Timer555AndPowerLab';
import { BuckBoostTopologySvg } from '../components/diagrams/BeginnerConceptDiagrams';
import { Ex61LinearPowerChainSvg } from '../components/diagrams/WorkedExampleDiagrams';
import { Ex62Lm317AdjSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { CrowbarAndChargePumpSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch11PowerSupplies: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 11 · 稳压器和电源（Scherz 11.1–11.11）"
        title="第11章 稳压器和电源：78xx/79xx/LM317/LDO、倍压整流、SCR 撬棒、开关电源与自制电源"
        subtitle="1:1 对齐第 11 章全部 11 节：从三端线性恒压/恒流与双轨正负电源、反接泄放保护、倍压与 π 型纹波抑制，到过流折返与 SCR 撬棒过压保护、Buck 电感选型、ICL7660 电荷泵反压及商品/DIY 电源安全制作。"
        sources={['Scherz Ch.11.1–11.11 稳压器和电源']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '11.1–11.2 稳压 IC（双电源/恒流/LDO）' },
          { id: 'sec-2', label: '11.3–11.6 整流、倍压与波纹抑制' },
          { id: 'sec-3', label: '11.7 电源保护（限流/折返/SCR撬棒）' },
          { id: 'sec-4', label: '11.8–11.9 开关电源、离线反激与电荷泵' },
          { id: 'sec-5', label: '11.10–11.11 商品电源封装与自制制作' },
        ]}
      />

      {/* 11.1 - 11.2 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.1–11.2 稳压集成电路与典型应用（正负双轨、恒流与防反接保护）（Scherz 11.1–11.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          线性稳压器把多余电压变成热量消耗掉：经典固定正压 <code>7805/7812</code>（引脚 <code>IN-GND-OUT</code>）与负压 <code>7905/7912</code>（<strong>高危陷阱：79xx 金属封装引脚顺序与 78xx 完全不同，是 <code>GND-IN-OUT</code>！</strong>），搭配可调 <code>LM317 (+)</code> 与互补负压 <code>LM337 (−)</code> 即可配出 ±12V / ±15V 运放实验室双轨电源；<strong>低压差 LDO（如 AMS1117 / RT9013 / ME6211）</strong>则把最小压差压缩到 <code>0.2V–1.1V</code>。在稳压芯片输入与输出端反向跨接一颗 <code>1N4002</code> 保护二极管，还能防止关机瞬间输出大电容向芯片内部倒灌高压！
        </p>

        <Timer555AndPowerLab defaultTab="ldo" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="11.1"
            title="用可调经典神片 LM317 配出干净的 3.3V 稳压输出"
            problem="拿 LM317 把 5V~12V 直流电降成 3.3V。OUT 和 ADJ 间基准为 1.25V，一般取 R1 = 240Ω。求 R2。"
            diagram={<Ex62Lm317AdjSvg />}
            steps={[
              'Vout ≈ 1.25V × (1 + R2 / R1) ⇒ 3.3 / 1.25 = 2.64 ⇒ R2 / 240 = 1.64 ⇒ R2 ≈ 393.6 Ω。',
              '选标准 E24 值 R2 = 390Ω（实测输出 ≈ 3.30V）；R1 必须在 120–240Ω 左右保证 LM317 ≥5mA 最小保底负载电流，否则空载飘高失控！',
            ]}
            takeaway="LM317 输入与输出脚紧贴 100nF 电容；若在 ADJ 脚对地加 10µF 旁路电容，还能把纹波抑制比拉高到 80dB！"
          />

          <WorkedExample
            number="11.2"
            title="变废为宝：只加 1 颗电阻，把 LM317 变成精密 500mA LED 恒流源（Scherz 11.2 Fig.11.6）"
            problem="把 LM317 的 ADJ 脚直接接到电流采样电阻 R 下端去驱动大功率白光 LED（内部会自动维持 OUT 与 ADJ 间恒定压差 1.25V，因此 I_out = 1.25V / R）。想恒定输出 500mA，求 R 阻值与最小功率等级。"
            steps={[
              '算采样电阻 R = 1.25V ÷ 0.50A = 2.5 Ω（可选标准 2.4Ω 得 520mA，或两颗 5.1Ω 并联得 2.55Ω / 490mA）。',
              '算电阻发热功率 P_R = I² × R = 0.5² × 2.5 = 0.625 W！普通 1/4W (0.25W) 小电阻通电几秒就烧红冒烟，必须选用至少 2W 水泥电阻或贴片大功率电阻！',
              '供电输入检查：若串联 2 颗白光 LED（6.4V），加上采样 1.25V 与 LM317 压差 2.5V，输入电源至少需 ≥ 10.2V（12V 刚好且需给 LM317 配散热片）。',
            ]}
            takeaway="只需要一颗芯片加一颗大功率电阻就能做出极稳的恒流驱动，原理图简单皮实到几乎不会出错。"
          />
        </div>
      </section>

      {/* 11.3 - 11.6 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.3–11.6 变压器、整流封装、倍压电路与波纹抑制要点（Scherz 11.3–11.6）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <h3 className="font-semibold text-sm mb-2">工频电源的四大核心构建环节（11.3–11.6）</h3>
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">环节</th>
                <th className="py-1.5">工程核心要点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['11.3 降压变压器', '选够 VA 视在功率余量，正负双电源选 15V-0-15V 中心抽头（中间抽头直接做 GND），保险丝必放火线 L 入口'],
                ['11.4 整流二极管与 PIV 耐压', '桥式整流只压降 2 个管子（约 1.4–1.8V），二极管反向耐压 PIV ≥ 1.414 × V_ac（通常取 2× 以上，1N4007 耐 1000V 通用）；低压大电流改用肖特基减少热损耗'],
                ['11.5 倍压整流电路 (Doubler)', '靠两颗电容 + 两颗二极管交替泵电（Villard / Greinacher 倍压），不用笨重升压变压器也能从交流直接产生 2 倍峰值高压（如 12V AC 变 34V 直流，仅限小电流）'],
                ['11.6 纹波与 CRC π 型滤波', '全波整流每半周充两次电（100Hz），C ≥ I / (2f·ΔVpp)；大电解间串一颗小电阻或电感组成 CRC/CLC π 型滤波再进稳压芯片，纹波可再砍掉十倍以上！'],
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
          number="11.3"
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
          11.7 电源保护与相关问题：限流、折返保护、外扩流与 SCR 撬棒（Scherz 11.7）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>恒流限流 vs 折返限流（Foldback）与外部扩流</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              线性调整管万一输出短路，全部输入电压都会扣在管子两端发热巨大！普通恒流只把电流稳在 1A（15V × 1A = 15W 仍可能烤熟）；高级稳压电路改用<strong>折返限流（Foldback）</strong>——一旦发现输出塌陷到接近 0V，主动把短路电流进一步压低到 0.2A 砍掉 80% 发热！若 1A 不够用，还可在 78xx 旁外挂一颗大功率 PNP 晶体管（如 TIP2955）绕过主电流扩流到 5A。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-red)' }}>终极舍身救主：SCR 可控硅撬棒保护（Crowbar）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              如果线性调整管万一击穿短路，15V 原始电压会瞬间直灌进昂贵的 5V 单片机系统！<strong>SCR 撬棒电路（Crowbar）</strong>在 5V 输出端挂一颗 5.6V 齐纳管触发可控硅 <code>SCR</code>：只要电压敢冒到 6.2V 以上，可控硅一毫秒内<strong>故意把电源正负极狠狠短路</strong>，故意秒烧前端保险丝来换取后端芯片平安存活！
            </p>
          </div>
        </div>

        <CrowbarAndChargePumpSvg />
      </section>

      {/* 11.8 - 11.9 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.8–11.9 开关稳压器（Buck/Boost/反激 SMPS）与电荷泵反压（Scherz 11.8–11.9）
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
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>Boost / 反激 (Flyback) 隔离 SMPS</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电感储磁断开叠加 Vin 抬高电压（3.7V 锂电升 5V）；手机充电器等 <strong>220V→5V 离线开关电源（11.9）</strong>先把 220V 整成 310V 直流，再以 100kHz 砍波经微型高频隔离变压器+光耦反馈降压，体积只有工频变压器的 1/10！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>电荷泵（Charge Pump，免电感）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              像神片 <strong><code>ICL7660</code> / MAX232</strong> 那样不用大块头电感，只靠 2 颗 10µF 电容来回切换充放，瞬间把 <code>+5V</code> 变成 <code>−5V</code> 负电源供小电流运放（≤20mA）使用，几乎零磁场辐射！
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormulaBox
            title="Buck 降压电感核心选型公式（纹波电流法）"
            formula="D = Vout / Vin   |   L = Vout · (1 − D) / (f_sw · ΔIL)"
            vars={[
              '经验工程取值：电感纹波电流 ΔIL 一般取满载输出电流 I_out 的 25%–40%',
              '电感饱和电流 Isat 必须至少大于 I_out + ΔIL/2（否则电感磁芯饱和变成直导线直接烧毁芯片！）',
            ]}
          />
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">决策表：什么时候选 LDO，什么时候必须上 Buck？</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1 pr-2">对比指标</th>
                  <th className="py-1 pr-2">LDO 线性 (AMS1117)</th>
                  <th className="py-1">Buck 开关 (MP1584)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['纯净度', '极度纯净，零开关干扰', '有 20–50mV 开关纹波'],
                  ['发热量', '大压差大电流极其滚烫！', '效率 90%+，手摸微温'],
                  ['选型界线', '5V→3.3V <300mA 或接模拟电路', '压差 ≥3V 或电流 ≥0.5A 必选！'],
                ].map(([k, ldo, buck]) => (
                  <tr key={k} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 pr-2 font-semibold">{k}</td>
                    <td className="py-1.5 pr-2" style={{ color: 'var(--text-secondary)' }}>{ldo}</td>
                    <td className="py-1.5" style={{ color: 'var(--text-secondary)' }}>{buck}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="11.4"
            title="12V 汽车电瓶降到 3.3V / 1A：LDO 为什么瞬间烧烫，Buck 如何凉爽过关？"
            problem="ESP32 模块需 3.3V / 1.0A (3.3W)，输入 12V。对比 AMS1117-3.3 与 90% 效率 Buck 开关电源！"
            steps={[
              '若用 LDO：输入 12V × 1A = 12W，效率仅 27.5%！(12−3.3)×1A = 8.7 W 全变热量瞬间烧毁 LDO！',
              '若用 90% Buck：输入仅需 3.3W / 0.90 = 3.67W（仅吸取 0.31A！），自身发热仅 0.37 W，凉快稳稳运行！',
            ]}
            takeaway="经典混合架构：12V → Buck 高效降到 4.0V/5.0V → 后级再用超低噪声 LDO 稳压到 3.3V，兼顾凉爽与极致纯净！"
          />

          <WorkedExample
            number="11.5"
            title="手算一颗 12V → 5V / 2A、开关频率 500kHz Buck 电源的电感值与饱和电流（Scherz 11.8）"
            problem="设计一颗 12V 输入、5V / 2.0A 输出、开关频率 f_sw = 500kHz 的 Buck 降压芯片外围电感，纹波电流按满载的 30% 取。"
            steps={[
              '占空比 D = 5V ÷ 12V ≈ 0.417；允许电感纹波 ΔIL = 0.30 × 2.0A = 0.60 A。',
              '电感值 L = 5 × (1 − 0.417) ÷ (500,000 × 0.60) ≈ 9.7 µH ⇒ 选标准一体成型屏蔽功率电感 10 µH！',
              '校验电流峰值 I_peak = 2.0A + 0.60/2 = 2.30 A ⇒ 电感饱和电流 Isat 务必选 ≥ 3.5A（留足余量），续流二极管选用 ≥20V / 3A 肖特基（如 SS34）！',
            ]}
            takeaway="电感不是只看 10µH 就行！一颗 0603 微型信号电感 Isat 才 0.2A，焊进 Buck 电源一上电立刻饱和烧炸！"
          />
        </div>
      </section>

      {/* 11.10 - 11.11 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          11.10–11.11 商品电源封装选型与自制台式电源实战要点（Scherz 11.10–11.11）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>各种现成商品电源形式（11.10）</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>墙插 / 桌面砖块适配器：</strong>直接把 220V 高压全封进安全塑料盒里，板上只要 DC 插座或 Type-C PD 诱骗芯片最省心安全！</li>
              <li><strong>ATX 电脑电源改制工作台电源：</strong>台式机 ATX 电源自带 +3.3V、+5V、+12V 与 −12V 四组大电流输出；把绿线（<code>PS_ON</code>）通过开关短接到黑线（GND）即可开机，老式 ATX 须在 +5V 挂一颗 10Ω/10W 水泥假负载维持稳压。</li>
              <li><strong>导轨 / 板载隔离砖块（如明纬 DIN、B0505S）：</strong>1W–5W 微型孤岛电源直接从主 5V 隔出一组独立 5V 专供隔离通信接口。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>自己装一台实验室电源的 4 条安全核查（11.11）</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li>① 交流 220V 进线 <code>L 线</code>必须进保险丝与总开关，金属机壳务必接 <code>PE 大地</code>并套热缩管隔离全部裸露高压焊点。</li>
              <li>② 高压初级铜箔与低压次级铜箔在 PCB 上至少保持 <strong>6mm 爬电距离</strong>，禁止在下面铺设低压敷铜！</li>
              <li>③ 78xx/LM317 金属散热背片分别连接着 GND 或 Vout，若把两颗芯片拧在同一块散热铝片上<strong>必须垫云母片/导热硅胶绝缘垫片</strong>！</li>
              <li>④ 先不插稳压芯片单独通电测整流电容电压极性，确认无误再插芯片上假负载拷机！</li>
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
          原理图检查若内置“LDO 压差功耗估算”（检测 <code>+12V</code> 接 <code>AMS1117-3.3</code> 等大压差节点自动警告）及“缺失 100nF/10µF 输出电容与电感饱和电流核对提醒”，能直接帮用户免掉大批电源烧板返工。
        </p>
      </DevInsightCallout>
    </div>
  );
};
