import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList } from '../components/TextbookWidgets';
import { GfciRcdPrincipleSvg } from '../components/diagrams/BookmarkSupplementDiagrams';

export const AppendixAPowerWiring: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="APPENDIX A · 电力配电与家庭布线（Scherz Appendix A）"
        title="附录 A · 电力配电与家庭布线：电网入户、三线色标、零地分离与漏电保护"
        subtitle="1:1 对齐原书附录 A：从变电站到墙插三孔插座的真实电力路线，彻底搞清中国 220V vs 北美 120/240V 配电、零线与地线的本质区别，以及漏电保护器（RCD/GFCI）救命机理。"
        sources={['Scherz Appendix A Power Distribution & Home Wiring']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: 'A.1 电网输配电与中美入户制式' },
          { id: 'sec-2', label: 'A.2 家庭配电箱、线色规范与零地分离' },
          { id: 'sec-3', label: 'A.3 漏电保护器（GFCI / RCD）原理' },
        ]}
      />

      {/* A.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.1 从发电厂到墙上插座：高压输电与入户制式（Scherz Appendix A）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>为什么先升到几十万伏再降压？</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              电网传输同一功率 <code>P = V·I</code>，铜线发热损耗却是 <code>P_损 = I²·R_线</code>！把电压升高 100 倍，传输电流立刻缩小 100 倍，长途线路发热损耗骤降 <strong>10,000 倍</strong>！到了小区配电室再用三相变压器降压送入千家万户。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>中国 220V 单相 vs 美版 120V/240V 分相</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              原书是美国作者：北美通过中心抽头变压器引出两根 120V 火线 + 1 根零线（日常插座 <code>120V / 60Hz</code>，空调烘干机跨两火线取 <code>240V</code>）。中国标准直接从三相配电变压器引出“任一根相线 + 中心点零线”，全部为更高效的 <strong><code>220V / 50Hz</code></strong>！
            </p>
          </div>
        </div>
      </section>

      {/* A.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.2 家庭配电箱、线色规范与“零地绝不混接”（Appendix A）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">线名与国标线色（对照美标）</th>
                <th className="py-1.5 pr-3">正常工作状态</th>
                <th className="py-1.5">接线规范与触电风险</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['L 火线 / 相线（国标 棕/红/黄/绿 · 美标 黑/红）', '对地带着 220V 交变电位', '一切开关和保险丝必须串联在 L 线上！手摸直接触电致命'],
                ['N 零线 / 中性线（国标 淡蓝 · 美标 白色）', '在配电室变压器接地，正常作为回流路径', '绝对不能把 L/N 反接，否则关了开关灯座依然带着 220V 危险电压'],
                ['PE 保护接地线（国标 黄绿双色 · 美标 裸铜/绿色）', '专门连到大地与电器金属外壳，平时 0 电流！', '严禁在家里插座端把零线 N 当成地线 PE 短接！（一旦上级零线断了，全屋电器外壳集体带 220V！）'],
              ].map(([line, st, tip]) => (
                <tr key={line} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{line}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{st}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* A.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          A.3 为什么漏电保护器（RCD / GFCI）能救命，而普通空气开关不能？
        </h2>
        <GfciRcdPrincipleSvg />

        <BookCallout source="Scherz Appendix A · Ground Fault Circuit Interrupter">
          <p>
            家里常见的 <code>16A/20A 空气开关</code> 要等到短路或超载突破 16A 才会跳闸——用来防电线起火很有效，可对人体来说<strong>区区 <code>50mA</code> 穿过心脏就足以致命</strong>，空开根本纹丝不动！
            而浴室和总开关里的<strong>漏电保护器（国内称 RCD/漏保，一般 30mA / 0.1s 脱扣；北美厨房浴室插座 GFCI 更敏感至 5mA）</strong>盯着“火线出去的电流是不是百分百等于零线回来的电流”，哪怕有一丁点电通过人体或潮湿墙体流进了大地，互感器立刻在几十毫秒内强行弹开闸刀救人一命！
          </p>
        </BookCallout>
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
