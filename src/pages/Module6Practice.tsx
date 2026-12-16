import React, { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { SectionHeader } from '../components/InfoCallouts';
import { FURTHER_RESOURCES, MVP_TASKS, QUIZ_QUESTIONS } from '../data/quiz';

const MVP_STORAGE_KEY = 'learnschematic_mvp_checked_v1';

export const Module6Practice: React.FC = () => {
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
      // ignore storage errors
    }
  }, [checkedMvp]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;

  const toggleMvp = (id: string) => {
    setCheckedMvp((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const phases = Array.from(new Set(MVP_TASKS.map((t) => t.phase)));

  return (
    <div className="space-y-10">
      <SectionHeader
        badge="MODULE 06 · 知识自测与 MVP 行动清单"
        title="检验原理图内功，领取软件开发 MVP 路线图"
        subtitle="通过 8 道结合原著理论、痛点与软件架构的实战题自测，并追踪你的原理图编辑器 MVP 开发进度。"
        sources={['Scherz 全书综合', 'EDA 研发实战清单']}
      />

      {/* 6.1 Interactive Quiz */}
      <section className="space-y-4">
        <div className="technical-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
            >
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-bold">6.1 核心知识情景自测（{QUIZ_QUESTIONS.length} 题）</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                已作答 <span className="font-mono-tech font-bold">{answeredCount}/{QUIZ_QUESTIONS.length}</span> 题 · 当前答对{' '}
                <span className="font-mono-tech font-bold" style={{ color: 'var(--accent-emerald)' }}>
                  {correctCount}
                </span>{' '}
                题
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
                  <span
                    className="font-mono-tech text-[11px] px-2 py-0.5 rounded border"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                  >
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
                        {hasAnswered && rightOpt && (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
                        )}
                        {hasAnswered && selected && !rightOpt && (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
                        )}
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

      {/* 6.2 MVP Development Checklist */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.2 从零开发原理图软件：3 阶段 MVP 行动清单</h2>
            <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              点击任务即可打卡，进度自动保存在本地浏览器。已完成 {checkedMvp.length}/{MVP_TASKS.length} 项。
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {phases.map((phase) => (
            <div key={phase} className="technical-card p-5 space-y-3">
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
                      className="w-full text-left p-3.5 rounded-lg border flex items-start gap-3 cursor-pointer transition-all"
                      style={{
                        backgroundColor: done ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)',
                        borderColor: done ? 'var(--accent-emerald)' : 'var(--border-hairline)',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        readOnly
                        className="mt-1 accent-emerald-600 cursor-pointer"
                      />
                      <div>
                        <div
                          className="font-semibold text-sm"
                          style={{ textDecoration: done ? 'line-through' : 'none' }}
                        >
                          {task.title}
                        </div>
                        <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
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

      {/* 6.3 Further Resources */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">6.3 延伸精读与开源架构参考</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {FURTHER_RESOURCES.map((res) => (
            <div key={res.title} className="technical-card p-4 flex flex-col justify-between gap-2">
              <div>
                <span
                  className="font-mono-tech text-[11px] px-2 py-0.5 rounded inline-block mb-2"
                  style={{ backgroundColor: 'var(--accent-copper-soft)', color: 'var(--accent-copper)' }}
                >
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
                  <span>访问参考文档</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
