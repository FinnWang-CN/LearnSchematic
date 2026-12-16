import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, MessageSquareQuote } from 'lucide-react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { EDA_COMPARISONS, PainStage, UNIVERSAL_PAIN_POINTS } from '../data/painPoints';
import { PainPointMatrixChart } from '../components/diagrams/PainPointMatrixChart';

const STAGES: ('全部' | PainStage)[] = ['全部', '建库', '绘制', '检查', '同步/变更', '协作', '供应链'];

export const Module4PainPoints: React.FC = () => {
  const [selectedPainId, setSelectedPainId] = useState<string>('p-library');
  const [stageFilter, setStageFilter] = useState<'全部' | PainStage>('全部');

  const filteredPains = useMemo(() => {
    if (stageFilter === '全部') return UNIVERSAL_PAIN_POINTS;
    return UNIVERSAL_PAIN_POINTS.filter((p) => p.stage === stageFilter);
  }, [stageFilter]);

  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 04 · 真实调研：用户痛点与产品机会"
        title="硬件工程师苦原理图软件久矣：全网真实痛点调研"
        subtitle="只有摸清工程师对着现有工具骂什么，才知道下一代原理图软件应该做成什么样。"
        sources={['2024-2025 中英文社区调研', 'Altium / KiCad / 嘉立创EDA / OrCAD']}
      />

      {/* 4.1 Big 4 EDA Comparison */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.1 四大主流原理图软件：优势与真实吐槽对比</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          综合国内电子论坛（电子工程世界、B站/知乎硬件区）与海外工程师社区（Reddit r/PrintedCircuitBoard、Hacker News、G2）的高频讨论，市面主流工具呈现出鲜明的“围城现象”：
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EDA_COMPARISONS.map((eda) => {
            const accentVar =
              eda.accent === 'cobalt'
                ? 'var(--accent-cobalt)'
                : eda.accent === 'emerald'
                  ? 'var(--accent-emerald)'
                  : eda.accent === 'copper'
                    ? 'var(--accent-copper)'
                    : 'var(--accent-amber)';

            return (
              <div key={eda.name} className="technical-card p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-lg" style={{ color: accentVar }}>
                      {eda.name}
                    </h3>
                    <span
                      className="font-mono-tech text-[11px] px-2 py-0.5 rounded border shrink-0"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                    >
                      {eda.positioning}
                    </span>
                  </div>
                  <div className="text-xs font-medium italic mb-3" style={{ color: 'var(--text-secondary)' }}>
                    “{eda.tagline}”
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="font-semibold mb-1" style={{ color: 'var(--accent-emerald)' }}>
                        核心优势
                      </div>
                      <ul className="space-y-1">
                        {eda.strengths.map((s) => (
                          <li key={s} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
                            <span style={{ color: 'var(--text-secondary)' }}>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="font-semibold mb-1" style={{ color: 'var(--accent-red)' }}>
                        高频痛点吐槽
                      </div>
                      <ul className="space-y-1">
                        {eda.painPoints.map((p) => (
                          <li key={p} className="flex items-start gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                            <span style={{ color: 'var(--text-primary)' }}>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  className="pt-3 border-t text-[11px]"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                >
                  <strong>典型适用场景：</strong>
                  {eda.bestFor}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4.2 Interactive Pain Matrix */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.2 跨软件共性痛点象限：找准你的产品突破口</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          仔细观察会发现，<strong>真正折磨硬件工程师的从来不是“怎么画一根线”，而是画线之外的建库、查错、改图同步与团队协同</strong>。下面把 7 大共性痛点映射到「频率 × 损失」象限图中：
        </p>

        <PainPointMatrixChart selectedId={selectedPainId} onSelect={setSelectedPainId} />
      </section>

      {/* 4.3 Deep Dive Filterable Cards */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold">4.3 7 大共性痛点全清单（按研发阶段筛选）</h2>
          <div className="flex flex-wrap gap-1.5">
            {STAGES.map((st) => (
              <button
                key={st}
                onClick={() => setStageFilter(st)}
                className="px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition-all"
                style={{
                  backgroundColor: stageFilter === st ? 'var(--accent-cobalt)' : 'var(--bg-surface)',
                  borderColor: stageFilter === st ? 'var(--accent-cobalt)' : 'var(--border-hairline)',
                  color: stageFilter === st ? '#fff' : 'var(--text-secondary)',
                }}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredPains.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedPainId(p.id)}
              className="technical-card p-5 cursor-pointer transition-all"
              style={{
                borderColor: selectedPainId === p.id ? 'var(--accent-copper)' : 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}
                  >
                    #{p.rank} · {p.stage}
                  </span>
                  <h3 className="font-bold text-base">{p.title}</h3>
                </div>
                <div className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                  高频度 {'★'.repeat(p.frequency)} · 痛感 {'🔥'.repeat(p.severity)}
                </div>
              </div>

              <div
                className="flex items-start gap-2 text-xs p-3 rounded-lg mb-3"
                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}
              >
                <MessageSquareQuote className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-copper)' }} />
                <span className="italic">{p.quote}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                <div>
                  <div className="font-semibold mb-0.5">为什么会这样？</div>
                  <p style={{ color: 'var(--text-secondary)' }}>{p.rootCause}</p>
                </div>
                <div>
                  <div className="font-semibold mb-0.5" style={{ color: 'var(--accent-red)' }}>
                    导致的严重后果
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>{p.consequence}</p>
                </div>
                <div
                  className="p-2.5 rounded-lg border"
                  style={{ backgroundColor: 'var(--accent-cobalt-soft)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="font-semibold mb-0.5" style={{ color: 'var(--accent-cobalt)' }}>
                    新软件的降维打击机会
                  </div>
                  <p>{p.softwareOpportunity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <DevInsightCallout title="调研总结：新手做 EDA 工具千万别重复造“纯绘图软件”">
        <p>
          市面上并不缺“能拖线画方框”的工具。新工具如果想让硬件工程师愿意迁移，必须在以下至少一个点上做到<strong>十倍体验提升</strong>：
          ① <strong>AI 读 Datasheet 自动建库与引脚防错核对</strong>；
          ② <strong>真正可读的硬件 Git 语义 Diff 与在线批注审查</strong>；
          ③ <strong>比传统引脚矩阵更懂电路物理的「语义级 ERC」</strong>。
          下一章，我们就直接拆解怎么在软件架构里实现它们！
        </p>
      </DevInsightCallout>
    </div>
  );
};
