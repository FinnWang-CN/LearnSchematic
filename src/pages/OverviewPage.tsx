import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Cpu, ExternalLink, HelpCircle, Zap } from 'lucide-react';
import { MENTAL_MODEL_MAPPINGS, MODULES, RouteId } from '../data/curriculum';

interface Props {
  onNavigate: (route: RouteId) => void;
  completedModules: RouteId[];
}

export const OverviewPage: React.FC<Props> = ({ onNavigate, completedModules }) => {
  const parts = Array.from(new Set(MODULES.filter((m) => m.id !== 'overview').map((m) => m.part)));

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="technical-card p-6 sm:p-9 overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded"
            style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
          >
            全书百科精读 · 4 大篇章 · 11 章 · 21 组交互电路实验室
          </span>
          <span
            className="font-mono-tech text-xs px-2.5 py-1 rounded border"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
          >
            Scherz 第4版 (Ch.1–Ch.16) × SparkFun × Falstad × 嘉立创/硬禾
          </span>
        </div>

        <h1 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
          系统吃透《实用电子元器件与电路基础》，
          <br className="hidden sm:inline" />
          从底层物理到实战读图与 EDA 研发
        </h1>

        <p className="text-base sm:text-lg leading-relaxed max-w-3xl mb-6" style={{ color: 'var(--text-secondary)' }}>
          全面提炼 Paul Scherz 千页经典教材全部 16 章精华，并融汇国内外一线开源硬件与仿真社区教程：
          从<strong>基尔霍夫、交流 RMS、阻容感解码、光耦电桥、施密特迟滞、555 与开关电源</strong>，到
          <strong>数字接口四大坑、三大通信总线、H 桥电机驱动与示波器 10X 探头排障</strong>，最后无缝对接 EDA 软件架构与 15 题综合检验。
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('basics')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-cobalt)' }}
          >
            <span>从第 1 章直流理论开始</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('digital-pitfalls')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--accent-copper)',
              color: 'var(--accent-copper)',
            }}
          >
            <Zap className="w-4 h-4" />
            <span>直达四大数字接口坑图解</span>
          </button>
          <a
            href="https://www.falstad.com/circuit/circuitjs.html"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <span>打开 Falstad 在线仿真</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 4 Urgent Questions Quick-Jump */}
      <section>
        <div className="mb-4">
          <h2 className="font-serif-display text-2xl font-bold flex items-center gap-2">
            <HelpCircle className="w-6 h-6" style={{ color: 'var(--accent-copper)' }} />
            <span>高频工程疑问直通车（先懂底层物理，再看术语）</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              title: '「双输出短接」到底是什么意思？',
              answer: '推挽芯片内部有上管(接3.3V)和下管(接GND)。两个输出连在一起，一旦一个输出高、一个输出低，电流就直接从电源穿过两颗管子直通地线，瞬间烧毁！',
              route: 'digital-pitfalls' as RouteId,
            },
            {
              title: '「漏掉 I²C 上拉电阻」为什么会瘫痪？',
              answer: 'I²C 为了多设备共用一根线不打架，拆掉了上管（叫开漏输出）。芯片只能把线拉低或松手，如果不外接一颗 4.7kΩ 上拉电阻，松手时线路根本回不到高电平。',
              route: 'digital-pitfalls' as RouteId,
            },
            {
              title: '「电源悬空」与「输入悬空」会怎样？',
              answer: '电源脚断了没构成回路，芯片不工作或从信号脚诡异偷电；而输入引脚悬空没接参考电平，就像微型天线疯狂吸收空气中 50Hz 噪声导致 0/1 乱跳。',
              route: 'digital-pitfalls' as RouteId,
            },
            {
              title: '「5V 直连 3.3V IO」为什么会烧芯片？',
              answer: '3.3V 引脚内部都有一颗指向 3.3V 电源的 ESD 静电保护二极管。5V 硬怼进来时压差 1.7V 超过 0.7V 导通门槛，电流疯狂倒灌烧穿引脚甚至顶高电源轨。',
              route: 'digital-pitfalls' as RouteId,
            },
          ].map((q) => (
            <button
              key={q.title}
              onClick={() => onNavigate(q.route)}
              className="technical-card p-4 text-left cursor-pointer hover:border-amber-500/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="font-bold text-sm mb-1.5" style={{ color: 'var(--accent-copper)' }}>
                  {q.title}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {q.answer}
                </p>
              </div>
              <div className="text-[11px] font-semibold mt-3 flex items-center gap-1" style={{ color: 'var(--accent-cobalt)' }}>
                <span>去第 8 章亲手拨动开关演示</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Grouped 4-Part 11-Chapter Curriculum */}
      <section className="space-y-6">
        <h2 className="font-serif-display text-2xl font-bold flex items-center gap-2">
          <BookOpen className="w-6 h-6" style={{ color: 'var(--accent-cobalt)' }} />
          <span>全书 4 大篇章 · 11 章学习地图</span>
        </h2>

        {parts.map((part) => (
          <div key={part} className="space-y-3">
            <h3 className="font-mono-tech text-xs font-bold tracking-wider px-3 py-1 rounded inline-block" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-cobalt)' }}>
              {part}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MODULES.filter((m) => m.part === part).map((mod) => {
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
                      <h4 className="font-bold text-base mb-1">{mod.title}</h4>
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
          </div>
        ))}
      </section>

      {/* Software <-> Hardware Mental Map */}
      <section>
        <div className="mb-3">
          <h2 className="font-serif-display text-xl font-bold flex items-center gap-2">
            <Cpu className="w-5 h-5" style={{ color: 'var(--accent-emerald)' }} />
            <span>附：如果你有软件工程背景，这样对照原理图概念</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {MENTAL_MODEL_MAPPINGS.map((m) => (
            <div key={m.hardwareTerm} className="technical-card p-3.5 space-y-1.5">
              <div className="font-semibold text-xs" style={{ color: 'var(--accent-copper)' }}>
                {m.hardwareTerm}
              </div>
              <div className="font-mono-tech text-[11px] px-2 py-0.5 rounded inline-block" style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}>
                ⇄ {m.softwareTerm}
              </div>
              <p className="text-[11.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {m.analogy}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
