import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Code2, Compass, Layers, ShieldAlert } from 'lucide-react';
import { MENTAL_MODEL_MAPPINGS, MODULES, RouteId } from '../data/curriculum';

interface Props {
  onNavigate: (route: RouteId) => void;
  completedModules: RouteId[];
}

export const OverviewPage: React.FC<Props> = ({ onNavigate, completedModules }) => {
  const learningModules = MODULES.filter((m) => m.id !== 'overview');

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="technical-card p-6 sm:p-9 overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded"
            style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
          >
            OPEN HANDBOOK · 原理图认知与 EDA 研发基础
          </span>
          <span
            className="font-mono-tech text-xs px-2.5 py-1 rounded border"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
          >
            Scherz 教材 × 真实用户痛点调研
          </span>
        </div>

        <h1 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
          从零吃透电子原理图，
          <br className="hidden sm:inline" />
          打造下一代更好用的 EDA 软件
        </h1>

        <p className="text-base sm:text-lg leading-relaxed max-w-3xl mb-6" style={{ color: 'var(--text-secondary)' }}>
          如果你想开发原理图相关软件，光看软件架构是不够的——你必须先理解硬件工程师每天在画布上真正表达什么、
          他们为何对着 Altium / KiCad / 嘉立创EDA / OrCAD 抓狂。本站结合经典电子圣经
          <strong>《实用电子元器件与电路基础》(第4版)</strong> 与一线工程痛点调研，用程序员听得懂的语言与交互式图解带你一次通关。
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('basics')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-cobalt)' }}
          >
            <span>从第 1 章开始学习</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('pain-points')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <ShieldAlert className="w-4 h-4" style={{ color: 'var(--accent-copper)' }} />
            <span>直奔行业痛点调研</span>
          </button>
          <button
            onClick={() => onNavigate('architecture')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <Code2 className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} />
            <span>体验 Mini-ERC 沙盒</span>
          </button>
        </div>

        {/* 3 Pillar Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-copper)' }} />
            <div>
              <div className="font-semibold text-sm">原著体系化拆解</div>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                提炼 Paul Scherz 第 2/3/4/7 章核心：水流类比、接地辨析、制图规范与 SPICE 矩阵。
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-cobalt)' }} />
            <div>
              <div className="font-semibold text-sm">7 大痛点全景定位</div>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                建库地狱、Git Diff 噪音、ERC 盲区、ECO 同步崩溃——找准软件差异化切入点。
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Layers className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
            <div>
              <div className="font-semibold text-sm">全矢量交互实验室</div>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                9 组手写矢量 SVG 互动沙盒，亲手调节节点矩阵、注入 ERC 故障并查看网表结构。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Software-to-Hardware Mental Model Map */}
      <section>
        <div className="mb-4">
          <h2 className="font-serif-display text-2xl font-bold">前置心智模型：软件工程 ⇄ 硬件原理图对照表</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            如果你有软件开发背景，下面这张“翻译表”能帮你在 2 分钟内秒懂硬件世界的核心术语：
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MENTAL_MODEL_MAPPINGS.map((m) => (
            <div key={m.hardwareTerm} className="technical-card p-4 flex flex-col justify-between gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-sm" style={{ color: 'var(--accent-copper)' }}>
                  {m.hardwareTerm}
                </span>
                <span className="font-mono-tech text-xs px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
                  ⇄ {m.softwareTerm}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {m.analogy}
              </p>
              <div className="text-[11px] pt-2 border-t font-medium" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}>
                💻 软件视角：{m.devNote}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Learning Modules Roadmap */}
      <section>
        <div className="mb-4">
          <h2 className="font-serif-display text-2xl font-bold">6 步系统学习路线图</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            建议按顺序由浅入深阅读；已完成章节会自动记录在浏览器本地。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {learningModules.map((mod) => {
            const done = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                onClick={() => onNavigate(mod.id)}
                className="technical-card p-5 text-left cursor-pointer hover:border-blue-500/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
                    >
                      {mod.code} · {mod.readTime}
                    </span>
                    {done && (
                      <span className="flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--accent-emerald)' }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>已掌握</span>
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-base mb-1">{mod.title}</h3>
                  <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {mod.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                  {mod.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
