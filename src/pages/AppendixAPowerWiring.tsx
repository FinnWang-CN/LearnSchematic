import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { GfciRcdPrincipleSvg } from '../components/diagrams/BookmarkSupplementDiagrams';
import { ThreePhaseWyeDeltaSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const AppendixAPowerWiring: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="APPENDIX A · 电力配电与家庭布线（Scherz Appendix A）"
        title="附录 A · 电力配电与家庭布线：高压输电、三相星形/三角形、线径空开、漏保与各国制式"
        subtitle="1:1 对齐原书附录 A（A.1–A.4）：从发电厂高压传输到社区三相变压器，彻底搞懂 220V 相电压与 380V 线电压来源、家庭配电箱线径载流量、零地分离、漏电保护器（RCD/GFCI）与跨国出差电压适配。"
        sources={['Scherz Appendix A Power Distribution & Home Wiring']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: 'A.1 电网高压输电与中美入户制式' },
          { id: 'sec-2', label: 'A.2 三相交流电（Wye 星形 vs Delta）' },
          { id: 'sec-3', label: 'A.3 配电箱、线径载流、双控与漏保' },
          { id: 'sec-4', label: 'A.4 世界各国电压与插头标准' },
        ]}
      />

      {/* A.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.1 从发电厂到墙上插座：高压输电与中美入户制式（Scherz A.1）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>为什么先升压到 220kV–500kV 再降压？</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电网传输同一功率 <code>P = V·I</code>，铜铝线电阻发热损耗却是 <code>P_损 = I²·R_线</code>！把输电电压升高 100 倍，传输电流立刻缩小 100 倍，长途线路发热损耗骤降 <strong>10,000 倍</strong>！到了城市变电站先降成 <code>10kV</code>，再到小区配电室用三相变压器降压送入千家万户（交流电之所以击败直流电成为电网标准，正是因为变压器能靠电磁感应极便宜可靠地升压降压）。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>中国 220V 单相 vs 美版 120V/240V 分相</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              原书作者在美国，北美居民通过柱上中心抽头变压器引出两根反向 120V 火线 + 1 根零线（日常墙插取任一火线对零线为 <code>120V / 60Hz</code>，大功率空调烘干机跨接两根火线取 <code>240V</code>）。中国标准直接从三相配电变压器引出“任一相线 + 中心点零线”，全屋日用插座统一为 <strong><code>220V / 50Hz</code></strong>！
            </p>
          </div>
        </div>

        <WorkedExample
          number="A.1"
          title="高压输电减损实算：同样输送 100kW，1kV 与 10kV 线路损耗差多少？（Scherz A.1）"
          problem="某小型社区需要输送 P = 100kW 电力，输电电缆往返总电阻为 R_line = 2.0 Ω。对比用 1,000V 与 10,000V 交流输电时，铜线白白发热浪费掉多少瓦？"
          steps={[
            '用 1,000V 输送：所需电流 I1 = 100,000W ÷ 1,000V = 100 A ⇒ 线路发损耗 P_loss1 = 100² × 2.0Ω = 20,000 W（白白烧掉 20% 电力！）。',
            '用 10,000V（仅升高 10 倍）输送：电流降至 I2 = 100,000W ÷ 10,000V = 10 A ⇒ 线损 P_loss2 = 10² × 2.0Ω = 200 W（只剩 0.2%，暴降了整整 100 倍！）。',
          ]}
          takeaway="“升压 10 倍、电流降 10 倍、电阻发热降 100 倍”——这就是特高压电网存在的全部物理底座。"
        />
      </section>

      {/* A.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.2 三相交流电深解：星形（Wye / Y）与三角形（Delta / Δ）（Scherz A.2）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          单相正弦波每半周都会掉到 0V，工业大电机转起来会顿挫抖动；<strong>三相电</strong>把三组发电线圈互错 <code>120°</code> 排布，任何瞬间功率输出都极其平滑恒定。把三根线圈尾端拧在一起接大地当零线 N 叫<strong>星形（Y / Wye）接法</strong>（三相平衡时三股矢量相加恰好为 0，零线几乎不流过电流！），三相首尾相连省掉零线叫<strong>三角形（Δ / Delta）接法</strong>（专供工厂重型三相电机）。
        </p>

        <ThreePhaseWyeDeltaSvg />

        <FormulaBox
          title="星形（Y）与三角形（Δ）电压电流核心关系（中国电网 V_p = 220V）"
          formula="星形 Y：V_线 = √3 · V_相 ≈ 1.732 × 220V = 380V   |   三角形 Δ：V_线 = V_相，I_线 = √3 · I_相"
          vars={[
            '若装修师傅不小心把小区总零线 N 断开了，不同楼层单相电器会经火线串联分压，轻负荷楼层电压瞬间飙向 300V+ 集体烧毁！',
          ]}
        />
      </section>

      {/* A.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.3 家庭配电箱、线径与空开匹配、零地分离及漏电保护器（Scherz A.3）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">三线色标与零地绝不混接规范</h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1.5 pr-2">线名与色标（国标 / 美标）</th>
                  <th className="py-1.5">接线规范与触电风险</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['L 火线（棕红黄绿 / 黑红）', '带着 220V 交变电位：所有开关与保险丝必须断火线 L！'],
                  ['N 零线（淡蓝 / 白）', '在配电室接地作回流路径：禁止 L/N 反接，否则关开关灯口仍带 220V！'],
                  ['PE 地线（黄绿双色 / 绿裸铜）', '连电器金属外壳平时 0 电流：严禁插座处把零线 N 短接当地线 PE！'],
                ].map(([line, tip]) => (
                  <tr key={line} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-2 pr-2 font-semibold">{line}</td>
                    <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="technical-card p-4 overflow-x-auto">
            <h3 className="font-semibold text-sm mb-2">家装铜线截面（mm² / AWG）与断路器匹配表</h3>
            <table className="w-full text-xs text-left font-mono-tech">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <th className="py-1 pr-2">国标铜线 (对照 AWG)</th>
                  <th className="py-1 pr-2">配套空开</th>
                  <th className="py-1">220V 最大负载 &amp; 用途</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['1.5 mm² (≈15 AWG)', '10 A', '≤ 2.2 kW · 全屋照明灯线'],
                  ['2.5 mm² (≈13 AWG)', '16 A / 20 A', '≤ 3.5 kW · 普通客厅/卧室墙插'],
                  ['4.0 mm² (≈11 AWG)', '25 A', '≤ 5.5 kW · 厨房大功率、浴霸、挂机空调'],
                  ['6.0 mm² (≈9 AWG)', '32 A / 40 A', '≤ 7.0–8.8 kW · 柜式空调、即热热水器'],
                ].map(([wire, brk, use]) => (
                  <tr key={wire} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-1.5 pr-2 font-bold" style={{ color: 'var(--accent-cobalt)' }}>{wire}</td>
                    <td className="py-1.5 pr-2" style={{ color: 'var(--accent-copper)' }}>{brk}</td>
                    <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <GfciRcdPrincipleSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <BookCallout source="Scherz Appendix A · RCD/GFCI 漏保 vs 空开 vs AFCI">
            <p>
              家里普通的 <code>16A 空气开关</code> 要等到短路或过载才跳，可对人来说<strong>区区 <code>50mA</code> 穿过心脏就足以致命</strong>！浴室插座与总箱里的<strong>漏电保护器（RCD，30mA/0.1s 脱扣；北美 GFCI 5mA）</strong>盯着“火线出去电流 = 零线回来电流”，一发现有几十毫安通过人体流进大地立刻救命跳闸！此外较新的<strong>电弧故障断路器（AFCI）</strong>能听出破皮松动电线产生的高频微弱打火火花并在酿成火灾前提前断电。
            </p>
          </BookCallout>

          <WorkedExample
            number="A.2"
            title="厨房大功率验算：电磁炉 + 电热水壶同时开，2.5mm² 铜线和 16A 空开撑得住吗？"
            problem="厨房墙插拉了 2.5mm² 铜线、配 16A 空气开关（220V AC）。此时在同一个插座排插上同时插上 2,200W 电磁炉与 1,800W 电热水壶烧水，总电流多大？空开会跳闸吗？"
            steps={[
              '总功率 P_total = 2200W + 1800W = 4,000 W（纯阻性加热负载功率因数约 1.0）。',
              '总电流 I_total = 4000W ÷ 220V ≈ 18.2 A！',
              '已超过 16A 空开额定电流：过载约 14% 后热脱扣双金属片会在几分钟内发热弯曲强行跳闸断电！（注意：如果前任业主为了不跳闸“擅自把 16A 空开换成 32A 而不换粗铜线”，2.5mm² 电线就会长期过流发烫烤化绝缘皮起火！！）。',
            ]}
            takeaway="断路器（空开）不是用来保护电器的，而是专门用来保护墙里埋的电线不过热起火的！绝不能用小线径配大安数空开！"
          />
        </div>
      </section>

      {/* A.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.4 世界各国市电电压、频率与跨国设备适配指南（Scherz A.4）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">国家 / 地区</th>
                <th className="py-1.5 pr-3">民用单相电压与频率</th>
                <th className="py-1.5">电子设备跨国直插兼容性注意</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['中国大陆 / 欧盟 / 澳新 / 东南亚', '220V–230V · 50 Hz', '手机/笔记本开关电源多标 100–240V AC 50/60Hz 全球通吃，换插头转换器即可'],
                ['英国 / 香港', '230V / 220V · 50 Hz', 'G 型英标方三脚插头自带保险丝（3A/13A）非常安全'],
                ['美国 / 加拿大 / 墨西哥', '120V · 60 Hz', '带回国内直插 220V 的“非宽压”美版 120V 电吹风/工频老音响会瞬间 4 倍过功率烧炸！'],
                ['日本', '100V · 50Hz(东)/60Hz(西)', '日淘纯 100V 电饭煲/功放国内使用必须加装足瓦 220V→110V 降压隔离变压器'],
              ].map(([reg, vf, note]) => (
                <tr key={reg} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{reg}</td>
                  <td className="py-2 pr-3 font-mono-tech" style={{ color: 'var(--accent-cobalt)' }}>{vf}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '按墙插旁边漏保上的“T 测试按钮（每月按一次）”有什么用？',
            a: '内部会接通一颗测试电阻故意制造约 30mA 火线到地线的微弱旁路电流，验证差动磁环与机械弹簧脱扣机构没有生锈卡死。如果按下不跳闸说明漏保已失效，必须立即更换！',
          },
          {
            q: '自己画一块带 220V 输入的小家电电源板，国标三孔插座接法左右顺序是什么？',
            a: '国标口诀“左零（N）右火（L）上接地（PE）”（面向墙壁插座孔看）——务必与产品外置插头/线束的棕蓝黄绿颜色严格对应核对。',
          },
          {
            q: '卧室楼梯常用的“双控开关（门口和床头都能关灯）”怎么接电线？',
            a: '正对应第 3 章讲的 SPDT（单刀双掷）开关！火线 L 进门口 SPDT 公共脚，两根双联线把门口和床头开关的常开/常闭脚相连，床头 SPDT 公共脚去灯泡再回零线 N。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          对于包含市电 AC-DC 电源的原理图，编辑器如能按高压安规规则检查“L 线首端保险丝 + X2 安规电容 + 光耦/变压器跨区最小 6mm 电气间隙与爬电距离”，能让强电板一次过安规测试。
        </p>
      </DevInsightCallout>
    </div>
  );
};
