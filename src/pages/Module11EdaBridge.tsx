import React, { useEffect, useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, ExternalLink, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { SectionHeader } from '../components/InfoCallouts';
import { ChapterToc } from '../components/TextbookWidgets';
import { EDA_COMPARISONS } from '../data/painPoints';
import { CURATED_WEB_RESOURCES, MVP_TASKS, QUIZ_QUESTIONS } from '../data/quiz';
import { PainPointMatrixChart } from '../components/diagrams/PainPointMatrixChart';
import { ArchitectureLayersDiagram } from '../components/diagrams/ArchitectureLayersDiagram';
import { MiniErcSandbox } from '../components/diagrams/MiniErcSandbox';

const MVP_STORAGE_KEY = 'learnschematic_mvp_checked_v1';

export const Module11EdaBridge: React.FC = () => {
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
        badge="实战专题 02 · EDA 痛点架构、15 题全书自测与网站宝库"
        title="用电路物理内功看懂 EDA 软件，检验全书学习成果"
        subtitle="打通 16 章 + 附录 A–C 电路与读图知识后，现在回看四大 EDA 的痛点、五层软件架构与 Mini-ERC 沙盒，并完成 15 道全书综合自测。"
        sources={['四大 EDA 调研', 'KiCad / atopile / tscircuit', '15 题全书综合自测']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '11.1 主流原理图软件真实痛点' },
          { id: 'sec-2', label: '11.2 五层架构与 Mini-ERC 沙盒' },
          { id: 'sec-3', label: '11.3 全书 15 题综合自测' },
          { id: 'sec-4', label: '11.4 精选电路学习网站宝库' },
          { id: 'sec-5', label: '11.5 软件开发 3 阶段 MVP 清单' },
        ]}
      />

      {/* 11.1 Big 4 EDA & Pain Point Quadrant */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">11.1 硬件工程师对主流原理图软件的真实痛点</h2>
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

      {/* 11.2 Architecture & Mini-ERC Sandbox */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">11.2 原理图软件 5 层架构与 Mini-ERC 实时检查沙盒</h2>
        <MiniErcSandbox />
        <ArchitectureLayersDiagram />
      </section>

      {/* 11.3 15-Question Comprehensive Quiz */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <div className="technical-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-bold">11.3 全书知识综合自测（{QUIZ_QUESTIONS.length} 题 · 涵盖全书 16 章）</h2>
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

      {/* 11.4 Curated Web Learning Resources */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">11.4 国内外精选电路与原理图学习网站宝库</h2>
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

      {/* 11.5 MVP Checklist */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <div>
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold">11.5 附：后续开发原理图软件的 3 阶段 MVP 路线图</h2>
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
