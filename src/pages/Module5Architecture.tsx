import React from 'react';
import { Cpu, GitBranch, Sparkles } from 'lucide-react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ArchitectureLayersDiagram } from '../components/diagrams/ArchitectureLayersDiagram';
import { MiniErcSandbox } from '../components/diagrams/MiniErcSandbox';

export const Module5Architecture: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 05 · 软件架构与下一代趋势"
        title="从痛点到代码：原理图软件工程架构与 Mini-ERC 沙盒"
        subtitle="把前一章发现的用户痛点翻译成清晰的数据结构、并查集网表算法、两层 ERC 引擎与现代 EDA 技术选型。"
        sources={['KiCad S-Expression', 'Flux / AllSpice', 'atopile / tscircuit']}
      />

      {/* 5.1 5-Layer Architecture */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.1 原理图编辑器的 5 层核心软件架构</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          开发原理图软件最常见的陷阱，是把“画布 UI 坐标”和“电路拓扑网表”混为一谈。优秀的架构一定像编译器一样严格分层：
        </p>

        <ArchitectureLayersDiagram />
      </section>

      {/* 5.2 Flagship Mini-ERC Sandbox */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.2 亲手体验：传统语法级 ERC vs 下一代语义级 ERC</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          为了让你直观感受第 4 章提到的<strong>“ERC 绿灯全过但打样回来直接烧芯片”</strong>的真实痛点，我们在浏览器中用 TypeScript 写了一个迷你的双层 ERC 引擎。你可以点击注入 4 种故障，实时对比传统矩阵与语义检查的差异：
        </p>

        <MiniErcSandbox />
      </section>

      {/* 5.3 Next-gen Trends */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">5.3 下一代原理图软件的三大演进方向</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="technical-card p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-base" style={{ color: 'var(--accent-cobalt)' }}>
              <Cpu className="w-5 h-5" />
              <span>Hardware-as-Code</span>
            </div>
            <div className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
              代表项目：atopile (Python) / tscircuit (React TS)
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              既然代码天生适合 Git Diff、模块化复用（npm/pip 发包）和大语言模型读写，为什么一定要手工拖鼠标连线？
              代码优先流派用代码声明电路连接，再通过算法管线（如 tscircuit 的自动布局求解器）自动渲染出人类可读的 2D 原理图。
            </p>
          </div>

          <div className="technical-card p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-base" style={{ color: 'var(--accent-emerald)' }}>
              <GitBranch className="w-5 h-5" />
              <span>云原生协作与语义 Diff</span>
            </div>
            <div className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
              代表项目：Flux.ai / AllSpice.io
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              借鉴 Figma 的 WebGL 实时协同 + 软件 Pull Request 审图体验：在浏览器中多人无冲突编辑，审图批注直接锚定在具体芯片引脚 UUID 上；对比两个版本时高亮显示“R14 从 10k 变为 4.7k”而不是几百行坐标变更。
            </p>
          </div>

          <div className="technical-card p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-base" style={{ color: 'var(--accent-copper)' }}>
              <Sparkles className="w-5 h-5" />
              <span>AI Datasheet 与电路 Copilot</span>
            </div>
            <div className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
              高价值切入场景
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              硬件工程师并不完全信任 AI 直接“全自动生成复杂主板”，但极其渴望 AI 干三件苦活：
              ① <strong>秒级解析 200 页 PDF 手册生成零错误符号与封装</strong>；
              ② <strong>自动补全外围典型电路（去耦电容/上下拉/保护 TVS）</strong>；
              ③ <strong>自然语言审查原理图隐患</strong>。
            </p>
          </div>
        </div>
      </section>

      <DevInsightCallout title="起步建议：如果明天就开始写原型，技术栈怎么选？">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>
            <strong>渲染引擎：</strong> 追求 Web 端丝滑缩放与跨平台协同，首选 <code>HTML5 Canvas 2D / PixiJS / WebGL</code> + <code>RBush (R-Tree)</code> 空间索引；若需极致打印与桌面原生性能，可参考 KiCad 的抽象图形层设计。
          </li>
          <li>
            <strong>生态兼容：</strong> 不要自造封闭二进制格式！早期就支持解析导入 <strong>KiCad <code>.kicad_sch</code> / <code>.kicad_sym</code>（S-Expression 明文）</strong>，你的用户第一天就能直接打开现有开源项目，彻底跨过冷启动门槛。
          </li>
        </ul>
      </DevInsightCallout>
    </div>
  );
};
