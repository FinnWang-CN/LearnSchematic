import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';

export const AppendixBErrorAnalysis: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="APPENDIX B · 误差分析（Scherz Appendix B）"
        title="附录 B · 误差分析：绝对/相对误差、电阻容差最坏叠加与误差传递"
        subtitle="1:1 对齐原书附录 B：学会把“±5% 电阻”和“±2% 万用表”带进计算，搞懂加减传绝对误差、乘除传相对误差，在画原理图 BOM 时精确评估分压与功率极限。"
        sources={['Scherz Appendix B Error Analysis']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: 'B.1 绝对误差、相对误差与有效数字' },
          { id: 'sec-2', label: 'B.2 误差传递公式（加减/乘除/幂次）' },
          { id: 'sec-3', label: 'B.3 实战算例：容差分析与功率误差' },
        ]}
      />

      {/* B.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          B.1 绝对误差、相对误差与系统/随机误差（Scherz Appendix B）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>绝对误差 vs 相对百分误差</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>绝对误差 Δx：</strong>测得数值围绕真实值波动的最大幅值（带单位，如 <code>1000Ω ± 50Ω</code>）。</li>
              <li><strong>相对误差 δ = Δx / x：</strong>无单位百分比（如 <code>0.125A ± 0.01A</code> ⇒ <code>0.01 / 0.125 = 8%</code>）。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>随机误差 vs 系统误差</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>系统误差：</strong>固定偏向一边（例如零点没归零或仪表内阻拉偏电压），多次求平均消不掉，只能靠校准修正！</li>
              <li><strong>随机误差：</strong>热噪声带来的上下乱跳，通过多采几次（如 <code>N</code> 次平均误差缩至 <code>1/√N</code>）就能大幅压低！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* B.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          B.2 误差传递三大实用法则（最坏情况 Worst-Case · Appendix B）
        </h2>
        <FormulaBox
          title="工程最坏情况误差传递规律（Scherz Appendix B）"
          formula="加减 z = x ± y ⇒ Δz = Δx + Δy   |   乘除 z = x·y 或 x/y ⇒ δz = δx + δy   |   幂次 z = x^n ⇒ δz = |n| · δx"
          vars={[
            '加减运算（如两串联电阻总和）：直接把两者的“绝对误差”相加！',
            '乘除运算（如 P = V × I 或 V = I × R）：把两者的“相对百分误差”相加！',
            '若多个独立随机噪声同时叠加，概率均方根（RSS）误差为 √(Δx² + Δy²)，通常小于最坏直接叠加',
          ]}
        />
      </section>

      {/* B.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          B.3 实战算例：电阻容差最坏波动与功率误差传递（Appendix B 书中例）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="B.1"
            title="标称 3300Ω ± 5% 电阻的真实阻值安全上下界"
            problem="一批标称 R = 3300Ω、误差 ±5% 的色环电阻，实际用精度表挑出来会落在什么范围里？（Scherz App. B Example 2）"
            steps={[
              '绝对误差 ΔR = 3300Ω × 5% = ±165 Ω。',
              '保证区间 = [3300 − 165, 3300 + 165] = 3135 Ω ~ 3465 Ω。',
              '如果用于分压器，上下两颗正好一颗偏高 +5%、另一颗偏低 −5%，分压比误差会达到将近 10%！所以基准/运放反馈必选 1% 金属膜！',
            ]}
            takeaway="做分压与运放反馈时记住“两颗 ±5% 电阻最坏能让比值偏出 ±10%”！"
          />

          <WorkedExample
            number="B.2"
            title="用 ±2% 电流表与 ±5% 电阻测功率 P = I² × R，总误差有多大？"
            problem="串接直流电机电流测量值为 I = 2.00A ± 2%，已知分流电阻 R = 1.00Ω ± 5%，算电功率 P = I²R 的最坏相对误差与范围！"
            steps={[
              '标称功耗 P = (2.00)² × 1.00 = 4.00 W。',
              '利用幂次 + 乘法误差传递：由于功率里电流出现了平方（指数 n = 2），I² 贡献了 2 × 2% = 4% 相对误差！再加上 R 的 5% ⇒ 总相对误差 = 4% + 5% = ±9%！',
              '功耗区间 = 4.00W ± (4.00 × 9%) = 4.00W ± 0.36W（即 3.64 W ~ 4.36 W）。',
            ]}
            takeaway="平方量对总误差的贡献要乘以 2 倍——因此测大功率发热量时，提升电流表精度往往比挑更贵的电阻还划算！"
          />
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '原理图里什么时候普通 ±5% 电阻就够，什么时候非买 ±1% 甚至 ±0.1%？',
            a: 'LED 限流、I²C/GPIO 上下拉电阻用 ±5% 甚至 ±10% 毫无问题；开关电源反馈分压（决定 3.3V 是否准确）、运放放大倍比与 ADC 采集分压必须选 ±1%（精密仪器用 ±0.1%）。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          支持蒙特卡洛（Monte Carlo）容差扫描的 SPICE 仿真器能一键把所有 5% 电阻和 10% 电容在真实偏差范围跑 100 遍，提前把最坏超标情况暴露在电脑屏幕上。
        </p>
      </DevInsightCallout>
    </div>
  );
};
