import React, { useEffect, useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, ExternalLink, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { SectionHeader } from '../components/InfoCallouts';
import { EDA_COMPARISONS } from '../data/painPoints';
import { CURATED_WEB_RESOURCES, MVP_TASKS, QUIZ_QUESTIONS } from '../data/quiz';
import { PainPointMatrixChart } from '../components/diagrams/PainPointMatrixChart';
import { ArchitectureLayersDiagram } from '../components/diagrams/ArchitectureLayersDiagram';
import { MiniErcSandbox } from '../components/diagrams/MiniErcSandbox';

const MVP_STORAGE_KEY = 'learnschematic_mvp_checked_v1';

export const Module7EdaBridge: React.FC = () => {
  const [selectedPainId, setSelectedPainId] = useState<string>('p-library');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedMvp, setCheckedMvp] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(MVP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MVP_STORAGE_KEY, JSON.stringify(checkedMvp));
    } catch {
      // ignore
    }
  }, [checkedMvp]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
  const phases = Array.from(new Set(MVP_TASKS.map((t) => t.phase)));

  const toggleMvp = (id: string) => {
    setCheckedMvp((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-12">
      <SectionHeader
        badge="MODULE 07 · 延伸专题：EDA 痛点、软件架构与综合自测"
        title="用电路内功看懂 EDA 软件痛点，检验全部学习成果"
        subtitle="学完前 6 章底层电路后，再回头看 Altium/KiCad/立创EDA 的痛点与 Mini-ERC 检查器，你会发现每条报错背后都有清晰的物理逻辑。"
        sources={['四大 EDA 调研', 'KiCad / atopile / tscircuit', '10 题综合自测']}
      />

      {/* 7.1 Big 4 EDA & Pain Point Quadrant */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.1 硬件工程师对主流原理图软件的真实痛点</h2>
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
              <div key={eda.name} className="technical-card p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-base" style={{ color: accentVar }}>{eda.name}</h3>
                  <span className="font-mono-tech text-[10.5px] px-2 py-0.5 rounded border" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                    {eda.positioning}
                  </span>
                </div>
                <div className="italic" style={{ color: 'var(--text-secondary)' }}>“{eda.tagline}”</div>
                <ul className="space-y-1">
                  {eda.strengths.slice(0, 2).map((s) => (
                    <li key={s} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
                      <span style={{ color: 'var(--text-secondary)' }}>{s}</span>
                    </li>
                  ))}
                  {eda.painPoints.slice(0, 2).map((p) => (
                    <li key={p} className="flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <PainPointMatrixChart selectedId={selectedPainId} onSelect={setSelectedPainId} />
      </section>

      {/* 7.2 Architecture & Mini-ERC Sandbox */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.2 原理图软件 5 层架构与 Mini-ERC 实时检查沙盒</h2>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          结合 MOD 05 学到的「双输出短接」「电源悬空」「5V→3.3V 倒灌」「漏掉 I²C 上拉」，现在再来玩下面这个沙盒，你能一眼看穿为什么传统 ERC 会放行致命错误：
        </p>

        <MiniErcSandbox />
        <ArchitectureLayersDiagram />
      </section>

      {/* 7.3 10-Question Comprehensive Quiz */}
      <section className="space-y-4">
        <div className="technical-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-bold">7.3 全站知识综合自测（{QUIZ_QUESTIONS.length} 题 · 以电路物理为主）</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                已作答 <span className="font-mono-tech font-bold">{answeredCount}/{QUIZ_QUESTIONS.length}</span> 题 · 当前答对{' '}
                <span className="font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>{correctCount}</span> 题
              </p>
            </div>
          </div>

          <button
            onClick={() => setAnswers({})}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium cursor-pointer self-start sm:self-auto"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>清空重测</span>
          </button>
        </div>

        <div className="space-y-4">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const chosen = answers[q.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div key={q.id} className="technical-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                    Q{idx + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                  <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded border" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                    {q.sourceTag}
                  </span>
                </div>

                <h3 className="font-semibold text-sm sm:text-base leading-snug">{q.question}</h3>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const rightOpt = optIdx === q.correctIndex;
                    let borderColor = 'var(--border-hairline)';
                    let bgColor = 'var(--bg-canvas)';

                    if (hasAnswered) {
                      if (rightOpt) {
                        borderColor = 'var(--accent-emerald)';
                        bgColor = 'var(--accent-emerald-soft)';
                      } else if (selected && !rightOpt) {
                        borderColor = 'var(--accent-red)';
                        bgColor = 'var(--accent-red-soft)';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className="w-full text-left p-3 rounded-lg border text-xs sm:text-sm flex items-start gap-2.5 cursor-pointer transition-all"
                        style={{ backgroundColor: bgColor, borderColor }}
                      >
                        <span className="font-mono-tech font-bold shrink-0 mt-0.5">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {hasAnswered && rightOpt && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />}
                        {hasAnswered && selected && !rightOpt && <XCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div
                    className="p-3 rounded-lg border text-xs leading-relaxed"
                    style={{
                      backgroundColor: isCorrect ? 'var(--accent-emerald-soft)' : 'var(--accent-copper-soft)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <strong style={{ color: isCorrect ? 'var(--accent-emerald)' : 'var(--accent-copper)' }}>
                      {isCorrect ? '✓ 回答正确！' : `✗ 解析（正确答案 ${String.fromCharCode(65 + q.correctIndex)}）：`}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7.4 Curated Web Learning Resources */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.4 国内外精选电路与原理图学习网站宝库</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CURATED_WEB_RESOURCES.map((res) => (
            <div key={res.title} className="technical-card p-4 flex flex-col justify-between gap-2">
              <div>
                <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded inline-block mb-2" style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}>
                  {res.tag}
                </span>
                <h3 className="font-bold text-sm">{res.title}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {res.desc}
                </p>
              </div>
              {res.url && (
                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium pt-2 hover:underline"
                  style={{ color: 'var(--accent-cobalt)' }}
                >
                  <span>打开学习网站</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7.5 MVP Checklist */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold">7.5 附：后续开发原理图软件的 3 阶段 MVP 路线图</h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            点击即可打卡记录（自动保存在浏览器本地）。已完成 {checkedMvp.length}/{MVP_TASKS.length} 项。
          </p>
        </div>

        <div className="space-y-4">
          {phases.map((phase) => (
            <div key={phase} className="technical-card p-4 sm:p-5 space-y-2.5">
              <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                {phase}
              </div>
              <div className="space-y-2">
                {MVP_TASKS.filter((t) => t.phase === phase).map((task) => {
                  const done = checkedMvp.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      onClick={() => toggleMvp(task.id)}
                      className="w-full text-left p-3 rounded-lg border flex items-start gap-3 cursor-pointer transition-all"
                      style={{
                        backgroundColor: done ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)',
                        borderColor: done ? 'var(--accent-emerald)' : 'var(--border-hairline)',
                      }}
                    >
                      <input type="checkbox" checked={done} readOnly className="mt-1 accent-emerald-600 cursor-pointer" />
                      <div>
                        <div className="font-semibold text-xs sm:text-sm" style={{ textDecoration: done ? 'line-through' : 'none' }}>
                          {task.title}
                        </div>
                        <p className="text-[11.5px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {task.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
