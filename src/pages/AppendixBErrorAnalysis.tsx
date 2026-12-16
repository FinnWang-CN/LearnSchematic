import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';

export const AppendixBErrorAnalysis: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="APPENDIX B · 误差分析（Scherz Appendix B）"
        title="附录 B · 误差分析：有效数字、系统与高斯分布、最坏容差 vs RSS 误差传递"
        subtitle="1:1 对齐原书附录 B（B.1–B.2）：搞清误差来源三大分类、有效数字修约、多次测量的标准差与高斯正态置信区间，熟练运用加减/乘除/幂次的 Worst-Case 与 RSS 误差传递做原理图 BOM 容差评估。"
        sources={['Scherz Appendix B Error Analysis']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: 'B.1 误差三大来源、有效数字与误差度量' },
          { id: 'sec-2', label: 'B.2 统计正态分布与传递公式（Worst-Case vs RSS）' },
          { id: 'sec-3', label: 'B.3 实战算例：分压、功耗与批量样本检测' },
        ]}
      />

      {/* B.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          B.1 误差来源三大分类、有效数字与绝对/相对误差（Scherz B.1）
        </h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在电子工程里，<strong>误差（Error / 不确定度 Uncertainty）不等于“低级算错或焊反（Mistake）”</strong>。哪怕所有公式全对，真实器件受温度、老化和仪器精度影响也必然存在波动。Scherz 指出三大测量不确定度来源：① <strong>器件本身随温度/容差的真实漂移</strong>；② <strong>测试仪表校准偏差与加载效应</strong>（如普通示波器屏幕读波形精度通常仅约 ±5%）；③ <strong>人工读数误差</strong>。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>绝对误差 vs 相对/百分误差</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>绝对误差 Δx：</strong>带单位的上下界（如 <code>1000Ω ± 50Ω</code>）。</li>
              <li><strong>相对误差 δ = Δx / x：</strong>无单位比值；乘 100% 即为<strong>百分误差</strong>（例：<code>0.125A ± 0.01A ⇒ δ = 0.08 = 8%</code>）。</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>随机误差 vs 系统误差</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>系统误差：</strong>固定朝单方向偏移（如万用表零漂或加载分流误差），求平均消不掉，只能校准或改电路消除！</li>
              <li><strong>随机误差：</strong>热噪声抖动，做 <code>N</code> 次重复采样平均，误差可缩至 <code>1/√N</code>！</li>
            </ul>
          </div>

          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>有效数字与修约两条死规矩</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>数字位数判别：</strong>左侧前导零不算（<code>0.025A</code> 只有 2 位有效数字），小数末尾零算（<code>2.50V</code> 有 3 位）；建议写科学计数法 <code>1.20×10³</code> 消除歧义。</li>
              <li><strong>运算修约：</strong><strong>加减看小数位对齐</strong>（保留最粗的位数）；<strong>乘除看最少有效数字位数</strong>！</li>
            </ul>
          </div>
        </div>
      </section>

      {/* B.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          B.2 高斯统计分布与误差传递法则表（最坏叠加 vs RSS 方和根 · Scherz B.2）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">运算关系</th>
                <th className="py-1.5 pr-3">最坏上限（Worst-Case，高可靠军/医必用）</th>
                <th className="py-1.5">统计高斯方和根（RSS，独立随机误差）</th>
              </tr>
            </thead>
            <tbody className="font-mono-tech">
              {[
                ['加减 z = x + y 或 x − y', 'Δz = Δx + Δy（注意 x≈y 相减时相对误差爆炸！）', 'Δz = √(Δx² + Δy²)'],
                ['乘除 z = x·y 或 x / y', 'δz = δx + δy（相对误差直接相加！）', 'δz = √(δx² + δy²)'],
                ['幂次 z = x^n', 'δz = |n| · δx（如平方误差贡献翻倍！）', 'δz = |n| · δx'],
                ['一般函数 R = f(x,y,z)', 'ΔR ≈ |∂f/∂x|Δx + |∂f/∂y|Δy + |∂f/∂z|Δz', 'ΔR ≈ √((∂f/∂x·Δx)² + (∂f/∂y·Δy)² + ...)'],
              ].map(([op, wc, rss]) => (
                <tr key={op} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-sans font-semibold">{op}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--accent-red)' }}>{wc}</td>
                  <td className="py-2" style={{ color: 'var(--accent-cobalt)' }}>{rss}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FormulaBox
          title="多次重复测量的标准差 σ 与高斯（正态）分布置信法则"
          formula="x̄ = (∑ x_i) / N   |   σ = √[ ∑(x_i − x̄)² / (N − 1) ]"
          vars={[
            '对于符合高斯分布的批量元器件与随机噪声：68.3% 落在 ±1σ 内，95.4% 落在 ±2σ 内，99.7% 落在 ±3σ 内（量产 6σ 品质控管基础）！',
            'Scherz 警示：尽量避免把两个相近的巨大物理量相减（(Δx+Δy)/(x−y) 分母趋零导致相对误差爆表！——第 6 章惠斯通电桥先硬件抵消再放大正是为此！）',
          ]}
        />
      </section>

      {/* B.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          B.3 实战算例：容差上下界、仪表混合误差、功率传递与均值标准差（Scherz App. B）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="B.1"
            title="标称 3300Ω ± 5% 电阻的真实阻值安全上下界（Scherz App. B Example 2）"
            problem="一批标称 R = 3300Ω、误差 ±5% 的色环电阻，实际用精度表挑出来会落在什么范围里？"
            steps={[
              '绝对误差 ΔR = 3300Ω × 5% = ±165 Ω。',
              '保证区间 = [3300 − 165, 3300 + 165] = 3135 Ω ~ 3465 Ω。',
              '如果用于分压器，上下两颗正好一颗偏高 +5%、另一颗偏低 −5%，分压比最坏偏出近 10%！所以基准/运放反馈必选 1% 金属膜！',
            ]}
            takeaway="做分压与运放反馈时记住“两颗 ±5% 电阻最坏能让比值偏出 ±10%”！"
          />

          <WorkedExample
            number="B.2"
            title="数字表与粗指针表串接测总压：结果写几位小数？（Scherz App. B Example 1）"
            problem="串联两颗电阻，用高精度数字表测得 V1 = 6.24V ± 0.01V，用刻度较粗的指针表测得 V2 = 14.3V ± 0.2V。求串联总电压及其不确定度！"
            steps={[
              '标称总电压 V_total = 6.24 + 14.3 = 20.54 V。',
              '独立误差按 RSS 合并：ΔV = √(0.01² + 0.2²) = √(0.0401) ≈ 0.200 V（注意：即使只用最坏加法 0.01+0.2=0.21V 差别也不大，说明总误差完全被最差的那一块表支配！）。',
              '按“加减保留最粗小数位（十分位）”修约法则：最终科学报告为 20.5 V ± 0.2 V（不要傻写 20.54V 假装自己小数第二位很准！）。',
            ]}
            takeaway="一条测试链条的木桶短板永远在最粗笨的那颗元件或最低档位仪表手里。"
          />

          <WorkedExample
            number="B.3"
            title="用 ±2% 电流表与 ±5% 电阻测功率 P = I² × R，对比 Worst-Case vs RSS！"
            problem="直流电流 I = 2.00A ± 2%，分流电阻 R = 1.00Ω ± 5%，算电功率 P = I²R 的最坏相对误差与 RSS 误差！"
            steps={[
              '标称功耗 P = (2.00)² × 1.00 = 4.00 W。',
              'I² 贡献了 2 × 2% = 4% 相对误差；R 贡献 5%。',
              '最坏误差 Worst-Case = 4% + 5% = ±9%（±0.36W）；统计概率 RSS = √(4² + 5²) ≈ ±6.4%（±0.26W）⇒ 按高可靠设计选耐热余量应看最坏上限 4.36W！',
            ]}
            takeaway="平方量对总误差的贡献要乘以 2 倍——测功率时提升电流表精度往往比挑更贵的电阻还划算！"
          />

          <WorkedExample
            number="B.4"
            title="手算 5 次采样（或 5 颗电阻）的均值与样本标准差 σ"
            problem="从一盘标称 100.0Ω 电阻里随机抽测 5 颗，读数为 [99.2, 100.4, 99.8, 101.0, 99.6] Ω。求样本均值 x̄ 与标准差 σ，并判断 ±3σ 边界能否包进 ±5% (95–105Ω) 规格！"
            steps={[
              '算均值：x̄ = (99.2 + 100.4 + 99.8 + 101.0 + 99.6) ÷ 5 = 500.0 ÷ 5 = 100.0 Ω。',
              '算偏差平方和：(-0.8)² + (0.4)² + (-0.2)² + (1.0)² + (-0.4)² = 0.64 + 0.16 + 0.04 + 1.00 + 0.16 = 2.00。',
              '算样本标准差：σ = √(2.00 ÷ (5 − 1)) = √0.5 ≈ 0.707 Ω ⇒ ±3σ 覆盖区间为 100.0 ± 2.12Ω（97.9–102.1Ω，远优 5% 规格，实际达到了 ±2.2% 优质水平！）。',
            ]}
            takeaway="用均值和 σ 评估整盘元器件离散度，比单看“某颗好不好”更接近量产良率工程思维。"
          />
        </div>
      </section>

      <FaqList
        items={[
          {
            q: '原理图里什么时候普通 ±5% 电阻就够，什么时候非买 ±1% 甚至 ±0.1%？',
            a: 'LED 限流、I²C/GPIO 上下拉电阻用 ±5% 甚至 ±10% 毫无问题；开关电源反馈分压（决定 3.3V 是否准确）、运放放大倍比与 ADC 采集分压必须选 ±1%（精密仪器用 ±0.1%）。',
          },
          {
            q: '为什么说千万不要“先测两个大电压再相减求微小差值”？',
            a: '比如分别测出 100.0V±1V 和 99.0V±1V 再相减得 1.0V，绝对误差直接叠成 ±2V（相对误差高达 ±200%！）。正确方法是用第 6 章惠斯通电桥或第 8 章差分运放在模拟端先相减再读数。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          支持蒙特卡洛（Monte Carlo）与最坏情况（Worst-Case）容差扫描的 SPICE 仿真器能一键把所有 5% 电阻和 10% 电容在真实偏差范围跑 100 遍，提前把最坏超标情况暴露在电脑屏幕上。
        </p>
      </DevInsightCallout>
    </div>
  );
};
